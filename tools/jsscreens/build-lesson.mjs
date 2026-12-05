// Сборка урока JavaScript на библиотеке экранов: облик «Редактор» (naborRedaktor → gen/ рядом с исходником)
// и файл урока через sobrat.mjs с каноном javascript.
//   node tools/jsscreens/build-lesson.mjs <исходник.src.jsx> <урок.jsx> [--gen-only]
// Урок обычно зовёт её из своего build.mjs (образец — tools/jsscreens/shablon/build.mjs).
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { naborRedaktor } from '../redaktor28/nabor.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export function buildLesson(src, out, opts) {
  const gen = join(dirname(resolve(src)), 'gen');
  mkdirSync(gen, { recursive: true });
  naborRedaktor(gen);
  if (opts && opts.genOnly) return;
  mkdirSync(dirname(resolve(out)), { recursive: true });
  execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), resolve(src), resolve(out), 'javascript'], { stdio: 'inherit' });
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [src, out] = process.argv.slice(2).filter((x) => !x.startsWith('--'));
  if (!src || !out) { console.log('Использование: node tools/jsscreens/build-lesson.mjs <исходник.src.jsx> <урок.jsx> [--gen-only]'); process.exit(1); }
  buildLesson(src, out, { genOnly: process.argv.includes('--gen-only') });
}
