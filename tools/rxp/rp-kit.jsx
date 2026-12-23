// =============================================================================
// КАРКАС ПРАКТИК КУРСА REACT (21.12.2026; облик «Редактор», устройство — как у практик JS, tools/jsp/jp-kit.jsx).
//   · Код ученика выполняет движок курса tools/rxengine (тот же, что в уроках): страница — настоящий React, плашка Vite,
//     белая страница, красное и жёлтое в консоли — как у живых Vite 8.4.3 + React 19.3.1. Проверка — по результату
//     запуска: текст страницы, число тегов, консоль, состояние после нажатий и ввода (acts), а не по тексту кода.
//     Скрытый запуск на других данных — R.with([[было, стало]]), с другими действиями — R.act([...]).
//   · Код и тексты сайта пишутся сразу на языке урока (pk); переводчик движка (rxLang) в практиках не включается.
//   · Порядок разбора: успех → своя причина задания (why) → русские буквы вне текста → плашка Vite / белая страница /
//     зависание (своя фраза, строка помечается) → фраза цели → красное и жёлтое в консоли → «пока не то».
//   · Редактор — прозрачная textarea над подсвеченными строками (подсветка JSX движка, rxToks); в заданиях 1–2 — рамка
//     прямо в строке; кнопки знаков вставляют в место курсора; «Ishga tushirish» — запуск и проверка.
//   · Ход задания — как в практиках JS: вторая неудача подряд добавляет ступень подсказки, на третьей — образец, после
//     него — дополнительная задача. Справа — окно Chrome урока (RxChrome) с консолью; над ним — карта четырёх заданий.
//   · Режим term (темы 2 и 29): ученик пишет команды, справа — терминал VS Code; после npm run dev — ещё и сайт.
// Данные практики — в pNN.jsx: META, PR (карта, крючок, задания rpTask, своё), C (тексты).
// =============================================================================

const rpQuotes = (s) => String(s || '').replace(/[“”„]/g, '"');
const RP_CYR = /[Ѐ-ӿ]/;
// Код без строк, комментариев и текста JSX между тегами (русские буквы там — текст сайта, не ошибка).
const rpBare = (s) => rpQuotes(s).replace(/\/\/.*$/gm, '').replace(/"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?|`[^`]*`?/g, '""')
  .replace(/(^|[^=])>[^<>{}]*(?=<|\{|$)/gm, '$1>').replace(/\}[^<>{}]*(?=<|$)/gm, '}');
const rpDist = (a, b) => {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j += 1) d[0][j] = j;
  for (let i = 1; i <= m; i += 1) for (let j = 1; j <= n; j += 1) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
};
const rpHide = (w) => String(w);
let RP_LANG = 'uz';
const rpL = (x) => (x && typeof x === 'object' ? (x[RP_LANG] !== undefined ? x[RP_LANG] : x.ru) : x);

// ─────────────────────────────────────────────────────────────────────────────
// ПОДСВЕТКА — токены движка (rxToks — JSX, rxCssToks — CSS), символ в символ: пробелы сохраняются, иначе прозрачное
// поле съедет с подсветки. Каждый непустой кусок — в span (рамка в строке ищет в нём свою метку).
// ─────────────────────────────────────────────────────────────────────────────
function rpParts(line, mode) {
  if (mode === 'term' || mode === 'api') return [<span key="c" className="rp-cmd">{line}</span>];
  if (mode === 'text') return [<span key="c" className="rx-t-tx">{line}</span>];
  const toks = mode === 'css' ? rxCssToks(line) : rxToks(line);
  return toks.map(([k, v], i) => (!String(v).trim() ? v : <span key={i} className={k ? 'rx-t-' + k : 'rx-t-tx'}>{v}</span>));
}
const rpHl = (lines, mode) => lines.map((l) => rpParts(l, mode));
const CP_ZW = '​';

function cpInsert(el, ch) {
  if (!el) return;
  el.focus();
  const a = typeof el.selectionStart === 'number' ? el.selectionStart : el.value.length;
  const b = typeof el.selectionEnd === 'number' ? el.selectionEnd : el.value.length;
  if (el.setRangeText) el.setRangeText(ch, a, b, 'end');
  else {
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set;
    setter.call(el, el.value.slice(0, a) + ch + el.value.slice(b));
    el.setSelectionRange(a + ch.length, a + ch.length);
  }
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

// ─────────────────────────────────────────────────────────────────────────────
// РАМКА В СТРОКЕ (задания 1–2): отличие начального кода от ответа — одно место в одной строке.
// ─────────────────────────────────────────────────────────────────────────────
const RP_SLOT_L = /[\s("'`=,+\-*/<>!{[;:.]/, RP_SLOT_R = /[\s)"'`;,+\-*/<>}\].(=:]/;
function rpSlotOf(a, b) {
  a = String(a || ''); b = String(b || '');
  if (!a || a === b) return null;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i += 1;
  let j = 0;
  while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j += 1;
  while (i > 0 && !RP_SLOT_L.test(a[i - 1])) i -= 1;
  while (j > 0 && !RP_SLOT_R.test(a[a.length - j])) j -= 1;
  const v0 = a.slice(i, a.length - j), ans = b.slice(i, b.length - j);
  if (/\n/.test(v0) || /\n/.test(ans) || !ans.trim()) return null;
  return { pre: a.slice(0, i), post: a.slice(a.length - j), v0, ans };
}

// ─────────────────────────────────────────────────────────────────────────────
// ЗАПУСК В ДВИЖКЕ: сборка проекта, действия на странице, ожидание таймеров и ответов сервера (как в тестах курса).
// acts: 'B:текст' — нажать кнопку · 'T:i:текст' — напечатать в i-е поле · 'X:i' — стереть поле · 'S' — отправить форму ·
//       'K:текст' — нажать ссылку · 'L:/путь' — перейти по Link · 'U:/путь' — набрать адрес · 'W:мс' — подождать ·
//       'N:fast|slow|off' — интернет.
// ─────────────────────────────────────────────────────────────────────────────
const RP_BLOCK = /^(div|p|h[1-6]|li|ul|ol|section|header|footer|main|nav|form|article|aside|label|button|table|tr)$/;
function rpTextOf(tree) {
  const out = [];
  const walk = (nd) => {
    if (!nd) return;
    if (nd.t === 'frag' || nd.t === 'comp') { (nd.kids || []).forEach(walk); return; }
    if (nd.t === 'text') { out.push(nd.v); return; }
    if (nd.t === 'expr') { if ('val' in nd) out.push(rxShow(nd.val)); else (nd.kids || []).forEach(walk); return; }
    if (nd.t !== 'el' || nd.tag === 'title') return;
    const bl = RP_BLOCK.test(nd.tag);
    if (bl) out.push(' ');
    if (nd.tag === 'input') { const v = nd.attrs.find((a) => a.name === 'value'); if (v) out.push(' ' + rxAttrVal(v.value) + ' '); }
    (nd.kids || []).forEach(walk);
    if (bl) out.push(' ');
  };
  walk(tree);
  return out.join('').replace(/\s+/g, ' ').trim();
}
function rpHtmlOf(tree) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const walk = (nd) => {
    if (!nd) return '';
    if (nd.t === 'frag' || nd.t === 'comp') return (nd.kids || []).map(walk).join('');
    if (nd.t === 'text') return esc(nd.v);
    if (nd.t === 'expr') return 'val' in nd ? esc(rxShow(nd.val)) : (nd.kids || []).map(walk).join('');
    if (nd.t !== 'el') return '';
    if (nd.icon) {
      const av = (n) => { const x = nd.attrs.find((y) => y.name === n); return x ? esc(rxAttrVal(x.value)) : null; };
      return '<svg data-icon="' + (nd.name || '') + '"' + (av('size') != null ? ' size="' + av('size') + '"' : '') + (av('color') != null ? ' color="' + av('color') + '"' : '') + '></svg>';
    }
    const tg = nd.tag.toLowerCase();
    if (tg === 'title') return '';
    const at = [];
    nd.attrs.forEach((a) => {
      if (/^on/i.test(a.name) || a.name === 'key' || /^(\$|__)/.test(a.name) || (a.value && typeof a.value === 'object' && rxIsFn(a.value.val))) return;
      if (a.value && typeof a.value === 'object' && 'expr' in a.value && 'val' in a.value && (a.value.val == null || a.value.val === false)) return;
      if (a.name !== 'style') { at.push(' ' + rxDomName(a.name) + '="' + esc(rxAttrVal(a.value)).replace(/"/g, '&quot;') + '"'); return; }
      const st = a.value && typeof a.value === 'object' ? rxStyleText(a.value.val) : null;
      if (st) at.push(' style="' + esc(st) + '"');
    });
    if (RX_VOID[tg]) return '<' + tg + at.join('') + '>';
    return '<' + tg + at.join('') + '>' + (nd.kids || []).map(walk).join('') + '</' + tg + '>';
  };
  return walk(tree);
}
const rpEls = (tree, tag) => { const out = []; const w = (n) => { if (!n) return; if (n.t === 'el' && n.tag === tag) out.push(n); (n.kids || []).forEach(w); }; w(tree); return out; };
const rpHix = (nd, name) => { const a = nd && nd.attrs.find((x) => x.name === name); return a && a.value && typeof a.value === 'object' && a.value.hix != null ? a.value.hix : null; };
function rpSim(files, q) {
  if (typeof API_NET !== 'undefined') API_NET.mode = q.net || 'fast';
  if (typeof apiReset === 'function') apiReset();
  const opts = { pkgs: q.pkgs || [] };
  if (q.loc) opts.loc = q.loc;
  if (q.prod) opts.prod = true;
  const entry = q.entry || 'App.jsx';
  const build = () => { const b = rxProject(files, entry, opts); if (b.fxReset) b.fxReset(); return b; };
  let b = build();
  const rows = (b.warns || []).slice();
  let t = 0, reloads = 0;
  const live = () => !!(b && b.ok !== false && !b.rt && !b.hang && b.tree);
  const settle = () => { for (let g = 0; g < 80 && b && b.fxNext; g += 1) { const r = b.fxNext(); rows.push(...(r.rows || [])); if (!r.b) break; b = r.b; } };
  const apply = (r) => { rows.push(...(r || [])); if (r && r.reload) { reloads += 1; b = build(); rows.length = 0; rows.push(...(b.warns || [])); return; } if (r && r.next) b = r.next; settle(); };
  const tick = (ms) => { const end = t + ms; for (let tt = t + 50; tt <= end; tt += 50) { settle(); if (!b || !b.fxBox || !b.fxBox.reg.timers.length) break; const r = rxTick(b, tt); rows.push(...(r.rows || [])); if (!r.b) break; b = r.b; if (!live()) break; } t = end; };
  settle();
  if (q.waitLoad) tick(q.waitLoad);
  const done = [];
  for (const a of q.acts || []) {
    if (!live()) break;
    let m;
    if ((m = /^B:(.*)$/.exec(a))) {
      const bt = rpEls(b.tree, 'button').find((x) => rpTextOf(x) === m[1]);
      if (!bt) { done.push({ a, miss: true }); continue; }
      const h = rpHix(bt, 'onClick');
      if (h == null) { const f = rpEls(b.tree, 'form')[0]; const hs = rpHix(f, 'onSubmit'); if (f && hs != null) apply(b.click(hs, 'onSubmit', b.session())); else if (f) { reloads += 1; b = build(); rows.length = 0; rows.push(...(b.warns || [])); } done.push({ a }); continue; }
      apply(b.click(h, 'click', b.session()));
    } else if ((m = /^T:(\d+):(.*)$/.exec(a))) {
      for (const ch of m[2]) {
        const inp = rpEls(b.tree, 'input')[+m[1]] || rpEls(b.tree, 'textarea')[+m[1]];
        const h = rpHix(inp, 'onChange') != null ? rpHix(inp, 'onChange') : rpHix(inp, 'onInput');
        if (h == null) break;
        const va = inp.attrs.find((x) => x.name === 'value');
        const v0 = va ? rxAttrVal(va.value) : '';
        apply(b.click(h, 'onChange', b.session(), String(v0 == null ? '' : v0) + ch));
        if (!live()) break;
      }
    } else if ((m = /^X:(\d+)$/.exec(a))) {
      const inp = rpEls(b.tree, 'input')[+m[1]];
      const h = rpHix(inp, 'onChange');
      if (h != null) apply(b.click(h, 'onChange', b.session(), ''));
    } else if ((m = /^K:(.*)$/.exec(a))) {
      const ln = rpEls(b.tree, 'a').find((x) => rpTextOf(x) === m[1]);
      if (!ln) { done.push({ a, miss: true }); continue; }
      const href = (/href="([^"]*)"/.exec(rpHtmlOf(ln)) || [])[1] || '/';
      if (ln.link || /data-discover/.test(rpHtmlOf(ln))) { b = b.goto(href, true); settle(); } else { reloads += 1; b = b.goto(href, false); if (b.fxReset) b.fxReset(); rows.length = 0; rows.push(...(b.warns || [])); settle(); }
    } else if (a === 'S') {
      const f = rpEls(b.tree, 'form')[0]; const h = rpHix(f, 'onSubmit');
      if (h == null) { reloads += 1; b = build(); rows.length = 0; rows.push(...(b.warns || [])); } else apply(b.click(h, 'onSubmit', b.session()));
    } else if ((m = /^W:(\d+)$/.exec(a))) tick(+m[1]);
    else if ((m = /^N:(fast|slow|off)$/.exec(a))) { if (typeof API_NET !== 'undefined') API_NET.mode = m[1]; }
    else if ((m = /^L:(.*)$/.exec(a))) { b = b.goto(m[1], true); settle(); }
    else if ((m = /^U:(.*)$/.exec(a))) { b = b.goto(m[1], false); if (b.fxReset) b.fxReset(); rows.length = 0; rows.push(...(b.warns || [])); settle(); }
    done.push({ a });
  }
  if (q.waitEnd) tick(q.waitEnd);
  const kind = b && b.overlay ? 'ov' : b && b.hang ? 'hang' : !b || b.rt || !b.tree ? 'white' : 'ok';
  if (b && b.rt && !rows.some((w) => w.lvl === 'error')) rows.push({ lvl: 'error', text: b.rt.text });
  const logs = rows.filter((w) => w.lvl === 'log').map((w) => String(w.text));
  return {
    b, kind, reloads, rows, logs, miss: done.filter((x) => x.miss).map((x) => x.a),
    errs: rows.filter((w) => w.lvl === 'error').map((w) => String(w.text)),
    warns: rows.filter((w) => w.lvl !== 'log').map((w) => String(w.text)),
    text: kind === 'ok' ? rpTextOf(b.tree) : '',
    html: kind === 'ok' ? rpHtmlOf(b.tree) : '',
    css: kind === 'ok' ? (b.css || '') : '',
    title: (b && b.title) || '',
    loc: (b && b.loc) || '/'
  };
}

// Файлы проекта задания: свои (только для чтения) + правимый файл (pre + код ученика + post); subs — по всем файлам.
const rpLines = (v) => (Array.isArray(v) ? v.slice() : String(v).replace(/^\n+|\s+$/g, '').split('\n'));
function rpFilesOf(spec, code, subs) {
  const files = {};
  const base = spec.files || {};
  Object.keys(base).forEach((k) => { files[k] = rpLines(base[k]); });
  const f = spec.file || PR.file || 'App.jsx';
  files[f] = (spec.pre || []).concat(rpQuotes(code).split('\n'), spec.post || []);
  (subs || []).forEach((s) => Object.keys(files).forEach((k) => { files[k] = files[k].map((l) => l.split(s[0]).join(s[1])); }));
  return files;
}
const rpNorm = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().toLowerCase();
let rpRunN = 0;
function rpRun(spec, code, subs, over) {
  const mode = spec.mode || PR.mode || 'jsx';
  if (spec.run) return spec.run(rpQuotes(code), spec);
  if (mode === 'term') return rpTermRun(spec, code);
  if (mode === 'api') return rpApiRun(spec, code);
  const files = rpFilesOf(spec, code, subs);
  const q = Object.assign({ pkgs: spec.pkgs || PR.pkgs, loc: spec.loc, prod: spec.prod, net: spec.net, entry: spec.entry || PR.entry, acts: spec.acts, waitLoad: spec.waitLoad, waitEnd: spec.waitEnd }, over || {});
  let S;
  try { S = rpSim(files, q); } catch (e) { S = { b: null, kind: 'white', reloads: 0, rows: [{ lvl: 'error', text: 'Uncaught ' + (e && e.message ? e.message : 'Error') }], logs: [], errs: ['Uncaught Error'], warns: ['Uncaught Error'], text: '', html: '', css: '', title: '', loc: '/', miss: [] }; }
  const f = spec.file || PR.file || 'App.jsx';
  const fn = f.split('/').pop().replace(/\./g, '\\.');
  const re = new RegExp(fn + ':(\\d+)');
  let ln = null;
  const where = [S.b && S.b.ovFile, S.b && S.b.overlay].concat(S.rows.filter((w) => w.lvl === 'error').map((w) => String(w.text) + ' ' + (w.sub || '')));
  for (let i = 0; i < where.length && ln == null; i += 1) { const m = re.exec(String(where[i] || '')); if (m) ln = +m[1]; }
  const nCode = String(code || '').split('\n').length;
  const at = ln != null ? ln - 1 - (spec.pre || []).length : null;
  const R = Object.assign(S, {
    code, files, spec, mode,
    src: rpBare(code),
    mark: (S.kind !== 'ok' || S.errs.length) && at != null && at >= 0 && at < nCode ? at : null,
    ok: S.kind === 'ok',
    clean: S.kind === 'ok' && !S.warns.length,
    p: (s) => S.kind === 'ok' && rpNorm(S.text).indexOf(rpNorm(s)) >= 0,
    pe: (s) => S.kind === 'ok' && rpNorm(S.text) === rpNorm(s),
    n: (tag) => (S.kind === 'ok' ? rpEls(S.b.tree, tag).length : 0),
    h: (s) => S.kind === 'ok' && S.html.indexOf(s) >= 0,
    icons: () => { let k = 0; const w = (nd) => { if (!nd) return; if (nd.icon) k += 1; (nd.kids || []).forEach(w); }; if (S.kind === 'ok') w(S.b.tree); return k; },
    comps: (name) => (S.kind === 'ok' ? (S.b.insts || []).filter((x) => x.name === name).length : 0),
    texts: (tag) => (S.kind === 'ok' ? rpEls(S.b.tree, tag).map(rpTextOf) : []),
    count: (s) => (S.kind === 'ok' ? rpNorm(S.text).split(rpNorm(s)).length - 1 : 0),
    c: (s) => S.logs.some((l) => rpNorm(l).indexOf(rpNorm(s)) >= 0),
    st: (i) => (S.b && S.b.state ? S.b.state['A:' + i] : undefined),
    net: () => (S.b && S.b.fxBox && S.b.fxBox.reg.net) || [],
    states: () => (S.b && S.b.state) || {},
    w: (s) => S.warns.some((l) => l.indexOf(s) >= 0) || (S.kind === 'ov' && String(S.b.overlay).indexOf(s) >= 0),
    with: (s) => rpRun(spec, code, (subs || []).concat(s), over),
    act: (acts) => rpRun(spec, code, subs, Object.assign({}, over || {}, { acts })),
    on: (o) => rpRun(spec, code, subs, Object.assign({}, over || {}, o))
  });
  return R;
}
// Вид результата для окна Chrome: сборка после всех действий, в консоли — всё, что было за прогон.
function rpShown(R) {
  if (!R || !R.b) return null;
  const v = Object.create(R.b);
  v.warns = R.rows;
  return v;
}

// Своя фраза по тому, что показал движок (плашка Vite, белая страница, зависание).
function rpErrMsg(R) {
  if (R.kind === 'hang') return FB.hang;
  if (R.kind === 'ov') {
    const t = String(R.b.overlay || '');
    let m;
    if (/Adjacent JSX elements/.test(t)) return FB.adjacent;
    if ((m = /Failed to resolve import "([^"]+)"/.exec(t))) return fillL(/^\./.test(m[1]) ? FB.noFile : FB.noPkg, { w: rpHide(m[1]) });
    if (/is not exported under the conditions/.test(t)) return fillL(FB.noPkg, { w: rpHide((/"\.\/([^"]+)"/.exec(t) || [])[1] || '') });
    if (/Unterminated string/.test(t)) return FB.quote;
    if (/closing tag|Expected corresponding JSX|Expected `>`|Unexpected token.*<\//.test(t)) return FB.closeTag;
    return FB.overlay;
  }
  const t = R.errs.join('\n');
  let m;
  if (/AxiosError: Request failed with status code 404/.test(t)) return FB.api404;
  if (/AxiosError: Network Error/.test(t)) return FB.netErr;
  if (/Too many re-renders/.test(t)) return FB.tooMany;
  if (/Assignment to constant variable/.test(t)) return FB.constAssign;
  if (/The `style` prop expects a mapping/.test(t)) return FB.styleStr;
  if ((m = /ReferenceError: (\S+) is not defined/.exec(t))) return fillL(FB.notDefined, { w: rpHide(m[1]) });
  if (/Objects are not valid as a React child/.test(t)) return FB.objChild;
  if (/\.map is not a function/.test(t)) return FB.mapFn;
  if ((m = /TypeError: (\S+) is not a function/.exec(t))) return fillL(FB.notFn, { w: rpHide(m[1]) });
  if (/Cannot read properties of (undefined|null)/.test(t)) return FB.undefProp;
  if (/does not provide an export named|Element type is invalid/.test(t)) return FB.noExport;
  return FB.runtime;
}
// Красное и жёлтое в консоли при живой странице.
function rpWarnMsg(R) {
  const t = R.warns.join('\n');
  if (/same key/.test(t)) return FB.dupKey;
  if (/unique "key" prop/.test(t)) return FB.key;
  if (/Invalid DOM property `class`/.test(t)) return FB.className;
  if (/incorrect casing|is unrecognized in this browser/.test(t)) return FB.lowerTag;
  if (/event handler|Unknown event handler|Invalid value for prop/.test(t)) return FB.eventName;
  if (/without an `onChange` handler/.test(t)) return FB.valueNoChange;
  if (/Unsupported style property/.test(t)) return FB.styleDash;
  return FB.warn;
}

// ─────────────────────────────────────────────────────────────────────────────
// ТЕРМИНАЛ (темы 2 и 29): маленький учебный bash с node, npm и git — ответы как в уроках 2 и 29 (Node v26.15.1,
// npm 11.21.3, Vite 8.4.3). Мир: где мы (cwd), есть ли проект, node_modules, dist, git.
// ─────────────────────────────────────────────────────────────────────────────
const RP_V = { node: 'v26.15.1', npm: '11.21.3', vite: '8.4.3' };
const RP_BUILD = ['', '> kodi-run@0.0.0 build', '> vite build', '', ['vite v8.4.3 building client environment for production...', 'b'], 'transforming...', ['✓ 195 modules transformed.', 'g'], 'rendering chunks...', 'computing gzip size...',
  ['dist/index.html                   0.45 kB │ gzip:  0.29 kB', 'd'], ['dist/assets/index-nqMpL4T3.css    1.78 kB │ gzip:  0.81 kB', 'd'], ['dist/assets/index-EBCLYP3d.js   308.47 kB │ gzip: 97.31 kB', 'd'], '', ['✓ built in 305ms', 'g']];
// Пакеты, которые знает учебный npm: имя → сколько пакетов ставится (как в уроках курса).
const RP_PKG = { 'react-icons': 1, 'styled-components': 9, 'react-router': 3, 'react-router-dom': 4, i18next: 2, 'react-i18next': 1, axios: 26, vite: 0, react: 0 };
function rpTermRun(spec, code) {
  const w = Object.assign({ cwd: ['Desktop'], proj: false, nm: false, pkgs: [], dist: false, dev: false, git: false, staged: false, commits: 0, pushed: 0, remote: false, changed: true }, spec.world || {});
  const rows = [];
  const o = (t, c) => rows.push({ t, c: c || '' });
  const ps = () => '~/' + w.cwd.join('/');
  const inProj = () => w.proj && w.cwd[w.cwd.length - 1] === 'kodi-run';
  let err = null;
  const lines = rpQuotes(code).split('\n');
  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i];
    const cmd = raw.trim();
    if (!cmd) continue;
    rows.push({ t: cmd, c: 'cmd', p: ps() });
    const a = cmd.split(/\s+/);
    const fail = (k, word) => { if (!err) err = { k, word, line: i }; };
    if (a[0] === 'node') {
      if (a[1] === '-v' || a[1] === '--version') o(RP_V.node);
      else { o("Error: Cannot find module '" + (a[1] || '') + "'", 'r'); fail('unknown', cmd); }
    } else if (a[0] === 'npm') {
      const v = a[1];
      if (v === '-v' || v === '--version') o(RP_V.npm);
      else if (v === 'create' && /^vite/.test(a[2] || '')) {
        ['◇  Project name: kodi-run', '◇  Select a framework: React', '◇  Select a variant: JavaScript', '└  Done. Now run:', '', '   cd kodi-run', '   npm install', '   npm run dev'].forEach((t) => o(t, /^\s+(cd|npm)/.test(t) ? 'd' : ''));
        w.proj = true;
      } else if (v === 'install' || v === 'i') {
        const names = a.slice(2).filter((x) => x[0] !== '-');
        if (!inProj()) { ['npm error code ENOENT', 'npm error enoent Could not read package.json'].forEach((t) => o(t, 'r')); fail('noPkg'); continue; }
        const bad = names.filter((x) => !(x.replace(/@[^/]*$/, '') in RP_PKG));
        if (bad.length) { ['npm error code E404', "npm error 404 Not Found - GET https://registry.npmjs.org/" + bad[0] + ' - Not found', "npm error 404  '" + bad[0] + "@*' is not in this registry."].forEach((t) => o(t, 'r')); fail('e404', bad[0]); continue; }
        names.forEach((x) => { const n = x.replace(/@[^/]*$/, ''); if (w.pkgs.indexOf(n) < 0) w.pkgs.push(n); });
        w.nm = true;
        const n = names.length ? names.reduce((t, x) => t + RP_PKG[x.replace(/@[^/]*$/, '')], 0) : 64;
        o(''); o('added ' + n + ' package' + (n === 1 ? '' : 's') + ', and audited ' + (65 + n) + ' packages in ' + (names.length ? 2 : 8) + 's'); o(''); o('found 0 vulnerabilities', 'g');
      } else if (v === 'run') {
        if (!inProj()) { ['npm error code ENOENT', 'npm error enoent Could not read package.json'].forEach((t) => o(t, 'r')); fail('noPkg'); continue; }
        if (a[2] === 'dev') {
          o(''); o('> kodi-run@0.0.0 dev'); o('> vite'); o('');
          if (!w.nm) { o("'vite' is not recognized as an internal or external command,", 'r'); o('operable program or batch file.', 'r'); fail('noVite'); continue; }
          o('  VITE v' + RP_V.vite + '  ready in 312 ms', 'g'); o(''); o('  ➜  Local:   http://localhost:5173/', 'link'); o('  ➜  Network: use --host to expose', 'd');
          w.dev = true;
        } else if (a[2] === 'build') {
          if (!w.nm) { o(''); o('> kodi-run@0.0.0 build'); o('> vite build'); o(''); o("'vite' is not recognized as an internal or external command,", 'r'); fail('noVite'); continue; }
          RP_BUILD.forEach((x) => (Array.isArray(x) ? o(x[0], x[1]) : o(x)));
          w.dist = true;
        } else if (a[2] === 'preview') {
          if (!w.dist) { o('error: dist folder not found. Run npm run build first.', 'r'); fail('noDist'); continue; }
          o(''); o('> kodi-run@0.0.0 preview'); o('> vite preview'); o(''); o('  ➜  Local:   http://localhost:4173/', 'link');
          w.preview = true;
        } else { o('npm error Missing script: "' + (a[2] || '') + '"', 'r'); fail('script', a[2] || ''); }
      } else { o('Unknown command: "' + (v || '') + '"', 'r'); fail('unknown', 'npm ' + (v || '')); }
    } else if (a[0] === 'cd') {
      const d = a[1] || '~';
      if (d === '..') { if (w.cwd.length > 1) w.cwd = w.cwd.slice(0, -1); } else if (d === 'kodi-run' && w.cwd[w.cwd.length - 1] === 'Desktop' && w.proj) w.cwd = w.cwd.concat('kodi-run');
      else if (d === '~' || d === 'Desktop' && w.cwd.length === 1) { /* остаёмся */ } else { o('bash: cd: ' + d + ': No such file or directory', 'r'); fail('noDir', d); }
    } else if (a[0] === 'ls') {
      o(inProj() ? ['README.md', 'index.html', 'package.json', 'public', 'src', 'vite.config.js'].concat(w.nm ? ['node_modules'] : [], w.dist ? ['dist'] : []).sort().join('  ') : (w.proj ? 'kodi-run  ' : '') + 'maktab  musiqa');
    } else if (a[0] === 'git') {
      const v = a[1];
      if (!inProj()) { o('fatal: not a git repository (or any of the parent directories): .git', 'r'); fail('noGit'); continue; }
      if (v === 'init') { w.git = true; o('Initialized empty Git repository in C:/Users/kodi/Desktop/kodi-run/.git/'); }
      else if (!w.git) { o('fatal: not a git repository (or any of the parent directories): .git', 'r'); fail('noGit'); }
      else if (v === 'add') { w.staged = true; }
      else if (v === 'status') { o('On branch main'); o(w.staged ? 'Changes to be committed:' : 'Changes not staged for commit:'); }
      else if (v === 'commit') {
        const mm = /-m\s+["'](.+)["']/.exec(cmd);
        if (!w.staged) { o('nothing added to commit but untracked files present (use "git add" to track)'); fail('noAdd'); continue; }
        if (!mm) { o('hint: Waiting for your editor to close the file...', 'd'); fail('noMsg'); continue; }
        w.commits += 1; w.staged = false; w.changed = false;
        o('[main ' + ['07f9403', '0249351', '5ac81e2', '9b31d70'][Math.min(3, w.commits - 1)] + '] ' + mm[1]); o(' 1 file changed, 8 insertions(+)');
      } else if (v === 'push') {
        if (!w.remote) { o('fatal: No configured push destination.', 'r'); fail('noRemote'); continue; }
        if (w.commits <= w.pushed) { o('Everything up-to-date'); continue; }
        w.pushed = w.commits; ['Enumerating objects: 4, done.', 'Writing objects: 100% (3/3), 372 bytes | 372.00 KiB/s, done.', 'To https://github.com/kodi/kodi-run.git', '   07f9403..0249351  main -> main'].forEach((t) => o(t));
      } else if (v === 'remote') { w.remote = true; }
      else { o("git: '" + (v || '') + "' is not a git command. See 'git --help'.", 'r'); fail('unknown', 'git ' + (v || '')); }
    } else { o('bash: ' + a[0] + ': command not found', 'r'); fail('unknown', a[0]); }
  }
  return { term: true, code, spec, mode: 'term', rows, world: w, err, ok: !err, kind: 'term', src: code, logs: [], warns: [], errs: err ? ['x'] : [], text: '', mark: err ? err.line : null,
    with: () => rpTermRun(spec, code), on: (x) => rpTermRun(Object.assign({}, spec, x), code) };
}
// АДРЕСА API (тема 26): каждая строка редактора — адрес, который окно Chrome открывает по очереди (учебный JSONPlaceholder,
// rx-api.jsx). Адрес без https://jsonplaceholder.typicode.com — ошибка «apiHost». R.reqs — ответы { url, path, status,
// body, text, ms, name }; R.last — последний; R.json(i) — разобранное тело.
function rpApiRun(spec, code) {
  const lines = String(code || '').split('\n');
  const reqs = []; let err = null;
  lines.forEach((ln, i) => {
    const u = ln.trim();
    if (!u || err) return;
    if (!/^(https?:\/\/)?jsonplaceholder\.typicode\.com(\/|$)/i.test(u) || /\s/.test(u)) { err = { k: 'apiHost', line: i + 1, word: u }; return; }
    const r = apiGet(u);
    reqs.push(Object.assign({}, r, { url: 'https://' + r.url, line: i + 1 }));
  });
  const bad = reqs.find((r) => r.status !== 200);
  return { term: true, api: true, code, spec, mode: 'api', reqs, last: reqs[reqs.length - 1] || null, err, ok: !err, kind: 'term', src: code, rows: [],
    logs: [], warns: [], errs: err ? ['x'] : [], text: '', mark: err ? err.line : bad ? bad.line : null, json: (i) => (reqs[i] ? reqs[i].body : null),
    with: () => rpApiRun(spec, code), on: (x) => rpApiRun(Object.assign({}, spec, x), code) };
}
function RpApiWin({ R, empty }) {
  const pick = usePick();
  const reqs = R && R.reqs ? R.reqs : [];
  const [sel, setSel] = useState(null);
  const i = sel != null && sel < reqs.length ? sel : reqs.length - 1;
  const cur = i >= 0 ? reqs[i] : null;
  return (
    <ApiChrome url={cur ? cur.url : ''} title={cur ? cur.url.replace(/^https:\/\//, '') : 'Yangi varaq'} net={reqs.length ? reqs.map((r) => ({ name: r.name, status: r.status, ms: r.ms, text: r.text, type: 'fetch' })) : null}
      sel={null} onSel={(k) => setSel(k)} cls="rp-chrome rp-api">
      {cur ? <JsonView key={i + ':' + cur.path} text={cur.text} /> : <div className="rp-first">{pick(empty || UI.runFirst)}</div>}
    </ApiChrome>
  );
}
function rpTermMsg(R) {
  const e = R.err || {};
  if (e.k === 'apiHost') return FB.apiHost;
  if (e.k === 'noPkg') return FB.termNoPkg;
  if (e.k === 'noVite') return FB.termNoVite;
  if (e.k === 'noDir') return fillL(FB.termNoDir, { w: rpHide(e.word) });
  if (e.k === 'e404') return fillL(FB.termE404, { w: rpHide(e.word) });
  if (e.k === 'noDist') return FB.termNoDist;
  if (e.k === 'script') return fillL(FB.termScript, { w: rpHide(e.word) });
  if (e.k === 'noGit') return FB.termNoGit;
  if (e.k === 'noAdd') return FB.termNoAdd;
  if (e.k === 'noMsg') return FB.termNoMsg;
  if (e.k === 'noRemote') return FB.termNoRemote;
  return fillL(FB.termUnknown, { w: rpHide(e.word || '') });
}

// ─────────────────────────────────────────────────────────────────────────────
// РЕДАКТОР — свои строки с номерами; pre / post — неизменяемые строки (тусклые), посередине — прозрачная textarea
// над подсветкой. Рамка в строке — CpSlotEditor. Классы — как у практик JS и CSS (cp.css, jp.css).
// ─────────────────────────────────────────────────────────────────────────────
const CP_MAX = 3600;
function CpEditor({ before, value, onChange, after, single, big, inputRef, led, label, onEnter, mark, mode, file }) {
  const pick = usePick();
  const boxRef = useRef(null);
  const B = before || [], A = after || [];
  const lines = String(value || '').split('\n');
  const hl = rpHl(B.concat(lines, A), mode);
  const reveal = useCallback(() => {
    const box = boxRef.current;
    const ed = box && box.querySelector('.cp-edit');
    if (!box || !ed || box.scrollHeight <= box.clientHeight + 2) return;
    const top = ed.offsetTop, bot = top + ed.offsetHeight;
    if (top < box.scrollTop + 4 || bot > box.scrollTop + box.clientHeight - 4) box.scrollTop = Math.max(0, Math.min(top - 8, bot - box.clientHeight + 8));
  }, []);
  useLayoutEffect(() => { reveal(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const row = (n, key, cls) => (
    <div key={key} className={'cp-ln' + (cls ? ' ' + cls : '')} data-n={n}>{hl[n - 1] && hl[n - 1].length ? hl[n - 1] : CP_ZW}</div>
  );
  return (
    <div ref={boxRef} className={'kz-code cp-ed jp-ed rp-ed is-' + (mode || 'jsx') + (big ? ' is-big' : '') + (single ? ' is-single' : '')} data-file={file} translate="no"
      onClick={(e) => { if (inputRef && inputRef.current && !e.target.closest('textarea')) inputRef.current.focus(); }}>
      {B.map((t, i) => row(i + 1, 'b' + i, 'is-static'))}
      <div className={'cp-edit' + (led ? ' is-led' : '')}>
        <div className="cp-hl" aria-hidden="true">
          {!String(value || '').length ? (
            <div className="cp-ln" data-n={B.length + 1}><span className="cp-ghost">✎ {pick(UI.writeHere)}</span></div>
          ) : lines.map((ln, i) => (!ln.trim() && i > 0 && i < lines.length - 1 && !lines.slice(0, i).some((x, k) => k > 0 && !x.trim())
            ? <div key={'e' + i} className="cp-ln" data-n={B.length + i + 1}>{ln}<span className="cp-ghost">✎ {pick(UI.writeHere)}</span></div>
            : row(B.length + i + 1, 'e' + i, mark === i ? 'is-mark' : '')))}
        </div>
        <textarea ref={inputRef} className="cp-ta" value={value} rows={1} wrap="off"
          onChange={(e) => { let v = e.target.value; if (single) v = v.replace(/\r?\n/g, ' '); onChange(v.slice(0, CP_MAX)); }}
          onFocus={() => { setTimeout(reveal, 80); setTimeout(reveal, 420); }}
          onKeyDown={(e) => {
            if (single && e.key === 'Enter') { e.preventDefault(); if (onEnter) onEnter(); return; }
            // Tab — два пробела, как в VS Code (иначе фокус уходит из редактора).
            if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); cpInsert(e.currentTarget, '  '); }
          }}
          spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off"
          enterKeyHint={single ? 'done' : 'enter'} aria-label={pick(label || UI.editor)} />
      </div>
      {A.map((t, i) => row(B.length + lines.length + i + 1, 'a' + i, 'is-static'))}
    </div>
  );
}
const CP_MK = 'qqcpslotqq';
function CpSlotEditor({ before, after, slot, value, onChange, inputRef, led, onEnter, mode, file, ph }) {
  const B = before || [], A = after || [];
  const tl = (slot.pre + CP_MK + slot.post).split('\n');
  const hl = rpHl(B.concat(tl, A), mode);
  const vRef = useRef(value);
  vRef.current = value;
  const boxRef = useRef(null);
  const reveal = useCallback(() => {
    const box = boxRef.current;
    const ln = box && box.querySelector('.cp-slotln');
    if (!box || !ln || box.scrollHeight <= box.clientHeight + 2) return;
    const top = ln.offsetTop, bot = top + ln.offsetHeight;
    if (top < box.scrollTop + 4 || bot > box.scrollTop + box.clientHeight - 4) box.scrollTop = Math.max(0, Math.round(top - (box.clientHeight - ln.offsetHeight) / 2));
  }, []);
  useLayoutEffect(() => { reveal(); const t = setTimeout(reveal, 300); return () => clearTimeout(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const gap = (
    <span key="gap" className={'cp-gap cp-gap-val' + (value ? '' : ' is-empty')}>
      <InlineInput value={value} onChange={onChange} inputRef={inputRef} onEnter={onEnter} placeholder={ph || UI.phCode} label={UI.editor} max={90} cls="cp-gap-in"
        onFocus={(e) => { const el = e.currentTarget; setTimeout(reveal, 80); setTimeout(reveal, 420); if (slot.v0 && vRef.current === slot.v0) setTimeout(() => { try { el.setSelectionRange(0, el.value.length); } catch (er) { /* нет выделения */ } }, 40); }} />
    </span>
  );
  const withGap = (parts) => {
    const out = [];
    (parts || []).forEach((el, k) => {
      const t = el && el.props ? el.props.children : null;
      if (typeof t !== 'string' || t.indexOf(CP_MK) < 0) { out.push(el); return; }
      const [x, y] = t.split(CP_MK);
      if (x) out.push(<span key={'x' + k} className={el.props.className}>{x}</span>);
      out.push(gap);
      if (y) out.push(<span key={'y' + k} className={el.props.className}>{y}</span>);
    });
    return out;
  };
  return (
    <div ref={boxRef} className={'kz-code cp-ed cp-sed jp-ed rp-ed is-' + (mode || 'jsx')} data-file={file} translate="no"
      onClick={(e) => { if (inputRef && inputRef.current && !e.target.closest('textarea')) inputRef.current.focus(); }}>
      {B.concat(tl, A).map((t, i) => {
        const inT = i >= B.length && i < B.length + tl.length;
        const has = inT && t.indexOf(CP_MK) >= 0;
        const parts = has ? withGap(hl[i]) : hl[i];
        return (
          <div key={i} className={'cp-ln' + (inT ? '' : ' is-static') + (has ? ' cp-slotln' + (led ? ' is-led' : '') : '')} data-n={i + 1}>
            {parts && parts.length ? parts : CP_ZW}
          </div>
        );
      })}
    </div>
  );
}
function CpCode({ lines, cls, mark, mode, file }) {
  const hl = rpHl(lines, mode);
  return (
    <div className={'kz-code cp-ed cp-static jp-ed rp-ed is-' + (mode || 'jsx') + (cls ? ' ' + cls : '')} data-file={file} translate="no">
      {lines.map((t, i) => <div key={i} className={'cp-ln' + (mark === i ? ' is-mark' : '')} data-n={i + 1}>{hl[i] && hl[i].length ? hl[i] : CP_ZW}</div>)}
    </div>
  );
}
const rpModeOf = (f) => (/\.css$/.test(f) ? 'css' : /\.(json)$|^\.gitignore$/.test(f) ? 'text' : 'jsx');
// Другие файлы проекта — вкладками над редактором, только для чтения; свёрнуты, раскрываются нажатием (open — сразу открыт).
// Вкладки — полосой над окнами (на одной линии с картой заданий), открытый файл — над редактором в той же колонке (21.12.2026).
function useRpOther(files, show, open) {
  const keys = (show || []).filter((k) => files && files[k]);
  const [cur, setCur] = useState(open ? keys[0] : null);
  return { files, keys, k: keys.indexOf(cur) >= 0 ? cur : null, setCur };
}
function RpOtherTabs({ o }) {
  const pick = usePick();
  if (!o.keys.length) return null;
  const k = o.k;
  return (
    <div className={'rp-other' + (k ? ' is-open' : '')}>
      <div className="rp-other-tabs" translate="no">
        {o.keys.map((x) => (
          <button key={x} type="button" className={'rp-other-tab' + (x === k ? ' is-on' : '')} onClick={() => o.setCur(x === k ? null : x)}>
            <em className={'rx-ext' + (/\.css$/.test(x) ? ' is-css' : /\.json$/.test(x) ? ' is-json' : ' is-jsx')} />{x.split('/').pop()}<i aria-hidden="true">{x === k ? '▴' : '▾'}</i>
          </button>
        ))}
        {k ? <span className="rp-ro">{pick(UI.readOnly)}</span> : null}
      </div>
    </div>
  );
}
function RpOtherPane({ o }) {
  if (!o.k) return null;
  return <div className="rp-other is-open rp-other-pane"><CpCode lines={rpLines(o.files[o.k])} mode={rpModeOf(o.k)} file={o.k.split('/').pop()} cls="rp-other-code" /></div>;
}

// Ряд под редактором: символы (не забирают фокус) и «Ishga tushirish».
const CP_SYMS = ['<', '>', '/', '{', '}', '"'];
const JP_PLAY = <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>;
function CpKeys({ inputRef, onCheck, ready, syms }) {
  const pick = usePick();
  const keep = (e) => e.preventDefault();
  return (
    <div className="keys cp-keys" translate="no" role="group" aria-label={pick(UI.keys)}>
      <div className="cp-syms">
        {(syms || CP_SYMS).map((k) => (
          <button key={k} type="button" className="key-b mono" onPointerDown={keep} onMouseDown={keep}
            onClick={() => { cpInsert(inputRef.current, k); sfx('type', true); }}>{k}</button>
        ))}
      </div>
      <button type="button" className={'key-b key-go' + (ready ? ' is-ready' : '')} onMouseDown={keep} onClick={onCheck}>
        {JP_PLAY}{pick(UI.run)}
      </button>
    </div>
  );
}
// Слова на чужом языке — кнопками: нажатие ставит слово туда, где курсор (практика 24).
function RpWords({ inputRef, words }) {
  const pick = usePick();
  const keep = (e) => e.preventDefault();
  return (
    <div className="rp-words"><span>{pick(UI.words)}</span>{words.map((w) => <button key={w} type="button" translate="no" data-word={w} onPointerDown={keep} onMouseDown={keep} onClick={() => { cpInsert(inputRef.current, w); sfx('type', true); }}>{w}</button>)}</div>
  );
}
function useRevealSample(ref) {
  useEffect(() => {
    const go = () => {
      const el = ref.current;
      const sc = el && el.closest('.stage-content');
      if (!sc) return;
      const sh = document.querySelector('.b-sheet:not(.is-ok)');
      const lim = sh ? Math.min(sh.getBoundingClientRect().top, window.innerHeight) : window.innerHeight;
      const r = el.getBoundingClientRect(), top0 = sc.getBoundingClientRect().top;
      if (r.bottom > lim - 8) sc.scrollTop += Math.max(0, Math.min(r.bottom - lim + 12, r.top - top0 - 8));
    };
    const t1 = setTimeout(go, 150), t2 = setTimeout(go, 550);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
const CpSample = ({ lines, mode }) => {
  const pick = usePick();
  const ref = useRef(null);
  useRevealSample(ref);
  return (
    <div ref={ref} className="cp-sample">
      <span className="cp-sample-l"><Icon name="bulb" size={14} />{pick(UI.sample)}</span>
      <CpCode lines={lines} cls="cp-sample-code" mode={mode} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// КАРТА ЗАДАНИЙ (над окном Chrome): четыре значка, готовые горят, текущее — с названием.
// ─────────────────────────────────────────────────────────────────────────────
const CP_ICO = {
  game: <><rect x="2" y="6" width="20" height="12" rx="3" /><path d="M6 12h4M8 10v4" /><circle cx="15.5" cy="13" r=".6" /><circle cx="18" cy="11" r=".6" /></>,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  cup: <><path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z" /><path d="M17 10h2a2 2 0 0 1 0 4h-2" /><path d="M8 2v3M12 2v3" /></>,
  book: <><path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z" /><path d="M20 4h-4a3 3 0 0 0-3 3" /><path d="M20 4v14h-6" /></>,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  rocket: <><path d="M12 2c4 3 5 8 4 12H8C7 10 8 5 12 2z" /><path d="M8 14l-3 3 3 1M16 14l3 3-3 1" /><circle cx="12" cy="9" r="1.6" /></>,
  cart: <><circle cx="9" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /><path d="M3 4h2l2.4 11h11L21 7H7" /></>,
  key: <><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M14 9l2 2" /></>,
  coin: <><circle cx="12" cy="12" r="9" /><path d="M12 7v10M9.5 9.5c0-1 1-1.6 2.5-1.6s2.5.7 2.5 1.7-1 1.4-2.5 1.6-2.5.7-2.5 1.7 1 1.7 2.5 1.7 2.5-.6 2.5-1.6" /></>,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  doc: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
  box: <><path d="M3 7l9-4 9 4-9 4z" /><path d="M3 7v10l9 4 9-4V7M12 11v10" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  list: <><path d="M9 6h11M9 12h11M9 18h11" /><circle cx="4.5" cy="6" r="1" /><circle cx="4.5" cy="12" r="1" /><circle cx="4.5" cy="18" r="1" /></>,
  term: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 9l3 3-3 3M12 15h5" /></>,
  off: <><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /><path d="M12 9v4M12 17h.01" /></>
};
const CpFav = ({ ico, c, off }) => (
  <i className={'cp-fav' + (off ? ' is-off' : '')} style={{ '--fc': off ? '#9AA0A6' : c }} aria-hidden="true">
    <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{CP_ICO[ico] || CP_ICO.star}</svg>
  </i>
);
function RpMap({ cur, all, flash }) {
  const store = useStore();
  const pick = usePick();
  return (
    <div className="rp-map" translate="no">
      {PR.tabs.map((tb, i) => {
        const rec = store.get('t' + (i + 1));
        const lit = all || !!(rec && rec.solved);
        const on = i === cur;
        return (
          <span key={i + ':' + (on ? flash || 0 : 0)} className={'rp-map-i' + (lit ? ' is-ok' : '') + (on ? ' is-cur' : '') + (on && flash ? ' cp-pop' : '')}>
            <CpFav ico={tb.ico} c={tb.c} off={!lit && !on} />
            {on ? <span>{pick(tb.name)}</span> : null}
            {lit && !on ? <b className="rp-map-ok"><Icon name="check" size={10} /></b> : null}
          </span>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// РЕЗУЛЬТАТ: полоса «Sinov» (что окно сделает само), окно Chrome урока с консолью; в режиме term — терминал.
// ─────────────────────────────────────────────────────────────────────────────
function rpActLabel(a) {
  let m;
  if ((m = /^B:(.*)$/.exec(a))) return m[1];
  if ((m = /^T:\d+:(.*)$/.exec(a))) return '"' + m[1] + '"';
  if (/^X:/.test(a)) return '⌫';
  if (a === 'S') return rpL(UI.sendForm);
  if ((m = /^K:(.*)$/.exec(a))) return m[1];
  if ((m = /^[LU]:(.*)$/.exec(a))) return m[1];
  if ((m = /^W:(\d+)$/.exec(a))) return rpL(fillL(UI.wait, { n: +m[1] / 1000 }));
  if ((m = /^N:(\w+)$/.exec(a))) return rpL(m[1] === 'off' ? UI.netOff : m[1] === 'slow' ? UI.netSlow : UI.netFast);
  return null;
}
function RpChips({ acts }) {
  const pick = usePick();
  const chips = (acts || []).map(rpActLabel).filter(Boolean);
  if (!chips.length) return null;
  return <div className="jp-acts rp-acts" translate="no"><span>{pick(UI.autoActs)}</span>{chips.map((c, i) => <code key={i}>{c}</code>)}</div>;
}
function RpTerm({ rows, empty }) {
  const pick = usePick();
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; if (el) el.scrollTop = el.scrollHeight; }, [rows]);
  return (
    <div className="rp-term" translate="no">
      <div className="rp-term-bar"><span>{pick(UI.term)}</span><em>bash</em></div>
      <div className="rp-term-body" ref={ref}>
        {(rows || []).map((r, i) => (r.c === 'cmd'
          ? <div key={i} className="rp-tl is-cmd"><span className="rp-tp">{r.p} $</span> {r.t}</div>
          : <div key={i} className={'rp-tl' + (r.c ? ' is-' + r.c : '')}>{r.t || CP_ZW}</div>))}
        {!rows || !rows.length ? <div className="rp-tl is-d">{pick(empty || UI.runFirst)}</div> : null}
        <div className="rp-tl is-cmd"><span className="rp-tp">$</span> <i className="rp-cur" /></div>
      </div>
    </div>
  );
}
function RpResult({ R, spec, empty }) {
  const pick = usePick();
  const [devTab, setDevTab] = useState('console');
  const [netSel, setNetSel] = useState(null);
  const s = spec || {};
  if ((R && R.api) || (s.mode || PR.mode) === 'api') return <div className="rp-res is-api"><RpApiWin key={R ? R.code : 'e'} R={R} empty={empty} /></div>;
  // Свой прогон (spec.run: .gitignore, vercel.json — тема 29) отвечает в терминале: терминал и до запуска, окно не меняет вид.
  if ((R && R.term) || (s.mode || PR.mode) === 'term' || s.run) {
    const devB = R && R.world && R.world.dev && PR.devFiles ? rpRun({ files: PR.devFiles, file: '__none.jsx', pre: [], post: [], mode: 'jsx' }, '') : null;
    return (
      <div className="rp-res is-term">
        <RpTerm rows={R ? R.rows : []} empty={empty} />
        {devB ? <RxChrome b={rpShown(devB)} dev={false} clock={false} cls="rp-chrome is-small" /> : null}
      </div>
    );
  }
  const shown = rpShown(R);
  // DevTools — только когда в консоли что-то есть (заказчик, 21.12.2026: в 36 заданиях из 116 консоль всегда пустая).
  // Components (comps), Network (netPanel) и консоль-результат (PR.dev: темы 12, 25, 27) — всегда. Без панели страница выше на её высоту — окно не прыгает.
  const devOn = !!(s.dev || PR.dev || s.comps || PR.comps || s.netPanel || PR.netPanel || (R && R.rows && R.rows.length));
  return (
    <div className="rp-res">
      <RxChrome key={R ? 'r' : 'e'} b={shown} empty={!R} dev={devOn} devTab={devTab} onDevTab={setDevTab} clock={false} react={!!(s.comps || PR.comps)}
        addr={s.addr ? {} : null} port={s.prod ? 4173 : undefined} cls={'rp-chrome' + (devOn ? '' : ' is-nodev')}
        net={!!(s.netPanel || PR.netPanel)} netSel={netSel} onNetSel={(i) => setNetSel(netSel === i ? null : i)}>
        {!R ? <div className="rp-first">{pick(empty || UI.runFirst)}</div> : null}
        {R && R.kind === 'hang' ? <div className="rp-hang"><b>{pick(UI.hang)}</b><span>Page Unresponsive</span></div> : null}
      </RxChrome>
    </div>
  );
}
// «Kerak, sahifada»: строки, которые должны появиться на странице; совпавшие загораются.
function RpWant({ want, R }) {
  const pick = usePick();
  return (
    <div className="jp-want" translate="no">
      <span className="jp-want-l">{pick(UI.expectedPage)}:</span>
      {want.map((w, i) => <code key={i} className={R && R.p && R.p(w) ? 'is-ok' : ''}>{w}</code>)}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ХОД ЗАДАНИЯ. Стор tN: st — { code }; checks; fails подряд; lv — ступень подсказки; solved; done; drill; first.
// ─────────────────────────────────────────────────────────────────────────────
const CP_AUTO_HINT = 2;
const cpDrillHint = (cfg, lv) => (lv <= 0 ? null : lv === 1 ? CP_DRILL.hint1 : lv === 2 ? (cfg.C.drillNo || CP_DRILL.hint1) : CP_DRILL.hint3);
const rpAgain = (h, n) => { if (!h || n % 4 === 0) return h; const o = {}; for (const k in h) o[k] = h[k] + '\u200B'.repeat(n % 4); return o; };
function useCpTask(cfg) {
  const store = useStore();
  const log = useLog();
  const [rec0] = useState(() => store.get(cfg.id) || { st: cfg.init(), checks: 0, fails: 0, lv: 0, solved: false, done: false, drill: null });
  const [rec, setRec] = useState(rec0);
  const ref = useRef(rec0);
  const put = useCallback((patch) => {
    const v = Object.assign({}, ref.current, patch);
    ref.current = v; store.set(cfg.id, v); setRec(v);
    return v;
  }, [cfg.id, store]);
  const drilling = !!(rec.drill && !rec.drill.done);
  const [speaker, , spoken, sayNow] = useVoice([{ text: rec.done ? cfg.C.ok : drilling ? CP_DRILL.say : cfg.C.say, pose: rec.done ? 'smile' : 'point' }]);
  const canGo = useAdvanceGate(rec.done, spoken);
  const [msg, setMsg] = useState(null);
  const [flash, setFlash] = useState(0);
  const [res, setRes] = useState(() => {
    const sp = rec0.drill && !rec0.drill.done ? cfg.drill : cfg;
    const st = rec0.drill && !rec0.drill.done ? rec0.drill.st : rec0.st;
    return sp.show0 || rec0.solved ? rpRun(sp, st.code) : null;
  });
  useTipClears(setMsg);
  const pulse = useHintPulse();
  const p0 = useRef(pulse);
  useEffect(() => {
    if (pulse === p0.current) return;
    p0.current = pulse;
    setMsg(null);
    const cur = ref.current;
    if (cur.drill && !cur.drill.done) {
      const dl = cur.drill.lv || 0;
      if (dl < 3) row(put({ drill: Object.assign({}, cur.drill, { lv: dl + 1 }) }));
      return;
    }
    if (cur.solved || cur.lv >= 3) return;
    row(put({ lv: cur.lv + 1 }));
  }, [pulse]); // eslint-disable-line react-hooks/exhaustive-deps
  const row = (v) => log({ screenId: cfg.id, type: cfg.kind, correct: !!v.solved && v.lv < 3, firstTry: !!v.first, attempts: v.checks, hintMax: v.lv,
    drill: v.drill ? { done: !!v.drill.done, attempts: v.drill.checks } : null });
  const [mark, setMark] = useState(null);
  const setSt = (st) => { setMsg(null); setMark(null); put({ st }); };
  const setDrillSt = (st) => { setMsg(null); setMark(null); put({ drill: Object.assign({}, ref.current.drill, { st }) }); };
  const fail = (m, at) => {
    setMark(at == null ? null : at);
    sfx('soft', true);
    const cur = ref.current;
    if (cur.drill && !cur.drill.done) {
      const df = (cur.drill.fails || 0) + 1, dl = cur.drill.lv || 0;
      if (df >= CP_AUTO_HINT && dl < 3) {
        const h = cpDrillHint(cfg, dl + 1);
        const both = h === m ? m : joinL(m, h);
        row(put({ drill: Object.assign({}, cur.drill, { fails: df, lv: dl + 1 }) }));
        setMsg(both); sayNow(both, 'think');
        return;
      }
      put({ drill: Object.assign({}, cur.drill, { fails: df }) });
      setMsg(m); sayNow(m, 'think');
      return;
    }
    const fails = (cur.fails || 0) + 1;
    if (fails >= CP_AUTO_HINT && cur.lv < 3 && !cur.solved) {
      const lv = cur.lv + 1;
      const both = joinL(m, cfg.C.hints[lv - 1]);
      row(put({ fails, lv }));
      setMsg(both); sayNow(both, 'think');
      return;
    }
    put({ fails });
    setMsg(m); sayNow(m, 'think');
  };
  const judge = (spec, st) => {
    const code = String(st.code || '');
    if (spec.slot && !String(st.v == null ? spec.slot.v0 : st.v).trim()) return { ok: false, msg: FB.slotEmpty };
    if (!code.trim()) return { ok: false, msg: FB.empty };
    const R = rpRun(spec, code);
    rpRunN += 1;
    setRes(R);
    let g;
    try { g = spec.goal(R, st); } catch (e) { g = false; }
    if (g === true || g == null) return { ok: true, R };
    let w = null;
    try { w = spec.why ? spec.why(R, st) : null; } catch (e) { w = null; }
    if (w) return { ok: false, msg: w, at: spec.slot ? null : R.mark };
    if (R.term) return { ok: false, msg: R.err ? rpTermMsg(R) : g === false ? FB.notYet : g, at: R.err ? R.err.line : null };
    if (RP_CYR.test(rpBare(code))) return { ok: false, msg: FB.cyr };
    if (R.kind !== 'ok' || R.errs.some((e) => /^Uncaught /.test(e))) return { ok: false, msg: rpErrMsg(R), at: spec.slot ? null : R.mark };
    if (g && g !== false) return { ok: false, msg: g, at: spec.slot ? null : R.mark };
    if (R.warns.length) return { ok: false, msg: rpWarnMsg(R), at: spec.slot ? null : R.mark };
    return { ok: false, msg: FB.notYet };
  };
  const check = () => {
    const cur = ref.current;
    if (cur.drill && !cur.drill.done) {
      const r = judge(cfg.drill, cur.drill.st);
      const d = Object.assign({}, cur.drill, { checks: cur.drill.checks + 1 });
      if (!r.ok) { put({ drill: d }); fail(r.msg, r.at); return; }
      sfx('ok', true); setMsg(null); setFlash((k) => k + 1);
      row(put({ drill: Object.assign(d, { done: true }), done: true, fails: 0 }));
      sayNow(CP_DRILL.done, 'smile');
      return;
    }
    if (cur.solved) return;
    const r = judge(cfg, cur.st);
    const checks = cur.checks + 1;
    if (!r.ok) { put({ checks }); fail(r.msg, r.at); return; }
    const needDrill = !!cfg.drill && cur.lv >= 3;
    const v = put({ checks, fails: 0, solved: true, first: checks === 1 && cur.lv === 0, done: !needDrill,
      drill: needDrill ? { st: cfg.drill.init(), checks: 0, done: false } : null });
    if (cfg.onSolved) cfg.onSolved(cur.st, r.R);
    sfx('win', true); setMsg(null); setFlash((k) => k + 1);
    row(v);
    if (needDrill) setRes(cfg.drill.show0 ? rpRun(cfg.drill, cfg.drill.init().code) : null);
    sayNow(needDrill ? joinL(cfg.C.ok, CP_DRILL.say) : cfg.C.ok, needDrill ? 'smile' : 'cheer');
  };
  return { pulse, rec, put, setSt, setDrillSt, check, fail, msg, setMsg, speaker, sayNow, canGo, flash, drilling, mark, res };
}

const RP_ORD = ['<', '>', '/', '{', '}', '(', ')', '"', '=', '.', ';', ',', '[', ']', '$', '&', '?', ':', '!', '+', '-', '*', '`'];
const rpOrd = (a) => a.slice().sort((x, y) => (RP_ORD.indexOf(x) < 0 ? 99 : RP_ORD.indexOf(x)) - (RP_ORD.indexOf(y) < 0 ? 99 : RP_ORD.indexOf(y)));
function CpTaskScreen({ p, cfg }) {
  const pick = usePick();
  const t = useCpTask(cfg);
  const rec = t.rec;
  const inRef = useRef(null);
  const drilling = t.drilling;
  const spec = drilling ? cfg.drill : cfg;
  const st = drilling ? rec.drill.st : rec.st;
  const lv = rec.solved ? 0 : rec.lv;
  const dlv = drilling ? (rec.drill.lv || 0) : 0;
  const slot = spec.slot;
  const sv = slot ? String(st.v == null ? slot.v0 : st.v) : '';
  const empty = slot ? !sv.trim() : !String(st.code || '').trim();
  const led = useIdleLed(!rec.done, empty ? 0 : 1);
  const ask = rec.done ? cfg.C.ok : drilling ? fillL(L3('{a}: {b}', '{a}: {b}', '{a}: {b}'), { a: UI.drill, b: cfg.C.drill }) : cfg.C.ask;
  // Выше последней ступени каждое нажатие лампочки открывает закрытую подсказку снова (невидимый хвост меняет текст).
  const hint = t.msg || rpAgain(drilling ? cpDrillHint(cfg, dlv) : !rec.solved && lv > 0 ? cfg.C.hints[lv - 1] : null, (drilling ? dlv : lv) >= 3 ? t.pulse : 0);
  const mode = spec.mode || PR.mode || 'jsx';
  const file = (spec.file || PR.file || 'App.jsx').split('/').pop();
  const marks = spec.list ? spec.list.map((x) => { try { return !!(t.res && x.ok(t.res)); } catch (e) { return false; } }) : [];
  const qa = JSON.stringify({ a: cfg.answer, d: cfg.drill ? cfg.drill.answer : null,
    s: cfg.slot ? cfg.slot.ans : null, ds: cfg.drill && cfg.drill.slot ? cfg.drill.slot.ans : null });
  const setCode = drilling ? t.setDrillSt : t.setSt;
  const syms = mode === 'term' ? ['-', '.', '"', '/'] : mode === 'api' ? ['/', '.', ':'] : slot ? rpOrd(Array.from(new Set(slot.ans.replace(/[\w\s'№]/g, '').split('')))).slice(0, 7)
    : (spec.syms || cfg.syms || rpOrd(Array.from(new Set(CP_SYMS.concat(String(spec.answer || '').replace(/[\w\s'№]/g, '').split(''))))).slice(0, 10));
  const pre = spec.pre || [], post = spec.post || [];
  const oth = useRpOther(spec.files, spec.show, spec.openShow);
  return (
    <StageB voiceTop eyebrow={cfg.C.eyebrow} screen={p.screen} total={p.total} speaker={t.speaker} done={t.canGo}
      hint={(drilling ? cpDrillHint(cfg, Math.min(3, dlv + 1)) : cfg.C.hints[Math.min(3, lv + 1) - 1]) || cfg.C.ask} nav={navOf(p, t.canGo)}>
      <Sheet cls={'cp-sheet jp-sheet rp-sheet cp-' + cfg.id + (cfg.big ? ' is-big' : '')}>
        <KzAsk text={ask} hint={rec.done ? null : hint} err={!!t.msg} />
        <div className={'cp-work jp-work rp-work' + (mode === 'term' ? ' is-term' : '') + (cfg.big ? ' is-big' : '') + (spec.list ? ' has-list' : '') + (spec.show0 ? ' is-show0' : '')} data-qa={qa}>
          <div className="cp-main">
            <RpOtherTabs o={oth} />
            <div className="rp-edcol">
            <RpOtherPane o={oth} />
            {slot ? (
              <CpSlotEditor key={drilling ? 'd' : 'm'} before={pre} after={post} slot={slot} value={sv} mode={mode} file={file} ph={spec.ph}
                onChange={(v) => setCode({ v, code: slot.pre + v + slot.post })} inputRef={inRef} led={led || lv === 2 || dlv === 2} onEnter={t.check} />
            ) : (
              <CpEditor key={drilling ? 'd' : 'm'} before={pre} after={post} value={st.code} onChange={(code) => setCode({ code })} mode={mode} file={file}
                inputRef={inRef} led={led || lv === 2 || dlv === 2} single={!!spec.single} big={!!cfg.big} onEnter={t.check} mark={t.mark} />
            )}
            </div>
            <div className="rp-bot">
            {((!rec.solved && lv >= 3) || (drilling && dlv >= 3)) && (drilling ? cfg.drill.sample || cfg.sample : cfg.sample) ? <CpSample lines={drilling ? cfg.drill.sample || cfg.sample : cfg.sample} mode={mode} /> : null}
            {!rec.done && spec.words ? <RpWords inputRef={inRef} words={spec.words} /> : null}
            {!rec.done ? <CpKeys inputRef={inRef} onCheck={t.check} ready={!empty} syms={syms} /> : null}
            </div>
          </div>
          <div className="cp-side">
            <RpMap cur={cfg.num - 1} flash={t.flash} />
            <RpResult R={t.res} spec={spec} />
            <div className="rp-bot">
            <RpChips acts={spec.acts} />
            {spec.want ? <RpWant want={spec.want} R={t.res} /> : null}
            {spec.list ? (
              <div className="cp-list">
                {spec.list.map((x, i) => (
                  <span key={i} className={'cp-li' + (marks[i] ? ' is-ok' : '')}><b>{marks[i] ? <Icon name="check" size={12} /> : i + 1}</b><span>{pick(x.t)}</span></span>
                ))}
              </div>
            ) : null}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}
function CpTask({ p, n }) {
  const store = useStore();
  const pick = usePick();
  const cfg = useMemo(() => PR.tasks[n](pick, store), []); // eslint-disable-line react-hooks/exhaustive-deps
  return <CpTaskScreen p={p} cfg={cfg} />;
}
// Задание: id t1…t4 и номер на карте; init — начальный код; drill — та же форма. C — тексты из C.tN.
function rpTask(n, o) {
  const id = 't' + n;
  const mk = (x) => {
    const slot = n <= 2 && !o.big && x.slot !== false ? rpSlotOf(x.code0, x.answer) : null;
    return Object.assign({ init: () => (slot ? { code: x.code0 || '', v: slot.v0 } : { code: x.code0 || '' }) }, x, { slot });
  };
  const inh = { words: o.words, pre: o.pre, post: o.post, files: o.files, show: o.show, acts: o.acts, pkgs: o.pkgs, file: o.file, mode: o.mode, loc: o.loc, prod: o.prod, net: o.net, entry: o.entry, world: o.world, addr: o.addr, comps: o.comps, waitLoad: o.waitLoad, waitEnd: o.waitEnd };
  return Object.assign(mk(o), { id, num: n, C: C[id], kind: o.kind || 'write-react', drill: o.drill ? mk(Object.assign({}, inh, o.drill)) : null });
}

// ─────────────────────────────────────────────────────────────────────────────
// КРЮЧОК: код Коди и «Ishga tushirish» — окно показывает беду (плашка, белая страница, не то на странице). Одно касание.
// ─────────────────────────────────────────────────────────────────────────────
function S1({ p }) {
  const pick = usePick();
  const c = C.s1;
  const [rec, put] = useRec('s1');
  const broke = !!(rec && rec.done);
  const [boom, setBoom] = useState(false);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: broke ? c.done : c.say, pose: broke ? 'point' : 'wonder' }]);
  const canGo = useAdvanceGate(broke, spoken);
  const led = useIdleLed(!broke, 0);
  const H = PR.hook;
  const lines = H.code(pick);
  const spec = Object.assign({ pre: [], post: [] }, H, { file: H.file || PR.file || 'App.jsx', acts: typeof H.acts === 'function' ? H.acts(pick) : H.acts, files: typeof H.files === 'function' ? H.files(pick) : H.files });
  const mode = spec.mode || PR.mode || 'jsx';
  const R = useMemo(() => (broke ? rpRun(spec, lines.join('\n')) : null), [broke]); // eslint-disable-line react-hooks/exhaustive-deps
  const oth = useRpOther(spec.files, spec.show, spec.openShow);
  const tap = () => {
    if (broke) return;
    sfx('off', true);
    setBoom(true);
    setTimeout(() => setBoom(false), 700);
    put({ done: true });
    sayNow(c.broke, 'think');
    say(c.done, 'point');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="cp-sheet jp-sheet rp-sheet cp-s1">
        <KzAsk text={broke ? c.askDone : c.ask} />
        <div className={'cp-work jp-work rp-work' + (mode === 'term' ? ' is-term' : '') + (broke ? ' is-ran' : '')}>
          <div className="cp-main">
            <RpOtherTabs o={oth} />
            <div className="rp-edcol">
              <RpOtherPane o={oth} />
              <CpCode lines={lines} cls={boom ? 'cp-glitch' : ''} mode={mode} file={spec.file.split('/').pop()} mark={R && R.mark != null ? R.mark : null} />
            </div>
            <div className="rp-bot">
              {!broke ? (
                <div className="kz-row cp-row">
                  <button type="button" className="kz-btn is-coral cp-refresh" onClick={tap}>{JP_PLAY}{pick(UI.run)}<Led on={led} /></button>
                </div>
              ) : null}
            </div>
          </div>
          <div className={'cp-side' + (boom ? ' cp-glitch' : '')}>
            <RpMap cur={-1} />
            <RpResult R={R} spec={spec} />
            <div className="rp-bot"><RpChips acts={spec.acts} /></div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ВЫВОД: все задания горят; программа ученика и её страница; что умеет (роли); дальше.
// ─────────────────────────────────────────────────────────────────────────────
function Fin({ p }) {
  const pick = usePick();
  const store = useStore();
  const c = C.fin;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'celebrate' : i === 0 ? 'wonder' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const own = store.get('myCode') || PR.ownDefault(pick);
  const ownSpec = Object.assign({ pre: [], post: [] }, PR.own ? PR.own(pick) : {});
  const mode = ownSpec.mode || PR.mode || 'jsx';
  const R = useMemo(() => rpRun(ownSpec, own), [own]); // eslint-disable-line react-hooks/exhaustive-deps
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="cp-sheet jp-sheet rp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className={'cp-work jp-work rp-work' + (mode === 'term' ? ' is-term' : '')}>
          <div className="cp-main">
            <div className="rp-edcol">
              <CpCode lines={ownSpec.pre.concat(String(own).split('\n'), ownSpec.post)} mode={mode} file={(ownSpec.file || PR.file || 'App.jsx').split('/').pop()} />
            </div>
            <div className="rp-bot">
            <div className="kz-roles cp-roles">
              {keys.map((k, i) => (
                <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--c': COLS[i % COLS.length] }}>
                  <i aria-hidden="true" />{pick(c.roles[k])}
                </span>
              ))}
            </div>
            <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(PR.next)}</b></span></div>
            </div>
          </div>
          <div className="cp-side">
            <RpMap cur={-1} all />
            <RpResult R={R} spec={ownSpec} />
            <div className="rp-bot">
              <RpChips acts={ownSpec.acts} />
              <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// РЕЕСТР И КОРЕНЬ
// =============================================================================
const T1 = ({ p }) => <CpTask p={p} n={0} />;
const T2 = ({ p }) => <CpTask p={p} n={1} />;
const T3 = ({ p }) => <CpTask p={p} n={2} />;
const T4 = ({ p }) => <CpTask p={p} n={3} />;
const SCREENS = [
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'CHECK-1', Comp: T3 },
  { id: 't4', code: 'LEVEL-4', Comp: T4 },
  { id: 'fin', code: 'ACHIEVEMENT', Comp: Fin }
];
const SCREEN_RESET = { s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myCode'] };

function practiceArtifact(store) {
  const code = store.get('myCode');
  if (!code) return null;
  return { type: PR.mode === 'term' ? 'terminal' : 'react-component', file: PR.file || 'App.jsx', code };
}

export default function ReactPraktika({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
  setLmsVoice(voiceGender);
  RP_LANG = lang && LANGS.indexOf(lang) >= 0 ? lang : 'uz';
  const R = useLessonRoot({
    meta: META, total: SCREENS.length, studentName, lang, ttsApiBase, ttsKey, studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,
    extraPayload: (store) => ({ artifact: practiceArtifact(store) })
  });
  RP_LANG = R.lang;
  useParallax();
  const cur = SCREENS[R.i];
  const Comp = cur.Comp;
  const nextId = SCREENS[R.i + 1] && SCREENS[R.i + 1].id;
  useEffect(() => {
    if (!R.audio || !R.audio.warm) return undefined;
    const t = setTimeout(() => {
      R.audio.warm(heroLines(C[cur.id], R.lang).concat(heroLines(C[nextId], R.lang)).map((s) => spokenHtml(s, R.lang)));
    }, 700);
    return () => clearTimeout(t);
  }, [cur.id, nextId, R.lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = useKzTransition(cur.id + ':' + R.runN);
  const p = { screen: R.i, total: SCREENS.length, next: go(R.next, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: R.finish, name: R.displayName };
  return (
    <R.Shell css={LESSON_CSS + CANON_UI_CSS}>
      <SpokenTags>
        {!R.done ? <Comp key={cur.id + ':' + R.runN} p={p} /> : null}
      </SpokenTags>
    </R.Shell>
  );
}
