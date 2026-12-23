// Урок 21 курса React «Поиск и фильтрация» (16.12.2026).
//   node tools/react21/build.mjs   → lessons/react/20-poisk-i-filtraciya.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 13 — useState, перерисовка, Components; с Урока 18 — поле ввода; с Урока 19 — функция в props; с Урока 20 — отправка формы; Урок 21 — filter, includes, toLowerCase ядра без новых правок движка).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-21.md (раунд — urok-21/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r21.src.jsx'), join(root, 'lessons/react/20-poisk-i-filtraciya.jsx'), 'react'], { stdio: 'inherit' });
