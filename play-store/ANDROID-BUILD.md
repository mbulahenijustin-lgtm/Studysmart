# Android packaging setup

This repository now includes a Capacitor-based Android project generator.

## What it does
- Copies the current StudySmart website files into a local web bundle.
- Generates a native Android wrapper with application ID `za.co.studysmart.app`.
- Provides a manually triggered GitHub Actions workflow that builds an **unsigned** Android App Bundle (AAB) for testing the packaging process.

## Run the build
1. Open the repository's **Actions** tab.
2. Select **Build StudySmart Android bundle (unsigned)**.
3. Choose **Run workflow**.
4. When it finishes, download the `StudySmart-unsigned-AAB` artifact.

## Important release limitation
The generated AAB is unsigned and is **not ready for Google Play upload**. A Play release needs a properly signed bundle, secure signing-key management, testing, store assets, accurate privacy and Data safety declarations, and adult-managed Play Console submission. Never put a keystore, passwords, API keys, or signing secrets in the repository. A parent/guardian should manage the Play Console account and any signing credentials.

This setup packages the current website as it exists. It does not add a live AI tutor or integrated AI quiz service. Those features are not currently implemented.
