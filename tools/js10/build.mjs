// Сборка урока на библиотеке экранов (шаблон: скопировать вместе с папкой в tools/jsNN/ и поправить OUT_FILE).
//   node tools/jsNN/build.mjs            — gen/ облика «Редактор» и урок в lessons/javascript/
//   node tools/jsNN/build.mjs --gen-only — только gen/ (для сборщика частей tools/qism/build.mjs)
//   node tools/jsNN/build.mjs <куда.jsx> — собрать в другой файл (проба, сверка)
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLesson } from '../jsscreens/build-lesson.mjs';
import { minLessonCss } from '../jsscreens/min-css.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const OUT_FILE = resolve(here, '../../lessons/javascript/10-izmenenie-massivov.jsx');
const arg = process.argv.slice(2).find((x) => !x.startsWith('--'));
const genOnly = process.argv.includes('--gen-only');
buildLesson(join(here, 'j10.src.jsx'), arg || OUT_FILE, { genOnly });
if (!genOnly) minLessonCss(arg || OUT_FILE);   // вес (10.12.2026)
