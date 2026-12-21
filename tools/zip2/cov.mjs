// Покрытие записями: каждая реплика героя по данным экранов (heroLines по C) должна найтись в SPEECH_INDEX архива.
//   node tools/zip2/cov.mjs [zip/.work/<курс>/<урок> …]   (без аргументов — все собранные)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const { buildSync } = createRequire(process.env.ESBUILD_FROM || '/Users/mac/.npm/_npx/50d6b1f34829f5bc/package.json')('esbuild');
let dirs = process.argv.slice(2);
const W = join(root, 'zip', '.work');
if (!dirs.length) for (const c of readdirSync(W).filter((x) => !x.includes('.'))) {
  for (const l of readdirSync(join(W, c)).filter((x) => !x.endsWith('.zip') && !x.startsWith('.'))) dirs.push(join('zip', '.work', c, l));
}
const PROBE = `
export const __cov = (L) => {
  const miss = []; let n = 0;
  if (typeof C === 'undefined' || typeof heroLines !== 'function') return { n: -1, miss };
  const has = (t) => zipSpeechIds(t, L).length > 0;
  const take = (t, why) => { const c = sanitizeForTts(String(t).replace(/\\u2060/g, ''), L); if (!c || /\\{/.test(c)) return; n++; if (!has(t)) miss.push(why + ': ' + c); };
  // 1) реплики героя по данным экранов
  Object.keys(C).forEach((k) => heroLines(C[k], L).forEach((s) => String(spokenHtml(s, L)).split('\\u2060').forEach((part) => take(part, 'реплика'))));
  // 2) задание экрана и подсказки — их говорит кнопка подсказки
  const walk = (node, d, on) => { if (!node || typeof node !== 'object' || d > 9) return; if (typeof node.uz === 'string') { if (on) take(spokenHtml(node[L], L), 'подсказка'); return; } Object.entries(node).forEach(([k, x]) => walk(x, d + 1, on || /^(ask\\w*|hints?|help)$/.test(k))); };
  walk(C, 0, false);
  // 3) похвала + разбор, подбадривание + подсказка — склейкой, как в уроке
  if (typeof PRAISE !== 'undefined' && typeof FB !== 'undefined') {
    const fb = []; const w2 = (node, d) => { if (!node || typeof node !== 'object' || d > 9) return; if (typeof node.uz === 'string') { fb.push(node); return; } Object.values(node).forEach((x) => w2(x, d + 1)); }; w2(FB, 0);
    fb.forEach((t) => { if (/\\{/.test(t[L])) return; n++; const ids = zipSpeechIds(spokenHtml(PRAISE[0][L] + ' \\u2060' + t[L], L), L); if (ids.length < 2) miss.push('похвала+разбор: ' + t[L]); });
  }
  return { n, miss };
};`;
const tmp = join(here, '.cov-' + process.pid);
mkdirSync(tmp, { recursive: true });
globalThis.window = undefined;
let bad = 0;
for (const d of dirs) {
  const f = join(root, d, 'src/Lesson.jsx');
  writeFileSync(join(tmp, 'z.jsx'), readFileSync(f, 'utf8') + PROBE);
  const out = join(tmp, 'z' + Math.random().toString(36).slice(2) + '.mjs');
  try {
    buildSync({ entryPoints: [join(tmp, 'z.jsx')], bundle: true, format: 'esm', platform: 'node', outfile: out, jsx: 'transform',
      external: ['react', 'react-dom'], alias: { '@lesson/runtime': join(root, 'src/runtime/index.js') }, nodePaths: [join(root, 'node_modules')], logLevel: 'error' });
    const m = await import(pathToFileURL(out).href);
    const r = ['uz', 'ru', 'en'].map((L) => [L, m.__cov(L)]);
    const miss = r.reduce((n, [, x]) => n + x.miss.length, 0);
    if (miss) { bad += 1; console.log('✗ ' + d + ': без записи ' + r.map(([L, x]) => L + ' ' + x.miss.length).join(', ') + ' — ' + r[0][1].miss.slice(0, 2).join(' | ').slice(0, 160)); }
    else console.log('✓ ' + d + (r[0][1].n < 0 ? ' (нет C)' : ': реплик ' + r[0][1].n));
  } catch (e) { bad += 1; console.log('✗ ' + d + ': ' + e.message.split('\n')[0]); }
}
rmSync(tmp, { recursive: true, force: true });
console.log(bad ? 'с пропусками: ' + bad : 'все реплики героя записаны');
