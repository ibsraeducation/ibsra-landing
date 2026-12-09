-- Adds the visitor's name to signups.
alter table public.signups add column if not exists name text;
alter table public.signups drop constraint if exists signups_name_length;
alter table public.signups add constraint signups_name_length check (name is null or char_length(name) between 1 and 100);
