# StudySmart

StudySmart is a free, mobile-friendly study website prototype built with HTML, CSS and JavaScript.

## Current features
- **Study helper:** gives a simple structure for learning a topic and can hand a question to ChatGPT in a separate tab.
- **Practice quiz maker:** turns pasted notes into recall prompts locally in your browser.
- **Weekly planner:** add sessions, mark them complete, undo completion, delete sessions, and view your completion percentage.
- **Installable website:** includes a web app manifest and icon. On a supported Android browser, open the site menu and choose **Add to Home screen** or **Install app** if offered.
- **Offline support:** the service worker caches the app shell after the first successful visit. Some browser features, including opening ChatGPT, still need internet access.

## Important AI limitation
The ChatGPT buttons open ChatGPT separately; they do not mean an AI model is running inside StudySmart. A true in-app AI tutor/quiz generator requires a secure server-side AI integration and an AI provider account. Provider usage may cost money. Never put API keys, passwords, or private tokens in this public repository or in browser JavaScript.

## Publish
The GitHub Actions workflow in `.github/workflows/pages.yml` publishes the site on pushes to `main`, provided GitHub Pages is enabled with **GitHub Actions** as its source in repository Settings → Pages.

## Privacy
Planner entries are stored in the browser's local storage on the device. Avoid entering personal or identifying information into study prompts. Clearing browser site data can remove locally saved sessions.
