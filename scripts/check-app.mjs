import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.indexOf('</script>', scriptStart);
if (scriptStart === -1 || scriptEnd === -1) {
  throw new Error('Could not find the app JavaScript block.');
}
new Function(html.slice(scriptStart + '<script>'.length, scriptEnd));

const requiredIds = [
  'assistantInput', 'sendAssistant', 'clearAssistant',
  'topic', 'question', 'askTutorAI', 'notes', 'makeQuiz',
  'askQuizAI', 'subject', 'addTask', 'tasks',
  'progressText', 'progressFill', 'progressBar'
];
for (const id of requiredIds) {
  if (!html.includes('id="' + id + '"')) {
    throw new Error('Missing required Smart AI app element: ' + id);
  }
}
if (html.includes('StudySmart')) {
  throw new Error('Old StudySmart branding remains in index.html.');
}

const worker = readFileSync('worker/index.js', 'utf8');
new Function(worker.replace('export default {', 'const SmartAIWorker = {'));
if (!worker.includes('["assistant", "tutor", "quiz"]')) {
  throw new Error('Smart AI Worker is missing assistant, tutor or quiz mode.');
}
if (!worker.includes('You are Smart AI')) {
  throw new Error('Smart AI Worker instructions are missing the app identity.');
}
if (!worker.includes('X-Content-Type-Options') || !worker.includes('Cache-Control')) {
  throw new Error('Smart AI Worker security and cache headers are missing.');
}
if (!worker.includes('text.length > 6000')) {
  throw new Error('Smart AI Worker request-size validation is missing.');
}

const workerConfig = readFileSync('wrangler.toml', 'utf8');
for (const setting of ['name = "studysmart"', 'main = "worker/index.js"', 'binding = "AI"']) {
  if (!workerConfig.includes(setting)) {
    throw new Error('Cloudflare Worker deployment config is missing: ' + setting);
  }
}

if (!html.includes('meta property="og:title"') || !html.includes('name="description"')) {
  throw new Error('Smart AI social preview or search description metadata is missing.');
}
if ((html.match(/data-prompt=/g) || []).length < 3) {
  throw new Error('Smart AI needs at least three example prompts for new users.');
}
if (!html.includes('ArrowRight') || !html.includes('aria-hidden')) {
  throw new Error('Smart AI accessible keyboard tab navigation is missing.');
}
if (!html.includes('AbortController')) {
  throw new Error('Smart AI request timeout handling is missing.');
}

const privacy = readFileSync('privacy.html', 'utf8');
if (!privacy.includes('AI questions and messages') || !privacy.includes('Planner information')) {
  throw new Error('Smart AI privacy information is incomplete.');
}
const serviceWorker = readFileSync('service-worker.js', 'utf8');
if (!serviceWorker.includes('./privacy.html')) {
  throw new Error('Smart AI privacy page is not included in the offline app shell.');
}

const manifest = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
if (manifest.name !== 'Smart AI' || manifest.short_name !== 'Smart AI') {
  throw new Error('The install manifest must use the Smart AI name.');
}

console.log('Smart AI checks passed: app and Worker syntax, root deployment config, required controls, AI modes, branding, accessibility, onboarding and request safeguards.');
