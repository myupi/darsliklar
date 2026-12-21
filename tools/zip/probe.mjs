// Опрос урока в node: урок собирается rolldown-ом (как он есть, со своим кодом) и отдаёт значения —
// стили (строки CSS), экраны, META, тройки реплик { uz, ru, en } и функции очистки текста для озвучки.
// '@lesson/runtime' и react — заглушки/внешние: модуль только загружается, ничего не рисует.
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { rolldown } from 'rolldown';

const here = dirname(fileURLToPath(import.meta.url));
export const LANGS = ['uz', 'ru', 'en'];

const PRELUDE = `globalThis.__L3_ALL = [];\n`;
const STUB = `export const useAudio = () => ({}); export const useSfx = () => ({}); export const useAssets = () => ({});
export const useResources = () => ({}); export const useLessonPerf = () => ({}); export const useScreens = () => ({});
export const useGrader = () => (async () => ({})); export const useLessonRuntime = () => ({}); export const LessonScreen = () => null;\n`;
const PROBE = `
const __tri = (o) => o && typeof o === 'object' && typeof o.uz === 'string' && typeof o.ru === 'string' && typeof o.en === 'string';
export const __triples = () => {
  const out = [];
  const push = (o, why) => { if (__tri(o)) out.push({ uz: o.uz, ru: o.ru, en: o.en, why }); };
  const sentence = (t) => typeof t === 'string' && /[.!?…]["»”)]*\\s*$/.test(t.trim()) && /[A-Za-zА-Яа-яЁё]{2,}/.test(t) && t.trim().length >= 6;
  // 1. Реплики героя в данных экранов — та же логика, что heroLines (ключи SPOKEN и всё под ними).
  const hero = (node, on, parent) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) { node.forEach((x) => hero(x, on, parent)); return; }
    if (node.uz !== undefined || node.ru !== undefined) { if (on) push(node, 'hero'); return; }
    Object.keys(node).forEach((k) => {
      const skip = parent && NOT_SPOKEN_IN[parent] && NOT_SPOKEN_IN[parent][k];
      if (skip) return;
      hero(node[k], on || !!SPOKEN[k], SPOKEN[k] ? k : parent);
    });
  };
  const keys = (globalThis.__ZIP_KEYS || (typeof C !== 'undefined' ? Object.keys(C) : [])).filter((k) => typeof C !== 'undefined' && C[k]);
  keys.forEach((k) => hero(C[k], false, null));
  // 2. Любая тройка-предложение в данных экранов (куски склеек: похвала + разбор + итог).
  const any = (node, depth, why) => {
    if (!node || typeof node !== 'object' || depth > 9) return;
    if (__tri(node)) { if (sentence(node.uz) || sentence(node.ru) || sentence(node.en)) push(node, why); return; }
    Object.values(node).forEach((x) => any(x, depth + 1, why));
  };
  keys.forEach((k) => any(C[k], 0, 'C'));
  // 3. Разборы и обёртки канона — все тройки.
  const all = (node, depth, why) => {
    if (!node || typeof node !== 'object' || depth > 9) return;
    if (__tri(node)) { push(node, why); return; }
    Object.values(node).forEach((x) => all(x, depth + 1, why));
  };
  if (typeof WRAP_MSGS !== 'undefined') all(WRAP_MSGS, 0, 'WRAP_MSGS');
  if (typeof FB !== 'undefined') all(FB, 0, 'FB');
  // 4. Похвала и подбадривание — по номеру в списке.
  if (typeof PRAISE !== 'undefined') PRAISE.uz.forEach((x, i) => push({ uz: PRAISE.uz[i], ru: PRAISE.ru[i], en: PRAISE.en[i] }, 'PRAISE'));
  if (typeof ENCOURAGE !== 'undefined') ENCOURAGE.uz.forEach((x, i) => push({ uz: ENCOURAGE.uz[i], ru: ENCOURAGE.ru[i], en: ENCOURAGE.en[i] }, 'ENCOURAGE'));
  // 5. L3(…) уровня модуля — если это предложение.
  (globalThis.__L3_ALL || []).forEach((x) => { if (__tri(x) && (sentence(x.uz) || sentence(x.ru))) push(x, 'L3'); });
  return out;
};
export const __clean = (s, L) => sanitizeForTts(spokenHtml(s, L), L);
export const __mark = (clean, L) => markLang(clean, L);
export const __screens = SCREENS.map((s) => ({ id: s.id, code: s.code || null }));
export const __meta = META;
export const __css = {
  base: typeof CSS_BASE !== 'undefined' ? CSS_BASE : '',
  lesson: (typeof LESSON_CSS !== 'undefined' ? LESSON_CSS : '') + (typeof CANON_UI_CSS !== 'undefined' ? CANON_UI_CSS : ''),
  kodi: typeof KODI_CSS !== 'undefined' ? KODI_CSS : '',
  celeb: typeof CELEB_CSS !== 'undefined' ? CELEB_CSS : ''
};
`;

export async function probeLesson(src, tag, keys) {
  globalThis.__ZIP_KEYS = keys || null;
  src = src.replace('const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });',
    'const L3 = (uz, ru, en) => { const o = { uz: uz, ru: ru, en: en }; globalThis.__L3_ALL.push(o); return o; };');
  const tmp = join(here, '.tmp-' + (tag || 'x') + '-' + process.pid);
  mkdirSync(tmp, { recursive: true });
  const file = join(tmp, 'probe.jsx');
  const stub = join(tmp, 'runtime-stub.js');
  writeFileSync(stub, STUB);
  writeFileSync(file, PRELUDE + src + PROBE);
  const out = join(tmp, 'probe.mjs');
  const bundle = await rolldown({
    input: file, platform: 'node', external: [/^react(\/|$)/, /^react-dom(\/|$)/],
    resolve: { alias: { '@lesson/runtime': stub } }, logLevel: 'silent'
  });
  await bundle.write({ file: out, format: 'esm' });
  await bundle.close();
  globalThis.window = undefined;
  let mod;
  try { mod = await import(pathToFileURL(out).href + '?t=' + Date.now()); } finally { rmSync(tmp, { recursive: true, force: true }); }
  // Постоянные тексты внутри функций (разборы ошибок, подсказки): L3('…', '…', '…') из одних строк.
  const lits = [];
  const STR = String.raw`('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")`;
  const re = new RegExp('\\bL3\\(\\s*' + STR + '\\s*,\\s*' + STR + '\\s*,\\s*' + STR + '\\s*\\)', 'g');
  for (const m of src.matchAll(re)) {
    try { const v = [m[1], m[2], m[3]].map((x) => JSON.parse(x[0] === "'" ? '"' + x.slice(1, -1).replace(/\\'/g, "'").replace(/"/g, '\\"') + '"' : x)); lits.push({ uz: v[0], ru: v[1], en: v[2], why: 'L3lit' }); } catch (e) { /* не литерал */ }
  }
  return { mod, lits };
}

export const rootOf = () => resolve(here, '../..');
