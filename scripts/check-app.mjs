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
if (!worker.includes('MAX_TEXT_CHARS = 6000') || !worker.includes('MAX_BODY_BYTES')) {
  throw new Error('Smart AI Worker request-size validation is missing.');
}
if (!worker.includes('choices?.[0]?.message?.content')) {
  throw new Error('Smart AI Worker must read chat-completion model responses.');
}
if (!worker.includes('request.text()') || !worker.includes('application/json')) {
  throw new Error('Smart AI Worker must validate and safely parse JSON requests.');
}
if (!worker.includes('url.pathname !== "/health"')) {
  throw new Error('Smart AI Worker health endpoint is missing.');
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
if (!html.includes('tasks.length>=100') || !html.includes('subject.length>80') || !html.includes('localStorage.setItem')) {
  throw new Error('Smart AI planner limits and local storage safeguards are missing.');
}

const privacy = readFileSync('privacy.html', 'utf8');
if (!privacy.includes('AI questions and messages') || !privacy.includes('Planner information')) {
  throw new Error('Smart AI privacy information is incomplete.');
}
const serviceWorker = readFileSync('service-worker.js', 'utf8');
if (!serviceWorker.includes('./privacy.html') || !serviceWorker.includes('smart-ai-v8')) {
  throw new Error('Smart AI offline app shell or cache version is out of date.');
}

const manifest = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
if (manifest.name !== 'Smart AI' || manifest.short_name !== 'Smart AI') {
  throw new Error('The install manifest must use the Smart AI name.');
}


const workerModule = await import('data:text/javascript;base64,' + Buffer.from(worker).toString('base64'));
const workerFetch = workerModule.default.fetch;
const allowedOrigin = 'https://mbulahenijustin-lgtm.github.io';
const makeRequest = (path, method = 'GET', body, origin = allowedOrigin, contentType = 'application/json') => new Request('https://smart-ai-test.workers.dev' + path, {
  method,
  headers: { Origin: origin, ...(body === undefined ? {} : { 'Content-Type': contentType }) },
  ...(body === undefined ? {} : { body })
});
const mockAI = { run: async () => ({ response: 'Smart AI test response' }) };

let response = await workerFetch(makeRequest('/health'), { AI: mockAI });
if (response.status !== 200 || !(await response.json()).aiConfigured) throw new Error('Worker health check failed.');

response = await workerFetch(makeRequest('/health', 'GET', undefined, 'https://untrusted.example'), { AI: mockAI });
if (response.status !== 403) throw new Error('Worker must reject untrusted origins.');

response = await workerFetch(makeRequest('/api', 'GET'), { AI: mockAI });
if (response.status !== 404) throw new Error('Worker must return 404 for unknown paths.');

response = await workerFetch(makeRequest('/', 'POST', '{bad json'), { AI: mockAI });
if (response.status !== 400) throw new Error('Worker must reject malformed JSON.');

response = await workerFetch(makeRequest('/', 'POST', JSON.stringify({ mode: 'unknown', text: 'Hello' })), { AI: mockAI });
if (response.status !== 400) throw new Error('Worker must reject unsupported AI modes.');

response = await workerFetch(makeRequest('/', 'POST', JSON.stringify({ mode: 'assistant', text: 'Hello' }), allowedOrigin, 'text/plain'), { AI: mockAI });
if (response.status !== 415) throw new Error('Worker must require JSON content type.');

response = await workerFetch(makeRequest('/', 'POST', JSON.stringify({ mode: 'assistant', text: 'x'.repeat(17000) })), { AI: mockAI });
if (response.status !== 413) throw new Error('Worker must reject oversized request bodies.');

response = await workerFetch(makeRequest('/', 'POST', JSON.stringify({ mode: 'assistant', text: 'Hello' })), {});
if (response.status !== 503) throw new Error('Worker must report a missing AI binding clearly.');

response = await workerFetch(makeRequest('/', 'POST', JSON.stringify({ mode: 'assistant', text: 'Hello' })), { AI: mockAI });
const successBody = await response.json();

if (response.status !== 200 || successBody.answer !== 'Smart AI test response') throw new Error('Worker successful AI request smoke test failed.');

const chatCompletionAI = { run: async () => ({ choices: [{ message: { content: 'Chat completion response works.' } }] }) };
response = await workerFetch(makeRequest('/', 'POST', JSON.stringify({ mode: 'tutor', text: 'Explain fractions.' })), { AI: chatCompletionAI });
const chatBody = await response.json();
if (response.status !== 200 || chatBody.answer !== 'Chat completion response works.') throw new Error('Worker must extract chat-completion message content.');

const emptyAI = { run: async () => ({ choices: [] }) };
response = await workerFetch(makeRequest('/', 'POST', JSON.stringify({ mode: 'assistant', text: 'Hello' })), { AI: emptyAI });
if (response.status !== 502) throw new Error('Worker must handle empty AI responses safely.');


console.log('Smart AI checks passed: app and Worker syntax, root deployment config, required controls, AI modes, branding, accessibility, onboarding and request safeguards.');
