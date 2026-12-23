// Проверка и подготовка тестов курса React (19.12.2026): node tools/webtest/reactcheck.mjs [NN|all] [--txt файл]
// Вопросы темы — tools/webtest/react/tNN.jsx (NN — сквозной номер темы 1…29; без JSX: const SLUG, const QS = [5]).
// Код каждого вопроса выполняет движок курса React (tools/rxengine/rx-engine.jsx) в node — страница, консоль, плашка Vite
// и белый экран настоящие, как в уроках (движок сверен с живыми Vite 8.4.3 + React 19.3.1). Снимок на трёх языках
// (строки кода переводит переводчик движка, как в уроках с 19.12.2026) пишется в tools/webtest/react/real.json — его
// вставляет сборка (node tools/webtest/build.mjs react).
//
// Поля вопроса (кроме формы uz / ru / en, как у тестов JS и Git):
//   files  — { 'App.jsx': текст, 'components/HeroCard.jsx': текст, 'main.jsx': …, 'App.css': … }; code — коротко App.jsx.
//   show   — какие файлы в окне кода (имя или массив; по умолчанию App.jsx); hl — куски строк, которые выделить.
//   pkgs, loc, prod, net — пакеты npm, адрес (Router), собранный сайт (без двойного запуска), сеть ('fast'|'slow'|'off').
//   acts   — что сделать на странице: 'B:текст' — нажать кнопку, 'T:i:текст' — напечатать в i-е поле, 'S' — отправить форму,
//            'W:мс' — подождать (таймеры, ответ сервера), 'L:/путь' — нажать ссылку Link, 'U:/путь' — набрать адрес.
//   page / con — 'real' (как есть), 'hide' («?» до верного ответа), 'none' (окна нет). snap — что подставить вместо ___
//   для картинки (что было до правки); без него у fill картинка — с верным вариантом.
//   term   — строки терминала (окно «bash» вместо кода); json — адрес учебного JSONPlaceholder (окно users.json).
//   chk    — { mode: 'map', map: [усл. A, B, C, D] } — после прогона верно ровно условие верного варианта;
//            { mode: 'fill', want: усл. } — вариант встаёт вместо ___ в показанном файле, условие даёт только верный;
//            { mode: 'is', want: усл. } — просто условие на прогон.
//   Условие — части через « & »: p~X / p!~X / p=X (текст страницы содержит / нет / равен), c~X / c=X / cn=N (вывод
//   console.log), e~X (красная ошибка), w~X (предупреждение или ошибка в консоли), noerr, white, ov (плашка Vite), ok,
//   hang, n:тег=N, t=X (вкладка), r=N (сколько раз страница открывалась заново), h~X / h!~X (HTML страницы), s~X / s!~X (CSS
//   страницы). X в p / c / t / h переводится на язык теста. Ещё действия: 'X:i' — стереть поле i, 'K:текст' — нажать ссылку.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { courseTopics } from './js-topics.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const es = await import('/Users/mac/Projects/game/node_modules/esbuild/lib/main.js');
const R0 = (p) => readFileSync(join(root, 'tools', p), 'utf8');
// react-icons движок не знает сам — регистрируем, как Урок 9 (рисунки значков — tools/react9/r9-icons.part.jsx)
const ICONS_REG = "\nrxAddPkg('react-icons', { subs: { fa: Object.fromEntries(['FaStar', 'FaCoins', 'FaRegStar'].map((n) => [n, R9_ICONS[n]])), gi: Object.fromEntries(['GiBroadsword', 'GiCheckedShield'].map((n) => [n, R9_ICONS[n]])) }, root: ['IconContext', 'IconBase', 'GenIcon', 'DefaultContext', 'IconsManifest'] });\n";
const engSrc = (await es.transform(['jsengine/jsengine-core.jsx', 'rxengine/rx-engine.jsx', 'rxengine/rx-api-data.part.jsx', 'rxengine/rx-api.jsx', 'react9/r9-icons.part.jsx'].map(R0).join('\n') + ICONS_REG, { loader: 'jsx' })).code;
const stubReact = { createElement: () => null, Fragment: 'f', useRef: () => ({}), useLayoutEffect() {}, useEffect() {}, useState: (v) => [v, () => {}], useMemo: (f) => f(), useCallback: (f) => f };
const E = new Function('React', 'PaperBrowser', engSrc + '\nreturn { rxProject, rxTick, rxTr, rxTrCode, RX_TR, rxShow, rxAttrVal, rxDomName, rxStyleText, rxIsFn, rxIconDom, RX_VOID, apiGet, API_NET, apiReset: typeof apiReset === "function" ? apiReset : null };')(stubReact, () => null);

// ── снимок страницы: дерево движка → HTML (как rxDom, но целиком: значки — со всеми точками) ──
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escA = (s) => esc(s).replace(/"/g, '&quot;');
function htmlOf(tree) {
  const walk = (nd) => {
    if (!nd) return '';
    if (nd.t === 'frag' || nd.t === 'comp') return (nd.kids || []).map(walk).join('');
    if (nd.t === 'text') return esc(nd.v);
    if (nd.t === 'expr') return 'val' in nd ? esc(E.rxShow(nd.val)) : (nd.kids || []).map(walk).join('');
    if (nd.t !== 'el') return '';
    if (nd.icon) {
      const at = E.rxIconDom(nd).map(([k, v]) => ' ' + k + '="' + escA(v) + '"').join('');
      return '<svg' + at + '>' + nd.icon[1].map((c) => '<' + c[0] + Object.entries(c[1]).map(([k, v]) => ' ' + k + '="' + escA(v) + '"').join('') + '></' + c[0] + '>').join('') + '</svg>';
    }
    const tg = nd.tag.toLowerCase();
    if (tg === 'title') return '';
    const attrs = [];
    nd.attrs.forEach((a) => {
      if (/^on/i.test(a.name) || a.name === 'key' || /^(\$|__)/.test(a.name) || (a.value && typeof a.value === 'object' && E.rxIsFn(a.value.val))) return;
      if (a.value && typeof a.value === 'object' && 'expr' in a.value && 'val' in a.value && (a.value.val == null || a.value.val === false)) return;
      if (a.name !== 'style') { attrs.push([E.rxDomName(a.name), E.rxAttrVal(a.value)]); return; }
      const st = a.value && typeof a.value === 'object' ? E.rxStyleText(a.value.val) : null;
      if (st) attrs.push(['style', st]);
    });
    const at = attrs.map(([k, v]) => ' ' + k + '="' + escA(v) + '"').join('');
    if (E.RX_VOID[tg]) return '<' + tg + at + '>';
    return '<' + tg + at + '>' + (nd.kids || []).map(walk).join('') + '</' + tg + '>';
  };
  return walk(tree);
}
const BLOCK = /^(div|p|h[1-6]|li|ul|ol|section|header|footer|main|nav|form|article|aside|label|button|table|tr)$/;
function textOf(tree) {
  const out = [];
  const walk = (nd) => {
    if (!nd) return;
    if (nd.t === 'frag' || nd.t === 'comp') { (nd.kids || []).forEach(walk); return; }
    if (nd.t === 'text') { out.push(nd.v); return; }
    if (nd.t === 'expr') { if ('val' in nd) out.push(E.rxShow(nd.val)); else (nd.kids || []).forEach(walk); return; }
    if (nd.t !== 'el' || nd.tag === 'title') return;
    const bl = BLOCK.test(nd.tag);
    if (bl) out.push(' ');
    if (nd.tag === 'input') { const v = nd.attrs.find((a) => a.name === 'value'); if (v) out.push(' ' + E.rxAttrVal(v.value) + ' '); }
    (nd.kids || []).forEach(walk);
    if (bl) out.push(' ');
  };
  walk(tree);
  return out.join('').replace(/\s+/g, ' ').trim();
}
const countTag = (tree, tag) => { let n = 0; const w = (nd) => { if (!nd) return; if (nd.t === 'el' && nd.tag === tag) n += 1; (nd.kids || []).forEach(w); }; w(tree); return n; };
const ovHtml = (t) => '<div style="margin:-10px;min-height:230px;background:rgba(0,0,0,.72);padding:12px"><div style="background:#181818;border-top:5px solid #FF5555;border-radius:6px;padding:12px 14px;font:12.5px/1.5 Menlo,Consolas,monospace;color:#FF5555;white-space:pre-wrap;overflow-wrap:anywhere">' + esc(t) + '</div></div>';

// ── прогон: сборка проекта, действия на странице ──
const elsOf = (tree, tag) => { const out = []; const w = (n) => { if (!n) return; if (n.t === 'el' && n.tag === tag) out.push(n); (n.kids || []).forEach(w); }; w(tree); return out; };
const hixOf = (nd, name) => { const a = nd && nd.attrs.find((x) => x.name === name); return a && a.value && typeof a.value === 'object' && a.value.hix != null ? a.value.hix : null; };
function run(files, q, L) {
  const trL = (x) => (!L || L === 'uz' ? x : E.rxTr(x, L));   // текст кнопки или ссылки — на языке прогона
  E.API_NET.mode = q.net || 'fast';
  if (E.apiReset) E.apiReset();
  const opts = { pkgs: q.pkgs || [] };
  if (q.loc) opts.loc = q.loc;
  if (q.prod) opts.prod = true;
  const entry = q.entry || 'App.jsx';
  const build = () => { const b = E.rxProject(files, entry, opts); if (b.fxReset) b.fxReset(); return b; };
  let b = build();
  const rows = (b.warns || []).slice();
  let t = 0; let reloads = 0;
  const live = () => !!(b && b.ok !== false && !b.rt && !b.hang && b.tree);
  const settle = () => { for (let g = 0; g < 80 && b && b.fxNext; g += 1) { const r = b.fxNext(); rows.push(...(r.rows || [])); if (!r.b) break; b = r.b; } };
  const apply = (r) => { rows.push(...(r || [])); if (r && r.reload) { reloads += 1; b = build(); rows.push(...(b.warns || [])); return; } if (r && r.next) b = r.next; settle(); };
  const tick = (ms) => { const end = t + ms; for (let tt = t + 50; tt <= end; tt += 50) { settle(); if (!b || !b.fxBox || !b.fxBox.reg.timers.length) break; const r = E.rxTick(b, tt); rows.push(...(r.rows || [])); if (!r.b) break; b = r.b; if (!live()) break; } t = end; };
  settle();
  if (q.waitLoad) tick(q.waitLoad);
  for (const a of q.acts || []) {
    if (!live()) break;
    let m;
    if ((m = /^B:(.*)$/.exec(a))) {
      const bt = elsOf(b.tree, 'button').find((x) => textOf(x) === trL(m[1]));
      const h = hixOf(bt, 'onClick');
      if (bt && h == null) { const f = elsOf(b.tree, 'form')[0]; const hs = hixOf(f, 'onSubmit'); if (f && hs != null) apply(b.click(hs, 'onSubmit', b.session())); else if (f) { reloads += 1; b = build(); } continue; }
      if (h == null) throw new Error('нет кнопки «' + m[1] + '»');
      apply(b.click(h, 'click', b.session()));
    } else if ((m = /^T:(\d+):(.*)$/.exec(a))) {
      for (const ch of trL(m[2])) {
        const inp = elsOf(b.tree, 'input')[+m[1]] || elsOf(b.tree, 'textarea')[+m[1]];
        const h = hixOf(inp, 'onChange') != null ? hixOf(inp, 'onChange') : hixOf(inp, 'onInput');
        if (h == null) break;
        const va = inp.attrs.find((x) => x.name === 'value');
        const v0 = va ? E.rxAttrVal(va.value) : '';
        apply(b.click(h, 'onChange', b.session(), String(v0 == null ? '' : v0) + ch));
        if (!live()) break;
      }
    } else if ((m = /^X:(\d+)$/.exec(a))) {   // стереть всё в поле i
      const inp = elsOf(b.tree, 'input')[+m[1]];
      const h = hixOf(inp, 'onChange');
      if (h != null) apply(b.click(h, 'onChange', b.session(), ''));
    } else if ((m = /^K:(.*)$/.exec(a))) {   // нажать ссылку по тексту: Link — без перезагрузки, <a> — страница заново
      const ln = elsOf(b.tree, 'a').find((x) => textOf(x) === trL(m[1]));
      if (!ln) throw new Error('нет ссылки «' + m[1] + '»');
      const href = (/href="([^"]*)"/.exec(htmlOf(ln)) || [])[1];
      if (ln.link || /data-discover/.test(htmlOf(ln))) { b = b.goto(href, true); settle(); } else { reloads += 1; b = b.goto(href, false); if (b.fxReset) b.fxReset(); settle(); }
    } else if (a === 'S') {
      const f = elsOf(b.tree, 'form')[0]; const h = hixOf(f, 'onSubmit');
      if (h == null) { reloads += 1; b = build(); } else apply(b.click(h, 'onSubmit', b.session()));
    } else if ((m = /^W:(\d+)$/.exec(a))) tick(+m[1]);
    else if ((m = /^N:(fast|slow|off)$/.exec(a))) E.API_NET.mode = m[1];   // переключатель интернета (Урок 28)
    else if ((m = /^L:(.*)$/.exec(a))) { b = b.goto(m[1], true); settle(); }
    else if ((m = /^U:(.*)$/.exec(a))) { b = b.goto(m[1], false); if (b.fxReset) b.fxReset(); rows.push(...(b.warns || [])); settle(); }
    else throw new Error('нет действия ' + a);
  }
  if (q.waitEnd) tick(q.waitEnd);
  const kind = b && b.overlay ? 'ov' : b && b.hang ? 'hang' : !b || b.rt || !b.tree ? 'white' : 'ok';
  // строки консоли: одинаковые подряд — одной строкой со счётчиком, как в Chrome
  const con = [];
  rows.forEach((w) => { const z = con[con.length - 1]; if (z && z.lvl === w.lvl && z.text === w.text) z.n += w.rep || 1; else con.push({ lvl: w.lvl, text: w.text, n: w.rep || 1 }); });
  if (b && b.rt && !con.some((w) => w.lvl === 'error')) con.push({ lvl: 'error', text: b.rt.text, n: 1 });
  const logs = []; con.forEach((w) => { if (w.lvl === 'log') for (let k = 0; k < w.n; k += 1) logs.push(w.text); });
  return {
    b, kind, reloads, con, logs,
    errs: con.filter((w) => w.lvl === 'error').map((w) => w.text),
    warns: con.filter((w) => w.lvl !== 'log').map((w) => w.text),
    text: kind === 'ok' ? textOf(b.tree) : '',
    html: kind === 'ok' ? htmlOf(b.tree) : kind === 'ov' ? ovHtml(b.overlay) : '',
    css: kind === 'ok' ? (b.css || '') : '',
    title: (b && b.title) || 'kodi-run',
    loc: (b && b.loc) || '/'
  };
}
const conLines = (con) => con.slice(0, 7).map((w) => { const t = String(w.text).split('\n')[0].slice(0, 120); return (w.lvl === 'log' ? '' : w.lvl === 'warn' ? '~' : '!') + (w.n > 1 ? '[' + w.n + '] ' : '') + t; });

// ── условия ──
const norm = (s) => String(s).replace(/\s+/g, ' ').trim().toLowerCase();
function pred(p, r, L) {
  return p.split(' & ').every((x0) => {
    const x = x0.trim(); let m;
    const tr = (s) => (L === 'uz' ? s : E.rxTr(s, L));
    if (x === 'white') return r.kind === 'white';
    if (x === 'ov') return r.kind === 'ov';
    if (x === 'ok') return r.kind === 'ok';
    if (x === 'hang') return r.kind === 'hang';
    if (x === 'noerr') return r.kind === 'ok' && !r.warns.length;
    if ((m = /^p=(.*)$/.exec(x))) return r.kind === 'ok' && norm(r.text) === norm(tr(m[1]));
    if ((m = /^p~(.*)$/.exec(x))) return r.kind === 'ok' && norm(r.text).indexOf(norm(tr(m[1]))) >= 0;
    if ((m = /^p!~(.*)$/.exec(x))) return norm(r.text).indexOf(norm(tr(m[1]))) < 0;
    if ((m = /^c=(.*)$/.exec(x))) return norm(r.logs.join(' | ')) === norm(tr(m[1]));
    if ((m = /^c~(.*)$/.exec(x))) return r.logs.some((l) => norm(l).indexOf(norm(tr(m[1]))) >= 0);
    if ((m = /^cn=(\d+)$/.exec(x))) return r.logs.length === +m[1];
    if ((m = /^e~(.*)$/.exec(x))) return r.errs.some((l) => l.indexOf(m[1]) >= 0) || (r.kind === 'ov' && String(r.b.overlay).indexOf(m[1]) >= 0);
    if ((m = /^w~(.*)$/.exec(x))) return r.warns.some((l) => l.indexOf(m[1]) >= 0);
    if ((m = /^n:(\w+)=(\d+)$/.exec(x))) return r.kind === 'ok' && countTag(r.b.tree, m[1]) === +m[2];
    if ((m = /^t=(.*)$/.exec(x))) return r.title === tr(m[1]);
    if ((m = /^h~(.*)$/.exec(x))) return r.kind === 'ok' && r.html.indexOf(tr(m[1])) >= 0;
    if ((m = /^h!~(.*)$/.exec(x))) return r.html.indexOf(tr(m[1])) < 0;
    if ((m = /^s~(.*)$/.exec(x))) return r.kind === 'ok' && r.css.replace(/\s+/g, ' ').indexOf(m[1]) >= 0;
    if ((m = /^s!~(.*)$/.exec(x))) return r.css.replace(/\s+/g, ' ').indexOf(m[1]) < 0;
    if ((m = /^r=(\d+)$/.exec(x))) return r.reloads === +m[1];
    throw new Error('нет условия ' + x);
  });
}

// ── файлы вопроса на языке L ──
const asLines = (v) => (Array.isArray(v) ? v.slice() : String(v).replace(/^\n+|\s+$/g, '').split('\n'));
function filesOf(q, L, fill) {
  const src = q.files || { 'App.jsx': q.code };
  const out = {};
  Object.keys(src).forEach((k) => {
    let lines = asLines(src[k]);
    if (fill != null) lines = lines.map((l) => l.split('___').join(fill));
    if (L !== 'uz' && /\.jsx?$/.test(k) && !/i18n\.js$/.test(k)) lines = lines.map((l) => E.rxTrCode(l, L));
    out[k] = lines;
  });
  return out;
}
function shownOf(q, files) {
  const keys = q.show ? [].concat(q.show) : [files['App.jsx'] ? 'App.jsx' : Object.keys(files)[0]];
  const lines = [];
  keys.forEach((k, i) => { if (i) lines.push('', '// ' + k); lines.push(...files[k]); });
  return { file: keys[0].split('/').pop(), lines };
}

// ── форма вопроса ──
const LANGS = ['uz', 'ru', 'en'];
const PRAISE = { uz: /^Barakalla/i, ru: /^Молодец/i, en: /^Well done/i };
function form(q, errs) {
  const e = (m) => errs.push(q.id + ': ' + m);
  if (q.ptype !== 'React') e('ptype');
  if (!(q.correct >= 0 && q.correct <= 3)) e('correct');
  for (const L of LANGS) {
    const T = q[L]; if (!T) { e('нет ' + L); continue; }
    for (const k of ['q', 'ok', 'hint', 'alt']) if (!T[k]) e(L + '.' + k);
    if (T.ok && PRAISE[L].test(T.ok)) e(L + '.ok начинается словом плашки');
    if (L === 'uz') { const s = JSON.stringify(T) + JSON.stringify(q.opts || ''); if (/[‘’ʻʼ]/.test(s)) e('uz: апостроф не ASCII'); if (/xato/i.test(T.ok || '')) e('uz.ok: «xato»'); }
  }
}

// ── прогон всех вопросов ──
const arg = process.argv[2] || 'all';
const txtAt = process.argv.indexOf('--txt'); const txt = txtAt > 0 ? process.argv[txtAt + 1] : null;
const topics = await courseTopics('react');
const realPath = join(here, 'react/real.json');
const real = existsSync(realPath) ? JSON.parse(readFileSync(realPath, 'utf8')) : {};
const errs = []; const dump = [];
let nq = 0;
for (const t of topics) {
  const f = join(here, 'react', 't' + String(t.seq).padStart(2, '0') + '.jsx');
  if (!existsSync(f) || !(arg === 'all' || arg.split(',').map(Number).includes(t.seq))) continue;
  const { QS } = new Function(readFileSync(f, 'utf8') + '\nreturn { SLUG, QS };')();
  if (QS.length !== 5) errs.push(t.base + ': вопросов не 5');
  const letters = {}; QS.forEach((q) => { letters[q.correct] = (letters[q.correct] || 0) + 1; });
  if (Object.values(letters).some((n) => n > 2)) errs.push(t.base + ': одна буква верного чаще двух раз');
  QS.forEach((q, i) => {
    nq += 1;
    const id = 'react-' + t.base + 't' + (i + 1);
    if (q.id !== id) errs.push(q.id + ': id должен быть ' + id);
    if (q.target !== 'react-' + t.base) errs.push(q.id + ': target');
    form(q, errs);
    const e = (m) => errs.push(q.id + ': ' + m);
    const out = {};
    const runs = {};
    for (const L of LANGS) {
      const o = {};
      const LT = q.raw ? 'uz' : L;   // raw: сайт и код на узбекском во всех языках (тема — сами языки сайта, как в Уроке 24)
      // варианты на языке теста: общие opts переводит переводчик движка (код — как строки кода, текст — как страница)
      const opts = q[L].opts || (q.opts ? (L === 'uz' || q.noTr || q.raw ? q.opts : q.opts.map((x) => (q.mono ? E.rxTrCode(x, L) : E.rxTr(x, L)))) : null);
      if (!opts || opts.length !== 4 || new Set(opts).size !== 4) e(L + ': 4 разных варианта');
      if (!q[L].opts && q.opts && L !== 'uz') o.opts = opts;
      if (!q[L].opts && q.opts && L !== 'uz' && !q.noTr && !q.raw && opts.some((x) => /[A-Za-z]'[a-z]/.test(x.replace(/"[^"]*"/g, '')) || /\b(oq|ekran|bo'sh|chiqadi|hech|narsa|yo'q|bilan|emas)\b/i.test(x))) e(L + ': варианты после перевода похожи на узбекские — дай ' + L + '.opts: ' + JSON.stringify(opts));
      if (q.term) { o.file = 'bash'; o.code = asLines(q.term).map((l) => (LT === 'uz' ? l : E.rxTrCode(l, LT))).join('\n'); }
      else if (q.json) { const r = E.apiGet(q.json); o.file = q.json.split('/')[0] + '.json'; o.code = r.text; }
      if ((q.term || q.json) && q.hl) { const ls = o.code.split('\n'); o.mark = ls.map((l, k) => (q.hl.some((h) => l.indexOf(h) >= 0) ? k + 1 : 0)).filter(Boolean); if (!o.mark.length) e(L + ': hl не найден'); }
      if (q.files || q.code) {
        const isFill = q.chk && q.chk.mode === 'fill';
        // картинка: fill — страница верного варианта (или q.snap — показать, что было до правки)
        const files = filesOf(q, LT, q.snap != null ? q.snap : isFill && (q.page !== 'none' || (q.con && q.con !== 'none')) ? (q.opts || q.uz.opts)[q.correct] : null);
        const shownFiles = filesOf(q, LT, null);
        const sh = shownOf(q, shownFiles);
        o.file = sh.file; o.code = sh.lines.join('\n');
        if (q.hl) o.mark = sh.lines.map((l, k) => (q.hl.some((h) => l.indexOf(LT === 'uz' ? h : E.rxTrCode(h, LT)) >= 0) ? k + 1 : 0)).filter(Boolean);
        if (q.hl) q.hl.forEach((h) => { if (!sh.lines.some((l) => l.indexOf(LT === 'uz' ? h : E.rxTrCode(h, LT)) >= 0)) e(L + ': hl не найден в коде: ' + JSON.stringify(h)); });
        // В окне — нужный кусок файла (19.12.2026: на ноутбуке 1280×720 под картинку ~150 px — длинный файл мельчал, окно страницы
        // пряталось): без import и export default в начале и конце (если их не выделяют), длиннее VMAX строк — окно у выделенных
        // строк от начала их функции; номера строк настоящие (from), на весь экран — файл целиком (full). q.view — [начало, конец] вручную.
        {
          const ls = sh.lines; const mk = o.mark || []; const VMAX = q.vmax || (q.page === 'none' ? 12 : 10);   // со страницей — до 10 строк (как в тестах JS): на 360×640 иначе прячется окно страницы
          const at = (x) => ls.findIndex((l) => l.indexOf(LT === 'uz' ? x : E.rxTrCode(x, LT)) >= 0);
          let a = 0; let b = ls.length - 1;
          if (q.view) { a = Math.max(0, at(q.view[0])); if (q.view[1]) b = Math.max(a, at(q.view[1])); }
          else {
            while (b > 0 && (/^export default \w+;$/.test(ls[b].trim()) || !ls[b].trim()) && mk.indexOf(b + 1) < 0) b--;
            let a2 = 0; while (a2 < b && (/^import /.test(ls[a2]) || !ls[a2].trim())) a2++;
            if (!mk.some((m) => m - 1 < a2)) a = a2;
            if (b - a + 1 > VMAX && mk.length) {
              const lo = Math.min(...mk) - 1; const hi = Math.max(...mk) - 1;
              if (hi - lo + 1 <= VMAX) {
                let st = lo; for (let k = lo; k >= a; k -= 1) if (/^\s*(export default )?function |^const \w+ = styled/.test(ls[k])) { st = k; break; }
                if (hi - st + 1 > VMAX) st = Math.max(a, hi - VMAX + 1);   // все выделенные строки — в окне
                a = st; b = Math.min(b, st + VMAX - 1);
              }
            }
          }
          if (a > 0 || b < ls.length - 1) { o.from = a + 1; o.full = ls.join('\n'); o.code = ls.slice(a, b + 1).join('\n'); }
          if (mk.some((m) => m - 1 < a || m - 1 > b)) e(L + ': выделенная строка вне окна кода');
        }
        if (q.page !== 'none' || (q.con && q.con !== 'none') || q.chk) {
          let r;
          try { r = run(files, q, LT); } catch (err) { e(L + ': прогон упал: ' + err.message); continue; }
          runs[L] = r;
          if (q.page !== 'none') { o.html = r.html; o.css = r.css; o.title = r.title; }
          if (q.page !== 'none' && (q.url || r.loc !== '/')) o.url = q.url || ('localhost:' + (q.prod ? '4173' : '5173') + r.loc);
          if (q.con !== 'none' && !(q.page === 'none' && !q.con)) o.con = conLines(r.con);   // без окна страницы консоль — только если её просили
        }
        // проверка ответа на этом языке
        if (q.chk && q.chk.mode === 'map') {
          const r = runs[L];
          if (r) {
            const hits = q.chk.map.map((p) => pred(p, r, LT));
            if (!hits[q.correct]) e(L + ': верное условие не выполнено (' + q.chk.map[q.correct] + '); страница «' + r.text.slice(0, 90) + '», консоль ' + JSON.stringify(r.logs.slice(0, 3)) + ', ' + r.kind + ' ' + JSON.stringify(r.errs.concat(r.warns).slice(0, 2).map((x) => x.slice(0, 90))));
            hits.forEach((h, j) => { if (h && j !== q.correct) e(L + ': условие варианта ' + 'ABCD'[j] + ' тоже выполнено'); });
          }
        }
        if (q.chk && (q.chk.mode === 'fill' || q.chk.mode === 'is')) {
          const variants = q.chk.mode === 'fill' ? (q.uz.opts || q.opts) : [null];
          variants.forEach((v, j) => {
            let r;
            try { r = q.chk.mode === 'is' ? runs[L] : run(filesOf(q, LT, v), q, LT); } catch (err) { e(L + ': вариант ' + 'ABCD'[j] + ' упал: ' + err.message); return; }
            if (!r) return;
            const h = pred(q.chk.want, r, LT);
            if (q.chk.mode === 'is' && !h) e(L + ': условие не выполнено (' + q.chk.want + '); страница «' + r.text.slice(0, 90) + '», консоль ' + JSON.stringify(r.logs.slice(0, 3)) + ', ' + r.kind + ' ' + JSON.stringify(r.errs.concat(r.warns).slice(0, 2).map((x) => x.slice(0, 90))));
            if (q.chk.mode === 'fill' && j === q.correct && !h) e(L + ': верный вариант не даёт нужного (' + q.chk.want + '); страница «' + r.text.slice(0, 90) + '», ' + r.kind + ' ' + JSON.stringify(r.errs.concat(r.warns).slice(0, 2).map((x) => x.slice(0, 90))));
            if (q.chk.mode === 'fill' && j !== q.correct && h) e(L + ': вариант ' + 'ABCD'[j] + ' тоже даёт нужное');
          });
        }
      }
      out[L] = o;
    }
    // на всех языках — одинаковый исход (страница / белый экран / плашка)
    if (runs.uz && runs.ru && runs.en && !(runs.uz.kind === runs.ru.kind && runs.uz.kind === runs.en.kind)) e('исход разный на языках: ' + runs.uz.kind + ' ' + runs.ru.kind + ' ' + runs.en.kind);
    real[q.id] = out;
    if (txt) {
      const o = q.uz.opts || q.opts;
      dump.push(`${q.id}  [верный ${'ABCD'[q.correct]}]  ${q.tag || ''}\n  ${q.uz.ctx || ''}\n  ${q.uz.q}\n` + o.map((x, j) => `   ${'ABCD'[j]}) ${x}`).join('\n') + `\n  ok: ${q.uz.ok}\n  hint: ${q.uz.hint}`
        + (out.uz.code ? '\n  код (' + out.uz.file + '):\n' + out.uz.code.split('\n').map((l) => '    | ' + l).join('\n') : '')
        + (runs.uz ? '\n  страница: ' + (runs.uz.kind === 'ok' ? runs.uz.text : runs.uz.kind) + '\n  консоль: ' + JSON.stringify(out.uz.con || []) : '') + '\n');
    }
  });
}
writeFileSync(realPath, JSON.stringify(real, null, 0).replace(/\},"react-/g, '},\n"react-') + '\n');
if (txt) writeFileSync(txt, dump.join('\n'));
console.log(errs.length ? errs.join('\n') : 'ok');
console.log('вопросов: ' + nq + ', ошибок: ' + errs.length);
process.exit(errs.length ? 1 : 0);
