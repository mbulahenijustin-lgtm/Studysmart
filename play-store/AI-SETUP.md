# StudySmart AI setup (adult-assisted)

The public GitHub Pages site cannot safely hold an AI provider key. This repository now includes a starter Cloudflare Worker at `worker/index.js`. It is not active until an adult configures and deploys it.

## Before starting
- A parent/guardian or other responsible adult must own and manage the Cloudflare account and review its current age, terms, privacy, and AI usage requirements.
- Check current Workers AI pricing and free-use limits before enabling it. Do not add a payment method or spend money without the adult's approval.
- Never commit API keys, passwords, account tokens, or private information to GitHub.

## Adult setup outline
1. In an adult-managed Cloudflare account, create a Worker.
2. Copy the contents of `worker/index.js` into the Worker editor.
3. Add a Workers AI binding named `AI` to the Worker.
4. Deploy and test the Worker with a harmless school question.
5. Review Cloudflare's current CORS, privacy, data-retention, and AI terms before allowing public use.

## Current status
- This is backend starter code only.
- The live StudySmart website does not call this Worker yet.
- No AI account, key, binding, or deployment has been created.
- The existing local practice tools and ChatGPT handoff remain available.
- Do not claim StudySmart has live in-app AI until the Worker is configured, connected to the site, tested, and deployed.

## Safety and privacy
StudySmart is intended for school learning. Do not send names, school details, contact information, passwords, or other personal information. The Worker limits submitted text and asks the model to keep explanations age-appropriate.
