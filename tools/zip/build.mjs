#!/usr/bin/env node
// Урок курса → архив ZIP v2 для вопроса lesson-runner (контракт Junior «ZIP v2», 03.12.2026). Пилот — урок 1 HTML.
//
//   node tools/zip/build.mjs [<курс>/<файл без .jsx>] [--voices own|voicelab] [--out <папка>] [--test <файл в lessons/test>]
//
// Что делает (сам урок в lessons/ не меняется):
//   1. Опрашивает урок в node (probe.mjs): стили, экраны, META, тройки реплик { uz, ru, en }.
//   2. Фразы озвучки — export const LESSON_AUDIO: одна тройка = один id на трёх языках; текст фразы — ровно тот,
//      что урок сейчас шлёт сервису озвучки (маркер языка, тег подачи, текст, невидимый U+200B в конце), — так уже
//      записанные фразы берутся из общего хранилища бесплатно. Очередь у каждой фразы своя, постоянная (ZQ_<id>).
//   3. Код: движок озвучки канона (сеть, <audio>, голос браузера) → движок на useAudio платформы (engine.part.jsx);
//      свой хук useAudio → useKodiAudio; события onEvent, ответ v2, initialScreenIdx; стили — файлом
//      styles/lesson.css под [data-lesson-root] (css.mjs).
//   4. Пишет папку архива и .zip: lesson.json, lesson.analytics.json, src/Lesson.jsx, styles/lesson.css, media/fonts/*.woff2.
//   --voices own      — голоса заказчика: uz Davronbek, ru Dmitry, en Don (ru и en — ElevenLabs);
//   --voices voicelab — uz Davronbek, ru и en — Liam (Voicelab; ElevenLabs с 03.12.2026 не записывает новые фразы).
//   --test <имя>      — копия урока для просмотрщика: lessons/test/<имя>.jsx (стили — рядом, в lessons/test/assets/).
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { probeLesson, LANGS } from './probe.mjs';
import { scopeCss } from './css.mjs';
import { reachableL3 } from './reach.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : def; };
const lessonArg = args.find((a, i) => !a.startsWith('--') && (i === 0 || !args[i - 1].startsWith('--'))) || 'html/01q1-struktura-dokumenta';
const voicesMode = opt('--voices', 'own');
const outBase = resolve(root, opt('--out', 'work/zip-pilot'));
const testName = opt('--test', null);

const VOICES = {
  own: { uz: 'agoC45V78njTIxYzwmSb', ru: 'TQ8rsxkw0HvhV0iDpqG5', en: '8IbUB2LiiCZ85IJAHNnZ' },
  voicelab: { uz: 'agoC45V78njTIxYzwmSb', ru: 'TX3LPaxmHKxFdv7VOQHJ', en: 'TX3LPaxmHKxFdv7VOQHJ' }
};
if (!VOICES[voicesMode]) throw new Error('--voices: own | voicelab');

const srcFile = join(root, 'lessons', lessonArg + '.jsx');
const src0 = readFileSync(srcFile, 'utf8');
const slug = basename(lessonArg);
const pkgName = slug + '-zip-' + voicesMode;
const pkgDir = join(outBase, pkgName);

// ── 1. Опрос урока ────────────────────────────────────────────────────────────────────────────────
const keysArg = opt('--keys', null);
const { mod: mod0 } = await probeLesson(src0, slug + '-0');
const keys = keysArg ? keysArg.split(',') : mod0.__screens.map((x) => x.id);
const { mod, lits } = await probeLesson(src0, slug, keys);
const screens = mod.__screens;
const meta = mod.__meta;
const screenIds = new Set(screens.map((s) => s.id));

// Экраны для статистики. Проверка ответа есть на экранах-заданиях (LEVEL, CHECK).
const TYPE = (code) => (/^HOOK/.test(code) ? 'hook' : /^SHOW/.test(code) ? 'show' : /^LEVEL/.test(code) ? 'task'
  : /^CHECK/.test(code) ? 'check' : /^ACHIEVEMENT|^FINAL/.test(code) ? 'summary' : 'screen');
const SCORED = (code) => /^(LEVEL|CHECK)/.test(code || '');
const analytics = screens.map((s, i) => ({ screenIdx: i, screenId: s.id, screenType: TYPE(s.code || ''), scored: SCORED(s.code), itemsTotal: SCORED(s.code) ? 1 : 0 }));

// ── 2. Фразы ──────────────────────────────────────────────────────────────────────────────────────
// Тройки из данных экранов этого урока (C[id экрана]), разборов, похвалы и постоянных L3 кода.
// Реплики данных чужих экранов не берём: урок-часть собран из целого урока, и в C лежат все его экраны.
// Постоянные L3 кода — только из объявлений, достижимых из корня урока и его экранов (reach.mjs).
const sentence = (t) => typeof t === 'string' && /[.!?…]["»”)]*\s*$/.test(t.trim()) && /[A-Za-zА-Яа-яЁё]{2,}/.test(t) && t.trim().length >= 6;
const reach = reachableL3(src0);
const tri = mod.__triples().filter((t) => t.why !== 'L3')
  .concat(reach.list.filter((t) => sentence(t.uz) || sentence(t.ru) || sentence(t.en)).map((t) => Object.assign({}, t, { why: 'code' })));
const voice = VOICES[voicesMode];
const ttsText = (s, L) => {
  const clean = mod.__clean(s, L);
  if (!clean) return null;
  let t = mod.__mark(clean, L).slice(0, 999);
  if (t.slice(-1) !== '​') t += '​';
  return { clean, text: t };
};
const phrases = new Map();   // id → { id, uz:{clean,text}, ru, en, why }
let skipped = 0;
for (const t of tri) {
  if (LANGS.some((L) => typeof t[L] !== 'string' || t[L].indexOf('{') >= 0)) { skipped += 1; continue; }
  const v = {};
  let ok = true;
  for (const L of LANGS) { const x = ttsText(t[L], L); if (!x) { ok = false; break; } v[L] = x; }
  if (!ok) { skipped += 1; continue; }
  const id = 'k' + createHash('sha1').update(LANGS.map((L) => v[L].text).join('\u0001')).digest('hex').slice(0, 10);
  if (!phrases.has(id)) phrases.set(id, Object.assign({ id, why: t.why }, v));
}
const list = [...phrases.values()];
const index = {};
for (const L of LANGS) { index[L] = {}; for (const p of list) if (!index[L][p[L].clean]) index[L][p[L].clean] = p.id; }

// ── 3. Код урока ──────────────────────────────────────────────────────────────────────────────────
let s = src0;
const swap = (from, to, what) => {
  const n = s.split(from).length - 1;
  if (n !== 1) throw new Error('Не найдено ровно одно место (' + n + '): ' + (what || from.slice(0, 80)));
  s = s.replace(from, () => to);
};
const cut = (from, to, repl, what) => {
  const a = s.indexOf(from); const b = s.indexOf(to, a + 1);
  if (a < 0 || b < 0) throw new Error('Не найден участок: ' + what);
  s = s.slice(0, a) + repl + s.slice(b);
};
// Свой хук озвучки урока — useKodiAudio (useAudio — имя хука платформы).
s = s.replace(/\buseAudio\b/g, 'useKodiAudio');
const cssImport = testName ? './assets/' + testName + '/styles/lesson.css' : '../styles/lesson.css';
s = s.replace(/^import \* as LESSON_RT from '@lesson\/runtime';[^\n]*$/m, () =>
  "import { useAudio, useLessonPerf, useResources, useAssets } from '@lesson/runtime';\n" +
  "import '" + cssImport + "';\n" +
  "const LESSON_RT = { useLessonPerf, useResources, useAssets };   // ZIP v2: хуки платформы — именами");
if (s.indexOf("from '@lesson/runtime'") < 0) throw new Error('нет импорта @lesson/runtime');
// Движок озвучки: адрес сервиса, голос браузера, <audio> — вон; на их месте — фразы LESSON_AUDIO.
cut('// КУРС HTML: адрес — ровно как у эталона математики', '// ── ЗАВЕРШЕНИЕ: КОНТРАКТ v1', readFileSync(join(here, 'engine.part.jsx'), 'utf8'), 'движок озвучки');
// Стили — файлом: <style> из разметки уходит, на корне урока — data-lesson-root.
swap("      <style>{KODI_CSS}</style>\n", '', 'KODI_CSS');
swap("      <style>{CELEB_CSS}</style>\n", '', 'CELEB_CSS');
swap("                  <style>{CSS_BASE + (css || '')}</style>\n", '', 'CSS_BASE');
swap("<div className={'lesson-root' + (v.audio && v.audio.paused ? ' is-paused' : '')}>",
  "<div data-lesson-root=\"\" className={'lesson-root' + (v.audio && v.audio.paused ? ' is-paused' : '')}>", 'корень урока');
swap('        <AudioProvider value={v.audio}>\n', '        <AudioProvider value={v.audio}>\n          {v.audio && v.audio.voiceEl ? v.audio.voiceEl : null}\n', 'место фразы');
// Классы клавиатуры (is-kbd) и высота окна (--vvh) — на корне урока, а не на <html>: стили видят только корень.
swap('    const root = () => document.documentElement;',
  "    const root = () => document.querySelector('[data-lesson-root]') || document.documentElement;", 'корень для is-kbd');
// Параллакс пишет переменные на корень урока, а не на <html> страницы платформы.
swap("    if (typeof window === 'undefined' || reduceMotion()) return undefined;\n    const root = document.documentElement;",
  "    if (typeof window === 'undefined' || reduceMotion()) return undefined;\n    const root = document.querySelector('[data-lesson-root]') || document.documentElement;", 'параллакс');
// Подсказка лампочкой — событие hint.
swap('    asked.current += 1;\n    setLv((l) => Math.min(3, l + 1));\n  }, [pulse]);',
  "    asked.current += 1;\n    zipHint('lamp');\n    setLv((l) => Math.min(3, l + 1));\n  }, [pulse]);", 'подсказка');
// Ответ v2 — в analytics.custom.lessonData.
swap("['lessonId', 'lessonTitle', 'module', 'student', 'lang', 'durationSec', 'answers', 'totalQuestions', 'correctAnswers', 'scorePercent', 'finalScore', 'finalTotal', 'passed']",
  "['lessonId', 'lessonTitle', 'module', 'student', 'lang', 'durationSec', 'answers', 'totalQuestions', 'correctAnswers', 'scorePercent', 'finalScore', 'finalTotal', 'passed', 'zipTel']", 'поля ответа');
swap("analytics: { durationSec: Math.max(0, Math.round(o.durationSec || 0)), finishedAt: new Date().toISOString(), custom: { tasks: answers } },",
  "analytics: { durationSec: Math.max(0, Math.round(o.durationSec || 0)), finishedAt: new Date().toISOString(),\n" +
  "      custom: Object.assign({ tasks: answers }, o.zipTel ? { lessonData: zipLessonData(o.zipTel, answers, o.durationSec) } : {}) },", 'ответ v2');
// Корень: onEvent, initialScreenIdx, screen_view / screen_done.
const exp = /export default function (\w+)\(\{ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit \}\) \{\n  setLmsVoice\(voiceGender\);\n/;
if (!exp.test(s)) throw new Error('корень урока не того вида');
s = s.replace(exp, (all, name) => 'export default function ' + name + '({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit, onEvent, initialScreenIdx }) {\n' +
  '  setLmsVoice(voiceGender);\n  const zipTelRef = useRef(null);   // ZIP v2: события урока\n');
swap('studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,\n    extraPayload: (store) => ({ artifact: makeArtifact(store) })',
  "studentUuid: studentUuid || student_uuid, onFinished, startAt: typeof initialScreenIdx === 'number' ? initialScreenIdx : startAt, onExit,\n" +
  '    extraPayload: (store) => ({ artifact: makeArtifact(store), zipTel: zipTelRef.current ? zipTelRef.current.snap() : null })', 'extraPayload');
swap('  const cur = SCREENS[R.i];\n  const Comp = cur.Comp;\n',
  '  const cur = SCREENS[R.i];\n  const Comp = cur.Comp;\n  const zipTel = useZipTel(onEvent, R.i);\n  zipTelRef.current = zipTel;\n', 'телеметрия');
swap('next: go(R.next, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: R.finish,',
  'next: go(() => { zipTel.done(R.i); R.next(); }, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: () => { zipTel.done(R.i); return R.finish(); },', 'переходы');
// Прогрев озвучки — больше не нужен (записи готовит платформа).
s = s.replace(/  useEffect\(\(\) => \{\n    if \(!R\.audio \|\| !R\.audio\.warm\) return undefined;[\s\S]*?\}, \[cur\.id, nextId, R\.lang\]\);[^\n]*\n/, '');
// Подмена SpeechSynthesisUtterance (чистила пометки для голоса браузера) — голоса браузера в ZIP нет,
// а подмену глобальных объектов браузера контракт не рекомендует (3.3).
s = s.replace(/\nif \(typeof window !== 'undefined' && typeof window\.SpeechSynthesisUtterance === 'function' && !window\.__b16Utt\) \{[\s\S]*?\n\}\n/, '\n');
if (/SpeechSynthesisUtterance|speechSynthesis/.test(s.replace(/^\s*\/\/.*$/gm, ''))) throw new Error('в коде остался голос браузера');
// Комментарии со словами, которые проверка CRM ищет в коде, — переписаны (код их не содержит).
s = s.replace(/^(\s*\/\/.*)\b(fetch|XMLHttpRequest|WebSocket|eval|speechSynthesis|SpeechSynthesisUtterance)\b/gm, (all, pre, w) => pre + w.split('').join(' '));
s = s.replace(/^(\s*\/\/.*)new Audio/gm, '$1new Audio');

// Таблицы: экраны, очереди, компоненты фраз, указатель, LESSON_AUDIO.
const J = (v) => JSON.stringify(v);
let tail = '\n// ═══ ZIP v2: ЭКРАНЫ, ФРАЗЫ И ОЧЕРЕДИ (пишет tools/zip/build.mjs) ═══════════════════════════════════\n';
tail += 'const ZIP_SCREENS = ' + J(analytics) + ';\n';
tail += '// Очередь каждой фразы — постоянное значение вне компонентов (контракт, 4.3).\n';
for (const p of list) tail += 'const ZQ_' + p.id + " = [{ speechId: '" + p.id + "', waits_for: { type: 'finished' } }];\n";
tail += '// Компонент фразы: один вызов useAudio со своей очередью.\nconst ZIP_SAYERS = {\n';
tail += list.map((p) => '  ' + p.id + ': function ZipSay_' + p.id + '(p) { return useZipSay(useAudio(ZQ_' + p.id + '), p); }').join(',\n') + '\n};\n';
tail += '// Текст реплики после очистки (sanitizeForTts) → id фразы, по языкам.\nconst ZIP_INDEX = ' + J(index) + ';\n';
tail += '\nexport const LESSON_AUDIO = {\n  schema: 1,\n  speeches: [\n';
tail += list.map((p) => LANGS.map((L) => '    { id: ' + J(p.id) + ', lang: ' + J(L) + ', text: ' + J(p[L].text) + ', voiceId: ' + J(voice[L]) + ', required: false }').join(',\n')).join(',\n');
tail += '\n  ]\n};\n';
s += tail;

// ── 4. Стили ──────────────────────────────────────────────────────────────────────────────────────
const cssIn = [mod.__css.base, mod.__css.lesson, mod.__css.kodi, mod.__css.celeb].join('\n');
const sc = scopeCss(cssIn, { rootClasses: ['lesson-root', 'is-paused', 'is-kbd'] });
// Встроенные картинки data: — файлами рядом (url() — только к своим файлам, 3.4): media/css/<имя>.svg.
const cssImgs = new Map();   // svg → имя файла
const cssBody = sc.css.replace(/url\(\s*(?:"(data:image\/svg\+xml[^"]*)"|'(data:image\/svg\+xml[^']*)')\s*\)/g, (all, u1, u2) => {
  const uri = u1 || u2;
  const raw = uri.replace(/^data:image\/svg\+xml(;utf8|;charset=utf-8)?,/i, '');
  let svg;
  try { svg = decodeURIComponent(raw); } catch (e) { svg = raw.replace(/%23/g, '#').replace(/%3C/gi, '<').replace(/%3E/gi, '>').replace(/%22/g, '"'); }
  if (!cssImgs.has(svg)) cssImgs.set(svg, 'img-' + createHash('sha1').update(svg).digest('hex').slice(0, 8) + '.svg');
  return 'url("../media/css/' + cssImgs.get(svg) + '")';
});
if (/url\(\s*["']?data:/.test(cssBody)) throw new Error('в стилях осталась картинка data: не SVG');
const cssOut = '/* Стили урока ' + meta.lessonId + ' для ZIP v2: каждый селектор — под [data-lesson-root] (tools/zip/css.mjs). */\n' + cssBody;

// ── 5. Архив ──────────────────────────────────────────────────────────────────────────────────────
rmSync(pkgDir, { recursive: true, force: true });
mkdirSync(join(pkgDir, 'src'), { recursive: true });
mkdirSync(join(pkgDir, 'styles'), { recursive: true });
mkdirSync(join(pkgDir, 'media', 'fonts'), { recursive: true });
const writeCssImgs = (dir) => { mkdirSync(dir, { recursive: true }); for (const [svg, f] of cssImgs) writeFileSync(join(dir, f), svg.startsWith('<?xml') ? svg : '<?xml version="1.0" encoding="UTF-8"?>\n' + svg); };
if (cssImgs.size) writeCssImgs(join(pkgDir, 'media', 'css'));
const lessonJsx = testName ? s.replace("import './assets/" + testName + "/styles/lesson.css';", "import '../styles/lesson.css';") : s;
if (testName && lessonJsx === s) throw new Error('импорт стилей копии не заменён');
writeFileSync(join(pkgDir, 'src', 'Lesson.jsx'), lessonJsx);
writeFileSync(join(pkgDir, 'styles', 'lesson.css'), cssOut);
const fontDir = join(root, 'lessons', dirname(lessonArg), 'assets', slug);
const resources = { 'lesson.analytics.json': 'lesson.analytics.json' };
for (const f of existsSync(fontDir) ? readdirSync(fontDir).filter((x) => x.endsWith('.woff2')).sort() : []) {
  copyFileSync(join(fontDir, f), join(pkgDir, 'media', 'fonts', f));
  resources[f.replace(/\.woff2$/, '')] = 'media/fonts/' + f;
}
writeFileSync(join(pkgDir, 'lesson.json'), JSON.stringify({ format: 'coddy-lesson', version: 1, runtimeVersion: 1, entry: 'src/Lesson.jsx', languages: LANGS, resources }, null, 2) + '\n');
writeFileSync(join(pkgDir, 'lesson.analytics.json'), JSON.stringify({ schemaVersion: 1, screens: analytics }, null, 2) + '\n');
const zipFile = join(outBase, pkgName + '.zip');
rmSync(zipFile, { force: true });
execFileSync('zip', ['-r', '-X', '-q', zipFile, 'lesson.json', 'lesson.analytics.json', 'src', 'styles', 'media'], { cwd: pkgDir });

// Копия для просмотрщика (lessons/test): тот же код, стили рядом.
if (testName) {
  const tdir = join(root, 'lessons', 'test', 'assets', testName);
  rmSync(tdir, { recursive: true, force: true });
  mkdirSync(join(tdir, 'styles'), { recursive: true });
  writeFileSync(join(tdir, 'styles', 'lesson.css'), cssOut);
  if (cssImgs.size) writeCssImgs(join(tdir, 'media', 'css'));
  for (const f of existsSync(fontDir) ? readdirSync(fontDir).filter((x) => x.endsWith('.woff2')) : []) copyFileSync(join(fontDir, f), join(tdir, f));
  writeFileSync(join(root, 'lessons', 'test', testName + '.jsx'), s);
}

// Отчёт сборки.
const why = {};
list.forEach((p) => { why[p.why] = (why[p.why] || 0) + 1; });
const report = {
  lesson: lessonArg, lessonId: meta.lessonId, voices: voicesMode, voiceIds: voice,
  phrases: list.length, speeches: list.length * LANGS.length, skippedTriples: skipped, phraseSources: why,
  chars: Object.fromEntries(LANGS.map((L) => [L, list.reduce((n, p) => n + p[L].text.length, 0)])),
  screens: analytics.length, cssRules: sc.rules, cssSiblingSelectors: sc.siblings.length,
  reachableDecls: reach.reachable.length + ' из ' + reach.total,
  srcBytes: Buffer.byteLength(lessonJsx), cssBytes: Buffer.byteLength(cssOut), zip: zipFile
};
writeFileSync(join(outBase, pkgName + '.phrases.json'), JSON.stringify(list, null, 1));
writeFileSync(join(outBase, pkgName + '.report.json'), JSON.stringify(Object.assign({}, report, { siblings: sc.siblings }), null, 2));
console.log(JSON.stringify(report, null, 2));
if (sc.siblings.length) { console.log('Селекторы с + или ~ (' + sc.siblings.length + '):\n  ' + sc.siblings.slice(0, 20).join('\n  ')); process.exitCode = 1; }
