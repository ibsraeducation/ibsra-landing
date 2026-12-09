// Sends an email to hello@ibsra.com whenever a row is inserted into public.signups.
// Triggered by a Supabase Database Webhook (INSERT on signups).
// Secrets: WEBHOOK_SECRET, RESEND_API_KEY, optional FROM_EMAIL.

const TO = "hello@ibsra.com";

Deno.serve(async (req) => {
  if (req.headers.get("x-webhook-secret") !== Deno.env.get("WEBHOOK_SECRET")) {
    return new Response("unauthorized", { status: 401 });
  }

  const payload = await req.json().catch(() => null);
  if (!payload || payload.type !== "INSERT" || !payload.record?.email) {
    return new Response("ignored", { status: 200 });
  }

  const { name, email, created_at } = payload.record;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: Deno.env.get("FROM_EMAIL") ?? "IBSRA <onboarding@resend.dev>",
      to: [TO],
      subject: `New IBSRA signup: ${name ?? ""} <${email}>`,
      text: `Name: ${name ?? "-"}
Email: ${email}
Joined: ${created_at}`,
    }),
  });

  if (!res.ok) {
    return new Response(`email failed: ${await res.text()}`, { status: 502 });
  }
  return new Response("sent", { status: 200 });
});
