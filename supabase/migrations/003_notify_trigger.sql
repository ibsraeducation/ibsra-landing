-- Calls the notify-signup edge function after each new signup.
-- Replace __WEBHOOK_SECRET__ with the same value as the function's WEBHOOK_SECRET secret before running.
create extension if not exists pg_net with schema extensions;

create or replace function public.notify_signup()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform net.http_post(
    url := 'https://rtutioamxwlihudawhmc.supabase.co/functions/v1/notify-signup',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-webhook-secret', '__WEBHOOK_SECRET__'),
    body := jsonb_build_object('type', 'INSERT', 'record', to_jsonb(new))
  );
  return new;
exception when others then
  return new; -- never block a signup because the notification failed
end;
$$;

revoke all on function public.notify_signup() from public, anon, authenticated;

drop trigger if exists on_signup_notify on public.signups;
create trigger on_signup_notify after insert on public.signups
  for each row execute function public.notify_signup();
