// =============================================================================
// ЛОГИКА УРОКА 21 «Поиск и фильтрация» (без JSX и хуков React — проверяется скриптом в node). Файлы проекта (App.jsx
// с полем поиска и components/HeroCard.jsx; лавка S9 — один App.jsx), печать и стирание в поле без экрана, причины полей.
// Движок — tools/rxengine (поле ввода — с Урока 18; filter, includes, toLowerCase — ядро tools/jsengine).
// =============================================================================

// Строки кода со словами импорта и экспорта пишутся склейкой — иначе сборщик принимает их за импорт урока.
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const IMP = 'import { useState }' + FROM + '"react";';
const AF = 'App.jsx';
const HF = 'components/HeroCard.jsx';
const R21_CSS = '.app, .shop { display: flex; flex-direction: column; gap: 10px; max-width: 380px; font-family: Arial, sans-serif; } input { width: 200px; font: 15px Arial, sans-serif; padding: 7px 10px; border: 2px solid #CBD5E1; border-radius: 9px; outline: none; } input:focus { border-color: #FA4F28; } .list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; } .card { padding: 8px 11px; border: 2px solid #E2E8F0; border-radius: 10px; background: #fff; } .card h3 { margin: 0 0 3px; font-size: 15px; } .card p { margin: 0; font-size: 13px; color: #9A3412; } .count { margin: 0; font-size: 13px; color: #5F6470; } .empty { margin: 0; padding: 8px 11px; border-radius: 10px; background: #FEF2F2; color: #B42318; font-size: 14px; font-weight: 700; } ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; } li { padding: 7px 11px; border: 2px solid #99D5CB; border-radius: 10px; color: #0F766E; font-weight: 700; font-size: 14px; }';
const hasCyr = (t) => rxCyr(t);
const clean = (v) => String(v || '').replace(/[‘’ʻʼ]/g, "'").replace(/[“”«»]/g, '"').trim();
const cyrOut = (v) => hasCyr(String(v).replace(/"[^"]*"|'[^']*'/g, ''));
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;

// ── Герои: App.jsx с полем поиска и HeroCard ─────────────────────────────────
const HC = ['function HeroCard({ name, power }) {', '  return (', '    <div className="card">', '      <h3>{name}</h3>', '      <p>Kuch: {power}</p>', '    </div>', '  );', '}', '', EXD + 'HeroCard;'];
const HEROES = [['Kodi', 90], ['Robo', 75], ['Bulut', 60], ['Uchqun', 45]];
const HEROES2 = [['Shamol', 70], ['Zap', 55], ['Lola', 40], ['Robo', 75]];
const COND = 'hero.name.includes(query)';
const COND_LOW = 'hero.name.toLowerCase().includes(query.toLowerCase())';
const shownL = (cond) => 'const shown = heroes.filter((hero) => ' + cond + ');';
const SHOWN = shownL(COND);
const SHOWN_LOW = shownL(COND_LOW);
const COUNT = '<p className="count">Topildi: {shown.length} ta</p>';
const EMPTY = '{shown.length === 0 && <p className="empty">Hech narsa topilmadi</p>}';
const HANDLER = (last) => ['function handleSearch(e) {', '  const text = e.target.value;', '  setQuery(text);'].concat(last ? ['  ' + last] : [], ['}']);
const PUSHF = 'setHeroes(heroes.filter((hero) => hero.name.includes(text)));';
// pre — строки после useState поиска (без отступа), change — onChange поля, src — что рисует map, top / bottom — JSX над и под списком.
function appOf(o) {
  const q = { heroes: HEROES, pre: [SHOWN], change: '(e) => setQuery(e.target.value)', src: 'shown', top: [], bottom: [] };
  Object.keys(o || {}).forEach((k) => { if (o[k] !== undefined) q[k] = o[k]; });
  return [IMP, 'import HeroCard' + FROM + '"./components/HeroCard";', '', 'function App() {', '  const [heroes, setHeroes] = useState([']
    .concat(q.heroes.map((h, i) => '    { id: ' + (i + 1) + ', name: "' + h[0] + '", power: ' + h[1] + ' },'), ['  ]);', '  const [query, setQuery] = useState("");', ''])
    .concat(q.pre.map((x) => '  ' + x), ['', '  return (', '    <div className="app">', '      <input value={query} onChange={' + q.change + '} placeholder="Qidiruv" />'])
    .concat(q.top.map((x) => '      ' + x), ['      <div className="list">', '        {' + q.src + '.map((hero) => <HeroCard key={hero.id} name={hero.name} power={hero.power} />)}', '      </div>'])
    .concat(q.bottom.map((x) => '      ' + x), ['    </div>', '  );', '}', '', EXD + 'App;']);
}
// Свёрнутый массив (как в VS Code): строки с объектами и «]);» прячутся, номера остаются настоящими.
function foldOf(lines) {
  const out = [], nums = [];
  let fold = false;
  lines.forEach((x, i) => {
    if (fold) { if (/^\s*\]\);$/.test(x)) fold = false; return; }
    if (/= useState\(\[$/.test(x)) { fold = true; out.push(x + '…]);'); nums.push(i + 1); return; }
    out.push(x); nums.push(i + 1);
  });
  return { lines: out, nums };
}
const S1_APP = appOf({ pre: HANDLER(PUSHF), change: 'handleSearch', src: 'heroes' });
const GOOD1 = appOf({});
const LOW_APP = appOf({ pre: [SHOWN_LOW] });
const MSG_APP = appOf({ pre: [SHOWN_LOW], top: [COUNT], bottom: [EMPTY] });

// ── Лавка S9: один App.jsx ────────────────────────────────────────────────────
// Вещи лавки — на языке урока (19.12.2026): поиск ищет по тому, что ученик видит, поэтому данные и запросы курсора свои у
// каждого языка, а не перевод поверх страницы. Язык — RX_TR.l движка (rxLang в корне урока; в node — узбекский).
const ITEMS_L = {
  uz: [['Qilich', 50], ['Qalqon', 30], ['Kalit', 20], ['Sehrli tosh', 40], ['Tosh bolta', 35], ['Kamon', 25]],
  ru: [['Меч', 50], ['Щит', 30], ['Ключ', 20], ['Волшебный камень', 40], ['Каменный топор', 35], ['Лук', 25]],
  en: [['Sword', 50], ['Shield', 30], ['Key', 20], ['Magic stone', 40], ['Stone axe', 35], ['Bow', 25]]
};
const ITEMS2_L = {
  uz: [['Olma', 5], ['Non', 3], ['Sut', 8], ['Asal', 12], ['Olcha', 6], ['Choy', 4]],
  ru: [['Яблоко', 5], ['Хлеб', 3], ['Молоко', 8], ['Мёд', 12], ['Вишня', 6], ['Чай', 4]],
  en: [['Apple', 5], ['Bread', 3], ['Milk', 8], ['Honey', 12], ['Cherry', 6], ['Tea', 4]]
};
const rxL21 = () => (typeof RX_TR !== 'undefined' && ITEMS_L[RX_TR.l] ? RX_TR.l : 'uz');
const itemsL = () => ITEMS_L[rxL21()];
const items2L = () => ITEMS2_L[rxL21()];
// f — поля ученика: cond (условие в filter), src (что рисует map), emp (условие сообщения).
function shopOf(f, items) {
  return [IMP, '', 'function App() {', '  const [items, setItems] = useState([']
    .concat((items || itemsL()).map((h, i) => '    { id: ' + (i + 1) + ', title: "' + h[0] + '", price: ' + h[1] + ' },'), ['  ]);', '  const [query, setQuery] = useState("");',
      '  const shown = items.filter((item) => ' + f.cond + ');', '', '  return (', '    <div className="shop">',
      '      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Qidiruv" />', '      <ul>',
      '        {' + f.src + '.map((item) => <li key={item.id}>{item.title}: {item.price} tanga</li>)}', '      </ul>',
      '      {' + f.emp + ' && <p className="empty">Hech narsa topilmadi</p>}', '    </div>', '  );', '}', '', EXD + 'App;']);
}
const S9_OK = { cond: 'item.title.toLowerCase().includes(query.toLowerCase())', src: 'shown', emp: 'shown.length === 0' };
const S9_LN = { cond: 13, src: 19, emp: 21 };

// ── Проект и печать без экрана ────────────────────────────────────────────────
const PJC = {};
const pj = (lines) => {
  const k = lines.join('\n');
  if (!PJC[k]) PJC[k] = /HeroCard/.test(k) ? rxProject({ [AF]: lines, [HF]: HC }, AF) : rxProject({ [AF]: lines }, AF);
  return PJC[k];
};
const isLive = (b) => !!(b && b.ok && !b.rt && !b.overlay);
// Поле поиска: обработчик onChange и текущий текст.
function inputOf(b) {
  let o = null;
  const walk = (nd) => {
    if (!nd || o) return;
    if (nd.t === 'el' && nd.tag === 'input') {
      const ch = (nd.attrs || []).find((x) => x.name === 'onChange' && x.value && typeof x.value === 'object' && x.value.hix != null);
      const va = (nd.attrs || []).find((x) => x.name === 'value');
      o = { ch: ch ? ch.value.hix : null, v: va ? rxAttrRaw(va) : '' };
      return;
    }
    (nd.kids || []).forEach(walk);
  };
  if (isLive(b)) walk(b.tree);
  return o;
}
// Что на странице: карточки героев (.card) или строки лавки (li); сообщение (.empty) и счётчик (.count).
function pageOf(b) {
  if (!isLive(b)) return null;
  const out = { list: [], msg: false, count: null };
  let d0 = -1, t = '', kind = null;
  const flush = () => { if (kind === 'item') out.list.push(t); else if (kind === 'empty') out.msg = true; else if (kind === 'count') out.count = t; d0 = -1; kind = null; };
  (b.dom || []).forEach((r) => {
    if (d0 >= 0 && r.d <= d0 && (r.open || r.end)) flush();
    if (d0 < 0 && r.open) {
      const cl = ((r.attrs || []).find((a) => a[0] === 'class') || [])[1];
      if ((r.open === 'div' && cl === 'card') || r.open === 'li') kind = 'item';
      else if (r.open === 'p' && cl === 'empty') kind = 'empty';
      else if (r.open === 'p' && cl === 'count') kind = 'count';
      if (kind) { d0 = r.d; t = r.text || ''; return; }
    }
    if (d0 >= 0 && r.text) t += r.text;
  });
  if (d0 >= 0) flush();
  return out;
}
const names = (list) => (list || []).map((t) => t.replace(/(Kuch: \d*|: \d+ tanga)$/, ''));
// Действия: «t:Ro» — напечатать по букве, «x» — стереть всё по букве. Снимок после каждого действия:
// { a, q, list (имена), msg, count, white }.
function searchSim(lines, acts) {
  const b0 = pj(lines);
  const res = { b0, b: b0, snaps: [], rows: [], white: false, syntax: !!(b0 && b0.overlay), crash: '' };
  if (!b0 || b0.overlay) return res;
  if (b0.rt) { res.white = true; res.crash = String(b0.rt.text || b0.rt.msg || JSON.stringify(b0.rt)); return res; }
  let cur = b0, sess = b0.session();
  const put = (v) => {
    const inp = inputOf(cur);
    if (!inp || inp.ch == null) return;
    const rows = cur.click(inp.ch, 'onChange', sess, v);
    rows.forEach((w) => { res.rows.push(w); if (w.lvl === 'error' && !res.crash) res.crash = w.text; });
    if (rows.next) { cur = rows.next; sess = cur.session ? cur.session() : null; }
  };
  const val = () => { const inp = inputOf(cur); return inp && inp.v != null ? String(inp.v) : ''; };
  for (const a of acts) {
    if (a.charAt(0) === 't') { for (const ch of a.slice(2)) { put(val() + ch); if (cur.rt) break; } }
    else if (a === 'x') { let v = val(); while (v.length && !cur.rt) { v = v.slice(0, -1); put(v); } }
    const pg = pageOf(cur);
    res.snaps.push({ a, q: val(), list: pg ? names(pg.list) : null, msg: pg ? pg.msg : false, count: pg ? pg.count : null, white: !!cur.rt });
    if (cur.rt) { res.white = true; if (!res.crash) res.crash = String(cur.rt.text || ''); break; }
  }
  res.b = cur;
  return res;
}
const crashOf = (r) => {
  const b = r.b || r.b0;
  const w = ((b && b.warns) || []).concat(r.rows || []).find((x) => x.lvl === 'error' && /Uncaught|TypeError|ReferenceError/.test(x.text));
  return (w && w.text) || r.crash || '';
};
const same = (a, b) => a.length === b.length && a.every((s, i) => s.a === b[i].a && s.white === b[i].white && s.msg === b[i].msg && JSON.stringify(s.list) === JSON.stringify(b[i].list));
const pageNames = (lines) => { const pg = pageOf(pj(lines)); return pg ? names(pg.list) : null; };

// ── S4: поле в строке; проверка — печать и стирание, скрыто — другие герои и запросы ───────────────
const S4_ACTS = ['t:Ro', 'x', 't:Bu'];
const S4_HID = ['t:o', 'x', 't:Sh'];
const S4_R = [
  { file: (v, h) => appOf({ heroes: h, pre: [shownL(v)] }), slot: '  const shown = heroes.filter((hero) => ¤);', sample: COND, w: 25, line: 13 },
  { file: (v, h) => appOf({ heroes: h, src: v }), slot: '        {¤.map((hero) => <HeroCard key={hero.id} name={hero.name} power={hero.power} />)}', sample: 'shown', w: 7, line: 19 }
];
function s4Check(v0, r) {
  const v = clean(v0).replace(/;\s*$/, '');
  if (!v) return { why: 'empty' };
  if (cyrOut(v)) return { why: 'cyr' };
  const R = S4_R[r];
  const lines = R.file(v);
  const b = pj(lines);
  if (!b || b.overlay) return { why: 'syntax', b };
  const sim = searchSim(lines, S4_ACTS);
  const out = { b, sim, lines };
  const ref = searchSim(R.file(R.sample), S4_ACTS);
  const okV = !sim.white && same(sim.snaps, ref.snaps) && same(searchSim(R.file(v, HEROES2), S4_HID).snaps, searchSim(R.file(R.sample, HEROES2), S4_HID).snaps);
  if (okV) return Object.assign(out, { why: 'ok' });
  const crash = crashOf(sim);
  if (r === 0) {
    if (/^hero\.includes\(/.test(v) || /hero\.includes is not a function/.test(crash)) return Object.assign(out, { why: 'obj' });
    if (/^heroes\./.test(v)) return Object.assign(out, { why: 'arr' });
    if (/reading 'includes'/.test(crash)) return Object.assign(out, { why: 'noProp' });
    if (/^\{/.test(v)) return Object.assign(out, { why: 'noReturn' });
    if (/[=!]==?/.test(v) && !/includes/.test(v)) return Object.assign(out, { why: 'exact' });
    if (/^query(\.toLowerCase\(\))?\.includes\(/.test(v)) return Object.assign(out, { why: 'reversed' });
    if (sim.white) return Object.assign(out, { why: 'crash' });
    return Object.assign(out, { why: 'other' });
  }
  if (/^heroes$/.test(v)) return Object.assign(out, { why: 'heroes' });
  if (/^query$/.test(v) || /query\.map is not a function/.test(crash)) return Object.assign(out, { why: 'query' });
  if (sim.white) return Object.assign(out, { why: 'crash' });
  return Object.assign(out, { why: 'other2' });
}

// ── S6: предсказание; верный вариант — по настоящему прогону ──────────────────
const S6_OPT = { all: names(HEROES.map((h) => h[0] + 'Kuch: ' + h[1])), none: [], kodi: ['Kodi'], uch: ['Uchqun'], robo: ['Robo'], err: 'err' };
const S6_R = [
  { a: GOOD1, t: appOf({ pre: [shownL('hero.name === query')] }), acts: [], oa: ['all', 'none', 'kodi', 'err'], ot: ['none', 'all', 'err', 'kodi'], line: 13, why: true },
  { a: GOOD1, t: LOW_APP, acts: ['t:UCH'], oa: ['uch', 'none', 'all', 'err'], ot: ['none', 'uch', 'err', 'all'], line: 13 },
  { a: S1_APP, t: GOOD1, acts: ['t:Ro', 'x'], oa: ['all', 'robo', 'none', 'err'], ot: ['robo', 'all', 'err', 'none'], line: 16 }
];
// Итог прогона в терминах вариантов.
function kindOf(lines, acts) {
  const r = searchSim(lines, acts);
  if (r.white || r.syntax) return 'err';
  const last = r.snaps.length ? r.snaps[r.snaps.length - 1].list : pageNames(lines);
  return Object.keys(S6_OPT).find((k) => k !== 'err' && JSON.stringify(S6_OPT[k]) === JSON.stringify(last)) || 'other';
}

// ── S8: найди и почини ─────────────────────────────────────────────────────────
// broken — файл с поломкой, lines — строки, которые засчитываются, fixes — правки (t — строки на кнопке, file — файл), acts — проверка.
const S8_R = [
  { broken: appOf({ pre: HANDLER(PUSHF).concat([SHOWN]), change: 'handleSearch' }), lines: [16], acts: ['t:Ro', 'x'], ref: GOOD1,
    fixes: [
      { t: ['setQuery(text);', 'setHeroes(shown);'], file: appOf({ pre: HANDLER('setHeroes(shown);').concat([SHOWN]), change: 'handleSearch' }) },
      { t: ['setQuery(text);'], file: appOf({ pre: HANDLER(null).concat([SHOWN]), change: 'handleSearch' }), ok: true },
      { t: ['setQuery(text);', 'setHeroes(heroes.filter((hero) => hero.name === text));'], file: appOf({ pre: HANDLER('setHeroes(heroes.filter((hero) => hero.name === text));').concat([SHOWN]), change: 'handleSearch' }) }
    ] },
  { broken: appOf({ pre: [shownL('hero.name === query')] }), lines: [13], acts: ['t:Ro', 'x'], ref: GOOD1,
    fixes: [
      { t: ['(hero) => ' + COND], file: GOOD1, ok: true },
      { t: ['(hero) => query.includes(hero.name)'], file: appOf({ pre: [shownL('query.includes(hero.name)')] }) },
      { t: ['(hero) => hero.includes(query)'], file: appOf({ pre: [shownL('hero.includes(query)')] }) }
    ] },
  { broken: appOf({ pre: [shownL('hero.name.toLowerCase().includes(query)')] }), lines: [13], acts: ['t:Ro', 'x', 't:ro'], ref: LOW_APP,
    fixes: [
      { t: ['(hero) => hero.name.includes(query.toLowerCase())'], file: appOf({ pre: [shownL('hero.name.includes(query.toLowerCase())')] }) },
      { t: ['(hero) => hero.name.toLowerCase().includes(query).toLowerCase()'], file: appOf({ pre: [shownL('hero.name.toLowerCase().includes(query).toLowerCase()')] }) },
      { t: ['(hero) => ' + COND_LOW], file: LOW_APP, ok: true }
    ] }
];
const s8Good = (R, f) => { const a = searchSim(f.file, R.acts), b = searchSim(R.ref, R.acts); return !a.white && same(a.snaps, b.snaps); };

// ── S9: своя лавка ────────────────────────────────────────────────────────────
// Запросы курсора: первый — часть одного названия заглавными (регистр не важен), второй — слово двух названий.
const S9_RUN_L = { uz: ['t:QI', 'x', 't:tosh', 'x', 't:zzz', 'x'], ru: ['t:МЕЧ', 'x', 't:камен', 'x', 't:zzz', 'x'], en: ['t:SW', 'x', 't:stone', 'x', 't:zzz', 'x'] };
const S9_HID_L = { uz: ['t:OL', 'x', 't:ch', 'x', 't:xyz', 'x'], ru: ['t:ВИ', 'x', 't:мо', 'x', 't:xyz', 'x'], en: ['t:CH', 'x', 't:ey', 'x', 't:xyz', 'x'] };
const s9Run = () => S9_RUN_L[rxL21()];
const s9Hid = () => S9_HID_L[rxL21()];
const s9Norm = (f) => ({ cond: clean(f.cond).replace(/;\s*$/, ''), src: clean(f.src), emp: clean(f.emp) });
function s9Check(f0) {
  const f = s9Norm(f0);
  if (!f.cond || !f.src || !f.emp) return { why: 'fill', f };
  if ([f.cond, f.src, f.emp].some(cyrOut)) return { why: 'cyr', f };
  const lines = shopOf(f);
  const b = pj(lines);
  if (!b || b.overlay) return { why: 'syntax', f, b };
  const RUN = s9Run();
  const sim = searchSim(lines, RUN);
  const ref = searchSim(shopOf(S9_OK), RUN);
  const out = { f, b, lines, sim };
  const at = (r, a, i) => r.snaps.filter((s) => s.a === a)[i || 0];
  // Чек-лист: регистр не важен (QI находит Qilich, tosh — оба камня), стирание возвращает всё, пустой — сообщение.
  const live = !sim.white;
  const sq = (k, i) => { const s = at(sim, k, i), t = at(ref, k, i); return !!(s && t && JSON.stringify(s.list) === JSON.stringify(t.list)); };
  out.chk = {
    case: live && sq(RUN[0]) && sq(RUN[2]),
    back: live && sim.snaps.filter((s) => s.a === 'x').every((s, i) => JSON.stringify(s.list) === JSON.stringify(ref.snaps.filter((t) => t.a === 'x')[i].list)),
    msg: live && sim.snaps.length === ref.snaps.length && sim.snaps.every((s, i) => s.msg === ref.snaps[i].msg)
  };
  const crash = crashOf(sim);
  if (sim.white) {
    if (/is not a function/.test(crash) && /^(item|items|query)\.map/.test(f.src + '.map') && f.src !== 'shown') return Object.assign(out, { why: 'src' });
    if (/item\.includes is not a function/.test(crash)) return Object.assign(out, { why: 'obj' });
    if (/reading 'includes'/.test(crash)) return Object.assign(out, { why: 'arr' });
    return Object.assign(out, { why: 'white' });
  }
  if (same(sim.snaps, ref.snaps)) {
    const h = searchSim(shopOf(f, items2L()), s9Hid()), hr = searchSim(shopOf(S9_OK, items2L()), s9Hid());
    return Object.assign(out, { why: !h.white && same(h.snaps, hr.snaps) ? 'ok' : 'hidden' });
  }
  if (/^items$/.test(f.src)) return Object.assign(out, { why: 'items' });
  if (/^\{/.test(f.cond)) return Object.assign(out, { why: 'noReturn' });
  if (/[=!]==?/.test(f.cond) && !/includes/.test(f.cond)) return Object.assign(out, { why: 'exact' });
  if (/^query(\.toLowerCase\(\))?\.includes\(/.test(f.cond)) return Object.assign(out, { why: 'reversed' });
  if (!out.chk.back) return Object.assign(out, { why: 'other' });
  if (!out.chk.case) {
    // В другом регистре нашлось бы — значит, мешает регистр.
    const q0 = RUN[0].slice(2);
    const hit = ['t:' + q0.charAt(0) + q0.slice(1).toLowerCase(), 't:' + q0.toLowerCase()].some((a) => { const lo = searchSim(lines, [a]), lr = searchSim(shopOf(S9_OK), [a]); return !lo.white && JSON.stringify(lo.snaps[0].list) === JSON.stringify(lr.snaps[0].list); });
    return Object.assign(out, { why: hit ? 'case' : 'other' });
  }
  if (!out.chk.msg) {
    if (sim.snaps.some((s) => s.msg && s.list && s.list.length)) return Object.assign(out, { why: 'msgWrong' });
    return Object.assign(out, { why: 'noMsg' });
  }
  return Object.assign(out, { why: 'other' });
}

// ── S2: консоль Chrome — выражения считает ядро ───────────────────────────────
const S2_EXPR = ['"Robo".includes("Ro")', '"Bulut".includes("Ro")', '"Robo".includes("ro")'];
const replOf = (x) => { try { const tr = jsTrace(['console.log(' + x + ');'], 'console'); const it = tr.items.find((i) => i.type === 'log' || i.type === 'err'); return it ? it.text : ''; } catch (e) { return ''; } };
