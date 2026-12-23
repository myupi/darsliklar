// =============================================================================
// ДВИЖОК КУРСА REACT (tools/rxengine, начат к Уроку 3 «JSX», 15.12.2026). Решение — docs/resheniya-react/00-obshchee.md.
// Что умеет сейчас:
//   · rxParse(code) — разбор файла App.jsx: JSX после «return (» (элементы, атрибуты в кавычках и {…}, текст, пустой тег <>…</>);
//     ошибки — как у живого Vite 8.4.3 + @vitejs/plugin-react 6.3.1 (Oxc, сверено 15.12.2026): незакрытый тег — две ошибки
//     («Expected corresponding JSX closing tag for 'img'.» и «Unexpected token…» на «}» функции), соседние теги — одна
//     («Adjacent JSX elements must be wrapped in an enclosing tag.» с «Help: Did you want a JSX fragment `<>...</>`?»);
//   · oxcText(errs, code) — текст плашки в том же виде, что рисует Oxc (рамка ╭─[ … ]╯, «Opened here», «Expected `</img>`»);
//   · rxWarnings(tree) — предупреждения React 19 в консоли (console.error, в Chrome красные): «Invalid DOM property `class`.
//     Did you mean `className`?» (так же для classname, ClassName, for → htmlFor; class-name React пропускает молча);
//   · RxPage — дерево рисует React урока (React.createElement), CSS страницы — в своей области .rx-pg (стили браузера по
//     умолчанию: пустые App.css и index.css дают шрифт Times); class React 19 ставит — стиль работает, classname — нет;
//   · ViteOverlay, RxDev (Elements / Console), RxEditor (VS Code с подсветкой JSX, полем в строке, нажатием строки), RxChrome.
//   · с Урока 4 — выражения {…} (rxEval, ядро tools/jsengine); с Урока 5 — компоненты: rxFuncs / rxParse по функциям файла,
//     rxExpand (тег с большой буквы → дерево функции; нет функции — ReferenceError; строчный не-HTML тег — пустой элемент и
//     предупреждения React 19 «incorrect casing» / «unrecognized in this browser»; без return — пусто), узел comp в дереве;
//   · с Урока 6 — проект из нескольких файлов: rxProject({ 'App.jsx': …, 'components/HeroCard.jsx': … }) — import / export как у
//     Vite 8 + React 19 (сверено 15.12.2026): путь ищется от src/ с «./», .jsx / .js подставляются, регистр букв на компьютере
//     не важен (флаг caseOff — на сервере Linux не найдётся); нет файла — плашка import-analysis «Failed to resolve import …»;
//     нет нужного export — SyntaxError браузера «does not provide an export named …», страница белая; экспорт по умолчанию без такого имени —
//     ReferenceError при загрузке модуля; экспорт по умолчанию вида X() — «Element type is invalid … got: <div />»; RxFiles — проводник.
//   · с Урока 13 — useState (rxEval / rxClick / rxBuild): хранилище состояния по экземплярам компонентов (ключ «id:номер хука»),
//     деструктуризация «const [a, b] = …» (перезапись строки, номера строк те же), нажатия без перерисовки помнят замыкания
//     (программа повторяется с прошлыми нажатиями), set — перерисовка (новая сборка b.click(…).next), вкладка Components.
// Дальше: useEffect и др. хуки — поверх tools/jsengine.
// =============================================================================
const RX_FILE = 'src/App.jsx';
const RX_VOID = { img: 1, input: 1, br: 1, hr: 1, meta: 1, link: 1 };
const rxSvg = (s) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
// Картинки из public/ (в коде — имена файлов, на странице — свои рисунки SVG).
const RX_IMG = {
  'kodi.png': rxSvg('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#FA4F28"/><circle cx="20" cy="21" r="11" fill="#fff"/><circle cx="16" cy="19.5" r="1.8" fill="#2A2E40"/><circle cx="24" cy="19.5" r="1.8" fill="#2A2E40"/><path d="M15.5 24.5q4.5 3.6 9 0" fill="none" stroke="#2A2E40" stroke-width="1.8" stroke-linecap="round"/><path d="M11 15q9-9 18 0" fill="none" stroke="#2A2E40" stroke-width="3" stroke-linecap="round"/></svg>'),
  'robo.png': rxSvg('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#7B5CD6"/><line x1="20" y1="8" x2="20" y2="12" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="7.5" r="2" fill="#fff"/><rect x="10" y="12" width="20" height="16" rx="4" fill="#fff"/><circle cx="16" cy="19" r="2.2" fill="#7B5CD6"/><circle cx="24" cy="19" r="2.2" fill="#7B5CD6"/><rect x="15" y="24" width="10" height="1.8" rx=".9" fill="#7B5CD6"/><rect x="13" y="29" width="14" height="4" rx="2" fill="#fff"/></svg>'),
  'zap.png': rxSvg('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#F2B600"/><path d="M22.5 7L12 22h7l-2 11 11-16h-7z" fill="#fff" stroke="#3C2E00" stroke-width="1.4" stroke-linejoin="round"/></svg>')
};
// С Урока 4 пути картинок — с «/» в начале (public/), как решено для всего курса.
// С Урока 17 — ещё два героя массива: Bulut (облако) и Shamol (ветер).
RX_IMG['bulut.png'] = rxSvg('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#38BDF8"/><path d="M12 27h16a5 5 0 0 0 0-10 7 7 0 0 0-13-2 5 5 0 0 0-3 12z" fill="#fff"/><circle cx="17" cy="21" r="1.6" fill="#0C4A6E"/><circle cx="23" cy="21" r="1.6" fill="#0C4A6E"/></svg>');
RX_IMG['shamol.png'] = rxSvg('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#14B8A6"/><path d="M9 15h15a4 4 0 1 0-4-4M9 21h21a4 4 0 1 1-4 4M9 27h11" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>');
Object.keys(RX_IMG).forEach((k) => { RX_IMG['/' + k] = RX_IMG[k]; });

// ── Разбор ───────────────────────────────────────────────────────────────────
function rxPosOf(src) {
  const st = [0];
  for (let i = 0; i < src.length; i++) if (src[i] === '\n') st.push(i + 1);
  return (i) => { let lo = 0, hi = st.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (st[m] <= i) lo = m; else hi = m - 1; } return { l: lo + 1, c: i - st[lo] + 1 }; };
}
// Текст JSX по правилам Babel / Oxc: строки обрезаются по краям (кроме внешних краёв), пустые выпадают, остальные — через пробел.
function rxText(raw) {
  const ls = raw.split(/\r\n|\n|\r/);
  if (ls.length === 1) return /\S/.test(raw) ? raw : '';
  let out = '';
  ls.forEach((ln, i) => {
    let s = ln;
    if (i > 0) s = s.replace(/^[ \t]+/, '');
    if (i < ls.length - 1) s = s.replace(/[ \t]+$/, '');
    if (s) out += (out ? ' ' : '') + s;
  });
  return out;
}
// Конец выражения { … }: первая «}». Если выражение само начинается с «{» ({{children}}, с Урока 8) — по глубине скобок.
// Конец шаблонной строки `…${…}…` от открывающей «`» в i (с Урока 23: to={`/hero/${hero.id}`}); -1 — не закрыта.
function rxTplEnd(code, i) {
  for (let j = i + 1; j < code.length; j++) {
    const c = code[j];
    if (c === '\\') { j++; continue; }
    if (c === '`') return j;
    if (c === '$' && code[j + 1] === '{') {
      let d = 0, k = j + 1;
      for (; k < code.length; k++) {
        const ch = code[k];
        if (ch === '"' || ch === "'") { const e = code.indexOf(ch, k + 1); if (e < 0) return -1; k = e; continue; }
        if (ch === '`') { const e = rxTplEnd(code, k); if (e < 0) return -1; k = e; continue; }
        if (ch === '{') d++;
        else if (ch === '}') { d--; if (!d) break; }
      }
      if (k >= code.length) return -1;
      j = k;
    }
  }
  return -1;
}
function rxClose(code, p) {
  const deep = () => {
    let d = 0;
    for (let i = p; i < code.length; i++) {
      const ch = code[i];
      if (ch === '"' || ch === "'") { const e = code.indexOf(ch, i + 1); if (e < 0) return -1; i = e; continue; }
      if (ch === '`') { const e = rxTplEnd(code, i); if (e < 0) return -1; i = e; continue; }
      if (ch === '{') d++;
      else if (ch === '}') { d--; if (!d) return i; }
    }
    return -1;
  };
  let q = p + 1; while (q < code.length && /[ \t]/.test(code[q])) q++;
  if (code[q] !== '{') {
    const e0 = code.indexOf('}', p);
    const sg = e0 > 0 ? code.slice(p + 1, e0) : '';
    // Функция с телом в { } (с Урока 12): «() => { … }», «function () { … }» — конец по глубине скобок.
    // Шаблонная строка с ${…} (с Урока 23) — тоже: первая «}» стоит внутри неё; так же «}» внутри "…" ("/hero/${hero.id}").
    const odd = (c) => sg.split(c).length % 2 === 0;
    if (e0 > 0 && sg.indexOf('`') < 0 && !(/=>|\bfunction\b/.test(sg) && sg.indexOf('{') >= 0) && (odd('"') || odd("'"))) { const e1 = deep(); return e1 >= 0 ? e1 : e0; }
    if (!(e0 > 0 && ((/=>|\bfunction\b/.test(sg) && sg.indexOf('{') >= 0) || sg.indexOf('`') >= 0))) return e0;
  }
  return deep();
}
// JSX от позиции p0 (после «return (» — paren: ждём «)», после «return» в той же строке — нет). fnEnd — строка «}» функции:
// туда Oxc ставит вторую ошибку незакрытого тега.
function rxJsx(code, p0, paren, fnEnd) {
  const at = rxPosOf(code);
  let p = p0;
  const n = code.length;
  const ws = () => { while (p < n && /\s/.test(code[p])) p++; };
  const name = () => { const s = p; while (p < n && /[A-Za-z0-9_.:$-]/.test(code[p])) p++; return code.slice(s, p); };   // $ — props styled (с Урока 17)
  const stop = (o) => { const e = new Error('rx'); e.rx = o; throw e; };
  const el = () => {
    const open = p; p++;
    if (code[p] === '>') { p++; return { t: 'frag', kids: kidsOf('', open + 1), pos: open }; }
    const ns = p; const tag = name();
    if (!tag) stop({ k: 'token', at: p });
    const attrs = [];
    for (;;) {
      ws();
      if (code[p] === '/' && code[p + 1] === '>') { p += 2; return { t: 'el', tag, attrs, kids: [], pos: open, npos: ns, self: true, l: at(open).l }; }
      if (code[p] === '>') { p++; break; }
      const as = p;
      // {name}="…" — Oxc ждёт разворот {...obj}: «Expected `...` but found `Identifier`» (сверено с живым Vite, Урок 7).
      if (code[p] === '{' && /[A-Za-z_$]/.test(code[p + 1] || '')) { let q = p + 1; while (q < n && /[\w$]/.test(code[q])) q++; stop({ k: 'spread', at: p + 1, len: q - p - 1 }); }
      const an = name();
      if (!an) stop({ k: 'token', at: p });
      let v = true;
      ws();
      if (code[p] === '=') {
        p++; ws();
        if (code[p] === '"' || code[p] === "'") { const e = code.indexOf(code[p], p + 1); if (e < 0) stop({ k: 'token', at: p }); v = code.slice(p + 1, e); p = e + 1; }
        else if (code[p] === '{') { const e = rxClose(code, p); if (e < 0) stop({ k: 'token', at: p }); const oe = rxAttrErr(code, p, e, at); if (oe) stop({ k: 'obj', err: oe }); v = { expr: code.slice(p + 1, e).trim(), l: at(p).l }; p = e + 1; }
        else { const mw = /^[A-Za-z_$][\w$]*/.exec(code.slice(p)); stop({ k: 'token', at: p, len: mw ? mw[0].length : 1 }); }   // имя без { } — Oxc метит всё слово (с Урока 12)
      }
      attrs.push({ name: an, value: v, pos: as });
    }
    return { t: 'el', tag, attrs, kids: kidsOf(tag, ns), pos: open, npos: ns, l: at(open).l };
  };
  // Выражение-ребёнок { … } (с Урока 15): теги внутри («shart && <p/>», «a ? <A /> : <B />») — свои деревья jsx,
  // в тексте выражения на их месте метки "⟦rxJk⟧". Ошибки Oxc (сверено с живым Vite 8, 16.12.2026): if и т. п. первым словом —
  // «Unexpected token»; «:» без «?» (в том числе после «??») — «Expected `}` but found `:`»; «?» без «:» —
  // «Expected `:` but found `}`» или «… found `else`» с пометкой «Conditional starts here».
  const exprAt = () => {
    const open = p; p++;
    let out = '', d = 0, last = '', first = true;
    const jsx = [], qs = [];
    const exErr = (err) => stop({ k: 'obj', err });
    const mk1 = (k, len, label) => Object.assign(at(k), { len, label });
    for (;;) {
      if (p >= n) stop({ k: 'eof', at: n - 1 });
      const ch = code[p];
      if (ch === '/' && code[p + 1] === '*') { const e = code.indexOf('*/', p + 2); if (e < 0) stop({ k: 'token', at: p }); out += code.slice(p, e + 2); p = e + 2; continue; }
      if (ch === '/' && code[p + 1] === '/') { let e = p; while (e < n && code[e] !== '\n') e++; p = e; continue; }
      if (ch === '"' || ch === "'") {
        let e = p + 1;
        while (e < n && code[e] !== ch && code[e] !== '\n') { if (code[e] === '\\') e++; e++; }
        if (code[e] !== ch) stop({ k: 'token', at: p });
        out += code.slice(p, e + 1); p = e + 1; last = ch; first = false; continue;
      }
      if (ch === '`') {
        let e = p + 1, dd = 0;
        for (; e < n; e++) { if (code[e] === '\\') { e++; continue; } if (code[e] === '$' && code[e + 1] === '{') { dd++; e++; } else if (code[e] === '}' && dd) dd--; else if (code[e] === '`' && !dd) break; }
        if (e >= n) stop({ k: 'token', at: p });
        out += code.slice(p, e + 1); p = e + 1; last = '`'; first = false; continue;
      }
      if (ch === '<' && /[A-Za-z>]/.test(code[p + 1] || '') && (last === '' || last === '=>' || /^[(?:&|,=!{[]$/.test(last))) {
        const t = el();
        // Внутри функции (map, стрелка) тег считается много раз с разными данными — объектом в программе (с Урока 16).
        if (/=>|\bfunction\b/.test(out)) { out += rxObjCode(t); last = ')'; first = false; continue; }
        out += JSON.stringify('⟦rxJ' + jsx.length + '⟧'); jsx.push(t); last = ')'; first = false; continue;
      }
      if (/[A-Za-z_$]/.test(ch)) {
        let e = p; while (e < n && /[\w$]/.test(code[e])) e++;
        const w = code.slice(p, e);
        if (!d && first && /^(if|for|while|switch|do|else)$/.test(w)) exErr({ msg: 'Unexpected token', loc: at(p), marks: [mk1(p, w.length, '')] });
        if (!d && w === 'else' && qs.length) exErr({ msg: 'Expected `:` but found `else`', loc: at(p), marks: [mk1(qs[qs.length - 1], 1, 'Conditional starts here'), mk1(p, 4, '`:` expected')] });
        out += w; p = e; last = w === 'return' ? '(' : 'a'; first = false; continue;
      }
      if (ch === '{' || ch === '(' || ch === '[') d++;
      else if (ch === ')' || ch === ']') d--;
      else if (ch === '}') { if (!d) { p++; break; } d--; }
      if (!d && ch === '?') {
        if (code[p + 1] === '?' || (code[p + 1] === '.' && !/\d/.test(code[p + 2] || ''))) { out += code.slice(p, p + 2); p += 2; last = code[p - 1] === '?' ? '?' : '.'; first = false; continue; }
        qs.push(p);
      } else if (!d && ch === ':') {
        if (!qs.length) exErr({ msg: 'Expected `}` but found `:`', loc: at(p), marks: [mk1(p, 1, '`}` expected')] });
        qs.pop();
      }
      out += ch;
      if (!/\s/.test(ch)) { last = ch === '>' && code[p - 1] === '=' ? '=>' : ch; first = false; }
      p++;
    }
    if (qs.length) { const c = p - 1; exErr({ msg: 'Expected `:` but found `}`', loc: at(c), marks: [mk1(qs[qs.length - 1], 1, 'Conditional starts here'), mk1(c, 1, '`:` expected')] }); }
    const nd = { t: 'expr', expr: out.trim(), l: at(open).l };
    if (jsx.length) nd.jsx = jsx;
    return nd;
  };
  const kidsOf = (tag, ns) => {
    const kids = [];
    for (;;) {
      if (p >= n) stop({ k: 'eof', at: n - 1 });
      if (code[p] === '<' && code[p + 1] === '/') {
        p += 2; const cs = p; const cn = name(); ws();
        if (code[p] !== '>') stop({ k: 'token', at: p });
        p++;
        if (cn !== tag) stop({ k: 'close', tag, open: ns, close: cs, cn });
        return kids;
      }
      if (code[p] === '<') { kids.push(el()); continue; }
      if (code[p] === '{') { kids.push(exprAt()); continue; }
      const s = p;
      while (p < n && code[p] !== '<' && code[p] !== '{') p++;
      const tx = rxText(code.slice(s, p));
      if (tx) kids.push({ t: 'text', v: tx });
    }
  };
  try {
    ws();
    if (code[p] !== '<') stop({ k: 'token', at: p });
    const tree = el();
    if (!paren) return { ok: true, tree, errors: [], end: p };
    ws();
    if (code[p] === '<') {
      const a = at(p);
      return { ok: false, tree: null, errors: [{ msg: 'Adjacent JSX elements must be wrapped in an enclosing tag.', loc: a, marks: [{ l: a.l, c: a.c, len: 1, label: '' }], help: 'Did you want a JSX fragment `<>...</>`?' }] };
    }
    if (code[p] !== ')') stop({ k: 'token', at: p });
    return { ok: true, tree, errors: [] };
  } catch (e) {
    if (!e.rx) throw e;
    const x = e.rx;
    if (x.k === 'close') {
      const o = at(x.open), c = at(x.close), f = fnEnd;
      return { ok: false, tree: null, errors: [
        { msg: "Expected corresponding JSX closing tag for '" + x.tag + "'.", loc: c, marks: [{ l: o.l, c: o.c, len: x.tag.length, label: 'Opened here' }, { l: c.l, c: c.c, len: Math.max(1, x.cn.length), label: 'Expected `</' + x.tag + '>`' }] },
        { msg: "Unexpected token. Did you mean `{'}'}` or `&rbrace;`?", loc: f, marks: [{ l: f.l, c: f.c, len: 0, label: '' }] }
      ] };
    }
    if (x.k === 'obj') return { ok: false, tree: null, errors: [x.err] };
    const a = at(Math.min(x.at, n - 1));
    if (x.k === 'spread') return { ok: false, tree: null, errors: [{ msg: 'Expected `...` but found `Identifier`', loc: a, marks: [{ l: a.l, c: a.c, len: x.len, label: '`...` expected' }] }] };
    return { ok: false, tree: null, errors: [{ msg: 'Unexpected token', loc: a, marks: [{ l: a.l, c: a.c, len: x.len || 1, label: '' }] }] };
  }
}
// ── Тег как значение (с Урока 16) ───────────────────────────────────────────
// Тег внутри функции (стрелка в map, function toLi) в программе ядра JS — объект { __rx: тег, a: атрибуты, c: дети }
// ("" — пустой тег <>): так функция возвращает новый тег на каждый вызов со своими данными. После прогона объекты
// становятся узлами страницы (rxJsxNodes), key — у узла. Компоненты в таком теге (с большой буквы) пока не рисуются.
function rxObjCode(nd) {
  if (!nd) return 'undefined';
  if (nd.t === 'text') return JSON.stringify(nd.v);
  if (nd.t === 'expr') {
    let x = nd.expr || 'undefined';
    if (nd.jsx) x = x.replace(/"⟦rxJ(\d+)⟧"/g, (m, k) => rxObjCode(nd.jsx[+k]));
    return '(' + x + ')';
  }
  const a = (nd.attrs || []).map((at) => JSON.stringify(at.name) + ': ' + (typeof at.value === 'string' ? JSON.stringify(at.value) : at.value === true ? 'true' : '(' + rxJsxCode(at.value.expr || 'undefined') + ')'));
  return '({ __rx: ' + JSON.stringify(nd.t === 'frag' ? '' : nd.tag) + ', a: { ' + a.join(', ') + ' }, c: [' + (nd.kids || []).map(rxObjCode).join(', ') + '] })';
}
// JSX в коде объявлений (функция toLi в компоненте) — объектами; строк столько же, ошибки на своих строках.
// Тег начинается после ( ? : & | , = ! { [ ; return =>; иначе «<» — сравнение.
function rxJsxCode(src) {
  src = String(src);
  if (src.indexOf('<') < 0) return src;
  let out = '', p = 0, last = '';
  const n = src.length;
  while (p < n) {
    const ch = src[p];
    if (ch === '/' && src[p + 1] === '/') { let e = p; while (e < n && src[e] !== '\n') e++; out += src.slice(p, e); p = e; continue; }
    if (ch === '/' && src[p + 1] === '*') { const e = src.indexOf('*/', p + 2); const q = e < 0 ? n : e + 2; out += src.slice(p, q); p = q; continue; }
    if (ch === '"' || ch === "'") { let e = p + 1; while (e < n && src[e] !== ch && src[e] !== '\n') { if (src[e] === '\\') e++; e++; } out += src.slice(p, e + 1); p = e + 1; last = ch; continue; }
    if (ch === '`') { let e = p + 1, dd = 0; for (; e < n; e++) { if (src[e] === '\\') { e++; continue; } if (src[e] === '$' && src[e + 1] === '{') { dd++; e++; } else if (src[e] === '}' && dd) dd--; else if (src[e] === '`' && !dd) break; } out += src.slice(p, e + 1); p = e + 1; last = '`'; continue; }
    if (ch === '<' && /[A-Za-z>]/.test(src[p + 1] || '') && (last === '' || last === '=>' || last === 'return' || /^[(?:&|,=!{[;]$/.test(last))) {
      const r = rxJsx(src, p, false, { l: 1, c: 1 });
      if (r.ok && r.tree) { const seg = src.slice(p, r.end); out += rxObjCode(r.tree) + '\n'.repeat((seg.match(/\n/g) || []).length); p = r.end; last = ')'; continue; }
    }
    if (/[A-Za-z_$]/.test(ch)) { let e = p; while (e < n && /[\w$]/.test(src[e])) e++; const w = src.slice(p, e); out += w; p = e; last = w === 'return' ? 'return' : 'a'; continue; }
    out += ch;
    if (!/\s/.test(ch)) last = ch === '>' && src[p - 1] === '=' ? '=>' : ch;
    p++;
  }
  return out;
}
const rxIsJ = (o) => o != null && typeof o === 'object' && !Array.isArray(o) && '__rx' in o;
const rxHasJ = (v) => rxIsJ(v) || (Array.isArray(v) && v.some(rxHasJ));
// Объект (не тег и не функция) внутри массива или тега-значения — React: «Objects are not valid as a React child». → { o, par }.
function rxBadKid(v, par) {
  if (Array.isArray(v)) { for (const x of v) { const b = rxBadKid(x, par); if (b) return b; } return null; }
  if (rxIsJ(v)) { for (const x of v.c || []) { const b = rxBadKid(x, v.__rx || par); if (b) return b; } return null; }
  if (v != null && typeof v === 'object' && !rxIsFn(v)) return { o: v, par };
  return null;
}
// Значение → узлы: массив — пустой тег с arr (дети по порядку, у тега-элемента — key), строка и число — текст,
// true / false / null / undefined — ничего (как React 19).
function rxJsxNodes(v, own, path) {
  path = path || '';
  if (v == null || typeof v === 'boolean' || rxIsFn(v)) return [];
  if (typeof v === 'string' || typeof v === 'number') return [{ t: 'text', v: String(v) }];
  if (Array.isArray(v)) {
    const kids = [];
    v.forEach((x, i) => { const ns = rxJsxNodes(x, own, path + '[' + i + ']'); if (rxIsJ(x) && ns[0] && x.a && x.a.key != null) ns[0].key = String(x.a.key); kids.push(...ns); });
    return [{ t: 'frag', arr: true, own, kids }];
  }
  if (!rxIsJ(v)) return [];
  // Компонент (тег с большой буквы, с Урока 17): место для второго прохода — rxBuild ставит сюда его экземпляр с props
  // из значения (путь path от значения выражения), key в props не идёт.
  if (/^[A-Z]/.test(v.__rx)) {
    const a = v.a || {};
    const kt = (v.c || []).every((x) => typeof x === 'string' || typeof x === 'number') ? (v.c || []).join('') : null;
    return [{ t: 'dyn', name: v.__rx, path, attrs: Object.keys(a).filter((k) => k !== 'key'), text: kt, own }];
  }
  const a = v.a || {};
  const attrs = Object.keys(a).filter((k) => k !== 'key').map((k) => ({ name: k, value: typeof a[k] === 'string' ? a[k] : a[k] === true ? true : { expr: k, val: a[k] } }));
  const kids = [];
  (v.c || []).forEach((x, j) => kids.push(...rxJsxNodes(x, own, path + '.c[' + j + ']')));
  if (v.__rx === '') return [{ t: 'frag', own, kids }];
  return [{ t: 'el', tag: v.__rx, attrs, kids, own, dyn: true }];
}
// Глубина фигурных скобок в начале каждой строки (кавычки не считаются): return во вложенной функции — не конец объявлений
// (с Урока 16). Код ученика со скобкой без пары — прежнее правило (первая подходящая строка), чтобы ошибка осталась синтаксической.
function rxLineDepth(lines) {
  let d = 0;
  return lines.map((x) => {
    const d0 = d;
    let q = null;
    for (let i = 0; i < x.length; i++) {
      const ch = x[i];
      if (q) { if (ch === '\\') i++; else if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'" || ch === '`') { q = ch; continue; }
      if (ch === '/' && x[i + 1] === '/') break;
      if (ch === '{') d++;
      else if (ch === '}') d--;
    }
    return d0;
  });
}
// Ошибки Oxc в значении атрибута { … } (с Урока 10, style={{ … }}): объект без двоеточия или запятой, «font-size», «20px»,
// «=» вместо «:», одна пара скобок — как у живого Vite 8 (сверено 15.12.2026). Остальное — ядру JS (null — ошибки не нашли).
function rxAttrErr(code, s, e, at, uni) {
  let q = s + 1;
  // uni (с Урока 24, словари i18n.js): имя может быть и не латинским («buy: Купить» — ReferenceError, как у живого).
  const idS = uni ? /[A-Za-z_$\u00C0-\uFFFF]/ : /[A-Za-z_$]/, idP = uni ? /[\w$\u00C0-\uFFFF]/ : /[\w$]/;
  const ws = () => { while (q < e && /\s/.test(code[q])) q++; };
  const mk = (k, len, label) => Object.assign(at(k), { len, label });
  const err = (msg, k, len, label, op, help) => ({ msg, loc: at(k), marks: op != null ? [mk(op, 1, 'Opened here'), mk(k, len, label)] : [mk(k, len, label)], help });
  ws();
  // Стрелка без скобок «{=> …}» и «{() > …}» / «{() = > …}» (с Урока 12) — как Oxc.
  if (code.startsWith('=>', q)) return err('Unexpected token', q, 2, '');
  if (code[q] === '(') {
    let r = q + 1; while (r < e && /\s/.test(code[r])) r++;
    if (code[r] === ')') { const r1 = r + 1; let r2 = r1; while (r2 < e && /\s/.test(code[r2])) r2++; if (!code.startsWith('=>', r2)) return err('Empty parenthesized expression', q, r1 - q, ''); }
  }
  if (code[q] !== '{') {
    const m = /^([A-Za-z_$][\w$]*)\s*:/.exec(code.slice(q, e));
    return m ? err('Expected `}` but found `:`', q + m[0].length - 1, 1, '`}` expected') : null;
  }
  const OPS = ['===', '!==', '**', '==', '!=', '<=', '>=', '&&', '||', '??', '+', '-', '*', '/', '%', '<', '>'];
  const tok = () => {
    ws();
    const c = code[q];
    if (q >= e) return { k: 'end', s: q, len: 1, v: '' };
    if (idS.test(c)) { let r = q; while (r < e && idP.test(code[r])) r++; return { k: 'id', s: q, len: r - q, v: code.slice(q, r) }; }
    if (/\d/.test(c)) {
      let r = q; while (r < e && /[\d.]/.test(code[r])) r++;
      if (/[eE]/.test(code[r] || '') && /[+-]?\d/.test(code.slice(r + 1, r + 3))) { r++; if (/[+-]/.test(code[r])) r++; while (r < e && /\d/.test(code[r])) r++; }
      if (/[A-Za-z_$]/.test(code[r] || '')) { let t = r; while (t < e && /[\w$]/.test(code[t])) t++; return { k: 'badnum', s: r, len: t - r }; }
      return { k: 'num', s: q, len: r - q, v: code.slice(q, r) };
    }
    if (c === '"' || c === "'") { const r = code.indexOf(c, q + 1); if (r < 0 || r > e) return { k: 'bad', s: q, len: 1 }; return { k: 'str', s: q, len: r - q + 1 }; }
    if (c === '`') { let r = q + 1, d = 0; for (; r < e; r++) { if (code[r] === '$' && code[r + 1] === '{') { d++; r++; } else if (code[r] === '}' && d) d--; else if (code[r] === '`' && !d) break; } if (r >= e) return { k: 'bad', s: q, len: 1 }; return { k: 'tpl', s: q, len: r - q + 1 }; }
    const op = OPS.find((o) => code.startsWith(o, q));
    if (op) return { k: 'op', s: q, len: op.length, v: op };
    return { k: 'p', s: q, len: 1, v: c };
  };
  const kind = (t) => (t.k === 'id' ? 'Identifier' : t.k === 'num' ? 'decimal' : t.k === 'str' ? 'string' : t.k === 'tpl' ? 'template' : t.v);
  const take = (t) => { q = t.s + t.len; return t; };
  const skip = (open, close) => { let d = 0; for (; q < e; q++) { if (code[q] === open) d++; else if (code[q] === close && !--d) { q++; return true; } } return false; };
  // Значение: операнд (операция операнд)*. Ответ — { end } или ошибка; «?» и прочее редкое — без проверки ({ give: true }).
  const value = () => {
    for (;;) {
      let t = tok();
      while (t.k === 'op' && (t.v === '-' || t.v === '+') || t.k === 'p' && t.v === '!') { take(t); t = tok(); }
      if (t.k === 'badnum') return { e: err('Invalid characters after number', t.s, t.len, '') };
      if (t.k === 'bad') return { give: true };
      if (t.k === 'id' || t.k === 'num' || t.k === 'str' || t.k === 'tpl') {
        take(t);
        for (let after = q; ;) {
          const u = tok();
          if (u.k === 'p' && u.v === '.') { take(u); const w = tok(); if (w.k !== 'id') return { give: true }; take(w); }
          else if (u.k === 'p' && u.v === '(') { q = u.s; if (!skip('(', ')')) return { give: true }; }
          else if (u.k === 'p' && u.v === '[') { q = u.s; if (!skip('[', ']')) return { give: true }; }
          else { q = after; break; }
          after = q;
        }
      } else if (t.k === 'p' && (t.v === '(' || t.v === '[' || t.v === '{')) { q = t.s; if (!skip(t.v, t.v === '(' ? ')' : t.v === '[' ? ']' : '}')) return { give: true }; }
      else return { e: err('Unexpected token', t.s, 1, '') };
      const end = q;
      const u = tok();
      if (u.k === 'op') { take(u); continue; }
      if (u.k === 'p' && u.v === '?') return { give: true };
      q = end;
      return { end };
    }
  };
  const o = q; q++;
  for (;;) {
    let t = tok();
    if (t.k === 'p' && t.v === '}') { take(t); break; }
    if (t.k === 'id' || t.k === 'str' || t.k === 'num') take(t);
    else if (t.k === 'p' && t.v === '[' || t.k === 'bad' || t.k === 'end' || t.k === 'p' && t.v === '.') return null;
    else return err('Unexpected token', t.s, 1, '');
    const key = t;
    const u = tok();
    if (u.k === 'p' && u.v === ':') { take(u); const r = value(); if (r.e) return r.e; if (r.give) return null; }
    else if (u.k === 'p' && u.v === '=' && key.k === 'id') {
      take(u); const r = value(); if (r.e) return r.e; if (r.give) return null;
      return { msg: 'Invalid assignment in object literal', loc: at(key.s), marks: [mk(key.s, r.end - key.s, '')], help: "Did you mean to use a ':'? An '=' can only follow a property name when the containing object literal is part of a destructuring pattern." };
    }
    else if (!(u.k === 'p' && (u.v === ',' || u.v === '}') && key.k === 'id')) return err('Expected `,` or `}` but found `' + kind(u) + '`', u.s, u.len, '`,` or `}` expected', o);
    const w = tok();
    if (w.k === 'p' && w.v === ',') { take(w); continue; }
    if (w.k === 'p' && w.v === '}') continue;
    if (w.k === 'end' || w.k === 'bad') return null;
    return err('Expected `,` or `}` but found `' + kind(w) + '`', w.s, w.len, '`,` or `}` expected', o);
  }
  return null;
}
// Функции верхнего уровня файла «function Имя() {» … «}» (с Урока 5 — компоненты; с Урока 7 — с параметром: «function Имя(props) {»).
// Строка «}» без отступа — конец функции.
function rxFuncs(code) {
  const lines = code.split('\n');
  const offs = []; let o = 0;
  lines.forEach((l) => { offs.push(o); o += l.length + 1; });
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(?:export\s+(?:default\s+)?)?function\s+([A-Za-z_$][\w$]*)\s*(\((.*)\))?\s*\{\s*$/);
    if (!m) continue;
    let e = i + 1; while (e < lines.length && lines[e] !== '}') e++;
    const po = m[2] ? lines[i].indexOf('(', lines[i].indexOf(m[1]) + m[1].length) : -1;
    out.push({ name: m[1], param: (m[3] || '').trim(), praw: m[3] || '', pOff: offs[i] + po + 1, l: i + 1, end: Math.min(e + 1, lines.length), noParen: !m[2], br: offs[i] + lines[i].lastIndexOf('{'), s: offs[i] + lines[i].length + 1, e: e < lines.length ? offs[e] : code.length });
  }
  return out;
}
// Параметр функции (с Урока 8): пусто, имена через запятую или плоская короткая запись { a, b = 5 }.
// rxParamOf → { kind: 'none' | 'ids' | 'obj' | 'arr', items: [{ n, def }] }; rxParamErr — ошибка Oxc, как у живого Vite 8.
const RX_IDR = /^[A-Za-z_$][\w$]*$/;
function rxParamOf(p) {
  p = String(p || '').trim();
  if (!p) return { kind: 'none', items: [] };
  if (/^\[.*\]$/.test(p)) return { kind: 'arr', items: [] };
  if (p[0] === '{' && p[p.length - 1] === '}') {
    const items = p.slice(1, -1).split(',').map((x) => x.trim()).filter(Boolean).map((x) => { const q = x.indexOf('='); return q > 0 ? { n: x.slice(0, q).trim(), def: x.slice(q + 1).trim() } : { n: x }; });
    return { kind: 'obj', items };
  }
  return { kind: 'ids', items: p.split(',').map((x) => ({ n: x.trim() })) };
}
function rxParamErr(f, at) {
  const raw = f.praw || '';
  if (!raw.trim()) return null;
  const pos = (k) => at(f.pOff + k);
  const lead = raw.search(/\S/);
  const p = raw.trim();
  const opened = (ch, end) => {
    // «Expected `,` or `}` but found …»: Oxc отмечает открывшую скобку и место, где ждал запятую.
    const inner = raw.slice(lead + 1, end < 0 ? raw.length : end);
    const m = /([A-Za-z_$][\w$]*)\s+([A-Za-z_$][\w$]*)/.exec(inner.replace(/=[^,]*/g, (x) => ' '.repeat(x.length)));
    const cl = ch === '{' ? '}' : ')';
    if (m) { const k = lead + 1 + m.index + m[0].length - m[2].length; const a = pos(k); return { msg: 'Expected `,` or `' + cl + '` but found `Identifier`', loc: a, marks: [Object.assign(pos(lead), { len: 1, label: 'Opened here' }), Object.assign({}, a, { len: m[2].length, label: '`,` or `' + cl + '` expected' })] }; }
    return null;
  };
  if (p[0] === '{') {
    const end = raw.lastIndexOf('}');
    if (end < 0) { const a = pos(raw.length); return { msg: 'Expected `,` or `}` but found `)`', loc: a, marks: [Object.assign(pos(lead), { len: 1, label: 'Opened here' }), Object.assign({}, a, { len: 1, label: '`,` or `}` expected' })] }; }
    const o = opened('{', end);
    if (o) return o;
    const bad = rxParamOf(p).items.find((it) => !RX_IDR.test(it.n));
    if (bad) { const k = raw.indexOf(bad.n); const a = pos(k); return { msg: 'Unexpected token', loc: a, marks: [Object.assign({}, a, { len: 1, label: '' })] }; }
    return null;
  }
  if (p[0] === '[') return null;
  const items = p.split(',').map((x) => x.trim());
  if (items.every((x) => RX_IDR.test(x))) return null;
  const sp = /^([A-Za-z_$][\w$]*)\s+([A-Za-z_$][\w$]*)/.exec(p);
  if (sp) { const k = lead + sp[0].length - sp[2].length; const a = pos(k); return { msg: 'Expected `,` or `)` but found `Identifier`', loc: a, marks: [Object.assign(at(f.pOff - 1), { len: 1, label: 'Opened here' }), Object.assign({}, a, { len: sp[2].length, label: '`,` or `)` expected' })] }; }
  const k = lead + Math.max(0, p.search(/[^\w$\s,]/));
  const a = pos(k);
  return { msg: 'Unexpected token', loc: a, marks: [Object.assign({}, a, { len: 1, label: '' })] };
}
// Ранний return (с Урока 15): «return <…>;» и «return null;» внутри if на уровне компонента (не во вложенной функции) —
// другие деревья компонента. → [{ s, e, kind: 'jsx' | 'null', tree, l }] (s, e — позиции в code); ошибка JSX — [{ err }].
// Главный return — первый, что стоит в начале строки вне всех скобок; дальше не смотрим.
function rxEarly(code, f) {
  const out = [], st = [], end = f.e, fe = { l: f.end, c: 1 };
  const at = rxPosOf(code);
  let p = f.s;
  const semi = (e) => { let q = e; while (q < end && /[ \t]/.test(code[q])) q++; return code[q] === ';' ? q + 1 : e; };
  while (p < end) {
    const ch = code[p];
    if (ch === '"' || ch === "'" || ch === '`') { let e = p + 1; while (e < end && code[e] !== ch && code[e] !== '\n') { if (code[e] === '\\') e++; e++; } p = e + 1; continue; }
    if (ch === '/' && code[p + 1] === '/') { while (p < end && code[p] !== '\n') p++; continue; }
    if (ch === '{') { st.push(/\bfunction\b|=>/.test(code.slice(code.lastIndexOf('\n', p) + 1, p)) ? 'fn' : 'b'); p++; continue; }
    if (ch === '}') { st.pop(); p++; continue; }
    if (ch === 'r' && code.startsWith('return', p) && !/[\w$]/.test(code[p - 1] || '') && !/[\w$]/.test(code[p + 6] || '')) {
      const ls = code.lastIndexOf('\n', p) + 1;
      if (!st.length && !code.slice(ls, p).trim()) break;
      if (st.indexOf('fn') < 0) {
        let q = p + 6; while (q < end && /[ \t]/.test(code[q])) q++;
        if (code[q] === '<') {
          const r = rxJsx(code, q, false, fe);
          if (!r.ok) return [{ err: r.errors }];
          const e = semi(r.end);
          out.push({ s: p, e, kind: 'jsx', tree: r.tree, l: at(p).l });
          p = e; continue;
        }
        if (code.startsWith('null', q) && !/[\w$]/.test(code[q + 4] || '')) { const e = semi(q + 4); out.push({ s: p, e, kind: 'null', l: at(p).l }); p = e; continue; }
      }
      p += 6; continue;
    }
    p++;
  }
  return out;
}
// Файл целиком: { ok, tree (JSX функции App), comps: { Имя: { tree | null, l } }, errors }. Компонент без return или с «return»
// на отдельной строке (точка с запятой встаёт сама) возвращает undefined — React рисует пустоту.
// mod (с Урока 6) — файл компонента: App не нужен, comps — все функции файла.
function rxParse(code, mod) {
  const fns = rxFuncs(code);
  const app = fns.find((f) => f.name === 'App');
  if (!app && !mod) {
    const r0 = code.indexOf('return (');
    if (r0 < 0) return { ok: false, tree: null, errors: [] };
    const at = rxPosOf(code), lines = code.split('\n');
    let fe = at(code.length - 1);
    for (let i = at(r0).l; i < lines.length; i++) if (lines[i] === '}') { fe = { l: i + 1, c: 1 }; break; }
    return Object.assign({ comps: {} }, rxJsx(code, r0 + 'return ('.length, true, fe));
  }
  const at = rxPosOf(code);
  const bad = fns.find((f) => f.noParen);
  if (bad) {
    const a = at(bad.br);
    return { ok: false, tree: null, comps: {}, errors: [{ msg: 'Expected `(` but found `{`', loc: a, marks: [{ l: a.l, c: a.c, len: 1, label: '`(` expected' }] }] };
  }
  for (const f of fns) { const pe = rxParamErr(f, at); if (pe) return { ok: false, tree: null, comps: {}, errors: [pe] }; }
  const de = rxDeclErr(code, fns);
  if (de) return { ok: false, tree: null, comps: {}, errors: [de] };
  const comps = {};
  let tree = null;
  for (const f of fns) {
    // Ранние return (с Урока 15): для поиска главного return закрыты пробелами (c2), в объявлениях — метка «return ⟦rxRk⟧;» (c3).
    const ea = mod || f.name !== 'App' ? rxEarly(code, f) : [];
    if (ea.length && ea[0].err) return { ok: false, tree: null, comps: {}, errors: ea[0].err };
    let c2 = code, c3 = code, nR = ea.filter((x) => x.kind === 'jsx').length;
    for (let k = ea.length - 1; k >= 0; k--) {
      const x = ea[k], seg = code.slice(x.s, x.e);
      c2 = c2.slice(0, x.s) + seg.replace(/[^\n]/g, ' ') + c2.slice(x.e);
      c3 = c3.slice(0, x.s) + 'return ⟦rx' + (x.kind === 'jsx' ? 'R' + --nR : 'N') + '⟧;' + '\n'.repeat((seg.match(/\n/g) || []).length) + c3.slice(x.e);
    }
    const body = c2.slice(f.s, f.e);
    const fe = { l: f.end, c: 1 };
    let r = null;
    const rp = body.search(/return \(\s*$/m);
    const rl = body.search(/return[ \t]*</);
    // «retrun (» и т. п. вместо return: JS вызывает такую функцию — ReferenceError при отрисовке компонента.
    const cm = /^[ \t]*([A-Za-z_$][\w$]*)[ \t]*\([ \t]*$/m.exec(body);
    let call = null;
    if (rp >= 0) r = rxJsx(code, f.s + rp + 'return ('.length, true, fe);
    else if (cm && cm[1] !== 'return') { r = rxJsx(code, f.s + cm.index + cm[0].length, true, fe); if (r.ok) { call = { name: cm[1], l: at(f.s + cm.index + cm[0].search(/\S/)).l }; r = { ok: true, tree: null, errors: [] }; } }
    else if (rl >= 0) r = rxJsx(code, f.s + body.indexOf('<', rl), false, fe);
    else {
      const lt = body.indexOf('<');
      if (lt >= 0) { r = rxJsx(code, f.s + lt, false, fe); if (r.ok) r = { ok: true, tree: null, errors: [] }; }
      else r = { ok: true, tree: null, errors: [] };
    }
    if (!r.ok) return { ok: false, tree: null, comps: {}, errors: r.errors };
    if (f.name === 'App' && !mod) tree = r.tree;
    else {
      // Строки тела до return (с Урока 12): объявления компонента — функции-обработчики и коробки; считаются в его области.
      // До первой строки с return, JSX или «retrun (»; дальше — не объявления.
      const all = c3.split('\n').slice(f.l, f.end - 1);
      const cl = c2.split('\n').slice(f.l, f.end - 1), dp = rxLineDepth(cl);
      const cutRe = /^\s*(return\b|<|[A-Za-z_$][\w$]*\s*\(\s*$)/;
      let cut = cl.findIndex((x, i) => dp[i] <= 0 && cutRe.test(x));
      if (cut < 0) cut = cl.findIndex((x) => cutRe.test(x));
      const decl = cut < 0 ? [] : all.slice(0, cut);
      const alts = ea.filter((x) => x.kind === 'jsx').map((x) => x.tree);
      comps[f.name] = { tree: r.tree, l: f.l, call, param: f.param, decl: decl.some((x) => x.trim()) ? decl : null, declL: f.l + 1 };
      if (ea.length) Object.assign(comps[f.name], { alts, ret: true });
    }
  }
  if (mod) return { ok: true, tree: null, comps, errors: [] };
  if (!tree) return { ok: false, tree: null, comps, errors: [] };
  return { ok: true, tree, comps, errors: [] };
}
// Ошибки разбора в строках «const / let / var» тела функции (с Урока 23; сверено с Oxc живого Vite 8.4.3):
// «const { id = useParams();» — «Expected `,` or `}` but found `;`» с пометкой «Opened here»; лишняя «)» —
// «Expected a semicolon or an implicit semicolon after a statement, but found none» с Help. Верный код сюда не попадает.
function rxDeclErr(code, fns) {
  const lines = code.split('\n');
  // Позиции вне строк в кавычках (шаблон `…` — целиком).
  const plain = (x) => { const out = []; let q = null; for (let i = 0; i < x.length; i++) { const ch = x[i]; if (q) { if (ch === '\\') i++; else if (ch === q) q = null; continue; } if (ch === '"' || ch === "'" || ch === '`') { q = ch; continue; } if (ch === '/' && x[i + 1] === '/') break; out.push(i); } return out; };
  for (const f of fns) {
    for (let li = f.l; li < f.end - 1 && li < lines.length; li++) {
      const x = lines[li];
      const m = /^(\s*(?:const|let|var)\s*)\{/.exec(x);
      const ix = plain(x);
      if (m) {
        // Образец { a, b = 1 } до «}» или «=» после него.
        let i = m[1].length + 1, bad = -1;
        for (;;) {
          while (x[i] === ' ') i++;
          const id = /^[A-Za-z_$][\w$]*/.exec(x.slice(i));
          if (id) i += id[0].length;
          while (x[i] === ' ') i++;
          if (id && x[i] === '=') {
            let d = 0; i++;
            for (; i < x.length; i++) { const ch = x[i]; if ('([{'.includes(ch)) d++; else if (')]}'.includes(ch)) { if (!d) break; d--; } else if ((ch === ',' || ch === ';') && !d) break; }
          }
          while (x[i] === ' ') i++;
          if (x[i] === ',') { i++; continue; }
          if (x[i] === '}') break;
          bad = i;
          break;
        }
        if (bad >= 0 && bad < x.length) {
          const ch = x[bad];
          const tok = /[A-Za-z_$]/.test(ch) ? 'Identifier' : /\d/.test(ch) ? 'decimal' : ch === '"' || ch === "'" ? 'string' : ch;
          return { msg: 'Expected `,` or `}` but found `' + tok + '`', loc: { l: li + 1, c: bad + 1 }, marks: [{ l: li + 1, c: m[1].length + 1, len: 1, label: 'Opened here' }, { l: li + 1, c: bad + 1, len: 1, label: '`,` or `}` expected' }] };
        }
      }
      if (/^\s*(?:const|let|var)\b/.test(x)) {
        let d = 0;
        for (const i of ix) { const ch = x[i]; if (ch === '(') d++; else if (ch === ')') { d--; if (d < 0) return { msg: 'Expected a semicolon or an implicit semicolon after a statement, but found none', loc: { l: li + 1, c: i + 1 }, marks: [{ l: li + 1, c: i + 1, len: 0, label: '' }], help: 'Try inserting a semicolon here' }; } }
      }
    }
  }
  return null;
}
// Теги HTML, которые знает браузер (остальные строчные — «unrecognized in this browser»).
const RX_HTML = new Set('a abbr article aside audio b blockquote body br button canvas caption code dd details div dl dt em footer form h1 h2 h3 h4 h5 h6 head header hr html i iframe img input label legend li link main mark meta nav ol option p pre section select small span strong sub summary sup table tbody td textarea tfoot th thead title tr u ul video'.split(' '));
// Ещё теги, которые знает styled (domElements), кроме RX_HTML.
const RX_SC_TAGS = new Set('address area cite data datalist del dfn dialog embed fieldset figcaption figure ins kbd map menu meter object output picture progress q rp rt ruby s samp script source style template time track var wbr circle g line path polygon rect svg text'.split(' '));
// Компоненты в дерево: тег с большой буквы → узел comp с деревом функции; {Имя()} — тоже (работает, хоть так и не пишут).
// Нет такой функции — issues.miss (React: ReferenceError … is not defined). own — компонент, в JSX которого стоит узел.
// С Урока 7: каждый тег компонента — свой экземпляр (issues.scope: id, параметр функции, файл); выражения внутри считаются
// с его props, атрибуты тега — в области родителя.
// ── React Router (с Урока 22) ── Компоненты пакета разворачиваются сразу, по адресу issues.router.loc:
// Routes → дерево element подходящего Route (нет такого — пусто и «No routes matched location»), Link → <a href data-discover>.
// Ошибки — как у живого react-router 8.5.4 (сверено 16.12.2026): без BrowserRouter первой падает Link — TypeError «Cannot
// destructure property 'basename'…», без Link — Routes «useRoutes() may be used only…»; Route вне Routes — «A <Route> is only
// ever…»; не Route внутри Routes — «[Shop] is not a <Route> component…»; element={Shop} — «Functions are not valid as a React child».
const rxLitStr = (a) => { if (!a) return undefined; if (typeof a.value === 'string') return a.value; if (a.value === true) return true; const m = /^\s*(["'`])([^"'`]*)\1\s*$/.exec(a.value.expr || ''); return m ? m[2] : null; };
// Ссылка без «/» в начале (с Урока 23) — от маршрута, где она стоит (base): на /hero/kodi «hero/robo» — /hero/kodi/hero/robo.
const rxRouteTo = (to, base) => {
  const t = String(to);
  if (t.charAt(0) === '/') return t;
  const out = String(base || '/').split('/').filter(Boolean);
  t.split('/').forEach((x) => { if (x === '..') out.pop(); else if (x && x !== '.') out.push(x); });
  return '/' + out.join('/') + (/\/$/.test(t) && out.length ? '/' : '');
};
// Адрес в строке браузера: { } " < > ` и пробел Chrome кодирует (/hero/${hero.id} → /hero/$%7Bhero.id%7D).
const rxUrlPath = (p) => String(p).replace(/[{}"<>`\s]/g, (c) => encodeURIComponent(c));
const rxDec = (x) => { try { return decodeURIComponent(x); } catch (e) { return x; } };
// Совпадение маршрута с адресом (с Урока 23, как react-router 8.5.4): «:имя» — любой непустой кусок (в params — текст),
// «*» — всё остальное; регистр не важен, «/» в конце адреса — тоже. Ранг — как computeScore: обычный кусок 10, «:имя» 3,
// пустой 1, «*» −2; из подходящих берётся старший, при равенстве — первый.
function rxRouteMatch(path, loc) {
  if (path == null) return null;
  const p = '/' + String(path).replace(/^\/+/, '');
  const ps = p.split('/').filter(Boolean), ls = String(loc).split('/').filter(Boolean);
  const splat = ps.length && ps[ps.length - 1] === '*';
  const fix = splat ? ps.slice(0, -1) : ps;
  if (splat ? ls.length < fix.length : ls.length !== fix.length) return null;
  const params = {};
  for (let i = 0; i < fix.length; i++) {
    if (fix[i].charAt(0) === ':') params[fix[i].slice(1)] = rxDec(ls[i]);
    else if (fix[i].toLowerCase() !== rxDec(ls[i]).toLowerCase()) return null;
  }
  if (splat) params['*'] = ls.slice(fix.length).map(rxDec).join('/');
  const segs = p.split('/');
  const score = segs.length + (splat ? -2 : 0) + segs.filter((x) => x !== '*').reduce((a, x) => a + (/^:[\w$]+$/.test(x) ? 3 : x === '' ? 1 : 10), 0);
  return { params, score, base: '/' + ls.slice(0, fix.length).join('/') };
}
// NavLink (с Урока 23): горит, если адрес равен to или начинается с to и следом идёт «/» (у «/» — только сама главная).
const rxNavActive = (to, loc) => {
  const t = String(to).toLowerCase(), l = String(loc).toLowerCase();
  if (l === t) return true;
  const e = t !== '/' && /\/$/.test(t) ? t.length - 1 : t.length;
  return l.indexOf(t) === 0 && l.charAt(e) === '/';
};
const rxPathKey = (x) => ('/' + String(x).replace(/^\/+/, '').replace(/\/+$/, '')).toLowerCase();
function rxRouterNode(nd, kind, comps, own, depth, issues) {
  const R = issues.router || (issues.router = { on: false, loc: '/' });
  const cf = issues.scope ? issues.scope.file : 'App.jsx';
  const err = (text, comp, sub) => { if (!issues.rr) issues.rr = { text, comp, sub }; return { t: 'frag', kids: [] }; };
  const scoped = (a) => (a.value && typeof a.value === 'object' ? Object.assign({}, a, { value: Object.assign({}, a.value, { scope: issues.scope }) }) : a);
  const kidsOf = (k) => (k.kids || []).map((x) => rxExpand(x, comps, own, depth, issues));
  const visible = (nm) => comps[nm] && (!comps[nm].onlyIn || comps[nm].onlyIn.indexOf(cf) >= 0);
  if (kind === 'BrowserRouter' || kind === 'HashRouter' || kind === 'MemoryRouter') { const r0 = R.on; R.on = true; const kids = kidsOf(nd); R.on = r0; return { t: 'frag', kids }; }
  if (kind === 'Link' || kind === 'NavLink') {
    if (!R.on) return err("TypeError: Cannot destructure property 'basename' of 'import_react.useContext(...)' as it is null.", kind, '    at LinkWithRef (' + RX_RRJS + ':10237:8)');
    const ta = nd.attrs.find((a) => a.name === 'to');
    const lit = rxLitStr(ta);
    // Без to (например href) живой Link ведёт на текущий адрес, а нажатие — TypeError «reading 'pathname'» в консоли.
    const base = R.base || '/';
    const href = !ta ? R.loc : lit != null ? rxRouteTo(lit, base) : null;
    let attrs = nd.attrs.filter((a) => a.name !== 'to' && a.name !== 'href').map(scoped);
    // NavLink: class active и aria-current="page" у ссылки текущего адреса, у остальных class="" (как живой 8.5.4).
    if (kind === 'NavLink' && href != null) {
      const on = rxNavActive(href, R.loc);
      const ca = attrs.find((a) => a.name === 'className' && typeof a.value === 'string');
      attrs = attrs.filter((a) => a.name !== 'className' || a !== ca);
      attrs = (on ? [{ name: 'aria-current', value: 'page' }] : []).concat([{ name: 'className', value: [ca ? ca.value : '', on ? 'active' : ''].filter(Boolean).join(' ') }], attrs);
    }
    attrs = attrs.concat([{ name: 'href', value: href != null ? href : Object.assign({}, ta.value, { scope: issues.scope }) }, { name: 'data-discover', value: 'true' }]);
    return { t: 'el', tag: 'a', link: { noTo: !ta, base, nav: kind === 'NavLink' }, l: nd.l, own, attrs, kids: kidsOf(nd) };
  }
  if (kind === 'Route') return err('Error: A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.', 'Route', '    at invariant (' + RX_RRJS + ':212:79)');
  if (kind === 'Routes') {
    if (!R.on) return err('Error: useRoutes() may be used only in the context of a <Router> component.', 'Routes', '    at invariant (' + RX_RRJS + ':212:79)');
    const routes = [];
    for (const k of nd.kids || []) {
      if (k.t === 'text') continue;
      if (k.t !== 'el') continue;
      if (k.tag !== 'Route') return err('Error: [' + k.tag + '] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>', 'Routes', '    at invariant (' + RX_RRJS + ':212:79)');
      if (!visible('Route')) { if (!issues.miss) issues.miss = { name: 'Route', l: k.l, comp: own, file: cf }; return { t: 'frag', kids: [] }; }
      const ea = k.attrs.find((a) => a.name === 'element');
      let el = null;
      if (ea && ea.value && typeof ea.value === 'object') {
        const x = String(ea.value.expr || '').trim();
        if (x.charAt(0) === '<') {
          const r = rxJsx(x, 0, false, { l: k.l, c: 1 });
          if (r.ok && r.tree) {
            const fix = (t) => { if (!t) return; t.l = k.l; (t.kids || []).forEach(fix); };
            fix(r.tree);
            // Тег элемента создаётся в App при каждой отрисовке — нет такого компонента: ReferenceError, даже если Route не выбран.
            const miss = (t) => { if (!t || t.t !== 'el') return null; if (/^[A-Z]/.test(t.tag) && !visible(t.tag)) return t.tag; for (const c of t.kids || []) { const m = miss(c); if (m) return m; } return null; };
            const m = miss(r.tree);
            if (m) { if (!issues.miss) issues.miss = { name: m, l: k.l, comp: own, file: cf }; return { t: 'frag', kids: [] }; }
            el = { tree: r.tree };
          } else el = { expr: x };
        } else if (/^[A-Z][\w$]*$/.test(x)) {
          if (!visible(x)) { if (!issues.miss) issues.miss = { name: x, l: k.l, comp: own, file: cf }; return { t: 'frag', kids: [] }; }
          el = { fn: x };
        } else el = { expr: x, l: ea.value.l };
      } else if (ea && typeof ea.value === 'string') el = { text: ea.value };
      routes.push({ path: rxLitStr(k.attrs.find((a) => a.name === 'path')), el, l: k.l });
    }
    let hit = null, hm = null;
    routes.forEach((r) => { const m = rxRouteMatch(r.path, R.loc); if (m && (!hm || m.score > hm.score)) { hit = r; hm = m; } });
    if (!hit) { (issues.rw = issues.rw || []).push({ lvl: 'warn', text: 'No routes matched location "' + R.loc + '" ' }); return { t: 'frag', kids: [], routes: true }; }
    issues.route = hit.path;
    issues.params = hm.params;
    // Элемент маршрута рисуется со своей базой: относительные Link в нём — от совпавшего куска адреса.
    const b0 = R.base;
    R.base = hm.base;
    const done = (x) => { R.base = b0; return x; };
    const e = hit.el;
    if (!e) return done({ t: 'frag', kids: [], routes: true });
    if (e.text != null) return done({ t: 'frag', kids: [{ t: 'text', v: e.text }], routes: true });
    if (e.fn) { R.base = b0; (issues.rw = issues.rw || []).push({ lvl: 'error', text: 'Functions are not valid as a React child. This may happen if you return ' + e.fn + ' instead of <' + e.fn + ' /> fr' + 'om render. Or maybe you meant to call this function rather than return it.\n  <RouteId>{' + e.fn + '}</RouteId>' }); return { t: 'frag', kids: [], routes: true }; }
    if (e.tree) return done({ t: 'frag', kids: [rxExpand(e.tree, comps, own, depth, issues)], routes: true });
    return done({ t: 'frag', kids: [rxExpand({ t: 'expr', expr: e.expr, l: hit.l }, comps, own, depth, issues)], routes: true });
  }
  return { t: 'frag', kids: kidsOf(nd) };
}
function rxExpand(nd, comps, own, depth, issues) {
  if (!nd) return nd;
  if (nd.t === 'text') return nd;
  if (nd.t === 'expr') {
    const m = /^([A-Z][\w$]*)\(\s*\)$/.exec(nd.expr);
    if (m && comps[m[1]]) return rxCompOf(m[1], comps, depth, issues, nd.l, true, own);
    const o = Object.assign({}, nd, { own, scope: issues.scope });
    if (issues.router && issues.router.base) o.rbase = issues.router.base;   // Link внутри map (с Урока 23) — от своего маршрута
    if (nd.jsx) o.jsx = nd.jsx.map((k) => rxExpand(k, comps, own, depth, issues));   // теги внутри выражения (с Урока 15)
    return o;
  }
  if (nd.t === 'frag') return Object.assign({}, nd, { kids: nd.kids.map((k) => rxExpand(k, comps, own, depth, issues)) });
  if (/^[A-Z]/.test(nd.tag)) {
    const cf = issues.scope ? issues.scope.file : 'App.jsx';
    // styled-компонент (с Урока 11): виден в своём файле (scBy) или там, куда его импортировали (styled).
    const c0 = comps[nd.tag] && comps[nd.tag].scBy ? (comps[nd.tag].scBy[cf] ? { styled: comps[nd.tag].scBy[cf] } : comps[nd.tag].under) : comps[nd.tag];
    if (c0 && c0.styled) {
      const st = c0.styled;
      (issues.scUsed = issues.scUsed || {})[st.id] = 1;
      const attrs = nd.attrs.map((a) => (a.value && typeof a.value === 'object' ? Object.assign({}, a, { value: Object.assign({}, a.value, { scope: issues.scope }) }) : a));
      const ci = attrs.findIndex((a) => a.name === 'className');
      if (st.dyn) {
        // Стиль от props (с Урока 17): CSS шаблона считается при отрисовке — функции в ${ } вызываются с props этого тега;
        // класс (хеш готового CSS) и правила ставит rxBuild после прогона (rxScFix).
        const pv = attrs.map((a) => JSON.stringify(a.name) + ': ' + (typeof a.value === 'string' ? JSON.stringify(a.value) : a.value === true ? 'true' : '(' + (a.value.expr || 'undefined') + ')'));
        const P = '{ ' + pv.join(', ') + ' }';
        const expr = st.dyn.map((p) => (typeof p === 'string' ? JSON.stringify(p) : '__scI((' + p.expr + '), ' + P + ')')).join(' + ');
        attrs.push({ name: '__scCss', value: { expr, scope: issues.scope, scw: 'styled.' + st.tag, l: st.dynL } });
      } else if (ci >= 0 && typeof attrs[ci].value === 'string') attrs[ci] = Object.assign({}, attrs[ci], { value: st.cls + ' ' + attrs[ci].value });
      else attrs.unshift({ name: 'className', value: st.cls });
      const par0 = issues.par; issues.par = st.tag;
      const kids = nd.kids.map((k) => rxExpand(k, comps, own, depth, issues));
      issues.par = par0;
      return { t: 'el', tag: st.tag, sc: nd.tag, scd: st, l: nd.l, own, attrs, kids };
    }
    const ok = c0 && (!c0.onlyIn || c0.onlyIn.indexOf(cf) >= 0);
    if (!ok) { if (!issues.miss) issues.miss = { name: nd.tag, l: nd.l, comp: own, file: cf }; return { t: 'comp', name: nd.tag, kids: [], l: nd.l }; }
    if (c0.router) return rxRouterNode(nd, c0.router, comps, own, depth, issues);
    // Иконка из пакета (с Урока 9, react-icons): компонент-SVG; props size и color считаются в области этого файла.
    if (c0.icon) return { t: 'el', tag: 'svg', icon: c0.icon, name: nd.tag, l: nd.l, own, kids: [], attrs: nd.attrs.map((a) => (a.value && typeof a.value === 'object' ? Object.assign({}, a, { value: Object.assign({}, a.value, { scope: issues.scope }) }) : a)) };
    const ck = (nd.kids || []).filter((k) => !(k.t === 'text' && !k.v)).map((k) => rxExpand(k, comps, own, depth, issues));
    return rxCompOf(nd.tag, c0 !== comps[nd.tag] ? Object.assign({}, comps, { [nd.tag]: c0 }) : comps, depth, issues, nd.l, false, own, nd.attrs, ck);
  }
  const par0 = issues.par; issues.par = nd.tag;
  const kids = nd.kids.map((k) => rxExpand(k, comps, own, depth, issues));
  issues.par = par0;
  return Object.assign({}, nd, { own, attrs: nd.attrs.map((a) => (a.value && typeof a.value === 'object' ? Object.assign({}, a, { value: Object.assign({}, a.value, { scope: issues.scope }) }) : a)), kids });
}
function rxCompOf(name, comps, depth, issues, l, called, own, attrs, ckids) {
  const c = comps[name];
  // Экспорт по умолчанию вида X() (с Урока 6): взят не компонент, а готовый JSX — React: «Element type is invalid … got: <div />».
  if (c.elem) { if (!issues.elem) issues.elem = { tag: c.elem, par: issues.par || own, own }; return { t: 'comp', name, kids: [], l, called }; }
  if (c.call && !issues.miss) issues.miss = { name: c.call.name, l: c.call.l, comp: name };
  const s0 = issues.scope;
  const inst = { id: (issues.n = (issues.n || 0) + 1), param: c.param || '', comp: name, file: c.file || 'App.jsx', decl: c.decl || null, declL: c.declL || 0 };
  if (c.ret && c.decl) inst.ret = true;
  issues.scope = inst;
  const kid = c.tree && depth < 12 ? rxExpand(c.tree, comps, name, depth + 1, issues) : null;
  // Ранние return (с Урока 15): их деревья — в той же области; какое рисовать, решает rxEval по __L<id>.__ret.
  const alts = inst.ret && depth < 12 ? (c.alts || []).map((t) => rxExpand(t, comps, name, depth + 1, issues)) : null;
  issues.scope = s0;
  const pattrs = (attrs || []).map((a) => (a.value && typeof a.value === 'object' ? Object.assign({}, a, { value: Object.assign({}, a.value, { scope: s0 }) }) : a));
  const out = { t: 'comp', name, kids: kid ? [kid] : [], l, called, inst, pattrs, pscope: s0, ckids: ckids && ckids.length ? ckids : null };
  if (alts) Object.assign(out, { main: kid, alts });
  return out;
}
const rxKids = (nd) => (nd && (nd.t === 'el' || nd.t === 'frag' || nd.t === 'comp') ? nd.kids : []);
// Текст ошибок в виде Oxc (graphical reporter).
function oxcText(errs, code, file) {
  const lines = code.split('\n');
  const blocks = errs.map((e) => {
    const w = String(Math.max.apply(null, e.marks.map((m) => m.l))).length;
    const pad = ' '.repeat(w + 2);
    const out = ['[PARSE_ERROR] ' + e.msg, pad + '╭─[ ' + (file || RX_FILE) + ':' + e.loc.l + ':' + e.loc.c + ' ]', pad + '│'];
    const pair = e.marks.length === 2 && e.marks[0].l === e.marks[1].l && e.marks[0].len && e.marks[1].len;
    if (pair) {
      // Две отметки в одной строке (с Урока 8: «Opened here» и место ошибки) — одна строка подчёркиваний, подписи по очереди.
      const [a, b] = e.marks;
      out.push(' ' + String(a.l).padStart(w) + ' │ ' + (lines[a.l - 1] || ''));
      const ctr = (m) => m.c - 1 + Math.floor(m.len / 2);
      const end = b.c - 1 + b.len - 1 + 2;
      let u = ''.padEnd(end + 1, ' ').split('');
      [a, b].forEach((m) => { for (let k = 0; k < m.len; k++) u[m.c - 1 + k] = '─'; u[ctr(m)] = '┬'; });
      out.push(pad + '│ ' + u.join('').replace(/ +$/, '') + '  ');
      out.push(pad + '│ ' + ' '.repeat(ctr(a)) + '╰' + '─'.repeat(end - ctr(a)) + ' ' + a.label);
      out.push(pad + '│ ' + ' '.repeat(ctr(b)) + '│' + ' '.repeat(end - ctr(b)));
      out.push(pad + '│ ' + ' '.repeat(ctr(b)) + '╰' + '─'.repeat(end - ctr(b)) + ' ' + b.label);
    }
    if (!pair) e.marks.forEach((m, i) => {
      if (i > 0 && m.l - e.marks[i - 1].l > 1) out.push(pad + '│ ');
      out.push(' ' + String(m.l).padStart(w) + ' │ ' + (lines[m.l - 1] || ''));
      const sp = ' '.repeat(m.c - 1);
      if (!m.len) { out.push(pad + '│ ' + sp + '│ '); out.push(pad + '│ ' + sp + '╰─ ' + m.label); return; }
      const left = Math.floor(m.len / 2), right = m.len - 1 - left;
      out.push(pad + '│ ' + sp + '─'.repeat(left) + '┬' + '─'.repeat(right) + '  ');
      out.push(pad + '│ ' + sp + ' '.repeat(left) + '╰' + '─'.repeat(right + 2) + ' ' + m.label);
    });
    if (e.help) { out.push(pad + '│ '); out.push(pad + '│ Help: ' + e.help); }
    out.push('─'.repeat(w + 2) + '╯');
    return out.join('\n');
  });
  return 'Transform failed with ' + errs.length + ' error' + (errs.length > 1 ? 's' : '') + ':\n\n' + blocks.join('\n\n');
}
// Предупреждения React 19 (console.error). Повтор одного имени React не печатает — оставляем первое.
// События React (с Урока 12): имя атрибута — on + событие с большой буквы.
const RX_EVENTS = ['onClick', 'onDoubleClick', 'onContextMenu', 'onAuxClick', 'onMouseEnter', 'onMouseLeave', 'onMouseOver', 'onMouseOut', 'onMouseDown', 'onMouseUp', 'onMouseMove',
  'onPointerDown', 'onPointerUp', 'onPointerMove', 'onPointerEnter', 'onPointerLeave', 'onTouchStart', 'onTouchEnd', 'onTouchMove', 'onDrag', 'onDragStart', 'onDragEnd', 'onDragOver', 'onDrop',
  'onChange', 'onInput', 'onSubmit', 'onReset', 'onInvalid', 'onSelect', 'onKeyDown', 'onKeyUp', 'onKeyPress', 'onFocus', 'onBlur', 'onScroll', 'onWheel', 'onCopy', 'onCut', 'onPaste',
  'onLoad', 'onError', 'onAnimationEnd', 'onTransitionEnd'];
const rxEvName = (nm) => RX_EVENTS.find((e) => e.toLowerCase() === String(nm).toLowerCase()) || null;
const rxIsFn = (v) => v != null && typeof v === 'object' && '$user' in v;
function rxWarnings(tree) {
  const out = [], seen = {};
  const walk = (nd, ptag) => {
    if (!nd || (nd.t !== 'el' && nd.t !== 'frag' && nd.t !== 'comp')) return;
    // Список из массива (с Урока 16), тексты React 19 dev: без key — одно на список; повтор key — на каждый лишний.
    if (nd.arr) {
      const own = nd.own || 'App', keys = {};
      nd.kids.forEach((k) => {
        if (k.t !== 'el' && k.t !== 'comp') return;
        if (k.key == null) { const sk = 'key:' + own + ':' + (ptag || ''); if (!seen[sk]) { seen[sk] = 1; out.push({ lvl: 'error', text: 'Each child in a list should have a unique "key" prop.', sub: 'Check the render method of `' + own + '`.\nSee https://react.dev/link/warning-keys for more information.\n    at ' + (k.tag || k.name) + '\n    at ' + own }); } return; }
        if (keys[k.key]) out.push({ lvl: 'error', text: 'Encountered two children with the same key, `' + k.key + '`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted \u2014 the behavior is unsupported and could change in a future version.', sub: '    at ' + (ptag || 'div') + '\n    at ' + own });
        keys[k.key] = 1;
      });
    }
    if (nd.t === 'el' && nd.icon) {
      const sz = rxIconSize(nd);
      if (sz && !RX_LEN.test(sz) && !seen['svg:' + sz]) { seen['svg:' + sz] = 1; ['height', 'width'].forEach((k) => out.push({ lvl: 'error', text: 'Error: <svg> attribute ' + k + ': Expected length, "' + sz + '".' })); }
      return;
    }
    if (nd.t === 'el' && !RX_HTML.has(nd.tag) && !seen['<' + nd.tag]) {
      // Тег с маленькой буквы, которого нет в HTML (React 19): при большой букве внутри — ещё «incorrect casing».
      seen['<' + nd.tag] = 1;
      const sub = '    at ' + nd.tag + '\n    at ' + (nd.own || 'App');
      if (/[A-Z]/.test(nd.tag)) out.push({ lvl: 'error', text: '<' + nd.tag + ' /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.', tag: nd.tag, sub });
      out.push({ lvl: 'error', text: 'The tag <' + nd.tag + '> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.', tag: nd.tag, sub });
    }
    if (nd.t === 'el') nd.attrs.forEach((a) => {
      const low = a.name.toLowerCase();
      let want = null;
      if (low === 'classname' && a.name !== 'className') want = 'className';
      else if (a.name === 'class') want = 'className';
      else if (a.name === 'for') want = 'htmlFor';
      if (want && !seen[a.name]) { seen[a.name] = 1; out.push({ lvl: 'error', text: 'Invalid DOM property `' + a.name + '`. Did you mean `' + want + '`?', tag: nd.tag, sub: '    at ' + nd.tag + '\n    at ' + (nd.own || 'App') }); }
      // События (с Урока 12) — тексты React 19 dev, как у живого Chrome.
      const av = a.value && typeof a.value === 'object' && 'expr' in a.value ? a.value.val : a.value;
      const evn = rxEvName(a.name), sub = '    at ' + nd.tag + '\n    at ' + (nd.own || 'App');
      const once = (k, text) => { if (!seen[k]) { seen[k] = 1; out.push({ lvl: 'error', text, tag: nd.tag, sub }); } };
      if (evn && a.name !== evn) once('ev:' + a.name, 'Invalid event handler property `' + a.name + '`. Did you mean `' + evn + '`?');
      else if (evn && av != null && av !== false && !rxIsFn(av)) once('evv:' + a.name, 'Expected `' + a.name + '` listener to be a function, instead got a value of `' + (av === true ? 'boolean' : typeof av === 'object' ? 'object' : typeof av) + '` type.');
      else if (!evn && /^on./.test(a.name)) once('ev:' + a.name, 'Unknown event handler property `' + a.name + '`. It will be ignored.');
      else if (!evn && rxIsFn(av)) {
        if (/[A-Z]/.test(a.name)) once('fn:' + a.name, 'React does not recognize the `' + a.name + '` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `' + a.name.toLowerCase() + '` instead. If you accidentally passed it from a parent component, remove it from the DOM element.');
        else once('fn:' + a.name, 'Invalid value for prop `' + a.name + '` on <' + nd.tag + '> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ');
      }
    });
    // value без onChange (с Урока 18) — текст React 19: поле только для чтения.
    if (nd.t === 'el' && (nd.tag === 'input' || nd.tag === 'textarea' || nd.tag === 'select')) {
      const va = nd.attrs.find((a) => a.name === 'value');
      const vv = va ? rxAttrRaw(va) : undefined;
      const has = (n) => nd.attrs.some((a) => a.name === n && rxAttrRaw(a) !== false && rxAttrRaw(a) != null || (a.name === n && a.value && a.value.hix != null));
      if (vv !== undefined && vv !== null && !has('onChange') && !has('onInput') && !has('readOnly') && !has('disabled') && !seen['ro:' + nd.tag]) {
        seen['ro:' + nd.tag] = 1;
        out.push({ lvl: 'error', text: 'You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`.', tag: nd.tag, sub: '    at ' + nd.tag + '\n    at ' + (nd.own || 'App') });
      }
    }
    // style-объект (с Урока 10): имя с дефисом, имя с приставкой браузера, «;» в значении, NaN — как в React 19 (каждое — один раз).
    const sa = nd.t === 'el' && !nd.icon ? rxStyleAttr(nd) : null;
    const so = sa && sa.value && typeof sa.value === 'object' ? sa.value.val : null;
    if (rxIsObj(so)) Object.keys(so).forEach((k) => {
      const v = so[k], sub = '    at ' + nd.tag + '\n    at ' + (nd.own || 'App');
      const once = (key, text) => { if (!seen[key]) { seen[key] = 1; out.push({ lvl: 'error', text, tag: nd.tag, sub }); } };
      if (k.indexOf('--') === 0) return;
      if (k.indexOf('-') > -1) once('st:' + k, 'Unsupported style property ' + k + '. Did you mean ' + rxCamel(k.replace(/^-ms-/, 'ms-')) + '?');
      else if (/^(?:webkit|moz|o)[A-Z]/.test(k)) once('st:' + k, 'Unsupported vendor-prefixed style property ' + k + '. Did you mean ' + k.charAt(0).toUpperCase() + k.slice(1) + '?');
      else if (typeof v === 'string' && /;\s*$/.test(v)) once('sv:' + v, 'Style property values shouldn\'t contain a semicolon. Try "' + k + ': ' + v.replace(/;\s*$/, '') + '" instead.');
      if (typeof v === 'number' && isNaN(v)) once('st:NaN', '`NaN` is an invalid value for the `' + k + '` css style property.');
      else if (typeof v === 'number' && !isFinite(v)) once('st:Inf', '`Infinity` is an invalid value for the `' + k + '` css style property.');
    });
    nd.kids.forEach((k) => walk(k, nd.t === 'el' ? nd.tag : ptag));
  };
  walk(tree);
  return out;
}
// ── Иконки пакетов (с Урока 9) ──
// Как react-icons 5: <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox height width>, size → height и width
// (без size — 1em), color → атрибут color и style="color: …". size не длина («big») — браузер пишет ошибку, svg — без размера.
const RX_LEN = /^\s*\d+(\.\d+)?\s*(px|em|rem|%)?\s*$/;
const rxIconAttr = (nd, k) => { const a = nd.attrs.find((x) => x.name === k); return a ? (a.value === true ? 'true' : rxAttrVal(a.value)) : ''; };
const rxIconSize = (nd) => rxIconAttr(nd, 'size');
function rxIconDom(nd) {
  const sz = rxIconSize(nd) || '1em', col = rxIconAttr(nd, 'color');
  const at = [['stroke', 'currentColor'], ['fill', 'currentColor'], ['stroke-width', '0'], ['viewBox', nd.icon[0]]];
  if (col) at.push(['color', col]);
  at.push(['height', sz], ['width', sz], ['xmlns', 'http://www.w3.org/2000/svg']);
  if (col) at.push(['style', 'color: ' + col + ';']);
  return at;
}
const rxCamel = (k) => k.replace(/-([a-z])/g, (m, c) => c.toUpperCase());
function rxIconEl(nd, key) {
  const pr = { key: key, xmlns: 'http://www.w3.org/2000/svg' };
  // Размер не длина («big»): браузер отбрасывает атрибуты (и пишет ошибку — она в консоли урока), svg — без размера.
  const bad = !RX_LEN.test(rxIconSize(nd) || '1em');
  rxIconDom(nd).forEach(([k, v]) => { if (k === 'style') pr.style = { color: rxIconAttr(nd, 'color') }; else if (!(bad && (k === 'width' || k === 'height'))) pr[rxCamel(k)] = v; });
  const cls = rxIconAttr(nd, 'className');
  if (cls) pr.className = cls;
  return React.createElement('svg', pr, ...nd.icon[1].map((c, i) => React.createElement(c[0], Object.assign({ key: i }, Object.fromEntries(Object.entries(c[1]).map(([k, v]) => [rxCamel(k), v]))))));
}
// Пакеты npm в учебном проекте (с Урока 9): rxAddPkg('react-icons', { subs: { fa: { FaStar: [viewBox, детали] } }, root: [имена] }).
const RX_PKG = {};
const rxAddPkg = (name, def) => { RX_PKG[name] = def; };
// ── styled-components (с Урока 11) ── Как styled-components 6.7 (сверено с живыми Vite 8.4.3 + React 19.3.1, 15.12.2026).
// const Имя = styled.тег`CSS`; и styled(Имя)`CSS`; — компонент со своим классом. Имена — тем же алгоритмом библиотеки
// (componentId «sc-…» по порядку объявления, класс — хеш CSS), поэтому совпадают с живыми: первый — sc-bdnzsD, color: green — cLEHjN.
// CSS — как stylis: «&» — сам класс, вложенное без «&» — потомок («.x :hover»), «&hover» — «.xhover»; объявление без «;»
// сливается со следующим, и браузер его не принимает; не принятое браузером (textColor, backgroundColor, "color") — без ошибки.
const rxPh = (h, x) => { let i = x.length; while (i) h = (h * 33) ^ x.charCodeAt(--i); return h; };
const rxAlpha = (code) => { const ch = (c) => String.fromCharCode(c + (c > 25 ? 39 : 97)); let n = '', x; for (x = Math.abs(code); x > 52; x = (x / 52) | 0) n = ch(x % 52) + n; return (ch(x % 52) + n).replace(/(a)(d)/gi, '$1-$2'); };
const RX_SCV = '6.7.0';
// Пакет установлен, только если он в opts.pkgs проекта (иначе — «Failed to resolve import»); styled — и по умолчанию, и по имени.
rxAddPkg('styled-components', { root: ['default', 'styled', 'css', 'keyframes', 'createGlobalStyle', 'ThemeProvider'] });
// React (с Урока 13): установлен всегда; модуль CJS — import несуществующего имени не ломает сборку, имя просто undefined
// (сверено: «import { usestate }» → «usestate is not a function or its return value is not iterable» при отрисовке).
const RX_REACT = 'Children Component Fragment Profiler PureComponent StrictMode Suspense cloneElement createContext createElement createRef forwardRef isValidElement lazy memo startTransition use useActionState useCallback useContext useDebugValue useDeferredValue useEffect useId useImperativeHandle useInsertionEffect useLayoutEffect useMemo useOptimistic useReducer useRef useState useSyncExternalStore useTransition version'.split(' ');
rxAddPkg('react', { root: ['default'].concat(RX_REACT), cjs: true, always: true });
// React Router (с Урока 22): как react-router 8.5.4 — его ставит «npm install react-router» (16.12.2026). Сверено с живыми
// Vite 8.4.3 + React 19.3.1: Routes выбирает Route по адресу (регистр не важен, «profile» без «/» тоже работает), Link — <a
// data-discover>, переход без перезагрузки (состояние живёт), <a href> — перезагрузка; ошибки — rxRouterNode.
const RX_RR = 'BrowserRouter HashRouter MemoryRouter Routes Route Link NavLink Navigate Outlet useParams useNavigate useLocation useSearchParams'.split(' ');
rxAddPkg('react-router', { root: RX_RR });
const RX_RRJS = 'react-router.js?v=' + '8c3f1a2d';
// i18next + react-i18next (с Урока 24): как i18next 27.2.13 и react-i18next 18.0.3 («npm install i18next react-i18next» —
// added 3 packages). Сверено с живыми Vite 8.4.3 + React 19.3.1 (16.12.2026): main.jsx импортирует «./i18n» ради выполнения,
// i18n.use(initReactI18next).init({ resources, lng, fallbackLng }) кладёт словари; t("ключ") ищет слово в словаре текущего
// языка, потом в fallbackLng, иначе отдаёт сам ключ; changeLanguage("de") без словаря — слова из fallbackLng; без import
// «./i18n» — ключи и предупреждение react-i18next один раз, i18n — пустой объект («changeLanguage is not a function»);
// changeLanguage при отрисовке (onClick={i18n.changeLanguage("en")}) — вкладка зависает, консоль растёт.
rxAddPkg('i18next', { root: ['default', 'init', 'use', 't', 'changeLanguage', 'createInstance'] });
rxAddPkg('react-i18next', { root: ['useTranslation', 'initReactI18next', 'Trans', 'Translation', 'I18nextProvider', 'withTranslation', 'getI18n', 'setI18n'] });
// axios (с Урока 27): как axios 1.22.0 («npm install axios» — 26 пакетов). Запросы идут к учебному JSONPlaceholder (rx-api.jsx).
rxAddPkg('axios', { root: ['default', 'AxiosError', 'isAxiosError', 'isCancel', 'create', 'get', 'post', 'all'] });
const RX_I18N_WARN = "react-i18next:: useTranslation: You will need to pass in an i18next instance by using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next. {code: 'NO_I18NEXT_INSTANCE'}";
// Файл словарей выполняется учебным JS: import i18next — объект с use / init, import initReactI18next — метка модуля.
// Отдаёт { on, res, lng, fb } или { white: [текст, строка] } (ошибка при выполнении модуля — страница белая).
function rxI18nFile(code, path, opts) {
  const base = path.split('/').pop();
  const src = Array.isArray(code) ? code : String(code).split('\n');
  const lines = src.slice();
  const im = rxImports(src.join('\n'));
  for (const x of im.list) {
    if (/^\.\.?\//.test(x.spec)) continue;
    const r = rxPkgOf(x.spec, opts);
    if (r.miss) return { miss: x };
    const bind = [];
    if (x.def) bind.push('const ' + x.def + ' = ' + (r.pkg === 'i18next' ? '__I18N' : 'undefined') + ';');
    (x.named || []).forEach((nm) => bind.push('const ' + nm + ' = ' + (r.pkg === 'react-i18next' && nm === 'initReactI18next' ? '__IRI' : 'undefined') + ';'));
    lines[x.l - 1] = bind.join(' ');
  }
  // Ошибка в словаре языка (с Урока 24): «buy "Купить"», «"Kodi Run" buy:» — плашка Oxc, как у живого Vite (vite:oxc).
  const full = src.join('\n'), at = rxPosOf(full);
  const re0 = /^\s*[A-Za-z_$][\w$]*\s*:\s*\{\s*translation\s*:\s*(\{)/;
  let off = 0;
  for (let i = 0; i < src.length; off += src[i].length + 1, i++) {
    const m = re0.exec(src[i]);
    if (!m) continue;
    const o = off + m[0].length - 1, e = rxClose(full, o);
    const oe = rxAttrErr(full, o - 1, e < 0 ? off + src[i].length : e + 1, at, true);
    if (oe) return { syn: [oe] };
  }
  lines.forEach((x, i) => { const m = /^\s*export\s+default\s+(.+?);?\s*$/.exec(x); if (m) lines[i] = 'let __IX = ' + m[1] + ';'; });
  lines[0] = 'let __IO = null; let __IU = false; const __IRI = { type: "3rdParty" }; const __I18N = { use: (p) => { if (p === __IRI) { __IU = true; } return __I18N; }, init: (o) => { __IO = o; return __I18N; }, changeLanguage: (l) => { return {}; }, t: (k) => k }; ' + (lines[0] || '');
  let tr = null;
  try { tr = jsTrace(lines, base); } catch (e) { tr = null; }
  if (!tr) return { on: false };
  const er = jsErr(tr.items);
  if (er && /^Uncaught SyntaxError/.test(er.text)) return { syn: null, msg: er.text.replace(/^Uncaught SyntaxError: /, '') };
  if (er) {
    const text = er.text.replace(/^Uncaught /, '');
    const m = /^ReferenceError: (\S+) is not defined/.exec(text);
    let l = er.line || 1, c = 1;
    if (m) {
      const re = new RegExp('(^|[^\\w$"\'])' + m[1].replace(/[$]/g, '\\$') + '(?![\\w$])');
      for (let k = Math.max(0, l - 1); k < src.length && k < l + 20; k++) { const mm = re.exec(src[k]); if (mm) { l = k + 1; c = mm.index + mm[1].length + 1; break; } }
    }
    return { white: [text, '    at ' + base + ':' + l + ':' + c] };
  }
  const o = memVal(tr, '__IO'), u = memVal(tr, '__IU');
  const io = o && o.val && typeof o.val === 'object' ? o.val : null;
  if (!io || !(u && u.val === true)) return { on: false };
  const fb = Array.isArray(io.fallbackLng) ? io.fallbackLng[0] : typeof io.fallbackLng === 'string' ? io.fallbackLng : null;
  return { on: true, res: io.resources && typeof io.resources === 'object' ? io.resources : {}, lng: typeof io.lng === 'string' ? io.lng : fb || 'dev', fb };
}
// Предисловие программы: t, i18n и useTranslation. Язык — в состоянии «i18n:lng» (смена — перерисовка, как подписка).
const rxI18nPre = (c) => {
  const q = c && c.on ? c : null;
  return 'const __ION = ' + (q ? 'true' : 'false') + '; const __IR = ' + JSON.stringify(q ? q.res : {}) + '; const __IL0 = ' + JSON.stringify(q ? q.lng : 'dev') + '; const __IF = ' + JSON.stringify(q ? q.fb : null) + '; let __IW = false; ' +
    'function __lng() { return __S["i18n:lng"] !== undefined ? __S["i18n:lng"] : __IL0; } ' +
    'function __t(k) { if (!__ION) { return k; } let a = __IR[__lng()]; let d = a && a.translation; if (d && d[k] !== undefined) { return d[k]; } let b = __IF !== null ? __IR[__IF] : null; let f = b && b.translation; if (f && f[k] !== undefined) { return f[k]; } return k; } ' +
    'function __chg(l) { if (__R) { __RP = __RP + 1; __RH = __RC; __RK = "i18n:lng"; } __U.push(["i18n:lng", l]); return {}; } ' +
    'function __useTranslation() { if (!__ION) { __IW = true; return { t: __t, i18n: {}, ready: false }; } return { t: __t, i18n: { language: __lng(), changeLanguage: __chg }, ready: true }; }';
};
const rxScId = (n) => 'sc-' + rxAlpha(rxPh(5381, RX_SCV + 'sc' + n) >>> 0);
const rxScName = (id, css) => rxAlpha(rxPh(rxPh(rxPh(5381, RX_SCV), id), css) >>> 0);
// Объявление CSS принимает браузер? В браузере — CSS.supports; без него — грубо (имя из строчных букв и дефисов, без «:» в значении).
const rxCssOk = (p, v) => {
  const vv = String(v).replace(/\s*!important\s*$/i, '');
  if (!p || !vv) return false;
  if (typeof CSS !== 'undefined' && CSS.supports) return /^-?[A-Za-z][\w-]*$/.test(p) && CSS.supports(p, vv);
  return /^-?[a-z][a-z-]*$/.test(p) && !/[:;{}]/.test(vv);
};
// Шаблон CSS → правила [{ sel, decls: [[свойство, значение, принято]] }] в порядке stylis.
function rxScRules(raw, top) {
  const s = String(raw).replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = [];
  let i = 0;
  const block = (sel) => {
    let buf = '', cur = { sel, decls: [] }, q = '';
    const flush = () => { if (cur.decls.length) rules.push(cur); cur = { sel, decls: [] }; };
    const decl = () => {
      const t = buf.trim().replace(/\s+/g, ' '); buf = '';
      const k = t.indexOf(':');
      if (k <= 0) return;
      const pn = t.slice(0, k).trim(), v = t.slice(k + 1).trim();
      cur.decls.push([pn, v, rxCssOk(pn, v)]);
    };
    while (i < s.length) {
      const c = s[i++];
      if (q) { buf += c; if (c === q) q = ''; continue; }
      if (c === '"' || c === "'") { q = c; buf += c; continue; }
      if (c === ';') { decl(); continue; }
      if (c === '{') {
        const ns = buf.trim().replace(/\s+/g, ' '); buf = '';
        flush();
        const full = ns.split(',').map((x) => x.trim()).filter(Boolean).map((x) => (x.indexOf('&') >= 0 ? x.replace(/&/g, sel) : sel + ' ' + x)).join(',');
        block(full || sel);
        continue;
      }
      if (c === '}') { if (sel === top) continue; decl(); flush(); return; }
      buf += c;
    }
    decl(); flush();
  };
  block(top);
  return rules;
}
// Правила для страницы: только принятые браузером объявления; к «:hover» — пара «.rx-hov» (курсор показа наводит сам).
const rxScCss = (rules) => rules.map((r) => {
  const ok = r.decls.filter((d) => d[2]);
  if (!ok.length) return '';
  const sel = /:hover/.test(r.sel) ? r.sel + ',' + r.sel.replace(/:hover/g, '.rx-hov') : r.sel;
  return sel + '{' + ok.map((d) => d[0] + ':' + d[1] + ';').join('') + '}';
}).join('\n');
// Строки «const Имя = styled.тег`…`;» файла: { defs, code — те же строки пустыми (номера строк прежние) }.
// В def: name, l, callee (и его колонка), tag | base, raw (CSS как в шаблоне), err — ошибка разбора как у Oxc.
function rxScDefs(code) {
  const lines = code.split('\n'), defs = [];
  for (let i = 0; i < lines.length; i++) {
    const m = /^(\s*(?:export\s+)?(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*)([A-Za-z_$][\w$]*)(?:(\.)([^`(]*)|\(([^)]*)\))`(.*)$/.exec(lines[i]);
    if (!m) continue;
    const head = m[1], name = m[2], callee = m[3], d = { name, l: i + 1, callee, cCol: head.length + 1, file: null };
    const tick = lines[i].indexOf('`', head.length);
    d.tCol = tick + 1;
    if (m[4]) { d.tag = m[5]; if (!/^\s*[A-Za-z_$][\w$]*\s*$/.test(m[5])) { const k = head.length + callee.length + 1 + Math.max(0, m[5].search(/[^\s\w$]/)); d.err = { msg: 'Unexpected token', loc: { l: i + 1, c: k + 1 }, marks: [{ l: i + 1, c: k + 1, len: 1, label: '' }] }; } else d.tag = m[5].trim(); }
    else d.base = m[6].trim();
    let rest = m[7], j = i, raw = '', close = rest.indexOf('`');
    while (close < 0 && j + 1 < lines.length) { raw += rest + '\n'; j++; rest = lines[j]; close = rest.indexOf('`'); }
    if (close < 0) {
      d.err = d.err || { msg: 'Unterminated string', loc: { l: i + 1, c: tick + 1 }, marks: [{ l: i + 1, c: tick + 1, len: 1, label: '' }] };
      d.err2 = { msg: 'Expected a semicolon or an implicit semicolon after a statement, but found none', loc: { l: i + 1, c: tick + 1 }, marks: [{ l: i + 1, c: tick + 1, len: 0, label: '' }], help: 'Try inserting a semicolon here' };
      raw += rest;
    } else raw += rest.slice(0, close);
    d.raw = raw; d.end = j + 1;
    // ${ … } в шаблоне (с Урока 17): части — строки и выражения { expr, l, c } (строка и колонка выражения в файле).
    if (raw.indexOf('${') >= 0) {
      const parts = [];
      let p = 0, buf = '';
      while (p < raw.length) {
        if (raw[p] === '$' && raw[p + 1] === '{') {
          let e = p + 2, dd = 1;
          for (; e < raw.length && dd; e++) { if (raw[e] === '{') dd++; else if (raw[e] === '}') dd--; }
          const ex0 = raw.slice(p + 2, e - 1), at = p + 2 + (ex0.length - ex0.trimStart().length);
          const pre = raw.slice(0, at), nl = pre.lastIndexOf('\n');
          parts.push(buf); buf = '';
          parts.push({ expr: ex0.trim(), l: i + 1 + (pre.match(/\n/g) || []).length, c: nl < 0 ? tick + 2 + at : at - nl });
          p = e;
          continue;
        }
        buf += raw[p++];
      }
      parts.push(buf);
      d.dyn = parts;
      d.dynL = (parts.find((x) => typeof x !== 'string') || {}).l || d.l;
    }
    for (let k = i; k <= j; k++) lines[k] = '';
    defs.push(d);
    i = j;
  }
  return { defs, code: lines.join('\n') };
}
// ── style (с Урока 10) ── Как React 19: объект, имена camelCase, число — пиксели (кроме безразмерных), строка — ошибка.
const RX_UNITLESS = new Set('animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth'.split(' '));
const rxStyleAttr = (nd) => nd.attrs.find((a) => a.name === 'style');
const rxIsObj = (v) => v != null && typeof v === 'object' && !Array.isArray(v);
// Что React ставит в style элемента: [имя, значение] без пустых, NaN, Infinity и значений с «;» (браузер их не принимает).
function rxStylePairs(o) {
  if (!rxIsObj(o)) return [];
  const out = [];
  Object.keys(o).forEach((k) => {
    const v = o[k];
    if (v == null || typeof v === 'boolean' || v === '') return;
    if (typeof v === 'number' && !isFinite(v)) return;
    if (k.indexOf('--') === 0) { out.push([k, String(v)]); return; }
    const sv = typeof v === 'number' && v !== 0 && !RX_UNITLESS.has(k) ? v + 'px' : String(v).trim();
    if (/;\s*$/.test(sv)) return;
    out.push([k, sv]);
  });
  return out;
}
// Атрибут style в Elements — как его записал браузер (не принятое значение и неизвестное имя туда не попадают).
function rxStyleText(o) {
  const pr = rxStylePairs(o);
  if (typeof document === 'undefined') {
    const t = pr.filter(([k]) => /^[a-z]+([A-Z][a-z]*)*$|^--|^[a-z]+(-[a-z]+)+$/.test(k) && !/^[a-z]+$/.test(k) || /^(color|width|height|margin|padding|border|background|opacity|top|left|right|bottom|display|gap|flex)$/.test(k)).map(([k, v]) => (k.indexOf('--') === 0 ? k : k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())) + ': ' + v + ';');
    return t.length ? t.join(' ') : null;
  }
  const el = document.createElement('div');
  pr.forEach(([k, v]) => { if (k.indexOf('--') === 0) el.style.setProperty(k, v); else el.style[k] = v; });
  return el.getAttribute('style') || null;
}
// Объект для React урока: имя с дефисом — в camelCase (React сам так ставит, но пишет в консоль — она своя у урока).
// Значение, которое браузер не принял, не ставим вовсе: при обновлении он оставил бы прежнее — страница как после загрузки.
function rxStyleReact(o) {
  const st = {};
  const ok = (k, v) => k.indexOf('--') === 0 || typeof CSS === 'undefined' || !CSS.supports || CSS.supports(k.indexOf('-') > 0 ? k : k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()), v);
  rxStylePairs(o).forEach(([k, v]) => { if (ok(k, v)) st[k.indexOf('--') === 0 ? k : rxCamel(k)] = v; });
  return st;
}
// Первый элемент, которому style дан не объектом (строкой, числом, true): React 19 бросает ошибку — страница белая.
function rxStyleBad(tree) {
  let hit = null;
  const walk = (nd) => {
    if (hit || !nd || (nd.t !== 'el' && nd.t !== 'frag' && nd.t !== 'comp')) return;
    if (nd.t === 'el' && !nd.icon) {
      const a = rxStyleAttr(nd);
      if (a) {
        const v = a.value;
        const bad = typeof v === 'string' || v === true || (v && typeof v === 'object' && 'val' in v && v.val != null && typeof v.val !== 'object');
        if (bad) { hit = nd; return; }
      }
    }
    nd.kids.forEach(walk);
  };
  walk(tree);
  return hit;
}
// Атрибут → то, что стоит в DOM (для Elements) и что получает React (для вида).
function rxDomName(nm) { if (nm === 'className' || nm === 'class') return 'class'; return nm.toLowerCase(); }
function rxProps(nd, key, ev, fm) {
  const pr = { key: key };
  nd.attrs.forEach((a) => {
    // Обработчик события (с Урока 12): функция — вызов по нажатию; текст вместо функции — ошибка при нажатии.
    if (rxEvName(a.name) === a.name) {
      if (a.value && typeof a.value === 'object' && a.value.hix != null) pr[a.name] = (e) => { if (ev) ev({ hix: a.value.hix, type: a.name, el: e && e.currentTarget, nev: e, form: nd.tag === 'form', val: e && (e.type === 'change' || e.type === 'input') && e.currentTarget ? e.currentTarget.value : undefined }); };
      else if (typeof a.value === 'string' || (a.value && typeof a.value === 'object' && typeof a.value.val === 'string')) pr[a.name] = (e) => { if (ev) ev({ str: a.name, type: a.name, el: e && e.currentTarget }); };
      return;
    }
    const v = rxAttrVal(a.value);
    if (a.name === 'className' || a.name === 'class') pr.className = v;
    else if (a.name.toLowerCase() === 'classname') return;          // React ставит атрибут classname: стиля нет
    else if (a.name === 'src') pr.src = RX_IMG[v] || v;
    else if (a.name === 'for') pr.htmlFor = v;
    else if (/^(type|placeholder|alt|id|href|value|width|height|title|name)$/.test(a.name)) pr[a.name === 'value' ? 'defaultValue' : a.name] = v;
    else if (a.name.indexOf('-') > 0) pr[a.name] = v;                 // class-name и т. п. — в DOM как есть
    else if (a.name === 'style' && a.value && typeof a.value === 'object' && rxIsObj(a.value.val)) pr.style = rxStyleReact(a.value.val);
  });
  if (nd.tag === 'input') pr.readOnly = true;
  // Кнопка внутри формы (с Урока 20) — отправка формы, как в браузере (type="submit" или без type); остальные — просто кнопки.
  if (nd.tag === 'button') pr.type = fm && (!pr.type || pr.type === 'submit') ? 'submit' : 'button';
  return pr;
}
function rxRender(nd, key, vars, hov, ev, ci, fm) {
  if (!nd) return null;
  if (nd.t === 'text') return nd.v;
  if (nd.t === 'expr') {
    if ('val' in nd) return rxShow(nd.val);
    const v = vars && Object.prototype.hasOwnProperty.call(vars, nd.expr) ? vars[nd.expr] : /^["'].*["']$/.test(nd.expr) ? nd.expr.slice(1, -1) : '';
    return String(v);
  }
  if (nd.icon) return rxIconEl(nd, key);
  // <title> React 19 переносит в head: на странице его нет, его текст — название вкладки (RxChrome).
  if (nd.t === 'el' && nd.tag === 'title') return null;
  // ci (с Урока 13): номера экземпляров, чей корень этот элемент, — data-rxi; по нему подсвечивается перерисованный компонент.
  const ck = nd.t === 'comp' && nd.inst ? (ci ? ci + ' ' : '') + nd.inst.id : nd.t === 'frag' ? ci : undefined;
  // key из map (с Урока 16) — ключ React: при key={номер} узлы берутся по месту, как в живом React; повтор — свой хвост.
  const ks = {};
  const kids = nd.kids.map((k, i) => { let kk = i; if (k.key != null) { kk = 'k:' + k.key; if (ks[kk]) kk += '#' + i; ks[kk] = 1; } return rxRender(k, kk, vars, hov, ev, ck, fm || (nd.t === 'el' && nd.tag === 'form')); });
  if (nd.t === 'frag' || nd.t === 'comp') return React.createElement(React.Fragment, { key: key }, ...kids);
  // Неизвестный строчный тег браузер создаёт пустым элементом без вида (в Elements — своим именем).
  if (!RX_HTML.has(nd.tag)) return React.createElement('span', { key: key, className: 'rx-unk' }, ...kids);
  if (nd.tag === 'img') {
    // Файла нет среди картинок проекта — сломанная картинка, как в Chrome: значок и текст alt (запроса к серверу урока нет).
    const pr = rxProps(nd, key);
    if (pr.src && /^data:/.test(pr.src)) return React.createElement('img', pr);
    return React.createElement('span', { key: key, className: 'rx-broken' + (pr.className ? ' ' + pr.className : ''), title: pr.src || '' }, React.createElement('i', { 'aria-hidden': true }), pr.alt || '');
  }
  if (nd.tag === 'input' && rxInputLive(nd)) {
    const pr = Object.assign(rxProps(nd, key, ev, fm), ci ? { 'data-rxi': ci } : null);
    const va = nd.attrs.find((a) => a.name === 'value');
    const v = va ? rxAttrRaw(va) : undefined;
    delete pr.defaultValue; delete pr.readOnly;
    return React.createElement(RxInput, { key: key, pr, val: v === undefined || v === null ? null : typeof v === 'object' ? '[object Object]' : String(v) });
  }
  if (RX_VOID[nd.tag]) return React.createElement(nd.tag, Object.assign(rxProps(nd, key, ev, fm), ci ? { 'data-rxi': ci } : null));
  const pr = rxProps(nd, key, ev, fm);
  if (ci) pr['data-rxi'] = ci;
  // Отправка формы (с Урока 20): настоящий браузер ушёл бы со страницы урока — отправку всегда отменяем, а что было бы,
  // решает программа ученика (submit: preventDefault() вызван — страница на месте, нет — перезагрузка, rows.reload).
  if (nd.tag === 'form') {
    const user = pr.onSubmit;
    pr.onSubmit = (e) => { if (e) e.preventDefault(); if (user) user(e); else if (ev) ev({ submit: true, type: 'onSubmit', el: e && e.currentTarget }); };
  }
  // Ссылка (с Урока 22): окно урока никуда не уходит — переход решает RxChrome (Link — без перезагрузки, <a href> — с ней).
  if (nd.tag === 'a') {
    const user = pr.onClick, href = pr.href;
    pr.onClick = (e) => { if (e) e.preventDefault(); if (user) user(e); if (ev && href != null && !/^(https?:|mailto:|#)/.test(String(href))) ev({ nav: String(href), link: nd.link || null, type: 'nav', el: e && e.currentTarget }); };
  }
  // Курсор показа над styled-компонентом (с Урока 11): класс rx-hov включает его «&:hover».
  if (hov && nd.sc && (hov === true || hov === nd.sc)) pr.className = (pr.className ? pr.className + ' ' : '') + 'rx-hov';
  return React.createElement(nd.tag, pr, ...kids);
}
// Поля ввода (с Урока 18): value атрибута — управляемое поле (значение не undefined/null); список по порядку в дереве.
const rxAttrRaw = (a) => (typeof a.value === 'string' ? a.value : a.value && typeof a.value === 'object' && 'val' in a.value ? a.value.val : a.value === true ? true : undefined);
function rxInputs(tree) {
  const out = [];
  const walk = (nd) => {
    if (!nd || (nd.t !== 'el' && nd.t !== 'frag' && nd.t !== 'comp')) return;
    if (nd.t === 'el' && nd.tag === 'input') { const a = nd.attrs.find((x) => x.name === 'value'); const v = a ? rxAttrRaw(a) : undefined; out.push(v !== undefined && v !== null); }
    nd.kids.forEach(walk);
  };
  walk(tree);
  return out;
}
const rxInputLive = (nd) => nd.attrs.some((a) => a.name === 'value' || a.name === 'onChange' || a.name === 'onInput');
// Поле страницы, в которое можно печатать (с Урока 18): DOM держит текст сам, управляемое значение (val) ставится после
// каждой отрисовки; обработчик не изменил состояние — текст возвращается, как у React. Без onChange — буквы не появляются.
function RxInput({ pr, val }) {
  const ref = React.useRef(null);
  const vr = React.useRef(val);
  vr.current = val;
  React.useLayoutEffect(() => { const el = ref.current; if (el && val != null && el.value !== String(val)) el.value = String(val); });
  const back = () => { const el = ref.current; requestAnimationFrame(() => { if (el && vr.current != null && el.value !== String(vr.current)) el.value = String(vr.current); }); };
  const wrap = (f) => (f ? (e) => { f(e); back(); } : undefined);
  // Без обработчика управляемое поле возвращает текст сразу (как React): курсор в поле есть, а буквы не появляются.
  const revert = (e) => { if (vr.current != null) e.currentTarget.value = String(vr.current); };
  const p = Object.assign({}, pr, { ref, defaultValue: val != null ? String(val) : undefined, onChange: wrap(pr.onChange), onInput: pr.onInput ? wrap(pr.onInput) : !pr.onChange && val != null ? revert : undefined });
  return React.createElement('input', p);
}
// Строки панели Elements (пустой тег <> на странице не появляется).
function rxDom(tree) {
  const rows = [{ d: 0, open: 'div', attrs: [['id', 'root']] }];
  const walk = (nd, d) => {
    if (nd.t === 'frag' || nd.t === 'comp') { nd.kids.forEach((k) => walk(k, d)); return; }
    if (nd.t !== 'el') return;
    if (nd.icon) {
      rows.push({ d, open: 'svg', attrs: rxIconDom(nd) });
      nd.icon[1].forEach((c) => rows.push({ d: d + 1, open: c[0], attrs: Object.entries(c[1]).map(([k, v]) => [k, String(v).length > 26 ? String(v).slice(0, 24) + '\u2026' : String(v)]), close: true, text: '' }));
      rows.push({ d, end: 'svg' });
      return;
    }
    const tg = nd.tag.toLowerCase();
    if (tg === 'title') return;
    const attrs = [];
    nd.attrs.forEach((a) => {
      if (/^on/i.test(a.name) || a.name === 'key' || /^(\$|__)/.test(a.name) || (a.value && typeof a.value === 'object' && rxIsFn(a.value.val))) return;   // события, key, $-props styled и функции React в DOM не ставит
      // undefined / null / false — атрибута нет (React 19; с Урока 17: <img> без src у пустой карточки).
      if (a.value && typeof a.value === 'object' && 'expr' in a.value && 'val' in a.value && (a.value.val == null || a.value.val === false)) return;
      if (a.name !== 'style') { attrs.push([rxDomName(a.name), rxAttrVal(a.value)]); return; }
      const st = a.value && typeof a.value === 'object' ? rxStyleText(a.value.val) : null;
      if (st) attrs.push(['style', st]);
    });
    const flat = [];
    const fl = (k) => (k.t === 'frag' || k.t === 'comp' ? k.kids.forEach(fl) : flat.push(k));
    nd.kids.forEach(fl);
    const onlyText = flat.length > 0 && flat.every((k) => k.t === 'text' || k.t === 'expr');
    if (RX_VOID[tg]) { rows.push({ d, open: tg, attrs, void: true }); return; }
    if (!flat.length || onlyText) { rows.push({ d, open: tg, attrs, text: rxTextOf(nd), close: true }); return; }
    rows.push({ d, open: tg, attrs });
    // Пустой текст (false, null из && — с Урока 18 замечено в Elements) React в DOM не ставит.
    flat.forEach((k) => { if (k.t !== 'text' && k.t !== 'expr') { walk(k, d + 1); return; } const t = k.t === 'text' ? k.v : rxShow(k.val); if (t !== '' && t != null) rows.push({ d: d + 1, txt: t }); });
    rows.push({ d, end: tg });
  };
  if (tree) walk(tree, 1);
  rows.push({ d: 0, end: 'div' });
  return rows;
}
// ── Выражения в { } (с Урока 4) ─────────────────────────────────────────────
// Значение выражения считает ядро движка JS курса (tools/jsengine/jsengine-core.jsx — подключается уроком; без него выражения
// не считаются, как в Уроке 3). Строки и числа печатаются, true / false / null / undefined — ничего (как в React 19).
const rxShow = (v) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : Array.isArray(v) ? v.map(rxShow).join('') : '');
const rxAttrVal = (v) => (typeof v === 'string' ? v : v && typeof v === 'object' && 'expr' in v ? ('val' in v ? (v.val == null || typeof v.val === 'boolean' ? '' : String(v.val)) : '') : '');
function rxTextOf(nd) {
  if (!nd) return '';
  if (nd.t === 'text') return nd.v;
  if (nd.t === 'expr') return 'val' in nd ? rxShow(nd.val) : '';
  return (nd.kids || []).map(rxTextOf).join('');
}
function rxFind(nd, tag, i) {
  const out = [];
  const walk = (x) => { if (!x || (x.t !== 'el' && x.t !== 'frag' && x.t !== 'comp')) return; if (x.t === 'el' && x.tag === tag) out.push(x); x.kids.forEach(walk); };
  walk(nd);
  return out[i || 0] || null;
}
// Объявления в App до return (и над функцией) + по строке на каждое выражение. Ошибка — как у React: первая по порядку.
// С Урока 7 — props: на каждый тег компонента строка «const __pK = { имя: значение };» (считается в области родителя), выражения
// внутри компонента — функцией с его параметром: «function __fI(props) { return (…); } const __rxI = __fI(__pK);».
// this в функции — undefined (this.props — TypeError, как в React). name без объявления — window.name браузера: пустая строка.
const rxId = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));
const rxNoThis = (x) => String(x).replace(/\bthis\b/g, '(undefined)');
// {{children}} — объект с короткой записью { a, b } (с Урока 8): ядро JS её не знает — «{ a: a, b: b }».
const rxShort = (x) => (/^\s*\{\s*[A-Za-z_$][\w$]*(\s*,\s*[A-Za-z_$][\w$]*)*\s*,?\s*\}\s*$/.test(x) ? '{ ' + x.trim().slice(1, -1).split(',').map((k) => k.trim()).filter(Boolean).map((k) => k + ': ' + k).join(', ') + ' }' : x);
// Деструктуризация массива (с Урока 13): ядро JS её не знает — «const [a, b] = X;» → «const __a1 = __it(X); const a = __a1[0]; …»
// в той же строке (номера строк прежние). __it — проверка «можно ли разложить»; ошибки — текстами V8 (rxDestrErr).
const RX_DESTR = /^(\s*)(const|let|var)\s*\[\s*([^\]]*?)\s*\]\s*=\s*(.+?)\s*;?\s*$/;
function rxDestr(x, n, info) {
  const m = RX_DESTR.exec(x);
  if (!m) return x;
  const names = m[3].split(',').map((t) => t.trim());
  if (!names.every((t) => t === '' || RX_IDR.test(t))) return x;
  const t = '__a' + n;
  const cm = /^([A-Za-z_$][\w$.]*)\s*\(/.exec(m[4]);
  const out = m[1] + m[2] + ' ' + t + ' = __it(' + m[4] + ', ' + n + '); ' + names.map((v, i) => (v ? m[2] + ' ' + v + ' = ' + t + '[' + i + ']; ' : '')).join('');
  info.set(out, { callee: cm ? cm[1] : null, rhs: m[4] });
  info.set('#' + n, info.get(out));
  return out;
}
// Глубина скобок строки без строк в кавычках (с Урока 20): «useState([» — +2, «]);» — −2.
const rxDepthOf = (x) => { let d = 0; String(x).replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`/g, '').replace(/[([{]/g, () => { d += 1; return ''; }).replace(/[)\]}]/g, () => { d -= 1; return ''; }); return d; };
// Деструктуризация объекта (с Урока 23: «const { id } = useParams();»): «const __oN = (X); const id = __oN.id;» в той же строке.
const RX_ODESTR = /^(\s*)(const|let|var)\s*\{\s*([A-Za-z_$][\w$]*(?:\s*,\s*[A-Za-z_$][\w$]*)*)\s*,?\s*\}\s*=\s*(.+?)\s*;?\s*$/;
const rxODestr = (x, n) => { const m = RX_ODESTR.exec(x); if (!m) return x; const t = '__o' + n; return m[1] + 'const ' + t + ' = (' + m[4] + '); ' + m[3].split(',').map((v) => v.trim()).map((v) => m[2] + ' ' + v + ' = ' + t + '.' + v + '; ').join(''); };
const rxDestrNames = (x) => { const m = RX_DESTR.exec(x) || RX_ODESTR.exec(x); return m ? m[3].split(',').map((t) => t.trim()).filter((t) => RX_IDR.test(t)) : []; };
function rxDestrErr(text, d) {
  if (!d) return text;
  if (/Cannot read properties of null \(reading '__rxIt\d*'\)/.test(text)) return 'TypeError: ' + (d.callee ? d.callee + ' is not a function or its return value is not iterable' : d.rhs + ' is not iterable');
  const m = /TypeError: (\S+) is not a function$/.exec(text);
  if (m && d.callee === m[1]) return text + ' or its return value is not iterable';
  return text;
}
// useState вне отрисовки (в обработчике) — ошибка React 19 (сверено с живым, 15.12.2026).
const RX_HOOK_ERR = 'Error: Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.';
// Хуки урока: хранилище __S (ключ «экземпляр:номер»), __Sk — есть ли значение, __U — очередь set, __C — что изменилось,
// __Q (с Урока 14) — как прошла очередь: [ключ, «fn» или «val», было, стало] на каждый set — лента «Navbat».
// set во время отрисовки — __RP (перерисовка сразу; больше 25 раз — «Too many re-renders»).
const RX_HOOKS_PRE = [
  'function __useState(init) { if (!__R) { return null.__rxHook; } let key = __H + ":" + __K; __K = __K + 1; if (__Sk[key] !== true) { __S[key] = typeof init === "function" ? init() : init; __Sk[key] = true; } let set = (x) => { if (__R) { __RP = __RP + 1; __RH = __RC; __RK = key; } __U.push([key, x]); }; if (__SETS !== null) { __SETS.push([set, key]); } return [__S[key], set]; }',
  'function __ap(u) { let nv = typeof u[1] === "function" ? u[1](__S[u[0]]) : u[1]; __Q.push([u[0], typeof u[1] === "function" ? "fn" : "val", __S[u[0]], nv]); if (nv !== __S[u[0]]) { __C[u[0]] = true; } __S[u[0]] = nv; }'
];
const RX_IT_PRE = 'function __it(v, n) { if (typeof v === "string") { return v; } if (v === null || v === undefined || typeof v !== "object" || v.length === undefined) { return null["__rxIt" + n]; } return v; }';
const rxLit = (v) => (v === undefined ? 'undefined' : typeof v === 'number' && !isFinite(v) ? String(v) : JSON.stringify(v));
// Имена, что файл взял из react: useState — хук урока, остальное пока undefined (как имя, которого нет в модуле).
const rxHookBind = (h) => (h ? h.named.map((n) => 'const ' + n + ' = ' + (n === 'useState' ? '__useState' : n === 'useEffect' ? '__useEffect' : 'undefined') + '; ').join('') + (h.def ? 'const ' + h.def + ' = { useState: __useState }; ' : '') + (h.rr || []).map((n) => 'const ' + n + ' = ' + (n === 'useParams' ? '__useParams' : 'undefined') + '; ').join('') + (h.i18n || []).map((n) => 'const ' + n + ' = ' + (n === 'useTranslation' ? '__useTranslation' : 'undefined') + '; ').join('') + (h.ax ? 'const ' + h.ax + ' = __axios; ' : '') : '');
// ── useEffect (с Урока 25) ─────────────────────────────────────────────────────────────────────────────────
// Эффекты — второй прогон программы после отрисовки (первый остаётся прежним): __fxRun запускает эффекты, у которых
// нет массива, массив изменился (сравнение по элементам, как Object.is; сеттер useState — один и тот же) или это первый
// показ; в разработке (StrictMode) новый эффект — запуск, очистка, запуск, как у живого React 19. Таймеры — свои
// setInterval / setTimeout: колбэк остаётся в программе того прогона, где эффект его поставил (owner), тик выполняет его там
// же с текущим состоянием (замыкание видит старые значения, функция в set — новое состояние, как в браузере). Очистка
// старого эффекта — в его прогоне. Реестр между сборками: deps (отпечатки массивов), owners, clf (есть ли очистка), timers,
// tid (номер таймера), now (время страницы, мс), nest (обновления подряд из эффектов), title (document.title).
// Ядро JS не знает JSON / Object / Array — отпечаток массива собирается строкой.
const rxFxLit = (m) => '{ ' + Object.keys(m || {}).map((k) => JSON.stringify(k) + ': ' + (m[k] === null ? 'null' : JSON.stringify(m[k]))).join(', ') + ' }';
const rxStLit = (st) => '{ ' + Object.keys(st || {}).map((k) => JSON.stringify(k) + ': ' + rxLit(st[k])).join(', ') + ' }';
const RX_FX_MAX = 'Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn\'t have a dependency array, or one of the dependencies changes on every render.';
let rxFxNonce = 0;
function rxFxPre(fxc) {
  rxFxNonce += 1;
  return [
    'let __FX = []; let __FD = ' + rxFxLit(fxc.deps) + '; let __FDN = {}; let __FK = []; let __FXR = []; let __FXO = []; let __FXB = null; let __FXW = []; let __CL = {}; let __CLF = {}; let __TM = {}; let __TID = ' + (fxc.tid || 0) + '; let __TL = []; let __FXU = 0; let __FXN = "' + rxFxNonce + '"; __SETS = [];',
    'function __useEffect(fn, deps) { if (!__R) { return null.__rxHook; } let key = __H + ":" + __K; __K = __K + 1; __FX.push([key, fn, deps]); }',
    'function __fxT1(v) { let t = typeof v; if (t === "number") { return "n" + String(v); } if (t === "boolean") { return "b" + String(v); } if (t === "string") { return "s" + v; } if (v === undefined) { return "u"; } if (v === null) { return "z"; } for (let i = 0; i < __SETS.length; i++) { if (__SETS[i][0] === v) { return "f" + __SETS[i][1]; } } __FXU = __FXU + 1; return "#" + __FXN + "." + __FXU; }',
    'function __fxTok(d) { if (d === undefined || d === null) { return null; } if (typeof d !== "string" && (typeof d !== "object" || d.length === undefined)) { return "~"; } let s = "["; for (let i = 0; i < d.length; i++) { s = s + __fxT1(d[i]) + "|"; } return s; }',
    'function __fxCall(k, f) { let c = f(); __FXR.push(k); if (typeof c === "function") { __CL[k] = c; __CLF[k] = true; } else { __CL[k] = undefined; __CLF[k] = false; } }',
    'function __fxRun(dev) { let run = []; for (let i = 0; i < __FX.length; i++) { let e = __FX[i]; let tk = __fxTok(e[2]); let pv = __FD[e[0]]; let nw = pv === undefined; __FDN[e[0]] = tk; __FK.push(e[0]); if (typeof e[1] !== "function") { __FXB = e[0]; return; } if (nw && dev && e[2] !== undefined && e[2] !== null && (typeof e[2] !== "object" || e[2].length === undefined)) { __FXW.push(typeof e[2]); } if (nw || tk === null || pv === null || tk !== pv) { run.push(e); if (!nw) { __FXO.push(e[0]); } } } for (let j = 0; j < run.length; j++) { __fxCall(run[j][0], run[j][1]); } if (dev) { let nn = []; for (let j = 0; j < run.length; j++) { if (__FD[run[j][0]] === undefined) { nn.push(run[j]); } } for (let j = 0; j < nn.length; j++) { if (__CLF[nn[j][0]] === true) { __CL[nn[j][0]](); } } for (let j = 0; j < nn.length; j++) { __fxCall(nn[j][0], nn[j][1]); } } }',
    'function setInterval(cb, ms) { __TID = __TID + 1; __TM[__TID] = cb; __TL.push(["s", __TID, ms, "i"]); return __TID; }',
    'function setTimeout(cb, ms) { __TID = __TID + 1; __TM[__TID] = cb; __TL.push(["s", __TID, ms, "t"]); return __TID; }',
    'function clearInterval(id) { __TL.push(["c", id]); }',
    'function clearTimeout(id) { __TL.push(["c", id]); }'
  ];
}
// ── axios (с Урока 27) ─────────────────────────────────────────────────────────────────────────────────────
// Promise — объект программы (в ядре JS его нет): then / catch / finally, цепочки, ответ — Promise тоже ждём. axios.get /
// axios.post ставят запрос таймером прогона («a»: метод и адрес); ответ приходит по часам окна (rxTick): __axSet решает
// Promise ответом учебного сервера или ошибкой AxiosError (4xx). Отклонённый Promise без обработчика — в __AXE
// («Uncaught (in promise) …»). Вид в консоли — JE_EXT.oshow (rx-api.jsx): «Promise {<pending>}», ответ — как у axios.
// Часы окна в миг нажатия (с Урока 28): RxChrome ставит перед click — запрос из обработчика уходит в это время.
const RX_CLICK = { t: 0 };
const RX_AX_PRE = [
  'let __AXP = {}; let __AXE = [];',
  'function __axMk() { let p = { __rxP: true, st: "pending", v: undefined, q: [] }; p.then = function (f, r) { return __axThen(p, f, r, "t"); }; p.catch = function (r) { return __axThen(p, undefined, r, "t"); }; p.finally = function (f) { return __axThen(p, f, f, "f"); }; return p; }',
  'function __axThen(p, f, r, k) { let p2 = __axMk(); let h = [f, r, p2, k]; if (p.st === "pending") { p.q.push(h); } else { __axRun(p, h); } return p2; }',
  'function __axRun(p, h) { let ok = p.st === "fulfilled"; if (h[3] === "f") { if (typeof h[0] === "function") { h[0](); } __axSet(h[2], ok, p.v); return; } let cb = ok ? h[0] : h[1]; if (typeof cb !== "function") { __axSet(h[2], ok, p.v); return; } let r = cb(p.v); if (r !== null && typeof r === "object" && r.__rxP === true) { r.then((x) => __axSet(h[2], true, x), (e) => __axSet(h[2], false, e)); } else { __axSet(h[2], true, r); } }',
  'function __axSet(p, ok, v) { if (p.st !== "pending") { return; } p.st = ok ? "fulfilled" : "rejected"; p.v = v; let q = p.q; p.q = []; if (!ok && q.length === 0) { __AXE.push(v); } for (let i = 0; i < q.length; i++) { __axRun(p, q[i]); } }',
  'function __axReq(m, url) { __TID = __TID + 1; let p = __axMk(); __AXP[__TID] = p; __TL.push(["s", __TID, 0, "a", m, "" + url]); return p; }',
  'const __axios = { get: function (url) { return __axReq("GET", url); }, post: function (url) { return __axReq("POST", url); } };'
];
// Строка в прогоне owner (очистка, тик): строки с ошибкой не запоминаются (иначе повтор остановился бы на них).
function rxFxExec(O, line) {
  let t;
  try { t = jsTrace(O.prog.concat(O.tail, [line]), 'App.jsx'); } catch (e) { return null; }
  const items = t.items.slice(O.n);
  const bad = items.some((it) => it.type === 'err');
  if (!bad) { O.tail.push(line); O.n = t.items.length; }
  const mv = (n) => { const v = memVal(t, n); return v ? v.val : undefined; };
  const c = mv('__C');
  return { items, bad, tl: mv('__TL') || [], tid: mv('__TID'), state: mv('__S'), changed: c && typeof c === 'object' ? Object.keys(c) : [], title: (mv('document') || {}).title, axe: mv('__AXE') || [] };
}
// Строка консоли из прогона owner: ошибка — красная, с местом в App.jsx.
const rxFxRows = (items, O) => items.filter((it) => it.type === 'log' || it.type === 'err').map((it) => (it.type === 'log' ? { lvl: 'log', text: it.text } : { lvl: 'error', text: 'Uncaught ' + it.text.replace(/^Uncaught /, ''), sub: '    at App.jsx:' + ((O && O.lineOf && O.lineOf(it.line)) || 0) }));
// Таймеры: «s» — поставить (owner — прогон, где лежит колбэк), «c» — снять. Больше 24 сразу — не ставим (страница и так «сыплется»).
function rxFxTimers(reg, tl, O) {
  (tl || []).forEach((op) => {
    if (op[0] === 'c') { reg.timers = reg.timers.filter((x) => x.id !== op[1]); return; }
    if (reg.timers.length >= 24) { reg.cap = true; return; }
    // Запрос axios (с Урока 27): срок — время ответа учебного сервера; строка Network — сразу, «pending» до ответа.
    if (op[3] === 'a') {
      // Ответ решается, когда запрос ушёл (с Урока 28: режим сети учебного сервера — tez / sekin / yo'q).
      const ax = typeof rxAxResp === 'function' ? rxAxResp(op[4], op[5]) : { ms: 200, status: 404, ok: false, name: String(op[5]), full: String(op[5]), text: '', lit: '{}' };
      const at = reg.now || 0;
      reg.timers.push({ id: op[1], ms: ax.ms, step: ax.ms, kind: 'a', owner: O, due: at + ax.ms, ax: { m: op[4], url: op[5], r: ax } });
      reg.net = (reg.net || []).concat([{ id: op[1], m: op[4], url: op[5], name: ax.name, status: ax.status, fail: ax.fail || null, text: ax.text, ms: ax.ms, at, done: at + ax.ms, full: ax.full }]).slice(-200);   // запросы без конца — список не растёт бесконечно
      return;
    }
    const ms = Math.max(Number(op[2]) || 0, 0);
    reg.timers.push({ id: op[1], ms, step: Math.max(ms, 10), kind: op[3], owner: O, due: (reg.now || 0) + Math.max(ms, 1) });
  });
}
// Итог эффектов сборки: очистки прежних (в их прогонах), свои эффекты, таймеры; rows — строки консоли по порядку.
function rxFxApply(fx, prev) {
  const P = prev || {};
  const reg = { deps: fx.deps || P.deps || {}, owners: Object.assign({}, P.owners || {}), clf: Object.assign({}, P.clf || {}), timers: (P.timers || []).map((x) => Object.assign({}, x)), net: (P.net || []).slice(), tid: P.tid || 0, now: P.now || 0, nest: P.nest || 0, title: fx.title != null ? fx.title : P.title != null ? P.title : null };
  const rows = [];
  if (!fx.prog) return { reg, rows };
  const gone = Object.keys(reg.owners).filter((k) => fx.keys.indexOf(k) < 0);
  const cl = fx.upd.concat(gone).filter((k) => reg.clf[k] && reg.owners[k]);
  const byO = [];
  cl.forEach((k) => { const O = reg.owners[k]; let g = byO.find((x) => x.O === O); if (!g) byO.push(g = { O, keys: [] }); g.keys.push(k); });
  byO.forEach((g) => {
    const r = rxFxExec(g.O, '__TL = []; __TID = ' + reg.tid + '; __U = []; __C = {}; __Q = []; ' + g.keys.map((k) => 'if (__CLF[' + JSON.stringify(k) + '] === true) { __CL[' + JSON.stringify(k) + '](); }').join(' '));
    if (!r) return;
    rows.push(...rxFxRows(r.items, g.O));
    rxFxTimers(reg, r.tl, g.O);
    if (r.tid != null) reg.tid = r.tid;
  });
  gone.forEach((k) => { delete reg.owners[k]; delete reg.clf[k]; });
  const me = { prog: fx.prog, n: fx.n, tail: [], lineOf: fx.lineOf };
  fx.ran.forEach((k) => { reg.owners[k] = me; reg.clf[k] = !!fx.clf[k]; });
  rxFxTimers(reg, fx.tl, me);
  reg.tid = fx.tid || reg.tid;
  fx.warnT.forEach((t) => rows.push({ lvl: 'error', text: 'useEffect received a final argument that is not an array (instead, received `' + t + '`). When specified, the final argument must be an array.' }));
  rows.push(...fx.logs);
  return { reg, rows };
}
// Время страницы t (мс): срабатывают таймеры, чей срок пришёл, по порядку; новое состояние — новая сборка (её эффекты тоже).
// Ответ — { rows, b, sub }: строки консоли, сборка после всех тиков, кого перерисовали.
function rxTick(b0, t) {
  let b = b0;
  const rows = [];
  let sub = [];
  let net = false;
  for (let g = 0; g < 40; g++) {
    const box = b && b.fxBox;
    if (!box || !box.reg.timers.length) break;
    let tm = null;
    box.reg.timers.forEach((x) => { if (x.due <= t && (!tm || x.due < tm.due || (x.due === tm.due && x.id < tm.id))) tm = x; });
    if (!tm) break;
    const reg = Object.assign({}, box.reg, { timers: box.reg.timers.map((x) => Object.assign({}, x)), net: (box.reg.net || []).slice(), now: tm.due, nest: 0 });
    const tt = reg.timers.find((x) => x.id === tm.id);
    if (tt.kind === 'i') tt.due += tt.step; else reg.timers = reg.timers.filter((x) => x !== tt);
    // Ответ axios (с Урока 27): Promise решается ответом или ошибкой; ошибка в then — «Uncaught (in promise)».
    const ax = tm.kind === 'a' ? (tm.ax.r || (typeof rxAxResp === 'function' ? rxAxResp(tm.ax.m, tm.ax.url) : null)) : null;
    if (tm.kind === 'a') net = true;
    const axOk = ax && (ax.ok != null ? ax.ok : ax.status < 400);
    const call = ax ? '__AXE = []; __axSet(__AXP[' + tm.id + '], ' + (axOk ? 'true' : 'false') + ', ' + ax.lit + ');' : '__TM[' + tm.id + ']();';
    const r = rxFxExec(tm.owner, '__TL = []; __TID = ' + reg.tid + '; __S = ' + rxStLit(b.state) + '; __U = []; __C = {}; __Q = []; ' + call + ' __U.forEach(__ap);');
    if (!r) { box.reg = reg; break; }
    if (ax && ax.fail) rows.push({ lvl: 'error', text: tm.ax.m + ' ' + ax.full + ' ' + ax.fail, sub: '    dispatchXhrRequest @ axios.js?v=' + RX_DEPV + ':1683' });
    else if (ax && ax.status >= 400) rows.push({ lvl: 'error', text: tm.ax.m + ' ' + ax.full + ' ' + ax.status + ' (' + (ax.status === 404 ? 'Not Found' : 'Error') + ')', sub: '    dispatchXhrRequest @ axios.js?v=' + RX_DEPV + ':1683' });
    rows.push(...rxFxRows(r.items, tm.owner).map((w) => (ax && w.lvl === 'error' ? Object.assign({}, w, { text: w.text.replace(/^Uncaught /, 'Uncaught (in promise) ') }) : w)));
    if (ax) (r.axe || []).forEach((e) => rows.push({ lvl: 'error', text: 'Uncaught (in promise) ' + (e && e.__rxAxE ? 'AxiosError: ' + e.message : 'Error'), sub: '    at settle (axios.js?v=' + RX_DEPV + ':1251:12)' }));
    rxFxTimers(reg, r.tl, tm.owner);
    if (r.tid != null) reg.tid = r.tid;
    if (r.title != null) reg.title = r.title;
    if (r.bad || !r.changed.length || !b.rebuild) { box.reg = reg; continue; }
    const sb = rxSub(b.insts || [], r.changed.map((k) => k.split(':')[0]));
    const rd = Object.assign({}, b.renders || {});
    sb.forEach((id) => { rd[id] = (rd[id] || 0) + 1; });
    const nb = b.rebuild(r.state, rd, reg);
    if (nb && nb.ok && !nb.rt) { (nb.rgroups || []).forEach((gr) => { const id = gr.k === 'App' ? 'A' : gr.k.charAt(0) === 'i' ? gr.k.slice(1) : null; if (id && sb.indexOf(id) >= 0) rows.push(...gr.rows, ...(nb.prod ? [] : gr.rows)); }); rows.push(...(nb.fxRows || [])); }
    else if (nb) rows.push(...(nb.warns || []));
    // Предупреждение о key после ответа сервера (с Урока 27: список пришёл в then) — как после нажатия, по разу на текст.
    if (nb && nb.ok && !nb.rt) { const had = (b.warns || []).map((w) => w.text); const seen = {}; (nb.warns || []).forEach((w) => { if (w.lvl === 'error' && /unique "key"|same key/.test(w.text) && had.indexOf(w.text) < 0 && !seen[w.text]) { seen[w.text] = 1; rows.push(Object.assign({}, w)); } }); }
    sub = sb;
    b = nb;
    if (!nb || !nb.fxBox) break;
  }
  return { rows, b, sub, net };
}
function rxEval(code, tree, ctx) {
  if (typeof jsTrace !== 'function') return null;
  const lines = code.split('\n');
  const fa = lines.findIndex((x) => /^function App\(\) \{/.test(x));
  let ra = lines.findIndex((x, i) => i > fa && /return \($/.test(x));
  if (ra < 0) {   // return в одну строку (с Урока 12) — только внутри самой App
    const fApp = rxFuncs(code).find((f) => f.name === 'App');
    ra = lines.findIndex((x, i) => i > fa && fApp && i < fApp.end && /^ {0,2}return\s*<.*>\s*;?\s*$/.test(x));
  }
  if (fa < 0 || ra < 0) return null;
  // Над App — объявления; функции-компоненты (с Урока 5) в программу не идут: их JSX разобран отдельно.
  const inFn = {};
  rxFuncs(code).forEach((f) => { if (f.name !== 'App') for (let k = f.l; k <= f.end; k++) inFn[k] = 1; });
  const top = lines.slice(0, fa).filter((x, i) => !inFn[i + 1] && x.trim() && !/^\s*(import|export)\b/.test(x));
  const decl = top.concat(lines.slice(fa + 1, ra));
  const declX = decl.length ? rxJsxCode(decl.join('\n')).split('\n') : [];   // JSX в объявлениях — объектами (с Урока 16)
  const ex = [];
  const slots = {};
  // g (с Урока 15) — условие, при котором строка считается: теги внутри выражения (ветка «? :» / «&&») и деревья
  // раннего return — только если выбраны. Без условий программа прежняя.
  const gAnd = (g, c) => (g ? g + ' && ' : '') + c;
  const walk = (nd, par, g) => {
    if (!nd) return;
    if (nd.t === 'expr' || nd.cx) {
      const ix = ex.length;
      ex.push({ nd, par, kid: true, scope: nd.scope, g });
      if (nd.jsx) nd.jsx.forEach((k, j) => walk(k, par, gAnd(g, '__rx' + ix + ' === "⟦rxJ' + j + '⟧"')));
      // Компоненты из map (с Урока 17, второй проход rxBuild): props — из значения этого выражения (__rxN[i].a.имя).
      if (nd.dkids) nd.dkids.forEach((k) => { (k.rxv || []).forEach((v) => { v.expr = v.expr0.replace(/__RXV/g, '__rx' + ix); }); walk(k, par, g); });
      return;
    }
    if (nd.t !== 'el' && nd.t !== 'frag' && nd.t !== 'comp') return;
    if (nd.t === 'comp' && nd.inst) {
      ex.push({ props: nd, scope: nd.pscope, nd: { l: nd.l }, g });
      if (nd.ckids) { slots[nd.inst.id] = nd.ckids; nd.ckids.forEach((k) => walk(k, nd.name, g)); }
      // Объявления компонента (с Урока 12): считаются один раз на экземпляр, до его выражений.
      if (nd.inst.decl) ex.push({ dcall: nd.inst, scope: nd.inst, nd: { l: nd.inst.declL }, g, dnode: nd });
      if (nd.inst.ret && nd.alts) {
        const L = '__L' + nd.inst.id + '.__ret';
        walk(nd.main, par, gAnd(g, L + ' === undefined'));
        nd.alts.forEach((a, j) => walk(a, par, gAnd(g, L + ' === "⟦rxR' + j + '⟧"')));
        return;
      }
    }
    if (nd.t === 'el') nd.attrs.forEach((a) => { if (a.value && typeof a.value === 'object' && 'expr' in a.value) ex.push({ nd: a.value, par: nd.tag, scope: a.value.scope, ev: rxEvName(a.name) === a.name ? a.name : null, g }); });
    nd.kids.forEach((k) => walk(k, nd.t === 'el' ? nd.tag : par, g));
  };
  walk(tree, 'App');
  if (!ex.length && !decl.some((x) => x.trim())) return null;
  const hk = (ctx && ctx.hooks) || {};
  const hm = Object.keys(hk).length > 0;
  const st0 = (ctx && ctx.state) || {};
  const dInfo = new Map();
  let dN = 0;
  // Деструктуризация на нескольких строках (с Урока 20: «useState([» … «]);»): первая строка кладёт результат в __aN,
  // имена объявляются в конце той строки, где скобки закрылись (номера строк прежние).
  let dPend = null;
  const rw = (x) => {
    if (dPend) {
      dPend.d += rxDepthOf(x);
      if (dPend.d > 0) return x;
      const p = dPend; dPend = null;
      return x + ' ' + p.names.map((v, i) => (v ? p.kind + ' ' + v + ' = __it(' + p.t + ', ' + p.n + ')[' + i + ']; ' : '')).join('');
    }
    const m = RX_DESTR.exec(x);
    if (m && rxDepthOf(m[4]) > 0) {
      const t = '__a' + (++dN);
      const cm = /^([A-Za-z_$][\w$.]*)\s*\(/.exec(m[4]);
      dInfo.set('#' + dN, { callee: cm ? cm[1] : null, rhs: m[4] });
      dPend = { d: rxDepthOf(m[4]), t, n: dN, kind: m[2], names: m[3].split(',').map((v) => v.trim()) };
      return m[1] + 'const ' + t + ' = ' + m[4];
    }
    if (!m && RX_ODESTR.test(x)) return rxODestr(x, ++dN);
    // «const { id = useParams();» — скобка не закрыта (с Урока 23): живой Vite показывает плашку разбора, страница не рисуется.
    if (!m && /^\s*(const|let|var)\s*\{/.test(x) && rxDepthOf(x) !== 0) return '@' + x;
    return m ? rxDestr(x, ++dN, dInfo) : x;
  };
  const anyD = decl.some((x) => RX_DESTR.test(x)) || ex.some((e) => e.dcall && e.dcall.decl.some((x) => RX_DESTR.test(x)));
  const capJ = (x) => typeof x === 'string' && /__rx: "[A-Z]/.test(x);
  const used = ex.some((e) => e.scope || (e.props && ((e.props.pattrs || []).length || e.props.ckids)) || (e.nd && capJ(e.nd.expr))) || declX.some(capJ);
  const scw = ex.some((e) => e.nd && e.nd.scw);
  // Короткая запись массивом [a, b]: props — объект, «object is not iterable» (как в живом Chrome).
  const arr = ex.find((e) => e.scope && rxParamOf(e.scope.param).kind === 'arr');
  const prm = (ctx && ctx.params) || {};
  const pre = (hm ? ['let __S = {}; let __Sk = {}; let __C = {}; let __U = []; let __Q = []; let __R = true; let __H = "A"; let __K = 0; let __RP = 0; let __RH = ""; let __RC = "A"; let __RK = ""; let __PD = false; let __EV = null; let __SETS = null; ' + Object.keys(st0).map((k) => '__S[' + JSON.stringify(k) + '] = ' + rxLit(st0[k]) + '; __Sk[' + JSON.stringify(k) + '] = true; ').join('') + rxHookBind(hk['App.jsx'])].concat(RX_HOOKS_PRE, ['function __useParams() { return { ' + Object.keys(prm).filter((k) => /^[A-Za-z_$][\w$]*$/.test(k)).map((k) => k + ': ' + JSON.stringify(prm[k])).join(', ') + ' }; }'], Object.keys(hk).some((f) => hk[f] && hk[f].i18n) ? [rxI18nPre(ctx && ctx.i18n)] : []) : [])
    .concat(anyD ? [RX_IT_PRE] : [])
    .concat(used && !decl.some((x) => /\b(let|const|var|function)\s+name\b/.test(x) || rxDestrNames(x).indexOf('name') >= 0) ? ['let name = "";'] : [])
    // Функция в шаблоне styled (с Урока 17): вызывается с props элемента; undefined / null / false — ничего (как styled 6).
    .concat(scw ? ['function __scI(f, p) { const v = typeof f === "function" ? f(p) : f; return v === undefined || v === null || v === false ? "" : "" + v; }'] : []);
  // useEffect и document.title (с Урока 25): пролог — только если они есть в коде (прежние уроки не меняются).
  // axios (с Урока 27): запросы — таймеры прогона эффектов, поэтому с axios пролог эффектов есть всегда; запрос в теле компонента
  // (без useEffect) тоже уходит: __TL прогона не обнуляется.
  const axOn = hm && Object.keys(hk).some((f) => hk[f] && hk[f].ax);
  const fxOn = hm && (axOn || Object.keys(hk).some((f) => hk[f] && (hk[f].named || []).indexOf('useEffect') >= 0));
  const docOn = /\bdocument\.title\b/.test(code);
  const fxc = (ctx && ctx.fx) || {};
  if (docOn) pre.push('const document = { title: ' + JSON.stringify(fxc.title != null ? fxc.title : 'kodi-run') + ' };');
  if (fxOn) pre.push(...rxFxPre(fxc));
  if (axOn) pre.unshift(...RX_AX_PRE); // до привязки «const axios = __axios;»
  // Короткая запись { a, b = 5 } (с Урока 8): ядро JS её не знает — разворачиваем в «let a = __o.a;».
  const sig = (sc) => {
    const pk = rxParamOf(sc.param);
    if (pk.kind !== 'obj') return [pk.kind === 'arr' ? '__o' : sc.param || '', ''];
    return ['__o', pk.items.map((it) => 'let ' + it.n + ' = ' + (it.def ? '(__o.' + it.n + ' === undefined ? (' + it.def + ') : __o.' + it.n + ')' : '__o.' + it.n) + '; ').join('')];
  };
  // Имена из объявлений компонента (верхний уровень тела): функции и коробки — в выражения его экземпляра.
  const dNames = (sc) => {
    if (!sc || !sc.decl) return [];
    const ind = Math.min.apply(null, sc.decl.filter((x) => x.trim()).map((x) => x.search(/\S/)));
    const out = [];
    sc.decl.forEach((x) => {
      if (x.search(/\S/) !== ind) return;
      rxDestrNames(x).forEach((n) => { if (out.indexOf(n) < 0) out.push(n); });
      const m = /^\s*(?:function\s+([A-Za-z_$][\w$]*)|(?:const|let|var)\s+([A-Za-z_$][\w$]*))/.exec(x);
      if (m && out.indexOf(m[1] || m[2]) < 0) out.push(m[1] || m[2]);
    });
    return out;
  };
  // const в объявлениях остаётся const и в выражениях (с Урока 15): «{coins = 50 ? …}» — TypeError, как у живого React.
  const dConst = (sc) => {
    const k = {};
    if (!sc || !sc.decl) return k;
    const ind = Math.min.apply(null, sc.decl.filter((x) => x.trim()).map((x) => x.search(/\S/)));
    sc.decl.forEach((x) => { if (x.search(/\S/) !== ind || !/^\s*const\b/.test(x)) return; rxDestrNames(x).forEach((n) => { k[n] = 1; }); const m = /^\s*const\s+([A-Za-z_$][\w$]*)/.exec(x); if (m) k[m[1]] = 1; });
    return k;
  };
  const dLets = (sc) => { const k = dConst(sc); return dNames(sc).map((n) => (k[n] ? 'const ' : 'let ') + n + ' = __L' + sc.id + '.' + n + '; ').join(''); };
  // Имена тела App (с Урока 19): функции и коробки, объявленные внутри App, другие компоненты не видят — «buy is not defined».
  const aTop = dNames({ decl: top.length ? top : [''] });
  const aNames = fa >= 0 ? dNames({ decl: lines.slice(fa + 1, ra) }).filter((n) => aTop.indexOf(n) < 0) : [];
  const hideOf = (sc) => {
    if (!sc || sc.comp === 'App' || !aNames.length) return [];
    const pk = rxParamOf(sc.param);
    const own = (pk.kind === 'obj' ? pk.items.map((it) => it.n) : [sc.param || '']).concat(dNames(sc));
    return aNames.filter((n) => own.indexOf(n) < 0);
  };
  // Строка при условии g (с Урока 15): «(g) ? x : undefined».
  const gd = (g, x) => (g ? '(' + g + ') ? ' + x + ' : undefined' : x);
  const rc = (id) => (hm ? '__RC = "' + id + '"; ' : '');
  const wrap = (i, sc, body, out, g) => { if (!sc) return rc('A') + 'const ' + out + ' = ' + (g ? gd(g, '(' + body + ')') : '(' + body + ')') + ';'; const [a, b] = sig(sc); return 'function __f' + i + '(' + a + ') { ' + rc(sc.id) + b + dLets(sc) + 'return (' + rxHideNames(body, hideOf(sc)) + '); } const ' + out + ' = ' + gd(g, '__f' + i + '(' + (sc.id ? '__p' + sc.id : 'undefined') + ')') + ';'; };
  // Ранний return в объявлениях (с Урока 15): метка «return ⟦rxRk⟧;» → объект с __ret и тем, что уже объявлено выше
  // (функции — все: они поднимаются).
  const retFix = (sc, x, k) => {
    if (x.indexOf('\u27E6rx') < 0) return x;
    const ind = Math.min.apply(null, sc.decl.filter((y) => y.trim()).map((y) => y.search(/\S/)));
    const nm = [];
    sc.decl.forEach((y, j) => {
      if (y.search(/\S/) !== ind) return;
      const fm = /^\s*function\s+([A-Za-z_$][\w$]*)/.exec(y);
      if (fm) { if (nm.indexOf(fm[1]) < 0) nm.push(fm[1]); return; }
      if (j >= k) return;
      rxDestrNames(y).forEach((n) => { if (nm.indexOf(n) < 0) nm.push(n); });
      const m = /^\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)/.exec(y);
      if (m && nm.indexOf(m[1]) < 0) nm.push(m[1]);
    });
    return x.replace(/return \u27E6rx(R\d+|N)\u27E7;/, (m, t) => 'return { __ret: "\u27E6rx' + t + '\u27E7"' + nm.map((n) => ', ' + n + ': ' + n).join('') + ' };');
  };
  // children (с Урока 8): содержимое тега компонента. Только текст — строка, иначе метка; {children} рисует узлы родителя.
  const mark = (id) => '\u27E6rxC' + id + '\u27E7';
  const kidsOf = (nd) => { const ck = nd.ckids; if (!ck) return null; return ck.every((k) => k.t === 'text') ? JSON.stringify(ck.map((k) => k.v).join('')) : JSON.stringify(mark(nd.inst.id)); };
  const lineOf = (e, i) => {
    if (e.dcall) return 'const __L' + e.dcall.id + ' = ' + gd(e.g, '__d' + e.dcall.id + '(__p' + e.dcall.id + ')') + ';';
    if (e.props) {
      const nd = e.props;
      const kv = nd.pattrs.filter((a) => a.name !== 'key').map((a) => rxId(a.name) + ': ' + (typeof a.value === 'string' ? JSON.stringify(a.value) : a.value === true ? 'true' : '(' + rxNoThis(a.value.expr || 'undefined') + ')'));
      const kc = kidsOf(nd);
      if (kc) kv.push('children: ' + kc);
      const obj = nd.called ? 'undefined' : '{ ' + kv.join(', ') + ' }';
      return wrap(i, e.scope, obj, '__p' + nd.inst.id, e.g);
    }
    return wrap(i, e.scope, rxShort(rxNoThis(e.nd.expr || 'undefined')), '__rx' + i, e.g);
  };
  // Тела объявлений компонентов — функциями после выражений (функции поднимаются); dmap — строка программы → строка файла.
  const dmap = {};
  const dBlk = [];
  ex.forEach((e) => {
    if (!e.dcall) return;
    const sc = e.dcall, [a, b] = sig(sc);
    const base = pre.length + decl.length + ex.length + dBlk.length;
    dBlk.push('function __d' + sc.id + '(' + a + ') { ' + b + (hm ? '__R = true; __H = "' + sc.id + '"; __RC = "' + sc.id + '"; __K = 0; ' + rxHookBind(hk[sc.file]) : ''));
    let fn = sc.comp;
    const dX = rxJsxCode(sc.decl.join('\n')).split('\n');
    const hd = hideOf(sc);
    sc.decl.forEach((x, k) => { const m = /^\s*function\s+([A-Za-z_$][\w$]*)/.exec(x); if (m) fn = m[1]; dmap[base + 2 + k] = { file: sc.file, l: sc.declL + k, comp: sc.comp, fn, id: sc.id }; dBlk.push(rw(retFix(sc, rxHideNames(dX[k], hd), k))); });
    dBlk.push('return { ' + dNames(sc).map((n) => n + ': ' + n).join(', ') + ' }; }');
  });
  const prog = pre.concat(declX.map(rw), ex.map(lineOf), dBlk, hm ? ['__R = false; __U.forEach(__ap); __U = [];'] : []);
  const dset = {};
  prog.forEach((x, i) => { if (dInfo.has(x)) dset[i + 1] = dInfo.get(x); });
  let tr;
  try { tr = jsTrace(prog, 'App.jsx'); } catch (e) { return null; }
  const err = jsErr(tr.items);
  if (err) err.text = err.text.replace(/__rxH\$/g, '');
  const itN = err && /reading '__rxIt(\d+)'/.exec(err.text);
  const dErr = err && (itN ? dInfo.get('#' + itN[1]) : dset[err.line]);
  if (dErr) err.text = 'Uncaught ' + rxDestrErr(err.text.replace(/^Uncaught /, ''), dErr);
  // Ошибку «не разложить» jsTrace ловит внутри __it — строка ошибки та, где стоит «__it(…, N)» (компонент и номер строки файла).
  if (itN) { const k = prog.findIndex((x) => x.indexOf('__it(') >= 0 && x.indexOf(', ' + itN[1] + ')') >= 0); if (k >= 0) err.line = k + 1; }
  if (err && tr.syn) return { syn: err.text.replace(/^Uncaught SyntaxError: /, '') };
  const k0 = pre.length + decl.length;
  for (let i = 0; i < ex.length; i++) {
    if (ex[i].props || ex[i].dcall) continue;
    const b = memVal(tr, '__rx' + i);
    if (!b) break;
    ex[i].nd.val = 'val' in b ? b.val : undefined;
  }
  if (arr && !(err && tr.syn)) { const sc = arr.scope; return { rt: { text: 'TypeError: object is not iterable (cannot read property Symbol(Symbol.iterator))', l: arr.nd.l, comp: sc.comp, fn: sc.comp, file: sc.file } }; }
  if (err && dmap[err.line]) { const dm = dmap[err.line]; return { rt: { text: err.text.replace(/^Uncaught /, ''), l: dm.l, comp: dm.comp, fn: dm.comp, file: dm.file } }; }
  if (err) {
    const i = err.line - k0 - 1;
    const e = i >= 0 ? ex[i] : null;
    const ln = err.line - pre.length;
    const l = e ? e.nd.l : ln <= top.length ? ln : fa + 1 + (ln - top.length);
    const sc = e && e.scope;
    return { rt: { text: err.text.replace(/^Uncaught /, ''), l, comp: e && e.nd.scw ? e.nd.scw : sc ? sc.comp : 'App', fn: sc ? sc.comp : 'App', file: sc ? sc.file : 'App.jsx' } };
  }
  const bad = ex.find((e) => e.kid && e.nd.val && typeof e.nd.val === 'object' && !Array.isArray(e.nd.val) && !rxIsFn(e.nd.val) && !rxIsJ(e.nd.val));
  // Объект в массиве или внутри тега из map (с Урока 16): ошибка у родителя-тега — «An error occurred in the <ul> component».
  for (const e of ex) {
    if (!e.kid || !(Array.isArray(e.nd.val) || rxIsJ(e.nd.val))) continue;
    const bk = rxBadKid(e.nd.val, e.par);
    if (bk) return { rt: { text: 'Error: Objects are not valid as a React child (found: ' + rxObjFound(bk.o) + '). If you meant to render a collection of children, use an array instead.', l: e.nd.l, comp: bk.par, fn: e.scope ? e.scope.comp : 'App', file: e.scope ? e.scope.file : 'App.jsx' } };
  }
  if (bad) return { rt: { text: 'Error: Objects are not valid as a React child (found: ' + rxObjFound(bad.nd.val) + '). If you meant to render a collection of children, use an array instead.', l: bad.nd.l, comp: bad.par, fn: bad.scope ? bad.scope.comp : 'App', file: bad.scope ? bad.scope.file : 'App.jsx' } };
  // Выбор ветки (с Урока 15): значение-метка "⟦rxJk⟧" — на месте выражения дерево k (узел становится frag, cx — был выражением);
  // метка внутри строки — [object Object]. Ранний return: __ret — какое дерево компонента рисовать (⟦rxN⟧ — ничего).
  ex.forEach((e) => {
    if (e.kid && e.nd.jsx) {
      const v = e.nd.val;
      const m = typeof v === 'string' ? /^⟦rxJ(\d+)⟧$/.exec(v) : null;
      if (m) { e.nd.t = 'frag'; e.nd.cx = true; e.nd.kids = [e.nd.jsx[+m[1]]]; return; }
      e.nd.t = 'expr'; delete e.nd.kids;
      if (typeof v === 'string' && v.indexOf('⟦rxJ') >= 0) e.nd.val = v.replace(/⟦rxJ\d+⟧/g, '[object Object]');
      return;
    }
    if (e.dcall && e.dnode && e.dnode.alts) {
      const lv = memVal(tr, '__L' + e.dcall.id);
      const r = lv && lv.val && typeof lv.val === 'object' ? lv.val.__ret : undefined;
      const m = typeof r === 'string' ? /^⟦rxR(\d+)⟧$/.exec(r) : null;
      const t = r === undefined ? e.dnode.main : m ? e.dnode.alts[+m[1]] : null;
      e.dnode.kids = t ? [t] : [];
    }
  });
  // Теги-значения (с Урока 16): массив из map, тег из функции — узлы страницы (key — у узла, rxRender и rxWarnings).
  // Компонент в значении (с Урока 17): место t 'dyn' — экземпляр второго прохода (nd.dkids по порядку); без него — need.
  const need = [];
  ex.forEach((e) => {
    if (!e.kid || (e.nd.t !== 'expr' && !e.nd.dyn)) return;
    const v = e.nd.val;
    if (rxHasJ(v)) {
      e.nd.t = 'frag'; e.nd.cx = true; e.nd.dyn = true; e.nd.kids = rxJsxNodes(v, e.scope ? e.scope.comp : 'App');
      const phs = [];
      const find = (list) => list.forEach((k, i) => { if (k.t === 'dyn') phs.push([list, i, k]); else if (k.kids) find(k.kids); });
      find(e.nd.kids);
      if (!phs.length) return;
      const dk = e.nd.dkids;
      if (dk && dk.length === phs.length) phs.forEach(([list, i, k], j) => { dk[j].key = k.key; list[i] = dk[j]; });
      else { need.push({ key: rxDynKey(e.nd), phs: phs.map((p) => p[2]) }); phs.forEach(([list, i]) => { list[i] = { t: 'text', v: '' }; }); }
      return;
    }
    if (e.nd.dyn) { e.nd.t = 'expr'; e.nd.dyn = false; delete e.nd.kids; }
  });
  // {children}: метка — узлы содержимого тега; метка внутри строки («children + "!"») — [object Object], как в React.
  ex.forEach((e) => {
    const v = e.kid && e.nd.val;
    if (typeof v !== 'string' || v.indexOf('\u27E6rxC') < 0) return;
    const m = /^\u27E6rxC(\d+)\u27E7$/.exec(v);
    if (m && slots[m[1]]) { e.nd.t = 'frag'; e.nd.kids = slots[m[1]]; delete e.nd.val; }
    else e.nd.val = v.replace(/\u27E6rxC\d+\u27E7/g, '[object Object]');
  });
  // События (с Урока 12): у атрибута onClick и т. п. со значением-функцией — номер обработчика hix (нажатие вызывает его).
  const hmap = {};
  ex.forEach((e, i) => { if (e.ev && rxIsFn(e.nd.val)) { e.nd.hix = i; hmap[i] = { file: e.scope ? e.scope.file : 'App.jsx', l: e.nd.l, fn: e.ev }; } });
  // Вывод при отрисовке: React 19 в разработке (StrictMode) вызывает компонент дважды — его строки выходят дважды;
  // код вне компонентов — один раз. Строки идут по компонентам в порядке отрисовки.
  const own = (ln) => {
    if (dmap[ln]) return 'i' + dmap[ln].id;
    if (ln <= pre.length + top.length) return 'top';
    if (ln <= k0) return 'App';
    const e = ex[ln - k0 - 1];
    return e && e.scope ? 'i' + e.scope.id : 'App';
  };
  const groups = [], gi = {};
  tr.items.filter((it) => it.type === 'log').forEach((it) => { const k = own(it.line); if (!(k in gi)) { gi[k] = groups.length; groups.push({ k, rows: [] }); } groups[gi[k]].rows.push({ lvl: 'log', text: it.text }); });
  const logs = [];
  groups.forEach((g) => { logs.push(...g.rows); if (g.k !== 'top' && !(ctx && ctx.prod)) logs.push(...g.rows); });
  // Хуки (с Урока 13): состояние после отрисовки, props экземпляров — для вкладки Components.
  let state = null, rp = 0, rpComp = '', rpKey = '';
  const props = {};
  if (hm) {
    const sv = memVal(tr, '__S');
    state = sv && sv.val && typeof sv.val === 'object' ? sv.val : {};
    const rv = memVal(tr, '__RP');
    rp = rv ? rv.val : 0;
    const rh = memVal(tr, '__RH');
    rpComp = rh ? rh.val : '';
    const rk = memVal(tr, '__RK');
    rpKey = rk ? String(rk.val || '') : '';
  }
  ex.forEach((e) => { if (e.props) { const pv = memVal(tr, '__p' + e.props.inst.id); if (pv && pv.val && typeof pv.val === 'object') props[e.props.inst.id] = pv.val; } });
  const iw = hm ? memVal(tr, '__IW') : null;
  // Эффекты (с Урока 25): второй прогон — та же программа и строка __fxRun после отрисовки.
  const fxLineOf = (pl) => { if (dmap[pl]) return dmap[pl].l; const ln = pl - pre.length; return ln <= top.length ? ln : fa + 1 + (ln - top.length); };
  let fx = null;
  if (docOn && !fxOn) { const dv = memVal(tr, 'document'); fx = { title: dv && dv.val && typeof dv.val === 'object' ? dv.val.title : null }; }
  if (fxOn && !need.length) {
    const fxProg = prog.concat(['__R = false; __U = []; __C = {}; __Q = []; ' + (axOn ? '' : '__TL = []; ') + '__fxRun(' + (ctx && ctx.prod ? 0 : 1) + '); __U.forEach(__ap);']);
    let t2 = null;
    try { t2 = jsTrace(fxProg, 'App.jsx'); } catch (e) { t2 = null; }
    if (t2) {
      const mv = (n) => { const v = memVal(t2, n); return v ? v.val : undefined; };
      const items = t2.items.slice(tr.items.length);
      const e2 = items.find((it) => it.type === 'err');
      const cv = mv('__C');
      const ov = (n, d) => { const v = mv(n); return v && typeof v === 'object' ? v : d; };
      fx = { logs: items.filter((it) => it.type === 'log').map((it) => ({ lvl: 'log', text: it.text })), err: e2 ? { text: e2.text.replace(/^Uncaught /, '').replace(/__rxH\$/g, ''), l: fxLineOf(e2.line) } : null,
        deps: ov('__FDN', {}), keys: ov('__FK', []), ran: ov('__FXR', []), upd: ov('__FXO', []), clf: ov('__CLF', {}), tl: ov('__TL', []), tid: mv('__TID') || 0, bad: mv('__FXB'), warnT: ov('__FXW', []),
        title: docOn ? (ov('document', {})).title : null, state: ov('__S', {}), changed: cv && typeof cv === 'object' ? Object.keys(cv) : [], prog: fxProg, n: t2.items.length, lineOf: fxLineOf };
    }
  }
  return { ok: true, logs, groups, state, rp, rpComp, rpKey, props, fx, i18nWarn: !!(iw && iw.val === true), dyn: need.length ? need : null, run: { prog, n0: tr.items.length, dmap, hmap, dset, dInfo, hooks: hm, ax: axOn } };
}
// Имена тела App в другом компоненте (с Урока 19): «buy» → «__rxH$buy» вне строк и не после точки — ядро JS скажет
// «__rxH$buy is not defined», приставка из текста ошибки убирается.
function rxHideNames(src, names) {
  if (!names || !names.length || typeof src !== 'string') return src;
  const re = new RegExp('(^|[^\\w$.])(' + names.map((n) => n.replace(/\$/g, '\\$')).join('|') + ')(?![\\w$])', 'g');
  return src.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/).map((p, i) => (i % 2 ? p : p.replace(re, (m, a, n) => a + '__rxH$' + n))).join('');
}
// Объект ребёнком (с Урока 18): элемент страницы (event.target) React называет «[object HTMLInputElement]».
const rxObjFound = (o) => (o && o.__rxEl ? '[object ' + o.__rxEl + ']' : 'object with keys {' + Object.keys(o).join(', ') + '}');
const rxDynKey = (nd) => (nd.scope ? nd.scope.id : 'A') + ':' + nd.l + ':' + nd.expr;
// Нажатие (с Урока 12): программа выполняется заново и вызывает обработчик hix; новые строки консоли — его вывод.
// С Урока 13 прошлые нажатия (без перерисовки) повторяются перед новым — замыкания помнят «let coins» (50, 0, −50), как в браузере;
// нажатие с ошибкой не повторяется. set с новым значением — rows.state (новое состояние) и rows.changed (ключи хуков).
// sess — { calls, n } одной открытой страницы (RxChrome держит свою, b.session() даёт новую); без него — страница как новая.
// val (с Урока 18) — ввод в поле: обработчик получает событие как у React 19 (те же ключи), event.target.value — текст поля.
// Событие формы (с Урока 20): preventDefault() ставит __PD — отправку отменили; без него — перезагрузка страницы.
const RX_FORM_EL = '{ tagName: "FORM", __rxEl: "HTMLFormElement" }';
const rxFormEv = (type, hk) => '{ _reactName: "' + (type === 'onSubmit' ? 'onSubmit' : type) + '", type: "' + (type === 'onSubmit' ? 'submit' : 'click') + '", target: ' + (type === 'onSubmit' ? RX_FORM_EL : '{ tagName: "INPUT", __rxEl: "HTMLInputElement" }') + ', currentTarget: ' + RX_FORM_EL + ', bubbles: true, cancelable: true, defaultPrevented: false, preventDefault: function () { ' + (hk ? '__PD = true; __EV.defaultPrevented = true; ' : '') + '}, stopPropagation: function () {} }';
const rxInEv = (type, val) => {
  const t = type === 'onInput' ? 'input' : 'change';
  const tg = '{ value: ' + JSON.stringify(String(val)) + ', __rxEl: "HTMLInputElement" }';
  return '{ _reactName: "' + (type === 'onInput' ? 'onInput' : 'onChange') + '", _targetInst: null, type: "' + t + '", nativeEvent: { type: "input" }, target: ' + tg + ', currentTarget: ' + tg + ', eventPhase: 3, bubbles: true, cancelable: false, timeStamp: 1000, defaultPrevented: false, isTrusted: true, isDefaultPrevented: false, isPropagationStopped: false }';
};
function rxClick(run, hix, type, sess, val, form, pre) {
  const ss = sess || { calls: [], n: run.n0 };   // без сессии — каждое нажатие как на только что открытой странице
  if (ss.n == null) ss.n = run.n0;
  const sub = type === 'onSubmit';
  const fev = (sub || form) && val === undefined;
  const call = fev && run.hooks ? '__PD = false; __EV = ' + rxFormEv(type, true) + '; __rx' + hix + '(__EV);' : '__rx' + hix + '(' + (val !== undefined ? rxInEv(type, val) : fev ? rxFormEv(type, false) : '{ type: "' + (type || 'click') + '" }') + ');';
  const line = (pre || '') + (run.hooks ? '__U = []; __C = {}; __Q = []; ' + call + ' __U.forEach(__ap);' : call);
  let tr;
  try { tr = jsTrace(run.prog.concat(ss.calls, [line]), 'App.jsx'); } catch (e) { return []; }
  const out = [];
  let bad = false;
  tr.items.slice(ss.n).forEach((it) => {
    if (it.type === 'log') { out.push({ lvl: 'log', text: it.text }); return; }
    if (it.type !== 'err') return;
    bad = true;
    const m = run.dmap[it.line] || run.hmap[hix] || { file: 'App.jsx', l: 0, fn: 'onClick' };
    const itN = /reading '__rxIt(\d+)'/.exec(it.text);
    let text = rxDestrErr(it.text.replace(/^Uncaught /, '').replace(/__rxH\$/g, ''), itN && run.dInfo ? run.dInfo.get('#' + itN[1]) : run.dset && run.dset[it.line]);
    if (/Cannot read properties of null \(reading '__rxHook'\)/.test(text)) { out.push({ lvl: 'error', text: 'Uncaught ' + RX_HOOK_ERR, sub: '    at Object.throwInvalidHookError (react-dom_client.js?v=' + RX_DEPV + ':4171:9)' }); return; }
    out.push({ lvl: 'error', text: 'Uncaught ' + text, sub: '    at ' + m.fn + ' (' + m.file + ':' + m.l + ')' });
  });
  // preventDefault(): у отправки — страница на месте; у щелчка внутри формы (onClick у form) — отправки не будет (out.prevented).
  // Ошибка в обработчике после preventDefault() страницу не перезагружает (живой Chrome: отмена уже стоит на событии).
  if (fev && run.hooks) { const pd = memVal(tr, '__PD'); const p = !!(pd && pd.val === true); if (sub) out.reload = !p; else out.prevented = p; }
  if (bad) return out;
  ss.calls.push(line);
  ss.n = tr.items.length;
  // Запрос из обработчика (с Урока 28, «Qayta urinish»): таймеры нажатия и прогон-владелец — до этого нажатия включительно.
  if (pre) {
    const tl = memVal(tr, '__TL');
    if (tl && Array.isArray(tl.val) && tl.val.length) {
      const tid = memVal(tr, '__TID');
      out.tl = tl.val; out.tid = tid ? tid.val : null;
      out.owner = { prog: run.prog.concat(ss.calls.slice()), n: tr.items.length, tail: [], lineOf: (ln) => ((run.dmap[ln] || {}).l || 0) };
    }
  }
  if (run.hooks) {
    const q = memVal(tr, '__Q');
    out.queue = q && Array.isArray(q.val) ? q.val.map((x) => ({ key: x[0], kind: x[1], from: x[2], to: x[3] })) : [];
    const c = memVal(tr, '__C');
    const ch = c && c.val && typeof c.val === 'object' ? Object.keys(c.val) : [];
    if (ch.length) { const sv = memVal(tr, '__S'); out.state = sv && sv.val ? sv.val : {}; out.changed = ch; }
  }
  return out;
}

// Сборка всего, что видит ученик: { ok, tree, errors, overlay, warns, dom, rt }.
// extra (с Урока 6) — компоненты из других файлов под именами import.
// Экземпляры компонентов дерева (с Урока 13): App — «A», остальные — номер inst; parent — кто их нарисовал.
function rxInsts(tree) {
  const out = [{ id: 'A', name: 'App', file: 'App.jsx', parent: null }];
  const walk = (nd, par) => {
    if (!nd || (nd.t !== 'el' && nd.t !== 'frag' && nd.t !== 'comp')) return;
    let p = par;
    if (nd.t === 'comp' && nd.inst) { out.push({ id: String(nd.inst.id), name: nd.name, file: nd.inst.file, parent: par }); p = String(nd.inst.id); }
    nd.kids.forEach((k) => walk(k, p));
    if (nd.ckids) nd.ckids.forEach((k) => walk(k, par));
  };
  walk(tree, 'A');
  return out;
}
// Кто перерисуется: изменённые экземпляры и всё, что внутри них.
function rxSub(insts, ids) {
  const out = [];
  insts.forEach((x) => { let c = x; while (c) { if (ids.indexOf(c.id) >= 0) { out.push(x.id); break; } c = insts.find((y) => y.id === c.parent); } });
  return out;
}
const rxHooksOf = (code) => { const h = {}; rxImports(code).list.forEach((x) => { if (x.spec === 'react' && !x.side) h['App.jsx'] = { named: x.named, def: x.def }; }); return h; };
// Экземпляры компонентов из map (с Урока 17): need — места первого прохода по ключу выражения (rxDynKey); на место — тег
// с атрибутами-выражениями «__RXV[путь].a["имя"]» (путь от значения выражения map; __RXV → __rxN в rxEval), разворачивается
// как обычный тег компонента в области выражения. Компонент читает key — предупреждение React («`key` is not a prop»).
function rxAttachDyn(tree, need, comps, issues) {
  const by = {};
  need.forEach((x) => { by[x.key] = x.phs; });
  const walk = (nd) => {
    if (!nd) return;
    if (nd.t === 'expr') {
      const phs = by[rxDynKey(nd)];
      if (phs) {
        const s0 = issues.scope;
        issues.scope = nd.scope;
        const RB = issues.router, rb0 = RB && RB.base;
        if (RB) RB.base = nd.rbase;
        nd.dkids = phs.map((ph) => {
          const fake = { t: 'el', tag: ph.name, l: nd.l, attrs: ph.attrs.map((k) => ({ name: k, value: { expr: '__RXV' + ph.path + '.a[' + JSON.stringify(k) + ']' } })), kids: ph.text ? [{ t: 'text', v: ph.text }] : [] };
          const c = comps[ph.name];
          if (c && c.param) { const pk = rxParamOf(c.param); if (pk.kind === 'obj' && pk.items.some((it) => it.n === 'key')) issues.keyProp = ph.name; }
          const k = rxExpand(fake, comps, nd.own || 'App', 1, issues);
          const vs = (k.pattrs || k.attrs || []).map((a) => a.value).filter((v) => v && typeof v === 'object' && typeof v.expr === 'string' && v.expr.indexOf('__RXV') >= 0);
          vs.forEach((v) => { v.expr0 = v.expr; });
          k.rxv = vs;
          return k;
        });
        issues.scope = s0;
        if (RB) RB.base = rb0;
        nd.dkids.forEach(walk);
      }
      if (nd.jsx) nd.jsx.forEach(walk);
      return;
    }
    (nd.kids || []).forEach(walk);
    if (nd.main && nd.kids && nd.kids[0] !== nd.main) walk(nd.main);
    if (nd.alts) nd.alts.forEach(walk);
    if (nd.ckids) nd.ckids.forEach(walk);
  };
  walk(tree);
}
// styled со стилем от props (с Урока 17): после прогона — класс «sc-… хеш(CSS)» (хеш готового CSS, как styled 6.7) и его
// правила; $-props в HTML не идут, остальные props — атрибутами (color="gold"), как у живой библиотеки.
// Link с адресом из выражения (с Урока 23): после прогона адрес без «/» — от маршрута ссылки, как у живого Link.
function rxLinkFix(tree) {
  const walk = (nd) => {
    if (!nd || (nd.t !== 'el' && nd.t !== 'frag' && nd.t !== 'comp' && nd.t !== 'expr')) return;
    if (nd.t === 'expr') { (nd.dkids || []).forEach(walk); (nd.jsx || []).forEach(walk); return; }
    if (nd.t === 'el' && nd.link) {
      const ha = nd.attrs.find((a) => a.name === 'href');
      if (ha && ha.value && typeof ha.value === 'object' && typeof ha.value.val === 'string' && !/^(\/|https?:|mailto:|#)/.test(ha.value.val)) ha.value.val = rxRouteTo(ha.value.val, nd.link.base);
    }
    (nd.kids || []).forEach(walk);
  };
  walk(tree);
}
function rxScFix(tree) {
  const out = [];
  const walk = (nd) => {
    if (!nd || (nd.t !== 'el' && nd.t !== 'frag' && nd.t !== 'comp')) return;
    if (nd.t === 'el' && nd.scd) {
      const st = nd.scd;
      if (st.dyn) {
        const ca = nd.attrs.find((a) => a.name === '__scCss');
        const css = ca && ca.value && typeof ca.value.val === 'string' ? ca.value.val : '';
        const nm = css ? rxScName(st.id, css) : null;
        const user = nd.attrs.find((a) => a.name === 'className' && typeof a.value === 'string');
        nd.attrs = nd.attrs.filter((a) => a.name !== '__scCss' && a.name !== 'className');
        nd.attrs.push({ name: 'className', value: st.ids.concat(nm ? [nm] : [], user ? [user.value] : []).join(' ') });
        if (nm && !out.some((x) => x.name === nm)) out.push({ id: st.id, name: nm, css });
      }
      nd.attrs = nd.attrs.filter((a) => a.name.charAt(0) !== '$');
    }
    nd.kids.forEach(walk);
  };
  walk(tree);
  return out;
}
function rxBuild(code, extra, opts) {
  const r = rxParse(code);
  if (!r.ok) return { ok: false, tree: null, errors: r.errors, overlay: oxcText(r.errors, code), warns: [], dom: null, rt: null };
  // Адрес и Router (с Урока 22): opts.router — { on: BrowserRouter в main.jsx, loc: адрес страницы }.
  const RR = () => ({ on: !!(opts && opts.router && opts.router.on), loc: (opts && opts.router && opts.router.loc) || '/' });
  let issues = { router: RR() };
  const all = Object.assign({}, r.comps || {}, extra || {});
  Object.keys(extra || {}).forEach((k) => { if (extra[k].scBy && r.comps && r.comps[k] && !extra[k].under) all[k] = Object.assign({}, extra[k], { under: r.comps[k] }); });
  let tree = rxExpand(r.tree, all, 'App', 0, issues);
  const early = () => {
  if (issues.elem) {
    const m = issues.elem;
    const text = 'Error: Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: <' + m.tag + ' />. Did you accidentally export a JSX literal instead of a component?\n\nCheck the render method of `' + m.own + '`.';
    return { ok: true, tree, errors: [], overlay: null, rt: { text, l: 0, comp: m.par }, dom: rxDom(null), warns: [
      { lvl: 'error', text: 'Uncaught ' + text },
      { lvl: 'warn', text: 'An error occurred in the <' + m.par + '> component. Consider adding an error boundary to your tree to customize error handling behavior.' }
    ] };
  }
  if (issues.miss) {
    // Тег с большой буквы, а такой функции нет (React 19): белая страница, Uncaught ReferenceError и предупреждение React.
    const m = issues.miss;
    return { ok: true, tree, errors: [], overlay: null, rt: { text: 'ReferenceError: ' + m.name + ' is not defined', l: m.l, comp: m.comp }, dom: rxDom(null), warns: [
      { lvl: 'error', text: 'Uncaught ReferenceError: ' + m.name + ' is not defined', sub: '    at ' + m.comp + ' (' + (m.file || 'App.jsx') + ':' + m.l + ')' },
      { lvl: 'warn', text: 'An error occurred in the <' + m.comp + '> component. Consider adding an error boundary to your tree to customize error handling behavior.' }
    ] };
  }
  if (issues.rr) {
    // Ошибка компонента React Router при отрисовке (с Урока 22): страница белая, Uncaught и предупреждение React.
    const m = issues.rr;
    return { ok: true, tree, errors: [], overlay: null, rt: { text: m.text, l: 0, comp: m.comp, router: true }, dom: rxDom(null), warns: [
      { lvl: 'error', text: 'Uncaught ' + m.text, sub: m.sub },
      { lvl: 'warn', text: 'An error occurred in the <' + m.comp + '> component. Consider adding an error boundary to your tree to customize error handling behavior.' }
    ] };
  }
  return null;
  };
  let e0 = early();
  if (e0) return e0;
  const hooks = (opts && opts.hooks) || rxHooksOf(code);
  const i18c = opts && opts.i18n;
  let ev = rxEval(code, tree, { hooks, state: (opts && opts.state) || {}, params: issues.params, i18n: i18c, fx: opts && opts.fx, prod: opts && opts.prod });
  // Компоненты из map (с Урока 17): второй проход — дерево заново, на местах — экземпляры с props из значений первого.
  let need = [];
  for (let pass = 0; ev && ev.ok && ev.dyn && pass < 4; pass++) {
    need = need.concat(ev.dyn);
    issues = { router: RR() };
    tree = rxExpand(r.tree, all, 'App', 0, issues);
    rxAttachDyn(tree, need, all, issues);
    e0 = early();
    if (e0) return e0;
    ev = rxEval(code, tree, { hooks, state: (opts && opts.state) || {}, params: issues.params, i18n: i18c, fx: opts && opts.fx, prod: opts && opts.prod });
  }
  // set во время отрисовки (с Урока 13): React рисует компонент снова сразу; больше 25 раз — ошибка (сверено с живым).
  for (let rr = 0; ev && ev.ok && ev.rp && rr < 25; rr++) ev = rxEval(code, tree, { hooks, state: ev.state, params: issues.params, i18n: i18c, fx: opts && opts.fx, prod: opts && opts.prod });
  // Ребёнок при отрисовке меняет состояние другого компонента (с Урока 19): живой React 19 пишет «Cannot update a component…»
  // и больше не отвечает — страница белая, вкладка зависла (hang). Сверено с живым Vite 8.4.3 + React 19.3.1.
  if (ev && ev.ok && ev.rp && ev.rpKey && ev.rpKey.split(':')[0] !== String(ev.rpComp)) {
    const ii = rxInsts(tree);
    const nm = (id) => { const x = ii.find((y) => y.id === id); return x ? x.name : 'App'; };
    const own = nm(ev.rpKey.split(':')[0]), by = nm(String(ev.rpComp));
    const cu = { lvl: 'error', text: 'Cannot update a component (`' + own + '`) while rendering a different component (`' + by + '`). To locate the bad setState() call inside `' + by + '`, follow the stack trace as described in https://react.dev/link/setstate-in-render' };
    // changeLanguage при отрисовке (с Урока 24): живой Chrome — предупреждение onClick, «Cannot update…», дальше то же
    // предупреждение onClick без конца (счётчик растёт), вкладка зависает.
    const ow = ev.rpKey === 'i18n:lng' ? rxWarnings(tree).find((w) => /listener to be a function/.test(w.text)) : null;
    return { ok: true, tree, errors: [], overlay: null, hang: true, rt: { text: 'hang', l: 0, comp: by, hang: true }, dom: rxDom(null), warns: ow ? [ow, cu, Object.assign({}, ow, { rep: 999 })] : [cu] };
  }
  if (ev && ev.ok && ev.rp) {
    const ins = rxInsts(tree).find((x) => x.id === String(ev.rpComp));
    const comp = ins ? ins.name : 'App';
    const text = 'Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.';
    return { ok: true, tree, errors: [], overlay: null, rt: { text, l: 0, comp }, dom: rxDom(null), warns: [
      { lvl: 'error', text: 'Uncaught ' + text, sub: '    at renderWithHooksAgain (react-dom_client.js?v=' + RX_DEPV + ':4441:53)' },
      { lvl: 'warn', text: 'An error occurred in the <' + comp + '> component. Consider adding an error boundary to your tree to customize error handling behavior.' }
    ] };
  }
  if (ev && ev.syn) return { ok: false, tree: null, errors: [], overlay: 'Transform failed with 1 error:\n\n[PARSE_ERROR] ' + ev.syn, warns: [], dom: null, rt: null };
  if (ev && ev.rt) {
    // Ошибка при отрисовке (React 19 + Vite 8): плашки Vite нет, страница белая; в консоли — красная Uncaught и жёлтое предупреждение React.
    return { ok: true, tree, errors: [], overlay: null, rt: ev.rt, dom: rxDom(null), warns: [
      { lvl: 'error', text: 'Uncaught ' + ev.rt.text, sub: '    at ' + (ev.rt.fn || 'App') + ' (' + (ev.rt.file || 'App.jsx') + ':' + ev.rt.l + ')' },
      { lvl: 'warn', text: 'An error occurred in the <' + ev.rt.comp + '> component. Consider adding an error boundary to your tree to customize error handling behavior.' }
    ] };
  }
  // useEffect (с Урока 25): первый аргумент не функция — живой React 19 пишет «requires an effect callback» на каждую
  // отрисовку и падает «create is not a function» (белая страница); ошибка внутри эффекта — тоже белая страница.
  const FX = ev && ev.fx;
  const dvN = opts && opts.prod ? 1 : 2;
  if (FX && FX.bad != null) {
    const one = (ev.groups || []).reduce((a, g) => a.concat(g.rows), []);
    const w = [];
    for (let i = 0; i < dvN; i++) w.push(...one, { lvl: 'warn', text: 'React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?' });
    for (let i = 0; i < dvN; i++) w.push({ lvl: 'error', text: 'Uncaught TypeError: create is not a function', sub: '    at Object.react_stack_bottom_frame (react-dom_client.js?v=' + RX_DEPV + ':14168:13)' }, { lvl: 'warn', text: 'An error occurred in the <App> component. Consider adding an error boundary to your tree to customize error handling behavior.' });
    return { ok: true, tree, errors: [], overlay: null, rt: { text: 'TypeError: create is not a function', l: 0, comp: 'App', fx: true }, dom: rxDom(null), warns: w };
  }
  if (FX && FX.err) {
    // Чей эффект упал (с Урока 28: эффект в компоненте файла App.jsx) — по строке ошибки.
    const fxF = rxFuncs(code).find((f) => FX.err.l >= f.l && FX.err.l <= f.end && /^[A-Z]/.test(f.name));
    const fxC = fxF ? fxF.name : 'App';
    return { ok: true, tree, errors: [], overlay: null, rt: { text: FX.err.text, l: FX.err.l, comp: fxC, fx: true }, dom: rxDom(null), warns: (ev.logs || []).concat(FX.logs, [
      { lvl: 'error', text: 'Uncaught ' + FX.err.text, sub: '    at App.jsx:' + FX.err.l },
      { lvl: 'warn', text: 'An error occurred in the <' + fxC + '> component. Consider adding an error boundary to your tree to customize error handling behavior.' }
    ]) };
  }
  const sb = rxStyleBad(tree);
  if (sb) {
    // style строкой (с Урока 10): React 19 — «The `style` prop expects a mapping…», страница белая; ошибка — у самого тега.
    const text = "Error: The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.";
    return { ok: true, tree, errors: [], overlay: null, rt: { text, l: sb.l, comp: sb.tag, style: true }, dom: rxDom(null), warns: [
      { lvl: 'error', text: 'Uncaught ' + text, sub: '    at setValueForStyles (react-dom_client.js?v=' + RX_DEPV + ':1906:60)' },
      { lvl: 'warn', text: 'An error occurred in the <' + sb.tag + '> component. Consider adding an error boundary to your tree to customize error handling behavior.' }
    ] };
  }
  // Название вкладки — текст последнего <title> (React 19 ставит его в head).
  let title = null;
  const tw = (nd) => { if (!nd || (nd.t !== 'el' && nd.t !== 'frag' && nd.t !== 'comp')) return; if (nd.t === 'el' && nd.tag === 'title') title = rxTextOf(nd); nd.kids.forEach(tw); };
  tw(tree);
  const run = ev && ev.run;
  const scDyn = rxScFix(tree);
  rxLinkFix(tree);
  const kp = issues.keyProp ? [{ lvl: 'error', text: issues.keyProp + ': `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)' }] : [];
  // Предупреждения Router (с Урока 22): «No routes matched» — дважды (StrictMode), как у живого.
  const rw = [];
  (issues.rw || []).forEach((w) => { rw.push(w); if (/^No routes matched/.test(w.text)) rw.push(w); });
  const iwn = ev && ev.i18nWarn && !(opts && opts.i18nWarned) ? [{ lvl: 'warn', text: RX_I18N_WARN, once: 'i18n' }] : [];
  const out = { ok: true, tree, comps: r.comps, errors: [], overlay: null, rt: null, warns: iwn.concat((ev && ev.logs) || [], kp, rw, rxWarnings(tree)), dom: rxDom(tree), scUsed: issues.scUsed || null, scDyn, title, click: null, route: issues.route };
  if (!run) return out;
  // Состояние и перерисовка (с Урока 13): click(…) отдаёт строки консоли; set с новым значением — rows.next (новая сборка
  // с новым состоянием), rows.sub — перерисованные экземпляры; их вывод при отрисовке — дважды (StrictMode), как у живого.
  out.insts = rxInsts(tree);
  out.state = ev.state || {};
  out.props = ev.props || {};
  out.renders = (opts && opts.renders) || {};
  out.rgroups = ev.groups || [];
  out.rebuild = (st, rd, fx) => rxBuild(code, extra, Object.assign({}, opts, { state: st, renders: rd, hooks, fx }));
  out.session = () => ({ calls: [], n: run.n0 });
  out.prod = !!(opts && opts.prod);
  // Эффекты (с Урока 25): реестр в fxBox (тики его меняют; fxReset — к началу, когда окно получает сборку заново);
  // fxRows — очистки и вывод эффектов этой сборки; fxNext — эффект поменял состояние: следующая сборка сама.
  if (FX) {
    const fa = rxFxApply(FX, opts && opts.fx);
    const reg0 = fa.reg;
    const cp = (r) => Object.assign({}, r, { timers: r.timers.map((x) => Object.assign({}, x)), net: (r.net || []).slice() });
    out.fxBox = { reg: cp(reg0) };
    // Прогоны-владельцы общие у сборок цепочки и копят хвост тиков: fxReset возвращает и их (с Урока 27 — иначе ответ
    // сервера при повторном открытии уже «пришёл», и then молчит).
    const own0 = [];
    const addO = (O) => { if (O && O.tail && !own0.some((x) => x.O === O)) own0.push({ O, tail: O.tail.slice(), n: O.n }); };
    Object.keys(reg0.owners || {}).forEach((k) => addO(reg0.owners[k]));
    (reg0.timers || []).forEach((x) => addO(x.owner));
    out.fxReset = () => { own0.forEach((x) => { x.O.tail = x.tail.slice(); x.O.n = x.n; }); out.fxBox.reg = cp(reg0); };
    out.fxRows = fa.rows;
    out.fxRan = (FX.ran || []).slice();
    out.warns = out.warns.concat(fa.rows);
    if (reg0.title != null) out.title = reg0.title;
    if (FX.prog && FX.changed.length) out.fxNext = () => {
      const reg = out.fxBox.reg;
      const sb = rxSub(out.insts, FX.changed.map((k) => k.split(':')[0]));
      const rd = Object.assign({}, out.renders);
      sb.forEach((id) => { rd[id] = (rd[id] || 0) + 1; });
      const nest = (reg.nest || 0) + 1;
      const nb = out.rebuild(FX.state, rd, Object.assign({}, reg, { nest: nest > 50 ? 0 : nest }));
      const rows = nest > 50 && !out.prod ? [{ lvl: 'error', text: RX_FX_MAX }] : [];
      if (nb && nb.ok && !nb.rt) { (nb.rgroups || []).forEach((g) => { const id = g.k === 'App' ? 'A' : g.k.charAt(0) === 'i' ? g.k.slice(1) : null; if (id && sb.indexOf(id) >= 0) rows.push(...g.rows, ...(out.prod ? [] : g.rows)); }); rows.push(...(nb.fxRows || [])); }
      else if (nb) rows.push(...(nb.warns || []));
      return { rows, b: nb, sub: sb };
    };
  }
  out.click = (hix, type, sess, val, form) => {
    const box = out.fxBox;
    const pre = box && run.ax ? '__TL = []; __TID = ' + (box.reg.tid || 0) + '; ' : '';
    const rows = rxClick(run, hix, type, sess, val, form, pre);
    // Запрос из обработчика (с Урока 28): ставится в реестр с часами окна (RX_CLICK.t) — ответ придёт по ним.
    let reg = box ? Object.assign({}, box.reg, { nest: 0 }) : undefined;
    if (box && rows.tl && !rows.reload) {
      reg = Object.assign({}, reg, { timers: reg.timers.map((x) => Object.assign({}, x)), net: (reg.net || []).slice(), now: Math.max(reg.now || 0, RX_CLICK.t || 0) });
      rxFxTimers(reg, rows.tl, rows.owner);
      if (rows.tid != null) reg.tid = rows.tid;
      rows.timers = true;
      if (!rows.state) box.reg = reg;   // состояние не менялось — запрос в реестр этой же сборки
    }
    if (!rows.state || rows.reload) return rows;
    const sub = rxSub(out.insts, rows.changed.map((k) => k.split(':')[0]));
    const rd = Object.assign({}, out.renders);
    sub.forEach((id) => { rd[id] = (rd[id] || 0) + 1; });
    const nx = out.rebuild(rows.state, rd, reg);
    rows.next = nx;
    rows.sub = sub;
    // Поле ввода (с Урока 18): value стал undefined или появился — предупреждение React 19 (один раз за открытие страницы).
    if (nx && nx.ok && !nx.rt) {
      const a = rxInputs(tree), z = rxInputs(nx.tree);
      a.forEach((x, i) => {
        if (z[i] == null || x === z[i]) return;
        const cu = x ? 'controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined' : 'uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value';
        rows.push({ lvl: 'error', once: x ? 'cu' : 'uc', text: 'A component is changing a' + (x ? '' : 'n') + ' ' + cu + ', which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components', sub: '    at input\n    at App' });
      });
    }
    if (nx && nx.ok && !nx.rt) (nx.rgroups || []).forEach((g) => { const id = g.k === 'App' ? 'A' : g.k.charAt(0) === 'i' ? g.k.slice(1) : null; if (id && sub.indexOf(id) >= 0) rows.push(...g.rows, ...(out.prod ? [] : g.rows)); });
    if (nx && nx.ok && !nx.rt && nx.fxRows) rows.push(...nx.fxRows);
    // Предупреждение, которого не было при открытии (с Урока 20: список без key после добавления), — один раз.
    if (nx && nx.ok && !nx.rt) { const had = (out.warns || []).map((w) => w.text); (nx.warns || []).forEach((w) => { if (w.lvl === 'error' && /unique "key"|same key/.test(w.text) && had.indexOf(w.text) < 0) rows.push(Object.assign({}, w, { once: 'w:' + w.text })); }); }
    else if (nx) rows.push(...(nx.warns || []));
    return rows;
  };
  return out;
}
// ── Проект из нескольких файлов (с Урока 6 «Import и export») ───────────────────────────────────────────────
const rxSplit = (code) => (Array.isArray(code) ? code.join('\n') : String(code == null ? '' : code));
const RX_ID = '[A-Za-z_$][\\w$]*';
// Строки import файла: { list: [{ l, def, named, spec, specCol, side }], errs } — ошибки разбора как у Oxc (сверено с живым Vite).
function rxImports(code) {
  const lines = code.split('\n'), list = [], errs = [];
  const err = (l, c, msg, len, label, help) => errs.push({ msg, loc: { l, c }, marks: [{ l, c, len, label }], help });
  lines.forEach((ln, i) => {
    if (!/^\s*import\b/.test(ln) || errs.length) return;
    const l = i + 1;
    let m = /^(\s*import\s+)(['"])([^'"]*)\2\s*;?\s*$/.exec(ln);
    if (m) { list.push({ l, spec: m[3], specCol: m[1].length, side: true, def: null, named: [] }); return; }
    m = /^(\s*import\s+)(.*?)(\s+from\s+)(.*?)\s*;?\s*$/.exec(ln);
    if (!m) { err(l, ln.search(/\S/) + 8, 'Unexpected token', 1, ''); return; }
    const c0 = m[1].length, clause = m[2], raw = m[4], specCol = c0 + m[2].length + m[3].length;
    let def = null, named = [], mm;
    if (new RegExp('^' + RX_ID + '$').test(clause)) def = clause;
    else if ((mm = new RegExp('^\\{\\s*(' + RX_ID + '(?:\\s*,\\s*' + RX_ID + ')*)\\s*,?\\s*\\}$').exec(clause))) named = mm[1].split(',').map((x) => x.trim());
    else if ((mm = new RegExp('^(' + RX_ID + ')\\s*\\(').exec(clause))) { err(l, c0 + mm[1].length + 1, 'Expected `from` but found `(`', 1, '`from` expected'); return; }
    else if ((mm = /^(['"])[^'"]*\1/.exec(clause))) { err(l, c0 + mm[0].length + 1, 'Expected a semicolon or an implicit semicolon after a statement, but found none', 0, '', 'Try inserting a semicolon here'); return; }
    else { err(l, c0 + 1, 'Unexpected token', 1, ''); return; }
    const sm = /^(['"])([^'"]*)\1$/.exec(raw);
    if (!sm) { err(l, specCol + 1, 'Unexpected token', 1, ''); return; }
    list.push({ l, def, named, spec: sm[2], specCol, side: false });
  });
  return { list, errs };
}
// Что файл отдаёт: def — { fn } (по умолчанию — функция), { expr } (по умолчанию — выражение); named — export function Имя.
function rxExports(code) {
  const ex = { def: null, named: [] };
  code.split('\n').forEach((ln, i) => {
    let m;
    if ((m = new RegExp('^export\\s+default\\s+function\\s+(' + RX_ID + ')').exec(ln))) ex.def = { fn: m[1], l: i + 1 };
    else if ((m = new RegExp('^export\\s+function\\s+(' + RX_ID + ')').exec(ln))) ex.named.push(m[1]);
    else if ((m = new RegExp('^export\\s+(?:const|let|var)\\s+(' + RX_ID + ')').exec(ln))) ex.named.push(m[1]);
    else if ((m = /^export\s+default\s+(.+?)\s*;?\s*$/.exec(ln))) ex.def = { expr: m[1], l: i + 1 };
  });
  return ex;
}
// Путь import → файл проекта (от src/). Как у Vite: «./» и «../» — от папки файла, .jsx / .js подставляются; без «./» Vite ищет
// пакет в node_modules, с «/» — от корня проекта — в уроке таких файлов нет. Регистр не совпал — на компьютере файл находится.
function rxResolve(files, spec, dir) {
  if (!/^\.\.?\//.test(spec)) return null;
  const parts = dir ? dir.split('/') : [];
  for (const x of spec.split('/')) { if (x === '.' || x === '') continue; if (x === '..') { if (!parts.length) return null; parts.pop(); } else parts.push(x); }
  const base = parts.join('/');
  const cands = [base, base + '.jsx', base + '.js'];
  for (const c of cands) if (files[c] != null) return { path: c };
  const names = Object.keys(files);
  for (const c of cands) { const hit = names.find((n) => n.toLowerCase() === c.toLowerCase()); if (hit) return { path: hit, caseOff: true }; }
  return null;
}
// Рамка кода плашки import-analysis: строки до ошибки и «^» под первой буквой пути.
function rxFrame(code, l, col) {
  const lines = code.split('\n'), out = [];
  for (let i = Math.max(1, l - 2); i <= l; i++) out.push(String(i).padEnd(3) + '|  ' + (lines[i - 1] || ''));
  out.push('   |  ' + ' '.repeat(col + 1) + '^');
  return out.join('\n');
}
const rxRootTag = (nd) => (nd && nd.t === 'el' ? nd.tag : nd && nd.t === 'frag' ? 'Fragment' : 'div');
// Проект: files — { путь от src/: код (строка или строки) }, entry — App.jsx. Ответ — как у rxBuild, плюс ovPlug / ovFile / ovFrame
// для плашки и caseOff (путь найден без учёта регистра букв).
// С Урока 9 — пакеты npm: opts.pkgs — установленные пакеты (имена из RX_PKG). Путь без «./» — пакет: не установлен —
// «Failed to resolve import»; нет такого входа («react-icons/gii») — vite-resolve «is not exported under the conditions»;
// нет имени в наборе — SyntaxError «does not provide an export named» (как у живых Vite 8 + react-icons 5.7, 15.12.2026).
// Импорты пакетов читаются и в файлах компонентов; имя иконки работает только в файле, который его импортировал.
const RX_ROOT = 'C:/Users/kodi/Desktop/kodi-run';
const RX_DEPV = '8c3f1a2d';
function rxPkgOf(spec, opts) {
  const parts = spec.split('/');
  const name = parts[0], sub = parts.slice(1).join('/');
  const def = RX_PKG[name];
  if (!def || !(def.always || (opts && opts.pkgs && opts.pkgs.indexOf(name) >= 0))) return { miss: true };
  if (!sub) return { pkg: name, names: def.root || [], mod: name };
  if (!def.subs || !def.subs[sub]) return { noSub: sub, pkg: name };
  return { pkg: name, names: Object.keys(def.subs[sub]), icons: def.subs[sub], mod: name + '_' + sub };
}
// Адрес страницы (с Урока 22): opts.loc — путь («/shop»), opts.statics — HTML-файлы в корне проекта (Vite отдаёт их как есть,
// и по «/shop.html», и по «/shop»); b.goto(to, keep) — та же страница по другому адресу: keep — переход Link (состояние живёт),
// без keep — загрузка заново (адрес набран руками или <a href>).
function rxProject(files0, entry, opts) {
  const loc = (opts && opts.loc) || '/';
  const lp = loc.replace(/^\/+/, '').split(/[?#]/)[0];
  const st = (opts && opts.statics) || [];
  const b = lp && (st.indexOf(lp) >= 0 || st.indexOf(lp + '.html') >= 0)
    ? { ok: true, tree: null, errors: [], overlay: null, rt: null, warns: [], dom: rxDom(null), title: 'localhost:5173' + loc, statik: true }
    : rxProjectIn(files0, entry, opts);
  b.loc = loc;
  b.i18n = Object.keys(files0 || {}).some((k) => /i18n\.js$/.test(k));
  b.goto = (to, keep) => rxProject(files0, entry, Object.assign({}, opts, { loc: to, state: keep && b.state ? b.state : undefined, renders: keep && b.renders ? b.renders : undefined, fx: keep && b.fxBox ? b.fxBox.reg : undefined }));
  return b;
}
function rxProjectIn(files0, entry, opts) {
  const files = {};
  Object.keys(files0).forEach((k) => { files[k] = rxSplit(files0[k]); });
  // styled-объявления (с Урока 11): строки шаблонов уходят из кода для разбора JSX и выражений, номера строк прежние.
  const orig = {}, scs = {};
  Object.keys(files).forEach((k) => { if (!/\.jsx?$/.test(k)) return; const r = rxScDefs(files[k]); if (r.defs.length) { orig[k] = files[k]; files[k] = r.code; scs[k] = r.defs; } });
  const scSyn = (f) => { const d = (scs[f] || []).find((x) => x.err); return d ? fail({ errors: [d.err].concat(d.err2 ? [d.err2] : []), overlay: oxcText([d.err].concat(d.err2 ? [d.err2] : []), orig[f], src(f)), ovFile: '/' + src(f) }) : null; };
  const ent = entry || 'App.jsx';
  const app = files[ent];
  const src = (p) => 'src/' + p;
  const fail = (o) => Object.assign({ ok: false, tree: null, errors: [], warns: [], dom: null, rt: null }, o);
  const white = (text, sub) => ({ ok: true, tree: null, errors: [], overlay: null, rt: { text, l: 0, mod: true }, dom: rxDom(null), warns: [{ lvl: 'error', text: 'Uncaught ' + text, sub }] });
  const im = rxImports(app);
  if (im.errs.length) return fail({ errors: im.errs, overlay: oxcText(im.errs, app, src(ent)), ovFile: '/' + src(ent) });
  const pa = rxParse(app);
  if (!pa.ok && pa.errors.length) return fail({ errors: pa.errors, overlay: oxcText(pa.errors, app, src(ent)), ovFile: '/' + src(ent) });
  const synA = scSyn(ent);
  if (synA) return synA;
  const mods = [], pk = [];
  const noRes = (x, f, code) => fail({ overlay: 'Failed to resolve import "' + x.spec + '" fr' + 'om "' + src(f) + '". Does the file exist?', ovPlug: 'vite:import-analysis', ovFile: '/' + src(f) + ':' + x.l + ':' + x.specCol, ovFrame: rxFrame(code, x.l, x.specCol) });
  const noSub = (r) => fail({ overlay: '"./' + r.noSub + '" is not exported under the conditions ["module", "browser", "development", "import"] fr' + 'om package ' + RX_ROOT + '/node_modules/' + r.pkg + ' (see exports field in ' + RX_ROOT + '/node_modules/' + r.pkg + '/package.json)', ovPlug: 'builtin:vite-resolve', ovFile: '' });
  // CSS-файлы (с Урока 10): import "./X.css" подключает стили ко всей странице, в порядке выполнения модулей.
  const order = [], cssOf = {};
  const cssNamed = (x, f, path) => white("SyntaxError: The requested module '/src/" + path + "' does not provide an export named '" + (x.def ? 'default' : x.named[0]) + "'", '    at ' + f.split('/').pop() + ':' + x.l);
  for (const x of im.list) {
    if (x.side && /^\.\/(App|index)\.css$/.test(x.spec) && files[x.spec.slice(2)] == null) continue;
    if (!/^\.\.?\//.test(x.spec) && !/^\//.test(x.spec)) {
      const r = rxPkgOf(x.spec, opts);
      if (r.miss) return noRes(x, ent, app);
      if (r.noSub) return noSub(r);
      pk.push(Object.assign({}, x, r, { file: ent }));
      continue;
    }
    const r = rxResolve(files, x.spec);
    if (!r) return noRes(x, ent, app);
    if (/\.css$/i.test(r.path)) { if (!x.side) return cssNamed(x, ent, r.path); order.push({ css: r.path }); if (r.caseOff) mods.caseOff = true; continue; }
    order.push({ mod: r.path });
    mods.push(Object.assign({}, x, r));
  }
  const got = {};
  for (const x of mods) {
    if (got[x.path]) continue;
    const code = files[x.path];
    const mi = rxImports(code);
    if (mi.errs.length) return fail({ errors: mi.errs, overlay: oxcText(mi.errs, code, src(x.path)), ovFile: '/' + src(x.path) });
    const pm = rxParse(code, true);
    if (!pm.ok) return fail({ errors: pm.errors, overlay: oxcText(pm.errors, code, src(x.path)), ovFile: '/' + src(x.path) });
    const synM = scSyn(x.path);
    if (synM) return synM;
    // Импорты пакетов в файле компонента (с Урока 9); с Урока 10 — и CSS-файлы рядом («./ShopButton.css» — от папки файла).
    const dir = x.path.split('/').slice(0, -1).join('/');
    cssOf[x.path] = [];
    for (const y of mi.list) {
      if (/^\.\.?\//.test(y.spec) || /^\//.test(y.spec)) {
        const isCss = /\.css$/i.test(y.spec);
        // Компонент из другого файла внутри модуля (с Урока 30: pages/Home.jsx → components/Card.jsx) — свой модуль, имя
        // видно только в импортировавшем файле (onlyIn).
        if (!y.side && !isCss) {
          const r2 = rxResolve(files, y.spec, dir);
          if (!r2) return noRes(y, x.path, code);
          mods.push(Object.assign({}, y, r2, { from: x.path }));
          continue;
        }
        const r = rxResolve(files, y.spec, dir);
        if (!r) return noRes(y, x.path, code);
        if (/\.css$/i.test(r.path)) { if (!y.side) return cssNamed(y, x.path, r.path); cssOf[x.path].push(r.path); if (r.caseOff) mods.caseOff = true; }
        continue;
      }
      const r = rxPkgOf(y.spec, opts);
      if (r.miss) return noRes(y, x.path, code);
      if (r.noSub) return noSub(r);
      pk.push(Object.assign({}, y, r, { file: x.path }));
    }
    got[x.path] = { pm, ex: rxExports(orig[x.path] || code) };
  }
  // Связывание с пакетом: нет имени в наборе (или import по умолчанию) — белая страница, SyntaxError браузера.
  for (const y of pk) {
    if (y.side || (RX_PKG[y.pkg] && RX_PKG[y.pkg].cjs)) continue;
    const need = y.def ? ['default'] : y.named;
    for (const nm of need) {
      if (y.names.indexOf(nm) < 0) return white("SyntaxError: The requested module '/node_modules/.vite/deps/" + y.mod + '.js?v=' + RX_DEPV + "' does not provide an export named '" + nm + "'", '    at ' + y.file.split('/').pop() + ':' + y.l);
    }
  }
  // Связывание модулей — раньше их выполнения: нет нужного export — страница белая, React не запускается.
  for (const x of mods) {
    if (x.side) continue;
    const ex = got[x.path].ex;
    const need = x.def ? ['default'] : x.named;
    for (const nm of need) {
      if (nm === 'default' ? !ex.def : ex.named.indexOf(nm) < 0) return white("SyntaxError: The requested module '/src/" + x.path + "' does not provide an export named '" + nm + "'", '    at ' + ent + ':' + x.l);
    }
  }
  // Выполнение модулей (с Урока 11): styled-объявления по порядку файлов (модули — раньше App.jsx). styled не импортирован —
  // ReferenceError, styled.H2 — TypeError «is not a function»; страница белая, React не запускается (как у живого Vite).
  const bind = {};
  pk.forEach((y) => { if (y.pkg === 'styled-components') { if (y.def) bind[y.file] = y.def; else if (y.named.indexOf('styled') >= 0) bind[y.file] = 'styled'; } });
  const evo = [];
  mods.forEach((x) => { if (evo.indexOf(x.path) < 0) evo.push(x.path); });
  evo.push(ent);
  const scAll = [];
  for (const f of evo) {
    const ds = scs[f] || [], base = f.split('/').pop();
    for (let i = 0; i < ds.length; i++) {
      const d = ds[i];
      const at = (c) => '    at ' + base + ':' + d.l + ':' + c;
      if (bind[f] !== d.callee) return white('ReferenceError: ' + d.callee + ' is not defined', at(d.cCol));
      let bd = null;
      if (d.base) {
        const k = ds.findIndex((x) => x.name === d.base);
        if (k > i) return white("ReferenceError: Cannot access '" + d.base + "' before initialization", at(d.cCol));
        if (k < 0) return white('ReferenceError: ' + d.base + ' is not defined', at(d.cCol));
        bd = ds[k];
      } else if (!RX_HTML.has(d.tag) && !RX_SC_TAGS.has(d.tag)) return white('TypeError: ' + d.callee + '.' + d.tag + ' is not a function', at(d.tCol));
      d.id = rxScId(scAll.length + 1);
      // Выражение в ${ } считается при загрузке файла: не функция — сразу (props, $color — ReferenceError, белая страница).
      if (d.dyn && typeof jsTrace === 'function') {
        for (const pp of d.dyn) {
          if (typeof pp === 'string' || /^\s*(?:async\s+)?(?:\((?:[^()]|\([^()]*\))*\)|[A-Za-z_$][\w$]*)\s*=>/.test(pp.expr) || /^\s*function\b/.test(pp.expr)) continue;
          let er = null;
          try { er = jsErr(jsTrace(['const __v = (' + pp.expr + ');'], base).items); } catch (e) { er = null; }
          if (er) return white(er.text.replace(/^Uncaught /, ''), '    at ' + base + ':' + pp.l + ':' + pp.c);
        }
      }
      const nm = d.raw && !d.dyn ? rxScName(d.id, d.raw) : null;
      d.tag = bd ? bd.tag : d.tag;
      d.ids = (bd ? bd.ids : []).concat(d.id);
      d.names = (bd ? bd.names : []).concat(nm ? [nm] : []);
      d.cls = d.ids.concat(d.names).join(' ');
      d.rules = nm ? rxScRules(d.raw, '.' + nm) : [];
      d.chain = (bd ? bd.chain : []).concat(d);
      d.file = base;
      scAll.push(d);
    }
  }
  const scOf = (f, id) => (scs[f] || []).find((d) => d.name === id);
  const extra = {};
  for (const x of mods) {
    if (x.side) continue;
    const { pm, ex } = got[x.path];
    const base = x.path.split('/').pop();
    // Импорт из файла-модуля (с Урока 30): имя видно только там; импорт из App — везде, как раньше.
    const ib = x.from ? x.from.split('/').pop() : null;
    if (ib && extra[x.def || x.named[0]] && !extra[x.def || x.named[0]].onlyIn) continue;
    const lim = (o) => (ib ? Object.assign(o, { onlyIn: ((extra[x.def] && extra[x.def].onlyIn) || []).concat([ib]) }) : o);
    if (x.def) {
      const d = ex.def;
      if (d.fn) extra[x.def] = lim(Object.assign({}, pm.comps[d.fn], { file: base }));
      else {
        const m1 = new RegExp('^(' + RX_ID + ')$').exec(d.expr), m2 = new RegExp('^(' + RX_ID + ')\\s*\\(\\s*\\)$').exec(d.expr);
        const id = (m1 || m2 || [])[1];
        if (m1 && scOf(x.path, id)) { extra[x.def] = { styled: scOf(x.path, id) }; continue; }
        if (!id || !pm.comps[id]) return white('ReferenceError: ' + (id || d.expr) + ' is not defined', '    at ' + base + ':' + d.l);
        extra[x.def] = m1 ? Object.assign({}, pm.comps[id], { file: base }) : { elem: rxRootTag(pm.comps[id].tree) };
      }
    }
    x.named.forEach((nm) => { extra[nm] = scOf(x.path, nm) ? { styled: scOf(x.path, nm) } : Object.assign({}, pm.comps[nm], { file: base }); });
  }
  // Соседние функции файла модуля (с Урока 15): Game и GameOver в Arena.jsx видны только внутри этого файла.
  for (const x of mods) {
    if (!got[x.path]) continue;
    const base = x.path.split('/').pop();
    const cs = got[x.path].pm.comps;
    Object.keys(cs).forEach((nm) => { if (!extra[nm] && !(pa.comps && pa.comps[nm])) extra[nm] = Object.assign({}, cs[nm], { file: base, onlyIn: [base] }); });
  }
  // Иконки пакета: работают только в файлах, что их импортировали.
  for (const y of pk) {
    if (!y.icons) continue;
    const base = y.file.split('/').pop();
    y.named.forEach((nm) => { const e = extra[nm] && extra[nm].icon ? extra[nm] : (extra[nm] = { icon: y.icons[nm], onlyIn: [] }); if (e.onlyIn.indexOf(base) < 0) e.onlyIn.push(base); });
  }
  // styled-компоненты файла видны в нём самом (scBy по имени файла).
  scAll.forEach((d) => { const e = extra[d.name]; if (!e || !e.scBy) extra[d.name] = { scBy: {}, under: e }; extra[d.name].scBy[d.file] = d; });
  // Что каждый файл взял из react (с Урока 13): useState работает только там, куда его импортировали.
  const hooks = {};
  pk.forEach((y) => { if (y.pkg !== 'react' || y.side) return; const f = y.file.split('/').pop(); const h = hooks[f] || (hooks[f] = { named: [], def: null }); h.named = h.named.concat(y.named || []); if (y.def) h.def = y.def; });
  // Хуки React Router (с Урока 23): useParams — params совпавшего маршрута, только там, куда его импортировали.
  pk.forEach((y) => { if (y.pkg !== 'react-router' || !y.named) return; const ns = y.named.filter((n) => /^use/.test(n)); if (!ns.length) return; const f = y.file.split('/').pop(); const h = hooks[f] || (hooks[f] = { named: [], def: null }); h.rr = (h.rr || []).concat(ns); });
  // axios (с Урока 27) — в файлах, что его импортировали (строка import axios с пакетом axios).
  pk.forEach((y) => { if (y.pkg !== 'axios' || !y.def) return; const f = y.file.split('/').pop(); const h = hooks[f] || (hooks[f] = { named: [], def: null }); h.ax = y.def; });
  // useTranslation (с Урока 24) — там, куда его импортировали.
  pk.forEach((y) => { if (y.pkg !== 'react-i18next' || !y.named) return; const ns = y.named.filter((n) => /^use/.test(n)); if (!ns.length) return; const f = y.file.split('/').pop(); const h = hooks[f] || (hooks[f] = { named: [], def: null }); h.i18n = (h.i18n || []).concat(ns); });
  // React Router (с Урока 22): компоненты пакета — там, куда их импортировали; BrowserRouter — в main.jsx вокруг <App />.
  for (const y of pk) {
    if (y.pkg !== 'react-router' || !y.named) continue;
    const base = y.file.split('/').pop();
    y.named.forEach((nm) => { if (RX_RR.indexOf(nm) < 0 || /^use/.test(nm)) return; const e = extra[nm] && extra[nm].router ? extra[nm] : (extra[nm] = { router: nm, onlyIn: [] }); if (e.onlyIn.indexOf(base) < 0) e.onlyIn.push(base); });
  }
  let rOn = !!(opts && opts.router);
  const main = files['main.jsx'];
  if (main != null && !(opts && opts.router != null)) {
    const ml = main.split('\n');
    const bl = ml.findIndex((x) => /<BrowserRouter\b/.test(x));
    if (bl >= 0) {
      const mi = /import\s*\{[^}]*\bBrowserRouter\b[^}]*\}\s*from\s*["']react-router["']/.test(main);
      if (/from\s*["']react-router["']/.test(main) && !rxPkgOf('react-router', opts).pkg) return fail({ overlay: 'Failed to resolve import "react-router" fr' + 'om "src/main.jsx". Does the file exist?', ovPlug: 'vite:import-analysis', ovFile: '/src/main.jsx' });
      if (!mi) return white('ReferenceError: BrowserRouter is not defined', '    at main.jsx:' + (bl + 1) + ':' + (ml[bl].indexOf('<BrowserRouter') + 2));
      rOn = /<BrowserRouter>[\s\S]*<App\s*\/>[\s\S]*<\/BrowserRouter>/.test(main);
    }
  }
  // Файл словарей (с Урока 24): main.jsx импортирует его ради выполнения («import "./i18n";»), до App.
  let i18c = null;
  if (main != null) {
    const mi = rxImports(main);
    for (const x of mi.list) {
      if (!/^\.\.?\//.test(x.spec) && !/^react(-dom|-router)?(\/|$)/.test(x.spec) && rxPkgOf(x.spec, opts).miss) return noRes(x, 'main.jsx', main);
      if (!/^\.\.?\//.test(x.spec) || /^\.\/(App(\.jsx)?|index\.css|App\.css)$/.test(x.spec)) continue;
      const r = rxResolve(files, x.spec);
      if (!r) return noRes(x, 'main.jsx', main);
      if (!/\.js$/.test(r.path)) continue;
      const ir = rxI18nFile(files[r.path], r.path, opts);
      if (ir.miss) return noRes(ir.miss, r.path, files[r.path]);
      if (ir.white) return white(ir.white[0], ir.white[1]);
      if (ir.syn) return fail({ errors: ir.syn, overlay: oxcText(ir.syn, files[r.path], src(r.path)), ovFile: '/' + src(r.path) });
      if (ir.msg) return fail({ errors: [], overlay: 'Transform failed with 1 error:\n\n[PARSE_ERROR] ' + ir.msg, ovFile: '/' + src(r.path) });
      i18c = ir;
    }
  }
  const b = rxBuild(app, extra, { hooks, state: opts && opts.state, renders: opts && opts.renders, router: { on: rOn, loc: (opts && opts.loc) || '/' }, i18n: i18c, fx: opts && opts.fx, prod: opts && opts.prod });
  if (b.click) b.rebuild = (st, rd, fx) => rxProject(files0, entry, Object.assign({}, opts, { state: st, renders: rd, fx }));
  b.caseOff = mods.some((x) => x.caseOff) || !!mods.caseOff;
  const cssList = [];
  order.forEach((o) => (o.css ? [o.css] : cssOf[o.mod] || []).forEach((c) => { if (cssList.indexOf(c) < 0) cssList.push(c); }));
  b.cssFiles = cssList;
  b.css = cssList.map((c) => files[c]).join('\n');
  // Стили styled — только отрисованных (и их основ), в порядке объявления; тег <style> библиотеки идёт после CSS-файлов.
  const used = {};
  scAll.forEach((d) => { if (b.scUsed && b.scUsed[d.id]) d.chain.forEach((c) => { used[c.id] = 1; }); });
  const scCss = scAll.filter((d) => used[d.id]).map((d) => rxScCss(d.rules)).concat((b.scDyn || []).map((x) => rxScCss(rxScRules(x.css, '.' + x.name)))).filter(Boolean).join('\n');
  if (scCss) b.css = (b.css ? b.css + '\n' : '') + scCss;
  b.scCss = scCss;
  b.scDefs = scAll;
  b.pkgs = pk.map((y) => y.spec);
  return b;
}
// Правила App.css — сильнее стилей браузера по умолчанию (.r28 .rx-pg div и т. п.), как в настоящем браузере.
const rxScope = (css) => String(css || '').replace(/(^|\})\s*([^{}]+)\{/g, (m, b, sel) => b + ' ' + sel.split(',').map((s) => '.r28 .rx-pg.rx-pg ' + s.trim()).join(', ') + ' {');

// ── Подсветка JSX (тёмная тема VS Code) ───────────────────────────────────────
// Имя компонента — зелёным (cmp), текст между тегами — светлым (tx): заказчик, 21.12.2026 («название компонентов зелёным,
// обычный текст внутри тега или компонента — белым»). Заглавное слово в тексте (<h2>Kodi</h2>) — не компонент.
// Строка-текст целиком (между тегами на своей строке, отступ от 4 пробелов, без знаков кода) — тоже текст.
function rxTxtLine(line) {
  if (!/^\s{4,}\S/.test(line)) return false;
  const t = line.trim();
  return !/[=(){};<>"`[\]]/.test(t) && !/,$/.test(t) && !/^\/\//.test(t) && !/^[\w$]+\s*:/.test(t)
    && !/^(import|export|from|return|const|let|var|function|if|else|for|while|async|await)\b/.test(t);
}
// re — список [регулярка, класс]; разбор помнит, где тег, где текст между тегами и где { } внутри текста.
function rxHlJsx(line, re) {
  const out = [];
  if (rxTxtLine(line)) { const lead = /^\s*/.exec(line)[0]; if (lead) out.push(['', lead]); out.push(['tx', line.slice(lead.length)]); return out; }
  let s = line, prevTag = false, inTag = false, tagDep = 0, inText = false, dep = 0;
  const back = [];   // глубины «{», открытых из текста: на их «}» снова текст
  while (s.length) {
    if (inText) {
      const rest = s.replace(/^\s+/, '');
      if (!rest || /^[)};,]/.test(rest)) inText = false;
      else if (s[0] === '{') { out.push(['pn2', '{']); dep += 1; back.push(dep); inText = false; s = s.slice(1); continue; }
      else if (s[0] !== '<') { const m = /^[^<{]+/.exec(s); out.push(['tx', m[0]]); s = s.slice(m[0].length); continue; }
      else inText = false;
    }
    let hit = false;
    for (const [r, k] of re) {
      const m = s.match(r);
      if (!m) continue;
      const v = m[0];
      let kk = k, open = false;
      if (prevTag && (k === '' || k === 'fnn' || k === 'cmp')) kk = /^[A-Z]/.test(v) ? 'cmp' : 'tg';
      if (k === 'pn' && /^<\/?$/.test(v)) {
        // «a <b» — сравнение, не тег: перед «<» имя, число, «)» или «]» (не return и не текст)
        const pv = out.filter((x) => String(x[1]).trim()).pop();
        const cmpOp = v === '<' && pv && /[\w$)\]]$/.test(pv[1]) && !/^(kw|kw2|tx|pn|str)$/.test(pv[0]);
        if (!cmpOp) { inTag = true; tagDep = dep; open = true; }
      } else if (k === 'pn' && inTag && dep === tagDep) { inTag = false; inText = true; }
      else if (v === '{') dep += 1;
      else if (v === '}') { if (back.length && back[back.length - 1] === dep) { back.pop(); inText = true; } dep = Math.max(0, dep - 1); }
      out.push([kk, v]);
      prevTag = open;
      s = s.slice(v.length); hit = true; break;
    }
    if (!hit) { out.push(['', s[0]]); s = s.slice(1); }
  }
  return out;
}
const RX_HL_RE = [
  [/^\s+/, ''], [/^\/\/.*/, 'cm'], [/^("[^"]*"|'[^']*')/, 'str'], [/^<\/?(?=[A-Za-z>])/, 'pn'], [/^\/?>/, 'pn'],
  [/^(import|from|export|default|return|const|let)\b/, 'kw'], [/^function\b/, 'kw2'], [/^[A-Za-z][\w-]*(?==)/, 'at'],
  [/^[A-Z]\w*/, 'cmp'], [/^[a-z]\w*(?=\()/, 'fnn'], [/^[{}()[\];,.=+]/, 'pn2'], [/^[^\s<>"'{}()[\];,=]+/, '']
];
function rxToks(line) {
  // Ключ JSON в начале строки («"react": "^19.3.1"», package.json) — цветом атрибута, как в VS Code.
  const jk = /^(\s*)("[^"]*")(?=\s*:)/.exec(line);
  if (jk) { const head = (jk[1] ? [['', jk[1]]] : []).concat([['at', jk[2]]]); return head.concat(rxHlJsx(line.slice(jk[0].length), RX_HL_RE)); }
  return rxHlJsx(line, RX_HL_RE);
}
// Строка CSS-файла (с Урока 10): селектор, свойство, значение, число с единицей — цветами VS Code.
function rxCssToks(line) {
  const out = [];
  let s = line, mode = /^\s*[^{}:;]*\{/.test(line) || !/:/.test(line) ? 'sel' : 'prop';
  while (s.length) {
    let m = null, k = '';
    if ((m = /^\s+/.exec(s))) k = '';
    else if ((m = /^\/\*.*?(\*\/|$)/.exec(s))) k = 'cm';
    else if (s[0] === '{') { m = ['{']; k = 'pn2'; mode = 'prop'; }
    else if (s[0] === '}') { m = ['}']; k = 'pn2'; mode = 'sel'; }
    else if (s[0] === ':' && mode === 'prop') { m = [':']; k = 'pn2'; mode = 'val'; }
    else if (s[0] === ';') { m = [';']; k = 'pn2'; mode = 'prop'; }
    else if (mode === 'sel' && (m = /^[^\s{}]+/.exec(s))) k = 'sel';
    else if (mode === 'prop' && (m = /^[^\s:;{}]+/.exec(s))) k = 'at';
    else if (mode === 'val' && (m = /^-?\d+(\.\d+)?[a-z%]*/.exec(s))) k = 'num';
    else if (mode === 'val' && (m = /^[^\s;{}]+/.exec(s))) k = 'str';
    else { m = [s[0]]; k = ''; }
    out.push([k, m[0]]);
    s = s.slice(m[0].length);
  }
  return out;
}
// Обёртка rx-l не участвует в раскладке (display: contents), а в образце и вариантах правки держит строку целой.
const RxLine = ({ t, css, raw }) => <span className="rx-l">{(css ? rxCssToks(t) : rxToks(raw ? t : rxTrCode(t))).map(([k, v], i) => <span key={i} className={k ? 'rx-t-' + k : ''}>{v}</span>)}</span>;

// ── VS Code: вкладки, номера строк, подсвеченные / новые строки, поле в строке, нажатие строки ─────────────────
// code: массив строк; hl: [номера] — подсветка; add: [номера] — только что вставлены; bad: номер — красная волна;
// edit(n) → узел вместо строки; tap: { on, can, pick } — строки-кнопки; tabs: [имена], cur — открытая вкладка.
// nums: свои номера строк (свёрнутая функция, как в VS Code: строки за ней — с её номерами в файле).
function RxEditor({ code, hl, add, bad, edit, tap, tabs, cur, onTab, dirty, need, title, cls, nums, path }) {
  const ts = tabs || ['App.jsx'];
  const name = cur || ts[0];
  const isCss = /\.css$/.test(name);
  // Строки внутри шаблона styled (с Урока 11) — подсветка CSS, как у расширения VS Code.
  const tpl = [];
  if (!isCss) { let on = false; code.forEach((t, i) => { const n = (String(t).match(/`/g) || []).length; tpl[i] = on && !n; if (n % 2) on = !on; }); }
  return (
    <div className={'rx-vs' + (cls ? ' ' + cls : '')} translate="no">
      <div className="rx-vs-bar"><i /><i /><i /><span>{title || 'kodi-run — Visual Studio Code'}</span></div>
      <div className="rx-vs-tabs">
        {ts.map((t) => (
          <button key={t} type="button" className={'rx-vs-tab' + (t === name ? ' is-on' : '')} onClick={onTab ? () => onTab(t) : undefined} tabIndex={onTab ? 0 : -1}>
            <em className={'rx-ext' + (/\.css$/.test(t) ? ' is-css' : /\.json$/.test(t) ? ' is-json' : ' is-jsx')} />{t.split('/').pop()}{t === name && dirty ? <i className="rx-dirty" aria-hidden="true" /> : null}{need && t !== name && need.indexOf(t) >= 0 ? <i className="rx-need" aria-hidden="true" /> : null}
          </button>
        ))}
      </div>
      <div className="rx-vs-path">{path || 'src › ' + name.split('/').join(' › ')}</div>
      <div className="rx-vs-code">
        {code.map((t, i) => {
          const n = nums ? nums[i] : i + 1;
          const node = edit ? edit(n) : null;
          const rcls = 'rx-ln' + (hl && hl.indexOf(n) >= 0 ? ' is-hl' : '') + (add && add.indexOf(n) >= 0 ? ' is-add' : '') + (bad === n ? ' is-bad' : '') + (node ? ' is-edit' : '');
          const body = <><span className="rx-no">{n}</span><span className="rx-src">{node || <RxLine t={t} css={isCss || tpl[i]} raw={/i18n\.js$/.test(name)} />}</span></>;
          if (tap && tap.on && !node && t.trim()) {
            return <button key={n} type="button" data-v={'l' + n} className={rcls + ' is-tap' + (tap.pick === n ? ' is-pick' : '')} disabled={!tap.can} onClick={() => tap.onLine(n)}>{body}</button>;
          }
          return <div key={n} className={rcls}>{body}</div>;
        })}
      </div>
    </div>
  );
}

// ── Страница, плашка Vite, DevTools ──────────────────────────────────────────
function RxPage({ tree, css, vars, flash, hov, onEv, reload }) {
  return (
    <div className={'rx-pg' + (flash ? ' is-flash' : '') + (reload ? ' is-reload' : '')}>
      {css ? <style>{rxScope(css)}</style> : null}
      {tree ? rxRender(tree, 'root', vars, hov, onEv) : null}
    </div>
  );
}
function ViteOverlay({ text, plug, file, frame }) {
  return (
    <div className="rx-ov" role="alert">
      <div className="rx-ov-win" translate="no">
        <pre className="rx-ov-msg"><span className="rx-ov-plug">[plugin:{plug || 'vite:oxc'}] </span>{text}</pre>
        {file === '' ? null : <div className="rx-ov-file">{file || '/' + RX_FILE}</div>}
        {frame ? <pre className="rx-ov-frame">{frame}</pre> : null}
        <div className="rx-ov-tip">Click outside, press Esc key, or fix the code to dismiss.<br />You can also disable this overlay by setting <code>server.hmr.overlay</code> to <code>false</code> in <code>vite.config.js</code>.</div>
      </div>
    </div>
  );
}
const RxWarnIco = () => <svg viewBox="0 0 16 16" className="rx-eico" aria-hidden="true"><path d="M8 1.5l7 12.5H1z" fill="#F2B600" /><path d="M8 6v4" stroke="#3C2E00" strokeWidth="1.6" strokeLinecap="round" /><circle cx="8" cy="12" r=".9" fill="#3C2E00" /></svg>;
const RxErrIco = () => <svg viewBox="0 0 16 16" className="rx-eico" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#E5484D" /><path d="M5.6 5.6l4.8 4.8M10.4 5.6l-4.8 4.8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" /></svg>;
// Одинаковые строки подряд Chrome показывает одной строкой со счётчиком (с Урока 12).
function rxConRows(warns) {
  const rows = [];
  (warns || []).forEach((w) => { const z = rows[rows.length - 1]; if (z && z.lvl === w.lvl && z.text === w.text && (z.sub || '') === (w.sub || '')) z.n += w.rep || 1; else rows.push(Object.assign({}, w, { n: w.rep || 1 })); });
  return rows;
}
// Вкладка Components (React DevTools, с Урока 13): дерево компонентов, у выбранного — props, hooks (State), кто нарисовал.
const RxAtom = () => <svg viewBox="0 0 24 24" className="rx-atom" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /></g><circle cx="12" cy="12" r="2" fill="currentColor" /></svg>;
function rxValText(v, d) {
  if (v === undefined) return 'undefined';
  if (v === null) return 'null';
  if (typeof v === 'string') return '"' + v + '"';
  if (typeof v !== 'object') return String(v);
  // Функция (с Урока 19 — с именем, как в React DevTools: «ƒ buy() {}»; сеттер useState — без имени).
  if ('$user' in v) { const nm = v.$user && v.$user.name; return 'ƒ ' + (nm && nm !== 'set' && !/^__/.test(nm) ? nm : '') + '() {}'; }
  if (d > 1) return Array.isArray(v) ? '[…]' : '{…}';
  if (Array.isArray(v)) return '[' + v.map((x) => rxValText(x, (d || 0) + 1)).join(', ') + ']';
  return '{' + Object.keys(v).map((k) => k + ': ' + rxValText(v[k], (d || 0) + 1)).join(', ') + '}';
}
const rxValKind = (v) => (typeof v === 'number' ? 'num' : typeof v === 'string' ? 'str' : typeof v === 'boolean' ? 'bool' : v && typeof v === 'object' && '$user' in v ? 'fn' : 'obj');
function rxHooksOfInst(b, id) {
  const st = (b && b.state) || {};
  return Object.keys(st).filter((k) => k.split(':')[0] === String(id)).sort((x, y) => +x.split(':')[1] - +y.split(':')[1]).map((k) => ({ k, v: st[k] }));
}
function RxComps({ b, sel, onSel }) {
  const ins = (b && b.insts) || [];
  if (!ins.length) return <div className="rx-cmp" />;
  const depth = (x) => { let d = 0, c = x; while (c && c.parent) { d++; c = ins.find((y) => y.id === c.parent); } return d; };
  const first = ins.find((x) => rxHooksOfInst(b, x.id).length) || ins[ins.length - 1];
  const cur = ins.find((x) => x.id === String(sel)) || first;
  const par = ins.find((x) => x.id === cur.parent);
  const pr = (b.props && b.props[cur.id]) || {};
  const pk = Object.keys(pr).filter((k) => k !== 'children');
  const hs = rxHooksOfInst(b, cur.id);
  return (
    <div className="rx-cmp">
      <div className="rx-cmp-tree">
        {ins.map((x) => (
          <button key={x.id} type="button" className={'rx-cmp-node' + (x.id === cur.id ? ' is-on' : '')} style={{ '--d': depth(x) }} onClick={onSel ? () => onSel(x.id) : undefined} tabIndex={onSel ? 0 : -1}>{x.name}</button>
        ))}
      </div>
      <div className="rx-cmp-side">
        <div className="rx-cmp-name">{cur.name}</div>
        {pk.length ? <><div className="rx-cmp-sec">props</div>{pk.map((k) => <div key={k} className="rx-cmp-row"><span className="rx-cmp-k">{k}</span>: <span className={'rx-cmp-v is-' + rxValKind(pr[k])}>{rxValText(pr[k])}</span></div>)}</> : null}
        {hs.length ? <><div className="rx-cmp-sec">hooks</div>{hs.map((h, i) => <div key={h.k} className="rx-cmp-row"><span className="rx-cmp-i">{i + 1}</span><span className="rx-cmp-k">State</span>: <span key={rxValText(h.v)} className={'rx-cmp-v is-' + rxValKind(h.v)}>{rxValText(h.v)}</span></div>)}</> : null}
        {par ? <><div className="rx-cmp-sec">rendered by</div><div className="rx-cmp-row"><span className="rx-cmp-by">{par.name}</span></div></> : null}
      </div>
    </div>
  );
}
function RxDev({ tab, warns, dom, onTab, fresh, comps, sel, onSel, net, netSel, onNetSel, netBar }) {
  const t = tab || 'console';
  const rows = rxConRows(warns);
  const bad = (warns || []).filter((w) => w.lvl !== 'log').length;
  return (
    <div className="rx-dev" translate="no">
      <div className="rx-dev-tabs">
        <button type="button" className={t === 'elements' ? 'is-on' : ''} onClick={onTab ? () => onTab('elements') : undefined} tabIndex={onTab ? 0 : -1}>Elements</button>
        <button type="button" className={t === 'console' ? 'is-on' : ''} onClick={onTab ? () => onTab('console') : undefined} tabIndex={onTab ? 0 : -1}>Console{bad ? <b className="rx-dev-n">{bad}</b> : null}</button>
        {comps ? <button type="button" className={'rx-dev-react' + (t === 'components' ? ' is-on' : '')} onClick={onTab ? () => onTab('components') : undefined} tabIndex={onTab ? 0 : -1}><RxAtom />Components</button> : null}
        {net ? <button type="button" className={t === 'network' ? 'is-on' : ''} onClick={onTab ? () => onTab('network') : undefined} tabIndex={onTab ? 0 : -1}>Network</button> : null}
      </div>
      {t === 'network' && net && netBar ? netBar : null}
      {t === 'network' && net && typeof NetPanel === 'function' ? <NetPanel rows={net} sel={netSel} onSel={onNetSel} /> : t === 'components' && comps ? <RxComps b={comps} sel={sel} onSel={onSel} /> : t === 'console' ? (
        <div className="rx-con">
          {rows.map((w, i) => (
            <div key={i + w.text + (fresh || '')} className={'rx-con-row ' + (w.lvl === 'warn' ? 'is-warn' : w.lvl === 'log' ? 'is-log' : 'is-err')}>{w.n > 1 ? <b key={w.n} className="rx-con-cnt">{w.n}</b> : w.lvl === 'warn' ? <RxWarnIco /> : w.lvl === 'log' ? null : <RxErrIco />}<span>{w.text}{w.sub ? <small>{w.sub}</small> : null}</span></div>
          ))}
          <div className="rx-con-row is-prompt">›</div>
        </div>
      ) : (
        <div className="rx-els">
          {(dom || []).map((r, i) => (
            <div key={i} className={'rx-el' + (r.hl ? ' is-hl' : '')} style={{ '--d': r.d }}>
              {r.txt != null ? <span className="rx-el-txt">{r.txt}</span>
                : r.end ? <span className="rx-el-tag">{'</' + r.end + '>'}</span>
                : <>
                  <span className="rx-el-tag">{'<' + r.open}</span>
                  {r.attrs.map(([a, v], k) => <React.Fragment key={k}> <span className="rx-el-an">{a}</span>{v !== '' || a === 'class' ? <>=<span className="rx-el-av">{'"' + v + '"'}</span></> : null}</React.Fragment>)}
                  <span className="rx-el-tag">{'>'}</span>
                  {r.close ? <><span className="rx-el-txt">{r.text}</span><span className="rx-el-tag">{'</' + r.open + '>'}</span></> : null}
                </>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
// Окно Chrome: страница (или пусто), поверх — плашка Vite, снизу — DevTools.
function RxChrome({ b, css, vars, dev, devTab, onDevTab, flash, badge, cls, empty, hov, onEv, react, sel, onSel, addr, clock, speed, port, host, net, netSel, onNetSel, netBar, children, tab, tr }) {
  // Сайт со словарями i18n.js не переводится (языки сайта — тема урока); tr — переводить всё равно (Урок 30 после станции словарей).
  const noTr = !!(b && b.i18n) && tr !== true;
  // Нажатия на странице (с Урока 12): вывод обработчика дописывается в консоль; новая сборка — консоль заново.
  const [more, setMore] = React.useState([]);
  const onceR = React.useRef({});
  React.useEffect(() => { setMore([]); onceR.current = {}; }, [b]);
  // Перерисовка (с Урока 13): set с новым значением даёт новую сборку — страница из неё, консоль продолжается;
  // замыкания страницы (прошлые нажатия) — своя сессия на каждую сборку. React DevTools подсвечивает перерисованное.
  const [pair, setPair] = React.useState({ src: b, cur: b, upd: null });
  const cur = pair.src === b ? pair.cur : b;
  const upd = pair.src === b ? pair.upd : null;
  const sess = React.useRef({ b: null, s: null });
  if (sess.current.b !== cur) sess.current = { b: cur, s: cur && cur.session ? cur.session() : null };
  const live = cur && cur.ok && !cur.rt;
  const wrap = React.useRef(null);
  React.useEffect(() => {
    if (!upd || !wrap.current) return undefined;
    const els = [];
    upd.ids.forEach((id) => wrap.current.querySelectorAll('[data-rxi~="' + id + '"]').forEach((el) => { if (els.indexOf(el) < 0) els.push(el); }));
    els.forEach((el) => { el.classList.remove('rx-upd'); void el.offsetWidth; el.classList.add('rx-upd'); });
    const t = setTimeout(() => els.forEach((el) => el.classList.remove('rx-upd')), 900);
    return () => clearTimeout(t);
  }, [upd]);
  // Перезагрузка после отправки формы (с Урока 20): страница с нуля (состояние сброшено), консоль чистая (как в Chrome
  // без «Preserve log»), в адресе «/?» — форма ушла GET-запросом без полей с name.
  const [nav, setNav] = React.useState({ n: 0, b: null, q: false, head: null });
  const navN = nav.b === b ? nav.n : 0;
  const navQ = nav.b === b ? nav.q : false;
  // После перезагрузки по адресу (с Урока 22) консоль начинается с новой сборки.
  const base = (nav.b === b && nav.head) || b;
  // Загрузка страницы заново по адресу to (набран в адресной строке или <a href>): состояние с нуля, консоль чистая.
  const go = (to, h) => {
    const from = cur && cur.goto ? cur : b;
    if (!from || !from.goto) return;
    const nb = from.goto(rxUrlPath(to), false);
    setMore([]); onceR.current = {};
    setPair({ src: b, cur: nb, upd: null });
    sess.current = { b: nb, s: nb && nb.session ? nb.session() : null };
    setNav({ n: navN + 1, b, q: false, head: nb });
    if (onEv) onEv([], Object.assign({ reload: true }, h || {}), nb);
  };
  const fire = (h) => {
    // Ссылка (с Урока 22): Link — тот же App с тем же состоянием по новому адресу; <a href> — загрузка заново.
    if (h.nav != null) {
      if (h.link && h.link.noTo) {
        const rows = [{ lvl: 'error', text: "Uncaught TypeError: Cannot read properties of undefined (reading 'pathname')", sub: '    at createPath (' + RX_RRJS + ':262:23)' }];
        setMore((m) => m.concat(rows));
        if (onEv) onEv(rows, h, null);
        return;
      }
      if (!h.link) { go(h.nav, h); return; }
      if (!cur || !cur.goto) return;
      const nb = cur.goto(rxUrlPath(rxRouteTo(h.nav)), true);
      const rows = nb.ok && !nb.rt ? (nb.warns || []).filter((w) => /^No routes matched|^Functions are not valid/.test(w.text)) : (nb.warns || []).slice();
      setMore((m) => m.concat(rows));
      setPair({ src: b, cur: nb, upd: null });
      if (onEv) onEv(rows, h, nb);
      return;
    }
    RX_CLICK.t = fxT.current.t;
    const rows = h.str ? [{ lvl: 'error', text: 'Uncaught Error: Expected `' + h.str + '` listener to be a function, instead got a value of `string` type.', sub: '    at getListener (react-dom_client.js?v=' + RX_DEPV + ':2173:60)' }] : h.submit && h.hix == null ? [] : cur && cur.click ? cur.click(h.hix, h.val !== undefined || h.type === 'onSubmit' ? h.type : 'click', sess.current.s, h.val, h.form) : [];
    if (rows.timers && !rows.next) setTk((k) => k + 1);   // запрос без новой отрисовки — часы окна заново смотрят реестр
    if (h.type === 'onSubmit' && (h.str || h.hix == null)) rows.reload = true;
    if (rows.prevented && h.nev && h.nev.preventDefault) h.nev.preventDefault();   // щелчок по кнопке отменён — формы не отправить
    if (rows.reload) {
      setMore([]); onceR.current = {};
      setPair({ src: b, cur: b, upd: null });
      sess.current = { b, s: b && b.session ? b.session() : null };
      setNav({ n: navN + 1, b, q: true, head: null });
      if (onEv) onEv(rows, h, b);
      return;
    }
    // Предупреждения «один раз за открытие» (с Урока 18): смена управляемого поля.
    for (let i = rows.length - 1; i >= 0; i--) { const k = rows[i].once; if (!k) continue; if (onceR.current[k]) rows.splice(i, 1); else onceR.current[k] = 1; }
    setMore((m) => m.concat(rows));
    if (rows.next) setPair({ src: b, cur: rows.next, upd: { ids: rows.sub || [], k: Date.now() } });
    if (onEv) onEv(rows, h, rows.next || null);
  };
  // Время страницы (с Урока 25): таймеры эффектов срабатывают по часам окна (clock === false — стоят, speed — быстрее);
  // эффект поменял состояние — следующая сборка сама (fxNext), бесконечный цикл идёт, пока окно открыто.
  const fxT = React.useRef({ b: null, t: 0 });
  const [, setNetK] = React.useState(0);
  const [tk, setTk] = React.useState(0);
  if (fxT.current.b !== b) { fxT.current = { b, t: 0 }; if (b && b.fxReset) b.fxReset(); }
  const evR = React.useRef(onEv);
  evR.current = onEv;
  React.useEffect(() => {
    if (!cur || !cur.fxBox || clock === false || pair.src !== b) return undefined;
    const step = (r) => {
      if (!r) return;
      const rows = r.rows || [];
      if (rows.length) setMore((m) => m.concat(rows));
      if (r.net) setNetK((k) => k + 1);
      if (r.b && r.b !== cur) setPair({ src: b, cur: r.b, upd: { ids: r.sub || [], k: Date.now() } });
      if (evR.current && (rows.length || r.b !== cur)) evR.current(rows, { tick: true }, r.b || cur);
    };
    if (cur.fxNext) { const h = setTimeout(() => step(cur.fxNext()), 30); return () => clearTimeout(h); }
    if (!cur.fxBox.reg.timers.length) return undefined;
    let last = Date.now();
    const h = setInterval(() => {
      const now = Date.now();
      fxT.current.t += Math.min(now - last, 250) * (speed || 1);
      last = now;
      const r = rxTick(cur, fxT.current.t);
      if (r.rows.length || r.b !== cur || r.net) step(r);
    }, 100);
    return () => clearInterval(h);
  }, [cur, b, clock, speed, tk]);
  const loc = cur && cur.loc ? cur.loc : '/';
  // host (с Урока 29) — сайт в интернете: адрес вместо localhost (kodi-run.vercel.app).
  const urlT = (host || 'localhost:' + (port || (cur && cur.prod ? 4173 : 5173))) + (navQ ? (loc === '/' ? '/?' : loc + '?') : loc === '/' ? '' : loc);
  // Адресная строка (с Урока 22, addr): можно набрать адрес и нажать Enter — страница загрузится заново.
  const [typed, setTyped] = React.useState(null);
  const goAddr = (v) => { let x = String(v).trim().replace(/^https?:\/\//i, '').replace(/^localhost:5173/i, ''); if (!x) x = '/'; if (x.charAt(0) !== '/') x = '/' + x; go(x, { addr: true }); };
  const url = addr ? (
    <input className="rx-addr" value={typed != null ? typed : urlT} readOnly={addr.can === false} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="address" data-v="addr"
      onFocus={() => setTyped(urlT)} onBlur={() => setTyped(null)} onChange={(e) => setTyped(e.target.value)}
      onKeyDown={(e) => { if (e.key !== 'Enter') return; e.preventDefault(); const v = typed != null ? typed : urlT; setTyped(null); e.currentTarget.blur(); goAddr(v); }} />
  ) : urlT;
  return (
    <PaperBrowser title={noTr ? ((live && cur.title) || tab || 'kodi-run') : rxTr((live && cur.title) || tab || 'kodi-run')} url={url} short cls={'rx-br' + (addr ? ' has-addr' : '') + (noTr ? ' rx-notr' : '') + (cls ? ' ' + cls : '')}>
      <div className="rx-view">
        <div className="rx-pagewrap" ref={wrap}>
          {empty ? <div className="rx-pg" /> : <RxPage key={'nav' + navN} reload={navN > 0} tree={live ? cur.tree : null} css={[css, cur && cur.css].filter(Boolean).join('\n')} vars={vars} flash={flash} hov={hov} onEv={live ? fire : null} />}
          {children}
          {base && base.overlay ? <ViteOverlay text={base.overlay} plug={base.ovPlug} file={base.ovFile} frame={base.ovFrame} /> : null}
          {badge ? <span key={String(badge.k)} className="rx-badge">{badge.t}</span> : null}
        </div>
        {dev ? <RxDev tab={devTab} onTab={onDevTab} warns={(base && base.ok ? base.warns : []).concat(more)} dom={cur && cur.ok ? cur.dom : null} fresh={base && base.ok ? 1 : 0} comps={react && live ? cur : null} sel={sel} onSel={onSel}
          net={net ? ((cur && cur.fxBox && cur.fxBox.reg.net) || []).map((x) => ({ id: x.id, name: x.name, status: x.status, type: 'xhr', ms: x.ms, pend: clock !== false && x.done > fxT.current.t, fail: x.fail, text: x.text != null ? x.text : typeof rxAxResp === 'function' ? rxAxResp(x.m, x.url).text : '' })) : null} netSel={netSel} onNetSel={onNetSel} netBar={netBar} /> : null}
      </div>
    </PaperBrowser>
  );
}
// Файл App.jsx урока: строки тела return (с отступом 4) внутри функции App.
const rxApp = (body, head) => (head || ["import './App.css'", '']).concat(['function App() {', '  return ('], body.map((x) => '    ' + x), ['  )', '}', '', 'export def' + 'ault App']);
// Файл App.jsx с объявлениями внутри App до return (с Урока 4): decl — строки без отступа.
const rxAppD = (decl, body, head) => (head || ["import './App.css'", '']).concat(['function App() {'], decl.map((x) => '  ' + x), ['  return ('], body.map((x) => '    ' + x), ['  )', '}', '', 'export def' + 'ault App']);
// Номер строки файла для строки тела return с индексом k (head из двух строк).
const rxBodyLine = (decl, k) => 4 + decl.length + 1 + k;
// Вид файла со свёрнутыми функциями (names): одна строка «function Имя() {…}», номера строк — как в файле.
function rxFold(lines, names) {
  const fns = rxFuncs(lines.join('\n')).filter((f) => names.indexOf(f.name) >= 0);
  const out = [], nums = [];
  for (let i = 0; i < lines.length; i++) {
    const f = fns.find((x) => x.l === i + 1);
    if (f) { out.push('function ' + f.name + '() {…}'); nums.push(i + 1); i = f.end - 1; continue; }
    out.push(lines[i]); nums.push(i + 1);
  }
  return { lines: out, nums };
}
// Проводник VS Code (с Урока 6): files — пути от src/; папки — из путей, сначала папки, потом файлы (как в VS Code).
// cur — открытый файл, add — только что появился, hl — подсвеченные строки (пути и папки), onOpen(путь) — нажатие на файл.
function RxFiles({ files, cur, add, hl, onOpen, cls, pn }) {
  const rows = [{ dir: true, n: 'src', d: 0, p: 'src' }];
  const walk = (pre, d) => {
    const here = files.filter((f) => f.indexOf(pre) === 0).map((f) => f.slice(pre.length));
    const dirs = here.filter((f) => f.indexOf('/') > 0).map((f) => f.split('/')[0]).filter((x, i, a) => a.indexOf(x) === i).sort();
    const fs = here.filter((f) => f.indexOf('/') < 0).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
    dirs.forEach((dn) => { rows.push({ dir: true, n: dn, d, p: pre + dn }); walk(pre + dn + '/', d + 1); });
    fs.forEach((fn) => rows.push({ n: fn, d, p: pre + fn }));
  };
  walk('', 1);
  const on = (x) => (Array.isArray(x) ? x : x ? [x] : []);
  return (
    <div className={'rx-files' + (cls ? ' ' + cls : '')} translate="no">
      <div className="rx-files-h">EXPLORER</div>
      <div className="rx-files-p">{pn || 'KODI-RUN'}</div>
      {rows.map((r) => {
        const k = (r.dir ? 'rx-fdir' : 'rx-ffile') + (r.p === cur ? ' is-cur' : '') + (on(add).indexOf(r.p) >= 0 ? ' is-add' : '') + (on(hl).indexOf(r.p) >= 0 ? ' is-hl' : '');
        const body = <><i className={r.dir ? 'rx-fchev' : 'rx-ext' + (/\.css$/.test(r.n) ? ' is-css' : ' is-jsx')} />{r.n}</>;
        if (!r.dir && onOpen) return <button key={r.p} type="button" data-v={'f-' + r.p} className={k} style={{ '--d': r.d }} onClick={() => onOpen(r.p)}>{body}</button>;
        return <div key={r.p} className={k} style={{ '--d': r.d }}>{body}</div>;
      })}
    </div>
  );
}

// ── Язык сайта в уроке (19.12.2026, заказчик: «почему урок объясняется на одном языке, а интерфейс на другом?») ─────────
// Сайт Kodi Run и строки кода в исходниках уроков написаны по-узбекски; движок и проверки работают с ними как есть. В русском и
// английском уроке перевод делается только на показе: строки кода (литералы в кавычках и текст JSX) — в RxLine, страница,
// консоль, Elements, Components и плашка Vite — словарём поверх DOM (MutationObserver). Корень урока зовёт rxLang(R.lang).
// Ученик вводит что хочет — его текст не трогается. Сайт с файлом i18n.js (Урок 24, станция словарей Урока 30) не переводится:
// там языки сайта — сама тема. Курсор, который ищет кнопку по тексту или печатает в поле страницы, берёт rxTr(текст).
const RX_TR = { l: 'uz', mo: null };
const RX_TR_PH = [
  ["Sotib olish", "Купить", "Buy"], ["Sotib olindi!", "Куплено!", "Bought!"], ["sotib olindi", "куплен", "bought"], ["Sotildi!", "Продано!", "Sold!"],
  ["Sotib olsa bo'ladi", "Можно купить", "You can buy it"], ["Tanga yetmaydi", "Монет не хватает", "Not enough coins"],
  ["Yugur va tanga yig'", "Беги и собирай монеты", "Run and collect coins"], ["Yugur, sakra, tanga yig'!", "Беги, прыгай, собирай монеты!", "Run, jump, collect coins!"],
  ["Qalqon: bor", "Щит: есть", "Shield: yes"], ["Qalqon: yo'q", "Щит: нет", "Shield: no"], ["Sumkada narsa bor", "В сумке что-то есть", "There is something in the bag"],
  ["O'yin davom etyapti", "Игра продолжается", "The game goes on"], ["O'yin tugadi", "Игра окончена", "Game over"], ["Jon -1", "Жизнь -1", "Life -1"],
  ["Birinchisini o'chirish", "Удалить первый", "Remove the first one"], ["Mening ro'yxatim", "Мой список", "My list"], ["Qahramon yaratish", "Создать героя", "Create a hero"],
  ["Juda uzun", "Слишком длинно", "Too long"], ["Kamida 6 ta belgi", "Минимум 6 символов", "At least 6 characters"], ["Sevimli o'yin", "Любимая игра", "Favourite game"],
  ["Mening o'yinim", "Моя игра", "My game"], ["Biz zo'rmiz", "Мы лучшие", "We rock"], ["Hech narsa topilmadi", "Ничего не найдено", "Nothing found"],
  ["Bosh sahifaga", "На главную", "Back home"], ["Bosh sahifa", "Главная", "Home"], ["Men haqimda", "Обо мне", "About me"], ["Men React o'rganyapman!", "Я изучаю React!", "I'm learning React!"],
  ["Xush kelibsiz!", "Добро пожаловать!", "Welcome!"], ["bunday sahifa yo'q", "такой страницы нет", "no such page"], ["Narsa topilmadi", "Вещь не найдена", "Item not found"],
  ["Qahramon qo'shish", "Добавить героя", "Add a hero"], ["Qahramon topilmadi", "Герой не найден", "Hero not found"], ["Qahramonni tanlang", "Выбери героя", "Choose a hero"],
  ["Do'kon sahifasi", "Страница магазина", "Shop page"], ["Sahifa ochildi", "Страница открылась", "Page opened"], ["Profil ochildi", "Профиль открыт", "Profile opened"],
  ["Effekt ishladi", "Эффект сработал", "Effect ran"], ["Ism o'zgarsin", "Сменить имя", "Change name"], ["Keyingi mehmon", "Следующий гость", "Next guest"],
  ["Qayta urinish", "Попробовать снова", "Try again"], ["Server javob bermadi", "Сервер не ответил", "The server did not answer"], ["Yangiliklar kelmadi", "Новости не пришли", "The news did not arrive"],
  ["Yuklanmoqda", "Загрузка", "Loading"], ["Sahifa topilmadi", "Страница не найдена", "Page not found"], ["Kodi Run sayti", "Сайт Kodi Run", "Kodi Run site"],
  ["Yangi daraja", "Новый уровень", "New level"], ["Muz qal'asi", "Ледяная крепость", "Ice Castle"], ["Yangi sayt tayyor", "Новый сайт готов", "The new site is ready"],
  ["Bu saytni React'da o'zim yasadim.", "Этот сайт — моя работа на React.", "I built this site myself with React."], ["Kitob o'qish", "Читаю книгу", "Reading a book"],
  ["Tog'ga boramiz", "Идём в горы", "Going to the mountains"], ["Yangi post", "Новый пост", "New post"], ["Mening saytim", "Мой сайт", "My site"],
  ["Bugun turnir!", "Сегодня турнир!", "Tournament today!"], ["Bugun futbol!", "Сегодня футбол!", "Football today!"], ["Kodi yangi kartochka oldi", "Kodi получил новую карточку", "Kodi got a new card"],
  ["Sirli xabar", "Тайное сообщение", "Secret message"], ["Yangi qahramon", "Новый герой", "New hero"], ["Yangi qo'shiq chiqdi", "Вышла новая песня", "A new song is out"],
  ["Zap keldi!", "Zap пришёл!", "Zap is here!"], ["Eski etik", "Старые сапоги", "Old boots"], ["Sehrli tosh", "Волшебный камень", "Magic stone"], ["Tosh bolta", "Каменный топор", "Stone axe"],
  ["Robo bo'lish", "Стать Robo", "Become Robo"], ["Tanga yomg'iri", "Монетный дождь", "Coin rain"], ["Ismingiz", "Твоё имя", "Your name"],
  ["Qahramonlar", "Герои", "Heroes"], ["Qahramon", "Герой", "Hero"], ["Tangalar", "Монеты", "Coins"], ["Jonlar", "Жизни", "Lives"], ["Mehmonlar", "Гости", "Guests"],
  ["Yangiliklar", "Новости", "News"], ["Do'kon", "Магазин", "Shop"], ["Profil", "Профиль", "Profile"], ["Boshlash", "Начать", "Start"], ["Salom", "Привет", "Hello"],
  ["Tanga", "Монеты", "Coins"], ["tanga", "монет", "coins"], ["Kuch", "Сила", "Power"], ["Jon", "Жизни", "Lives"], ["Qalqon", "Щит", "Shield"], ["Qilich", "Меч", "Sword"], ["Kalit", "Ключ", "Key"],
  ["Tayoq", "Посох", "Staff"], ["Uzuk", "Кольцо", "Ring"], ["Olma", "Яблоко", "Apple"], ["Nok", "Груша", "Pear"], ["Kamon", "Лук", "Bow"], ["dubulg'a", "шлем", "helmet"],
  ["o'q", "стрела", "arrow"], ["Sumka", "Сумка", "Bag"], ["O'yin", "Игра", "Game"], ["Tamom", "Конец", "The end"], ["Quti", "Коробка", "Box"], ["Ism", "Имя", "Name"],
  ["Laqab", "Ник", "Nickname"], ["Oldinga!", "Вперёд!", "Forward!"], ["Qidiruv", "Поиск", "Search"], ["Qo'shish", "Добавить", "Add"], ["Narxi", "Цена", "Price"],
  ["Topildi", "Найдено", "Found"], ["Jami", "Всего", "Total"], ["Yangi", "Новое", "New"], ["tayyor", "готово", "ready"],
  ["Sayohat", "Поход", "Trip"], ["Sakra", "Прыжок", "Jump"], ["Mening blogim", "Мой блог", "My blog"], ["Birinchi post", "Первый пост", "First post"],
  ["Bugun sayt yasashni boshladim", "Сегодня начинаю делать сайт", "Today I started building a site"], ["React haqida", "О React", "About React"],
  ["Komponentlar juda qulay", "Компоненты очень удобные", "Components are very handy"], ["Yozgi sayohat", "Летнее путешествие", "Summer trip"],
  ["Robot klubi", "Робот-клуб", "Robot club"], ["Robototexnika", "Робототехника", "Robotics"], ["Shaxmat", "Шахматы", "Chess"], ["Futbol", "Футбол", "Football"],
  ["Kunlik vazifalar", "Задачи на день", "Daily tasks"], ["Uy vazifasi", "Домашнее задание", "Homework"], ["React darsi", "Урок React", "React lesson"],
  ["Bajarilmadi", "Не сделано", "Not done"], ["Bajarildi", "Сделано", "Done"], ["Ertaga", "Завтра", "Tomorrow"], ["Shanba", "Суббота", "Saturday"],
  ["Sport", "Спорт", "Sport"], ["Bugun", "Сегодня", "Today"], ["Nomi", "Название", "Title"],
  ["mening-saytim", "my-site", "my-site"], ["MENING-SAYTIM", "MY-SITE", "MY-SITE"], ["Effekt", "Эффект", "Effect"], ["Sakrash", "Прыжки", "Jumps"], ["Zarba", "Удар", "Hit"], ["Yomg'ir", "Дождь", "Rain"]
];
const rxTrLow = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const rxTrUp = (s) => s.charAt(0).toUpperCase() + s.slice(1);
let RX_TR_IX = null;
function rxTrIndex() {
  if (RX_TR_IX) return RX_TR_IX;
  const m = new Map();
  // Сначала слова как записаны, потом те же с маленькой и большой буквы (если такого слова нет в словаре отдельно:
  // «tanga» после числа — «монет», а подпись «Tanga» — «Монеты»).
  RX_TR_PH.forEach(([u, r, e]) => { if (!m.has(u)) m.set(u, { ru: r, en: e }); });
  RX_TR_PH.forEach(([u, r, e]) => { [[rxTrLow(u), rxTrLow(r), rxTrLow(e)], [rxTrUp(u), rxTrUp(r), rxTrUp(e)]].forEach(([a, b, c]) => { if (!m.has(a)) m.set(a, { ru: b, en: c }); }); });
  const keys = [...m.keys()].sort((a, b) => b.length - a.length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp("(^|[^A-Za-z0-9'ʻ’])(" + keys.map(esc).join('|') + ")(?![A-Za-z0-9'ʻ’])", 'g');
  RX_TR_IX = { m, re };
  return RX_TR_IX;
}
const rxRuCoins = (n) => { const a = Math.abs(n) % 100, b = a % 10; return a > 10 && a < 20 ? 'монет' : b === 1 ? 'монета' : b > 1 && b < 5 ? 'монеты' : 'монет'; };
const rxEnOrd = (n) => { const a = n % 100, b = n % 10; return n + (a > 10 && a < 14 ? 'th' : b === 1 ? 'st' : b === 2 ? 'nd' : b === 3 ? 'rd' : 'th'); };
// Текст страницы, консоли и панелей: сначала правила с числами, потом слова и фразы словаря (длинные первыми).
function rxTr(s, lang) {
  const l = lang || RX_TR.l;
  if (l === 'uz' || s == null) return s;
  let t = String(s);
  if (!/[A-Za-z]/.test(t)) return t;
  t = t.replace(/(\d+) tanga\b/g, (_, n) => n + ' ' + (l === 'ru' ? rxRuCoins(+n) : +n === 1 ? 'coin' : 'coins'));
  t = t.replace(/(\d+)-o'rin\b/g, (_, n) => (l === 'ru' ? n + '-е место' : rxEnOrd(+n) + ' place'));
  t = t.replace(/^-o'rin\b/, l === 'ru' ? '-е место' : 'th place');
  t = t.replace(/([A-Z][a-z]+) sahifasi\b/g, (z, w) => (w === "Do'kon" ? z : (l === 'ru' ? 'Страница ' + w : w + "'s page")));
  t = t.replace(/(\d+) ta\b/g, '$1');
  const ix = rxTrIndex();
  t = t.replace(ix.re, (z, pre, w) => { const v = ix.m.get(w); return v ? pre + v[l] : z; });
  return t;
}
// Строка кода: переводятся только литералы в кавычках и текст JSX между тегами; пути, импорты и шаблоны styled не трогаются.
function rxTrCode(line, lang) {
  const l = lang || RX_TR.l;
  if (l === 'uz' || !line || !/[A-Za-z]/.test(line) || /^\s*import\b|\bfrom\s*["']/.test(line)) return line;
  let out = line.replace(/(["'])((?:\\.|(?!\1).)*)\1/g, (z, q, v) => (/[/\\]|^[\w.-]+\.(jsx?|css|png|svg|json)$|^#|^https?:/.test(v) ? z : q + rxTr(v, l) + q));
  out = out.replace(/`([^`]*)`/g, (z, v) => '`' + v.split(/(\$\{[^}]*\})/).map((p) => (/^\$\{/.test(p) ? p : rxTr(p, l))).join('') + '`');
  out = out.replace(/([>}])([^<>{}"`]+)(?=[<{]|$)/g, (z, a, v, at, str) => (a === '>' && str.charAt(at - 1) === '=' ? z : a + rxTr(v, l)));
  // Строка, где только текст JSX (длинный текст на своей строке), — тоже словарём.
  // Строка без знаков кода — целиком текст (апостроф внутри слова — не кавычка: «Do'kon»).
  if (!/[<>{}()=;"'`[\]]/.test(line.replace(/([A-Za-z])['ʻ’]([A-Za-z])/g, '$1$2'))) out = rxTr(out, l);
  return out;
}
// Весь лист урока (r3-sheet): страница, консоль, панели, подписи вариантов, таблицы, терминал, строка задания. Код в редакторе
// (rx-vs) и образец (r5-sample) переводит RxLine по строкам кода — словом поверх них нельзя: заденет имена коробок.
const RX_TR_SEL = '.r3-sheet, .rx-pg, .rx-con, .rx-els, .rx-cmp, .rx-ov, .rx-trx, .pk-con';
function rxTrText(t) {
  const p = t.parentElement;
  if (!p || RX_TR.l === 'uz') return;
  const box = p.closest(RX_TR_SEL);
  // Значение атрибута в Elements не переводится (class, href, src…), кроме текста для человека: placeholder, alt, title —
  // он должен совпадать со страницей.
  const av = p.closest('.rx-el-av');
  if (av) { const an = av.previousElementSibling; if (!an || !/^(placeholder|alt|title|aria-label)$/.test(an.textContent)) return; }
  if (!box || p.closest('.rx-vs, .r5-sample, .rx-cmp-k, .rx-cmp-node, .rx-cmp-name, .rx-cmp-by, .rx-notr, style, script, textarea')) return;
  const v = t.nodeValue;
  const n = p.closest('.rx-ov') ? v.split('\n').map((x) => rxTrCode(x)).join('\n') : rxTr(v);
  if (n !== v) t.nodeValue = n;
}
function rxTrTree(el) {
  if (!el) return;
  if (el.nodeType === 3) { rxTrText(el); return; }
  if (el.nodeType !== 1) return;
  const w = document.createTreeWalker(el, 4);
  let n;
  while ((n = w.nextNode())) rxTrText(n);
  const ph = el.matches && el.matches('[placeholder]') ? [el] : [];
  (el.querySelectorAll ? el.querySelectorAll('[placeholder]') : []).forEach((x) => ph.push(x));
  ph.forEach((x) => { if (!x.closest(RX_TR_SEL) || x.closest('.rx-notr')) return; const v = x.getAttribute('placeholder'); const n2 = rxTr(v); if (n2 !== v) x.setAttribute('placeholder', n2); });
}
function rxLang(l) {
  const v = l === 'ru' || l === 'en' ? l : 'uz';
  if (RX_TR.l === v) return;
  RX_TR.l = v;
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  if (v === 'uz') { if (RX_TR.mo) { RX_TR.mo.disconnect(); RX_TR.mo = null; } return; }
  if (!RX_TR.mo) {
    RX_TR.mo = new MutationObserver((ms) => ms.forEach((m) => {
      if (m.type === 'characterData') rxTrText(m.target);
      else if (m.type === 'attributes') rxTrTree(m.target);
      else m.addedNodes.forEach(rxTrTree);
    }));
    RX_TR.mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder'] });
  }
  rxTrTree(document.body);
}
// Поле ученика в русском и английском уроке: русские буквы в строке «…» и в тексте между тегами — текст сайта, а не код
// (в узбекском уроке — как раньше: русская буква в поле кода — своя причина «раскладка»).
function rxCyr(t) {
  const s = String(t == null ? '' : t);
  const cyr = /[А-Яа-яЁёЎўҚқҒғҲҳ]/;
  if (RX_TR.l === 'uz') return cyr.test(s);
  const code = s.replace(/"[^"]*"|'[^']*'|`[^`]*`/g, '""').replace(/(^|[^=])>[^<>{}]*(?=<|\{|$)/g, '$1>').replace(/\}[^<>{}]*(?=<|$)/g, '}');
  return cyr.test(code);
}
// Обратный перевод строк в поле ученика (ru/en → узбекский, как в исходнике урока): там, где проверка ждёт слово сайта.
let RX_TR_BK = null;
function rxTrBack(v) {
  const l = RX_TR.l;
  if (l === 'uz' || v == null) return v;
  if (!RX_TR_BK) {
    RX_TR_BK = {};
    const ix = rxTrIndex();
    ['ru', 'en'].forEach((k) => { const m = new Map(); ix.m.forEach((x, u) => { if (!m.has(x[k])) m.set(x[k], u); }); RX_TR_BK[k] = m; });
  }
  const m = RX_TR_BK[l];
  return String(v).replace(/(["'`])([^"'`]*)\1/g, (z, q, w) => (m.has(w) ? q + m.get(w) + q : z));
}
