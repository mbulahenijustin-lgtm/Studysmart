# Smart AI

Smart AI is a mobile-friendly assistant and learning workspace. It brings general questions, writing and brainstorming together with an AI Tutor, Quiz Maker and Study Planner in one simple app.

## What people can do
- **Smart AI Assistant:** ask questions, explore ideas, plan projects and improve writing.
- **AI Tutor:** get step-by-step, age-appropriate explanations and practice questions.
- **Quiz Maker:** create revision quizzes from supplied notes, with offline recall prompts as a fallback.
- **Study Planner:** add sessions, mark them complete, undo completion, delete sessions and track progress.
- **Quick starts:** example prompts help new users get started.
- **Accessible navigation:** keyboard-operable tabs, visible focus styles and reduced-motion support.
- **Installable app:** includes a web app manifest and icon. On supported Android browsers, use **Add to Home screen** or **Install app** if offered.
- **Offline app shell:** the service worker caches the app shell after the first successful visit. AI features require an internet connection.

## AI connection and limitations
The in-app assistant, tutor and AI quiz maker require the Cloudflare Worker in `worker/index.js`, the root `wrangler.toml` deployment configuration, and a Cloudflare Workers AI binding. The Worker exposes `/health` for connection checks, restricts browser requests to the GitHub Pages origin, validates JSON requests, and rejects oversized input. Availability, model quality, rate limits and provider terms can change. Cloudflare Workers AI model inference may incur usage charges; check the current Cloudflare pricing and account limits with a parent or guardian before enabling the AI binding. Do not assume that the in-app AI is unlimited or cost-free. The assistant is designed for a broad audience and uses age-appropriate safeguards. Smart AI does not claim to outperform other AI systems; that requires fair, repeatable testing.

The **Use ChatGPT fallback** buttons open ChatGPT separately. This is a separate service, not the in-app Smart AI model. Never put API keys, passwords or private tokens in this public repository or browser JavaScript. A parent or guardian should manage cloud accounts and deployment settings. After the Worker is deployed, save its HTTPS `workers.dev` address in the app's connection settings and use **Test connection**. A successful health check confirms the Worker and binding are present; send a real test message to confirm the AI model responds.

## Privacy
Planner entries are stored in local storage on the device. The in-app chat history exists only in the current page session and is not saved by the app. Avoid entering personal or identifying information. Clearing browser site data can remove locally saved planner sessions.

## Run the checks
```sh
node scripts/check-app.mjs
```

## Publish
The GitHub Actions workflow in `.github/workflows/pages.yml` publishes the site on pushes to `main`, provided GitHub Pages is enabled with **GitHub Actions** as its source in repository Settings → Pages.
