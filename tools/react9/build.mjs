// Урок 9 курса React «React Icons и npm» (15.12.2026).
//   node tools/react9/build.mjs   → lessons/react/08-react-icons-npm.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 9 — пакеты npm и иконки react-icons).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-09.md (раунд — urok-09/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r9.src.jsx'), join(root, 'lessons/react/08-react-icons-npm.jsx'), 'react'], { stdio: 'inherit' });
// Ужатие LESSON_CSS (19.12.2026: с переводом сайта на язык урока вес перешёл норму 400 КБ).
minLessonCss(join(root, 'lessons/react/08-react-icons-npm.jsx'));
