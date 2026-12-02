# Cloudflare Worker

The Worker retains Firebase ID token verification, a bounded Groq JSON
completion client, Turnstile verification, the Cloudflare per-IP burst limit,
and atomic Cloudflare D1 quotas. The default handler returns 404 for all
requests. The SPA has no Worker calls.

`verifyChallenge` checks the configured hostname and expected action.
`reserveUsage` enforces the shared limit of 100 attempts per UTC day and
prevents replay of a challenge across midnight. The D1 schema is in
`worker/quota.sql`. Keep `TURNSTILE_SECRET_KEY` and `GROQ_API_KEY` in
Worker secrets. The Groq client requires `FREE_PLAN_CONFIRMED=true`.

Run the fixture-based checks locally with Node 22+.

```sh
node --test worker/checks.test.mjs
```

Use `pnpm worker:dev` to start the local Worker. The manual release workflow
uses `worker/wrangler.example.json`.
