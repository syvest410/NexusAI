<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/456eef45-adae-4f67-b04a-15b228d5ec53

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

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
