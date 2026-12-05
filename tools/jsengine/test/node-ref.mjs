// Эталон: тот же код в настоящем node (vm, как обычный скрипт браузера). console.log пишет в духе Chrome,
// Math.random — то же зерно, что у движка, таймеры — на виртуальном времени (как модель движка).
import vm from 'node:vm';
function rng(seed) {
  let a = (seed >>> 0) || 1;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// Форматирование консоли Chrome (независимо от движка): верх — текст как есть, массив «(n) [..]», объект «{k: v}»,
// внутри — '…' для текста, Array(n) и {…} для вложенных.
const isArr = (v) => Array.isArray(v) || (v && typeof v === 'object' && typeof v.length === 'number' && Object.prototype.toString.call(v) === '[object Array]');
function inner(v) {
  if (typeof v === 'string') return v.indexOf("'") < 0 ? "'" + v + "'" : v.indexOf('"') < 0 ? '"' + v + '"' : v.indexOf('`') < 0 ? '`' + v + '`' : "'" + v.replace(/'/g, "\\'") + "'";
  if (isArr(v)) return 'Array(' + v.length + ')';
  if (typeof v === 'function') return 'ƒ';
  if (v && typeof v === 'object') return '{…}';
  return String(v);
}
function top(v) {
  if (isArr(v)) return (v.length > 1 ? '(' + v.length + ') ' : '') + '[' + Array.from(v, inner).join(', ') + ']';
  if (typeof v === 'function') return /^\s*(\(|[\w$]+\s*=>)/.test(v.toString()) ? '(' + (v.toString().match(/^\s*\(?([^)=]*)\)?\s*=>/) || ['', ''])[1].split(',').map((x) => x.trim()).filter(Boolean).join(', ') + ') => {…}' : 'ƒ ' + v.name + '()';
  if (v && typeof v === 'object') return '{' + Object.keys(v).map((k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : "'" + k + "'") + ': ' + inner(v[k])).join(', ') + '}';
  return String(v);
}
const lineOf = (stack) => { const m = /script\.js:(\d+)/.exec(stack || ''); return m ? Number(m[1]) : 0; };
export function nodeRun(lines, opts) {
  const o = opts || {};
  const out = [];
  let cur = 0;
  const timers = [];
  let tid = 0, seq = 0, now = 0;
  const rand = o.random ? (() => { let j = 0; return () => o.random[(j++) % o.random.length]; })() : rng(o.seed == null ? 7 : o.seed);
  const M = Object.create(Math);
  M.random = rand;
  const add = (cb, ms, rep, args) => { if (typeof cb !== 'function') { tid += 1; return tid; } tid += 1; seq += 1; timers.push({ id: tid, at: now + Math.max(rep ? 1 : 0, Number(ms) || 0), ms: Math.max(rep ? 1 : 0, Number(ms) || 0), cb, rep, args, seq, runs: 0 }); return tid; };
  const sandbox = {
    console: { log: (...a) => { out.push({ type: 'log', text: a.map(top).join(' ') }); } },
    Math: M,
    setTimeout: (cb, ms, ...args) => add(cb, ms, false, args),
    setInterval: (cb, ms, ...args) => add(cb, ms, true, args),
    clearTimeout: (id) => { const i = timers.findIndex((t) => t.id === id); if (i >= 0) timers.splice(i, 1); },
    clearInterval: (id) => { const i = timers.findIndex((t) => t.id === id); if (i >= 0) timers.splice(i, 1); },
    alert: (x) => { out.push({ type: 'alert', text: String(x) }); }
  };
  vm.createContext(sandbox);
  const err = (e) => out.push({ type: 'err', text: 'Uncaught ' + e.name + ': ' + e.message, line: lineOf(e.stack) });
  let script;
  try { script = new vm.Script(lines.join('\n'), { filename: 'script.js' }); } catch (e) { err(e); return out; }
  // Ошибка основного кода: уже поставленные таймеры всё равно срабатывают (как в Chrome).
  try { script.runInContext(sandbox, { timeout: 2000 }); } catch (e) { err(e); }
  let fired = 0;
  while (timers.length) {
    timers.sort((a, b) => a.at - b.at || a.seq - b.seq);
    const t = timers.shift();
    fired += 1; if (fired > 200) break;
    now = t.at; t.runs += 1;
    if (t.rep && t.runs < 30) { t.at += t.ms; seq += 1; t.seq = seq + 100000; timers.push(t); }
    try { t.cb(...t.args); } catch (e) { err(e); }
  }
  void cur;
  return out;
}
