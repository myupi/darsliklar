// Урок 24 курса React «Сайт на нескольких языках» (16.12.2026).
//   node tools/react24/build.mjs   → lessons/react/23-i18n.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 22 — React Router; с Урока 24 — i18next и react-i18next: файл словарей из main.jsx, t, запасной язык, changeLanguage).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-24.md (раунд — urok-24/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r24.src.jsx'), join(root, 'lessons/react/23-i18n.jsx'), 'react'], { stdio: 'inherit' });
// Ужатие LESSON_CSS (21.12.2026: с подсветкой текста между тегами вес подошёл к норме 400 КБ).
minLessonCss(join(root, 'lessons/react/23-i18n.jsx'));
