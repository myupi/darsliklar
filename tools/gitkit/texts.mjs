// Тексты урока курса «Git и GitHub» — прямо из решения редактора узбекского (docs/resheniya-git/urok-NN/02-redaktor.md,
// раздел «3. Тексты»), дословно. Строка вида
//   **S4.why:** empty «uz» / «ru» / “en” · cyr «uz» / «ru» / “en”
// даёт T.s4.why.empty = { uz, ru, en }; без меток — массив; [0] — элемент массива; «**R2:**» внутри строки — соседний ключ
// (S3.ask.R2). Одна строка в кавычках — одинаковая на всех языках (код, команды). «(нет)» / «(да)» после тройки — поле mark.
// Строки без кавычек (пояснения редактора) пропускаются. «(ru/en — тот же смысл)» — только узбекский: перевод даёт урок.
//   node tools/gitkit/texts.mjs 02        — показать, что разобралось
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');

// Делит строку по « · », не трогая точки внутри кавычек.
function splitTop(s) {
  const out = []; let cur = ''; let q = 0;
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (ch === '«' || ch === '“') q += 1;
    else if ((ch === '»' || ch === '”') && q > 0) q -= 1;
    if (q === 0 && s.slice(i, i + 3) === ' · ') { out.push(cur); cur = ''; i += 2; continue; }
    cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out;
}
// Кавычки в куске: «…» и “…” (вложенные «» внутри “” — допустимы).
function quotes(s) {
  const out = []; let i = 0;
  while (i < s.length) {
    const ch = s[i];
    const close = ch === '«' ? '»' : ch === '“' ? '”' : null;
    if (!close) { i += 1; continue; }
    let d = 0; let j = i;
    for (; j < s.length; j += 1) {
      if (s[j] === ch) d += 1;
      else if (s[j] === close) { d -= 1; if (d === 0) break; }
    }
    out.push({ text: s.slice(i + 1, j), at: i, end: j });
    i = j + 1;
  }
  return out;
}
function piece(seg) {
  const qs = quotes(seg);
  if (!qs.length) return null;
  const label = seg.slice(0, qs[0].at).replace(/\*\*/g, '').replace(/:\s*$/, '').trim();
  const tail = seg.slice(qs[qs.length - 1].end + 1).trim();
  const mark = (tail.match(/^\((да|нет)\)/) || [])[1];
  const L = qs.length >= 3 ? { uz: qs[0].text, ru: qs[1].text, en: qs[2].text }
    : qs.length === 1 ? { uz: qs[0].text, ru: qs[0].text, en: qs[0].text, one: true }
      : { uz: qs[0].text, ru: qs[1].text, en: qs[1].text };
  if (mark) L.mark = mark === 'да';
  return { label, L };
}
const keyOf = (k) => k.replace(/^([HSE])(\d+)/, (m, a, b) => a.toLowerCase() + b).replace(/^META$/, 'meta').replace(/^UI$/, 'ui');
function setPath(obj, path, val) {
  let o = obj;
  for (let i = 0; i < path.length - 1; i += 1) {
    const k = path[i];
    if (o[k] === undefined) o[k] = /^\d+$/.test(path[i + 1]) ? [] : {};
    o = o[k];
  }
  const k = path[path.length - 1];
  const isL = (x) => x && typeof x === 'object' && x.uz !== undefined;
  // «UI.next» до «UI» (и наоборот) — сливаются, а не затирают друг друга
  if (o[k] && typeof o[k] === 'object' && !isL(o[k]) && !Array.isArray(o[k]) && val && typeof val === 'object' && !isL(val) && !Array.isArray(val)) Object.assign(o[k], val);
  else if (o[k] && typeof o[k] === 'object' && !isL(o[k]) && !Array.isArray(o[k]) && isL(val)) Object.assign(o[k], { _: val });
  else o[k] = val;
}

export function parseTexts(md) {
  const at = md.search(/^## 3\./m);
  const end = md.slice(at + 4).search(/^## \d/m);
  const body = end >= 0 ? md.slice(at, at + 4 + end) : md.slice(at);
  const T = {};
  for (const line of body.split('\n')) {
    const m = line.match(/^\*\*([A-Za-z0-9_.[\]]+):\*\*\s*(.*)$/);
    if (!m) continue;
    const base = m[1].replace(/\[(\d+)\]/g, '.$1').split('.').map((k, i) => (i === 0 ? keyOf(k) : k));
    const segs = splitTop(m[2]);
    const items = []; let sib = null;
    for (const seg of segs) {
      const pr = piece(seg);
      if (!pr) continue;
      // «**R2:** «…»» — соседний ключ того же родителя
      const sibM = seg.trim().match(/^\*\*([A-Za-z0-9_]+):\*\*/);
      if (sibM) { sib = sibM[1]; setPath(T, base.slice(0, -1).concat(sib), pr.L); continue; }
      items.push(pr);
    }
    if (!items.length) continue;
    const labeled = items.some((x) => x.label);
    if (items.length === 1 && !items[0].label) { setPath(T, base, items[0].L); continue; }
    if (labeled && items.every((x) => x.label)) {
      const o = {};
      items.forEach((x) => { o[x.label] = x.L; });
      setPath(T, base, o);
      continue;
    }
    setPath(T, base, items.map((x) => x.L));
  }
  return T;
}

export function textsOf(nn) {
  return parseTexts(readFileSync(join(root, `docs/resheniya-git/urok-${String(nn).padStart(2, '0')}/02-redaktor.md`), 'utf8'));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const T = textsOf(process.argv[2] || '02');
  console.log(JSON.stringify(T, null, 1).slice(0, +(process.argv[3] || 6000)));
}
