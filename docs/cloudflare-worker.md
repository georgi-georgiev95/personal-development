# Cloudflare Worker

The Worker retains Firebase ID token verification, a bounded Groq JSON
completion client, and atomic Cloudflare D1 quotas. The default handler returns
404 for all requests. The SPA has no Worker calls.

`reserveUsage` enforces five attempts per user and fifteen globally per UTC
day. The D1 schema is in `worker/quota.sql`. The Groq client uses
`GROQ_API_KEY` from Worker secrets and requires
`FREE_PLAN_CONFIRMED=true`. No paid fallback is configured.

Run the fixture-based checks locally with Node 22+.

```sh
node --test worker/checks.test.mjs
```

Use `pnpm worker:dev` to start the local Worker. The manual release workflow
uses `worker/wrangler.example.json`.
