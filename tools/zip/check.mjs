#!/usr/bin/env node
// Своя проверка архива ZIP v2 по документу «Контракт урока Junior: ZIP v2» (03.12.2026), до загрузки в CRM.
// Проверка CRM главнее: здесь — то, что документ называет «должен», насколько это видно без CRM.
//   node tools/zip/check.mjs <архив.zip> [--payload <payload-*.json прогона QA> …] [--events <events.jsonl прогона>]
// Код ответа: 0 — ошибок нет (замечания возможны), 1 — есть ошибки.
import { readFileSync, readdirSync, statSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { join, relative, extname, dirname, resolve, posix } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { parse } from '@babel/parser';
import traverseMod from '@babel/traverse';
import { checkCss } from './css.mjs';
const traverse = traverseMod.default || traverseMod;

const args = process.argv.slice(2);
const zipPath = resolve(args[0] || '');
const many = (name) => args.reduce((a, x, i) => (args[i - 1] === name ? a.concat(x) : a), []);
const errors = [], warns = [], notes = [];
const E = (m) => errors.push(m), W = (m) => warns.push(m), N = (m) => notes.push(m);

const VOICES = { agoC45V78njTIxYzwmSb: 'Davronbek (Voicelab)', TX3LPaxmHKxFdv7VOQHJ: 'Liam (Voicelab)', cgSgspJ2msm6clMCkdW9: 'Jessica (Voicelab)',
  PStJ2DzQnh8zxG5PDf1s: 'Lyan (Voicelab)', SfAtBxtKeIJ5PJmhPaty: 'ChrizBe (Voicelab)', ajOR9IDAaubDK5qtLUqQ: 'Daniela (Voicelab)',
  nzFihrBIvB34imQBuxub: 'Josh (ElevenLabs)', TQ8rsxkw0HvhV0iDpqG5: 'Dmitry (ElevenLabs)', '8IbUB2LiiCZ85IJAHNnZ': 'Don (ElevenLabs)' };
const MARK = { uz: "[O'zbekcha talaffuz]", ru: '[Русское произношение]', en: '[English pronunciation]' };
const RUNTIME = ['useAudio', 'useSfx', 'useGrader', 'useAssets', 'useResources', 'useScreens', 'LessonScreen', 'useLessonPerf', 'useLessonRuntime'];
const PKGS = ['react', 'react-dom', 'react-dom/client', '@lesson/runtime', 'framer-motion', 'motion/react', 'lucide-react', 'recharts', 'mathjs'];
const EXT = { code: ['.js', '.jsx', '.ts', '.tsx'], css: ['.css'], json: ['.json'], img: ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'], font: ['.woff2'], audio: ['.mp3', '.wav', '.ogg', '.m4a'], video: ['.mp4', '.webm'] };
const LIMIT = { code: 4 * 1024 * 1024, css: 512 * 1024, json: 1024 * 1024, img: 16 * 1024 * 1024, font: 2 * 1024 * 1024 };
const kindOf = (f) => { const x = extname(f).toLowerCase(); return Object.keys(EXT).find((k) => EXT[k].includes(x)) || null; };

// ── Архив ───────────────────────────────────────────────────────────────────────────────────────
if (!existsSync(zipPath)) { console.error('нет архива: ' + zipPath); process.exit(2); }
const zipSize = statSync(zipPath).size;
if (zipSize > 200 * 1024 * 1024) E('ZIP больше 200 МиБ');
const listing = execFileSync('unzip', ['-Z1', zipPath], { encoding: 'utf8' }).split('\n').filter(Boolean);
if (listing.length > 4096) E('записей в ZIP больше 4096: ' + listing.length);
const tmp = mkdtempSync(join(tmpdir(), 'zipcheck-'));
execFileSync('unzip', ['-q', zipPath, '-d', tmp]);
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else files.push(relative(tmp, p).split('\\').join('/')); } };
walk(tmp);
const skip = (f) => /(^|\/)(README\.md|\.DS_Store)$/.test(f) || /(^|\/)__MACOSX\//.test(f);
const all = files.filter((f) => !skip(f));
const lj = all.filter((f) => /(^|\/)lesson\.json$/.test(f));
if (lj.length !== 1) E('lesson.json должен быть ровно один: ' + lj.length);
const base = lj.length ? dirname(lj[0]) : '.';
if (base !== '.' && base.includes('/')) E('lesson.json глубже одной папки: ' + lj[0]);
if (base !== '.' && all.some((f) => !f.startsWith(base + '/'))) E('не все файлы в общей папке ' + base);
const rel = (f) => (base === '.' ? f : f.slice(base.length + 1));
let unpacked = 0, codeBytes = 0, codeFiles = 0;
const lower = new Map();
for (const f of all) {
  const r = rel(f);
  const size = statSync(join(tmp, f)).size;
  unpacked += size;
  if (r.length > 240) E('путь длиннее 240: ' + r);
  if (/(^|\/)\.\.(\/|$)|\\|:|\/\//.test(r) || r.startsWith('/')) E('недопустимый путь: ' + r);
  if (/(^|\/)node_modules\//.test(r)) E('папка node_modules: ' + r);
  const lc = r.toLowerCase();
  if (lower.has(lc) && lower.get(lc) !== r) E('имена отличаются только регистром: ' + r + ' / ' + lower.get(lc));
  lower.set(lc, r);
  const k = kindOf(r);
  if (!k) { E('неподдерживаемый файл: ' + r); continue; }
  if (LIMIT[k] && size > LIMIT[k]) E('файл больше предела (' + k + '): ' + r + ' — ' + size);
  if (k === 'code') { codeFiles += 1; codeBytes += size; }
  if (k === 'json') { try { JSON.parse(readFileSync(join(tmp, f), 'utf8')); } catch (e) { E('JSON не читается: ' + r); } }
  if (r.endsWith('.svg')) { const t = readFileSync(join(tmp, f), 'utf8'); if (/<script|foreignObject|\son\w+=|(href|src)=["'](https?:|\/\/|data:|javascript:)/i.test(t)) E('SVG со скриптом или внешней ссылкой: ' + r); }
  if (k === 'font') { const b = readFileSync(join(tmp, f)); if (b.slice(0, 4).toString('latin1') !== 'wOF2') E('не WOFF2 по содержимому: ' + r); }
}
if (unpacked > 512 * 1024 * 1024) E('распакованное больше 512 МиБ');
if (codeFiles > 128 || codeBytes > 20000000) E('исходников больше 128 или больше 20 000 000 байт');
const has = (r) => all.includes(base === '.' ? r : base + '/' + r);
const read = (r) => readFileSync(join(tmp, base === '.' ? r : base + '/' + r), 'utf8');

// ── lesson.json ─────────────────────────────────────────────────────────────────────────────────
let L = null;
try { L = JSON.parse(read('lesson.json')); } catch (e) { E('lesson.json не читается'); }
let langs = [];
if (L) {
  const allowed = ['format', 'version', 'runtimeVersion', 'entry', 'languages', 'resources', 'screens', 'preload'];
  Object.keys(L).forEach((k) => { if (!allowed.includes(k)) E('лишнее поле lesson.json: ' + k); });
  if (L.format !== 'coddy-lesson') E('format ≠ coddy-lesson');
  if (L.version !== 1 || L.runtimeVersion !== 1) E('version / runtimeVersion ≠ 1');
  if (!/\.(jsx|js|tsx|ts)$/.test(L.entry || '') || !has(L.entry)) E('entry: нет файла ' + L.entry);
  langs = Array.isArray(L.languages) ? L.languages : [];
  if (!langs.length || new Set(langs).size !== langs.length || langs.some((x) => !['uz', 'ru', 'en'].includes(x))) E('languages: непустой список без повторов из uz, ru, en');
  for (const [k, v] of Object.entries(L.resources || {})) {
    if (!/^[A-Za-z]/.test(k)) E('имя ресурса не с латинской буквы: ' + k);
    if (!has(v)) E('ресурс ' + k + ': нет файла ' + v);
  }
  N('languages: ' + langs.join(', ') + '; ресурсов: ' + Object.keys(L.resources || {}).length);
}

// ── lesson.analytics.json ───────────────────────────────────────────────────────────────────────
let screens = [];
const anaPath = L && L.resources && L.resources['lesson.analytics.json'] ? L.resources['lesson.analytics.json'] : 'lesson.analytics.json';
if (has(anaPath)) {
  const A = JSON.parse(read(anaPath));
  if (A.schemaVersion !== 1) E('lesson.analytics.json: schemaVersion ≠ 1');
  screens = Array.isArray(A.screens) ? A.screens : [];
  if (screens.length > 1000) E('экранов больше 1000');
  const ids = new Set();
  screens.forEach((s, i) => {
    if (s.screenIdx !== i) E('screenIdx не по порядку: ' + JSON.stringify(s));
    if (!/^[A-Za-z0-9_.-]{1,100}$/.test(s.screenId || '')) E('screenId: ' + s.screenId);
    if (ids.has(s.screenId)) E('повтор screenId: ' + s.screenId);
    ids.add(s.screenId);
    if (typeof s.screenType !== 'string') E('screenType не строка: ' + s.screenId);
    if (typeof s.scored !== 'boolean') E('scored не true/false: ' + s.screenId);
    if (!Number.isInteger(s.itemsTotal) || s.itemsTotal < 0) E('itemsTotal: ' + s.screenId);
  });
  N('экранов: ' + screens.length + ' (с проверкой: ' + screens.filter((s) => s.scored).length + ')');
} else W('нет lesson.analytics.json — статистика по экранам будет пустой');

// ── Код ─────────────────────────────────────────────────────────────────────────────────────────
const audioIds = new Map();   // id → Set(lang)
let lessonAudio = null;
const queueSpeech = [];
let useAudioCalls = 0, usesUseAudio = false;
const lit = (n) => (n && n.type === 'StringLiteral' ? n.value : n && n.type === 'TemplateLiteral' && !n.expressions.length ? n.quasis[0].value.cooked : undefined);
const literalValue = (n) => {
  if (!n) return undefined;
  if (n.type === 'StringLiteral' || n.type === 'NumericLiteral' || n.type === 'BooleanLiteral') return n.value;
  if (n.type === 'NullLiteral') return null;
  if (n.type === 'TemplateLiteral' && !n.expressions.length) return n.quasis[0].value.cooked;
  if (n.type === 'ArrayExpression') { const a = n.elements.map(literalValue); return a.some((x) => x === undefined) ? undefined : a; }
  if (n.type === 'ObjectExpression') {
    const o = {};
    for (const p of n.properties) {
      if (p.type !== 'ObjectProperty' || p.computed) return undefined;
      const k = p.key.name !== undefined ? p.key.name : p.key.value;
      const v = literalValue(p.value);
      if (v === undefined) return undefined;
      o[k] = v;
    }
    return o;
  }
  return undefined;
};
for (const f of all.filter((x) => kindOf(rel(x)) === 'code')) {
  const r = rel(f);
  const code = readFileSync(join(tmp, f), 'utf8');
  let ast;
  try { ast = parse(code, { sourceType: 'module', plugins: ['jsx', /\.tsx?$/.test(r) ? 'typescript' : null].filter(Boolean) }); } catch (e) { E(r + ': не разбирается — ' + e.message); continue; }
  const top = new Map();   // константы верхнего уровня
  for (const st of ast.program.body) {
    const d = st.type === 'ExportNamedDeclaration' ? st.declaration : st;
    if (d && d.type === 'VariableDeclaration') for (const x of d.declarations) if (x.id.type === 'Identifier') top.set(x.id.name, { init: x.init, kind: d.kind });
  }
  traverse(ast, {
    ImportDeclaration(p) {
      const s = p.node.source.value;
      if (s.startsWith('./') || s.startsWith('../')) {
        const target = posix.normalize(posix.join(posix.dirname(r), s.replace(/\?url$/, '')));
        if (target.startsWith('..')) E(r + ': импорт вне архива ' + s);
        else if (!has(target)) E(r + ': импорт несуществующего файла ' + s);
        if (/\.json$/.test(s) && p.node.specifiers.length) E(r + ': JSON импортом значения (' + s + ') — нужен ?url или loadJson');
        return;
      }
      if (!PKGS.includes(s)) { E(r + ': Unsupported import ' + s); return; }
      if (s === '@lesson/runtime') {
        p.node.specifiers.forEach((sp) => {
          if (sp.type !== 'ImportSpecifier') { E(r + ': @lesson/runtime — только именованный импорт (' + sp.type + ')'); return; }
          const n = sp.imported.name;
          if (!RUNTIME.includes(n)) E(r + ': @lesson/runtime не даёт ' + n);
          if (n === 'useAudio') usesUseAudio = true;
        });
      }
    },
    CallExpression(p) {
      const c = p.node.callee;
      if (c.type === 'Identifier' && (c.name === 'fetch' || c.name === 'eval' || c.name === 'require')) E(r + ': ' + c.name + '(…) — строка ' + p.node.loc.start.line);
      if (c.type === 'MemberExpression' && c.property && (c.property.name === 'fetch')) E(r + ': .fetch(…) — строка ' + p.node.loc.start.line);
      if (c.type === 'Import' && !lit(p.node.arguments[0])) E(r + ': динамический import без готового пути — строка ' + p.node.loc.start.line);
      if ((c.type === 'Identifier' && c.name === 'pushOneOff') || (c.type === 'MemberExpression' && c.property && c.property.name === 'pushOneOff')) E(r + ': pushOneOff — PACKAGE_UNBOUND_SPEECH');
      if (c.type === 'Identifier' && c.name === 'useAudio') {
        useAudioCalls += 1;
        const a = p.node.arguments[0];
        let arr = null;
        if (a && a.type === 'Identifier' && top.has(a.name)) arr = top.get(a.name).init;
        else if (a && a.type === 'ArrayExpression') { arr = a; W(r + ': очередь useAudio внутри вызова (строка ' + p.node.loc.start.line + ') — фраза начнётся заново при перерисовке'); }
        else E(r + ': очередь useAudio не постоянная (строка ' + p.node.loc.start.line + ') — PAID_SPEECH_ID_UNRESOLVED');
        const v = literalValue(arr);
        if (!Array.isArray(v)) { if (arr) E(r + ': очередь useAudio не из готовых значений (строка ' + p.node.loc.start.line + ')'); return; }
        v.forEach((seg) => {
          if (!seg || typeof seg !== 'object') return;
          if (seg.text !== undefined) E(r + ': очередь с text — PACKAGE_UNBOUND_SPEECH');
          if (typeof seg.speechId !== 'string') E(r + ': в очереди нет готового speechId');
          else queueSpeech.push(seg.speechId);
        });
      }
    },
    NewExpression(p) {
      const c = p.node.callee;
      if (c.type === 'Identifier' && ['Audio', 'Function', 'XMLHttpRequest', 'WebSocket'].includes(c.name)) E(r + ': new ' + c.name + ' — строка ' + p.node.loc.start.line);
    },
    Identifier(p) {
      if (['XMLHttpRequest', 'WebSocket'].includes(p.node.name) && p.isReferencedIdentifier()) E(r + ': ' + p.node.name + ' — строка ' + p.node.loc.start.line);
      if (['speechSynthesis', 'SpeechSynthesisUtterance'].includes(p.node.name)) W(r + ': ' + p.node.name + ' (не рекомендуется) — строка ' + p.node.loc.start.line);
    },
    MemberExpression(p) {
      if (p.node.property && p.node.property.name === 'speechSynthesis') W(r + ': speechSynthesis (не рекомендуется) — строка ' + p.node.loc.start.line);
    },
    'FunctionDeclaration|VariableDeclarator'(p) {
      const id = p.node.id;
      if (id && id.type === 'Identifier' && id.name === 'useAudio') E(r + ': свой хук с именем useAudio');
    },
    JSXAttribute(p) {
      const n = p.node.name && p.node.name.name;
      if (!['src', 'href', 'poster'].includes(n)) return;
      const v = p.node.value;
      const s = v && v.type === 'StringLiteral' ? v.value : v && v.type === 'JSXExpressionContainer' ? lit(v.expression) : undefined;
      if (typeof s === 'string' && s && !/^(#|https?:|mailto:|tel:|data:|javascript:void)/.test(s)) E(r + ': путь строкой в ' + n + '="' + s + '" — строка ' + p.node.loc.start.line);
    },
    ExportNamedDeclaration(p) {
      const d = p.node.declaration;
      if (!d || d.type !== 'VariableDeclaration') return;
      for (const x of d.declarations) {
        if (x.id.name !== 'LESSON_AUDIO') continue;
        if (lessonAudio) E('LESSON_AUDIO объявлен больше одного раза');
        const v = literalValue(x.init);
        if (v === undefined) { E(r + ': LESSON_AUDIO не из готовых значений'); continue; }
        lessonAudio = v;
      }
    }
  });
}
if (usesUseAudio && !lessonAudio) E('useAudio без LESSON_AUDIO');
if (lessonAudio) {
  if (lessonAudio.schema !== 1) E('LESSON_AUDIO.schema ≠ 1');
  const sp = Array.isArray(lessonAudio.speeches) ? lessonAudio.speeches : [];
  if (sp.length > 10000) E('фраз больше 10 000: ' + sp.length);
  const key = new Map();
  const voiceUse = {};
  let chars = 0, oldMark = 0;
  for (const s of sp) {
    if (!/^[A-Za-z0-9_.-]{1,80}$/.test(s.id || '')) E('id фразы: ' + s.id);
    if (!['uz', 'ru', 'en'].includes(s.lang)) E('lang фразы: ' + s.id + ' ' + s.lang);
    if (typeof s.text !== 'string' || !s.text || s.text.length > 25000) E('text фразы: ' + s.id);
    if (!VOICES[s.voiceId]) E('голоса нет в каталоге (VOICE_NOT_ALLOWED): ' + s.voiceId);
    if (s.required !== false) E('required не false: ' + s.id);
    const k = s.id + '|' + s.lang;
    if (key.has(k) && (key.get(k).text !== s.text || key.get(k).voiceId !== s.voiceId)) E('одинаковые id и lang с разным текстом или голосом: ' + k);
    key.set(k, s);
    if (!audioIds.has(s.id)) audioIds.set(s.id, new Set());
    audioIds.get(s.id).add(s.lang);
    voiceUse[s.lang + ' → ' + (VOICES[s.voiceId] || s.voiceId)] = (voiceUse[s.lang + ' → ' + (VOICES[s.voiceId] || s.voiceId)] || 0) + 1;
    chars += (s.text || '').length;
    if (typeof s.text === 'string' && !s.text.startsWith(MARK[s.lang])) {
      if (s.lang === 'uz' && s.text.startsWith("[O'zbekcha tallaffuz]")) oldMark += 1;
      else E('нет метки языка в начале фразы: ' + s.id + ' ' + s.lang);
    }
  }
  for (const [id, set] of audioIds) for (const l of langs) if (!set.has(l)) E('фраза ' + id + ' не объявлена на языке ' + l);
  for (const q of queueSpeech) if (!audioIds.has(q)) E('speechId очереди не объявлен в LESSON_AUDIO (PAID_SPEECH_ID_UNRESOLVED): ' + q);
  const unusedQ = [...audioIds.keys()].filter((id) => !queueSpeech.includes(id));
  if (unusedQ.length) W('фраз без очереди: ' + unusedQ.length);
  if (oldMark) W('метка узбекского — «tallaffuz» (как в нынешних уроках, ' + oldMark + ' фраз), в документе — «talaffuz»: Voicelab без верной метки читает латиницу по-узбекски, звучание то же; написание сохранено ради уже записанных фраз');
  N('фраз: ' + audioIds.size + ' × ' + langs.length + ' языка = ' + sp.length + ' записей, ' + chars + ' знаков; очередей useAudio: ' + useAudioCalls);
  N('голоса: ' + Object.entries(voiceUse).map(([k, n]) => k + ' (' + n + ')').join('; '));
  if (Object.keys(voiceUse).some((k) => /ElevenLabs/.test(k))) W('голоса ElevenLabs: с 03.12.2026 новые фразы ими не записываются — подготовка озвучки в CRM дойдёт до «готов», только если все такие фразы уже есть в общем хранилище');
}

// ── Стили ───────────────────────────────────────────────────────────────────────────────────────
for (const f of all.filter((x) => kindOf(rel(x)) === 'css')) {
  const r = rel(f);
  if (/\.module\.css$/.test(r)) { N(r + ': CSS-модуль — проверка селекторов по классам не делается'); continue; }
  const bad = checkCss(readFileSync(join(tmp, f), 'utf8'));
  bad.slice(0, 15).forEach((b) => E(r + ': ' + b));
  if (bad.length > 15) E(r + ': и ещё ' + (bad.length - 15));
  if (!bad.length) N(r + ': все селекторы под [data-lesson-root]');
}

// ── Прогон: ответ onFinished (контракт v1) и события ────────────────────────────────────────────
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;
for (const pf of many('--payload')) {
  const arr = JSON.parse(readFileSync(pf, 'utf8'));
  const list = Array.isArray(arr) ? arr : [arr];
  list.forEach((x, i) => {
    const P = x && x.payload ? x.payload : x;
    const tag = pf.split('/').pop() + '#' + i;
    if (x && x.count !== undefined && x.count !== 1) E(tag + ': onFinished вызван ' + x.count + ' раз');
    const keys = Object.keys(P || {});
    keys.forEach((k) => { if (!['contractVersion', 'passed', 'results', 'analytics', 'meta'].includes(k)) E(tag + ': лишнее поле ' + k); });
    if (P.contractVersion !== 1) E(tag + ': contractVersion ≠ 1');
    if (typeof P.passed !== 'boolean') E(tag + ': passed не true/false');
    if (!P.results || typeof P.results !== 'object') E(tag + ': нет results');
    if (!P.analytics || typeof P.analytics !== 'object') E(tag + ': нет analytics');
    else {
      if (P.analytics.durationSec !== undefined && (!Number.isInteger(P.analytics.durationSec) || P.analytics.durationSec < 0)) E(tag + ': durationSec');
      if (P.analytics.finishedAt !== undefined && !ISO.test(P.analytics.finishedAt)) E(tag + ': finishedAt не ISO');
      const ld = P.analytics.custom && P.analytics.custom.lessonData;
      if (!ld) W(tag + ': нет ответа v2 (analytics.custom.lessonData)');
      else {
        if (ld.schemaVersion !== 2) E(tag + ': lessonData.schemaVersion ≠ 2');
        const sids = new Set(screens.map((s) => s.screenId));
        (ld.answers || []).forEach((a) => { if (!sids.has(a.screenId)) E(tag + ': answers.screenId не из lesson.analytics.json: ' + a.screenId); });
        N(tag + ': lessonData — экранов ' + ld.screensSeen + '/' + ld.screensTotal + ', с проверкой ' + (ld.answers || []).length + ', с первой попытки ' + (ld.firstTryStats && ld.firstTryStats.firstTryCorrect));
      }
    }
    if (P.meta && ((P.meta.lessonId && String(P.meta.lessonId).length > 191) || (P.meta.lang && String(P.meta.lang).length > 16))) E(tag + ': meta длиннее предела');
    if (Buffer.byteLength(JSON.stringify(P)) > 1024 * 1024) E(tag + ': ответ больше 1 МиБ');
  });
}
const evf = many('--events');
if (evf.length) {
  const ev = readFileSync(evf[0], 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((e) => e.type === 'onEvent');
  const by = {};
  ev.forEach((e) => { by[e.data.type] = (by[e.data.type] || 0) + 1; });
  const types = ['screen_view', 'attempt', 'hint', 'screen_done', 'audio_error'];
  ev.forEach((e) => { if (!types.includes(e.data.type)) E('событие чужого типа: ' + e.data.type); if (Buffer.byteLength(JSON.stringify(e.data)) > 16384) E('событие больше 16 КиБ'); });
  const viewed = new Set(ev.filter((e) => e.data.type === 'screen_view').map((e) => e.data.screenId));
  const miss = screens.filter((s) => !viewed.has(s.screenId)).map((s) => s.screenId);
  if (miss.length) W('screen_view не пришёл для: ' + miss.join(', '));
  N('события прогона: ' + Object.entries(by).map(([k, n]) => k + ' ' + n).join(', '));
}

rmSync(tmp, { recursive: true, force: true });
console.log('Архив: ' + zipPath + ' (' + (zipSize / 1024).toFixed(0) + ' КиБ, файлов ' + all.length + ')');
notes.forEach((m) => console.log('  · ' + m));
warns.forEach((m) => console.log('  ! ' + m));
errors.forEach((m) => console.log('  ✗ ' + m));
console.log(errors.length ? 'ОШИБОК: ' + errors.length : 'Ошибок нет' + (warns.length ? ', замечаний: ' + warns.length : ''));
process.exit(errors.length ? 1 : 0);
