// =============================================================================
// ЛОГИКА УРОКА 20 «Формы в React» (без JSX и хуков React — проверяется скриптом в node). Файлы проекта (App.jsx с формой
// и components/HeroCard.jsx; лавка S9 — один App.jsx), отправка формы и печать без экрана, причины полей.
// Движок — tools/rxengine (с Урока 20: отправка формы — submit, preventDefault(), без него перезагрузка rows.reload;
// многоточие [...arr, x] — в ядре tools/jsengine).
// =============================================================================

// Строки кода со словами импорта и экспорта пишутся склейкой — иначе сборщик принимает их за импорт урока.
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const IMP = 'import { useState }' + FROM + '"react";';
const AF = 'App.jsx';
const HF = 'components/HeroCard.jsx';
const R20_CSS = '.app, .shop { display: flex; flex-direction: column; gap: 10px; max-width: 380px; font-family: Arial, sans-serif; } form { display: flex; gap: 6px; } form input { width: 96px; min-width: 0; font: 15px Arial, sans-serif; padding: 6px 8px; border: 2px solid #CBD5E1; border-radius: 8px; outline: none; } form input:focus { border-color: #FA4F28; } form button { font: 700 14px Arial, sans-serif; padding: 7px 11px; border: 0; border-radius: 9px; background: #FA4F28; color: #fff; cursor: pointer; } .list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; } .card { padding: 6px 9px; border: 2px solid #E5E7EB; border-radius: 10px; background: #fff; } .card h3 { margin: 0; font: 800 15px Arial, sans-serif; color: #1F2433; min-height: 17px; } .card p { margin: 2px 0 0; font: 13px Arial, sans-serif; color: #B45309; } .shop p { margin: 0; padding: 6px 10px; border: 2px solid #E5E7EB; border-radius: 10px; font: 700 15px Arial, sans-serif; color: #0F766E; }';
const hasCyr = (t) => rxCyr(t);
const clean = (v) => String(v || '').replace(/[‘’ʻʼ]/g, "'").replace(/[“”«»]/g, '"').trim();
const cyrOut = (v) => hasCyr(String(v).replace(/"[^"]*"|'[^']*'/g, ''));
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;

// ── Герои: App.jsx с формой и HeroCard ────────────────────────────────────────
const HC = ['function HeroCard({ name, power }) {', '  return (', '    <div className="card">', '      <h3>{name}</h3>', '      <p>Kuch: {power}</p>', '    </div>', '  );', '}', '', EXD + 'HeroCard;'];
const NH = 'const newHero = { id: heroes.length + 1, name: name, power: power };';
const PD = 'event.preventDefault();';
const SPREAD = 'setHeroes([...heroes, newHero]);';
const CLEAR = ['setName("");', 'setPower("");'];
const CHECK = ['if (name === "") {', '  return;', '}'];
// body — строки внутри handleSubmit (без отступа), form — атрибут формы.
function appOf(o) {
  const q = Object.assign({ body: [PD, NH, SPREAD], form: 'onSubmit={handleSubmit}' }, o || {});
  return [IMP, 'import HeroCard' + FROM + '"./components/HeroCard";', '', 'function App() {',
    '  const [heroes, setHeroes] = useState([', '    { id: 1, name: "Kodi", power: "90" },', '    { id: 2, name: "Robo", power: "75" },', '    { id: 3, name: "Zap", power: "60" },', '    { id: 4, name: "Lola", power: "45" },', '  ]);',
    '  const [name, setName] = useState("");', '  const [power, setPower] = useState("");', '', '  function handleSubmit(event) {']
    .concat(q.body.map((x) => '    ' + x), ['  }', '', '  return (', '    <div className="app">', '      <form ' + q.form + '>',
      '        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ism" />',
      '        <input value={power} onChange={(e) => setPower(e.target.value)} placeholder="Kuch" />',
      "        <button>Qo'shish</button>", '      </form>', '      <div className="list">',
      '        {heroes.map((hero) => <HeroCard key={hero.id} name={hero.name} power={hero.power} />)}', '      </div>', '    </div>', '  );', '}', '', EXD + 'App;']);
}
// Свёрнутый массив героев, как в VS Code: строки 6–9 прячутся, номера остаются настоящими.
function foldOf(lines) {
  const out = [], nums = [];
  lines.forEach((x, i) => {
    if (i >= 5 && i <= 9) return;
    out.push(i === 4 ? '  const [heroes, setHeroes] = useState([…]);' : x);
    nums.push(i + 1);
  });
  return { lines: out, nums };
}
const S1A_APP = appOf({ body: [NH, 'heroes.push(newHero);', 'console.log(heroes.length);'] });
const S1B_APP = appOf({ body: [PD, NH, 'heroes.push(newHero);', 'console.log(heroes.length);'] });
const S2_APP = appOf({ body: [PD, NH, 'console.log(newHero);'] });
const S3A_APP = appOf({ body: [PD, NH, 'heroes.push(newHero);', 'setHeroes(heroes);'] });
const S3B_APP = appOf({});
const S7A_APP = appOf({});
const S7B_APP = appOf({ body: [PD, NH, SPREAD].concat(CLEAR) });
const S7C_APP = appOf({ body: [PD].concat(CHECK, [NH, SPREAD], CLEAR) });
const GOOD = S7C_APP;

// ── Лавка S9: один App.jsx ────────────────────────────────────────────────────
// f — поля ученика: pd (после «event.»), chk (условие), set (в setItems), clr (строка очистки), at (атрибут формы).
const S9_ITEMS0 = '[{ id: 1, title: "Qalqon", price: "30" }]';
function shopOf(f) {
  return [IMP, '', 'function App() {', '  const [items, setItems] = useState(' + S9_ITEMS0 + ');', '  const [title, setTitle] = useState("");', '  const [price, setPrice] = useState("");', '',
    '  function handleSubmit(event) {', '    event.' + f.pd + ';', '    if (' + f.chk + ') { return; }', '    const newItem = { id: items.length + 1, title: title, price: price };', '    setItems(' + f.set + ');', '    ' + f.clr, '  }', '',
    '  return (', '    <div className="shop">', '      <form ' + f.at + '={handleSubmit}>',
    '        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Nomi" />',
    '        <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Narxi" />',
    "        <button>Qo'shish</button>", '      </form>',
    '      {items.map((item) => <p key={item.id}>{item.title}: {item.price} tanga</p>)}', '    </div>', '  );', '}', '', EXD + 'App;'];
}
const S9_LN = { pd: 9, chk: 10, set: 12, clr: 13, at: 18 };
const S9_OK = { pd: 'preventDefault()', chk: 'title === ""', set: '[...items, newItem]', clr: 'setTitle(""); setPrice("");', at: 'onSubmit' };

// ── Проект и отправка без экрана ──────────────────────────────────────────────
const PJC = {};
const pj = (lines) => {
  const k = lines.join('\n');
  if (!PJC[k]) PJC[k] = /HeroCard/.test(k) ? rxProject({ [AF]: lines, [HF]: HC }, AF) : rxProject({ [AF]: lines }, AF);
  return PJC[k];
};
const isLive = (b) => !!(b && b.ok && !b.rt && !b.overlay);
const errRows = (rows) => (rows || []).filter((w) => w.lvl === 'error');
// Форма, поля и кнопки дерева: { form: { sub, click, str }, ins: [{ ch, v }], btns }.
function scanOf(b) {
  const o = { form: null, ins: [], btns: 0 };
  const walk = (nd) => {
    if (!nd) return;
    if (nd.t === 'el') {
      const h = (n) => { const a = (nd.attrs || []).find((x) => x.name === n && x.value && typeof x.value === 'object' && x.value.hix != null); return a ? a.value.hix : null; };
      if (nd.tag === 'form') o.form = { sub: h('onSubmit'), click: h('onClick') };
      if (nd.tag === 'input') { const va = nd.attrs.find((x) => x.name === 'value'); o.ins.push({ ch: h('onChange'), v: va ? rxAttrRaw(va) : '' }); }
      if (nd.tag === 'button') o.btns += 1;
    }
    (nd.kids || []).forEach(walk);
  };
  if (isLive(b)) walk(b.tree);
  return o;
}
// Тексты списка: карточки героев (.card) или строки лавки (p внутри .shop).
function listOf(b) {
  if (!isLive(b)) return null;
  const out = [];
  let d0 = -1, t = '', cls = null;
  (b.dom || []).forEach((r) => {
    if (d0 >= 0 && r.d <= d0 && (r.open || r.end)) { out.push(t); d0 = -1; }
    const card = r.open === 'div' && (r.attrs || []).some((a) => a[0] === 'class' && a[1] === 'card');
    if (card || (r.open === 'p' && cls === 'shop')) { d0 = r.d; t = r.text || ''; return; }
    if (r.open === 'div' && (r.attrs || []).some((a) => a[0] === 'class' && a[1] === 'shop')) cls = 'shop';
    if (d0 >= 0 && r.text) t += r.text;
  });
  if (d0 >= 0) out.push(t);
  return out;
}
// Поле без value (setName() — undefined) становится неуправляемым и держит свой текст: null — «текст остался».
const fieldsOf = (b) => scanOf(b).ins.map((x) => (x.v == null ? null : String(x.v)));
// Действия: «t0:Ali» — печать в поле 0, «k0» — щелчок в поле 0, «s» — «Qo'shish» (отправка формы).
// Снимок после каждого действия: { list, ins, reload, white, rows }. Список сверяется сразу после отправки — до следующей
// буквы (push «оживает» при перерисовке от печати, П1 решения).
function formSim(lines, acts) {
  const b0 = pj(lines);
  const res = { b0, b: b0, snaps: [], rows: [], white: false, reloads: 0, syntax: !!(b0 && b0.overlay), crash: false };
  if (!isLive(b0)) { res.white = !!(b0 && b0.rt); return res; }
  let cur = b0, sess = b0.session();
  const take = (rows) => {
    rows.forEach((w) => { res.rows.push(w); if (w.lvl === 'error' && /^Uncaught /.test(w.text)) res.crash = true; });
    if (rows.reload) { res.reloads += 1; cur = b0; sess = b0.session(); return true; }
    if (rows.next) { cur = rows.next; sess = cur.session ? cur.session() : null; }
    return false;
  };
  for (const a of acts) {
    let reload = false;
    if (a === 's' || a[0] === 'k') {
      const S = scanOf(cur);
      let prev = false;
      if (S.form && S.form.click != null) { const r = cur.click(S.form.click, 'onClick', sess, undefined, true); prev = !!r.prevented; reload = take(r) || reload; }
      if (a === 's' && !cur.rt && !prev && S.form) {
        const S2 = scanOf(cur);
        if (S2.form && S2.form.sub != null) reload = take(cur.click(S2.form.sub, 'onSubmit', sess)) || reload;
        else { res.reloads += 1; cur = b0; sess = b0.session(); reload = true; }
      }
    } else {
      const ix = +a.charAt(1);
      for (const ch of a.slice(3)) {
        const inp = scanOf(cur).ins[ix];
        if (!inp || inp.ch == null) break;
        take(cur.click(inp.ch, 'onChange', sess, String(inp.v == null ? '' : inp.v) + ch));
        if (cur.rt) break;
      }
    }
    res.snaps.push({ a, list: listOf(cur), ins: fieldsOf(cur), reload, white: !!cur.rt });
    if (cur.rt) { res.white = true; break; }
  }
  res.b = cur;
  return res;
}
const TYPE = ['t0:Ali', 't1:50', 's'];
// Итог отправки: «reload» — перезагрузка, «white» — белая страница, «end» — новый в конце, «top» — сверху, «blank» —
// пустая карточка, «none» — ничего не добавилось, «lost» — старые пропали, «nested» — первая карточка пустая.
function kindOf(lines, acts) {
  const r = formSim(lines, acts || TYPE);
  if (r.syntax) return 'syntax';
  const last = r.snaps[r.snaps.length - 1];
  if (!last) return r.white ? 'white' : 'none';
  if (last.white) return 'white';
  if (last.reload) return 'reload';
  const L = last.list || [];
  const base = listOf(r.b0) || [];
  if (/^Kuch: ?$/.test(L[0]) && L[0] !== base[0]) return 'nested';
  if (L.length === base.length) return 'none';
  if (L.length < base.length) return 'lost';
  const add = L.filter((x) => base.indexOf(x) < 0);
  if (add.length === 1 && /^Kuch: ?$/.test(add[0])) return 'blank';
  if (L[0] !== base[0]) return 'top';
  return 'end';
}

// ── S4: поле в строке; проверка — курсор щёлкает в поле, печатает и жмёт «Qo'shish» ──────────────────────
const S4_R = [
  { file: (v) => appOf({ form: v + '={handleSubmit}' }), slot: '      <form ¤={handleSubmit}>', sample: 'onSubmit', w: 9, line: 22 },
  { file: (v) => appOf({ body: ['event.' + v + ';', NH, SPREAD] }), slot: '    event.¤;', sample: 'preventDefault()', w: 17, line: 15 }
];
const S4_ACTS = ['k0', 't0:Ali', 't1:50', 's'];
function s4Check(v0, r) {
  const v = clean(v0);
  if (!v) return { why: 'empty' };
  if (cyrOut(v)) return { why: 'cyr' };
  const R = S4_R[r];
  const lines = R.file(v);
  const b = pj(lines);
  if (!b || b.overlay) return { why: 'syntax', b };
  const sim = formSim(lines, S4_ACTS);
  const k = kindOf(lines, S4_ACTS);
  const out = { b, sim, kind: k };
  if (r === 0) {
    if (/^onSubmit$/.test(v) && k === 'end') return Object.assign(out, { why: 'ok' });
    if (/^onClick$/i.test(v)) return Object.assign(out, { why: 'click' });
    if (/^onsubmit$/i.test(v)) return Object.assign(out, { why: 'lower' });
    return Object.assign(out, { why: 'other' });
  }
  if (/^preventDefault\(\)$/.test(v) && k === 'end') return Object.assign(out, { why: 'ok' });
  if (/^preventDefault$/i.test(v)) return Object.assign(out, { why: 'noParens' });
  if (/^preventdefault\(\)$/i.test(v)) return Object.assign(out, { why: 'case' });
  if (/^stopPropagation\(\)?$/i.test(v)) return Object.assign(out, { why: 'stop' });
  return Object.assign(out, { why: 'other' });
}

// ── S5: setHeroes(¤) ──────────────────────────────────────────────────────────
const S5_LINE = 17;
const S5_SLOT = '    setHeroes(¤);';
const S5_SAMPLE = '[...heroes, newHero]';
const s5File = (v) => appOf({ body: [PD, NH, 'setHeroes(' + v + ');'] });
const S5_HID = ['t0:Ali', 't1:50', 's', 't0:B', 's'];
function s5Check(v0) {
  const v = clean(v0);
  if (!v) return { why: 'empty' };
  if (cyrOut(v)) return { why: 'cyr' };
  const lines = s5File(v);
  const b = pj(lines);
  if (!b || b.overlay) return { why: 'syntax', b };
  const k = kindOf(lines);
  const out = { b, kind: k, lines };
  if (/\.push\(/.test(v) && (k === 'white' || k === 'none')) return Object.assign(out, { why: 'push' });
  if (k === 'white') return Object.assign(out, { why: /^\[/.test(v) ? 'other' : 'obj' });
  if (k === 'nested') return Object.assign(out, { why: 'nested' });
  if (k === 'lost') return Object.assign(out, { why: 'onlyNew' });
  if (k === 'top') return Object.assign(out, { why: 'top' });
  if (k !== 'end') return Object.assign(out, { why: 'other' });
  // Скрытый прогон: вторая отправка — героев шесть.
  const h = formSim(lines, S5_HID);
  const L = h.snaps[h.snaps.length - 1].list || [];
  if (L.length !== 6) return Object.assign(out, { why: 'other' });
  return Object.assign(out, { why: 'ok' });
}

// ── S6: предсказание ──────────────────────────────────────────────────────────
// a — код раунда, t — близнец; acts — действия; опции — итоги kindOf (верный считает движок).
const S6_R = [
  { a: appOf({ body: [NH, SPREAD] }), t: appOf({}), acts: TYPE, oa: ['reload', 'end', 'top', 'blank'], ot: ['end', 'reload', 'none', 'top'], line: 15 },
  { a: appOf({ body: [PD, NH, 'setHeroes([newHero, ...heroes]);'] }), t: appOf({}), acts: TYPE, oa: ['end', 'top', 'reload', 'lost'], ot: ['top', 'lost', 'end', 'reload'], line: 17 },
  { a: appOf({}), t: appOf({ body: [PD].concat(CHECK, [NH, SPREAD]) }), acts: ['s'], oa: ['none', 'blank', 'reload', 'end'], ot: ['blank', 'end', 'none', 'reload'], line: 15 }
];

// ── S8: найди и почини ─────────────────────────────────────────────────────────
// broken — файл с поломкой, lines — строки, которые засчитываются, fixes — правки (t — строки на кнопке, file — файл).
const S8_R = [
  { broken: appOf({ body: [NH, SPREAD].concat(CLEAR) }), lines: [14, 15], acts: TYPE,
    fixes: [
      { t: ['function handleSubmit(event) {', '  event.preventDefault;'], file: appOf({ body: ['event.preventDefault;', NH, SPREAD].concat(CLEAR) }) },
      { t: ['function handleSubmit(event) {', '  event.preventDefault();'], file: appOf({ body: [PD, NH, SPREAD].concat(CLEAR) }), ok: true },
      { t: ['function handleSubmit(event) {', '  event.stopPropagation();'], file: appOf({ body: ['event.stopPropagation();', NH, SPREAD].concat(CLEAR) }) }
    ] },
  // Без очистки полей: setName("") перерисовало бы App и показало героя из push (живой React так и делает).
  { broken: appOf({ body: [PD, NH, 'heroes.push(newHero);', 'setHeroes(heroes);'] }), lines: [17, 18], acts: TYPE,
    fixes: [
      { t: ['setHeroes(heroes.push(newHero));'], file: appOf({ body: [PD, NH, 'setHeroes(heroes.push(newHero));'] }) },
      { t: ['heroes.push(newHero);', 'setHeroes([heroes]);'], file: appOf({ body: [PD, NH, 'heroes.push(newHero);', 'setHeroes([heroes]);'] }) },
      { t: ['setHeroes([...heroes, newHero]);'], file: appOf({ body: [PD, NH, SPREAD] }), ok: true }
    ] },
  { broken: appOf({ body: [PD, NH, SPREAD] }), lines: [17, 18], acts: TYPE, clean: true,
    fixes: [
      { t: ['setHeroes([...heroes, newHero]);', 'setName("");', 'setPower("");'], file: appOf({ body: [PD, NH, SPREAD].concat(CLEAR) }), ok: true },
      { t: ['setHeroes([...heroes, newHero]);', 'setName();', 'setPower();'], file: appOf({ body: [PD, NH, SPREAD, 'setName();', 'setPower();'] }) },
      { t: ['setHeroes([...heroes, newHero]);', 'setName("Ism");', 'setPower("Kuch");'], file: appOf({ body: [PD, NH, SPREAD, 'setName("Ism");', 'setPower("Kuch");'] }) }
    ] }
];
// Верна ли правка: отправка — героев пять, сразу после отправки; поля пустые (R3).
function s8Good(R, f) {
  const r = formSim(f.file, R.acts);
  const last = r.snaps[r.snaps.length - 1];
  if (!last || last.white || last.reload) return false;
  if ((last.list || []).length !== 5) return false;
  return !R.clean || last.ins.every((x) => x === '');
}

// ── S9: своя лавка ────────────────────────────────────────────────────────────
// Серия: два товара и одна пустая отправка; список — сразу после каждой отправки. Скрытая — другие товары.
const S9_RUN = ['t0:Qilich', 't1:50', 's', 't0:Kalit', 't1:20', 's', 's'];
// Скрыто: другие товары, пустая отправка и отправка с одной ценой (проверять нужно именно название).
const S9_HID = ['t0:Tayoq', 't1:15', 's', 's', 't1:99', 's', 't0:Uzuk', 's'];
const S9_WANT = [['Qalqon: 30 tanga', 'Qilich: 50 tanga'], ['Qalqon: 30 tanga', 'Qilich: 50 tanga', 'Kalit: 20 tanga'], ['Qalqon: 30 tanga', 'Qilich: 50 tanga', 'Kalit: 20 tanga']];
const S9_WANTH = [['Qalqon: 30 tanga', 'Tayoq: 15 tanga'], ['Qalqon: 30 tanga', 'Tayoq: 15 tanga'], ['Qalqon: 30 tanga', 'Tayoq: 15 tanga'], ['Qalqon: 30 tanga', 'Tayoq: 15 tanga', 'Uzuk: 99 tanga']];
const s9Norm = (f) => ({ pd: clean(f.pd).replace(/;\s*$/, ''), chk: clean(f.chk), set: clean(f.set).replace(/;\s*$/, ''), clr: clean(f.clr), at: clean(f.at) });
const sameL = (a, b) => !!a && a.length === b.length && a.every((x, i) => x === b[i]);
// Сверка серии: после каждой отправки список и поля; причина — первая неудача (дальше ошибки тянут друг друга).
function s9Run(lines, acts, want) {
  const r = formSim(lines, acts);
  const out = { r, reload: r.reloads > 0, white: r.white, why: null, ok: false };
  if (out.white || out.reload) return out;
  let prevL = listOf(r.b0) || [], prevW = prevL, k = 0;
  for (const s of r.snaps) {
    if (s.a !== 's') { prevL = s.list || prevL; continue; }
    const L = s.list || [], W = want[k], add = W.length > prevW.length;
    k += 1;
    if (!sameL(L, W)) {
      if (L.length < prevL.length || prevL.some((x) => L.indexOf(x) < 0)) out.why = 'lost';
      else if (add && L.length === prevL.length) out.why = 'noUpdate';
      else if (!add && L.length > prevL.length) out.why = 'emptyAdd';
      else out.why = 'order';
      break;
    }
    if (add && s.ins.some((x) => x !== '')) { out.why = 'dirty'; break; }
    prevL = L; prevW = W;
  }
  out.ok = !out.why;
  return out;
}
// Какое одно поле, заменённое образцом, чинит серию.
const S9_KEYS = ['at', 'pd', 'chk', 'set', 'clr'];
const s9Blame = (f) => S9_KEYS.find((k) => f[k] !== S9_OK[k] && s9Run(shopOf(Object.assign({}, f, { [k]: S9_OK[k] })), S9_RUN, S9_WANT).ok);
function s9Check(f0) {
  const f = s9Norm(f0);
  if (!f.pd || !f.chk || !f.set || !f.clr || !f.at) return { why: 'fill', f };
  if ([f.pd, f.chk, f.set, f.clr, f.at].some(cyrOut)) return { why: 'cyr', f };
  const lines = shopOf(f);
  const b = pj(lines);
  if (!b || b.overlay) return { why: 'syntax', f, b };
  const out = { f, b, lines };
  if (/^onClick$/i.test(f.at)) return Object.assign(out, { why: 'click' });
  const v = s9Run(lines, S9_RUN, S9_WANT);
  out.run = v;
  const live = !v.reload && !v.white;
  out.chk = { noReload: live, end: live && ['lost', 'noUpdate', 'order'].indexOf(v.why) < 0, noEmpty: live && v.why !== 'emptyAdd', clean: live && v.why !== 'dirty' };
  if (v.white) return Object.assign(out, { why: 'white' });
  if (v.reload) return Object.assign(out, { why: 'reload' });
  if (v.r.crash) { out.chk.end = false; out.chk.clean = false; return Object.assign(out, { why: 'crash' }); }
  if (v.why) {
    const bl = s9Blame(f);
    if (bl === 'chk') { if (v.why !== 'emptyAdd') out.chk.end = false; return Object.assign(out, { why: v.why === 'emptyAdd' ? 'emptyAdd' : 'chk' }); }
    if (bl === 'clr') { out.chk.clean = false; return Object.assign(out, { why: 'dirty' }); }
    return Object.assign(out, { why: v.why });
  }
  const h = s9Run(lines, S9_HID, S9_WANTH);
  if (!h.ok || h.reload || h.white) return Object.assign(out, { why: 'hidden' });
  return Object.assign(out, { why: 'ok' });
}
