// Понятные имена архивов (заказчик, 10.12.2026: «сделай их понятными»).
// Берёт собранные zip/.work/<курс>/<файл>.zip и кладёт копии в zip/<Курс>/ под именем
// «NN Урок 3. Заголовки и абзацы.zip» — NN это порядок в списке курса (урок ч.1 → практика ч.1 → урок ч.2 → практика ч.2),
// название — русское из META урока. Список всех архивов — zip/СПИСОК.txt.
//   node tools/zip2/names.mjs
import { readFileSync, readdirSync, existsSync, mkdirSync, copyFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const W = join(root, 'zip', '.work');
const COURSES = [['html', 'HTML'], ['css', 'CSS'], ['bootstrap', 'Bootstrap'], ['ai', 'ИИ']];
const titleOf = (course, file) => {
  const src = readFileSync(join(root, 'lessons', course, file + '.jsx'), 'utf8');
  const at = src.lastIndexOf('lessonTitle:');
  const m = at >= 0 && src.slice(at, at + 600).match(/ru:\s*(['"])(.*?)\1/);
  return m ? m[2] : file;
};
// Порядок: номер урока, часть, сначала урок, потом практика.
const keyOf = (f) => {
  const m = f.match(/^(\d+)(q|p)?(\d)?/);
  const nn = +m[1];
  const isP = m[2] === 'p';
  const k = m[3] ? +m[3] : (isP ? 9 : 0);
  return nn * 100 + k * 10 + (isP ? 1 : 0);
};
const safe = (t) => t.replace(/\s*:\s*/g, ' - ').replace(/[\/\\*?"<>|]/g, ' ').replace(/[’]/g, "'").replace(/\s+/g, ' ').trim();
const list = [];
for (const [course, label] of COURSES) {
  const cdir = join(W, course);
  if (!existsSync(cdir)) continue;
  const out = join(root, 'zip', label);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const files = readdirSync(cdir).filter((x) => x.endsWith('.zip')).map((x) => x.slice(0, -4)).sort((a, b) => keyOf(a) - keyOf(b));
  list.push(label + ' — ' + files.length + ' архивов');
  files.forEach((f, i) => {
    const name = String(i + 1).padStart(2, '0') + ' ' + safe(titleOf(course, f)) + '.zip';
    copyFileSync(join(cdir, f + '.zip'), join(out, name));
    list.push('  ' + name + '   (lessons/' + course + '/' + f + '.jsx)');
  });
  list.push('');
}
writeFileSync(join(root, 'zip', 'СПИСОК.txt'), list.join('\n'));
console.log(list.filter((l) => !l.startsWith('  ')).join('\n'));
