// =============================================================================
// ЛОГИКА УРОКА 18 «Input и useState» (без JSX и хуков React — проверяется скриптом в node). Файл App.jsx, печать в поле без
// экрана (typeSim) и причины полей. Движок — tools/rxengine (с Урока 18 — поле ввода: onChange на каждую букву, value из
// состояния, поле без onChange не печатается, смена управляемого поля — предупреждение React).
// =============================================================================

// Строки кода со словами импорта и экспорта пишутся склейкой — иначе сборщик принимает их за импорт урока.
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const IMP = 'import { useState }' + FROM + '"react";';
const AF = 'App.jsx';
const R18_CSS = '.hero { display: flex; flex-direction: column; gap: 6px; max-width: 300px; padding: 10px 14px; border: 2px solid #E5E7EB; border-radius: 14px; font-family: Arial, sans-serif; } .hero h2 { margin: 0; font: 700 16px Arial, sans-serif; color: #1F2433; } .hero input { font: 15px Arial, sans-serif; padding: 6px 9px; border: 2px solid #CBD5E1; border-radius: 8px; outline: none; } .hero input:focus { border-color: #FA4F28; } .hero p { margin: 0; font: 700 16px Arial, sans-serif; color: #B45309; } .hero .cnt { font-weight: 400; font-size: 14px; color: #64748B; } .hero .warn { color: #DC2626; } .hero h1 { margin: 0; font: 800 24px Arial, sans-serif; color: #7B5CD6; }';
const hasCyr = (t) => rxCyr(t);
const clean = (v) => String(v || '').replace(/[‘’ʻʼ]/g, "'").replace(/[“”«»]/g, '"').trim();
const cyrOut = (v) => hasCyr(String(v).replace(/"[^"]*"|'[^']*'/g, ''));

// ── Файл App.jsx ───────────────────────────────────────────────────────────────
// st — строки состояния, fn — функция (строки, без отступа), title — заголовок, attrs — строки атрибутов поля (или строка —
// поле одной строкой), out — строки после поля.
function appOf(o) {
  const q = Object.assign({ st: ['const [name, setName] = useState("");'], fn: null, title: 'Qahramon yaratish', attrs: ['placeholder="Ism"', 'value={name}'], out: ['<p>Salom, {name}!</p>'] }, o || {});
  const inp = Array.isArray(q.attrs) ? ['      <input'].concat(q.attrs.map((a) => '        ' + a), ['      />']) : ['      ' + q.attrs];
  return [IMP, '', 'function App() {'].concat(q.st.map((x) => '  ' + x), q.fn ? [''].concat(q.fn.map((x) => '  ' + x)) : [],
    ['', '  return (', '    <div className="hero">', '      <h2>' + q.title + '</h2>'], inp, q.out.map((x) => '      ' + x), ['    </div>', '  );', '}', '', EXD + 'App;']);
}
const lnOf = (lines, s) => lines.findIndex((x) => x.indexOf(s) >= 0) + 1;
const HC = (body) => ['function handleChange(event) {', '  ' + (body || 'setName(event.target.value);'), '}'];
const A_ON = 'onChange={handleChange}';
const A_ARROW = 'onChange={(e) => setName(e.target.value)}';
const S1_APP = appOf({});
const S2_APP = appOf({ fn: HC(), attrs: ['placeholder="Ism"', 'value={name}', A_ON] });
const S4_APP = appOf({ attrs: ['placeholder="Ism"', 'value={name}', A_ARROW] });
const S6_APP = appOf({ attrs: ['placeholder="Ism"', 'value={name}', A_ARROW], out: ['<p>Salom, {name}!</p>', '<p className="cnt">{name.length} / 12</p>', '{name.length > 12 && <p className="warn">Juda uzun!</p>}'] });

// ── Проект и печать без экрана ────────────────────────────────────────────────
const PJC = {};
const pj = (lines) => { const k = lines.join('\n'); if (!PJC[k]) PJC[k] = rxProject({ [AF]: lines }, AF); return PJC[k]; };
const isLive = (b) => !!(b && b.ok && !b.rt && !b.overlay);
// Первое поле дерева: значение (null — неуправляемое) и обработчик onChange / onInput.
function inOf(b) {
  let r = null;
  const walk = (nd) => {
    if (!nd || r) return;
    if (nd.t === 'el' && nd.tag === 'input') {
      const va = nd.attrs.find((a) => a.name === 'value');
      const v = va ? rxAttrRaw(va) : undefined;
      const h = nd.attrs.find((a) => (a.name === 'onChange' || a.name === 'onInput') && a.value && typeof a.value === 'object' && a.value.hix != null);
      r = { val: v === undefined || v === null ? null : String(v), h: h ? { hix: h.value.hix, type: h.name } : null };
      return;
    }
    (nd.kids || []).forEach(walk);
  };
  if (isLive(b)) walk(b.tree);
  return r;
}
// Тексты страницы (кроме заголовка h2) из строк Elements.
const textsOf = (b) => (isLive(b) ? (b.dom || []).filter((r) => r.open && r.open !== 'h2' && r.text != null && String(r.text).trim()).map((r) => String(r.text)) : []);
const errRows = (rows) => (rows || []).filter((w) => w.lvl === 'error');
// Печать text по букве: что в поле (как DOM), последняя сборка, строки консоли печати, сколько раз перерисовано.
function typeSim(lines, text) {
  const b0 = pj(lines);
  if (!isLive(b0)) return { b0, b: b0, white: true, field: '', rows: [], renders: 0, n: 0 };
  let cur = b0, sess = cur.session ? cur.session() : null, rows = [], renders = 0, n = 0;
  const i0 = inOf(cur);
  let dom = i0 && i0.val != null ? i0.val : '';
  for (const ch of String(text)) {
    dom += ch;
    const io = inOf(cur);
    if (!io) break;
    if (!io.h) { if (io.val != null) dom = io.val; continue; }
    n += 1;
    const rs = cur.click(io.h.hix, io.h.type, sess, dom);
    rs.forEach((w) => { if (!w.once || !rows.some((x) => x.once === w.once)) rows.push(w); });
    if (rs.next) {
      cur = rs.next; renders += 1; sess = cur.session ? cur.session() : null;
      if (!isLive(cur)) return { b0, b: cur, white: true, field: dom, rows, renders, n };
    }
    const io2 = inOf(cur);
    if (io2 && io2.val != null) dom = io2.val;
  }
  return { b0, b: cur, white: false, field: dom, rows, renders, n, texts: textsOf(cur) };
}
const warnsOf = (b) => errRows(b && b.warns);
const greetOf = (r) => ((r.texts || []).find((t) => /^Salom/.test(t)) || '');

// ── S3: поле ───────────────────────────────────────────────────────────────────
// R1 — атрибут обработчика целиком (строка 16), R2 — что отдать setName (строка 7). Проверка — «Ali» и скрытое «Zarina».
const S3_R = [
  { file: (v) => appOf({ fn: HC(), attrs: ['placeholder="Ism"', 'value={name}', v] }), slot: '        ¤', sample: A_ON, w: 22, line: 16, text: 'Ali' },
  { file: (v) => appOf({ fn: HC('setName(' + v + ');'), attrs: ['placeholder="Ism"', 'value={name}', A_ON] }), slot: '    setName(¤);', sample: 'event.target.value', w: 18, line: 7, text: 'Ali' }
];
const okTyped = (r, text) => !r.white && r.field === text && greetOf(r) === 'Salom, ' + text + '!' && !warnsOf(r.b0).length && !errRows(r.rows).length;
function s3Check(v0, k) {
  const v = clean(v0);
  if (!v) return { why: 'empty' };
  if (cyrOut(v)) return { why: 'cyr' };
  const R = S3_R[k];
  const lines = R.file(v);
  const r = typeSim(lines, R.text);
  const out = (why) => ({ why, b: r.b0, sim: r, v });
  if (r.b0.overlay || r.b0.ok === false) return out('syntax');
  if (k === 0) {
    const nm = (v.match(/^([A-Za-z]+)\s*=/) || [])[1] || '';
    if (r.white) return out(/reading 'target'/.test(r.b.rt ? r.b.rt.text : '') ? 'called' : 'other');
    if (nm && nm !== 'onChange' && nm !== 'onInput' && nm.toLowerCase() === 'onchange') return out('lower');
    if (/^on\w+\s*=\s*["']/.test(v)) return out('quoted');
    if (okTyped(r, R.text) && okTyped(typeSim(lines, 'Zarina'), 'Zarina')) return out(nm === 'onInput' ? 'okInput' : 'ok');
    if (r.field === '') return out('frozen');
    return out('other');
  }
  const ok1 = okTyped(r, R.text);
  if (ok1 && okTyped(typeSim(lines, 'Zarina'), 'Zarina')) return out('ok');
  if (ok1) return out('byHand');
  if (r.white) {
    const t = r.b.rt ? r.b.rt.text : '';
    if (/HTMLInputElement/.test(t)) return out('noValue');
    if (/_reactName/.test(t)) return out('wholeEv');
    return out('other');
  }
  if (errRows(r.rows).some((w) => /e is not defined/.test(w.text))) return out('eName');
  if (r.rows.some((w) => w.once === 'cu')) return out('noTarget');
  if (r.field === '' && /^name$/.test(v)) return out('same');
  return out('other');
}

// ── S5: предсказание ───────────────────────────────────────────────────────────
// key — что видно: R1 — что в поле при открытии; R2 — число после печати; R3 — как ведёт себя поле при печати.
const S5_R = [
  { a: appOf({ st: ['const [name, setName] = useState("Kodi");'], attrs: ['value={name}', A_ARROW] }), t: appOf({ st: ['const [name, setName] = useState("Robo");'], attrs: ['value={name}', A_ARROW] }),
    oa: ['kodi', 'empty', 'name', 'white'], ot: ['empty', 'robo', 'white', 'name'], text: '', line: 4 },
  { a: appOf({ attrs: ['value={name}', A_ARROW], out: ['<p>{name.length}</p>'] }), t: appOf({ attrs: ['value={name}', A_ARROW], out: ['<p>{name.length}</p>'] }),
    oa: ['n3', 'ali', 'n0', 'white'], ot: ['n0', 'robo', 'n4', 'white'], text: 'Ali', textT: 'Robo', line: 12 },
  { a: appOf({ attrs: ['placeholder="Ism"', 'value={name}'] }), t: appOf({ attrs: ['placeholder="Ism"', A_ARROW] }),
    oa: ['works', 'frozen', 'half', 'white'], ot: ['frozen', 'white', 'works', 'half'], text: 'Ali', line: 11, lineT: 11 }
];
function kind5(lines, k, text) {
  if (k === 0) { const b = pj(lines); if (!isLive(b)) return 'white'; const io = inOf(b); const v = io && io.val != null ? io.val : ''; return v === '' ? 'empty' : v === 'name' ? 'name' : v.toLowerCase(); }
  const r = typeSim(lines, text);
  if (r.white) return 'white';
  if (k === 1) { const t = (r.texts || [])[0]; return /^\d+$/.test(t || '') ? 'n' + t : (t || '').toLowerCase(); }
  if (r.field === '') return 'frozen';
  return greetOf(r) === 'Salom, ' + text + '!' ? 'works' : 'half';
}

// ── S7: сборка «Laqab» ─────────────────────────────────────────────────────────
const NICK = {
  state: 'const [nick, setNick] = useState("");',
  value: 'value={nick}',
  change: 'onChange={(e) => setNick(e.target.value)}',
  out: '<p>Laqab: {nick}</p>'
};
const S7_ORDER = ['state', 'value', 'change', 'out'];
const S7_P = [
  { id: 'change', t: NICK.change },
  { id: 'quoted', t: 'value="nick"', bad: 'quoted', at: 'value' },
  { id: 'out', t: NICK.out },
  { id: 'badStart', t: 'const [nick, setNick] = useState(nick);', bad: 'badStart', at: 'state' },
  { id: 'state', t: NICK.state },
  { id: 'called', t: 'onChange={setNick(e.target.value)}', bad: 'called', at: 'change' },
  { id: 'value', t: NICK.value }
];
// Файл по поставленным кусочкам (пустое место — пустая строка); номера строк мест — S7_LN.
const nickOf = (f) => [IMP, '', 'function App() {', f.state ? '  ' + f.state : '', '', '  return (', '    <div className="hero">', '      <h2>Laqab</h2>', '      <input', f.value ? '        ' + f.value : '', f.change ? '        ' + f.change : '', '      />', f.out ? '      ' + f.out : '', '    </div>', '  );', '}', '', EXD + 'App;'];
const S7_LN = { state: 4, value: 10, change: 11, out: 13 };
const s7Lines = (k) => { const f = {}; S7_ORDER.slice(0, k).forEach((id) => { f[id] = NICK[id]; }); return nickOf(f); };
// Неверный кусочек на своём месте: файл с ним (чтобы показать, что выйдет).
const s7Bad = (k, pc) => { const f = {}; S7_ORDER.slice(0, k).forEach((id) => { f[id] = NICK[id]; }); f[pc.at] = pc.t; return nickOf(f); };

// ── S8: найди и почини ─────────────────────────────────────────────────────────
// Поле одной строкой (строка 9); R3 — два состояния, строка вывода — 10.
const oneOf = (input, out, st, title) => [IMP, '', 'function App() {'].concat((st || ['const [name, setName] = useState("");']).map((x) => '  ' + x),
  ['', '  return (', '    <div className="hero">', '      <h2>' + (title || 'Qahramon yaratish') + '</h2>', '      ' + input, '      ' + (out || '<p>Salom, {name}!</p>'), '    </div>', '  );', '}', '', EXD + 'App;']);
const ST2 = ['const [name, setName] = useState("");', 'const [nick, setNick] = useState("");'];
const S8_IN = '<input value={name} onChange={(e) => setName(e.target.value)} />';
const S8_R = [
  { line: 9, broken: oneOf('<input value={name} />'),
    fixes: [
      { t: '<input value={name} onChange={setName(e.target.value)} />' },
      { t: S8_IN, ok: true },
      { t: '<input value="name" onChange={(e) => setName(e.target.value)} />' }
    ] },
  { line: 9, broken: oneOf('<input value={name} onChange={(e) => setName(e.value)} />'),
    fixes: [
      { t: '<input value={name} onChange={(e) => setName(e.target)} />' },
      { t: '<input value={name} onChange={(e) => setName(name)} />' },
      { t: S8_IN, ok: true }
    ] },
  { line: 11, broken: oneOf(S8_IN, '<p>Laqab: {nick}</p>', ST2, 'Laqab'),
    fixes: [
      { t: '<p>Laqab: {name}</p>', ok: true },
      { t: '<p>Laqab: name</p>' },
      { t: '<p>Laqab: {nick.name}</p>' }
    ] }
];
S8_R.forEach((R, i) => {
  R.fixes.forEach((f) => {
    const base = R.broken.slice();
    base[R.line - 1] = '      ' + f.t;
    f.file = base;
  });
  R.st = i === 2 ? ST2 : null;
});

// ── S9: своё поле ─────────────────────────────────────────────────────────────
// Карточки: game — поле и вывод; shior — поле и большой заголовок; parol — поле пароля и подсказка по длине.
const S9_CARDS = [
  { k: 'game', title: "Sevimli o'yin", type: null, t1: 'Minecraft', t2: 'Futbol', sample: ['const [game, setGame] = useState("");', 'value={game}', 'onChange={(e) => setGame(e.target.value)}', "<p>Mening o'yinim: {game}</p>"] },
  { k: 'shior', title: 'Shior', type: null, t1: 'Oldinga!', t2: "Biz zo'rmiz", sample: ['const [shior, setShior] = useState("");', 'value={shior}', 'onChange={(e) => setShior(e.target.value)}', '<h1>{shior}</h1>'] },
  { k: 'parol', title: 'Parol', type: 'type="password"', t1: 'abc', t2: 'abcdefg', sample: ['const [pass, setPass] = useState("");', 'value={pass}', 'onChange={(e) => setPass(e.target.value)}', '{pass.length < 6 && <p>Kamida 6 ta belgi</p>}'] }
];
const S9_LN = { a: 4, b: 10, c: 11, d: 13 };
const S9_LN_P = { a: 4, b: 11, c: 12, d: 14 };
const s9Ln = (cd) => (cd.type ? S9_LN_P : S9_LN);
const s9Of = (cd, f) => [IMP, '', 'function App() {', '  ' + f.a, '', '  return (', '    <div className="hero">', '      <h2>' + cd.title + '</h2>', '      <input']
  .concat(cd.type ? ['        ' + cd.type] : [], ['        ' + f.b, '        ' + f.c, '      />', '      ' + f.d, '    </div>', '  );', '}', '', EXD + 'App;']);
const s9Norm = (f) => ({ a: clean(f.a).replace(/;?\s*$/, ';').replace(/^;$/, ''), b: clean(f.b), c: clean(f.c), d: clean(f.d) });
function s9Check(cd, f0) {
  const f = s9Norm(f0);
  if (!f.a || !f.b || !f.c || !f.d) return { why: 'empty', f };
  if ([f.a, f.b, f.c, f.d].some(cyrOut)) return { why: 'cyr', f };
  const lines = s9Of(cd, f);
  const r1 = typeSim(lines, cd.t1);
  const out = (why, chk) => ({ why, b: r1.b0, sim: r1, f, chk: chk || {} });
  if (r1.b0.overlay || r1.b0.ok === false) return out('syntax');
  if (r1.b0.rt || r1.white) return out('crash');
  const r2 = typeSim(lines, cd.t2);
  const typed = r1.field === cd.t1 && r2.field === cd.t2;
  const clean0 = !warnsOf(r1.b0).length && !errRows(r1.rows).length && !errRows(r2.rows).length;
  let shown;
  if (cd.k === 'parol') {
    const t0 = textsOf(r1.b0), ta = r1.texts || [], tb = r2.texts || [];
    shown = ta.length > tb.length && t0.length === ta.length;
  } else shown = (r1.texts || []).some((t) => t.indexOf(cd.t1) >= 0) && (r2.texts || []).some((t) => t.indexOf(cd.t2) >= 0);
  const chk = { typed, shown, clean: clean0 };
  if (!typed) return out(r1.field === '' || r2.field === '' ? 'frozen' : 'other', chk);
  if (!shown) return out(cd.k === 'parol' ? 'hint' : 'notShown', chk);
  if (!clean0) return out('warn', chk);
  return out('ok', chk);
}
