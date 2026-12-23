// Урок 22 курса React «Поиск и фильтрация» (16.12.2026).
//   node tools/react22/build.mjs   → lessons/react/21-router-1.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 13 — useState, перерисовка, Components; с Урока 18 — поле ввода; с Урока 19 — функция в props; с Урока 20 — отправка формы; Урок 22 — filter, includes, toLowerCase ядра без новых правок движка).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-21.md (раунд — urok-21/).
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { naborRedaktor } from '../redaktor28/nabor.mjs';
import { minLessonCss } from '../jsscreens/min-css.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const gen = join(here, 'gen');
mkdirSync(gen, { recursive: true });
naborRedaktor(gen);
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r22.src.jsx'), join(root, 'lessons/react/21-router-1.jsx'), 'react'], { stdio: 'inherit' });
// Ужатие LESSON_CSS (21.12.2026: с подсветкой текста между тегами вес подошёл к норме 400 КБ).
minLessonCss(join(root, 'lessons/react/21-router-1.jsx'));
