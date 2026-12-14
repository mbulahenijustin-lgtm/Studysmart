# StudySmart AI backend — free-tier setup

## Chosen service: Cloudflare Workers AI

Cloudflare currently documents a Workers Free plan allocation of **10,000 Neurons per day** for Workers AI. When the free allocation is exhausted, AI requests stop until the daily reset on the Free plan; do not upgrade or add a payment method. The model selected here is `@cf/zai-org/glm-4.7-flash`, which Cloudflare lists among models available on Workers Free.

Free quotas and model availability can change. Check the official pricing page before activation:
https://developers.cloudflare.com/workers-ai/platform/pricing/

Model catalog:
https://developers.cloudflare.com/workers-ai/models/

## Current status

- The Worker code is ready to use Cloudflare's built-in AI binding.
- No OpenAI API key or other provider API key is needed.
- The Worker is **not deployed**, and the website is **not yet connected** to it.
- A parent/guardian must review and manage the Cloudflare account and deployment. Do not create an account by bypassing age rules, add payment details, or upgrade to a paid plan.
- Keep the Worker on the Free plan. If the free quota is reached, let requests pause until the quota resets.

## Adult-managed setup

1. A parent/guardian reviews Cloudflare's current terms, privacy information, and free-tier limits.
2. Create a Worker from `worker.js` in the Cloudflare dashboard.
3. Add the Workers AI binding named `AI` in the Worker's settings (Settings → Bindings → AI).
4. Deploy the Worker using the Free plan only. Do not enable a paid plan or paid model.
5. Test with non-personal school notes and check usage in the Cloudflare dashboard.
6. After deployment, the adult can provide the public Worker URL so the website can be connected. Never share account passwords or private tokens.

## Request contract

POST JSON to the Worker:

- Tutor: `{"mode":"tutor","text":"Explain photosynthesis in simple steps"}`
- Quiz: `{"mode":"quiz","text":"Paste school notes here"}`

Success: `{"answer":"..."}`

The Worker accepts only tutor/quiz modes, limits input to 6,000 characters, and allows browser requests only from the StudySmart GitHub Pages origin. Origin checks are not full authentication or abuse protection; an adult should monitor usage.
