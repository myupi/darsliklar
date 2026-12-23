// =============================================================================
// ЛОГИКА УРОКА 16 «Массивы и map()» (без JSX и хуков React — проверяется скриптом в node). Файлы проекта, разбор страницы,
// причины полей. Движок — tools/rxengine (с Урока 16 — тег как значение: map и функция с тегом, key, предупреждения React о key).
// =============================================================================

// Строки кода со словами импорта и экспорта пишутся склейкой — иначе сборщик принимает их за импорт урока.
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const IMP = 'import { useState }' + FROM + '"react";';
const SF = 'components/Shop.jsx';
const BF = 'components/Bag.jsx';
const HF = 'components/Heroes.jsx';
const MF = 'components/MyList.jsx';
const R16_CSS = '.shop, .bag, .heroes, .mine { font-family: Arial, sans-serif; } .shop h3, .bag h3, .heroes h3, .mine h3 { margin: 0 0 6px; font: 700 21px Arial, sans-serif; color: #1F2433; } ul { margin: 0; padding-left: 24px; } li { margin: 3px 0; font: 17px Arial, sans-serif; color: #1F2433; } li::marker { color: #B45309; } .mine p { margin: 8px 0 0; font: 700 16px Arial, sans-serif; color: #B45309; } input[type="checkbox"] { width: 17px; height: 17px; margin: 0 4px 0 0; vertical-align: -3px; accent-color: #FA4F28; } button { margin: 0 0 8px; padding: 8px 14px; border: none; border-radius: 10px; background: gold; color: #1F2433; font: 700 14px Arial, sans-serif; cursor: pointer; transition: transform .12s; } button:active { transform: scale(.94); }';
const hasCyr = (t) => rxCyr(t);
const clean = (t) => String(t || '').trim().replace(/[“”«»]/g, '"').replace(/[‘’]/g, "'");
// Кириллица вне кавычек (свои слова в массиве можно писать любыми буквами — это текст).
const cyrOut = (t) => hasCyr(String(t).replace(/"[^"]*"|'[^']*'|`[^`]*`/g, ''));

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
// Файл компонента: decl — строки до return, body — разметка внутри <div className=cls>; imp — строка import useState.
function compOf(name, cls, decl, body, imp) {
  return (imp ? [IMP, ''] : []).concat(['function ' + name + '() {'], decl.map((x) => (x ? '  ' + x : '')),
    ['', '  return (', '    <div className="' + cls + '">'], body.map((x) => '      ' + x), ['    </div>', '  )', '}', '', EXD + name]);
}
const arrL = (name, xs) => 'const ' + name + ' = [' + xs.map((x) => JSON.stringify(x)).join(', ') + '];';
const ITEMS = ['qilich', 'qalqon', 'kalit', 'sehrli tosh'];
const HIDE = ['kamon', "o'q", "dubulg'a", 'etik', 'xarita'];
const shopOf = (xs, pre, list) => compOf('Shop', 'shop', [arrL('items', xs)].concat(pre && pre.length ? [''].concat(pre) : []), ["<h3>Do'kon</h3>", '<ul>'].concat(list.map((x) => '  ' + x), ['</ul>']));
const TOLI = ['function toLi(item) {', '  return <li>{item}</li>;', '}'];
const MAP0 = '{items.map((item) => <li>{item}</li>)}';
const MAPK = '{items.map((item) => <li key={item}>{item}</li>)}';
const HAND = ['<li>qilich</li>', '<li>qalqon</li>', '<li>kalit</li>'];

// S1: массив вырос («sehrli tosh»), а ро'yxat написан руками — после «Saqlash» страница та же.
const S1_OLD = shopOf(ITEMS.slice(0, 3), [], HAND);
const S1_CODE = shopOf(ITEMS, [], HAND);
// S2: функция по имени и map, потом коротко стрелкой.
const S2_A = shopOf(ITEMS, TOLI, ['{items.map(toLi)}']);
const S2_B = shopOf(ITEMS, [], [MAP0]);
// S4: key у li — предупреждение ушло.
const S4_B = shopOf(ITEMS, [], [MAPK]);

// ── Разбор страницы ───────────────────────────────────────────────────────────
const isLive = (b) => !!(b && b.ok && !b.rt && !b.overlay);
const r16Tag = (b, tag, i) => { if (!isLive(b)) return null; const p = rxFind(b.tree, tag, i || 0); return p ? rxTextOf(p) : null; };
function liTexts(b) {
  if (!isLive(b)) return null;
  const out = [];
  const walk = (nd) => { if (!nd) return; if (nd.t === 'el' && nd.tag === 'li') { out.push(rxTextOf(nd).trim()); return; } (nd.kids || []).forEach(walk); };
  walk(b.tree);
  return out;
}
const ulText = (b) => { const t = r16Tag(b, 'ul'); return t == null ? null : t; };
const keyWarn = (b) => !!(b && (b.warns || []).some((w) => /^Each child in a list/.test(w.text)));
const dupWarn = (b) => !!(b && (b.warns || []).some((w) => /^Encountered two children/.test(w.text)));
const sameArr = (a, x) => !!a && !!x && a.length === x.length && a.every((v, i) => v === x[i]);

// ── S3: поле — имя функции в «items.¤(toLi)» (R1) и что вернуть после стрелки (R2); скрытый прогон — другой массив ──
const S3_R = [
  { file: (v, xs) => shopOf(xs || ITEMS, TOLI, ['{items.' + v + '(toLi)}']), slot: '        {items.¤(toLi)}', sample: 'map', w: 7 },
  { file: (v, xs) => shopOf(xs || ITEMS, [], ['{items.map((item) => ' + v + ')}']), slot: '        {items.map((item) => ¤)}', sample: '<li>{item}</li>', w: 16 }
];
S3_R.forEach((R) => { R.line = lnOf(R.file('¤'), '¤'); });
function s3Check(v0, r) {
  const v = clean(v0);
  if (!v) return { why: 'empty' };
  if (cyrOut(v)) return { why: 'cyr' };
  const R = S3_R[r];
  const b = pj(SF, R.file(v));
  const out = (why) => ({ why, b });
  if (b.overlay) return out('syntax');
  if (b.rt) return out(r === 0 && /^map$/i.test(v) ? 'case' : 'other');
  const li = liTexts(b) || [], ut = ulText(b) || '';
  if (sameArr(li, ITEMS)) return sameArr(liTexts(pj(SF, R.file(v, HIDE))), HIDE) ? out('ok') : out('other');
  if (r === 0) {
    const nm = v.replace(/\s/g, '');
    if (/^forEach$/i.test(nm) && !li.length) return out('forEach');
    if (/^filter$/i.test(nm)) return out('filter');
    if (/^find$/i.test(nm)) return out('find');
    return out('other');
  }
  if (li.length === ITEMS.length && li.every((t) => t === 'item')) return out('noBraces');
  if (li.length === ITEMS.length && li.every((t) => t === ITEMS.join(''))) return out('whole');
  if (!li.length && ut.indexOf('<li>') >= 0) return out('str');
  if (!li.length && ut === ITEMS.join('') && v.indexOf('<') < 0) return out('noLi');
  if (!li.length && !ut) return out(/^\{/.test(v) ? 'block' : 'other');
  return out('other');
}

// ── S5: предсказание — что будет на странице (вариант — исход, его считает движок) ──
const DUP = ['qilich', 'qalqon', 'qilich'];
const S5_R = [
  { a: shopOf(ITEMS, [], ['{items.forEach((item) => <li key={item}>{item}</li>)}']), t: shopOf(ITEMS, [], [MAPK]), oa: ['list', 'slip', 'none', 'err'], ot: ['none', 'list', 'err', 'slip'] },
  { a: shopOf(ITEMS, [], ['{items.map((item) => { <li key={item}>{item}</li> })}']), t: shopOf(ITEMS, [], ['{items.map((item) => { return <li key={item}>{item}</li>; })}']), oa: ['none', 'list', 'err', 'slip'], ot: ['err', 'none', 'list', 'slip'], why: true },
  { a: shopOf(DUP, [], [MAPK]), t: shopOf(ITEMS.slice(0, 3), [], [MAPK]), oa: ['clean', 'dup', 'miss', 'err'], ot: ['dup', 'err', 'clean', 'miss'] }
];
const S5_K = { clean: 'list' };
function kind5(b) {
  if (!isLive(b)) return 'err';
  const li = liTexts(b) || [];
  if (li.length) return dupWarn(b) ? 'dup' : 'list';
  return ulText(b) ? 'slip' : 'none';
}
const S5_LN = lnOf(S5_R[0].a, '{items.');

// ── S6: галочки и key — номер против имени; код удаления свёрнут ──
const BAG0 = ['qilich', 'qalqon', 'kalit'];
const bagOf = (k) => [IMP, '', 'function Bag() {', '  const [items, setItems] = useState(' + JSON.stringify(BAG0).replace(/,/g, ', ') + ');', '', '  function del() {', '    setItems(items.slice(1));', '  }', '',
  '  return (', '    <div className="bag">', "      <button onClick={del}>Birinchisini o'chirish</button>", '      <ul>', '        {items.map((item, i) => <li key={' + k + '}><input type="checkbox" /> {item}</li>)}', '      </ul>', '    </div>', '  )', '}', '', EXD + 'Bag'];
const S6_LN = lnOf(bagOf('i'), 'items.map');

// ── S7: сборка списка героев из кусочков ──
const HEROES = ['Kodi', 'Robo', 'Uchqun', 'Bulut'];
const HEROES6 = HEROES.concat(['Lola', 'Zap']);
const S7_ORDER = ['ul', 'map', 'arr', 'li', 'hv', 'lic', 'end', 'ulc'];
const S7_J = { map: '{heroes.map(', arr: '(hero) => ', li: '<li key={hero}>', hv: '{hero}', lic: '</li>', end: ')}' };
const S7_P = [
  { id: 'li', t: '<li key={hero}>' }, { id: 'x_fe', t: '{heroes.forEach(', bad: 'forEach', at: 'map' }, { id: 'end', t: ')}' }, { id: 'ul', t: '<ul>' },
  { id: 'x_k1', t: '<li key={1}>', bad: 'sameKey', at: 'li' }, { id: 'hv', t: '{hero}' }, { id: 'map', t: '{heroes.map(' }, { id: 'ulc', t: '</ul>' },
  { id: 'arr', t: '(hero) =>' }, { id: 'x_bl', t: '(hero) => {', bad: 'block', at: 'arr' }, { id: 'lic', t: '</li>' }
];
const heroesOf = (xs, rows) => compOf('Heroes', 'heroes', [arrL('heroes', xs)], ['<h3>Qahramonlar</h3>'].concat(rows));
// k кусочков на месте: строка 7 — <ul>, строка 8 — map до «)}», строка 9 — </ul>.
function s7Rows(k) {
  const mid = S7_ORDER.slice(1, 7).filter((id, i) => i + 1 < k).map((id) => S7_J[id]).join('');
  return [k >= 1 ? '<ul>' : '', mid ? '  ' + mid : '', k >= 8 ? '</ul>' : ''];
}
const S7_BASE = heroesOf(HEROES, []);
const S7_FULL = (xs) => heroesOf(xs, ['<ul>', '  {heroes.map((hero) => <li key={hero}>{hero}</li>)}', '</ul>']);
const S7_LN = { ul: 7, mid: 8, ulc: 9 };
const s7Line = (k) => (k < 1 ? S7_LN.ul : k < 7 ? S7_LN.mid : S7_LN.ulc);

// ── S8: найди и почини — строка map в лавке ──
const mapL = (s) => shopOf(ITEMS, [], [s]);
const S8_R = [
  { broken: mapL('{items.forEach((item) => <li key={item}>{item}</li>)}'), fixes: [
    { t: ['{items.find((item) => <li key={item}>{item}</li>)}'] },
    { t: [MAPK], ok: true },
    { t: ['{items.forEach((item) => { return <li key={item}>{item}</li>; })}'] }] },
  { broken: mapL('{items.map((item) => { <li key={item}>{item}</li> })}'), fixes: [
    { t: [MAPK], ok: true },
    { t: ['{items.map((item) => { item })}'] },
    { t: ['{items.map((item) => { <li key={item}>{item}</li>; })}'] }] },
  { broken: mapL(MAP0), say: true, fixes: [
    { t: ['{items.map((item) => <li id={item}>{item}</li>)}'] },
    { t: ['{items.map((item) => <li key={1}>{item}</li>)}'] },
    { t: [MAPK], ok: true }] }
];
S8_R.forEach((R) => { R.line = lnOf(R.broken, '{items.'); R.fixes.forEach((f) => { f.file = mapL(f.t[0]); }); });

// ── S9: свой список — массив, строка map и число ──
const s9Of = (a, m, c) => compOf('MyList', 'mine', ['const items = [' + a + '];'], ["<h3>Mening ro'yxatim</h3>", '<ul>', '  {' + m + '}', '</ul>', '<p>Jami: {' + c + '} ta</p>']);
const S9_LN = { a: 2, m: 8, c: 10 };
const S9_DEF = { a: '"qilich", "qalqon", "kalit"', m: 'items.map((item) => <li key={item}>{item}</li>)', c: 'items.length' };
const probeOf = (a) => compOf('MyList', 'mine', ['const items = [' + a + '];'], ['<p>{items.length}</p>', '<b>{items.join("|")}</b>']);
const unwrap = (v, o, c) => { v = clean(v).replace(/;\s*$/, '').trim(); if (v[0] === o && v[v.length - 1] === c) v = v.slice(1, -1).trim(); return v; };
const s9Norm = (f) => ({ a: unwrap(f.a, '[', ']'), m: unwrap(f.m, '{', '}'), c: unwrap(f.c, '{', '}') });
function s9Check(f0) {
  const f = s9Norm(f0);
  if (!f.a || !f.m || !f.c) return { why: 'empty', f };
  if (cyrOut(f.a + ' ' + f.m + ' ' + f.c)) return { why: 'cyr', f };
  const b = pj(MF, s9Of(f.a, f.m, f.c));
  const out = (why, chk) => ({ why, b, f, chk: chk || {} });
  if (b.overlay) return out('syntax');
  if (b.rt) return out(/ReferenceError/.test(b.rt.text) && !/["'`]/.test(f.a) ? 'noQuotes' : 'crash');
  const pb = pj(MF, probeOf(f.a));
  if (!isLive(pb)) return out('syntax');
  const n = Number(r16Tag(pb, 'p'));
  const xs = n ? String(r16Tag(pb, 'b')).split('|') : [];
  const li = liTexts(b) || [];
  const cnt = r16Tag(b, 'p');
  const b2 = pj(MF, s9Of(f.a + ', "yangi"', f.m, f.c));
  const cntOk = cnt === 'Jami: ' + n + ' ta' && r16Tag(b2, 'p') === 'Jami: ' + (n + 1) + ' ta';
  const chk = { all: li.length > 0 && sameArr(li, xs), key: li.length > 0 && !keyWarn(b) && !dupWarn(b), count: cntOk, clean: !(b.warns || []).length };
  if (n < 3) return out('few', chk);
  if (n > 6) return out('many', chk);
  if (!li.length) return out('noList', chk);
  if (!chk.all) return out('notAll', chk);
  if (dupWarn(b)) return out('dup', chk);
  if (keyWarn(b)) return out('noKey', chk);
  if (!cntOk) return out('count', chk);
  if (!sameArr(liTexts(b2), xs.concat(['yangi']))) return out('other', chk);
  if (!chk.clean) return out('other', chk);
  return out('ok', chk);
}
