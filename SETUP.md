# Setup: email signups in Supabase + notification to hello@ibsra.com

1. **Table (done on project ibsra-heros).** Migrations `001_signups.sql` and `002_add_name.sql` are applied. Re-run only for a new project.
2. **Page connected.** `config.js` already holds the project URL and public anon key.
3. **Email sender (done).** Resend with the verified `ibsra.com` domain; secrets `RESEND_API_KEY`, `WEBHOOK_SECRET` and `FROM_EMAIL` are set on the project.
4. **Function (done).** `notify-signup` is deployed with `--no-verify-jwt`.
5. **Trigger (done).** `003_notify_trigger.sql` runs after each insert on `signups` (replace `__WEBHOOK_SECRET__` with the real secret when applying to a new project).
6. **Test.** Submit an email on the page: a row appears in Table Editor > signups and an email arrives at hello@ibsra.com.

Notes: the anon key is public by design. Row level security allows inserts only, so the list cannot be read from the browser.
