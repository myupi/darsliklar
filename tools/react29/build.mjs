// Урок 29 курса React «Сайт в интернете: GitHub и Vercel» (17.12.2026).
//   node tools/react29/build.mjs   → lessons/react/28-sajt-v-internete.jsx
// Облик — общий набор naborRedaktor в gen/; сайт — движок курса (tools/rxengine), github.com и vercel.com — классы курса Git.
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-29.md (раунд — urok-29/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r29.src.jsx'), join(root, 'lessons/react/28-sajt-v-internete.jsx'), 'react'], { stdio: 'inherit' });
// Вес (норма 400 КБ gzip; 19.12.2026 — с экраном «как на видео» вышло больше): из LESSON_CSS вырезаются комментарии и лишние пробелы.
minLessonCss(join(root, 'lessons/react/28-sajt-v-internete.jsx'));
