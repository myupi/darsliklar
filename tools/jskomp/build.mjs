// Страницы-примеры заданий компилятора JavaScript (14.12.2026): node tools/jskomp/build.mjs
// → public/kompilyator/js/<NN>/index.html (uz), <NN>/ru/index.html, <NN>/en/index.html и demo.json рядом
// (действия на слайде, их выполняет public/kompilyator/js/_konsol.js). Данные — tools/jskomp/tasks.mjs, задания — docs/kompilyator-amaliy-js.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TASKS } from './tasks.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'public/kompilyator/js');
const LANGS = ['uz', 'ru', 'en'];
const ind = (s, n) => s.split('\n').map((l) => (l ? ' '.repeat(n) + l : l)).join('\n');

export function pageHtml(task, lang) {
  const t = (uz, ru, en) => ({ uz, ru, en })[lang];
  const p = task.page(t);
  return `<!DOCTYPE html>
<html>
  <head>
    <title>${p.title}</title>
${p.body ? '    <style>\n' + ind(p.css, 6) + '\n    </style>\n' : ''}  </head>
  <body>
${p.body ? ind(p.body, 4) + '\n' : ''}    <script>
${ind(p.js, 6)}
    </script>
  </body>
</html>
`;
}
export function demoOf(task, lang) {
  const t = (uz, ru, en) => ({ uz, ru, en })[lang];
  return typeof task.demo === 'function' ? task.demo(t) : (task.demo || []);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  for (const task of TASKS) {
    for (const lang of LANGS) {
      const dir = path.join(OUT, String(task.n).padStart(2, '0'), lang === 'uz' ? '' : lang);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), pageHtml(task, lang));
      const demo = demoOf(task, lang);
      const dj = path.join(dir, 'demo.json');
      if (demo.length) fs.writeFileSync(dj, JSON.stringify(demo) + '\n'); else if (fs.existsSync(dj)) fs.unlinkSync(dj);
    }
  }
  console.log('Готово: ' + TASKS.length + ' заданий × ' + LANGS.length + ' языка → public/kompilyator/js/');
}
