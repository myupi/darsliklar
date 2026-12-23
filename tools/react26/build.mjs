// Урок 26 курса React «Что такое API» (17.12.2026).
//   node tools/react26/build.mjs   → lessons/react/25-chto-takoe-api.jsx
// Облик — общий набор naborRedaktor в gen/; учебный сервер JSONPlaceholder и окно Chrome с JSON и Network — tools/rxengine/rx-api.jsx.
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-26.md (раунд — urok-26/).
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { naborRedaktor } from '../redaktor28/nabor.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const gen = join(here, 'gen');
mkdirSync(gen, { recursive: true });
naborRedaktor(gen);
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r26.src.jsx'), join(root, 'lessons/react/25-chto-takoe-api.jsx'), 'react'], { stdio: 'inherit' });
