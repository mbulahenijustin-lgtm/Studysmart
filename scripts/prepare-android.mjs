import { cp, mkdir, rm } from 'node:fs/promises';

const files = ['index.html', 'manifest.webmanifest', 'service-worker.js', 'icon.svg'];
await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });
for (const file of files) {
  await cp(file, `www/${file}`);
}
console.log('Prepared StudySmart web files for Android packaging.');
