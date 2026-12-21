// Проверка файла вопросов теста по частям без сборки (29.11.2026): node tools/webtest/qcheck.mjs <html|css|bootstrap> <NN> [--uz]
//   NN — сквозной номер части (HTML 01…16, CSS 01…32, Bootstrap 01…20); читает tools/webtest/<курс>/pNN.jsx.
// Что проверяет: пять вопросов; id вида <курс>-<урок>q<часть>t<k>, target, ptype; correct 0…3; в uz, ru и en по одному набору
// полей (ctx, q, opts из 4, ok, hint, alt); число вариантов одинаково во всех языках; верные ответы стоят на разных местах
// (ни одна буква не больше двух раз из пяти); ok не начинается со слов заголовка плашки («Barakalla», «Молодец», «Well done»);
// нет «xato / noto'g'ri» про ответ ученика; апостроф узбекского только ASCII. Печатает выжимку строк и, с --uz, готовит файл /tmp/qcheck-<курс>-NN.uz.jsx из строк L3(uz, ru, en) —
// его читает навык: node .claude/skills/uzbekcha/scripts/tekshir.mjs /tmp/qcheck-<курс>-NN.uz.jsx
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const [,, course, nnArg, flag] = process.argv;
if (!course || !nnArg) { console.error('node tools/webtest/qcheck.mjs <html|css> <NN> [--uz]'); process.exit(1); }
const NN = String(nnArg).padStart(2, '0');
const src = readFileSync(join(root, 'tools/webtest', course, `${course === 'telegram' ? 't' : 'p'}${NN}.jsx`), 'utf8');   // telegram (16.12.2026): tNN.jsx, у каждого урока две части

// Объектный литерал, начинающийся на позиции i (после «{»): ищем парную «}» с учётом строк.
function braceEnd(s, i) {
  let d = 0;
  for (let j = i; j < s.length; j += 1) {
    const c = s[j];
    if (c === '"' || c === "'" || c === '`') { const q = c; j += 1; while (j < s.length && s[j] !== q) { if (s[j] === '\\') j += 1; j += 1; } continue; }
    if (c === '{') d += 1;
    if (c === '}') { d -= 1; if (d === 0) return j; }
  }
  return -1;
}
const problems = [];
const qs = [];
const starts = [...src.matchAll(/^\s*\{ id: '([^']+)'/gm)];
starts.forEach((m, i) => {
  const from = m.index;
  const to = i + 1 < starts.length ? starts[i + 1].index : src.length;
  const block = src.slice(from, to);
  const q = { id: m[1], target: (/target: '([^']+)'/.exec(block) || [])[1], ptype: (/ptype: '([^']+)'/.exec(block) || [])[1], correct: +(/correct: (\d)/.exec(block) || [])[1] };
  for (const L of ['uz', 'ru', 'en']) {
    const at = block.indexOf(`${L}: {`);
    if (at < 0) { problems.push(`${q.id}: нет ${L}`); continue; }
    const open = block.indexOf('{', at);
    const end = braceEnd(block, open);
    try { q[L] = vm.runInNewContext('(' + block.slice(open, end + 1) + ')'); } catch (e) { problems.push(`${q.id}: ${L} не разбирается (${e.message.slice(0, 50)})`); }
  }
  // общие варианты-код (mono, 16.12.2026): opts на уровне вопроса, до uz
  const head = block.slice(0, Math.max(0, block.indexOf('uz: {')));
  const om = /\bopts: (\[[^\n]*\]),/.exec(head);
  if (om) { try { const o = vm.runInNewContext(om[1]); ['uz', 'ru', 'en'].forEach((L) => { if (q[L] && !q[L].opts) q[L].opts = o; }); } catch (e) { problems.push(`${q.id}: общие opts не разбираются`); } }
  qs.push(q);
});
const lesson = String(Math.ceil(+NN / 2)).padStart(2, '0');
const part = +NN % 2 ? 1 : 2;
if (qs.length !== 5) problems.push(`вопросов ${qs.length}, нужно 5`);
const letters = {};
qs.forEach((q, i) => {
  const want = `${course}-${lesson}q${part}t${i + 1}`;
  if (q.id !== want) problems.push(`${q.id}: ожидался id ${want}`);
  if (q.target !== `${course}-${lesson}q${part}`) problems.push(`${q.id}: target ${q.target}, ожидался ${course}-${lesson}q${part}`);
  const PT = { html: 'HTML', css: 'CSS', bootstrap: 'Bootstrap', telegram: 'Telegram' }[course] || course.toUpperCase();
  if (q.ptype !== PT) problems.push(`${q.id}: ptype ${q.ptype}`);
  if (!(q.correct >= 0 && q.correct <= 3)) problems.push(`${q.id}: correct вне 0…3`);
  letters[q.correct] = (letters[q.correct] || 0) + 1;
  const keys = ['ctx', 'q', 'opts', 'ok', 'hint', 'alt'];
  for (const L of ['uz', 'ru', 'en']) {
    if (!q[L]) continue;
    for (const k of keys) if (q[L][k] == null || q[L][k] === '') problems.push(`${q.id}.${L}: нет ${k}`);
    if (!Array.isArray(q[L].opts) || q[L].opts.length !== 4) problems.push(`${q.id}.${L}: вариантов не 4`);
  }
  if (q.uz) {
    if (/^(Barakalla|Zo'r! Barakalla)/i.test(q.uz.ok || '')) problems.push(`${q.id}.uz.ok начинается словом плашки «Barakalla»`);
    if (/xato|noto'g'ri|noto‘g‘ri/i.test([q.uz.ok, q.uz.hint].join(' '))) problems.push(`${q.id}.uz: «xato / noto'g'ri» про ответ`);
    if (/[‘’ʻʼ]/.test(JSON.stringify(q.uz))) problems.push(`${q.id}.uz: не ASCII апостроф`);
  }
  if (q.ru && /^(Молодец|Отлично!? Молодец)/i.test(q.ru.ok || '')) problems.push(`${q.id}.ru.ok начинается словом плашки «Молодец»`);
  if (q.en && /^Well done/i.test(q.en.ok || '')) problems.push(`${q.id}.en.ok начинается словом плашки «Well done»`);
  if (q.uz && q.ru && q.en && !(q.uz.opts.length === q.ru.opts.length && q.ru.opts.length === q.en.opts.length)) problems.push(`${q.id}: разное число вариантов в языках`);
});
for (const [l, n] of Object.entries(letters)) if (n > 2) problems.push(`верный ответ ${'ABCD'[l]} стоит ${n} раза из 5 — разнеси по местам`);
console.log(`часть ${NN} (${course}, урок ${lesson}, часть ${part}): вопросов ${qs.length}; верные ответы: ${qs.map((q) => 'ABCD'[q.correct]).join(', ')}`);
qs.forEach((q) => console.log(`  ${q.id} [${(/tag: '([^']+)'/.exec(src.slice(src.indexOf(`'${q.id}'`), src.indexOf(`'${q.id}'`) + 200)) || [])[1] || '?'}] ${q.uz ? q.uz.q : ''}`));
if (process.argv.includes('--txt')) {   // читаемая выгрузка вопросов для проверяющих: node tools/webtest/qcheck.mjs css NN --txt <файл>
  const outFile = process.argv[process.argv.indexOf('--txt') + 1];
  const L = 'ABCD';
  const lines = [];
  qs.forEach((q) => {
    lines.push(`== ${q.id}  (верный ответ: ${L[q.correct]}) ==`);
    for (const lang of ['uz', 'ru']) {
      const t = q[lang]; if (!t) continue;
      lines.push(`[${lang}] контекст: ${t.ctx}`, `[${lang}] вопрос: ${t.q}`, ...t.opts.map((o, i) => `[${lang}]   ${L[i]}) ${o}${i === q.correct ? '   ← верный' : ''}`), `[${lang}] если верно: ${t.ok}`, `[${lang}] если неверно (подсказка): ${t.hint}`, `[${lang}] подпись картинки: ${t.alt}`);
    }
    lines.push('');
  });
  writeFileSync(outFile, lines.join('\n'));
}
if (process.argv.includes('--uz')) {
  const L3 = (a, b, c) => `L3(${JSON.stringify(a)}, ${JSON.stringify(b)}, ${JSON.stringify(c)}),`;
  const lines = [];
  qs.forEach((q) => {
    if (!(q.uz && q.ru && q.en)) return;
    for (const k of ['ctx', 'q', 'ok', 'hint']) lines.push(L3(q.uz[k], q.ru[k], q.en[k]));
    q.uz.opts.forEach((o, i) => lines.push(L3(o, q.ru.opts[i], q.en.opts[i])));
  });
  const out = `/tmp/qcheck-${course}-${NN}.uz.jsx`;
  writeFileSync(out, lines.join('\n') + '\n');
  console.log('Файл для tekshir.mjs: ' + out);
}
if (problems.length) { console.error('ПРОБЛЕМЫ:\n  ' + problems.join('\n  ')); process.exit(2); }
console.log('форма файла в порядке');
