// =============================================================================
// ЛОГИКА УРОКА 13 «useState — часть 1» (без JSX и хуков React — проверяется скриптом в node). Файлы проекта, разбор страницы,
// нажатия без экрана и причины полей. Движок — tools/rxengine (с Урока 13 — useState, перерисовка, панель Components).
// =============================================================================

// Строки кода со словами импорта и экспорта пишутся склейкой — иначе сборщик принимает их за импорт урока.
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const IMP = 'import { useState }' + FROM + '"react";';
const SB = 'components/ShopButton.jsx';
const LB = 'components/LikeButton.jsx';
const R13_CSS = '.shop, .likes { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-family: Arial, sans-serif; } .shop p, .likes p { flex: 1 0 100%; margin: 0 0 2px; font: 700 18px Arial, sans-serif; color: #B45309; } .likes p { order: 2; font-size: 26px; color: #E11D48; } button { padding: 9px 16px; border: none; border-radius: 10px; background: gold; color: #1F2433; font: 700 15px Arial, sans-serif; cursor: pointer; transition: transform .12s; } button:active { transform: scale(.94); }';
const hasCyr = (t) => rxCyr(t);

// ── Файлы проекта ─────────────────────────────────────────────────────────────
const appOf = (name) => ["import './App.css'", 'import ' + name + FROM + "'./components/" + name + "'", '', 'function App() {', '  return <' + name + ' />', '}', '', EXD + 'App'];
const PJC = {};
const pj = (path, lines) => {
  const name = path.replace(/^components\//, '').replace(/\.jsx$/, '');
  const k = path + '\n' + lines.join('\n');
  if (!PJC[k]) PJC[k] = rxProject({ 'App.jsx': appOf(name), [path]: lines }, 'App.jsx');
  return PJC[k];
};
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;
// ShopButton.jsx лавки: imp — строка import, box — коробка, body — строки buy, btn — надпись кнопки.
const ST_LINE = (init) => '  const [coins, setCoins] = useState(' + init + ');';
function shopOf(o) {
  const q = Object.assign({ imp: true, box: ST_LINE(100), body: ['    setCoins(coins - 50);'], btn: 'Qilich — 50' }, o || {});
  return (q.imp ? [IMP, ''] : []).concat(['function ShopButton() {', q.box, '', '  function buy() {'], q.body,
    ['  }', '', '  return (', '    <div className="shop">', '      <p>Tanga: {coins}</p>', '      <button onClick={buy}>' + q.btn + '</button>', '    </div>', '  )', '}', '', EXD + 'ShopButton']);
}
const S1_CODE = shopOf({ imp: false, box: '  let coins = 100;', body: ['    coins = coins - 50;', '    console.log(coins);'] });
const S2_CODE = shopOf({});
const goldOf = (lines) => lines.map((x) => x.replace(/setCoins/g, 'setGold').replace(/\bcoins\b/g, 'gold'));
// LikeButton.jsx: f — строки по местам (пустое место — пустая строка); fn — функция одной строкой.
const LIKE = {
  imp: IMP,
  state: '  const [likes, setLikes] = useState(0);',
  fn: '  function addLike() { setLikes(likes + 1); }',
  btn: '      <button onClick={addLike}>Layk</button>',
  out: '      <p>{likes}</p>'
};
const LIKE_SLOTS = { imp: 1, state: 4, fn: 5, btn: 9, out: 10 };
const likeOf = (f) => [f.imp || '', '', 'function LikeButton() {', f.state || '', f.fn || '', '', '  return (', '    <div className="likes">', f.btn || '', f.out || '', '    </div>', '  )', '}', '', EXD + 'LikeButton'];
// LikeButton.jsx для «найди и почини»: функция в три строки.
const LIKE_FULL = [IMP, '', 'function LikeButton() {', '  const [likes, setLikes] = useState(0);', '', '  function addLike() {', '    setLikes(likes + 1);', '  }', '', '  return (', '    <div className="likes">', '      <button onClick={addLike}>Layk</button>', '      <p>{likes}</p>', '    </div>', '  )', '}', '', EXD + 'LikeButton'];

// ── Разбор страницы и нажатия без экрана ─────────────────────────────────────
function btnsOf(b) {
  const out = [];
  const walk = (nd) => {
    if (!nd) return;
    if (nd.t === 'el' && nd.tag === 'button') {
      const a = nd.attrs.find((x) => x.name === 'onClick');
      const v = a && a.value;
      out.push({ hix: v && typeof v === 'object' && v.hix != null ? v.hix : null });
    }
    (nd.kids || []).forEach(walk);
  };
  if (b && b.ok && !b.rt && b.tree) walk(b.tree);
  return out;
}
const isLive = (b) => !!(b && b.ok && !b.rt && !b.overlay);
// Текст первого <p> страницы (null — белая страница или нет абзаца).
const pOf = (b) => { if (!isLive(b)) return null; const p = rxFind(b.tree, 'p', 0); return p ? rxTextOf(p) : null; };
const stOf = (b) => { const s = b && b.state ? b.state : {}; const k = Object.keys(s)[0]; return k == null ? undefined : s[k]; };
// n нажатий кнопки idx подряд, как на одной открытой странице: [{ rows, b, p, st, err, next }].
function clicksOf(b, idx, n) {
  let cur = b;
  let ss = cur && cur.session ? cur.session() : null;
  const out = [];
  for (let i = 0; i < n; i++) {
    const h = isLive(cur) ? btnsOf(cur)[idx || 0] : null;
    if (!h || h.hix == null || !cur.click) { out.push({ rows: [], b: cur, p: pOf(cur), st: stOf(cur), err: false, next: false }); continue; }
    const rows = cur.click(h.hix, 'click', ss);
    const next = !!rows.next;
    if (rows.next) { cur = rows.next; ss = cur.session ? cur.session() : null; }
    out.push({ rows, b: cur, p: pOf(cur), st: stOf(cur), err: rows.some((r) => r.lvl === 'error') || !isLive(cur), next });
  }
  return out;
}
const errText = (rows) => { const e = (rows || []).find((r) => r.lvl === 'error'); return e ? e.text : ''; };
const loadErr = (b) => (b && b.rt ? b.rt.text || '' : '');

// ── S3: поле ───────────────────────────────────────────────────────────────────
// R1 — const [coins, setCoins] = ¤(100); R2 — строка в buy целиком. Успех — по двум нажатиям: Tanga 50, потом 0.
const S3_R = [
  { line: 4, slot: '  const [coins, setCoins] = ¤(100);', file: (v) => shopOf({ box: '  const [coins, setCoins] = ' + v + '(100);' }), ans: 'useState', w: 9, sample: 'const [coins, setCoins] = useState(100);' },
  { line: 7, slot: '    ¤', file: (v) => shopOf({ body: ['    ' + v] }), ans: 'setCoins(coins - 50);', w: 22, sample: 'setCoins(coins - 50);' }
];
function s3Check(v0, r) {
  const v = String(v0 || '').trim();
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const R = S3_R[r];
  const lines = R.file(v);
  const b = pj(SB, lines);
  const out = (why) => ({ why, b, lines });
  if (r === 0) {
    if (/[()=\[\];]/.test(v)) return out('whole');
    if (b.overlay) return out('syntax');
    if (v !== 'useState' && v.toLowerCase() === 'usestate') return out('case');
    if (!isLive(b)) return out('other');
    const cl = clicksOf(b, 0, 2);
    return out(pOf(b) === 'Tanga: 100' && cl[1].p === 'Tanga: 0' ? 'ok' : 'other');
  }
  if (b.overlay) return out('syntax');
  if (!isLive(b)) return out('other');
  const cl = clicksOf(b, 0, 2);
  const e = errText(cl[0].rows);
  if (/Assignment to constant variable/.test(e) || /^coins\s*(=|-=|--)/.test(v)) return out('assign');
  if (/coins is not a function/.test(e)) return out('coinsCall');
  const rn = e.match(/ReferenceError: (\S+) is not defined/);
  if (rn && rn[1].toLowerCase() === 'setcoins') return out('case');
  if (e) return out('other');
  if (cl[0].p === 'Tanga: 50' && cl[1].p === 'Tanga: 0') return out('ok');
  if (cl[0].p === 'Tanga: 50') return out('minus');
  if (!cl[0].next) return out('noCall');
  if (/^Tanga: -?\d+$/.test(cl[0].p || '')) return out('amount');
  return out('other');
}

// ── S5: предсказание ───────────────────────────────────────────────────────────
// Ключ результата: число на странице после n нажатий, «!» — в консоли ошибка, «w» — белая страница.
const S5_R = [
  { n: 2, a: shopOf({ body: ['    setCoins(coins - 10);'], btn: 'Olma — 10' }), t: shopOf({ body: ['    setCoins(coins - 20);'], btn: 'Nok — 20' }),
    oa: ['90', '80', '100', '60'], ot: ['80', '100', '60', '40'] },
  { n: 0, a: shopOf({ box: ST_LINE(5) }), t: shopOf({ box: ST_LINE(20) }), oa: ['100', '0', '5', '50'], ot: ['20', '100', '0', '50'] },
  { n: 1, a: shopOf({ body: ['    coins = 0;'] }), t: shopOf({ body: ['    coins = coins + 10;'] }), oa: ['0', '100!', '50', 'w'], ot: ['110', '100', 'w', '100!'] }
];
function keyOf5(b, n) {
  if (!isLive(b)) return 'w';
  const cl = clicksOf(b, 0, n);
  const last = cl.length ? cl[cl.length - 1] : null;
  if (last && !isLive(last.b)) return 'w';
  const p = last ? last.p : pOf(b);
  const num = String(p || '').replace(/^Tanga:\s*/, '');
  return num + (cl.some((x) => x.err) ? '!' : '');
}

// ── S7: сборка ────────────────────────────────────────────────────────────────
const S7_ORDER = ['imp', 'state', 'fn', 'btn', 'out'];
const S7_P = [
  { id: 'fn', t: 'function addLike() { setLikes(likes + 1); }' },
  { id: 'badStart', t: 'const [likes, setLikes] = useState(likes);', bad: 'badStart', at: 'state' },
  { id: 'out', t: '<p>{likes}</p>' },
  { id: 'imp', t: IMP },
  { id: 'called', t: '<button onClick={addLike()}>Layk</button>', bad: 'called', at: 'btn' },
  { id: 'state', t: 'const [likes, setLikes] = useState(0);' },
  { id: 'assign', t: 'function addLike() { likes = likes + 1; }', bad: 'assign', at: 'fn' },
  { id: 'btn', t: '<button onClick={addLike}>Layk</button>' }
];
const s7Lines = (k) => { const f = {}; S7_ORDER.slice(0, k).forEach((id) => { f[id] = LIKE[id]; }); return likeOf(f); };
const S7_FULL = likeOf(LIKE);

// ── S8: найди и почини ─────────────────────────────────────────────────────────
const LF = LIKE_FULL;
const S8_R3 = [IMP, '', 'function LikeButton() {', '  function addLike() {', '    const [likes, setLikes] = useState(0);', '    setLikes(likes + 1);', '  }', '', '  return (', '    <div className="likes">', '      <button onClick={addLike}>Layk</button>', '      <p>{likes}</p>', '    </div>', '  )', '}', '', EXD + 'LikeButton'];
const S8_R = [
  { line: 1, ghost: true, clicks: 0, elsewhere: 4, why: 'elsewhere1', broken: [''].concat(LF.slice(1)),
    fixes: [
      { t: ['import { useState }' + FROM + '"useState";'], file: ['import { useState }' + FROM + '"useState";'].concat(LF.slice(1)) },
      { t: [IMP], file: LF, ok: true },
      { t: ['import { UseState }' + FROM + '"react";'], file: ['import { UseState }' + FROM + '"react";'].concat(LF.slice(1)) }
    ] },
  { line: 7, clicks: 1, broken: LF.slice(0, 6).concat(['    likes++;'], LF.slice(7)),
    fixes: [
      { t: ['    likes = likes + 1;'], file: LF.slice(0, 6).concat(['    likes = likes + 1;'], LF.slice(7)), clicks: 1 },
      { t: ['    setLikes = likes + 1;'], file: LF.slice(0, 6).concat(['    setLikes = likes + 1;'], LF.slice(7)), clicks: 1 },
      { t: ['    setLikes(likes + 1);'], file: LF, ok: true }
    ] },
  { line: 5, elsewhere: 12, clicks: 0, broken: S8_R3,
    fixes: [
      { t: ['function LikeButton() {', '  const [likes, setLikes] = useState(0);'], file: LF, ok: true },
      { t: ['function LikeButton() {', '  const [likes, setLikes] = useState(likes);'], file: LF.slice(0, 3).concat(['  const [likes, setLikes] = useState(likes);'], LF.slice(4)) },
      { t: ['      <p>0</p>'], file: S8_R3.slice(0, 11).concat(['      <p>0</p>'], S8_R3.slice(12)), clicks: 1 }
    ] }
];

// ── S9: свой счётчик ───────────────────────────────────────────────────────────
const S9_CARDS = [
  { k: 'jump', comp: 'Sakrash', v: 'jumps', set: 'setJumps', fn: 'jump', btn: 'Sakra', lab: 'Sakrash', start: 0, step: 1 },
  { k: 'life', comp: 'Jon', v: 'lives', set: 'setLives', fn: 'hit', btn: 'Zarba', lab: 'Jon', start: 3, step: -1 },
  { k: 'rain', comp: 'TangaYomgiri', v: 'coins', set: 'setCoins', fn: 'rain', btn: "Yomg'ir", lab: 'Tanga', start: 0, step: 10 }
];
const s9Path = (cd) => 'components/' + cd.comp + '.jsx';
const s9Of = (cd, a, bd, out) => [IMP, '', 'function ' + cd.comp + '() {', '  const [' + cd.v + ', ' + cd.set + '] = useState(' + a + ');', '  function ' + cd.fn + '() { ' + bd + ' }', '', '  return (',
  '    <div className="shop">', '      <p>' + cd.lab + ': ' + out + '</p>', '      <button onClick={' + cd.fn + '}>' + cd.btn + '</button>', '    </div>', '  )', '}', '', EXD + cd.comp];
const S9_LN = { a: 4, b: 5, c: 9 };
const s9Want = (cd) => cd.set + '(' + cd.v + (cd.step < 0 ? ' - ' + -cd.step : ' + ' + cd.step) + ');';
function s9Check(cd, a0, b0, c0) {
  const a = String(a0 || '').trim(), bd = String(b0 || '').trim(), c = String(c0 || '').trim();
  if (!a || !bd || !c) return { why: 'empty' };
  if (hasCyr(a + bd + c)) return { why: 'cyr' };
  const lines = s9Of(cd, a, bd, c);
  const b = pj(s9Path(cd), lines);
  const out = (why, x) => Object.assign({ why, b, lines }, x || {});
  if (b.overlay) return out('syntax');
  if (!isLive(b)) return out('crash');
  const cl = clicksOf(b, 0, 3);
  const sv = [stOf(b)].concat(cl.map((x) => x.st));
  const ps = [pOf(b)].concat(cl.map((x) => x.p));
  const exp = [0, 1, 2, 3].map((i) => cd.start + i * cd.step);
  const chk = { start: sv[0] === cd.start, set: cl.every((x) => x.next && !x.err) && sv.every((x, i) => x === exp[i]), shown: ps.every((x, i) => x === cd.lab + ': ' + sv[i]) };
  if (cl.some((x) => x.err)) return out(/Assignment to constant variable/.test(cl.map((x) => errText(x.rows)).join(' ')) ? 'noSet' : 'crash', { chk });
  if (!cl.some((x) => x.next)) return out('noSet', { chk });
  if (sv[0] !== cd.start) return out('start', { chk });
  if (!chk.set) return out('step', { chk });
  if (!chk.shown) return out('notShown', { chk });
  return out('ok', { chk });
}
