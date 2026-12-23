// Урок 1 курса React «Что такое React» (14.12.2026).
//   node tools/react1/build.mjs   → lessons/react/01q1-chto-takoe-react.jsx
// Облик — общий набор naborRedaktor (шапка и низ CoddyCamp, Коди, панели, окно Chrome) в gen/; свои — r1-screens.jsx, r1.css.
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-01.md (раунд — urok-01/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r1.src.jsx'), join(root, 'lessons/react/01q1-chto-takoe-react.jsx'), 'react'], { stdio: 'inherit' });
