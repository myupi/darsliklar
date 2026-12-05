// Сборка урока 12 курса JavaScript «И и ИЛИ: && и ||» (урок 6, часть 2 плана; 04.12.2026) в облике «Редактор».
//   node tools/js6b/build.mjs   → lessons/javascript/06q2-usloviya-2.jsx
// Короткий урок одной темы — собирается сразу файлом части, без tools/qism.
// Исходник — j6b.src.jsx (тексты: общее решение методиста и редактора узбекского, plan12), движок — j6b-engine.jsx (движок
// урока 11 + && и ||: ленивое вычисление, «Расчёт» по сторонам, прогоны runSet2, таблица RunTable2), экраны — j6b-screens.jsx
// (основа — урок 11, tools/js6/), стили — ../css1/c1.css + ../js1/j1.css … ../js6/j6.css + j6b.css, последним ../js1/jfix.css.
// Облик эталона — общий набор naborRedaktor в gen/. Канон — canon/javascript/canon-v1.jsx.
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
if (process.argv.includes('--gen-only')) process.exit(0);
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'j6b.src.jsx'), join(root, 'lessons/javascript/06q2-usloviya-2.jsx'), 'javascript'], { stdio: 'inherit' });
