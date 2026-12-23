// Урок 30 курса React «Финальный проект» (17.12.2026).
//   node tools/react30/build.mjs   → lessons/react/29-final-proekt.jsx
// Облик — общий набор naborRedaktor в gen/; сайт ученика — движок курса (tools/rxengine), терминал, github.com и vercel.com —
// набор Урока 29 (tools/react29/r29-kit.jsx). Решение — docs/resheniya-react/urok-30.md (раунд — urok-30/).
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { naborRedaktor } from '../redaktor28/nabor.mjs';
import { minLessonCss } from '../jsscreens/min-css.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const gen = join(here, 'gen');
const out = join(root, 'lessons/react/29-final-proekt.jsx');
mkdirSync(gen, { recursive: true });
naborRedaktor(gen);
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r30.src.jsx'), out, 'react'], { stdio: 'inherit' });
// Вес (норма 400 КБ gzip): из LESSON_CSS вырезаются комментарии и лишние пробелы.
minLessonCss(out);
