// Выгрузка и проверка данных части практики CSS без сборки (28.11.2026).
//   node tools/cssp/dump-parts.mjs <NN> <K> [out.txt]
// Выполняет tools/cssp/pNN.jsx и tools/cssp/parts/NN-pK.part.jsx в песочнице (функция E1 с JSX отрезается), печатает
// все узбекские строки (ключ, uz, ru) и проверяет форму части: 4 задания и 4 вкладки, у каждого задания тексты
// (eyebrow, say, ask, ok, hints из трёх, причина «не подошло», доп. задача с drillNo), хук и вывод (e1 у части 1, fin у части 2).
// Ничего не пишет в проект (если не дан out.txt).
import vm from 'node:vm';
import fs from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const [,, nnArg, kArg, out] = process.argv;
if (!nnArg || !kArg) { console.error('node tools/cssp/dump-parts.mjs <NN> <K> [out.txt]'); process.exit(1); }
const NN = String(nnArg).padStart(2, '0');
const K = Number(kArg);
const data = fs.readFileSync(join(root, `tools/cssp/p${NN}.jsx`), 'utf8');
let part = fs.readFileSync(join(root, `tools/cssp/parts/${NN}-p${K}.part.jsx`), 'utf8');
const cut = part.indexOf('function E1');
if (cut > 0) part = part.slice(0, cut);
const ctx = { L3: (uz, ru, en) => ({ uz, ru, en }), cpTask: (n, o) => Object.assign({ n }, o), fillL: () => '', UI: {}, Object, console };
const { C, PR } = vm.runInNewContext(data + '\n' + part + '\n;({ C, PR });', ctx);
const isL3 = (x) => x && typeof x === 'object' && typeof x.uz === 'string';
const rows = [];
const problems = [];
const add = (key, v) => { if (isL3(v)) rows.push(key + '\t' + v.uz + '\t' + v.ru); };
const pk = (x) => (x && x.uz) || '';
const order = ['s1', 't1', 't2', 't3', 't4', 'e1', 'fin'];
for (const k of order) {
  const c = C[k]; if (!c) continue;
  rows.push(''); rows.push('== ' + k + ' ==');
  for (const f of Object.keys(c)) {
    const v = c[f];
    if (isL3(v)) add(k + '.' + f, v);
    else if (Array.isArray(v)) v.forEach((x, i) => { if (isL3(x)) add(k + '.' + f + '[' + (i + 1) + ']', x); else if (x && isL3(x.text)) add(k + '.' + f + '[' + (i + 1) + ']' + (x.k ? '(' + x.k + ')' : ''), x.text); });
    else if (v && typeof v === 'object') Object.keys(v).forEach((r) => add(k + '.' + f + '.' + r, v[r]));
  }
}
rows.push(''); rows.push('== страницы заданий (текст на странице, не звучит) ==');
rows.push('hook.page\t' + PR.hook.page(pk));
if (PR.tasks.length !== 4) problems.push('заданий ' + PR.tasks.length + ', нужно 4');
if (PR.tabs.length !== 4) problems.push('вкладок ' + PR.tabs.length + ', нужно 4');
PR.tasks.forEach((t, i) => {
  const cfg = t(pk, { set() {}, get() {} });
  const id = 't' + (i + 1);
  if (cfg.n !== i + 1) problems.push(id + ': cpTask(' + cfg.n + ') стоит не на своём месте');
  const c = C[id];
  if (!c) { problems.push(id + ': нет C.' + id); return; }
  for (const f of ['eyebrow', 'say', 'ask', 'ok']) if (!isL3(c[f])) problems.push(id + ': нет ' + f);
  if (!Array.isArray(c.hints) || c.hints.length !== 3 || !c.hints.every(isL3)) problems.push(id + ': hints — три L3');
  if (cfg.drill) for (const f of ['drill', 'drillNo']) if (!isL3(c[f])) problems.push(id + ': нет ' + f);
  if (typeof cfg.answer !== 'string') problems.push(id + ': нет answer');
  if (!cfg.list && !(isL3(c.no) || c.needH1 || c.needP)) problems.push(id + ': нет причины «не подошло» (no)');
  rows.push(id + '.page\t' + cfg.page(pk));
  (cfg.list || []).forEach((x, j) => rows.push(id + '.list[' + (j + 1) + ']\t' + x.t.uz + '\t' + x.t.ru));
});
for (const f of ['eyebrow', 'say', 'broke', 'done', 'ask', 'askDone']) if (!isL3(C.s1 && C.s1[f]) && f !== 'say' && f !== 'ask') problems.push('s1: нет ' + f);
if (!C.s1 || !isL3(C.s1.say)) problems.push('s1: нет say');
const fin = K === 1 ? C.e1 : C.fin;
if (!fin || !Array.isArray(fin.say) || !fin.roles) problems.push((K === 1 ? 'e1' : 'fin') + ': нет say или roles');
rows.push('tabs\t' + PR.tabs.map((t) => t.name.uz).join(' | '));
if (out) fs.writeFileSync(out, rows.join('\n') + '\n'); else console.log(rows.join('\n'));
if (problems.length) { console.error('ПРОБЛЕМЫ:\n  ' + problems.join('\n  ')); process.exit(2); }
console.error('форма части ' + K + ' практики ' + NN + ' в порядке' + (out ? '; выгрузка → ' + out : ''));
