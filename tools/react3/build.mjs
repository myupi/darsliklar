// Урок 3 курса React «JSX» (15.12.2026).
//   node tools/react3/build.mjs   → lessons/react/02-jsx.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (разбор JSX, ошибки Oxc, предупреждения React 19).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-03.md (раунд — urok-03/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r3.src.jsx'), join(root, 'lessons/react/02-jsx.jsx'), 'react'], { stdio: 'inherit' });
