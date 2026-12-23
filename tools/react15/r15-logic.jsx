// =============================================================================
// ЛОГИКА УРОКА 15 «Условный рендеринг» (без JSX и хуков React — проверяется скриптом в node). Файлы проекта, нажатия без экрана,
// причины полей. Движок — tools/rxengine (с Урока 15 — теги внутри выражений «? :» и «&&», ранний return, ошибки Oxc в скобках).
// =============================================================================

// Строки кода со словами импорта и экспорта пишутся склейкой — иначе сборщик принимает их за импорт урока.
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const IMP = 'import { useState }' + FROM + '"react";';
const PF = 'components/Profile.jsx';
const SF = 'components/Shop.jsx';
const BF = 'components/Bag.jsx';
const AF = 'components/Arena.jsx';
const R15_CSS = '.hero, .shop, .bag, .game { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; font-family: Arial, sans-serif; } .hero h3, .shop h3, .bag h3, .game h3 { flex: 1 0 100%; margin: 0; font: 700 21px Arial, sans-serif; color: #1F2433; } .hero p, .shop p, .bag p, .game p { flex: 1 0 100%; margin: 0 0 2px; font: 700 17px Arial, sans-serif; color: #B45309; } .hero b { padding: 4px 12px; border-radius: 999px; background: #1F2433; color: gold; font: 700 15px Arial, sans-serif; } button { padding: 8px 14px; border: none; border-radius: 10px; background: gold; color: #1F2433; font: 700 14px Arial, sans-serif; cursor: pointer; transition: transform .12s; } button:active { transform: scale(.94); }';
const hasCyr = (t) => rxCyr(t);
const clean = (t) => String(t || '').trim().replace(/[“”«»]/g, '"').replace(/[‘’]/g, "'");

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
// Файл компонента: st — строки состояний, pre — строки до главного return, body — разметка внутри <div className=cls>.
function compOf(name, cls, st, pre, body) {
  return [IMP, '', 'function ' + name + '() {'].concat(st.map((x) => '  ' + x), pre && pre.length ? [''].concat(pre.map((x) => '  ' + x)) : [],
    ['', '  return (', '    <div className="' + cls + '">'], body.map((x) => '      ' + x), ['    </div>', '  )', '}', '', EXD + name]);
}
const ST_COINS = (v) => 'const [coins, setCoins] = useState(' + v + ');';
const ST_SHIELD = (v) => 'const [shield, setShield] = useState(' + v + ');';
const TOGGLE_BTN = '<button onClick={() => setShield(!shield)}>Qalqon</button>';
const T_BOR = '"Qalqon: bor"';
const T_YOQ = '"Qalqon: yo\'q"';

// S1: Kodi пишет if в фигурных скобках — до «Saqlash» страница прежняя (без строки), после — плашка Vite.
const S1_OLD = compOf('Profile', 'hero', [ST_SHIELD('true')], [], ['<h3>Kodi</h3>']);
const S1_CODE = compOf('Profile', 'hero', [ST_SHIELD('true')], [], ['<h3>Kodi</h3>', '<p>{if (shield) { "Qalqon: bor" }}</p>']);
// S2: лавка — if и return после useState; «Sarflash» 60 → 40 — вместо лавки одна надпись.
const S2_CODE = compOf('Shop', 'shop', [ST_COINS(60)], ['if (coins < 50) {', '  return <p>Tanga yetmaydi</p>;', '}'],
  ["<h3>Do'kon</h3>", '<p>Tanga: {coins}</p>', '<button onClick={() => setCoins(coins - 20)}>Sarflash</button>']);
// S3: «? :» в надписи щита и переключатель.
const tern = (q) => '<p>{shield ' + q + ' ' + T_BOR + ' : ' + T_YOQ + '}</p>';
const profT = (line) => compOf('Profile', 'hero', [ST_SHIELD('false')], [], ['<h3>Kodi</h3>', line, TOGGLE_BTN]);
const S3_CODE = profT(tern('?'));
// S5: кнопка меча через && — в конце разметки (номера кнопок +20 и -20 не меняются).
const S5_CODE = compOf('Shop', 'shop', [ST_COINS(40)], [], ['<p>Tanga: {coins}</p>', '<button onClick={() => setCoins(coins + 20)}>+20</button>', '<button onClick={() => setCoins(coins - 20)}>-20</button>', '{coins >= 50 && <button>Qilich</button>}']);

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
const r15Tag = (b, tag, i) => { if (!isLive(b)) return null; const p = rxFind(b.tree, tag, i || 0); return p ? rxTextOf(p) : null; };
const pageText = (b) => (isLive(b) ? rxTextOf(b.tree) : null);
// Значение n-го useState компонента (ключ «экземпляр:n»); undefined — такого хука нет.
const stK = (b, n) => { const s = b && b.state ? b.state : {}; const k = Object.keys(s).find((x) => x.split(':')[1] === String(n || 0)); return k == null ? undefined : s[k]; };
// Нажатия кнопок по номерам seq подряд, как на одной открытой странице: [{ rows, b, err, next }].
function pressSeq(b, seq) {
  let cur = b;
  let ss = cur && cur.session ? cur.session() : null;
  return seq.map((idx) => {
    const h = isLive(cur) ? btnsOf(cur)[idx] : null;
    if (!h || h.hix == null || !cur.click) return { rows: [], b: cur, err: false, next: false };
    const rows = cur.click(h.hix, 'click', ss);
    const next = !!rows.next;
    if (rows.next) { cur = rows.next; ss = cur.session ? cur.session() : null; }
    return { rows, b: cur, err: rows.some((r) => r.lvl === 'error') || !isLive(cur), next };
  });
}
const errText = (rows) => { const e = (rows || []).find((r) => r.lvl === 'error'); return e ? e.text : ''; };
const loadErr = (b) => (b && b.rt ? b.rt.text || '' : '');
// Узел выражения в строке ln (после расчёта: выбран тег — frag с cx, иначе значение val).
function exprNode(b, ln) {
  let out = null;
  const walk = (nd) => {
    if (!nd || out) return;
    if ((nd.t === 'expr' || nd.cx) && nd.l === ln) { out = nd; return; }
    (nd.kids || []).forEach(walk);
  };
  if (isLive(b)) walk(b.tree);
  return out;
}
// Что выражение рисует: 'tag' — тег, 'num' — число (ловушка 0), 'text' — непустой текст, '' — ничего.
const exprShows = (nd) => (!nd ? '' : nd.cx && nd.t === 'frag' ? 'tag' : typeof nd.val === 'number' ? 'num' : typeof nd.val === 'string' && nd.val !== '' ? 'text' : '');

// ── S4: поле условия ───────────────────────────────────────────────────────────
// R1 — {shield ¤ "Qalqon: bor" : "Qalqon: yo'q"} → «?»: нажатие «Qalqon» меняет надпись.
// R2 — {¤ ? "Sotib olsa bo'ladi" : "Tanga yetmaydi"} → coins >= 50; прогоны 49 / 50 / 80 (видимый — 50).
const S4_SHOP = (v, n) => compOf('Shop', 'shop', [ST_COINS(n)], [], ['<p>Tanga: {coins}</p>', '<p>{' + v + ' ? "Sotib olsa bo\'ladi" : "Tanga yetmaydi"}</p>']);
const S4_RUNS = [49, 50, 80];
const S4_BASE = compOf('Shop', 'shop', [ST_COINS(50)], [], ['<p>Tanga: {coins}</p>']);
const S4_R = [
  { line: 9, slot: '      <p>{shield ¤ ' + T_BOR + ' : ' + T_YOQ + '}</p>', file: (v) => profT('<p>{shield ' + v + ' ' + T_BOR + ' : ' + T_YOQ + '}</p>'), path: PF, w: 3, sample: '?' },
  { line: 9, slot: '      <p>{¤ ? "Sotib olsa bo\'ladi" : "Tanga yetmaydi"}</p>', file: (v) => S4_SHOP(v, 50), path: SF, w: 11, sample: 'coins >= 50' }
];
function s4Check(v0, r) {
  const v = clean(v0);
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  const R = S4_R[r];
  const lines = R.file(v);
  const b = pj(R.path, lines);
  const out = (why, x) => Object.assign({ why, b, lines }, x || {});
  if (r === 0) {
    if (v === '??') return out('qq');
    if (v === ':') return out('colon');
    if (b.overlay) return out('syntax');
    if (!isLive(b)) return out('other');
    const cl = pressSeq(b, [0]);
    const t0 = r15Tag(b, 'p', 0), t1 = r15Tag(cl[0].b, 'p', 0);
    return out(t0 === "Qalqon: yo'q" && t1 === 'Qalqon: bor' ? 'ok' : 'other');
  }
  const runs = S4_RUNS.map((n) => { const bb = pj(SF, S4_SHOP(v, n)); return { n, b: bb, t: r15Tag(bb, 'p', 1) }; });
  const yes = runs.map((x) => x.t === "Sotib olsa bo'ladi");
  const x = { runs };
  if (b.overlay) return out('syntax', x);
  if (!isLive(b)) return out(/(^|[^=!<>])=($|[^=>])/.test(v) ? 'assign' : !/\bcoins\b/.test(v) ? 'noCoins' : 'other', x);
  if (yes[0] === false && yes[1] && yes[2]) return out('ok', x);
  if (!/\bcoins\b/.test(v)) return out(yes.every(Boolean) ? 'byHand' : 'noCoins', x);
  if (yes.every(Boolean) && /(^|[^=!<>])=($|[^=>])/.test(v)) return out('assign', x);
  if (!yes[0] && !yes[1] && yes[2]) return out('edge', x);
  if (yes[0] && !yes[2]) return out('dir', x);
  if (yes.every(Boolean)) return out('byHand', x);
  return out('other', x);
}

// ── S6: предсказание ───────────────────────────────────────────────────────────
// Bag.jsx: одно выражение; ключ — текст страницы ('' — ничего). Верный вариант считает движок.
const bagOf = (st, line) => compOf('Bag', 'bag', st, [], [line]);
const S6_R = [
  { a: bagOf([], '{false && <p>A</p>}'), t: bagOf([], '{true && <p>B</p>}'), mark: '&&', oa: ['A', 'false', '', '0'], ot: ['true', '', 'B', '1'] },
  { a: bagOf(['const items = [];'], '{items.length && <p>Bor</p>}'), t: bagOf(['const lives = 0;'], "{lives && <p>O'yin</p>}"), mark: '&&', oa: ['', '0', 'Bor', 'false'], ot: ["O'yin", '0', '', 'false'], why: true },
  { a: bagOf(['const lives = 0;'], "{lives > 0 ? <p>O'yin</p> : <p>Tamom</p>}"), t: bagOf(['const lives = 2;'], "{lives > 0 ? <p>O'yin</p> : <p>Tamom</p>}"), mark: '?', oa: ['Tamom', "O'yin", '', "O'yinTamom"], ot: ['Tamom', '', "O'yin", '2'] }
];
const keyOf6 = (lines) => { const t = pageText(pj(BF, lines)); return t == null ? 'w' : t; };

// ── S7: найди и почини ─────────────────────────────────────────────────────────
// R1 — if в скобках (плашка Vite); R2 — bag.length && … — на странице «0»; R3 — «?» без «:» (плашка). Сначала строка, потом правка.
const bag7 = (line) => compOf('Bag', 'bag', ['const bag = [];'], [], ['<h3>Sumka</h3>', line]);
const P7_OK = profT(tern('?'));
const B7_OK = bag7('{bag.length > 0 && <p>Sumkada narsa bor</p>}');
const S7_R = [
  { path: PF, line: 9, seq: [], broken: profT('<p>{if (shield) { "Qalqon: bor" }}</p>'),
    fixes: [
      { t: ['<p>{if (shield) "Qalqon: bor"}</p>'], file: profT('<p>{if (shield) "Qalqon: bor"}</p>') },
      { t: [tern('?')], file: P7_OK, ok: true, seq: [0] },
      { t: [tern('&&')], file: profT(tern('&&')) }
    ] },
  { path: BF, line: 9, seq: [], broken: bag7('{bag.length && <p>Sumkada narsa bor</p>}'),
    fixes: [
      { t: ['{bag && <p>Sumkada narsa bor</p>}'], file: bag7('{bag && <p>Sumkada narsa bor</p>}') },
      { t: ['{bag.length || <p>Sumkada narsa bor</p>}'], file: bag7('{bag.length || <p>Sumkada narsa bor</p>}') },
      { t: ['{bag.length > 0 && <p>Sumkada narsa bor</p>}'], file: B7_OK, ok: true }
    ] },
  { path: PF, line: 9, seq: [], broken: profT('<p>{shield ? ' + T_BOR + '}</p>'),
    fixes: [
      { t: [tern('?')], file: P7_OK, ok: true, seq: [0] },
      { t: ['<p>{shield ? ' + T_BOR + ' else ' + T_YOQ + '}</p>'], file: profT('<p>{shield ? ' + T_BOR + ' else ' + T_YOQ + '}</p>') },
      { t: [tern('??')], file: profT(tern('??')) }
    ] }
];

// ── S8: сборка «Game over» ─────────────────────────────────────────────────────
// Arena.jsx: Game, GameOver и Arena с жизнями; строка 17 собирается из кусочков; «Jon -1» трижды — «O'yin tugadi».
const arenaOf = (slot) => [IMP, '', 'function Game() {', "  return <p>O'yin davom etyapti</p>", '}', '', 'function GameOver() {', "  return <h3>O'yin tugadi</h3>", '}', '',
  'function Arena() {', '  ' + 'const [lives, setLives] = useState(3);', '', '  return (', '    <div className="game">', '      <p>Jon: {lives}</p>'].concat(slot == null ? [] : ['      ' + slot],
  ['      <button onClick={() => setLives(lives - 1)}>Jon -1</button>', '    </div>', '  )', '}', '', EXD + 'Arena']);
const S8_LN = 17;
const S8_ORDER = ['c', 'q', 'g', 'col', 'go', 'end'];
const S8_P = [
  { id: 'g', t: '<Game />' }, { id: 'x_if', t: 'if', bad: 'ifIn' }, { id: 'col', t: ':' }, { id: 'c', t: '{lives > 0' }, { id: 'x_and', t: '&&', bad: 'andTwo' },
  { id: 'end', t: '}' }, { id: 'q', t: '?' }, { id: 'x_as', t: 'lives = 0', bad: 'assign' }, { id: 'go', t: '<GameOver />' }, { id: 'x_else', t: 'else', bad: 'elseIn' }
];
const s8Slot = (k) => S8_ORDER.slice(0, k).map((id) => S8_P.find((x) => x.id === id).t).join(' ').replace('{ ', '{').replace(' }', '}');
const S8_FULL = arenaOf('{lives > 0 ? <Game /> : <GameOver />}');

// ── S9: свой профиль ───────────────────────────────────────────────────────────
// Поля: надпись щита в <p>{¤}</p> и значок {¤}; монеты с нуля, «+100» дважды, потом «Qalqon». Скрытые прогоны — 199, 200, 250 монет.
const s9Of = (name, f1, f2, n) => [IMP, '', 'function Profile() {', '  ' + ST_COINS(n == null ? 0 : n), '  ' + ST_SHIELD('false'), '', '  return (', '    <div className="hero">', '      <h3>' + name + '</h3>', '      <p>Tanga: {coins}</p>',
  '      <p>{' + f1 + '}</p>', '      {' + f2 + '}', '      <button onClick={() => setCoins(coins + 100)}>+100</button>', '      ' + TOGGLE_BTN, '    </div>', '  )', '}', '', EXD + 'Profile'];
const S9_LN = { a: 11, b: 12 };
// Имя профиля — из Урока 14 (store.r14Own.a: "Malika"), без него — Kodi.
const s9Name = (own) => { const m = own && /^\s*["'`]([^"'`<>{}]{1,24})["'`]\s*$/.exec(String(own.a || '')); return m ? m[1].trim() || 'Kodi' : 'Kodi'; };
function s9Check(a0, b0, name) {
  const f1 = clean(a0), f2 = clean(b0);
  if (!f1 || !f2) return { why: 'empty' };
  if (hasCyr(f1 + f2)) return { why: 'cyr' };
  const lines = s9Of(name, f1, f2, 0);
  const b = pj(PF, lines);
  const out = (why, x) => Object.assign({ why, b, lines }, x || {});
  if (b.overlay) return out('syntax');
  if (!isLive(b)) return out('crash');
  const cl = pressSeq(b, [0, 0, 1]);
  if (cl.some((x) => x.err)) return out('crash');
  const at = [b, cl[0].b, cl[1].b];
  const shows = at.map((x) => exprShows(exprNode(x, S9_LN.b)));
  const hid = [199, 200, 250].map((n) => { const bb = pj(PF, s9Of(name, f1, f2, n)); return isLive(bb) ? exprShows(exprNode(bb, S9_LN.b)) : 'w'; });
  const t0 = r15Tag(b, 'p', 1), t1 = r15Tag(cl[2].b, 'p', 1);
  const seen = (s) => s === 'tag' || s === 'text';
  const zero = shows.concat(hid).some((s) => s === 'num');
  const chk = {
    text: !!t0 && !!t1 && t0 !== t1,
    badge: !seen(shows[0]) && !seen(shows[1]) && seen(shows[2]) && !seen(hid[0]) && seen(hid[1]) && seen(hid[2]),
    clean: !zero && !!t0 && !!t1
  };
  const x = { chk };
  if (zero) return out('zero', x);
  if (!t0 || !t1) return out('emptyWord', x);
  if (t0 === t1) return out('same', x);
  if (seen(shows[0]) && seen(shows[1])) return out('always', x);
  if (seen(shows[1]) || seen(hid[0])) return out('early', x);
  if (!seen(hid[1])) return out(seen(hid[2]) ? 'edge' : 'never', x);
  if (!chk.badge) return out('other', x);
  if (!/\?/.test(f1) || !/:/.test(f1)) return out('noTern', { chk: Object.assign({}, chk, { text: false }) });
  if (!/&&/.test(f2)) return out('noAnd', { chk: Object.assign({}, chk, { badge: false }) });
  return out('ok', x);
}
