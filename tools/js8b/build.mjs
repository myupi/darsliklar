// Сборка урока на библиотеке экранов (шаблон: скопировать вместе с папкой в tools/jsNN/ и поправить OUT_FILE).
//   node tools/jsNN/build.mjs            — gen/ облика «Редактор» и урок в lessons/javascript/
//   node tools/jsNN/build.mjs --gen-only — только gen/ (для сборщика частей tools/qism/build.mjs)
//   node tools/jsNN/build.mjs <куда.jsx> — собрать в другой файл (проба, сверка)
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLesson } from '../jsscreens/build-lesson.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const OUT_FILE = resolve(here, '../../lessons/javascript/08q2-funkcii-2.jsx');
const arg = process.argv.slice(2).find((x) => !x.startsWith('--'));
buildLesson(join(here, 'j8b.src.jsx'), arg || OUT_FILE, { genOnly: process.argv.includes('--gen-only') });
