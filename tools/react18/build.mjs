// Урок 18 курса React «Input и useState» (16.12.2026).
//   node tools/react18/build.mjs   → lessons/react/17-input-i-usestate.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 13 — useState, перерисовка, Components; с Урока 14 — очередь обновлений; с Урока 15 — теги внутри выражений и ранний return; с Урока 16 — тег как значение: map, key; с Урока 17 — компоненты в map и стиль от props в styled; с Урока 18 — поле ввода: onChange на каждую букву).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-18.md (раунд — urok-18/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r18.src.jsx'), join(root, 'lessons/react/17-input-i-usestate.jsx'), 'react'], { stdio: 'inherit' });
