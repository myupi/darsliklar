// Сборка урока на библиотеке экранов (шаблон: скопировать вместе с папкой в tools/jsNN/ и поправить OUT_FILE).
//   node tools/jsNN/build.mjs            — gen/ облика «Редактор» и урок в lessons/javascript/
//   node tools/jsNN/build.mjs --gen-only — только gen/ (для сборщика частей tools/qism/build.mjs)
//   node tools/jsNN/build.mjs <куда.jsx> — собрать в другой файл (проба, сверка)
// Урок 30: после сборки из строки LESSON_CSS убираются комментарии /* … */ — вес (с ними файл выходил за норму IT 400 000 байт gzip
// на ~0,5 КБ; без них — около 361 КБ). Канон (выше пометки «УРОК») и код урока не трогаются, только комментарии внутри CSS.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLesson } from '../jsscreens/build-lesson.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const OUT_FILE = resolve(here, '../../lessons/javascript/17q1-formy.jsx');
const arg = process.argv.slice(2).find((x) => !x.startsWith('--'));
const genOnly = process.argv.includes('--gen-only');
const out = arg || OUT_FILE;
buildLesson(join(here, 'j17.src.jsx'), out, { genOnly });
if (!genOnly) {
  const s = readFileSync(out, 'utf8');
  const head = 'const LESSON_CSS = CANON_SCREEN_CSS + `';
  const a = s.indexOf(head);
  const b = a < 0 ? -1 : s.indexOf('\n`;', a);
  if (a < 0 || b < 0) throw new Error('Не нашёл строку LESSON_CSS в ' + out);
  const css = s.slice(a, b);
  const css2 = css.replace(/\/\*[\s\S]*?\*\//g, (m) => { if (/\$\{|`/.test(m)) throw new Error('Комментарий CSS с подстановкой — не убран: ' + m.slice(0, 60)); return ''; }).replace(/\n[ \t]*\n+/g, '\n');
  writeFileSync(out, s.slice(0, a) + css2 + s.slice(b));
  console.log('LESSON_CSS без комментариев: ' + css.length + ' → ' + css2.length + ' знаков.');
}

// вес: общее ужатие LESSON_CSS после сборки (11.12.2026, три зоны — общий слой tools/js1/jzones.jsx добавил ~3 КБ)
import { minLessonCss as jzMinCss } from '../jsscreens/min-css.mjs';
if (!process.argv.includes('--gen-only')) jzMinCss(process.argv.slice(2).find((x) => !x.startsWith('--')) || OUT_FILE);

// вес: чистка CSS прошлых уроков (11.12.2026)
import { purgeLessonCss as jzPurge } from '../jsscreens/purge-css.mjs';
if (!process.argv.includes('--gen-only')) jzPurge(process.argv.slice(2).find((x) => !x.startsWith('--')) || OUT_FILE);
