-- Email signups from the landing page.
create table if not exists public.signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now(),
  constraint signups_email_format check (
    char_length(email) <= 254 and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  )
);

-- One row per address, case-insensitive.
create unique index if not exists signups_email_unique on public.signups (lower(email));

alter table public.signups enable row level security;

-- Visitors (anon) may only add their own signup. Nobody can read, update or delete via the API.
drop policy if exists "anon can insert signups" on public.signups;
create policy "anon can insert signups"
  on public.signups for insert
  to anon
  with check (true);

grant insert on public.signups to anon;
