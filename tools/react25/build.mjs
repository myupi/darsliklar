// Урок 25 курса React «useEffect: основы» (17.12.2026).
//   node tools/react25/build.mjs   → lessons/react/24-useeffect.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 25 — useEffect: массив зависимостей, двойной запуск в dev, очистка, таймеры, бесконечный цикл, document.title, собранный сайт).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-25.md (раунд — urok-25/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r25.src.jsx'), join(root, 'lessons/react/24-useeffect.jsx'), 'react'], { stdio: 'inherit' });
// Ужатие LESSON_CSS (19.12.2026: с показом «внутри React» вес подошёл к норме 400 КБ).
minLessonCss(join(root, 'lessons/react/24-useeffect.jsx'));
