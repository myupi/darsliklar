// Сборка урока 11 курса JavaScript «else if: много веток» (урок 6, часть 1 плана; 02.12.2026) в облике «Редактор».
//   node tools/js6/build.mjs   → lessons/javascript/06q1-usloviya-2.jsx
// Короткий урок одной темы — собирается сразу файлом части, без tools/qism.
// Исходник — j6.src.jsx (тексты: общее решение методиста и редактора узбекского), движок — j6-engine.jsx (движок урока 5 +
// цепочка else if: шаг условия, «не проверялось», прогоны runSet, таблица RunTable), экраны — j6-screens.jsx (основа —
// урок 5, tools/js5/), стили — ../css1/c1.css + ../js1/j1.css … ../js5/j5.css + j6.css, последним ../js1/jfix.css.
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'j6.src.jsx'), join(root, 'lessons/javascript/06q1-usloviya-2.jsx'), 'javascript'], { stdio: 'inherit' });
