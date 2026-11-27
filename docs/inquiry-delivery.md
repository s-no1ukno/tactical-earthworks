# Contact form delivery

The front-end form is usable in **preview mode** immediately, with no secrets required. It explicitly says inquiries are **not sent or saved**.

## Activating email delivery
1. Pick your official inbox and verify your sending domain with an email provider (the example route uses Resend).
2. Copy `.env.example` to `.env.local` in your existing Next project.
3. Fill `RESEND_API_KEY`, `INQUIRY_FROM_EMAIL` and `INQUIRY_TO_EMAIL` with actual values. Never commit these secrets.
4. Restart the local dev server. The submit label will change from **Preview inquiry** to **Send inquiry**.
5. Test successful delivery, errors, reply-to behavior and both audience options with a controlled test inbox.
6. Verify the sending domain for production and configure secrets in your hosting environment.

## Security/operational notes
- The server validates input lengths and types again. HTML content is escaped in notification emails.
- The hidden honeypot helps with basic bots but is **not sufficient** for a public-facing contact endpoint.
- Add rate limiting, bot challenges (e.g. Turnstile), abuse monitoring and a real security review before opening the public endpoint.
- No file uploads in V4. Add them with explicit secure storage/size/retention controls in a later phase.
- The endpoint does not store contact data in a database; delivered emails will exist in the recipient inbox/email provider.
- Set an appropriate privacy notice reflecting actual handling of contact details.
- Don't add any form analytics that captures free-text inquiry details.

## Route behavior
- `POST /api/inquiry` returns 503 when email delivery is not configured.
- With valid configuration, it validates JSON fields and sends via provider HTTP API.
- Client UI distinguishes preview-only and sending states.
