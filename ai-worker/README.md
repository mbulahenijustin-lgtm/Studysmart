# StudySmart AI backend — adult-assisted setup

The canonical Cloudflare Worker source is `worker/index.js`. It uses a Workers AI binding named `AI` and does not require an API key in the public website.

## Important

- The Worker is source code only; it is **not deployed**.
- A parent/guardian must own and manage the Cloudflare account, review current terms, privacy, model availability, and usage limits.
- Do not add payment details, upgrade, or spend money without adult approval.
- Free quotas and model availability can change. Check Cloudflare's official documentation before activation:
  - https://developers.cloudflare.com/workers-ai/platform/pricing/
  - https://developers.cloudflare.com/workers-ai/models/

## Setup

1. Adult creates a Worker in an adult-managed Cloudflare account.
2. Copy `worker/index.js` into the Worker editor.
3. Add a Workers AI binding named `AI`.
4. Confirm `@cf/zai-org/glm-4.7-flash` is available to the account.
5. Deploy only after reviewing current terms and usage limits.
6. Test with harmless school notes.
7. Enter the Worker HTTPS `.workers.dev` URL in StudySmart's Home tab, save, and test.

## API contract

POST JSON:
- Tutor: `{"mode":"tutor","text":"Explain fractions"}`
- Quiz: `{"mode":"quiz","text":"Paste school notes"}`

The Worker restricts browser origins to the StudySmart GitHub Pages domain and limits input length. CORS is not authentication or abuse protection; an adult must monitor usage.

Never put credentials, API keys, account tokens, or signing secrets in this public repository. Do not submit personal or identifying information to the AI service.
