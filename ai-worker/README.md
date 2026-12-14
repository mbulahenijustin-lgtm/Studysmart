# StudySmart AI backend (starter)

This folder contains a Cloudflare Worker starter for a future in-app AI tutor and quiz generator.

## Important status

- This worker source is committed, but it is **not deployed**.
- The public StudySmart website does **not** call this worker yet.
- AI will not work until a parent/guardian helps set up and supervise a provider account, confirms any costs and usage limits, creates the API secret, and deploys the Worker.
- Do not put an API key in this repository, in the website JavaScript, or in a message/chat.

## Adult-managed setup

1. A parent/guardian reviews the provider's current pricing, privacy terms, and age/account requirements before creating or using any account.
2. Create a Cloudflare Worker from `worker.js`.
3. Set the Worker secret named `OPENAI_API_KEY` in the Cloudflare dashboard's secret/environment settings. Never commit the value.
4. Keep the Worker endpoint private until the adult has added usage limits, monitoring, and abuse protection. The starter restricts browser origins to the StudySmart Pages domain, but origin checks alone are not authentication or a spending limit.
5. Test with non-personal school notes and verify the response and provider usage.
6. Only after adult review should the website be connected to the Worker URL.

## Request contract

Send a JSON POST request to the deployed Worker:

- Tutor: `{"mode":"tutor","text":"Explain photosynthesis in simple steps"}`
- Quiz: `{"mode":"quiz","text":"Paste school notes here"}`

Successful response: `{"answer":"..."}`

The Worker limits input to 6,000 characters and uses a fixed model name. Confirm model availability and pricing before enabling it. Add provider-side budget/usage controls; CORS is not a substitute for rate limiting.

## Why this is not switched on yet

StudySmart is a public website. A provider API key must stay on the server, not in the browser. Deploying this starter without adult-managed account setup, usage controls, and testing could expose a secret or create unexpected charges.
