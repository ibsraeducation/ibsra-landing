# Setup: email signups in Supabase + notification to hello@ibsra.com

1. **Create the table.** Supabase dashboard > SQL Editor > run `supabase/migrations/001_signups.sql`, then `002_add_name.sql`.
2. **Connect the page.** Put your Project URL and anon public key (Project Settings > API) in `config.js`.
3. **Email sender.** Create a Resend account, verify the `ibsra.com` domain, and create an API key.
4. **Deploy the function** (Supabase CLI, from this folder):
   ```
   supabase link --project-ref <your-project-ref>
   supabase secrets set RESEND_API_KEY=<resend key> WEBHOOK_SECRET=<long random string> FROM_EMAIL="IBSRA <hello@ibsra.com>"
   supabase functions deploy notify-signup --no-verify-jwt
   ```
5. **Trigger it.** Dashboard > Database > Webhooks > Create: table `signups`, event `Insert`,
   type HTTP Request, method POST, URL `https://<project-ref>.functions.supabase.co/notify-signup`,
   add header `x-webhook-secret` with the same string as `WEBHOOK_SECRET`.
6. **Test.** Submit an email on the page: a row appears in Table Editor > signups and an email arrives at hello@ibsra.com.

Notes: the anon key is public by design. Row level security allows inserts only, so the list cannot be read from the browser.
