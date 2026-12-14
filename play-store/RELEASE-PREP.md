# StudySmart — Google Play preparation pack

Status: preparation only. This repository currently contains a mobile-friendly website/PWA, not a signed Android App Bundle (AAB). This document does not mean the app has been submitted to or approved by Google Play.

## Draft store listing

**App name:** StudySmart

**Short description (draft):** Plan study sessions, organise revision, and practise with notes.

**Full description (draft):**
StudySmart helps learners organise their study routine in one simple place.

Features:
- Create a weekly study timetable.
- Add study sessions by subject, day, time, and duration.
- Mark sessions complete and track your planner progress.
- Paste your own notes to create local practice prompts.
- Use the study helper to structure a topic and open ChatGPT separately for additional help.

StudySmart is an early learning-planner prototype. The current version does not include a built-in AI tutor or an AI model running inside the app. The ChatGPT hand-off opens a separate service and may require an account and internet access.

**Category suggestion:** Education (confirm in Play Console).

**Support contact:** Add an adult-managed support email before submission. Do not publish a personal email address without a parent's/guardian's approval.

## Current technical facts

- The project is a static HTML/CSS/JavaScript website with a web app manifest and service worker.
- Planner information is saved in the browser's local storage on that device.
- The study helper and quiz prompts run locally; the ChatGPT hand-off opens ChatGPT separately.
- The site is published using GitHub Pages.
- No Android AAB, signing setup, or Play Store submission is included in this repository yet.

## Work required before Google Play submission

### Developer account — adult must handle
- A parent/guardian or other trusted adult who is legally eligible must own and manage the Play Console developer account.
- The adult must review Google's current age, identity, address, payment, testing, and registration requirements and decide whether to proceed.
- Never share passwords, one-time codes, identity documents, or payment details in chat.
- Do not enter a false age or use another person's identity without their informed permission.

### App packaging — development work
- Choose an Android packaging route (for example, a Trusted Web Activity or a Capacitor wrapper) and verify it meets current Play policies.
- Configure the Android application ID, app name, version code, version name, launcher icon, and required web-domain association if using a Trusted Web Activity.
- Build a release Android App Bundle (AAB), sign it securely, and keep signing credentials private.
- Test installation, navigation, offline behaviour, small screens, accessibility, and error states on real Android devices.
- Ensure the app works reliably and that every store-listing claim matches the actual app.

### Policy and store materials
- Write and publish a privacy policy that accurately describes local storage, any external services, and any data collection. Do not claim "no data collected" until verified against the final app and all SDKs/services.
- Complete the Play Console Data safety form, content rating questionnaire, target-audience declaration, app access instructions (if needed), and ads declaration accurately.
- Prepare final screenshots from the real app, a feature graphic, app icon, support contact, and store description.
- Review current Google Play policies, testing requirements, and any requirements that apply to the adult-owned developer account.
- Upload the AAB to an appropriate testing track, test it, fix issues, and only then request production review.

## Current safe option while preparing
The existing website can be opened on Android and, where the browser offers it, installed using the browser menu's "Add to Home screen" or "Install app" option. This does not publish it in Google Play.

## Release gate
Do not submit until an adult account owner has reviewed the costs and requirements, the Android package has been tested, and the privacy/policy declarations are accurate.
