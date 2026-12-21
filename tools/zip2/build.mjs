// УРОК → АРХИВ ZIP v2 (контракт урока Junior, версия 07.12.2026; заказчик, 10.12.2026: «теперь нужно это», «сами,
// пилот на 1 уроке», «ИИ»).
//
// Исходник урока в lessons/ не меняется: сборщик берёт собранный урок и делает из него вариант под ZIP v2.
//   · Голос — только записи LESSON_AUDIO через useAudio платформы (раздел 4). Свой сервис (fetch, <audio>, new Audio),
//     голос браузера и подмена SpeechSynthesisUtterance вырезаются. Реплика ищется по чистому тексту (SPEECH_INDEX);
//     реплика из частей (U+2060, joinL) — частями подряд; записи нет — проживается молча по времени, текст на экране.
//   · Каждая фраза — один id на три языка, required: false, голос по языку, метка языка контракта в начале.
//   · Очереди useAudio — постоянные Q_pNNNN вне компонентов, на фразу свой компонент VS_pNNNN (раздел 4.3).
//   · Свой хук useAudio урока переименован (useLessonVoice): имя useAudio — только у платформы.
//   · Стили: корень урока помечен data-lesson-root, каждый селектор <style> начинается с [data-lesson-root] (раздел 3.4).
//   · События onEvent: screen_view, screen_done, attempt (раздел 6); initialScreenIdx — экран, с которого открыть.
//   · Комментарии вырезаются (esbuild, JSX сохраняется).
//   · Архив: lesson.json, lesson.analytics.json, src/Lesson.jsx, media/<шрифты Inter>.
//
//   node tools/zip2/build.mjs <курс>/<файл без .jsx> [--preview]
//     → zip/.work/<курс>/<файл>.zip (+ распакованная папка рядом; понятные имена делает names.mjs); --preview — копия урока в lessons/test/ для просмотрщика.
import { ZIP_BANNED } from './zapret.mjs';
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve, basename } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
// esbuild — из кэша npx (в node_modules проекта его нет: сборка идёт на rolldown-vite); путь можно задать ESBUILD_FROM.
const ES_FROM = process.env.ESBUILD_FROM || '/Users/mac/.npm/_npx/50d6b1f34829f5bc/package.json';
const { buildSync, transformSync } = createRequire(ES_FROM)('esbuild');

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const LANGS = ['uz', 'ru', 'en'];
const PH = /\{[A-Za-z]\w*\}|\$\{/;
// Предложения чистого текста — то же правило, что zipSentences в движке (engine.part.jsx).
const zipSentences = (t) => String(t).replace(/([.!?…]["»”)]*)\s+(?=\S)/g, '$1\u0004').split('\u0004').map((x) => x.trim()).filter(Boolean);

const VOICE = { uz: 'agoC45V78njTIxYzwmSb', ru: 'TQ8rsxkw0HvhV0iDpqG5', en: '8IbUB2LiiCZ85IJAHNnZ' };
// Метки языка — ровно как в контракте (4.2).
const MARK = { uz: "[O'zbekcha talaffuz] ", ru: '[Русское произношение] ', en: '[English pronunciation] ' };

const args = process.argv.slice(2);
const preview = args.includes('--preview');
const target = args.find((a) => !a.startsWith('--'));
if (!target) { console.log('node tools/zip2/build.mjs <курс>/<файл> [--preview]'); process.exit(1); }
const [course, name] = target.replace(/\.jsx$/, '').split('/');
const srcPath = join(root, 'lessons', course, name + '.jsx');
let src = readFileSync(srcPath, 'utf8');

const cut = (from, to, repl, what) => {
  const a = src.indexOf(from); if (a < 0) throw new Error('Не найдено начало: ' + what);
  const b = src.indexOf(to, a + from.length); if (b < 0) throw new Error('Не найден конец: ' + what);
  src = src.slice(0, a) + repl + src.slice(b);
};
const rep = (from, to, what) => {
  if (src.indexOf(from) < 0) throw new Error('Не найдено: ' + what);
  src = src.split(from).join(to);
};

// ── 1. Голос ────────────────────────────────────────────────────────────────────────────────────────────────
// Блок от резервного голоса браузера до конца движка озвучки (useAudioEngine) → движок на записях платформы.
const engStart = src.indexOf('// ── РЕЗЕРВНЫЙ ГОЛОС БРАУЗЕРА');
const engFn = src.indexOf('function useAudioEngine(ttsApiBase, lang) {');
if (engStart < 0 || engFn < 0) throw new Error('Не найден движок озвучки');
const engEnd = src.indexOf('\n}\n', src.indexOf('  return { speak, stop, abort, unlock, toggle, toggleMute, replay, warm,', engFn)) + 3;
src = src.slice(0, engStart) + readFileSync(join(here, 'engine.part.jsx'), 'utf8') + src.slice(engEnd);

// Подмена SpeechSynthesisUtterance (облик «Редактор») — голоса браузера в ZIP нет.
{
  const a = src.indexOf("if (typeof window !== 'undefined' && typeof window.SpeechSynthesisUtterance === 'function' && !window.__b16Utt) {");
  if (a >= 0) { const b = src.indexOf('  };\n}\n', a); src = src.slice(0, a) + src.slice(b + 6); }
}
// Адрес сервиса озвучки (buildTtsUrl, TTS_AUTH, setTtsAuth) — в ZIP сети нет, вырезается (разбор платформы 10.12.2026, п. 6).
{
  const a = src.indexOf("let TTS_AUTH = { k: '', uuid: '' };");
  if (a < 0) throw new Error('Не найден TTS_AUTH');
  src = src.slice(0, a) + src.slice(src.indexOf('\n', src.indexOf('const setTtsAuth = ', a)) + 1);
  const b = src.indexOf('const ttsEnc = (s) =>');
  const e = src.indexOf('\n};\n', src.indexOf('const buildTtsUrl = (base, text, gender, lang) => {', b));
  if (b < 0 || e < 0) throw new Error('Не найден buildTtsUrl');
  src = src.slice(0, b) + src.slice(e + 4);
  rep('  setTtsAuth(ttsKey, studentUuid);', '', 'setTtsAuth в корне');
  if (/buildTtsUrl|TTS_AUTH|setTtsAuth|api\/tts/.test(src.replace(/\/\/[^\n]*/g, ''))) throw new Error('остался адрес озвучки');
}
// Свой хук урока — другое имя; useAudio — только у платформы.
src = src.replace(/\buseAudio\b/g, 'useLessonVoice').replace(/ZIP_PLATFORM_AUDIO/g, 'useAudio');
rep("import * as LESSON_RT from '@lesson/runtime';",
  "import { useAudio, useResources, useLessonPerf, useAssets } from '@lesson/runtime';\nconst LESSON_RT = { useResources, useLessonPerf, useAssets };",
  'импорт runtime');

// ── 2. Стили и корень ───────────────────────────────────────────────────────────────────────────────────────
rep("<div className={'lesson-root' +", "<div data-lesson-root=\"\" className={'lesson-root' +", 'корень урока');
src = src.replace(/<style>\{/g, '<style>{zipScopeCss(');
src = src.replace(/(<style>\{zipScopeCss\([^\n]*?)\}<\/style>/g, '$1)}</style>');
if ((src.match(/<style>\{zipScopeCss\(/g) || []).length !== (src.match(/\)\}<\/style>/g) || []).length) throw new Error('style: скобки');

// ── 3. События и экран открытия ─────────────────────────────────────────────────────────────────────────────
rep('  const [done, setDone] = useState(false);\n  const audio = useAudioEngine(ttsApiBase, lang);',
  '  const [done, setDone] = useState(false);\n  useZipScreenEvents(i);\n  const audio = useAudioEngine(ttsApiBase, lang);', 'useLessonRoot');
rep('    const next = Object.assign({}, row, { ts: Date.now() });', '    const next = Object.assign({}, row, { ts: Date.now() });\n    zipAttempt(row);', 'журнал ответов');

// Корень: export default → обёртка ZIP (initialScreenIdx → startAt, onEvent).
const exp = src.match(/export default function (\w+)\(/);
if (!exp) throw new Error('Нет export default function');
src = src.replace('export default function ' + exp[1] + '(', 'function ' + exp[1] + '(');
src += '\n' + readFileSync(join(here, 'runtime.part.jsx'), 'utf8').replace(/__ROOT__/g, exp[1]);

// ── 4. Реплики ──────────────────────────────────────────────────────────────────────────────────────────────
const lessonId = (src.match(/lessonId:\s*'([^']+)'/) || [])[1] || (course + '-' + name);
const screens = await collectScreens(src);
const phrases = await collectPhrases(src);
const lit = (x) => JSON.stringify(x);
const speeches = [];
const index = { uz: {}, ru: {}, en: {} };
phrases.forEach((p, n) => {
  const id = 'p' + String(n + 1).padStart(4, '0');
  for (const L of LANGS) {
    if (!(p[L].clean in index[L])) index[L][p[L].clean] = id;
    speeches.push({ id, lang: L, text: p[L].text, voiceId: VOICE[L], required: false });
  }
});
const audioBlock = '\n// Все фразы урока (контракт ZIP v2, 4.2): один id на три языка.\nexport const LESSON_AUDIO = {\n  schema: 1,\n  speeches: [\n' +
  speeches.map((s) => '    { id: ' + lit(s.id) + ', lang: ' + lit(s.lang) + ', text: ' + lit(s.text) + ', voiceId: ' + lit(s.voiceId) + ', required: false },').join('\n') +
  '\n  ],\n};\n' +
  '// Очереди useAudio — постоянные, вне компонентов (4.3): на каждую фразу своя очередь и свой компонент.\n' +
  phrases.map((p, n) => { const id = 'p' + String(n + 1).padStart(4, '0'); return 'const Q_' + id + ' = [{ speechId: ' + lit(id) + ", waits_for: { type: 'finished' } }];\nfunction VS_" + id + '() { zipVoice(useAudio(Q_' + id + ')); return null; }'; }).join('\n') + '\n' +
  'const VOICE_SPEAKERS = {\n' + phrases.map((p, n) => { const id = 'p' + String(n + 1).padStart(4, '0'); return '  ' + id + ': VS_' + id + ','; }).join('\n') + '\n};\n' +
  '// Чистый текст реплики → id фразы.\nconst SPEECH_INDEX = {\n' + LANGS.map((L) => '  ' + L + ': {\n' + Object.keys(index[L]).map((c) => '    ' + lit(c) + ': ' + lit(index[L][c]) + ',').join('\n') + '\n  }').join(',\n') + '\n};\n' +
  'const ZIP_SCREENS = ' + lit(screens) + ';\n';

// ── 5. Без комментариев, проверка правил, архив ─────────────────────────────────────────────────────────────
const out = transformSync(src, { loader: 'jsx', jsx: 'preserve', format: 'esm', legalComments: 'none', target: 'es2020' }).code
  + audioBlock + '\nexport default ZipLesson;\n';
const problems = checkContract(out, speeches);
const dir = join(root, 'zip', '.work', course, name);
rmSync(dir, { recursive: true, force: true });
mkdirSync(join(dir, 'src'), { recursive: true });
mkdirSync(join(dir, 'media'), { recursive: true });
writeFileSync(join(dir, 'src/Lesson.jsx'), out);
const resources = { 'lesson.analytics.json': 'lesson.analytics.json' };
const assets = join(root, 'lessons', course, 'assets', name);
if (existsSync(assets)) for (const f of readdirSync(assets).filter((x) => x.endsWith('.woff2'))) {
  copyFileSync(join(assets, f), join(dir, 'media', f));
  resources[basename(f, '.woff2')] = 'media/' + f;
}
writeFileSync(join(dir, 'lesson.json'), JSON.stringify({ format: 'coddy-lesson', version: 1, runtimeVersion: 1, entry: 'src/Lesson.jsx', languages: LANGS, resources }, null, 2) + '\n');
writeFileSync(join(dir, 'lesson.analytics.json'), JSON.stringify({ schemaVersion: 1, screens }, null, 2) + '\n');
const zipFile = join(root, 'zip', '.work', course, name + '.zip');
rmSync(zipFile, { force: true });
execFileSync('zip', ['-qrX', zipFile, 'lesson.json', 'lesson.analytics.json', 'src', 'media'], { cwd: dir });
if (preview) {
  const pv = join(root, 'lessons/test', '90-zip-' + course + '-' + name + '.jsx');
  writeFileSync(pv, out);
  console.log('просмотр: lessons/test/' + basename(pv));
}
const chars = speeches.reduce((n, s) => n + s.text.length, 0);
console.log(`${course}/${name}: экранов ${screens.length}, фраз ${phrases.length} × 3 языка (${chars} знаков), код ${(out.length / 1024).toFixed(0)} КБ`);
console.log('архив: zip/.work/' + course + '/' + name + '.zip');
if (problems.length) {
  // Архив с нарушением не оставляем: его могли бы по ошибке загрузить на платформу.
  rmSync(zipFile, { force: true });
  console.log('НАРУШЕНИЯ КОНТРАКТА (архив удалён):'); problems.forEach((p) => console.log('  ✗ ' + p)); process.exit(1);
}
console.log('проверка контракта: чисто');

// ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function loadProbe(code, extra) {
  const tmp = join(here, '.tmp-' + process.pid);
  mkdirSync(tmp, { recursive: true });
  const file = join(tmp, 'probe.jsx');
  writeFileSync(file, 'globalThis.__L3_ALL = [];\n' + code.replace('const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });',
    'const L3 = (uz, ru, en) => { const o = { uz: uz, ru: ru, en: en }; globalThis.__L3_ALL.push(o); return o; };') + extra);
  const outFile = join(tmp, 'probe.mjs');
  buildSync({ entryPoints: [file], bundle: true, format: 'esm', platform: 'node', outfile: outFile, jsx: 'transform',
    external: ['react', 'react-dom'], alias: { '@lesson/runtime': join(root, 'src/runtime/index.js') }, logLevel: 'error',
    nodePaths: [join(root, 'node_modules')] });
  globalThis.window = undefined;
  const mod = await import(pathToFileURL(outFile).href + '?t=' + Date.now());
  rmSync(tmp, { recursive: true, force: true });
  return mod;
}

async function collectScreens(code) {
  const mod = await loadProbe(code, '\nexport const __SCREENS = SCREENS;\n');
  // Экран с проверкой ответа — по коду экрана (LEVEL, CHECK, QUIZ…); журнал урока пишет один ответ на экран → 1 задание.
  return mod.__SCREENS.map((s, i) => {
    const scored = /^(LEVEL|CHECK|QUIZ|PREDICT|REVIEW|MIX|BOSS)/.test(String(s.code || ''));
    return { screenIdx: i, screenId: String(s.id), screenType: i === 0 ? 'hook' : i === mod.__SCREENS.length - 1 ? 'summary' : 'screen', scored, itemsTotal: scored ? 1 : 0 };
  });
}

// Фразы урока тройками: каждый L3 (уровень модуля и литералы внутри функций), тройки { uz, ru, en } в данных
// экранов, разборах и банках похвалы. Тройка → части по U+2060 → чистый текст (как его даёт урок).
async function collectPhrases(code) {
  const mod = await loadProbe(code, `
export const __all = () => {
  const out = [];
  const seen = new Set();
  const push = (o, always) => { if (o && typeof o === 'object' && typeof o.uz === 'string' && typeof o.ru === 'string' && typeof o.en === 'string' && !seen.has(o)) { seen.add(o); out.push({ o, always }); } };
  const walk = (node, depth, always) => {
    if (!node || typeof node !== 'object' || depth > 9) return;
    if (typeof node.uz === 'string' && typeof node.ru === 'string') { push(node, always); return; }
    Object.values(node).forEach((x) => walk(x, depth + 1, always));
  };
  // Разборы, похвала, подбадривание — всегда речь; остальное — только законченные предложения (подписи кнопок не пишем).
  for (const k of ['FB', 'WRAP_MSGS', 'PRAISE', 'ENCOURAGE', 'SAY_VOICE', 'CP_DRILL']) { try { walk(eval(k), 0, true); } catch (e) { /* нет в уроке */ } }
  // Задание экрана (ask, askDone, askLook…) и подсказки говорит кнопка подсказки — речь, даже без точки (разбор 10.12.2026, п. 4).
  const walkC = (node, depth, always) => {
    if (!node || typeof node !== 'object' || depth > 9) return;
    if (typeof node.uz === 'string' && typeof node.ru === 'string') { push(node, always); return; }
    Object.entries(node).forEach(([k, x]) => walkC(x, depth + 1, always || /^(ask\\w*|hints?|help|drill)$/.test(k)));
  };
  try { walkC(C, 0, false); } catch (e) { /* нет */ }
  (globalThis.__L3_ALL || []).forEach((o) => push(o, false));
  // Всё, что герой говорит по данным экранов (heroLines), — речь, даже без точки в конце; языки — по порядку строк.
  try {
    Object.keys(C).forEach((k) => {
      const per = {};
      ['uz', 'ru', 'en'].forEach((L) => { per[L] = heroLines(C[k], L); });
      const n = Math.min(per.uz.length, per.ru.length, per.en.length);
      for (let j = 0; j < n; j += 1) out.push({ o: { uz: per.uz[j], ru: per.ru[j], en: per.en[j] }, always: true });
    });
  } catch (e) { /* нет heroLines */ }
  return out;
};
export const __clean = (s, L) => sanitizeForTts(spokenHtml(s, L), L);
export const __emo = (s, L) => (typeof emoTag === 'function' && typeof TTS_EMOTION !== 'undefined' && TTS_EMOTION ? emoTag(s, L) : '');
export const __apos = (s, L) => ttsApos(s, L);
`);
  const triples = mod.__all();
  const STR = String.raw`('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")`;
  const re = new RegExp('\\bL3\\(\\s*' + STR + '\\s*,\\s*' + STR + '\\s*,\\s*' + STR + '\\s*\\)', 'g');
  for (const m of code.matchAll(re)) {
    try { const v = [m[1], m[2], m[3]].map((x) => new Function('return ' + x)()); triples.push({ o: { uz: v[0], ru: v[1], en: v[2] }, always: false }); } catch (e) { /* не литерал */ }
  }
  const words = /[A-Za-zА-Яа-яЁё]{2,}/;
  const res = [];
  const have = new Set();
  const sentence = (x) => /[.!?…]["»”)]*\s*$/.test(String(x).trim());
  for (const { o: t, always } of triples) {
    if (!always && !LANGS.every((L) => String(t[L]).split('\u2060').every((x) => !x.trim() || sentence(x)))) continue;
    const parts = {};
    for (const L of LANGS) parts[L] = String(t[L]).split('⁠').map((x) => x.trim()).filter(Boolean);
    const n = Math.max(...LANGS.map((L) => parts[L].length));
    if (!n || LANGS.some((L) => !parts[L].length)) continue;
    for (let j = 0; j < n; j += 1) {
      const cl = {};
      let ok = true;
      for (const L of LANGS) {
        const raw = parts[L][Math.min(j, parts[L].length - 1)];
        try { cl[L] = mod.__clean(raw, L); } catch (e) { ok = false; break; }
        if (!cl[L] || !words.test(cl[L])) { ok = false; break; }
      }
      if (!ok) continue;
      // Целая фраза без подстановки — одна запись. С подстановкой ({p}, {n}…) — записываются её предложения без
      // подстановки: движок, не найдя фразу целиком, проиграет их по одному (zipSpeechIds).
      const dyn = LANGS.some((L) => PH.test(cl[L]));
      const rows = [];
      if (!dyn) rows.push(Object.fromEntries(LANGS.map((L) => [L, cl[L]])));
      else {
        const sn = {};
        // Предложение «… yozing: {h}.» — записывается его начало до двоеточия («… yozing.»), если в нём от трёх слов.
        const head = (x) => { const k = x.lastIndexOf(':'); const h = k > 0 ? x.slice(0, k).trim() : ''; return PH.test(x) && h && !PH.test(h) && h.split(/\s+/).length >= 3 ? h + '.' : x; };
        for (const L of LANGS) sn[L] = zipSentences(cl[L]).map(head).filter((x) => !PH.test(x) && words.test(x));
        if (LANGS.every((L) => sn[L].length)) {
          const m = Math.max(...LANGS.map((L) => sn[L].length));
          for (let q = 0; q < m; q += 1) rows.push(Object.fromEntries(LANGS.map((L) => [L, sn[L][Math.min(q, sn[L].length - 1)]])));
        }
      }
      for (const r of rows) {
        const key = LANGS.map((L) => r[L]).join('\u0001');
        if (have.has(key)) continue;
        have.add(key);
        res.push(Object.fromEntries(LANGS.map((L) => [L, { clean: r[L], text: MARK[L] + mod.__emo(r[L], L) + mod.__apos(r[L], L) }])));
      }
    }
  }
  return res;
}

// Проверка по правилам контракта, которые программа CRM проверяет при загрузке (разделы 3.2, 3.3, 4.2, 4.3).
function checkContract(code, speeches) {
  const p = [];
  // Запреты платформы (письмо 16.12.2026: 35 уроков JS не загрузились из-за Function(...)) — для всех курсов,
  // общий список ZIP_BANNED в tools/zip2/zapret.mjs: Function( и new Function(, eval(, fetch(, XMLHttpRequest, WebSocket.
  const banned = [...ZIP_BANNED, [/new\s+Audio\b/, 'new Audio'], [/\brequire\s*\(/, 'require'], [/\bimport\s*\(/, 'import()'],
    [/pushOneOff/, 'pushOneOff'], [/speechSynthesis|SpeechSynthesisUtterance/, 'speechSynthesis (рекомендация)'],
    [/\b(src|href|poster)=["']\.\.?\//, 'путь к файлу строкой']];
  for (const [re, what] of banned) if (re.test(code)) p.push('запрещено: ' + what);
  for (const m of code.matchAll(/^import .* from ['"]([^'"]+)['"]/gm)) {
    if (!/^(react|react-dom|react-dom\/client|@lesson\/runtime|framer-motion|motion\/react|lucide-react|recharts|mathjs|\.\.?\/.*)$/.test(m[1])) p.push('импорт: ' + m[1]);
  }
  if ((code.match(/export const LESSON_AUDIO\b/g) || []).length !== 1) p.push('LESSON_AUDIO: нужно ровно одно');
  if (/function useAudio\b|const useAudio\b/.test(code)) p.push('свой хук с именем useAudio');
  const ids = new Map();
  for (const s of speeches) {
    if (!/^[A-Za-z0-9_.-]{1,80}$/.test(s.id)) p.push('id фразы: ' + s.id);
    const k = s.id + '|' + s.lang;
    if (ids.has(k) && ids.get(k) !== s.text) p.push('две записи ' + k);
    ids.set(k, s.text);
    if (s.text.length > 25000) p.push('длинная фраза ' + s.id);
  }
  const byId = new Map();
  for (const s of speeches) { if (!byId.has(s.id)) byId.set(s.id, new Set()); byId.get(s.id).add(s.lang); }
  for (const [id, set] of byId) if (set.size !== LANGS.length) p.push('фраза ' + id + ' не на всех языках');
  if (speeches.length / LANGS.length > 10000) p.push('фраз больше 10 000');
  for (const m of code.matchAll(/\buseAudio\(([^)]*)\)/g)) if (!/^Q_p\d{4}$/.test(m[1].trim())) p.push('useAudio не с постоянной очередью: ' + m[1]);
  for (const m of code.matchAll(/speechId:\s*([^\s,}]+)/g)) if (!/^["'][A-Za-z0-9_.-]+["']$/.test(m[1])) p.push('speechId не готовым значением: ' + m[1]);
  for (const m of code.matchAll(/speechId:\s*["']([^"']+)["']/g)) if (!byId.has(m[1])) p.push('speechId без фразы: ' + m[1]);
  return [...new Set(p)];
}
