# Umsetzia

Umsetzia is a Germany-first website and workflow automation service for small businesses. The current website is a pre-launch build; contact and legal details must be completed before public business launch.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. For local Vercel Function testing, configure the required server-side variables in a local environment file that is never committed.
3. Run the app with `vercel dev` to exercise the API route, or use `npm run dev` for frontend-only work.

## AI provider configuration

AI requests are routed through the server-side `/api/generate-strategy` endpoint. Provider credentials must only be stored as server-side Vercel Environment Variables; never add them to Vite client variables (for example, `VITE_*`) or commit them to the repository.

Supported strategy providers:

- `AI_PROVIDER=gemini` (default): requires `GEMINI_API_KEY`; optional `GEMINI_MODEL`.
- `AI_PROVIDER=openai`: requires `OPENAI_API_KEY`; optional `OPENAI_MODEL` (defaults to `gpt-4o-mini`).

Set `AI_PROVIDER` separately for Preview and Production in Vercel. Only configure the key for the selected provider. OpenAI requests use the Responses API with Structured Outputs and `store: false`.

Anthropic Claude and additional providers are intentionally not enabled yet. Add them through the same server-side provider adapter after comparing quality, latency, privacy requirements, and actual per-task cost. The browser must never choose a provider or submit provider credentials.


### Required rate-limit configuration

The public strategy endpoint fails closed unless Upstash Redis rate limiting is configured. Create a Redis database in Upstash and add these server-side Vercel Environment Variables for Preview, Production, and Development:

- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

The endpoint allows 10 strategy requests per minute per client IP (the IP is SHA-256 hashed before it is used as a Redis key). If the rate-limit service is unavailable, the endpoint returns HTTP 503 rather than processing an unmetered paid AI request. Do not expose either value to the browser or commit them to Git.

## Website contact configuration

Set `VITE_CONTACT_EMAIL` to the official public business inbox before enabling the enquiry and call-request handoff. This value is intentionally public because it appears as the recipient in a visitor's email draft. The forms do not submit or store visitor details on the site; they open the visitor's email application for review and manual sending. Do not put secret credentials in `VITE_*` variables.

The `/impressum`, `/datenschutz` and `/bedingungen` pages are clearly marked pre-launch drafts. Complete them for the actual legal operator, website data flows, tools and customer contracts before public business launch.
