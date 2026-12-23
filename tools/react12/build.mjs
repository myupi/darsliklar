// Урок 12 курса React «События» (15.12.2026).
//   node tools/react12/build.mjs   → lessons/react/11-sobytiya.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 12 — события).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-12.md (раунд — urok-12/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r12.src.jsx'), join(root, 'lessons/react/11-sobytiya.jsx'), 'react'], { stdio: 'inherit' });
