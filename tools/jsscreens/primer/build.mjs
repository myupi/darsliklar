// Примеры на библиотеке — только для сверки, не в lessons/:
//   urok12 — копия Урока 12 «И и ИЛИ» (тексты tools/js6b/j6b.src.jsx, экраны urok12.data.jsx);
//   proba11 — механики Урока 11 (показ фазами, угадай вывод, порядок; тексты tools/js6/j6.src.jsx).
//   node tools/jsscreens/primer/build.mjs [папка]   (по умолчанию primer/out/ → urok12.jsx, proba11.jsx)
// Сверка: test/run.mjs (node), test/shots.mjs и страница view.html (браузер).
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLesson } from '../build-lesson.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const dir = resolve(process.argv[2] || join(here, 'out'));
if (/\/lessons(\/|$)/.test(dir)) { console.log('Примеры не кладутся в lessons/'); process.exit(1); }
buildLesson(join(here, 'urok12.src.jsx'), join(dir, 'urok12.jsx'));
buildLesson(join(here, 'proba11.src.jsx'), join(dir, 'proba11.jsx'));
