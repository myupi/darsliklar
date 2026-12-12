// Сборка урока на библиотеке экранов (шаблон: скопировать вместе с папкой в tools/jsNN/ и поправить OUT_FILE).
//   node tools/jsNN/build.mjs            — gen/ облика «Редактор» и урок в lessons/javascript/
//   node tools/jsNN/build.mjs --gen-only — только gen/ (для сборщика частей tools/qism/build.mjs)
//   node tools/jsNN/build.mjs <куда.jsx> — собрать в другой файл (проба, сверка)
// Урок 33: после сборки из строки LESSON_CSS убираются комментарии /* … */ — вес (с ними файл выходил за норму IT 400 000 байт gzip
// на ~0,5 КБ; без них — около 361 КБ). Канон (выше пометки «УРОК») и код урока не трогаются, только комментарии внутри CSS.
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLesson } from '../jsscreens/build-lesson.mjs';
import { minLessonCss } from '../jsscreens/min-css.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const OUT_FILE = resolve(here, '../../lessons/javascript/18q2-sozdanie-elementov.jsx');
const arg = process.argv.slice(2).find((x) => !x.startsWith('--'));
const genOnly = process.argv.includes('--gen-only');
const out = arg || OUT_FILE;
buildLesson(join(here, 'j18b.src.jsx'), out, { genOnly });
if (!genOnly) minLessonCss(out);   // вес: общее ужатие LESSON_CSS (10.12.2026)

// вес: чистка CSS прошлых уроков (11.12.2026)
import { purgeLessonCss as jzPurge } from '../jsscreens/purge-css.mjs';
if (!process.argv.includes('--gen-only')) jzPurge(process.argv.slice(2).find((x) => !x.startsWith('--')) || OUT_FILE);
