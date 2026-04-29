create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  company text not null,
  domain text not null,
  candidates integer not null check (candidates >= 1),
  mode text not null,
  location text not null
);

alter table public.leads enable row level security;

create policy "Allow service role full access on leads"
on public.leads
as permissive
for all
to service_role
using (true)
with check (true);
