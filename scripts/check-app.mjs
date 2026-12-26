import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const match = html.match(/<script>([\s\S]*?)<\/script>/);
if (!match) throw new Error('Could not find the app JavaScript block.');

new Function(match[1]);

const requiredIds = [
  'assistantInput', 'sendAssistant', 'topic', 'question', 'askTutorAI', 'notes', 'makeQuiz',
  'askQuizAI', 'subject', 'addTask', 'tasks',
  'progressText', 'progressFill', 'progressBar', 'clearAssistant'
];
for (const id of requiredIds) {
  if (!html.includes('id="' + id + '"')) {
    throw new Error('Missing required app element: ' + id);
  }
}

console.log('Smart AI checks passed: JavaScript syntax and key app elements.');
