// Урок 10 курса React «CSS в React» (15.12.2026).
//   node tools/react10/build.mjs   → lessons/react/09-css-v-react.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 10 — CSS-файлы и style).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-10.md (раунд — urok-10/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r10.src.jsx'), join(root, 'lessons/react/09-css-v-react.jsx'), 'react'], { stdio: 'inherit' });
