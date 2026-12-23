// =============================================================================
// ЛОГИКА УРОКА 14 «useState — часть 2» (без JSX и хуков React — проверяется скриптом в node). Файлы проекта, нажатия без
// экрана, причины полей. Движок — tools/rxengine (с Урока 13 — useState; с Урока 14 — очередь обновлений rows.queue).
// =============================================================================

// Строки кода со словами импорта и экспорта пишутся склейкой — иначе сборщик принимает их за импорт урока.
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const IMP = 'import { useState }' + FROM + '"react";';
const PF = 'components/Profile.jsx';
const R14_CSS = '.hero { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; font-family: Arial, sans-serif; } .hero h3 { flex: 1 0 100%; margin: 0; font: 700 21px Arial, sans-serif; color: #1F2433; } .hero p { flex: 1 0 100%; margin: 0 0 2px; font: 700 17px Arial, sans-serif; color: #B45309; } button { padding: 8px 14px; border: none; border-radius: 10px; background: gold; color: #1F2433; font: 700 14px Arial, sans-serif; cursor: pointer; transition: transform .12s; } button:active { transform: scale(.94); }';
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
// Profile.jsx: st — строки useState, fn — строки функций (с отступом от тела компонента), body — разметка внутри <div className="hero">.
function profOf(st, fn, body) {
  return [IMP, '', 'function Profile() {'].concat(st.map((x) => '  ' + x), fn && fn.length ? [''].concat(fn.map((x) => '  ' + x)) : [],
    ['', '  return (', '    <div className="hero">'], body.map((x) => '      ' + x), ['    </div>', '  )', '}', '', EXD + 'Profile']);
}
const ST_NAME = (v) => 'const [name, setName] = useState(' + v + ');';
const ST_COINS = (v) => 'const [coins, setCoins] = useState(' + v + ');';
const ST_SHIELD = (v) => 'const [shield, setShield] = useState(' + v + ');';
const ST3 = [ST_NAME('"Kodi"'), ST_COINS(100), ST_SHIELD('false')];
const BONUS = (a, b, n) => ['function bonus() {'].concat(Array.from({ length: n || 2 }, (x, i) => '  setCoins(' + (i === 0 ? a : (b != null ? b : a)) + ');'), ['}']);
const TOGGLE = (t) => ['function toggle() {', '  ' + t, '}'];
const B_COINS = ['<p>Tanga: {coins}</p>'];
const S1_CODE = profOf([ST_COINS(100)], BONUS('coins + 10'), B_COINS.concat(['<button onClick={bonus}>Bonus</button>']));
const S6_B = profOf([ST_COINS(100)], BONUS('(c) => c + 10'), B_COINS.concat(['<button onClick={bonus}>Bonus</button>']));
const S2_BODY = ['<h3>{name}</h3>', '<p>Tanga: {coins}</p>', "<button onClick={() => setName(\"Robo\")}>Robo bo'lish</button>", '<button onClick={() => setCoins(coins + 5)}>+5</button>'];
const S2_CODE = profOf(ST3, [], S2_BODY);
const S4_BODY = (shown) => ['<h3>{name}</h3>'].concat(shown ? ['<p>Qalqon: {shield}</p>'] : [], ['<button onClick={toggle}>Qalqon</button>']);
const S4_CODE = (shown) => profOf(ST3, TOGGLE('setShield(!shield);'), S4_BODY(shown));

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
const r14Tag = (b, tag) => { if (!isLive(b)) return null; const p = rxFind(b.tree, tag, 0); return p ? rxTextOf(p) : null; };
const pOf = (b) => r14Tag(b, 'p');
// Значение n-го useState компонента (ключ «экземпляр:n»); undefined — такого хука нет.
const stK = (b, n) => { const s = b && b.state ? b.state : {}; const k = Object.keys(s).find((x) => x.split(':')[1] === String(n || 0)); return k == null ? undefined : s[k]; };
// Нажатия кнопок по номерам seq подряд, как на одной открытой странице: [{ rows, b, err, next, queue }].
function pressSeq(b, seq) {
  let cur = b;
  let ss = cur && cur.session ? cur.session() : null;
  return seq.map((idx) => {
    const h = isLive(cur) ? btnsOf(cur)[idx] : null;
    if (!h || h.hix == null || !cur.click) return { rows: [], b: cur, err: false, next: false, queue: [] };
    const rows = cur.click(h.hix, 'click', ss);
    const next = !!rows.next;
    if (rows.next) { cur = rows.next; ss = cur.session ? cur.session() : null; }
    return { rows, b: cur, err: rows.some((r) => r.lvl === 'error') || !isLive(cur), next, queue: rows.queue || [] };
  });
}
const errText = (rows) => { const e = (rows || []).find((r) => r.lvl === 'error'); return e ? e.text : ''; };
const refOf = (t) => { const m = String(t || '').match(/ReferenceError: (\S+) is not defined/); return m ? m[1] : null; };

// ── S3: поле начального значения ───────────────────────────────────────────────
// R1 — useState(¤) для имени → "Kodi"; R2 — для щита → false (0 — засчитать с пометкой okNum).
const S3_R = [
  { n: 0, line: 4, slot: '  const [name, setName] = useState(¤);', file: (v) => profOf([ST_NAME(v), ST_COINS(100), ST_SHIELD('false')], [], S2_BODY), w: 8, sample: 'useState("Kodi")' },
  { n: 2, line: 6, slot: '  const [shield, setShield] = useState(¤);', file: (v) => profOf([ST_NAME('"Kodi"'), ST_COINS(100), ST_SHIELD(v)], [], S2_BODY), w: 8, sample: 'useState(false)' }
];
function s3Check(v0, r) {
  const v = String(v0 || '').trim().replace(/[“”«»]/g, '"').replace(/[‘’]/g, "'");
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const R = S3_R[r];
  const lines = R.file(v);
  const b = pj(PF, lines);
  const out = (why) => ({ why, b, lines });
  if (b.overlay) return out('syntax');
  if (!isLive(b)) {
    const rn = refOf(loadErr(b));
    if (r === 0 && rn && rn.toLowerCase() === 'kodi') return out('noQuotes');
    if (r === 1 && rn && rn.toLowerCase() === 'false') return out('case');
    return out('other');
  }
  const s = stK(b, R.n);
  if (r === 0) return out(s === 'Kodi' ? 'ok' : typeof s === 'string' && s.toLowerCase() === 'kodi' ? 'caseName' : 'other');
  if (s === false) return out('ok');
  if (s === 'false') return out('strBool');
  if (s === 0) return out('okNum');
  if (s === true || s === 'true') return out('isTrue');
  return out('other');
}
const loadErr = (b) => (b && b.rt ? b.rt.text || '' : '');

// ── S5: предсказание ───────────────────────────────────────────────────────────
// read: 'p' — число на странице, 'st' — значение щита в Components. Ключ — строкой.
const S5_R = [
  { seq: [0], read: 'p', a: profOf([ST_COINS(100)], BONUS('coins + 10'), B_COINS.concat(['<button onClick={bonus}>Bonus</button>'])),
    t: profOf([ST_COINS(100)], BONUS('coins + 5'), B_COINS.concat(['<button onClick={bonus}>Bonus</button>'])), oa: ['120', '110', '100', '130'], ot: ['110', '100', '105', '115'] },
  { seq: [0], read: 'p', a: profOf([ST_COINS('"5"')], ['function add() {', '  setCoins(coins + 1);', '}'], B_COINS.concat(['<button onClick={add}>+1</button>'])),
    t: profOf([ST_COINS('"2"')], ['function add() {', '  setCoins(coins + 1);', '}'], B_COINS.concat(['<button onClick={add}>+1</button>'])), oa: ['6', '51', '5', '15'], ot: ['21', '3', '2', '12'] },
  { seq: [0, 0], read: 'st', a: profOf([ST_SHIELD('false')], TOGGLE('setShield(!shield);'), ['<button onClick={toggle}>Qalqon</button>']),
    t: profOf([ST_SHIELD('false')], TOGGLE('setShield(!shield);'), ['<button onClick={toggle}>Qalqon</button>']), tseq: [0, 0, 0], oa: ['true', 'false', '"false"', 'undefined'], ot: ['false', 'undefined', 'true', '"true"'] }
];
const shownV = (v) => (typeof v === 'string' ? '"' + v + '"' : String(v));
function keyOf5(b, seq, read) {
  if (!isLive(b)) return 'w';
  const cl = pressSeq(b, seq);
  const last = cl.length ? cl[cl.length - 1].b : b;
  if (read === 'st') return shownV(stK(last, 0));
  return String(pOf(last) || '').replace(/^Tanga:\s*/, '');
}

// ── S7: функция в set ──────────────────────────────────────────────────────────
// R1 — setCoins(¤) в двух строках бонуса (одно поле, вторая строка повторяет): нажатие — 100 → 120.
// R2 — setShield(¤): два нажатия — true, потом false; !shield — успех с пометкой okBang.
const S7_R = [
  { line: 7, copy: 8, slot: '    setCoins(¤);', file: (v) => profOf([ST_COINS(100)], BONUS(v), B_COINS.concat(['<button onClick={bonus}>Bonus</button>'])), w: 16, sample: 'setCoins((c) => c + 10);' },
  { line: 7, slot: '    setShield(¤);', file: (v) => profOf([ST_SHIELD('false')], TOGGLE('setShield(' + v + ');'), ['<button onClick={toggle}>Qalqon</button>']), w: 14, sample: 'setShield((s) => !s);' }
];
function s7Check(v0, r) {
  const v = String(v0 || '').trim().replace(/;$/, '');
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const R = S7_R[r];
  const lines = R.file(v);
  const b = pj(PF, lines);
  const out = (why, x) => Object.assign({ why, b, lines }, x || {});
  if (b.overlay) return out('syntax');
  if (!isLive(b)) return out('other');
  if (r === 0) {
    const cl = pressSeq(b, [0]);
    const e = errText(cl[0].rows);
    if (e) return out(refOf(e) && !/coins/.test(refOf(e)) ? 'noArrow' : 'other');
    const p = String(pOf(cl[0].b) || '');
    if (p === 'Tanga: 120') return out(/=>/.test(v) ? 'ok' : 'noFn');
    if (p === 'Tanga: 110') return out('old');
    if (/^Tanga: 100\d/.test(p)) return out('str');
    return out('other');
  }
  const cl = pressSeq(b, [0, 0]);
  const e = errText(cl[0].rows);
  if (e) return out(refOf(e) ? 'noArrow2' : 'other');
  const sv = cl.map((x) => stK(x.b, 0));
  if (sv[0] === true && sv[1] === false) return out(/=>/.test(v) ? 'ok' : 'okBang');
  if (!cl[0].next || !cl[1].next) return out('stuck');
  return out('other');
}

// ── S8: найди и почини ─────────────────────────────────────────────────────────
// Profile.jsx: имя, тангa, щит, переключатель; кнопки «+1» (0) и «Qalqon» (1). Строки: useState 4–6, setShield 9, «+1» 16.
const S8_FN = TOGGLE('setShield(!shield);');
const S8_BODY = ['<h3>{name}</h3>', '<p>Tanga: {coins}</p>', '<button onClick={() => setCoins(coins + 1)}>+1</button>', '<button onClick={toggle}>Qalqon</button>'];
const s8Of = (nm, cn, tg) => profOf([ST_NAME(nm), ST_COINS(cn), ST_SHIELD('false')], TOGGLE(tg), S8_BODY);
const S8_OK = s8Of('"Kodi"', 100, 'setShield(!shield);');
const S8_R = [
  { line: 4, seq: [], broken: s8Of('Kodi', 100, 'setShield(!shield);'),
    fixes: [
      { t: ['  ' + ST_NAME('name')], file: s8Of('name', 100, 'setShield(!shield);') },
      { t: ['  ' + ST_NAME('"Kodi"')], file: S8_OK, ok: true },
      { t: ['  ' + ST_NAME('kodi')], file: s8Of('kodi', 100, 'setShield(!shield);') }
    ] },
  { line: 9, seq: [1, 1], broken: s8Of('"Kodi"', 100, 'setShield(shield);'),
    fixes: [
      { t: ['    setShield(true);'], file: s8Of('"Kodi"', 100, 'setShield(true);'), seq: [1, 1] },
      { t: ['    setShield(!shield);'], file: S8_OK, ok: true },
      { t: ['    setShield("!shield");'], file: s8Of('"Kodi"', 100, 'setShield("!shield");'), seq: [1, 1] }
    ] },
  { line: 5, elsewhere: 16, seq: [0], broken: s8Of('"Kodi"', '"100"', 'setShield(!shield);'),
    fixes: [
      { t: ['  ' + ST_COINS("'100'")], file: s8Of('"Kodi"', "'100'", 'setShield(!shield);'), seq: [0] },
      { t: ['  ' + ST_COINS('"100" + 1')], file: s8Of('"Kodi"', '"100" + 1', 'setShield(!shield);'), seq: [0] },
      { t: ['  ' + ST_COINS(100)], file: S8_OK, ok: true }
    ] }
];

// ── S9: свой профиль ───────────────────────────────────────────────────────────
// Поля: имя в useState(¤), аргумент трёх строк «Super bonus» (одно поле, три строки), строка переключателя.
const s9Of = (a, bd, c) => [IMP, '', 'function Profile() {', '  ' + ST_NAME(a), '  ' + ST_COINS(100), '  ' + ST_SHIELD('false'), '  function superBonus() {', '    setCoins(' + bd + ');', '    setCoins(' + bd + ');', '    setCoins(' + bd + ');', '  }', '  function toggle() { ' + c + ' }', '',
  '  return (', '    <div className="hero">', '      <h3>{name}</h3>', '      <p>Tanga: {coins}</p>', '      <button onClick={superBonus}>Super bonus</button>', '      <button onClick={toggle}>Qalqon</button>', '    </div>', '  )', '}', '', EXD + 'Profile'];
const S9_LN = { a: 4, b: 8, b2: 9, b3: 10, c: 12 };
function s9Check(a0, b0, c0) {
  const a = String(a0 || '').trim().replace(/[“”«»]/g, '"').replace(/[‘’]/g, "'"), bd = String(b0 || '').trim().replace(/;$/, ''), c = String(c0 || '').trim();
  if (!a || !bd || !c) return { why: 'empty' };
  if (hasCyr(a + bd + c)) return { why: 'cyr' };
  const lines = s9Of(a, bd, c);
  const b = pj(PF, lines);
  const out = (why, x) => Object.assign({ why, b, lines }, x || {});
  if (b.overlay) return out('syntax');
  if (!isLive(b)) {
    const rn = refOf(loadErr(b));
    return out(rn && lnOf(lines, 'useState(' + a + ')') === 4 && a.indexOf(rn) >= 0 ? 'noQuotes' : 'crash');
  }
  const nm = stK(b, 0);
  const cl = pressSeq(b, [0, 1, 1]);
  const coins = stK(cl[0].b, 1);
  const sh = [stK(cl[1].b, 2), stK(cl[2].b, 2)];
  const chk = { name: typeof nm === 'string' && nm.trim() !== '', bonus: coins === 115, shield: sh[0] === true && sh[1] === false };
  if (cl.some((x) => x.err)) return out(/Assignment to constant variable/.test(cl.map((x) => errText(x.rows)).join(' ')) ? 'assign' : 'crash', { chk });
  if (!chk.name) return out('noName', { chk });
  if (!chk.bonus) return out(coins === 105 ? 'bonusOld' : 'bonusOther', { chk });
  if (!/=>/.test(bd)) return out('noFn', { chk: Object.assign({}, chk, { bonus: false }) });
  if (!chk.shield) return out('shieldStuck', { chk });
  return out('ok', { chk });
}
