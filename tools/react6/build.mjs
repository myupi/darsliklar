// Урок 6 курса React «Import и export» (15.12.2026).
//   node tools/react6/build.mjs   → lessons/react/05-import-export.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (разбор JSX, ошибки Oxc, предупреждения React 19), выражения в { } — ядро tools/jsengine.
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-06.md (раунд — urok-06/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r6.src.jsx'), join(root, 'lessons/react/05-import-export.jsx'), 'react'], { stdio: 'inherit' });
