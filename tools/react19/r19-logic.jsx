// =============================================================================
// ЛОГИКА УРОКА 19 «Данные от ребёнка к родителю» (без JSX и хуков React — проверяется скриптом в node). Файл App.jsx
// с двумя компонентами (BuyButton и App; SearchBox, HeroList и App), нажатия и печать без экрана, причины полей.
// Движок — tools/rxengine (с Урока 19: имена тела App в другом компоненте не видны — «buy is not defined»; ребёнок,
// меняющий состояние родителя при отрисовке, — «Cannot update a component…» и зависшая вкладка, b.hang).
// =============================================================================

// Строки кода со словами импорта и экспорта пишутся склейкой — иначе сборщик принимает их за импорт урока.
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const IMP = 'import { useState }' + FROM + '"react";';
const AF = 'App.jsx';
const R19_CSS = '.shop { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; max-width: 330px; padding: 12px 14px; border: 2px solid #E5E7EB; border-radius: 14px; font-family: Arial, sans-serif; } .shop p { flex-basis: 100%; margin: 0 0 2px; font: 800 20px Arial, sans-serif; color: #B45309; } .shop button { font: 700 15px Arial, sans-serif; padding: 7px 12px; border: 0; border-radius: 10px; background: #FA4F28; color: #fff; cursor: pointer; } .search { display: flex; flex-direction: column; gap: 8px; max-width: 300px; padding: 12px 14px; border: 2px solid #E5E7EB; border-radius: 14px; font-family: Arial, sans-serif; } .search input { font: 15px Arial, sans-serif; padding: 6px 9px; border: 2px solid #CBD5E1; border-radius: 8px; outline: none; } .search input:focus { border-color: #FA4F28; } .search p { margin: 0; font: 700 16px Arial, sans-serif; color: #0F766E; }';
const hasCyr = (t) => rxCyr(t);
const clean = (v) => String(v || '').replace(/[‘’ʻʼ]/g, "'").replace(/[“”«»]/g, '"').trim();
const cyrOut = (v) => hasCyr(String(v).replace(/"[^"]*"|'[^']*'/g, ''));
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;

// ── Лавка: BuyButton и App ────────────────────────────────────────────────────
// sig — параметр BuyButton, kid — строки тела BuyButton (без отступа), fn — строки App после useState, attr — атрибуты тегов
// BuyButton (строка или функция номера), items — названия кнопок.
const ITEMS = ['Qilich', 'Qalqon', 'Kalit'];
const KID = 'return <button onClick={onBuy}>{name}</button>;';
const BUY = 'function buy() { setCoins((c) => c - 50); }';
const BUYP = 'function buy(price) { setCoins((c) => c - price); }';
function shopOf(o) {
  const q = Object.assign({ sig: '{ name, onBuy }', kid: [KID], fn: [BUY], attr: 'onBuy={buy}', items: ITEMS }, o || {});
  const at = (i) => (typeof q.attr === 'function' ? q.attr(i) : q.attr);
  return [IMP, '', 'function BuyButton(' + q.sig + ') {'].concat(q.kid.map((x) => '  ' + x), ['}', '', 'function App() {', '  const [coins, setCoins] = useState(100);'],
    q.fn.map((x) => '  ' + x), ['  return (', '    <div className="shop">', '      <p>Tanga: {coins}</p>'],
    q.items.map((n, i) => '      <BuyButton name="' + n + '"' + (at(i) ? ' ' + at(i) : '') + ' />'), ['    </div>', '  );', '}', '', EXD + 'App;']);
}
const KID_OWN = ['const [coins, setCoins] = useState(100);', 'return (', '  <button onClick={() => setCoins(coins - 50)}>', '    {name}: {coins}', '  </button>', ');'];
const S1_APP = shopOf({ sig: '{ name }', kid: KID_OWN, fn: [], attr: '' });
const S2_APP = shopOf({});
const PRICES = [50, 30, 20];
const S5_APP = shopOf({ sig: '{ name, price, onBuy }', kid: ['return <button onClick={() => onBuy(price)}>{name}</button>;'], fn: [BUYP], attr: (i) => 'price={' + PRICES[i] + '} onBuy={buy}' });
const kidOf = (on) => shopOf({ kid: ['return <button onClick={' + on + '}>{name}</button>;'] });

// ── Поиск: SearchBox, HeroList и App ──────────────────────────────────────────
// box — что вызывает onChange поля в SearchBox, own — поле хранит своё состояние, hl — атрибут HeroList.
function searchOf(o) {
  const q = Object.assign({ box: 'onChange(e.target.value)', own: false, hl: 'query={query}' }, o || {});
  const box = q.own
    ? ['function SearchBox() {', '  const [query, setQuery] = useState("");', '  return (', '    <input', '      value={query}', '      onChange={(e) => setQuery(e.target.value)}', '    />', '  );', '}']
    : ['function SearchBox({ value, onChange }) {', '  return (', '    <input', '      value={value}', '      onChange={(e) => ' + q.box + '}', '    />', '  );', '}'];
  const list = ['function HeroList({ query }) {', '  return <p>Qidiruv: {query}</p>;', '}'];
  const app = q.own
    ? ['function App() {', '  return (', '    <div className="search">', '      <SearchBox />', '      <HeroList />', '    </div>', '  );', '}']
    : ['function App() {', '  const [query, setQuery] = useState("");', '  return (', '    <div className="search">', '      <SearchBox value={query} onChange={setQuery} />', '      <HeroList ' + q.hl + ' />', '    </div>', '  );', '}'];
  return [IMP, ''].concat(box, [''], list, [''], app, ['', EXD + 'App;']);
}
const S6_OWN = searchOf({ own: true });
const S6_APP = searchOf({});

// ── Проект, нажатия и печать без экрана ───────────────────────────────────────
const PJC = {};
const pj = (lines) => { const k = lines.join('\n'); if (!PJC[k]) PJC[k] = rxProject({ [AF]: lines }, AF); return PJC[k]; };
const isLive = (b) => !!(b && b.ok && !b.rt && !b.overlay);
const errRows = (rows) => (rows || []).filter((w) => w.lvl === 'error');
// Обработчики дерева по порядку: { tag, h: { hix, type } | null, comp }.
function hsOf(b) {
  const out = [];
  const walk = (nd) => {
    if (!nd) return;
    if (nd.t === 'el' && (nd.tag === 'button' || nd.tag === 'input')) {
      const a = (nd.attrs || []).find((x) => /^on(Click|Change|Input)$/.test(x.name) && x.value && typeof x.value === 'object' && x.value.hix != null);
      // Текст вместо функции (onClick={"onBuy"} или onBuy="buy" дошёл до кнопки): нажатие — ошибка React.
      const s = (nd.attrs || []).find((x) => /^on(Click|Change|Input)$/.test(x.name) && (typeof x.value === 'string' || (x.value && typeof x.value === 'object' && typeof x.value.val === 'string')));
      out.push({ tag: nd.tag, h: a ? { hix: a.value.hix, type: a.name } : null, str: !a && s ? s.name : null });
    }
    (nd.kids || []).forEach(walk);
  };
  if (isLive(b)) walk(b.tree);
  return out;
}
// Кто рисует обработчик hix: имя компонента (App — без области).
function hixComp(b, hix) {
  let r = 'App';
  const walk = (nd) => {
    if (!nd) return;
    if (nd.t === 'el') (nd.attrs || []).forEach((a) => { if (a.value && typeof a.value === 'object' && a.value.hix === hix && a.value.scope) r = a.value.scope.comp; });
    (nd.kids || []).forEach(walk);
  };
  if (b && b.tree) walk(b.tree);
  return r;
}
// Число «Tanga: N» (строкой) и «Qidiruv: …» из строк Elements.
const pTexts = (b) => (isLive(b) ? (b.dom || []).filter((r) => r.open === 'p' && r.text != null).map((r) => String(r.text)) : []);
const tangaOf = (b) => { const t = pTexts(b).find((x) => /^Tanga: /.test(x)); return t == null ? null : t.slice(7); };
const qOf = (b) => { const t = pTexts(b).find((x) => /^Qidiruv:/.test(x)); return t == null ? null : t.slice(8).trim(); };
// Нажатия кнопок idxs по очереди: последняя сборка, «Tanga» после каждого нажатия, строки консоли нажатий.
function pressSim(lines, idxs) {
  const b0 = pj(lines);
  if (!isLive(b0)) return { b0, b: b0, white: true, hang: !!b0.hang, seq: [], rows: [] };
  let cur = b0, sess = cur.session ? cur.session() : null;
  const seq = [], rows = [];
  for (const i of idxs) {
    const bt = hsOf(cur).filter((x) => x.tag === 'button')[i];
    if (bt && bt.str) rows.push({ lvl: 'error', text: 'Uncaught Error: Expected `' + bt.str + '` listener to be a function, instead got a value of `string` type.' });
    if (bt && bt.h) {
      const rs = cur.click(bt.h.hix, bt.h.type, sess);
      rs.forEach((w) => rows.push(w));
      if (rs.next) { cur = rs.next; sess = cur.session ? cur.session() : null; }
      if (!isLive(cur)) return { b0, b: cur, white: true, hang: !!cur.hang, seq, rows };
    }
    seq.push(tangaOf(cur));
  }
  return { b0, b: cur, white: false, hang: false, seq, rows };
}
// Печать text по букве в первое поле: что в поле, последняя сборка, строки консоли.
function inOf(b) {
  const x = hsOf(b).find((y) => y.tag === 'input');
  if (!x) return null;
  let v = null;
  const walk = (nd) => { if (!nd || v !== null) return; if (nd.t === 'el' && nd.tag === 'input') { const va = (nd.attrs || []).find((a) => a.name === 'value'); const r = va ? rxAttrRaw(va) : undefined; v = r === undefined || r === null ? '' : String(r); return; } (nd.kids || []).forEach(walk); };
  walk(b.tree);
  return { val: v, h: x.h };
}
function typeSim(lines, text) {
  const b0 = pj(lines);
  if (!isLive(b0)) return { b0, b: b0, white: true, field: '', rows: [] };
  let cur = b0, sess = cur.session ? cur.session() : null;
  const rows = [];
  const i0 = inOf(cur);
  let dom = i0 ? i0.val : '';
  for (const ch of String(text)) {
    dom += ch;
    const io = inOf(cur);
    if (!io) break;
    if (!io.h) { dom = io.val; continue; }
    const rs = cur.click(io.h.hix, io.h.type, sess, dom);
    rs.forEach((w) => rows.push(w));
    if (rs.next) { cur = rs.next; sess = cur.session ? cur.session() : null; if (!isLive(cur)) return { b0, b: cur, white: true, field: dom, rows }; }
    const io2 = inOf(cur);
    if (io2) dom = io2.val;
  }
  return { b0, b: cur, white: false, field: dom, rows, q: qOf(cur) };
}

// ── S3: поле ───────────────────────────────────────────────────────────────────
// R1 — атрибут первого тега BuyButton целиком (два других повторяют его), R2 — что вызывает кнопка в BuyButton.
// Проверка — нажать «Qilich» и «Qalqon» (50, 0), скрыто — «Kalit» (50).
const S3_R = [
  { file: (v) => shopOf({ attr: v }), base: shopOf({ attr: '' }), slot: '      <BuyButton name="Qilich" ¤ />', sample: 'onBuy={buy}', w: 14, line: 13 },
  { file: (v) => kidOf(v), base: kidOf('undefined'), slot: '  return <button onClick={¤}>{name}</button>;', sample: 'onBuy', w: 10, line: 4 }
];
const okPress = (lines) => { const r = pressSim(lines, [0, 1]); const h = pressSim(lines, [2]); return { r, ok: !r.white && r.seq.join(',') === '50,0' && !errRows(r.rows).length && !h.white && h.seq.join(',') === '50' }; };
const clickErr = (r, re) => errRows(r.rows).some((w) => re.test(w.text));
function s3Check(v0, k) {
  const v = clean(v0);
  if (!v) return { why: 'empty' };
  if (cyrOut(v)) return { why: 'cyr' };
  const lines = S3_R[k].file(v);
  const { r, ok } = okPress(lines);
  const out = (why) => ({ why, b: r.b0, v });
  if (r.b0.overlay || r.b0.ok === false) return out('syntax');
  if (ok) return out('ok');
  if (r.hang || (r.white && /Too many re-renders/.test(r.b.rt ? r.b.rt.text : ''))) return out('called');
  const rt = r.white && r.b.rt ? r.b.rt.text : '';
  if (k === 0) {
    if (/^[A-Za-z_$]+\s*=\s*\{\s*buy\s*\}$/.test(v) && !/^onBuy\s*=/.test(v)) return out('nameMismatch');
    if (/^onBuy\s*=\s*["']/.test(v) || clickErr(r, /type\.$/)) return out('quoted');
    return out('other');
  }
  if (/buy is not defined|setCoins is not defined|coins is not defined/.test(rt) || clickErr(r, /(buy|setCoins|coins) is not defined/)) return out('parentName');
  if (/props is not defined/.test(rt)) return out('propsDot');
  if (clickErr(r, /type\.$/)) return out('quoted');
  if (!r.white && /onBuy/.test(v) && r.seq.every((x) => x === '100')) return out('noCall');
  return out('other');
}

// ── S4: предсказание (3 раунда с близнецами) ───────────────────────────────────
// a / t — код раунда и близнеца, pa / pt — какие кнопки нажать, oa / ot — варианты (ключи C.s4.opts). Верный — kind4.
const S4_R = [
  { a: S1_APP, pa: [0], t: S2_APP, pt: [0], oa: ['t100', 't50', 't0', 'hang'], ot: ['t50', 't0', 'hang', 't100'], line: lnOf(S1_APP, 'setCoins(coins - 50)'), lineT: lnOf(S2_APP, 'onClick={onBuy}') },
  { a: S2_APP, pa: [0], t: kidOf('() => onBuy'), pt: [0], oa: ['t0', 't100', 't50', 'hang'], ot: ['t50', 'hang', 't100', 't0'], line: lnOf(S2_APP, 'onClick={onBuy}'), lineT: 4 },
  { a: kidOf('onBuy()'), pa: [], t: kidOf('() => onBuy()'), pt: [0], oa: ['t100', 'hang', 't50', 't0'], ot: ['hang', 't0', 't50', 't100'], line: 4, lineT: 4 }
];
function kind4(lines, idxs) {
  const r = pressSim(lines, idxs);
  if (r.hang) return 'hang';
  if (r.white) return 'white';
  const t = idxs.length ? r.seq[r.seq.length - 1] : tangaOf(r.b0);
  return 't' + t;
}

// ── S7: поле ───────────────────────────────────────────────────────────────────
// R1 — что вызывает поле в SearchBox (строка 7), R2 — имя props у HeroList (строка 21). Проверка — печать «Ro», скрыто «Zap».
const S7_R = [
  { file: (v) => searchOf({ box: v }), base: searchOf({ box: 'undefined' }), slot: '      onChange={(e) => ¤}', sample: 'onChange(e.target.value)', w: 24, line: 7 },
  { file: (v) => searchOf({ hl: v + '={query}' }), base: searchOf({ hl: '' }), slot: '      <HeroList ¤={query} />', sample: 'query', w: 8, line: 21 }
];
function s7Check(v0, k) {
  const v = clean(v0);
  if (!v) return { why: 'empty' };
  if (cyrOut(v)) return { why: 'cyr' };
  if (k === 1 && /[={}]/.test(v)) return { why: 'whole' };
  const lines = S7_R[k].file(v);
  const r = typeSim(lines, 'Ro');
  const out = (why) => ({ why, b: r.b0, v });
  if (r.b0.overlay || r.b0.ok === false) return out('syntax');
  const ok1 = !r.white && r.field === 'Ro' && r.q === 'Ro' && !errRows(r.rows).length && !errRows(r.b0.warns).length;
  if (ok1) { const h = typeSim(lines, 'Zap'); if (!h.white && h.q === 'Zap') return out('ok'); return out('other'); }
  if (k === 1) return out(r.field === 'Ro' ? 'otherName' : 'other');
  if (errRows(r.rows).some((w) => /setQuery is not defined/.test(w.text))) return out('setQuery');
  if (r.white) {
    const t = r.b.rt ? r.b.rt.text : '';
    if (/HTMLInputElement/.test(t)) return out('target');
    if (/_reactName/.test(t)) return out('noValue');
    return out('other');
  }
  if (!errRows(r.rows).length && r.field === '' && /^onChange$/.test(v)) return out('noCall');
  if (!errRows(r.rows).length && r.field === '' && /value/.test(v)) return out('same');
  return out('other');
}

// ── S8: найди и почини ─────────────────────────────────────────────────────────
// lines — строки, нажатие на которые засчитано; fixes — правки (t — строка или строки, file — файл после правки);
// press — какую кнопку нажимает курсор при проверке.
const S8_R1 = shopOf({ kid: ['const [coins, setCoins] = useState(100);', 'return <button onClick={() => setCoins(coins - 50)}>{name}</button>;'] });
const S8_R2 = shopOf({ attr: (i) => (i === 1 ? 'onBuy={buy()}' : 'onBuy={buy}') });
const S8_R3 = kidOf('() => onBuy');
const S8_R = [
  { broken: S8_R1, lines: [4, 5], press: 0, fixes: [
    { t: ['const [coins, setCoins] = useState(50);', 'return <button onClick={() => setCoins(coins - 50)}>{name}</button>;'], file: shopOf({ kid: ['const [coins, setCoins] = useState(50);', 'return <button onClick={() => setCoins(coins - 50)}>{name}</button>;'] }) },
    { t: [KID], file: S2_APP, ok: true },
    { t: ['return <button onClick={() => setCoins(coins - 50)}>{name}</button>;'], file: shopOf({ kid: ['return <button onClick={() => setCoins(coins - 50)}>{name}</button>;'] }) }
  ] },
  { broken: S8_R2, lines: [lnOf(S8_R2, 'onBuy={buy()}')], press: 1, fixes: [
    { t: ['<BuyButton name="Qalqon" onClick={buy()} />'], file: shopOf({ attr: (i) => (i === 1 ? 'onClick={buy()}' : 'onBuy={buy}') }) },
    { t: ['<BuyButton name="Qalqon" onBuy="buy" />'], file: shopOf({ attr: (i) => (i === 1 ? 'onBuy="buy"' : 'onBuy={buy}') }) },
    { t: ['<BuyButton name="Qalqon" onBuy={buy} />'], file: S2_APP, ok: true }
  ] },
  { broken: S8_R3, lines: [4], press: 0, fixes: [
    { t: ['return <button onClick={() => onBuy()}>{name}</button>;'], file: kidOf('() => onBuy()'), ok: true },
    { t: ['return <button onClick={onBuy()}>{name}</button>;'], file: kidOf('onBuy()') },
    { t: ['return <button onClick={() => buy()}>{name}</button>;'], file: kidOf('() => buy()') }
  ] }
];

// ── S9: своя лавка ─────────────────────────────────────────────────────────────
// Поля: a — функция buy в App, b — props на теге BuyButton (три тега повторяют его), c — что вызывает кнопка в BuyButton.
// Цены 40, 30, 20: три нажатия — 60, 30, 10; скрыто — цены 15, 25, 35 (85, 60, 25).
const S9_PR = [40, 30, 20];
const S9_PRH = [15, 25, 35];
function s9Of(f, pr) {
  const p = pr || S9_PR;
  return shopOf({ sig: '{ name, price, onBuy }', kid: ['return <button onClick={' + f.c + '}>{name}</button>;'], fn: [f.a], attr: (i) => 'price={' + p[i] + '}' + (f.b ? ' ' + f.b : '') });
}
const S9_LN = { a: 9, b: 13, c: 4 };
const s9Norm = (f) => ({ a: clean(f.a), b: clean(f.b), c: clean(f.c) });
const seqOf = (p) => { let c = 100; return p.map((x) => String((c -= x))); };
function s9Check(f0) {
  const f = s9Norm(f0);
  if (!f.a || !f.b || !f.c) return { why: 'empty', f };
  if (cyrOut(f.a) || cyrOut(f.b) || cyrOut(f.c)) return { why: 'cyr', f };
  const lines = s9Of(f);
  const r = pressSim(lines, [0, 1, 2]);
  const out = (why) => ({ why, b: r.b0, f, chk: chkOf(r, f) });
  if (r.b0.overlay || r.b0.ok === false) return out('syntax');
  if (/useState/.test(f.c)) return out('childState');
  if (r.hang || (r.white && /Too many re-renders/.test(r.b.rt ? r.b.rt.text : ''))) return out('called');
  const rt = r.white && r.b.rt ? r.b.rt.text : '';
  if (/buy is not defined/.test(rt) && !/\bfunction\s+buy\b|\bbuy\s*=/.test(f.a)) return out('noFn');
  if (/(buy|setCoins|coins) is not defined/.test(rt) || clickErr(r, /(buy|setCoins|coins) is not defined/)) return out('parentName');
  if (clickErr(r, /onBuy is not a function/)) return out('dead');
  if (r.white || errRows(r.rows).length) return out('other');
  if (r.seq.join(',') === seqOf(S9_PR).join(',')) {
    const h = pressSim(s9Of(f, S9_PRH), [0, 1, 2]);
    return out(!h.white && h.seq.join(',') === seqOf(S9_PRH).join(',') ? 'ok' : 'byHand');
  }
  if (r.seq.every((x) => x === '100')) return out('dead');
  return out('noPrice');
}
function chkOf(r, f) {
  const st = r.b && r.b.state ? Object.keys(r.b.state) : [];
  const steps = [100].concat(r.seq.map(Number));
  const deltas = steps.slice(1).map((x, i) => steps[i] - x);
  return {
    app: !r.white && st.length > 0 && st.every((k) => k.split(':')[0] === 'A'),
    prices: !r.white && deltas.length === 3 && deltas.join(',') === S9_PR.join(','),
    total: !r.white && r.seq[2] === '10',
    noKid: !/useState/.test(f.c)
  };
}
