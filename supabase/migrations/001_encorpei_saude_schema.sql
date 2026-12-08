-- =============================================================================
-- Encorpei Saúde v7.3 — Schema Postgres / Supabase (LGPD + RBAC + RLS Completo)
-- Projeto alvo: https://domtibkesnchgmyrecxy.supabase.co
-- Boas práticas:
--   * Chaves primárias bigint IDENTITY (exceto profiles.id -> auth.users)
--   * RLS ativado em 100% das tabelas do schema public
--   * Políticas explícitas TO authenticated com (select auth.uid())
--   * UPDATE com USING e WITH CHECK
--   * Zero uso de auth.role(), user_metadata ou SECURITY DEFINER em public
--   * Índices em todas as chaves estrangeiras e colunas usadas em RLS
-- =============================================================================

-- 1. Clínicas (White-Label B2B2C)
create table if not exists public.clinics (
  id bigint generated always as identity primary key,
  name text not null,
  display_name text not null,
  accent_hex text not null default '#E8CF96',
  plan_tier text not null default 'white_label' check (plan_tier in ('solo', 'clinic', 'white_label')),
  seats_limit integer not null default 250 check (seats_limit > 0),
  h59_stock integer not null default 0 check (h59_stock >= 0),
  owner_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_clinics_owner_id on public.clinics (owner_id);

-- 2. Perfis (Pacientes e Profissionais)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  clinic_id bigint references public.clinics(id) on delete set null,
  role text not null default 'patient' check (role in ('patient', 'professional', 'admin')),
  specialty text check (specialty in ('cardiologista', 'endocrinologista', 'nutricionista', 'fisioterapeuta', 'personal')),
  full_name text not null,
  professional_reg text,
  birth_date date,
  height_cm numeric(5, 2) check (height_cm is null or height_cm between 80 and 250),
  weight_goal_kg numeric(5, 2) check (weight_goal_kg is null or weight_goal_kg between 25 and 350),
  training_hr_max integer check (training_hr_max is null or training_hr_max between 90 and 220),
  water_goal_ml integer not null default 2800 check (water_goal_ml between 500 and 10000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_clinic_id on public.profiles (clinic_id);
create index if not exists idx_profiles_role on public.profiles (role);

-- 3. Vínculos LGPD da Equipe de Saúde (consentimento granular por escopo)
create table if not exists public.care_team_links (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  professional_id uuid not null references public.profiles(id) on delete cascade,
  clinic_id bigint references public.clinics(id) on delete set null,
  specialty text not null check (specialty in ('cardiologista', 'endocrinologista', 'nutricionista', 'fisioterapeuta', 'personal')),
  scopes jsonb not null default '{
    "wearable": true,
    "cardio_ecg": false,
    "nutrition": false,
    "workouts": false,
    "body_dexa": false,
    "labs": false,
    "meds": false,
    "wellbeing": true
  }'::jsonb,
  granted_at timestamptz not null default now(),
  revoked_at timestamptz,
  unique (patient_id, professional_id)
);

create index if not exists idx_care_team_prof_patient on public.care_team_links (professional_id, patient_id) where revoked_at is null;
create index if not exists idx_care_team_patient on public.care_team_links (patient_id) where revoked_at is null;
create index if not exists idx_care_team_clinic on public.care_team_links (clinic_id);

-- 4. Cuidadores / Familiares (Somente Leitura LGPD revogável)
create table if not exists public.caregiver_links (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  caregiver_id uuid references public.profiles(id) on delete cascade,
  caregiver_name text not null,
  relation text not null,
  invite_code text not null unique,
  scopes jsonb not null default '{"resumo": true, "alertas": true, "medicamentos": true}'::jsonb,
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);

create index if not exists idx_caregiver_patient on public.caregiver_links (patient_id) where revoked_at is null;
create index if not exists idx_caregiver_user_patient on public.caregiver_links (caregiver_id, patient_id) where revoked_at is null;

-- 5. Leituras da Pulseira H9/H59 (BLE + Importação CSV com deduplicação)
create table if not exists public.wearable_readings (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  recorded_at timestamptz not null,
  source text not null default 'h59_ble',
  hr_bpm integer check (hr_bpm is null or hr_bpm between 25 and 240),
  hrv_ms integer check (hrv_ms is null or hrv_ms between 5 and 300),
  spo2_pct numeric(4, 1) check (spo2_pct is null or spo2_pct between 50 and 100),
  respiratory_rate numeric(4, 1),
  skin_temp_delta numeric(4, 2),
  stress_score integer check (stress_score is null or stress_score between 0 and 100),
  steps integer check (steps is null or steps >= 0),
  sleep_minutes integer check (sleep_minutes is null or sleep_minutes >= 0),
  vo2max numeric(4, 1),
  bp_sys integer check (bp_sys is null or bp_sys between 60 and 260),
  bp_dia integer check (bp_dia is null or bp_dia between 30 and 180),
  bp_validation_status text check (bp_validation_status is null or bp_validation_status in ('validated', 'estimated')),
  ecg_summary jsonb,
  created_at timestamptz not null default now(),
  unique (patient_id, recorded_at, source)
);

create index if not exists idx_wearable_patient_time on public.wearable_readings (patient_id, recorded_at desc);

-- 6. Refeições e Scanner de Prato IA (TACO / TBCA)
create table if not exists public.meal_logs (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  eaten_at timestamptz not null default now(),
  title text not null,
  photo_url text,
  kcal numeric(7, 2) not null default 0 check (kcal >= 0),
  protein_g numeric(6, 2) not null default 0 check (protein_g >= 0),
  carbs_g numeric(6, 2) not null default 0 check (carbs_g >= 0),
  fat_g numeric(6, 2) not null default 0 check (fat_g >= 0),
  fiber_g numeric(6, 2) not null default 0 check (fiber_g >= 0),
  sodium_mg numeric(7, 2) not null default 0 check (sodium_mg >= 0),
  items jsonb not null default '[]'::jsonb,
  source text not null default 'ai_photo_taco',
  created_at timestamptz not null default now()
);

create index if not exists idx_meals_patient_time on public.meal_logs (patient_id, eaten_at desc);

-- 7. Planos Semanais de Treino (Seg a Dom, A/B/C/D, Cardio e Descanso)
create table if not exists public.workout_plans (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  prescribed_by uuid references public.profiles(id) on delete set null,
  plan_name text not null,
  template_id text,
  days_json jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_workout_plans_patient on public.workout_plans (patient_id, is_active);
create index if not exists idx_workout_plans_prescriber on public.workout_plans (prescribed_by);

-- 8. Sessões de Treino Executadas (Cargas, Tonelagem, PRs e Dor EVA)
create table if not exists public.workout_sessions (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  plan_id bigint references public.workout_plans(id) on delete set null,
  day_key text not null check (day_key in ('seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom')),
  split_code text not null,
  title text not null,
  duration_min integer not null default 0 check (duration_min >= 0),
  volume_kg numeric(10, 2) not null default 0 check (volume_kg >= 0),
  prs_count integer not null default 0 check (prs_count >= 0),
  pain_eva integer check (pain_eva is null or pain_eva between 0 and 10),
  sets_json jsonb not null default '[]'::jsonb,
  completed_at timestamptz not null default now()
);

create index if not exists idx_workout_sessions_patient_time on public.workout_sessions (patient_id, completed_at desc);
create index if not exists idx_workout_sessions_plan_id on public.workout_sessions (plan_id);

-- 9. Avaliações Corporais e Densitometria Óssea (DEXA IA / Manual)
create table if not exists public.body_assessments (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  evaluator_id uuid references public.profiles(id) on delete set null,
  measured_at date not null default current_date,
  source text not null default 'manual' check (source in ('manual', 'dexa_ai', 'bioimpedance')),
  weight_kg numeric(5, 2) not null check (weight_kg between 25 and 350),
  body_fat_pct numeric(4, 1),
  skeletal_muscle_kg numeric(5, 2),
  fat_mass_kg numeric(5, 2),
  vat_cm2 numeric(6, 1),
  bmd_total numeric(4, 2),
  t_score_lumbar numeric(4, 2),
  alm_index numeric(4, 2),
  bmr_kcal integer,
  waist_cm numeric(5, 1),
  abdomen_cm numeric(5, 1),
  hip_cm numeric(5, 1),
  chest_cm numeric(5, 1),
  arm_cm numeric(5, 1),
  thigh_cm numeric(5, 1),
  created_at timestamptz not null default now()
);

create index if not exists idx_body_patient_date on public.body_assessments (patient_id, measured_at desc);
create index if not exists idx_body_evaluator on public.body_assessments (evaluator_id);

-- 10. Biomarcadores e Alvos Personalizados pelo Médico
create table if not exists public.lab_biomarkers (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  doctor_owner_id uuid references public.profiles(id) on delete set null,
  marker_code text not null,
  name text not null,
  unit text not null,
  better_direction text not null default 'range' check (better_direction in ('lower', 'higher', 'range')),
  lab_min numeric(10, 3),
  lab_max numeric(10, 3),
  doctor_min numeric(10, 3),
  doctor_max numeric(10, 3),
  updated_at timestamptz not null default now(),
  unique (patient_id, marker_code)
);

create index if not exists idx_lab_biomarkers_patient on public.lab_biomarkers (patient_id);
create index if not exists idx_lab_biomarkers_doctor on public.lab_biomarkers (doctor_owner_id);

-- 11. Histórico Longitudinal de Exames Laboratoriais
create table if not exists public.lab_results (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  biomarker_id bigint not null references public.lab_biomarkers(id) on delete cascade,
  measured_value numeric(10, 3) not null,
  measured_at date not null,
  lab_name text,
  ocr_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_lab_results_patient_date on public.lab_results (patient_id, measured_at desc);
create index if not exists idx_lab_results_biomarker on public.lab_results (biomarker_id, measured_at desc);

-- 12. Medicamentos, Suplementos e Rotina
create table if not exists public.medications (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  kind text not null check (kind in ('medicamento', 'suplemento')),
  schedule_label text not null,
  adherence_pct integer not null default 100 check (adherence_pct between 0 and 100),
  taken_today boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_medications_patient on public.medications (patient_id, is_active);

-- 13. Bem-Estar e Triagem "Como estou agora?"
create table if not exists public.wellbeing_checkins (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  score_0_10 integer not null check (score_0_10 between 0 and 10),
  mood_1_5 integer check (mood_1_5 is null or mood_1_5 between 1 and 5),
  alarm_triggered boolean not null default false,
  alarm_signs jsonb not null default '[]'::jsonb,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists idx_wellbeing_patient_time on public.wellbeing_checkins (patient_id, created_at desc);

-- 14. Alertas Clínicos e Operacionais (Fluxo de 4 Estágios)
create table if not exists public.clinical_alerts (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  owner_id uuid references public.profiles(id) on delete set null,
  title text not null,
  category text not null default 'clinico' check (category in ('clinico', 'operacional')),
  severity text not null default 'warn' check (severity in ('info', 'warn', 'critical')),
  stage text not null default 'aberto' check (stage in ('aberto', 'em_avaliacao', 'contato_feito', 'resolvido')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_alerts_patient_stage on public.clinical_alerts (patient_id, stage);
create index if not exists idx_alerts_owner on public.clinical_alerts (owner_id);

-- 15. Notas Clínicas (Orientações Compartilhadas vs. Notas Privadas do Médico)
create table if not exists public.clinician_notes (
  id bigint generated always as identity primary key,
  patient_id uuid not null references public.profiles(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  is_private boolean not null default false,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_clinician_notes_patient on public.clinician_notes (patient_id, created_at desc);
create index if not exists idx_clinician_notes_author on public.clinician_notes (author_id);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS) — HABILITADO EM 100% DAS TABELAS
-- =============================================================================

alter table public.clinics enable row level security;
alter table public.profiles enable row level security;
alter table public.care_team_links enable row level security;
alter table public.caregiver_links enable row level security;
alter table public.wearable_readings enable row level security;
alter table public.meal_logs enable row level security;
alter table public.workout_plans enable row level security;
alter table public.workout_sessions enable row level security;
alter table public.body_assessments enable row level security;
alter table public.lab_biomarkers enable row level security;
alter table public.lab_results enable row level security;
alter table public.medications enable row level security;
alter table public.wellbeing_checkins enable row level security;
alter table public.clinical_alerts enable row level security;
alter table public.clinician_notes enable row level security;

-- Clinics: leitura para membros autenticados da clínica ou owner; edição apenas owner
create policy "clinics_select_member_or_owner" on public.clinics
  for select to authenticated
  using (
    owner_id = (select auth.uid())
    or exists (
      select 1 from public.profiles pr
      where pr.id = (select auth.uid()) and pr.clinic_id = clinics.id
    )
  );

create policy "clinics_insert_owner" on public.clinics
  for insert to authenticated
  with check (owner_id = (select auth.uid()));

create policy "clinics_update_owner" on public.clinics
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

-- Profiles: próprio usuário ou profissional com vínculo LGPD ativo
create policy "profiles_select_self_or_care_team" on public.profiles
  for select to authenticated
  using (
    id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = profiles.id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
    )
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.professional_id = profiles.id
        and ctl.patient_id = (select auth.uid())
        and ctl.revoked_at is null
    )
    or exists (
      select 1 from public.caregiver_links cgl
      where cgl.patient_id = profiles.id
        and cgl.caregiver_id = (select auth.uid())
        and cgl.revoked_at is null
    )
  );

create policy "profiles_insert_self" on public.profiles
  for insert to authenticated
  with check (id = (select auth.uid()));

create policy "profiles_update_self" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- Care Team Links: paciente controla consentimento e escopos; profissional visualiza vínculos ativos
create policy "care_team_select_participant" on public.care_team_links
  for select to authenticated
  using (patient_id = (select auth.uid()) or professional_id = (select auth.uid()));

create policy "care_team_insert_patient" on public.care_team_links
  for insert to authenticated
  with check (patient_id = (select auth.uid()));

create policy "care_team_update_patient" on public.care_team_links
  for update to authenticated
  using (patient_id = (select auth.uid()))
  with check (patient_id = (select auth.uid()));

create policy "care_team_delete_patient" on public.care_team_links
  for delete to authenticated
  using (patient_id = (select auth.uid()));

-- Caregiver Links: somente o paciente cria/revoga; cuidador apenas lê seu vínculo
create policy "caregiver_select_participant" on public.caregiver_links
  for select to authenticated
  using (patient_id = (select auth.uid()) or caregiver_id = (select auth.uid()));

create policy "caregiver_insert_patient" on public.caregiver_links
  for insert to authenticated
  with check (patient_id = (select auth.uid()));

create policy "caregiver_update_patient" on public.caregiver_links
  for update to authenticated
  using (patient_id = (select auth.uid()))
  with check (patient_id = (select auth.uid()));

create policy "caregiver_delete_patient" on public.caregiver_links
  for delete to authenticated
  using (patient_id = (select auth.uid()));

-- Wearable Readings: paciente (CRUD) + equipe com escopo 'wearable' (SELECT) + cuidador 'resumo' (SELECT)
create policy "wearable_select_authorized" on public.wearable_readings
  for select to authenticated
  using (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = wearable_readings.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and coalesce((ctl.scopes ->> 'wearable')::boolean, false) = true
    )
    or exists (
      select 1 from public.caregiver_links cgl
      where cgl.patient_id = wearable_readings.patient_id
        and cgl.caregiver_id = (select auth.uid())
        and cgl.revoked_at is null
        and coalesce((cgl.scopes ->> 'resumo')::boolean, false) = true
    )
  );

create policy "wearable_insert_patient" on public.wearable_readings
  for insert to authenticated
  with check (patient_id = (select auth.uid()));

create policy "wearable_update_patient" on public.wearable_readings
  for update to authenticated
  using (patient_id = (select auth.uid()))
  with check (patient_id = (select auth.uid()));

create policy "wearable_delete_patient" on public.wearable_readings
  for delete to authenticated
  using (patient_id = (select auth.uid()));

-- Meal Logs: paciente + equipe com escopo 'nutrition'
create policy "meals_select_authorized" on public.meal_logs
  for select to authenticated
  using (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = meal_logs.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and coalesce((ctl.scopes ->> 'nutrition')::boolean, false) = true
    )
  );

create policy "meals_insert_patient" on public.meal_logs
  for insert to authenticated
  with check (patient_id = (select auth.uid()));

create policy "meals_update_patient" on public.meal_logs
  for update to authenticated
  using (patient_id = (select auth.uid()))
  with check (patient_id = (select auth.uid()));

create policy "meals_delete_patient" on public.meal_logs
  for delete to authenticated
  using (patient_id = (select auth.uid()));

-- Workout Plans: paciente lê; profissional autorizado em 'workouts' cria/atualiza
create policy "workout_plans_select_authorized" on public.workout_plans
  for select to authenticated
  using (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = workout_plans.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and coalesce((ctl.scopes ->> 'workouts')::boolean, false) = true
    )
  );

create policy "workout_plans_insert_patient_or_trainer" on public.workout_plans
  for insert to authenticated
  with check (
    patient_id = (select auth.uid())
    or (
      prescribed_by = (select auth.uid())
      and exists (
        select 1 from public.care_team_links ctl
        where ctl.patient_id = workout_plans.patient_id
          and ctl.professional_id = (select auth.uid())
          and ctl.revoked_at is null
          and coalesce((ctl.scopes ->> 'workouts')::boolean, false) = true
      )
    )
  );

create policy "workout_plans_update_patient_or_trainer" on public.workout_plans
  for update to authenticated
  using (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = workout_plans.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and coalesce((ctl.scopes ->> 'workouts')::boolean, false) = true
    )
  )
  with check (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = workout_plans.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and coalesce((ctl.scopes ->> 'workouts')::boolean, false) = true
    )
  );

-- Workout Sessions: paciente (CRUD) + equipe com escopo 'workouts' (SELECT)
create policy "workout_sessions_select_authorized" on public.workout_sessions
  for select to authenticated
  using (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = workout_sessions.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and coalesce((ctl.scopes ->> 'workouts')::boolean, false) = true
    )
  );

create policy "workout_sessions_insert_patient" on public.workout_sessions
  for insert to authenticated
  with check (patient_id = (select auth.uid()));

create policy "workout_sessions_update_patient" on public.workout_sessions
  for update to authenticated
  using (patient_id = (select auth.uid()))
  with check (patient_id = (select auth.uid()));

-- Body Assessments: paciente + equipe com escopo 'body_dexa'
create policy "body_select_authorized" on public.body_assessments
  for select to authenticated
  using (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = body_assessments.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and coalesce((ctl.scopes ->> 'body_dexa')::boolean, false) = true
    )
  );

create policy "body_insert_patient_or_evaluator" on public.body_assessments
  for insert to authenticated
  with check (
    patient_id = (select auth.uid())
    or (
      evaluator_id = (select auth.uid())
      and exists (
        select 1 from public.care_team_links ctl
        where ctl.patient_id = body_assessments.patient_id
          and ctl.professional_id = (select auth.uid())
          and ctl.revoked_at is null
          and coalesce((ctl.scopes ->> 'body_dexa')::boolean, false) = true
      )
    )
  );

create policy "body_update_patient" on public.body_assessments
  for update to authenticated
  using (patient_id = (select auth.uid()))
  with check (patient_id = (select auth.uid()));

-- Lab Biomarkers: paciente apenas lê alvos médicos; médicos (cardio/endo) com escopo 'labs' definem alvos
create policy "lab_biomarkers_select_authorized" on public.lab_biomarkers
  for select to authenticated
  using (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = lab_biomarkers.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and coalesce((ctl.scopes ->> 'labs')::boolean, false) = true
    )
  );

create policy "lab_biomarkers_insert_doctor" on public.lab_biomarkers
  for insert to authenticated
  with check (
    doctor_owner_id = (select auth.uid())
    and exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = lab_biomarkers.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and ctl.specialty in ('cardiologista', 'endocrinologista')
        and coalesce((ctl.scopes ->> 'labs')::boolean, false) = true
    )
  );

create policy "lab_biomarkers_update_doctor" on public.lab_biomarkers
  for update to authenticated
  using (
    exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = lab_biomarkers.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and ctl.specialty in ('cardiologista', 'endocrinologista')
        and coalesce((ctl.scopes ->> 'labs')::boolean, false) = true
    )
  )
  with check (
    exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = lab_biomarkers.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and ctl.specialty in ('cardiologista', 'endocrinologista')
        and coalesce((ctl.scopes ->> 'labs')::boolean, false) = true
    )
  );

-- Lab Results: paciente envia exames (OCR) + equipe autorizada em 'labs' lê
create policy "lab_results_select_authorized" on public.lab_results
  for select to authenticated
  using (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = lab_results.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and coalesce((ctl.scopes ->> 'labs')::boolean, false) = true
    )
  );

create policy "lab_results_insert_patient" on public.lab_results
  for insert to authenticated
  with check (patient_id = (select auth.uid()));

create policy "lab_results_update_patient" on public.lab_results
  for update to authenticated
  using (patient_id = (select auth.uid()))
  with check (patient_id = (select auth.uid()));

-- Medications: paciente (CRUD) + equipe 'meds' (SELECT) + cuidador 'medicamentos' (SELECT)
create policy "medications_select_authorized" on public.medications
  for select to authenticated
  using (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = medications.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and coalesce((ctl.scopes ->> 'meds')::boolean, false) = true
    )
    or exists (
      select 1 from public.caregiver_links cgl
      where cgl.patient_id = medications.patient_id
        and cgl.caregiver_id = (select auth.uid())
        and cgl.revoked_at is null
        and coalesce((cgl.scopes ->> 'medicamentos')::boolean, false) = true
    )
  );

create policy "medications_insert_patient" on public.medications
  for insert to authenticated
  with check (patient_id = (select auth.uid()));

create policy "medications_update_patient" on public.medications
  for update to authenticated
  using (patient_id = (select auth.uid()))
  with check (patient_id = (select auth.uid()));

create policy "medications_delete_patient" on public.medications
  for delete to authenticated
  using (patient_id = (select auth.uid()));

-- Wellbeing Check-ins: paciente (CRUD) + equipe 'wellbeing' (SELECT)
create policy "wellbeing_select_authorized" on public.wellbeing_checkins
  for select to authenticated
  using (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = wellbeing_checkins.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
        and coalesce((ctl.scopes ->> 'wellbeing')::boolean, false) = true
    )
  );

create policy "wellbeing_insert_patient" on public.wellbeing_checkins
  for insert to authenticated
  with check (patient_id = (select auth.uid()));

create policy "wellbeing_update_patient" on public.wellbeing_checkins
  for update to authenticated
  using (patient_id = (select auth.uid()))
  with check (patient_id = (select auth.uid()));

-- Clinical Alerts: paciente, equipe ativa e cuidador ('alertas') leem; equipe atualiza estágio
create policy "alerts_select_authorized" on public.clinical_alerts
  for select to authenticated
  using (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = clinical_alerts.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
    )
    or exists (
      select 1 from public.caregiver_links cgl
      where cgl.patient_id = clinical_alerts.patient_id
        and cgl.caregiver_id = (select auth.uid())
        and cgl.revoked_at is null
        and coalesce((cgl.scopes ->> 'alertas')::boolean, false) = true
    )
  );

create policy "alerts_insert_participant" on public.clinical_alerts
  for insert to authenticated
  with check (
    patient_id = (select auth.uid())
    or exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = clinical_alerts.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
    )
  );

create policy "alerts_update_care_team" on public.clinical_alerts
  for update to authenticated
  using (
    exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = clinical_alerts.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
    )
  )
  with check (
    exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = clinical_alerts.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
    )
  );

-- Clinician Notes: is_private = true visível SOMENTE para o autor; is_private = false visível para paciente e equipe
create policy "clinician_notes_select_privacy_enforced" on public.clinician_notes
  for select to authenticated
  using (
    author_id = (select auth.uid())
    or (
      is_private = false
      and (
        patient_id = (select auth.uid())
        or exists (
          select 1 from public.care_team_links ctl
          where ctl.patient_id = clinician_notes.patient_id
            and ctl.professional_id = (select auth.uid())
            and ctl.revoked_at is null
        )
      )
    )
  );

create policy "clinician_notes_insert_author" on public.clinician_notes
  for insert to authenticated
  with check (
    author_id = (select auth.uid())
    and exists (
      select 1 from public.care_team_links ctl
      where ctl.patient_id = clinician_notes.patient_id
        and ctl.professional_id = (select auth.uid())
        and ctl.revoked_at is null
    )
  );

create policy "clinician_notes_update_author" on public.clinician_notes
  for update to authenticated
  using (author_id = (select auth.uid()))
  with check (author_id = (select auth.uid()));

create policy "clinician_notes_delete_author" on public.clinician_notes
  for delete to authenticated
  using (author_id = (select auth.uid()));
