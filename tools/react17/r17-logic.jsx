// =============================================================================
// ЛОГИКА УРОКА 17 «Компоненты, props и map» (без JSX и хуков React — проверяется скриптом в node). Файлы проекта, разбор
// страницы, причины полей. Движок — tools/rxengine (с Урока 17 — компоненты в map: второй проход с props из значения;
// key у тега компонента, в props не идёт; styled со стилем от props: ${(props) => props.$color}, $-props не в HTML).
// =============================================================================

// Строки кода со словами импорта и экспорта пишутся склейкой — иначе сборщик принимает их за импорт урока.
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const HF = 'components/HeroCard.jsx';
const IF = 'components/ItemCard.jsx';
const AF = 'App.jsx';
const R17_CSS = '.heroes, .shop { display: flex; flex-wrap: wrap; gap: 8px; font-family: Arial, sans-serif; } .heroes > div, .shop > div { width: 86px; padding: 7px; border-radius: 10px; background: #fff; display: flex; flex-direction: column; align-items: flex-start; gap: 3px; box-sizing: border-box; } .card { border: 3px solid #E5E7EB; } .heroes img { width: 38px; height: 38px; } .heroes h3, .shop h3 { margin: 0; font: 700 14px Arial, sans-serif; color: #1F2433; min-height: 16px; } .heroes p, .shop p { margin: 0; font: 12px Arial, sans-serif; color: #4B5563; } .bar { height: 6px; border-radius: 3px; background: #FA4F28; } .shop > div { width: 96px; }';
const hasCyr = (t) => rxCyr(t);
const clean = (t) => String(t || '').trim().replace(/[“”«»]/g, '"').replace(/[‘’]/g, "'");
const cyrOut = (t) => hasCyr(String(t).replace(/"[^"]*"|'[^']*'|`[^`]*`/g, ''));

// ── Данные ────────────────────────────────────────────────────────────────────
const HEROES = [
  { id: 1, name: 'Kodi', power: 80, photo: 'kodi.png', color: 'gold' },
  { id: 2, name: 'Robo', power: 65, photo: 'robo.png', color: 'blue' },
  { id: 3, name: 'Zap', power: 90, photo: 'zap.png', color: 'green' },
  { id: 4, name: 'Bulut', power: 50, photo: 'bulut.png', color: 'gray' }
];
const SHAMOL = { id: 5, name: 'Shamol', power: 70, photo: 'shamol.png', color: 'teal' };
// Скрытый прогон S3: шесть других героев (в списке есть и картинка, которой нет, — карточка от этого не ломается).
const HIDE6 = [
  { id: 11, name: 'Lola', power: 40, photo: 'kodi.png', color: 'pink' },
  { id: 12, name: 'Tosh', power: 75, photo: 'robo.png', color: 'brown' },
  { id: 13, name: 'Yulduz', power: 95, photo: 'zap.png', color: 'orange' },
  { id: 14, name: 'Daryo', power: 55, photo: 'bulut.png', color: 'navy' },
  { id: 15, name: 'Olov', power: 85, photo: 'shamol.png', color: 'red' },
  { id: 16, name: 'Muz', power: 30, photo: 'kodi.png', color: 'cyan' }
];
const objL = (o) => '  { id: ' + o.id + ', name: ' + JSON.stringify(o.name) + ', power: ' + o.power + ', photo: ' + JSON.stringify(o.photo) + ', color: ' + JSON.stringify(o.color) + ' },';

// ── App.jsx: массив героев и map ─────────────────────────────────────────────
// attrs — строки атрибутов HeroCard (по строке), null — map в одну строку «<HeroCard />» (S1).
function appOf(attrs, hs) {
  const list = attrs ? ['      {heroes.map((hero) => (', '        <HeroCard'].concat(attrs.map((a) => '          ' + a), ['        />', '      ))}']) : ['      {heroes.map((hero) => <HeroCard />)}'];
  return ['import HeroCard' + FROM + '"./components/HeroCard";', '', 'const heroes = ['].concat((hs || HEROES).map(objL), ['];', '', 'function App() {', '  return (', '    <div className="heroes">'], list, ['    </div>', '  );', '}', '', EXD + 'App;']);
}
const A_NAME = 'name={hero.name}', A_POW = 'power={hero.power}', A_PH = 'photo={hero.photo}', A_KEY = 'key={hero.id}', A_COL = 'color={hero.color}';
const A3 = [A_NAME, A_POW, A_PH];
const AK = [A_KEY].concat(A3);
const AKC = AK.concat(A_COL);
// Строка атрибута в App.jsx (номер строки файла): HeroCard на строке 14, атрибуты — с 15.
const ATTR_L = 15;

// ── components/HeroCard.jsx ───────────────────────────────────────────────────
// open — открывающий тег карточки (S1: key внутри — '<div className="card" key={name}>').
const cardOf = (open) => ['function HeroCard({ name, power, photo }) {', '  return (', '    ' + (open || '<div className="card">'), '      <img src={photo} alt={name} />', '      <h3>{name}</h3>', '      <p>Kuch: {power}</p>', '      <div className="bar" style={{ width: power + "%" }}></div>', '    </div>', '  );', '}', '', EXD + 'HeroCard;'];
const KEY_IN = '<div className="card" key={name}>';
// styled-карточка: interp — что в ${ } (строка 4), attr — props тега Card (строка 9).
const SC_IMP = 'import styled' + FROM + '"styled-components";';
const scCardOf = (interp, attr) => [SC_IMP, '', 'const Card = styled.div`', '  border: 3px solid ' + interp + ';', '`;', '', 'function HeroCard({ name, power, photo, color }) {', '  return (', '    <Card ' + attr + '>', '      <img src={photo} alt={name} />', '      <h3>{name}</h3>', '      <p>Kuch: {power}</p>', '      <div className="bar" style={{ width: power + "%" }}></div>', '    </Card>', '  );', '}', '', EXD + 'HeroCard;'];
const SC_OK = '${(props) => props.$color}';
const SC_LINE = 4, CARD_LINE = 9;

// ── Проект и разбор страницы ──────────────────────────────────────────────────
const PJC = {};
// files — { 'App.jsx': [...], 'components/…': [...] }
const pjf = (files) => {
  const k = Object.keys(files).map((p) => p + '\n' + files[p].join('\n')).join('\n\u0000\n');
  if (!PJC[k]) PJC[k] = rxProject(files, AF, { pkgs: ['styled-components'] });
  return PJC[k];
};
const pj = (app, card) => pjf({ [AF]: app, [HF]: card });
const isLive = (b) => !!(b && b.ok && !b.rt && !b.overlay);
const keyWarn = (b) => !!(b && (b.warns || []).some((w) => /^Each child in a list/.test(w.text)));
const dupWarn = (b) => !!(b && (b.warns || []).some((w) => /^Encountered two children/.test(w.text)));
const anyWarn = (b) => !!(b && (b.warns || []).length);
// Карточки страницы: [{ name, power (текст p), bar (ширина style или null), cls (class), color (цвет рамки из CSS styled) }].
function cardsOf(b) {
  if (!isLive(b)) return null;
  const rows = b.dom || [];
  const out = [];
  let cur = null;
  rows.forEach((r) => {
    if (r.d === 2 && r.open) { cur = { cls: (r.attrs.find((a) => a[0] === 'class') || [])[1] || '', attr: r.attrs.filter((a) => a[0] !== 'class').map((a) => a[0]), name: '', power: '', bar: null, img: null }; out.push(cur); return; }
    if (!cur || r.d !== 3 || !r.open) return;
    if (r.open === 'h3') cur.name = r.text || '';
    else if (r.open === 'p') cur.power = r.text || '';
    else if (r.open === 'img') cur.img = (r.attrs.find((a) => a[0] === 'src') || [])[1] || null;
    else if (r.open === 'div') { const st = (r.attrs.find((a) => a[0] === 'style') || [])[1]; cur.bar = st || null; }
  });
  const dyn = b.scDyn || [];
  out.forEach((c) => {
    const nm = c.cls.split(' ').find((x) => dyn.some((d) => d.name === x));
    const d = nm ? dyn.find((x) => x.name === nm) : null;
    const m = d ? /solid\s+([^;\s]*)\s*;/.exec(d.css) : null;
    c.color = m && m[1] && (typeof rxCssOk !== 'function' || rxCssOk('border', '3px solid ' + m[1])) ? m[1] : null;
  });
  return out;
}
const names = (b) => { const cs = cardsOf(b); return cs ? cs.map((c) => c.name) : null; };

// ── S1: map рисует пустые карточки, key внутри HeroCard — предупреждение то же ──
const S1_APP = appOf(null);
const S1_OLD = cardOf();
const S1_CARD = cardOf(KEY_IN);
// ── S2: props из объекта, потом key на теге HeroCard ──
const S2_APP1 = appOf(A3);
const S2_APP2 = appOf(AK);
const CARD0 = cardOf();
const FULL = appOf(AK);

// ── S3: поле — name={¤} (R1), key={¤} (R2); скрытый прогон — шесть других героев ──
const S3_R = [
  { file: (v, hs) => appOf(['name={' + v + '}', A_POW, A_PH], hs), slot: '          name={¤}', sample: 'hero.name', w: 10, line: ATTR_L },
  { file: (v, hs) => appOf(['key={' + v + '}'].concat(A3), hs), slot: '          key={¤}', sample: 'hero.id', w: 8, line: ATTR_L }
];
const sameNames = (b, hs) => { const n = names(b); return !!n && n.length === hs.length && n.every((x, i) => x === hs[i].name); };
function s3Check(v0, r) {
  const v = clean(v0);
  if (!v) return { why: 'empty' };
  if (cyrOut(v)) return { why: 'cyr' };
  const R = S3_R[r];
  const b = pj(R.file(v), CARD0);
  const out = (why) => ({ why, b });
  if (b.overlay || (b.ok === false)) return out('syntax');
  if (r === 0) {
    if (b.rt) return out(/^Error: Objects are not valid/.test(b.rt.text) ? 'obj' : 'other');
    const ok = sameNames(b, HEROES) && sameNames(pj(R.file(v, HIDE6), CARD0), HIDE6);
    if (ok) return out('ok');
    if (/^["'`]/.test(v)) return out('quoted');
    if (v === 'name') return out('bare');
    if (/^heroes\b/.test(v)) return out('arr');
    if (v === 'hero') return out('obj');
    return out('other');
  }
  if (b.rt) return out(/is not defined/.test(b.rt.text) ? 'keyBare' : 'other');
  if (!sameNames(b, HEROES)) return out('other');
  const bh = pj(R.file(v, HIDE6), CARD0);
  if (!keyWarn(b) && !dupWarn(b) && !keyWarn(bh) && !dupWarn(bh)) return out('ok');
  if (v === 'hero') return out('wholeObj');
  if (!keyWarn(b) && !dupWarn(b)) return out('hiddenDup');
  if (dupWarn(b)) return out('fixed');
  if (/^heroes\b/.test(v)) return out('arr');
  return out('keyMiss');
}

// ── S4: предсказание (3 раунда, близнецы). Код раунда — файлы; вид — что выйдет (считает движок, kind4). ──
const S4_R = [
  { tab: AF, line: 17, a: [appOf([A_KEY, A_NAME, 'power={hero.Power}', A_PH]), CARD0], t: [FULL, CARD0], oa: ['power', 'noPower', 'white', 'warn'], ot: ['noPower', 'warn', 'power', 'white'] },
  { tab: HF, line: 3, tabT: AF, lineT: 15, a: [appOf(A3), cardOf(KEY_IN)], t: [FULL, CARD0], oa: ['clean', 'warn', 'white', 'none'], ot: ['warn', 'white', 'clean', 'none'] },
  { tab: AF, line: 8, lineT: 6, a: [appOf(AK, HEROES.concat(SHAMOL)), CARD0], t: [appOf(AK, HEROES.slice(0, 3)), CARD0], oa: ['c4', 'c5', 'white', 'none'], ot: ['c4', 'white', 'none', 'c3'] }
];
function kind4(b, r) {
  if (!isLive(b)) return 'white';
  const cs = cardsOf(b) || [];
  if (!cs.length) return 'none';
  if (r === 2) return 'c' + cs.length;
  if (r === 1) return keyWarn(b) || dupWarn(b) ? 'warn' : 'clean';
  if (keyWarn(b)) return 'warn';
  return cs.every((c) => /\d/.test(c.power)) ? 'power' : 'noPower';
}

// ── S5: показ «данные отдельно»: пятый герой, потом сила Robo ──
const S5_A = FULL;
const S5_B = appOf(AK, HEROES.concat(SHAMOL));
const S5_C = appOf(AK, [HEROES[0], Object.assign({}, HEROES[1], { power: 30 }), HEROES[2], HEROES[3], SHAMOL]);

// ── S6: показ «стиль от props»: App даёт color, HeroCard — styled с $color; без $ — color уходит в HTML ──
const S6_APP = appOf(AKC);
const S6_CARD = scCardOf(SC_OK, '$color={color}');
const S6_CARD_NO = scCardOf('${(props) => props.color}', 'color={color}');

// ── S7: поле — что в ${ } (R1), имя props у Card (R2) ──
const S7_R = [
  { file: (v) => scCardOf('${' + v + '}', '$color={color}'), slot: '  border: 3px solid ${¤};', sample: '(props) => props.$color', w: 22, line: SC_LINE },
  { file: (v) => scCardOf(SC_OK, v + '={color}'), slot: '    <Card ¤={color}>', sample: '$color', w: 8, line: CARD_LINE }
];
const colorsOk = (b, hs) => { const cs = cardsOf(b); return !!cs && cs.length === hs.length && cs.every((c, i) => c.color === hs[i].color); };
function s7Check(v0, r) {
  const v = clean(v0);
  if (!v) return { why: 'empty' };
  if (cyrOut(v)) return { why: 'cyr' };
  const R = S7_R[r];
  const b = pj(S6_APP, R.file(v));
  const out = (why) => ({ why, b });
  if (b.overlay || b.ok === false) return out('syntax');
  if (r === 0) {
    if (b.rt) {
      if (/props is not defined/.test(b.rt.text)) return out('noArrow');
      if (/\$color is not defined/.test(b.rt.text)) return out('bare');
      return out('other');
    }
    if (colorsOk(b, HEROES)) return out('ok');
    if (/props\.color\b/.test(v)) return out('noDollar');
    return out('other');
  }
  if (b.rt) return out(/style/.test(b.rt.text) ? 'style' : 'other');
  if (colorsOk(b, HEROES)) return out('ok');
  if (v === 'color') return out('noDollar');
  if (v === 'style') return out('style');
  return out('other');
}

// ── S8: найди и почини (3 раунда). Строка — номер в показанном файле; правки — новая строка целиком. ──
const S8_R = [
  { tab: AF, line: 14, files: (l) => [appOfL(14, l, A3), cardOf(KEY_IN)],
    fixes: [{ t: '        <HeroCard id={hero.id}' }, { t: '        <HeroCard key={hero.id}', ok: true }, { t: '        <HeroCard key="hero.id"' }] },
  { tab: AF, line: 16, files: (l) => [appOfL(16, l, [A_KEY, 'name={hero}', A_POW, A_PH]), CARD0],
    fixes: [{ t: '          name={hero.name}', ok: true }, { t: '          name={heroes.name}' }, { t: '          name="hero.name"' }] },
  { tab: HF, line: SC_LINE, files: (l) => [S6_APP, scLineOf(l)],
    fixes: [{ t: '  border: 3px solid ${(props) => props.color};' }, { t: '  border: 3px solid ${(props) => $color};' }, { t: '  border: 3px solid ${(props) => props.$color};', ok: true }] }
];
// Файл App с заменой строки n (если l задана) — для правок S8.
function appOfL(n, l, attrs) { const a = appOf(attrs); if (l != null) a[n - 1] = l; return a; }
function scLineOf(l) { const a = scCardOf('${props.$color}', '$color={color}'); if (l != null) a[SC_LINE - 1] = l; return a; }
S8_R.forEach((R) => {
  R.broken = R.files(null);
  R.fixes.forEach((f) => { f.files = R.files(f.t); });
});
const s8b = (fs) => pj(fs[0], fs[1]);

// ── S9: свой магазин — три предмета (id, name, price, color), key у ItemCard; скрытый прогон — четвёртый предмет ──
const ITEM_CARD = [SC_IMP, '', 'const Card = styled.div`', '  border: 3px solid ' + SC_OK + ';', '`;', '', 'function ItemCard({ name, price, color }) {', '  return (', '    <Card $color={color}>', '      <h3>{name}</h3>', '      <p>{price} tanga</p>', '    </Card>', '  );', '}', '', EXD + 'ItemCard;'];
const S9_DEF = { a1: 'id: 1, name: "Qilich", price: 50, color: "red"', a2: 'id: 2, name: "Kalit", price: 20, color: "gold"', a3: 'id: 3, name: "Sehr", price: 90, color: "purple"', k: 'item.id' };
const S9_HID = 'id: 99, name: "Sirli", price: 99, color: "teal"';
function shopOf(objs, k) {
  return ['import ItemCard' + FROM + '"./components/ItemCard";', '', 'const items = ['].concat(objs.map((o) => '  { ' + o + ' },'), ['];', '', 'function App() {', '  return (', '    <div className="shop">', '      {items.map((item) => (', '        <ItemCard', '          key={' + k + '}', '          name={item.name}', '          price={item.price}', '          color={item.color}', '        />', '      ))}', '    </div>', '  );', '}', '', EXD + 'App;']);
}
const S9_LN = { a1: 4, a2: 5, a3: 6, k: 14 };
const pjs = (objs, k) => pjf({ [AF]: shopOf(objs, k), [IF]: ITEM_CARD });
// Объект без лишних скобок и запятой в конце (ученик мог написать «{ … },»).
const objNorm = (t) => clean(t).replace(/^\{\s*/, '').replace(/\s*\}\s*,?\s*$/, '').replace(/,\s*$/, '').trim();
function s9Norm(f) { return { a1: objNorm(f.a1), a2: objNorm(f.a2), a3: objNorm(f.a3), k: clean(f.k).replace(/^\{\s*|\s*\}$/g, '') }; }
function s9Check(f0) {
  const f = s9Norm(f0);
  if (!f.a1 || !f.a2 || !f.a3 || !f.k) return { why: 'empty' };
  if ([f.a1, f.a2, f.a3, f.k].some(cyrOut)) return { why: 'cyr', f };
  const objs = [f.a1, f.a2, f.a3];
  const b = pjs(objs, f.k);
  const out = (why, chk) => ({ why, b, f, chk: chk || {} });
  if (b.overlay || b.ok === false) return out('syntax');
  if (b.rt) {
    const nd = (b.rt.text.match(/(\S+) is not defined/) || [])[1];
    const bare = nd && objs.some((o) => new RegExp(':\\s*' + nd.replace(/[$]/g, '\\$') + '\\s*(,|$)').test(o));
    if (nd && nd === f.k.trim()) return out('keyBare');
    return out(bare ? 'noQuotes' : 'crash');
  }
  const cs = cardsOf(b) || [];
  const bh = pjs(objs.concat(S9_HID), f.k);
  const csh = cardsOf(bh) || [];
  const priced = cs.length > 0 && cs.every((c) => /\d/.test(c.power));
  const colored = cs.length > 0 && cs.every((c) => !!c.color);
  const chk = { three: cs.length === 3, data: priced && colored, key: !keyWarn(b) && !dupWarn(b) && !keyWarn(bh) && !dupWarn(bh), clean: !anyWarn(b) && !anyWarn(bh) };
  if (cs.length !== 3) return out('other', chk);
  if (cs.every((c) => c.name === cs[0].name && c.power === cs[0].power)) return out('sameData', chk);
  if (keyWarn(b)) return out('noKey', chk);
  if (dupWarn(b)) return out('dupKey', chk);
  if (!priced) return out('noPrice', chk);
  if (!colored) return out(objs.every((o) => /\bcolor\s*:/.test(o)) ? 'badColor' : 'noColor', chk);
  if (keyWarn(bh) || dupWarn(bh) || csh.length !== 4) return out('hidden', chk);
  if (anyWarn(b)) return out('other', chk);
  return out('ok', chk);
}
