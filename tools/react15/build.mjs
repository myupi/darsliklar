// Урок 15 курса React «Условный рендеринг» (16.12.2026).
//   node tools/react15/build.mjs   → lessons/react/14-uslovnyj-rendering.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 13 — useState, перерисовка, Components; с Урока 14 — очередь обновлений; с Урока 15 — теги внутри выражений и ранний return).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-15.md (раунд — urok-15/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r15.src.jsx'), join(root, 'lessons/react/14-uslovnyj-rendering.jsx'), 'react'], { stdio: 'inherit' });
