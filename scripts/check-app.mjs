import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const match = html.match(/<script>([\\s\\S]*?)<\\/script>/);
if (!match) throw new Error('Could not find the app JavaScript block.');
new Function(match[1]);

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

const manifest = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
if (manifest.name !== 'Smart AI' || manifest.short_name !== 'Smart AI') {
  throw new Error('The install manifest must use the Smart AI name.');
}

console.log('Smart AI checks passed: app and Worker JavaScript syntax, required controls, AI modes and app branding.');
