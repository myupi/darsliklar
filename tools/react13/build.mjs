// Урок 13 курса React «useState — часть 1» (15.12.2026).
//   node tools/react13/build.mjs   → lessons/react/12-usestate-1.jsx
// Облик — общий набор naborRedaktor в gen/; движок курса — tools/rxengine (с Урока 13 — useState, перерисовка, Components).
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-13.md (раунд — urok-13/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r13.src.jsx'), join(root, 'lessons/react/12-usestate-1.jsx'), 'react'], { stdio: 'inherit' });
// Ужатие LESSON_CSS (19.12.2026: с показом «внутри React» вес подошёл к норме 400 КБ).
minLessonCss(join(root, 'lessons/react/12-usestate-1.jsx'));
