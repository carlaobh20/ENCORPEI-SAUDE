-- Estrutura do acompanhamento v1, aplicada ao projeto de testes vazio pela
-- migration encorpei_acompanhamento_v1. Não habilitar uso com dados reais
-- antes da revisão de segurança, configuração e validação clínica completas.
-- Usa tabelas novas e não modifica as tabelas legadas existentes.

create schema if not exists es_private;
revoke all on schema es_private from public, anon;
grant usage on schema es_private to authenticated;

create table if not exists public.es_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (length(trim(display_name)) between 2 and 100),
  created_at timestamptz not null default now()
);

create table if not exists public.es_professionals (
  user_id uuid primary key references public.es_profiles(id) on delete cascade,
  specialty text not null check (specialty in ('cardiologista', 'endocrinologista', 'nutricionista', 'fisioterapeuta', 'personal')),
  registration text not null check (length(trim(registration)) between 3 and 80),
  verification_status text not null default 'pending' check (verification_status in ('pending', 'active', 'rejected')),
  created_at timestamptz not null default now(),
  verified_at timestamptz
);

create table if not exists public.es_templates (
  id uuid primary key default gen_random_uuid(),
  professional_id uuid not null references public.es_professionals(user_id),
  name text not null check (length(trim(name)) between 2 and 100),
  modules text[] not null default '{}',
  requested_scopes text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (modules <@ array['agua','peso','atividade','treino','alimentacao','medicamentos','exames','cardiaco']::text[]),
  check (requested_scopes <@ array['agua','peso','atividade','treino','alimentacao','medicamentos','exames','cardiaco']::text[])
);

create table if not exists public.es_links (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.es_profiles(id),
  professional_id uuid not null references public.es_professionals(user_id),
  template_name text not null,
  modules text[] not null default '{}',
  approved_scopes text[] not null default '{}',
  created_at timestamptz not null default now(),
  revoked_at timestamptz,
  check (patient_id <> professional_id),
  check (modules <@ array['agua','peso','atividade','treino','alimentacao','medicamentos','exames','cardiaco']::text[]),
  check (approved_scopes <@ array['agua','peso','atividade','treino','alimentacao','medicamentos','exames','cardiaco']::text[])
);
create unique index if not exists es_links_active_unique on public.es_links(patient_id, professional_id) where revoked_at is null;
create index if not exists es_links_professional on public.es_links(professional_id) where revoked_at is null;

create table if not exists es_private.invites (
  id uuid primary key default gen_random_uuid(),
  token_hash text not null unique,
  professional_id uuid not null references public.es_professionals(user_id),
  template_name text not null,
  modules text[] not null,
  requested_scopes text[] not null,
  expires_at timestamptz not null,
  accepted_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);
revoke all on es_private.invites from public, anon, authenticated;

create table if not exists public.es_entries (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.es_profiles(id),
  category text not null check (category in ('agua','peso','atividade','treino','alimentacao','medicamentos','exames','cardiaco')),
  label text not null check (length(trim(label)) between 1 and 100),
  value text not null check (length(trim(value)) between 1 and 1000),
  source text not null default 'manual' check (source in ('manual','wearable')),
  recorded_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create index if not exists es_entries_patient_time on public.es_entries(patient_id, recorded_at desc);

create table if not exists public.es_orientations (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.es_profiles(id),
  professional_id uuid not null references public.es_professionals(user_id),
  category text not null check (category in ('agua','peso','atividade','treino','alimentacao','medicamentos','exames','cardiaco')),
  body text not null check (length(trim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists es_orientations_patient on public.es_orientations(patient_id, created_at desc);

create table if not exists es_private.link_events (
  id bigint generated always as identity primary key,
  link_id uuid references public.es_links(id),
  actor_id uuid not null,
  action text not null check (action in ('accepted','scopes_reduced','modules_changed','revoked')),
  created_at timestamptz not null default now()
);
revoke all on es_private.link_events from public, anon, authenticated;

create or replace function es_private.allowed_scopes(p_specialty text)
returns text[] language sql immutable set search_path = '' as $$
  select case p_specialty
    when 'cardiologista' then array['agua','peso','atividade','medicamentos','exames','cardiaco']::text[]
    when 'endocrinologista' then array['agua','peso','atividade','alimentacao','medicamentos','exames']::text[]
    when 'nutricionista' then array['agua','peso','atividade','alimentacao','exames']::text[]
    when 'fisioterapeuta' then array['peso','atividade','treino']::text[]
    when 'personal' then array['peso','atividade','treino']::text[]
    else array[]::text[] end;
$$;

create or replace function es_private.active_pro()
returns boolean language sql stable security definer set search_path = '' as $$
  select auth.uid() is not null
    and coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false
    and auth.jwt()->>'aal' = 'aal2'
    and exists (select 1 from public.es_professionals p where p.user_id = auth.uid() and p.verification_status = 'active');
$$;

create or replace function es_private.scopes_allowed(p_scopes text[])
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(p_scopes <@ es_private.allowed_scopes(p.specialty), false)
  from public.es_professionals p
  where p.user_id = auth.uid() and p.verification_status = 'active';
$$;

alter table public.es_profiles enable row level security;
alter table public.es_professionals enable row level security;
alter table public.es_templates enable row level security;
alter table public.es_links enable row level security;
alter table public.es_entries enable row level security;
alter table public.es_orientations enable row level security;

-- Sign-ins anônimos do Supabase também usam o papel authenticated. Eles não
-- podem acessar dados nesta plataforma; a conta deve ser identificável.
create policy es_profiles_no_anonymous on public.es_profiles as restrictive for all to authenticated using (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false)) with check (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false));
create policy es_professionals_no_anonymous on public.es_professionals as restrictive for all to authenticated using (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false)) with check (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false));
create policy es_templates_no_anonymous on public.es_templates as restrictive for all to authenticated using (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false)) with check (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false));
create policy es_links_no_anonymous on public.es_links as restrictive for all to authenticated using (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false)) with check (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false));
create policy es_entries_no_anonymous on public.es_entries as restrictive for all to authenticated using (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false)) with check (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false));
create policy es_orientations_no_anonymous on public.es_orientations as restrictive for all to authenticated using (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false)) with check (not coalesce((auth.jwt()->>'is_anonymous')::boolean, false));

create policy es_profiles_select on public.es_profiles for select to authenticated using (
  id = (select auth.uid()) or exists (
    select 1 from public.es_links l where l.revoked_at is null and (
      (l.patient_id = es_profiles.id and l.professional_id = (select auth.uid()) and (select es_private.active_pro())) or
      (l.professional_id = es_profiles.id and l.patient_id = (select auth.uid()))
    )
  )
);
create policy es_profiles_insert on public.es_profiles for insert to authenticated with check (id = (select auth.uid()));
create policy es_profiles_update on public.es_profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy es_professionals_select on public.es_professionals for select to authenticated using (
  user_id = (select auth.uid()) or exists (
    select 1 from public.es_links l where l.professional_id = es_professionals.user_id and l.patient_id = (select auth.uid()) and l.revoked_at is null
  )
);
create policy es_professionals_request on public.es_professionals for insert to authenticated with check (
  user_id = (select auth.uid()) and verification_status = 'pending' and verified_at is null
);

create policy es_templates_select on public.es_templates for select to authenticated using (professional_id = (select auth.uid()) and (select es_private.active_pro()));
create policy es_templates_insert on public.es_templates for insert to authenticated with check (
  professional_id = (select auth.uid()) and (select es_private.active_pro()) and (select es_private.scopes_allowed(requested_scopes))
);
create policy es_templates_update on public.es_templates for update to authenticated using (
  professional_id = (select auth.uid()) and (select es_private.active_pro())
) with check (professional_id = (select auth.uid()) and (select es_private.active_pro()) and (select es_private.scopes_allowed(requested_scopes)));
create policy es_templates_delete on public.es_templates for delete to authenticated using (professional_id = (select auth.uid()) and (select es_private.active_pro()));

create policy es_links_select on public.es_links for select to authenticated using (
  patient_id = (select auth.uid()) or (professional_id = (select auth.uid()) and revoked_at is null and (select es_private.active_pro()))
);

create policy es_entries_select on public.es_entries for select to authenticated using (
  patient_id = (select auth.uid()) or (
    (select es_private.active_pro()) and exists (
      select 1 from public.es_links l where l.patient_id = es_entries.patient_id
        and l.professional_id = (select auth.uid()) and l.revoked_at is null
        and es_entries.category = any(l.approved_scopes)
    )
  )
);
create policy es_entries_insert on public.es_entries for insert to authenticated with check (patient_id = (select auth.uid()));
create policy es_entries_update on public.es_entries for update to authenticated using (patient_id = (select auth.uid())) with check (patient_id = (select auth.uid()));
create policy es_entries_delete on public.es_entries for delete to authenticated using (patient_id = (select auth.uid()));

create policy es_orientations_select on public.es_orientations for select to authenticated using (
  patient_id = (select auth.uid()) or (
    professional_id = (select auth.uid()) and (select es_private.active_pro()) and exists (
      select 1 from public.es_links l where l.patient_id = es_orientations.patient_id
        and l.professional_id = (select auth.uid()) and l.revoked_at is null
    )
  )
);
create policy es_orientations_insert on public.es_orientations for insert to authenticated with check (
  professional_id = (select auth.uid()) and (select es_private.active_pro()) and exists (
    select 1 from public.es_links l where l.patient_id = es_orientations.patient_id
      and l.professional_id = (select auth.uid()) and l.revoked_at is null
      and es_orientations.category = any(l.approved_scopes)
  )
);

revoke all on public.es_profiles, public.es_professionals, public.es_templates, public.es_links, public.es_entries, public.es_orientations from public, anon, authenticated;
grant select, insert, update on public.es_profiles to authenticated;
grant select, insert on public.es_professionals to authenticated;
grant select, insert, update, delete on public.es_templates to authenticated;
grant select on public.es_links to authenticated;
grant select, insert, update, delete on public.es_entries to authenticated;
grant select, insert on public.es_orientations to authenticated;

-- Functions below are privileged only inside the unexposed schema; every entry
-- point checks auth.uid(), role, ownership and where applicable MFA.
create or replace function es_private.create_invite(p_template uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare v_template public.es_templates%rowtype; v_code text;
begin
  if not es_private.active_pro() then raise exception 'Profissional ativo e segundo fator são necessários'; end if;
  select * into v_template from public.es_templates where id = p_template and professional_id = auth.uid();
  if not found or not coalesce(es_private.scopes_allowed(v_template.requested_scopes), false) then raise exception 'Modelo inválido'; end if;
  v_code := replace(gen_random_uuid()::text, '-', '');
  insert into es_private.invites(token_hash, professional_id, template_name, modules, requested_scopes, expires_at)
  values (encode(sha256(convert_to(v_code, 'UTF8')), 'hex'), auth.uid(), v_template.name, v_template.modules, v_template.requested_scopes, now() + interval '7 days');
  return v_code;
end;
$$;

create or replace function es_private.preview_invite(p_code text)
returns table (professional_name text, specialty text, template_name text, modules text[], requested_scopes text[], expires_at timestamptz)
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or coalesce((auth.jwt()->>'is_anonymous')::boolean, false) then raise exception 'Entre na sua conta'; end if;
  if p_code !~ '^[a-fA-F0-9]{32}$' then raise exception 'Código inválido'; end if;
  return query select pr.display_name, p.specialty, i.template_name, i.modules, i.requested_scopes, i.expires_at
    from es_private.invites i join public.es_professionals p on p.user_id = i.professional_id
    join public.es_profiles pr on pr.id = p.user_id
    where i.token_hash = encode(sha256(convert_to(lower(p_code), 'UTF8')), 'hex')
      and i.accepted_at is null and i.revoked_at is null and i.expires_at > now()
      and p.verification_status = 'active' and p.user_id <> auth.uid();
end;
$$;

create or replace function es_private.accept_invite(p_code text, p_scopes text[])
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_invite es_private.invites%rowtype; v_specialty text; v_link uuid;
begin
  if auth.uid() is null or coalesce((auth.jwt()->>'is_anonymous')::boolean, false) then raise exception 'Entre na sua conta'; end if;
  if p_code !~ '^[a-fA-F0-9]{32}$' then raise exception 'Código inválido'; end if;
  select * into v_invite from es_private.invites i
    where i.token_hash = encode(sha256(convert_to(lower(p_code), 'UTF8')), 'hex') for update;
  if not found or v_invite.accepted_at is not null or v_invite.revoked_at is not null or v_invite.expires_at <= now() then raise exception 'Convite inválido ou expirado'; end if;
  select p.specialty into v_specialty from public.es_professionals p where p.user_id = v_invite.professional_id and p.verification_status = 'active';
  if v_specialty is null or auth.uid() = v_invite.professional_id then raise exception 'Convite indisponível'; end if;
  if not exists (select 1 from public.es_profiles where id = auth.uid()) then raise exception 'Complete seu perfil'; end if;
  if not coalesce(p_scopes, array[]::text[]) <@ v_invite.requested_scopes or not coalesce(p_scopes, array[]::text[]) <@ es_private.allowed_scopes(v_specialty) then raise exception 'Permissão inválida'; end if;
  -- Um novo convite pode renovar as escolhas de um vínculo existente; o
  -- paciente precisa novamente selecionar cada categoria a compartilhar.
  select id into v_link from public.es_links where patient_id = auth.uid()
    and professional_id = v_invite.professional_id and revoked_at is null for update;
  if found then
    update public.es_links set template_name = v_invite.template_name,
      modules = v_invite.modules, approved_scopes = coalesce(p_scopes, array[]::text[])
      where id = v_link;
  else
    insert into public.es_links(patient_id, professional_id, template_name, modules, approved_scopes)
      values (auth.uid(), v_invite.professional_id, v_invite.template_name, v_invite.modules, coalesce(p_scopes, array[]::text[])) returning id into v_link;
  end if;
  update es_private.invites set accepted_at = now() where id = v_invite.id;
  insert into es_private.link_events(link_id, actor_id, action) values (v_link, auth.uid(), 'accepted');
  return v_link;
end;
$$;

create or replace function es_private.reduce_scopes(p_link uuid, p_scopes text[])
returns void language plpgsql security definer set search_path = '' as $$
declare v_old text[];
begin
  select approved_scopes into v_old from public.es_links where id = p_link and patient_id = auth.uid() and revoked_at is null for update;
  if not found or not coalesce(p_scopes, array[]::text[]) <@ v_old then raise exception 'Operação não autorizada'; end if;
  update public.es_links set approved_scopes = coalesce(p_scopes, array[]::text[]) where id = p_link;
  insert into es_private.link_events(link_id, actor_id, action) values (p_link, auth.uid(), 'scopes_reduced');
end;
$$;

create or replace function es_private.revoke_link(p_link uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.es_links set revoked_at = now(), approved_scopes = array[]::text[]
    where id = p_link and patient_id = auth.uid() and revoked_at is null;
  if not found then raise exception 'Vínculo indisponível'; end if;
  insert into es_private.link_events(link_id, actor_id, action) values (p_link, auth.uid(), 'revoked');
end;
$$;

create or replace function es_private.set_modules(p_link uuid, p_modules text[])
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not es_private.active_pro() then raise exception 'Profissional ativo e segundo fator são necessários'; end if;
  if p_modules is null or not p_modules <@ array['agua','peso','atividade','treino','alimentacao','medicamentos','exames','cardiaco']::text[] then raise exception 'Módulos inválidos'; end if;
  update public.es_links set modules = p_modules where id = p_link and professional_id = auth.uid() and revoked_at is null;
  if not found then raise exception 'Vínculo indisponível'; end if;
  insert into es_private.link_events(link_id, actor_id, action) values (p_link, auth.uid(), 'modules_changed');
end;
$$;

create or replace function public.es_create_invite(p_template uuid) returns text language sql security invoker set search_path = '' as $$ select es_private.create_invite(p_template); $$;
create or replace function public.es_preview_invite(p_code text) returns table(professional_name text, specialty text, template_name text, modules text[], requested_scopes text[], expires_at timestamptz) language sql security invoker set search_path = '' as $$ select * from es_private.preview_invite(p_code); $$;
create or replace function public.es_accept_invite(p_code text, p_scopes text[]) returns uuid language sql security invoker set search_path = '' as $$ select es_private.accept_invite(p_code, p_scopes); $$;
create or replace function public.es_reduce_scopes(p_link uuid, p_scopes text[]) returns void language sql security invoker set search_path = '' as $$ select es_private.reduce_scopes(p_link, p_scopes); $$;
create or replace function public.es_revoke_link(p_link uuid) returns void language sql security invoker set search_path = '' as $$ select es_private.revoke_link(p_link); $$;
create or replace function public.es_set_modules(p_link uuid, p_modules text[]) returns void language sql security invoker set search_path = '' as $$ select es_private.set_modules(p_link, p_modules); $$;

revoke all on all functions in schema es_private from public, anon;
grant execute on function es_private.allowed_scopes(text), es_private.active_pro(), es_private.scopes_allowed(text[]), es_private.create_invite(uuid), es_private.preview_invite(text), es_private.accept_invite(text,text[]), es_private.reduce_scopes(uuid,text[]), es_private.revoke_link(uuid), es_private.set_modules(uuid,text[]) to authenticated;
revoke all on function public.es_create_invite(uuid), public.es_preview_invite(text), public.es_accept_invite(text,text[]), public.es_reduce_scopes(uuid,text[]), public.es_revoke_link(uuid), public.es_set_modules(uuid,text[]) from public, anon;
grant execute on function public.es_create_invite(uuid), public.es_preview_invite(text), public.es_accept_invite(text,text[]), public.es_reduce_scopes(uuid,text[]), public.es_revoke_link(uuid), public.es_set_modules(uuid,text[]) to authenticated;
