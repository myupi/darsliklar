// Урок 27 курса React «Axios» (17.12.2026).
//   node tools/react27/build.mjs   → lessons/react/26-axios.jsx
// Облик — общий набор naborRedaktor в gen/; axios, Promise и вкладка Network — движок курса (tools/rxengine/rx-engine.jsx,
// rx-api.jsx). Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-27.md (раунд — urok-27/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r27.src.jsx'), join(root, 'lessons/react/26-axios.jsx'), 'react'], { stdio: 'inherit' });
// Ужатие LESSON_CSS (19.12.2026: с переводом сайта на язык урока вес перешёл норму 400 КБ).
minLessonCss(join(root, 'lessons/react/26-axios.jsx'));
