// ФРАЗЫ СО СКРЫТЫМ СЛОВОМ УЧЕНИКА — В ТОМ ВИДЕ, В КАКОМ ОНИ ЗВУЧАТ (10.12.2026, контракт платформы ZIP v2).
//
// На платформе звучит только фраза, которая целиком записана в исходнике урока тройкой { uz, ru, en }. Разбор ошибки
// со словом ученика выглядит в исходнике шаблоном: «Браузер не знает такого свойства: ⁣{p}⁤. Проверь имя…». Слово
// между U+2063 и U+2064 видно только на экране, голос получает фразу без него (voiceItems / sayHideCut в каноне):
// «Браузер не знает такого свойства. Проверь имя…». Такой строки в исходнике не было — она не звучала.
//
// Скрипт находит в уроке такие шаблоны (L3('…', '…', '…') и { uz, ru, en } из строк-литералов), вырезает скрытое слово
// тем же правилом, что канон, и дописывает в конец урока блок SAY_VOICE с готовыми фразами. Фраза, в которой и после
// выреза осталась подстановка ({n} — подсказанное слово, {want} — ответ), остаётся только текстом: по правилу 4
// контракта она не прозвучит, в блок не попадает.
//
//   node tools/say-voice.mjs <файлы урока…>   — дописать / обновить блок
//   import { addSayVoice } from './say-voice.mjs'   — то же для строки (sobrat.mjs, sync-canon.mjs)

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// То же правило, что sayHideCut в каноне (tools/build-canon.mjs, swapSayHide).
const SAY_HIDE_RE = /[ \t]*[:—–]?[ \t]*[«"“]?⁣[^⁤]*⁤[»"”]?/g;
export const sayHideCut = (s) => (s.indexOf('⁣') < 0 ? s : s.replace(SAY_HIDE_RE, '').replace(/[ \t]+([.,!?;:])/g, '$1').replace(/([.!?])[.,;:]+/g, '$1'));

const START = '// @SAY_VOICE';
const END = '// @SAY_VOICE_END';

// Строковый литерал с позиции i: '…', "…" или `…` без ${…}. Возвращает { value, end } или null.
function readLit(src, i) {
  const q = src[i];
  if (q !== '\'' && q !== '"' && q !== '`') return null;
  let j = i + 1;
  while (j < src.length) {
    const c = src[j];
    if (c === '\\') { j += 2; continue; }
    if (q === '`' && c === '$' && src[j + 1] === '{') return null;
    if (c === q) break;
    if (c === '\n' && q !== '`') return null;
    j += 1;
  }
  if (j >= src.length) return null;
  const raw = src.slice(i, j + 1);
  let value;
  try { value = q === '`' ? JSON.parse('"' + raw.slice(1, -1).replace(/"/g, '\\"').replace(/\n/g, '\\n') + '"') : (q === '"' ? JSON.parse(raw) : JSON.parse('"' + raw.slice(1, -1).replace(/\\'/g, '\'').replace(/"/g, '\\"') + '"')); }
  catch (e) { return null; }
  return { value, end: j + 1 };
}
const skipWs = (src, i) => { while (i < src.length && /\s/.test(src[i])) i += 1; return i; };

// Тройки из шаблонов урока: L3(a, b, c) и { uz: a, ru: b, en: c } (ключи в любом порядке).
function triples(src) {
  const out = [];
  const re = /\bL3\(|\{\s*(?:uz|ru|en)\s*:/g;
  let m;
  while ((m = re.exec(src))) {
    if (m[0].startsWith('L3')) {
      let i = m.index + 3; const vals = [];
      for (let k = 0; k < 3; k += 1) {
        i = skipWs(src, i);
        const lit = readLit(src, i); if (!lit) break;
        vals.push(lit.value); i = skipWs(src, lit.end);
        if (k < 2) { if (src[i] !== ',') break; i += 1; }
      }
      if (vals.length === 3) out.push({ uz: vals[0], ru: vals[1], en: vals[2] });
    } else {
      let i = m.index + 1; const o = {};
      for (let k = 0; k < 3; k += 1) {
        i = skipWs(src, i);
        const km = /^(uz|ru|en)\s*:/.exec(src.slice(i, i + 6)); if (!km) break;
        i = skipWs(src, i + km[0].length);
        const lit = readLit(src, i); if (!lit) break;
        o[km[1]] = lit.value; i = skipWs(src, lit.end);
        if (src[i] === ',') i += 1;
      }
      if (o.uz != null && o.ru != null && o.en != null) out.push(o);
    }
  }
  return out;
}

const PH = /\{[A-Za-z]\w*\}|\$\{/;
const pieces = (v) => v.split('⁠').map((x) => sayHideCut(x).trim()).filter(Boolean);

export function sayVoiceList(src) {
  const body = src.indexOf(START) >= 0 ? src.slice(0, src.indexOf(START)) : src;
  const seen = new Set(); const list = []; let dyn = 0;
  for (const t of triples(body)) {
    if (![t.uz, t.ru, t.en].some((v) => v.indexOf('⁣') >= 0)) continue;
    // Части фразы (U+2060) — отдельные реплики; часть с подстановкой не звучит, остальные — записываются.
    const P = { uz: pieces(t.uz).filter((x) => !PH.test(x)), ru: pieces(t.ru).filter((x) => !PH.test(x)), en: pieces(t.en).filter((x) => !PH.test(x)) };
    if ([t.uz, t.ru, t.en].some((v) => pieces(v).some((x) => PH.test(x)))) dyn += 1;
    const n = Math.max(P.uz.length, P.ru.length, P.en.length);
    for (let j = 0; j < n; j += 1) {
      const at = (a) => a[Math.min(j, a.length - 1)];
      if (!P.uz.length || !P.ru.length || !P.en.length) break;
      const c = { uz: at(P.uz), ru: at(P.ru), en: at(P.en) };
      const key = c.uz + '\u0001' + c.ru + '\u0001' + c.en;
      if (seen.has(key)) continue;
      seen.add(key); list.push(c);
    }
  }
  return { list, dyn };
}

// Фраза со скрытым словом, где и после выреза осталась подстановка ({near}, {want}, {tag}): делим её по предложениям
// невидимым U+2060 — канон проиграет предложения по очереди, постоянные прозвучат, с подстановкой — останется текстом.
const SENT = /([.!?…][»"”)]?)\s+(?=\S)/g;
function splitDynValue(v) {
  if (v.indexOf('⁣') < 0 || v.indexOf('⁠') >= 0 || !PH.test(sayHideCut(v))) return v;
  const marks = [];
  const masked = v.replace(/⁣[^⁤]*⁤/g, (m) => { marks.push(m); return '\u0002' + (marks.length - 1) + '\u0003'; });
  const parts = masked.replace(SENT, '$1\u0004').split('\u0004');
  if (parts.length < 2) return v;
  return parts.join(' ⁠').replace(/\u0002(\d+)\u0003/g, (m, i) => marks[+i]);
}
const litOut = (v) => JSON.stringify(v).replace(/[⁠-⁤]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));

export function splitDynTemplates(src) {
  let out = ''; let last = 0; let n = 0;
  const re = /\bL3\(/g; let m;
  while ((m = re.exec(src))) {
    let i = m.index + 3; const lits = [];
    for (let k = 0; k < 3; k += 1) {
      i = skipWs(src, i);
      const lit = readLit(src, i); if (!lit) break;
      lits.push({ start: i, end: lit.end, value: lit.value }); i = skipWs(src, lit.end);
      if (k < 2) { if (src[i] !== ',') break; i += 1; }
    }
    if (lits.length !== 3 || !lits.some((l) => l.value.indexOf('⁣') >= 0)) continue;
    for (const l of lits) {
      const nv = splitDynValue(l.value);
      if (nv === l.value) continue;
      out += src.slice(last, l.start) + litOut(nv); last = l.end; n += 1;
    }
  }
  return { src: out + src.slice(last), n };
}

export function addSayVoice(src) {
  const s = src.indexOf(START);
  const base = s >= 0 ? src.slice(0, s).replace(/\n+$/, '\n') + (src.indexOf(END, s) >= 0 ? src.slice(src.indexOf(END, s) + END.length).replace(/^\n/, '') : '') : src;
  const base2 = splitDynTemplates(base).src;
  const { list } = sayVoiceList(base2);
  if (!list.length) return base2;
  const q = (v) => JSON.stringify(v);
  const block = START + ' (tools/say-voice.mjs) — разборы со скрытым словом ученика в том виде, в каком они звучат (контракт ZIP v2).\n'
    + '// eslint-disable-next-line no-unused-vars\n'
    + 'const SAY_VOICE = [\n' + list.map((c) => '  { uz: ' + q(c.uz) + ', ru: ' + q(c.ru) + ', en: ' + q(c.en) + ' }').join(',\n') + '\n];\n' + END + '\n';
  return base2.replace(/\n*$/, '\n\n') + block;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  let n = 0; let ph = 0; let dyn = 0;
  for (const f of process.argv.slice(2)) {
    const src = readFileSync(f, 'utf8');
    const out = addSayVoice(src);
    const r = sayVoiceList(out.indexOf(START) >= 0 ? out.slice(0, out.indexOf(START)) : out);
    ph += r.list.length; dyn += r.dyn;
    if (out !== src) { writeFileSync(f, out); n += 1; }
  }
  console.log(`say-voice: файлов изменено ${n}, фраз со скрытым словом ${ph}, только текстом (подстановка осталась) ${dyn}`);
}
