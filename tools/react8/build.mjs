// Урок 8 курса React «Props и повторное использование» (15.12.2026).
//   node tools/react8/build.mjs   → lessons/react/07-props-povtornoe-ispolzovanie.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (разбор JSX, ошибки Oxc, предупреждения React 19), выражения в { } — ядро tools/jsengine.
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-08.md (раунд — urok-08/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r8.src.jsx'), join(root, 'lessons/react/07-props-povtornoe-ispolzovanie.jsx'), 'react'], { stdio: 'inherit' });
