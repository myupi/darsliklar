// Урок 19 курса React «Данные от ребёнка к родителю» (16.12.2026).
//   node tools/react19/build.mjs   → lessons/react/18-dannye-ot-rebyonka.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 13 — useState, перерисовка, Components; с Урока 18 — поле ввода; с Урока 19 — функция в props: имена тела App в другом компоненте не видны, set чужого компонента при отрисовке — «Cannot update a component…» и зависшая вкладка).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-19.md (раунд — urok-19/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r19.src.jsx'), join(root, 'lessons/react/18-dannye-ot-rebyonka.jsx'), 'react'], { stdio: 'inherit' });
