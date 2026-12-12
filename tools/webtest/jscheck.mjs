// Проверка тестов курса JavaScript (10.12.2026, заказчик: «хочу чтобы не было проблем как было раньше»):
//   node tools/webtest/jscheck.mjs <NN|NN,NN|all> [--txt <файл>] [--no-run]
// Читает tools/webtest/javascript/tNN.jsx (без сборки) и проверяет:
//   форма — пять вопросов; id javascript-<тема>t<k>, target javascript-<тема>, ptype JavaScript; correct 0…3; в uz, ru, en —
//   ctx, q, opts из 4 (или общие opts), ok, hint, alt; варианты в вопросе не повторяются (у вариантов-кода mono регистр различается: fontSize ≠ fontsize); верные ответы на разных местах
//   (ни одна буква не больше двух раз из пяти); ok не начинается словами плашки («Barakalla», «Молодец», «Well done»);
//   нет «xato / noto'g'ri» про ответ; нет аффикса при слове кода («value si» → «value qiymati»); апостроф узбекского только ASCII; консоль на картинке не подсказывает ответ;
//   запуск — код вопроса выполняется в настоящем Chrome (страница html, нажатия acts, ожидание wait, чтение read) по полю chk:
//     { mode: 'out' }           — вывод консоли (строки через sep, по умолчанию «, ») равен верному варианту и не равен другим;
//     { mode: 'fill', want }    — ___ в коде заменяется каждым вариантом: want даёт только верный;
//     { mode: 'map', map: [4] } — что выводит код при каждом варианте ответа: вывод равен map[correct] и не равен другим;
//     { mode: 'fillmap', map }  — ___ заменяется вариантом i, вывод должен быть map[i]; верный — тот, чей вывод равен want;
//     { mode: 'set', n, map? }  — случайность: код n раз подряд, набор разных значений вывода (по порядку) — верный вариант.
//   Ошибка в консоли пишется «!Имя: сообщение» (как в Chrome, без «Uncaught»).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { jsTopics } from './js-topics.mjs';
import { launchChrome, openPage } from '../qa/lesson-team/lib/chrome.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const want = args[0] && !args[0].startsWith('--') ? args[0] : 'all';
const noRun = args.includes('--no-run');
const txtOut = args.includes('--txt') ? args[args.indexOf('--txt') + 1] : null;
const topics = (await jsTopics()).filter((t) => want === 'all' || want.split(',').map(Number).includes(t.seq));
const LANGS = ['uz', 'ru', 'en'];
const JS_WORDS = ['JavaScript', 'let', 'const', 'return', 'forEach', 'map', 'filter', 'find', 'setTimeout', 'setInterval', 'clearInterval', 'querySelector', 'querySelectorAll', 'textContent', 'value', 'class', 'id', 'li', 'true', 'false', 'null', 'undefined', 'push', 'pop', 'remove', 'append', 'floor', 'Floor', 'Math', 'else', 'if', 'for', 'checked', 'change', 'input', 'click', 'submit', 'preventDefault', 'name', 'length', 'typeof', 'console', 'string', 'number', 'boolean', 'NaN', 'Ali', 'Vali', 'Madina', 'Sardor', 'Kodi'];

let chrome = null; let page = null;
async function run(spec) {
  if (!chrome) { chrome = await launchChrome(); page = await openPage(chrome.port); await page.send('Runtime.enable'); }
  return page.evaluate(`(async () => {
  const spec = ${JSON.stringify(spec)};
  const f = document.createElement('iframe'); document.body.appendChild(f);
  const d = f.contentDocument; d.open(); d.write('<!doctype html><html><head><title>index.html</title></head><body>' + (spec.html || '') + '</body></html>'); d.close();
  const w = f.contentWindow; const out = [];
  const q = (v) => "'" + v + "'";
  const fmt = (v, deep) => {
    if (typeof v === 'string') return deep ? q(v) : v;
    if (v === null) return 'null';
    if (v === undefined) return 'undefined';
    if (typeof v === 'number' || typeof v === 'boolean') return String(v);
    if (typeof v === 'function') return 'ƒ ' + (v.name || '') + '()';
    if (v instanceof w.Element) return deep ? v.tagName.toLowerCase() + (v.id ? '#' + v.id : '') + (v.className ? '.' + String(v.className).split(' ').join('.') : '') : v.outerHTML;
    if (v instanceof w.NodeList) return 'NodeList(' + v.length + ') [' + Array.from(v).map((x) => fmt(x, 1)).join(', ') + ']';
    if (Array.isArray(v) && !v.length) return '[]';
    if (Array.isArray(v)) return deep ? 'Array(' + v.length + ')' : '(' + v.length + ') [' + v.map((x) => fmt(x, 1)).join(', ') + ']';
    if (typeof v === 'object') return deep ? '{…}' : '{' + Object.keys(v).map((k) => k + ': ' + fmt(v[k], 1)).join(', ') + '}';
    return String(v);
  };
  w.console.log = (...a) => out.push(a.map((v) => fmt(v, 0)).join(' '));
  w.addEventListener('error', (e) => { const er = e.error; out.push('!' + (er && er.name ? er.name + ': ' + er.message : String(e.message).replace(/^Uncaught /, '')).replace(/Failed to execute [^:]*: /, '')); });
  const s = d.createElement('script'); s.textContent = spec.code; try { d.body.appendChild(s); } catch (e) { out.push('!' + e.name + ': ' + String(e.message).replace(/^Failed to execute [^:]*: /, '')); }
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  await sleep(spec.wait || 20);
  for (const a of spec.acts || []) {
    const el = d.querySelector(a.sel);
    if (!el) { out.push('?нет ' + a.sel); continue; }
    if (a.do === 'click') el.click();
    else if (a.do === 'type') { el.value = a.value; el.dispatchEvent(new w.Event('input', { bubbles: true })); }
    else if (a.do === 'change') { if (a.value != null) el.value = a.value; if (a.checked != null) el.checked = a.checked; el.dispatchEvent(new w.Event('input', { bubbles: true })); el.dispatchEvent(new w.Event('change', { bubbles: true })); }
    else if (a.do === 'submit') el.requestSubmit ? el.requestSubmit() : el.submit();
    await sleep(a.wait || 20);
  }
  if (spec.read) { try { out.push(String(w.eval(spec.read))); } catch (e) { out.push('!' + e.name + ': ' + e.message); } }
  f.remove();
  return out;
})()`, 20000 + (spec.wait || 0));
}

function braceEnd(s, i) {
  let d = 0;
  for (let j = i; j < s.length; j += 1) {
    const c = s[j];
    if (c === '"' || c === "'" || c === '`') { const qq = c; j += 1; while (j < s.length && s[j] !== qq) { if (s[j] === '\\') j += 1; j += 1; } continue; }
    if (c === '{') d += 1;
    if (c === '}') { d -= 1; if (d === 0) return j; }
  }
  return -1;
}

let bad = 0; let runs = 0; let noChk = 0;
const conRealPath = join(here, 'javascript', 'con-real.json');
const conReal = existsSync(conRealPath) ? JSON.parse(readFileSync(conRealPath, 'utf8')) : {};
const txt = [];
for (const t of topics) {
  const file = join(here, 'javascript', 't' + String(t.seq).padStart(2, '0') + '.jsx');
  if (!existsSync(file)) { console.log(`тема ${t.seq} (${t.base}): файла нет`); continue; }
  const src = readFileSync(file, 'utf8');
  const problems = [];
  let QS;
  try { QS = vm.runInNewContext(src + '\n;QS', {}); } catch (e) { console.log(`тема ${t.seq}: файл не разбирается — ${e.message}`); bad += 1; continue; }
  if (!/const SLUG = '([^']+)'/.test(src) || /const SLUG = '([^']+)'/.exec(src)[1] !== t.slug) problems.push(`SLUG должен быть ${t.slug}`);
  if (QS.length !== 5) problems.push(`вопросов ${QS.length}, нужно 5`);
  const letters = {};
  for (let i = 0; i < QS.length; i += 1) {
    const q = QS[i];
    const id = `javascript-${t.base}t${i + 1}`;
    if (q.id !== id) problems.push(`${q.id}: ожидался id ${id}`);
    if (q.target !== `javascript-${t.base}`) problems.push(`${q.id}: target ${q.target}`);
    if (q.ptype !== 'JavaScript') problems.push(`${q.id}: ptype ${q.ptype}`);
    if (!(q.correct >= 0 && q.correct <= 3)) problems.push(`${q.id}: correct вне 0…3`);
    letters[q.correct] = (letters[q.correct] || 0) + 1;
    for (const L of LANGS) {
      const T = q[L];
      if (!T) { problems.push(`${q.id}: нет ${L}`); continue; }
      const opts = T.opts || q.opts;
      for (const k of ['ctx', 'q', 'ok', 'hint', 'alt']) if (!T[k]) problems.push(`${q.id}.${L}: нет ${k}`);
      if (!Array.isArray(opts) || opts.length !== 4) problems.push(`${q.id}.${L}: вариантов не 4`);
      else if (new Set(opts.map((o) => (q.mono ? String(o).trim() : String(o).trim().toLowerCase()))).size !== 4) problems.push(`${q.id}.${L}: варианты повторяются`);
    }
    if (q.uz) {
      if (/^(Barakalla|Zo'r! Barakalla)/i.test(q.uz.ok || '')) problems.push(`${q.id}.uz.ok начинается словом плашки «Barakalla»`);
      if (/xato|noto'g'ri/i.test([q.uz.ok, q.uz.hint].join(' '))) problems.push(`${q.id}.uz: «xato / noto'g'ri» в ok или hint`);
      // Аффикс при слове кода (словарь курса: «title tegini», а не «title ni») — слово из кода вопроса или из списка JS.
      const ids = new Set([...String(q.code || '') .matchAll(/[A-Za-z_$][\w$]*/g), ...String((q.chk && (q.chk.code || q.chk.fill)) || '').matchAll(/[A-Za-z_$][\w$]*/g)].map((m) => m[0]).concat(JS_WORDS));
      [q.uz.ctx, q.uz.q, q.uz.ok, q.uz.hint, q.uz.alt].forEach((t) => {
        for (const m of String(t || '').matchAll(/(?:^|[\s«(])([A-Za-z_$](?:[\w$.\[\]()]*[\w$)\]])?) (ni|ning|ga|da|dan|si|i|dagi|gacha)(?=[\s,.!?:;»)]|$)/g)) {
          const w = m[1].replace(/\(\)$/, ''); const base = w.split(/[.\[]/)[0];
          if (ids.has(w) || ids.has(base) || /[.\[(]/.test(w)) problems.push(`${q.id}.uz: аффикс при слове кода «${m[1]} ${m[2]}» — нужно «${m[1]} tegini / qutisini / xususiyatini…»`);
        }
      });
      if (/[‘’ʻʼ]/.test(JSON.stringify(q.uz))) problems.push(`${q.id}.uz: не ASCII апостроф`);
    }
    if (q.ru && /^(Молодец)/i.test(q.ru.ok || '')) problems.push(`${q.id}.ru.ok начинается словом плашки «Молодец»`);
    if (q.en && /^Well done/i.test(q.en.ok || '')) problems.push(`${q.id}.en.ok начинается словом плашки «Well done»`);
    const uzOpts = (q.uz && (q.uz.opts || q.opts)) || [];
    if (q.con && q.chk && q.chk.mode === 'out' && q.con.join(q.chk.sep || ', ') === String(uzOpts[q.correct])) problems.push(`${q.id}: консоль на картинке показывает ответ`);
    if (q.mark && q.code != null) { const nl = String(q.code).split('\n').length; q.mark.forEach((m) => { if (m < 1 || m > nl) problems.push(`${q.id}: mark ${m} за пределами кода (${nl} строк)`); }); }
    if (q.code != null && String(q.code).split('\n').length > (q.html ? 10 : 12)) problems.push(`${q.id}: на картинке ${String(q.code).split('\n').length} строк кода — длинно`);
    // настоящий вывод для консоли на картинке (заказчик, 11.12.2026: консоль с «?» не меняется — после верного ответа тест
    // показывает в ней то, что выводит код): один запуск показанного кода, без чтения страницы (read) — в tools/webtest/javascript/con-real.json
    if (!noRun && q.con && q.con.some((x) => String(x).includes('___'))) {
      const cc = q.chk || {};
      const code1 = cc.mode === 'set' || cc.code == null ? q.code : cc.code;
      if (code1 != null && !String(code1).includes('___')) {
        try { runs += 1; conReal[q.id] = (await run({ code: code1, html: cc.html != null ? cc.html : (q.html || ''), wait: cc.wait, acts: cc.acts })).filter((x) => !/^\?нет /.test(x)); }
        catch (e) { problems.push(`${q.id}: вывод для консоли не снят — ${e.message.slice(0, 80)}`); }
      }
    }
    // запуск
    if (!q.chk) { noChk += 1; continue; }
    if (noRun) continue;
    const c = q.chk; const sep = c.sep == null ? ', ' : c.sep;
    const base = { html: c.html != null ? c.html : (q.html || ''), wait: c.wait, acts: c.acts, read: c.read };
    const code0 = c.code != null ? c.code : q.code;
    const shared = q.opts || uzOpts;
    const go = async (code) => { runs += 1; return (await run(Object.assign({ code }, base))).join(sep); };
    try {
      if (c.mode === 'out') {
        const o = await go(code0);
        const wantS = c.as ? c.as[q.correct] : String(uzOpts[q.correct]);
        if (o !== wantS) problems.push(`${q.id}: запуск дал «${o}», верный вариант «${wantS}»`);
        (c.as || uzOpts).forEach((x, k) => { if (k !== q.correct && String(x) === o) problems.push(`${q.id}: вариант ${'ABCD'[k]} тоже совпадает с выводом`); });
      } else if (c.mode === 'set') {
        // Случайность: код повторяется n раз (300 по умолчанию), берутся разные значения вывода по порядку (числа — по величине).
        const raw = await run(Object.assign({ code: 'for (let __k = 0; __k < ' + (c.n || 300) + '; __k += 1) {\n' + code0 + '\n}' }, base));
        runs += 1;
        const uniq = [...new Set(raw)].sort((a, b) => (isNaN(a) || isNaN(b) ? String(a).localeCompare(String(b)) : a - b));
        const o = uniq.join(sep);
        const wantS = c.map ? c.map[q.correct] : String(uzOpts[q.correct]);
        if (o !== wantS) problems.push(`${q.id}: запуски дали «${o}», для верного ответа ждали «${wantS}»`);
        (c.map || uzOpts).forEach((x, k) => { if (k !== q.correct && String(x) === o) problems.push(`${q.id}: вариант ${'ABCD'[k]} тоже совпадает`); });
      } else if (c.mode === 'map') {
        const o = await go(code0);
        if (o !== c.map[q.correct]) problems.push(`${q.id}: запуск дал «${o}», для верного ответа ждали «${c.map[q.correct]}»`);
        c.map.forEach((x, k) => { if (k !== q.correct && x === o) problems.push(`${q.id}: вариант ${'ABCD'[k]} тоже совпадает с выводом`); });
      } else if (c.mode === 'fill' || c.mode === 'fillmap') {
        const outs = [];
        for (const op of shared) {
          const filled = (c.fill || code0).split('___').join(String(op));
          outs.push(await go(filled));
        }
        const target = c.mode === 'fill' ? c.want : c.want;
        outs.forEach((o, k) => {
          if (c.mode === 'fillmap' && c.map && c.map[k] != null && o !== c.map[k]) problems.push(`${q.id}: вариант ${'ABCD'[k]} дал «${o}», ждали «${c.map[k]}»`);
          if (k === q.correct && o !== target) problems.push(`${q.id}: верный вариант ${'ABCD'[k]} дал «${o}», ждали «${target}»`);
          if (k !== q.correct && o === target) problems.push(`${q.id}: вариант ${'ABCD'[k]} тоже даёт «${target}» — два верных ответа`);
        });
      } else problems.push(`${q.id}: неизвестный chk.mode`);
    } catch (e) { problems.push(`${q.id}: запуск не удался — ${e.message.slice(0, 120)}`); }
  }
  for (const [l, n] of Object.entries(letters)) if (n > 2) problems.push(`верный ответ ${'ABCD'[l]} стоит ${n} раза из 5`);
  console.log(`${problems.length ? '✗' : '✓'} тема ${t.seq} (${t.base}) «${t.title}»: верные ${QS.map((q) => 'ABCD'[q.correct]).join('')}, с запуском ${QS.filter((q) => q.chk).length}/5`);
  problems.forEach((p) => console.log('    ' + p));
  if (problems.length) bad += 1;
  if (txtOut) {
    txt.push(`######## Тема ${t.seq} — ${t.title} (${t.base})`);
    QS.forEach((q) => {
      txt.push(`== ${q.id} (верный: ${'ABCD'[q.correct]}) ==`);
      if (q.code) txt.push('КОД:\n' + q.code);
      if (q.html) txt.push('СТРАНИЦА: ' + q.html);
      if (q.con) txt.push('КОНСОЛЬ: ' + q.con.join(' | '));
      for (const L of ['uz', 'ru']) {
        const T = q[L]; const opts = T.opts || q.opts;
        txt.push(`[${L}] ${T.ctx}`, `[${L}] ${T.q}`, ...opts.map((o, k) => `[${L}]   ${'ABCD'[k]}) ${o}${k === q.correct ? '   ← верный' : ''}`), `[${L}] верно: ${T.ok}`, `[${L}] подсказка: ${T.hint}`);
      }
      txt.push('');
    });
  }
}
if (txtOut) writeFileSync(txtOut, txt.join('\n'));
if (!noRun) writeFileSync(conRealPath, JSON.stringify(Object.fromEntries(Object.keys(conReal).sort().map((k) => [k, conReal[k]])), null, 1) + '\n');
if (chrome) chrome.close();
console.log(`${bad ? 'с замечаниями: ' + bad + ' тем' : 'все темы чисто'}; запусков кода ${runs}; вопросов без запуска ${noChk}`);
process.exit(bad ? 1 : 0);
