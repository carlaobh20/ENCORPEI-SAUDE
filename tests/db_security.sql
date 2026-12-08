-- Executar APENAS em projeto de testes dentro de uma transação terminada em
-- ROLLBACK. Os usuários e dados abaixo são totalmente fictícios.
insert into auth.users(id) values
 ('00000000-0000-4000-8000-000000000001'),
 ('00000000-0000-4000-8000-000000000002'),
 ('00000000-0000-4000-8000-000000000003'),
 ('00000000-0000-4000-8000-000000000004');
insert into public.es_profiles(id,display_name) values
 ('00000000-0000-4000-8000-000000000001','Paciente Teste'),
 ('00000000-0000-4000-8000-000000000002','Cardio Teste'),
 ('00000000-0000-4000-8000-000000000003','Personal Teste'),
 ('00000000-0000-4000-8000-000000000004','Outro Paciente');
insert into public.es_professionals(user_id,specialty,registration,verification_status,verified_at) values
 ('00000000-0000-4000-8000-000000000002','cardiologista','CRM-TESTE','active',now()),
 ('00000000-0000-4000-8000-000000000003','personal','CREF-TESTE','active',now());
insert into public.es_entries(patient_id,category,label,value) values
 ('00000000-0000-4000-8000-000000000001','peso','Peso','80'),
 ('00000000-0000-4000-8000-000000000001','cardiaco','Frequência','65'),
 ('00000000-0000-4000-8000-000000000004','peso','Peso','70');

set local role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000001","role":"authenticated","aal":"aal1","is_anonymous":true}',true);
do $$ begin if exists(select 1 from public.es_entries) then raise exception 'FAIL: anonymous session read data'; end if; end $$;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000002","role":"authenticated","aal":"aal2","is_anonymous":false}',true);
insert into public.es_templates(id,professional_id,name,modules,requested_scopes) values
 ('10000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000002','Modelo teste',array['peso','cardiaco'],array['peso','cardiaco']);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000002","role":"authenticated","aal":"aal1","is_anonymous":false}',true);
do $$ declare blocked boolean := false; begin
  if (select count(*) from public.es_templates) <> 0 then raise exception 'FAIL: professional read without MFA'; end if;
  begin perform public.es_create_invite('10000000-0000-4000-8000-000000000001'); exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: invite created without MFA'; end if;
end $$;

select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000003","role":"authenticated","aal":"aal2","is_anonymous":false}',true);
do $$ declare blocked boolean := false; affected integer; begin
  begin update public.es_professionals set verification_status = 'active' where user_id = auth.uid(); exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: user can update verification status'; end if;
  update public.es_templates set name = 'Indevido' where id = '10000000-0000-4000-8000-000000000001';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: professional modified another professional template'; end if;
  delete from public.es_templates where id = '10000000-0000-4000-8000-000000000001';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: professional deleted another professional template'; end if;
  blocked := false;
  begin
    insert into public.es_templates(professional_id,name,modules,requested_scopes)
      values ('00000000-0000-4000-8000-000000000003','Tentativa',array['treino'],array['cardiaco']);
  exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: trainer requested cardiac scope'; end if;
  if exists (select 1 from public.es_entries) then raise exception 'FAIL: unrelated professional read records'; end if;
  insert into public.es_templates(professional_id,name,modules,requested_scopes)
    values ('00000000-0000-4000-8000-000000000003','Treino teste',array['treino'],array['treino']);
end $$;

select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000002","role":"authenticated","aal":"aal2","is_anonymous":false}',true);
select set_config('test.invite',public.es_create_invite('10000000-0000-4000-8000-000000000001'),true);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000001","role":"authenticated","aal":"aal1","is_anonymous":false}',true);
do $$ declare v_link uuid; blocked boolean := false; begin
  begin insert into public.es_entries(patient_id,category,label,value) values ('00000000-0000-4000-8000-000000000004','peso','Teste','1'); exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: patient inserted another patient record'; end if;
  blocked := false;
  if (select count(*) from public.es_preview_invite(current_setting('test.invite'))) <> 1 then raise exception 'FAIL: invite cannot be previewed'; end if;
  begin perform public.es_accept_invite(current_setting('test.invite'),array['medicamentos']); exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: unrequested scope accepted'; end if;
  select public.es_accept_invite(current_setting('test.invite'),array['peso']) into v_link;
  perform set_config('test.link',v_link::text,true);
  blocked := false;
  begin perform public.es_accept_invite(current_setting('test.invite'),array['peso']); exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: invite accepted twice'; end if;
end $$;
-- UPDATE/DELETE de outro paciente devem afetar zero linhas; políticas RLS
-- podem bloquear silenciosamente sem lançar uma exceção.
do $$ declare affected integer; begin
  update public.es_entries set value = 'alterado' where patient_id = '00000000-0000-4000-8000-000000000004';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: patient updated another patient record'; end if;
  delete from public.es_entries where patient_id = '00000000-0000-4000-8000-000000000004';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: patient deleted another patient record'; end if;
  insert into public.es_entries(id,patient_id,category,label,value) values
    ('20000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000001','peso','Temporário','1');
  update public.es_entries set value = '2' where id = '20000000-0000-4000-8000-000000000001';
  get diagnostics affected = row_count;
  if affected <> 1 then raise exception 'FAIL: patient could not edit own record'; end if;
  delete from public.es_entries where id = '20000000-0000-4000-8000-000000000001';
  get diagnostics affected = row_count;
  if affected <> 1 then raise exception 'FAIL: patient could not delete own record'; end if;
end $$;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000002","role":"authenticated","aal":"aal2","is_anonymous":false}',true);
do $$ declare blocked boolean := false; begin
  if (select count(*) from public.es_entries) <> 1 then raise exception 'FAIL: professional visibility not limited to approved category and patient'; end if;
  if exists(select 1 from public.es_entries where category = 'cardiaco') then raise exception 'FAIL: unapproved cardiac data visible'; end if;
  begin insert into public.es_orientations(patient_id,professional_id,category,body) values ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000002','cardiaco','Teste'); exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: orientation to unapproved category'; end if;
  insert into public.es_orientations(patient_id,professional_id,category,body) values ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000002','peso','Teste');
  perform public.es_set_modules(current_setting('test.link')::uuid,array['peso']);
end $$;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000002","role":"authenticated","aal":"aal1","is_anonymous":false}',true);
do $$ begin if exists(select 1 from public.es_entries) then raise exception 'FAIL: linked professional read data without MFA'; end if; end $$;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000001","role":"authenticated","aal":"aal1","is_anonymous":false}',true);
do $$ declare blocked boolean := false; begin
  begin perform public.es_reduce_scopes(current_setting('test.link')::uuid,array['peso','cardiaco']); exception when others then blocked := true; end;
  if not blocked then raise exception 'FAIL: unapproved scope added'; end if;
  perform public.es_reduce_scopes(current_setting('test.link')::uuid,array[]::text[]);
end $$;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000002","role":"authenticated","aal":"aal2","is_anonymous":false}',true);
do $$ begin if exists(select 1 from public.es_entries) then raise exception 'FAIL: reduced scope still visible'; end if; end $$;
select set_config('test.invite2',public.es_create_invite('10000000-0000-4000-8000-000000000001'),true);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000001","role":"authenticated","aal":"aal1","is_anonymous":false}',true);
do $$ declare v_link uuid; begin
  v_link := public.es_accept_invite(current_setting('test.invite2'),array['cardiaco']);
  if v_link <> current_setting('test.link')::uuid then raise exception 'FAIL: consent renewal created a different active link'; end if;
end $$;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000002","role":"authenticated","aal":"aal2","is_anonymous":false}',true);
do $$ begin
  if (select count(*) from public.es_entries) <> 1 or not exists(select 1 from public.es_entries where category = 'cardiaco') then raise exception 'FAIL: consent renewal not applied correctly'; end if;
end $$;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000001","role":"authenticated","aal":"aal1","is_anonymous":false}',true);
select public.es_revoke_link(current_setting('test.link')::uuid);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000002","role":"authenticated","aal":"aal2","is_anonymous":false}',true);
do $$ begin if exists(select 1 from public.es_links) then raise exception 'FAIL: revoked link still visible'; end if; end $$;
reset role;
select 'authorization_tests_passed' as result;
