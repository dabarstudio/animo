-- Ânimo · notificações
create table if not exists public.animo_subs(
  endpoint text primary key, p256dh text not null, auth text not null,
  n int not null default 5, a text not null default '08:00', b text not null default '21:00',
  tz text not null default 'America/Sao_Paulo', last_slot text,
  created_at timestamptz default now(), updated_at timestamptz default now());
create table if not exists public.animo_cfg(k text primary key, v text not null);
alter table public.animo_subs enable row level security;
alter table public.animo_cfg enable row level security;
revoke all on public.animo_subs, public.animo_cfg from anon, authenticated;
grant select, insert, update, delete on public.animo_subs, public.animo_cfg to service_role;
insert into public.animo_cfg(k,v) values('cron', replace(gen_random_uuid()::text||gen_random_uuid()::text,'-','')) on conflict (k) do nothing;
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule('animo-push','*/15 * * * *', $$
  select net.http_post(
    url := 'https://yrsyfpgvrqbrdnvhlssk.supabase.co/functions/v1/animo-push',
    headers := jsonb_build_object('Content-Type','application/json'),
    body := jsonb_build_object('mode','cron','secret',(select v from public.animo_cfg where k='cron')))
$$);

-- Robô do Instagram
create table if not exists public.animo_ig_log(id bigserial primary key, item text not null, ok boolean not null, info text, at timestamptz default now());
alter table public.animo_ig_log enable row level security;
revoke all on public.animo_ig_log from anon, authenticated;
grant select, insert on public.animo_ig_log to service_role;
grant usage, select on sequence public.animo_ig_log_id_seq to service_role;
select cron.schedule('animo-ig','*/15 * * * *', $$
  select net.http_post(
    url := 'https://yrsyfpgvrqbrdnvhlssk.supabase.co/functions/v1/animo-ig',
    headers := jsonb_build_object('Content-Type','application/json'),
    body := jsonb_build_object('mode','cron','secret',(select v from public.animo_cfg where k='cron')),
    timeout_milliseconds := 120000)
$$);
