// Урок 14 курса React «useState — часть 2» (15.12.2026).
//   node tools/react14/build.mjs   → lessons/react/13-usestate-2.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 13 — useState, перерисовка, Components; с Урока 14 — очередь обновлений).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-14.md (раунд — urok-14/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r14.src.jsx'), join(root, 'lessons/react/13-usestate-2.jsx'), 'react'], { stdio: 'inherit' });
