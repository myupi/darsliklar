// Урок 28 курса React «Загрузка и ошибки» (17.12.2026).
//   node tools/react28/build.mjs   → lessons/react/27-zagruzka-i-oshibki.jsx
// Облик — общий набор naborRedaktor в gen/; режимы сети (tez / sekin / yo'q) и запрос по нажатию — движок курса (tools/rxengine/rx-engine.jsx,
// rx-api.jsx). Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-28.md (раунд — urok-28/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r28.src.jsx'), join(root, 'lessons/react/27-zagruzka-i-oshibki.jsx'), 'react'], { stdio: 'inherit' });
// Вес (норма 400 КБ gzip; 19.12.2026 — с экраном «как на видео» вышло больше): из LESSON_CSS вырезаются комментарии и лишние пробелы.
minLessonCss(join(root, 'lessons/react/27-zagruzka-i-oshibki.jsx'));
