# Smart AI

Smart AI is a free, mobile-friendly AI assistant and learning workspace built with HTML, CSS, JavaScript and an optional Cloudflare Workers AI connection.

## What Smart AI brings together
- **Smart AI Assistant:** an in-app general assistant for questions, ideas and writing when the optional Worker is connected.
- **AI Tutor:** age-appropriate explanations, worked examples and practice questions.
- **Quiz Maker:** creates revision quizzes from the learner's notes; includes offline recall prompts if AI is not connected.
- **Study Planner:** add sessions, mark them complete, undo completion, delete sessions and track progress.
- **Installable app:** includes a web app manifest and icon. On a supported Android browser, use **Add to Home screen** or **Install app** if offered.
- **Offline app shell:** the service worker caches the app shell after the first successful visit. AI features require an internet connection.

## AI connection and limitations
The in-app assistant, tutor and AI quiz maker require the optional Cloudflare Worker in `worker/index.js` and a Cloudflare Workers AI binding. The Worker currently calls the configured Cloudflare model. Availability, model quality, rate limits and provider terms can change. Smart AI does not claim to outperform Claude, DeepSeek or other AI systems; that would require fair, repeatable testing.

The **Use ChatGPT fallback** buttons open ChatGPT separately. This is a separate service, not the in-app Smart AI model. Never put API keys, passwords or private tokens in this public repository or browser JavaScript. A parent or guardian should manage cloud accounts and deployment settings.

## Run the checks
```sh
node scripts/check-app.mjs
```

## Publish
The GitHub Actions workflow in `.github/workflows/pages.yml` publishes the site on pushes to `main`, provided GitHub Pages is enabled with **GitHub Actions** as its source in repository Settings → Pages.

## Privacy
Planner entries are stored in local storage on the device. The in-app chat history exists only in the current page session and is not saved by the app. Avoid entering personal or identifying information into study prompts. Clearing browser site data can remove locally saved planner sessions.
