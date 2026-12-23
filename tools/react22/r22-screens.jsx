// =============================================================================
// ЭКРАНЫ УРОКА 22 «React Router — часть 1». Проект «Kodi Run» — движок курса (rxProject): main.jsx, App.jsx и pages/; в окне
// Chrome адресная строка настоящая: набранный адрес и <a href> загружают страницу заново (белая вспышка, состояние с нуля),
// Link меняет адрес без перезагрузки. Курсор показа (tools/mysh) набирает адрес, жмёт ссылки и «+20»; кнопки урока не жмёт.
// Логика — r22-logic.jsx.
// =============================================================================

// Проект по тем же файлам — тот же объект: иначе окно Chrome на каждой перерисовке экрана получает новый проект и
// возвращается на «/» (переходы курсора пропадают).
const PJ = new Map();
const projC = (app, o) => {
  const k = app.join('\n') + '\u0001' + JSON.stringify(o || {});
  let b = PJ.get(k);
  if (!b) { if (PJ.size > 80) PJ.clear(); b = projOf(app, o); PJ.set(k, b); }
  return b;
};
// ── Курсор показа: адрес, ссылки, кнопка ─────────────────────────────────────
const ADDR = '.rx-addr';
const setVal = (el, v) => {
  const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  set.call(el, v);
  el.dispatchEvent(new Event('input', { bubbles: true }));
};
const SPD = { n: { mv: 750, gap: 320, step: 110 }, f: { mv: 420, gap: 180, step: 60 } };
const actMs = (a, s) => (a.indexOf('a:') === 0 ? 150 + s.mv + s.gap + (a.length - 2) * s.step + 400 : 150 + s.mv + s.gap + 500);
const durOf = (acts, fast) => acts.reduce((t, a) => t + actMs(a, fast ? SPD.f : SPD.n), 0);
function useActor(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const q = (s) => root.current && root.current.querySelector(s);
  // Ссылка по тексту (k:) или по адресу (h:) — селектор для курсора: n-я ссылка меню.
  const linkSel = (a) => {
    const all = root.current ? [...root.current.querySelectorAll('.rx-pg a')] : [];
    const i = all.findIndex((x) => (a.indexOf('k:') === 0 ? x.textContent.trim() === rxTr(a.slice(2)) : x.getAttribute('href') === a.slice(2)));
    if (i < 0) return null;
    const el = all[i];
    const sibs = [...el.parentNode.children].filter((x) => x.tagName === 'A');
    return { el, sel: '.rx-pg ' + (el.parentNode.tagName === 'NAV' ? 'nav ' : '') + 'a:nth-of-type(' + (sibs.indexOf(el) + 1) + ')' };
  };
  // «a:/shop» — набрать адрес и Enter; «k:Do'kon» / «h:/shop» — нажать ссылку; «b» — кнопка «+20».
  const one = (a, s, done) => {
    let t = 150;
    if (a.indexOf('a:') === 0) {
      later(t, () => M.go(ADDR, 0.55, 0.5)); t += s.mv;
      later(t, () => { M.click(); const el = q(ADDR); if (el) { el.focus({ preventScroll: true }); setVal(el, 'localhost:5173'); } }); t += s.gap;
      const path = a.slice(2);
      for (let i = 1; i <= path.length; i++) { const k = i; later(t, () => { const el = q(ADDR); if (el) setVal(el, 'localhost:5173' + path.slice(0, k)); }); t += s.step; }
      later(t + 150, () => { const el = q(ADDR); if (el) el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); });
      t += 400;
    } else {
      const L = a === 'b' ? { sel: '.rx-pg nav button', el: null } : linkSel(a);
      if (L) {
        later(t, () => M.go(L.sel, 0.5, 0.55, { hand: true })); t += s.mv;
        later(t, () => { M.click(); const el = a === 'b' ? q(L.sel) : L.el; if (el) el.click(); }); t += s.gap + 500;
      }
    }
    later(t, done);
  };
  const run = (acts, after, fast) => {
    const s = fast ? SPD.f : SPD.n;
    const step = (k) => { if (k >= acts.length) { M.hide(); if (after) after(); return; } one(acts[k], s, () => step(k + 1)); };
    step(0);
  };
  return { later, run };
}
function useLineInView(root, n) {
  useEffect(() => {
    const box = root.current && root.current.querySelector('.r22-ed .rx-vs-code');
    if (!box || !n) return;
    const el = [...box.querySelectorAll('.rx-ln')].find((x) => { const no = x.querySelector('.rx-no'); return no && +no.textContent === n; });
    if (!el) return;
    const bt = box.getBoundingClientRect(), et = el.getBoundingClientRect();
    if (et.bottom > bt.bottom - 6) box.scrollTop += et.bottom - bt.bottom + 28;
    else if (et.top < bt.top + 4) box.scrollTop -= bt.top - et.top + 12;
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
}
function useSince() {
  const t0 = useRef(Date.now());
  return (ms) => Math.max(0, ms * ms1() - (Date.now() - t0.current));
}
// Терминал VS Code (как в Уроках 9 и 11).
const PROMPT = '~/Desktop/kodi-run $';
function R22Term({ lines }) {
  const body = useRef(null);
  useEffect(() => { const el = body.current; if (el) el.scrollTop = el.scrollHeight; }, [lines.length]);
  return (
    <div className="r9-term r9-term-sm r22-term" translate="no">
      <div className="r9-term-h">
        <span className="r9-term-lab">TERMINAL</span>
        <div className="r9-term-tabs"><span className="r9-term-tab is-on"><svg viewBox="0 0 16 16" className="r9-term-ico" aria-hidden="true"><path d="M2 3l5 5-5 5M8 13h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>bash</span></div>
      </div>
      <div className="r9-term-body" ref={body}>
        {lines.map((l, i) => <div key={i} className={'r9-tl' + (l.c ? ' is-' + l.c : '')}>{l.p ? <span className="r9-tp">{l.p}</span> : null}{l.t || ' '}</div>)}
      </div>
    </div>
  );
}
// npm install react-router в проекте курса (react-icons и styled-components уже стоят): 3 пакета — react-router 8.5.4 и две
// его зависимости (сверено с живым npm 16.12.2026).
const NPM_RR = [{ t: '' }, { t: 'added 3 packages, and audited 78 packages in 2s' }, { t: '' }, { t: '14 packages are looking for funding' }, { t: '  run `npm fund` for details', c: 'd' }, { t: '' }, { t: 'found 0 vulnerabilities', c: 'g' }];
const PKG = (rr) => ['{', '  "name": "kodi-run",', '  "private": true,', '  "version": "0.0.0",', '  "type": "module",', '  "dependencies": {', '    "react": "^19.3.1",', '    "react-dom": "^19.3.1",', '    "react-icons": "^5.7.0",'].concat(rr ? ['    "react-router": "^8.5.4",'] : [], ['    "styled-components": "^6.7.0"', '  }', '}']);
const FILES0 = ['main.jsx', 'App.jsx', 'App.css', 'index.css'];
const FILES1 = FILES0.concat(['pages/Home.jsx', 'pages/Shop.jsx', 'pages/Profile.jsx']);

// Окно кода (вкладки файлов) и окно Chrome с адресной строкой.
function R22Duo({ files, tab, onTab, ed, b, bkey, under, side, cls, croot, addr, tab0, quiet, flash, onPress, path, children }) {
  const own = useRef(null);
  const root = croot || own;
  const first = tab0 || 'console';
  const [dt, setDt] = useState(first);
  useEffect(() => { setDt(b && (b.rt || b.overlay) ? 'console' : first); }, [bkey, b]); // eslint-disable-line react-hooks/exhaustive-deps
  const onEv = (rows, h, next) => {
    if (rows.some((x) => x.lvl === 'error') || (next && next.rt)) setDt('console');
    if (onPress) onPress({ rows, next, h });
  };
  const e2 = ed || {};
  useLineInView(root, Math.max(0, ...[].concat(e2.add || [], e2.hl || [])));
  const names = Object.keys(files);
  const cur = tab || names[0];
  return (
    <div className={'kz-scene r3-duo r12-duo r22-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        <RxEditor code={files[cur]} tabs={names} cur={cur} onTab={onTab} path={path ? path(cur) : undefined} {...e2} cls={'r4-tight r22-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')}>
        <RxChrome key={bkey} b={b} css={R22_CSS} dev devTab={dt} onDevTab={setDt} react flash={flash} onEv={onEv} cls="r12-br" empty={!b} addr={addr || { can: false }} />
        {side || null}
      </div>
      {children}
    </div>
  );
}
const filePath = (t) => (t === 'shop.html' || t === 'package.json' ? t : 'src › ' + t.split('/').join(' › '));
const CheckRow = ({ can, onCheck, sample, show }) => {
  const pick = usePick();
  return (
    <div className="r3-save">
      <button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!can} onClick={onCheck}>{pick(UI.check)}</button>
      <span className="r3-kbd"><kbd>Enter</kbd></span>
      {show ? <span className="r5-sample" translate="no">{[].concat(sample).map((t, i) => <span key={i} className="r18-sl"><RxLine t={t} /></span>)}</span> : null}
    </div>
  );
};
const fieldOf = (o) => (
  <input ref={o.inRef} className={'rx-in' + (o.bad ? ' is-bad' : '')} value={o.val} disabled={!o.can} placeholder={o.ph || ''} size={Math.max(o.w || 6, o.val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={o.label || 'code'} data-v={o.dv || 'in'}
    onChange={(e) => o.set(e.target.value.slice(0, 100))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); o.enter(); } }} />
);

// =============================================================================
// S1. КРЮЧОК — всё одной лентой; Коди положил shop.html рядом с index.html (внутри <Shop />). Ученик сам набирает адрес
// shop.html — страница пустая (Vite отдаёт файл как есть, React его не знает). Загадка: на каждую страницу — свой HTML-файл?
// =============================================================================
const S1_FILES = { 'App.jsx': RIBBON, 'shop.html': SHOP_HTML };
const S1_B = projC(RIBBON, { main: MAIN0, statics: ['shop.html'] });
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const [tab, setTab] = useState('shop.html');
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }, { text: c.say[1], pose: 'think' }]);
  const canTap = useCanAnswer(spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const onPress = ({ next, h }) => {
    if (st === 2 || !h || !h.reload) return;
    if (!next || !next.statik) { if (st === 0) setSt(1); return; }
    setSt(2);
    tm.current = setTimeout(() => {
      put({ done: true }); sfx('soft', true);
      log({ screenId: 's1', type: 'hook-html-page', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
      sayNow(c.say[2], 'think');
    }, 700 * ms1());
  };
  const canGo = useAdvanceGate(solved || st === 2, spoken);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={st === 2 ? c.askDone : st === 1 ? c.hint : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={st === 2 ? c.askDone : c.ask} />
        <R22Duo files={S1_FILES} tab={tab} onTab={setTab} path={filePath} b={S1_B} bkey="s1" cls={'r22-s1' + (canTap && st < 2 ? ' is-try' : '')} quiet
          addr={{ can: canTap && st < 2 }} onPress={onPress} ed={{ hl: tab === 'shop.html' ? [1] : [9, 10, 11] }} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «Установка» — в терминале npm install react-router (3 пакета), в package.json новая строка; потом папка pages
// с тремя страницами-компонентами (Home, Shop, Profile).
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [inst, setInst] = useState(solved ? 2 : 0);
  const [st, setSt] = useState(solved ? 2 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1400, () => { sfx('pop', true); setInst(1); }], [3200, () => { sfx('ok', true); setInst(2); }]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setInst(2), wait: 400 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => { sfx('pop', true); setSt(2); }, wait: 600 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const term = [{ p: PROMPT, t: inst ? ' npm install react-router' : '' }].concat(inst >= 2 ? NPM_RR.concat([{ p: PROMPT, t: '' }]) : []);
  const files = st >= 2 ? { 'pages/Shop.jsx': SHOP, 'pages/Home.jsx': HOME, 'pages/Profile.jsx': PROFILE } : { 'package.json': PKG(inst >= 2) };
  const ed = st >= 2 ? { hl: [1, SHOP.length], add: solved ? [] : [1, SHOP.length] } : { add: inst >= 2 && !solved ? [10] : [], hl: inst >= 2 ? [10] : [] };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo r22-duo r22-s2">
          <div className="r3-col r12-c">
            <RxEditor code={files[Object.keys(files)[0]]} tabs={Object.keys(files)} cur={Object.keys(files)[0]} path={filePath(Object.keys(files)[0])} cls="r4-tight r22-ed" {...ed} />
            {st < 2 ? <R22Term lines={term} /> : null}
          </div>
          <div className="r12-right r22-files">
            <RxFiles files={st >= 2 ? FILES1 : FILES0} cur={st >= 2 ? 'pages/Shop.jsx' : null} add={st >= 2 && !solved ? ['pages', 'pages/Home.jsx', 'pages/Shop.jsx', 'pages/Profile.jsx'] : []} hl={st >= 2 ? ['pages/Home.jsx', 'pages/Shop.jsx', 'pages/Profile.jsx'] : []} />
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «Routes и Route» — main.jsx: App внутри BrowserRouter; App.jsx: Routes и три Route. Курсор набирает адрес /shop,
// потом /profile — страница меняется, в Components живёт нужный компонент (разгадка: HTML-файл один).
// =============================================================================
const S3_FILES = { 'main.jsx': MAINR, 'App.jsx': APP_R };
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [tab, setTab] = useState(solved ? 'App.jsx' : 'main.jsx');
  const [ph, setPh] = useState(solved ? 2 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const left = useSince();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[3600, () => setTab('App.jsx')]]);
  const GO = ['a:/shop', 'a:/profile'];
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setTab('App.jsx'); setPh(1); }, get wait() { return left(3600) + 300; } },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => A.run(GO), wait: durOf(GO) + 500 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => { setPh(2); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const [loc, setLoc] = useState('/');
  const hl = tab === 'main.jsx' ? [3, 8, 9, 10] : ph >= 1 ? [lnOf(APP_R, 'path="' + loc + '"')].filter(Boolean) : [10, 14];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R22Duo files={S3_FILES} tab={tab} onTab={solved || demo.done ? setTab : undefined} b={projC(APP_R)} bkey="s3" croot={root} cls="r22-s3 ms-root" quiet tab0="components" addr={{ can: true }} ed={{ hl }}
          onPress={({ next }) => { if (next) setLoc(next.loc || '/'); }}>
          {M.el}
        </R22Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОЛЕ — R1 <Route path="/shop" element={¤} /> → <Shop /> (bare, str, lower, other, crash); R2 path={¤} → "/profile"
// (noQuotes, file, html, other2; "profile" без «/» — засчитано с пометкой). Проверка — курсор набирает адрес.
// =============================================================================
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal2] = useState(solved ? S4_R[1].sample : '');
  const [res, setRes] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S4_R[r];
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const r0 = s4Check(v, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (r0.why === 'cyr' || r0.why === 'noQuotes') { T.miss(c.no[r0.why], sayNow); return; }
    setRes(r0); setStamp((k) => k + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok' && r0.why !== 'okSlash') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      const say1 = r0.why === 'okSlash' ? c.no.okSlash : c.ok;
      sayNow(say1, 'cheer');
      if (r === 0) {
        A.later(3000, () => { setR(1); setVal2(''); setRes(null); setOk(false); setStamp((k) => k + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's4', 'gap-route', { answer: v }));
      }
    };
    if (r0.b.overlay) { fin(); return; }
    setBusy(true);
    A.later(500, () => A.run(['a:' + R.go], fin, true));
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: c.ph[r], enter: check, set: (v) => { setVal2(v); if (T.msg) T.setMsg(null); } });
  const code = ok || busy ? res.lines : S4_BASE[r];
  const edit = ok || busy ? null : (k) => (k === R.line ? slotLine(R.slot, field) : null);
  const b = res ? projC(res.lines) : projC(R.file(r === 0 ? 'null' : '"/profile"'));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R22Duo files={{ 'App.jsx': code }} b={b} bkey={'s4:' + r + ':' + stamp} flash={stamp} croot={root} cls="r22-s4 ms-root" quiet addr={{ can: true }}
          ed={{ edit, dirty: !ok && !busy, add: ok ? [R.line] : [], hl: ok || busy ? [] : [R.line] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R22Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: адрес /shop (близнец /profile); /kontakt — Route нет (близнец /); Route вне
// Routes — белая страница (близнец — Route внутри). После ответа курсор набирает адрес; ответ открывается после прогона.
// =============================================================================
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [twin, setTwin] = useState(false);
  const [ans, setAns] = useState(null);
  const [open, setOpen] = useState(solved);
  const [shown, setShown] = useState(solved);
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const Q = S5_R[r];
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const code = twin ? Q.t : Q.a;
  const go = twin ? Q.gt : Q.ga;
  const opts = twin ? Q.ot : Q.oa;
  const ri = useMemo(() => opts.indexOf(kindOf(code, go)), [r, twin]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false); setShown(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's5', type: 'predict-route', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    const verdict = () => {
      setShown(true);
      if (ok) {
        sfx('ok', true);
        if (Q.why && !twin) { sayNow(c.why, 'explain'); A.later(7000, next); } else { sayNow(c.right, 'cheer'); A.later(2800, next); }
        return;
      }
      miss.current += 1;
      const m = zwN(Q.why && !twin ? c.why : c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      A.later(Q.why && !twin ? 7000 : 4000, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); setShown(false); } });
    };
    A.later(400, () => { setOpen(true); A.later(700, () => A.run(['a:' + go], verdict, true)); });
  };
  const hl = r === 2 ? [lnOf(code, '<Route path="/shop"')] : [];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== ri} />
        <R22Duo files={{ 'App.jsx': code }} b={open ? projC(code) : null} bkey={'s5:' + r + ':' + twin + ':' + open} quiet croot={root} cls="r22-s5 ms-root" addr={{ can: true }}
          ed={{ hl }}
          under={(
            <>
              <div className="r22-act" translate="no">{pick(fillL(UI.goTo, { q: 'localhost:5173' + go }))}</div>
              <div className="r12-opts r13-opts r18-opts" translate="no">
                {opts.map((o, i) => (
                  <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                    className={'r12-opt r13-opt' + (ans === i ? (!shown ? ' is-on' : i === ri ? ' is-ok' : ' is-bad') : '') + (shown && i === ri ? ' is-right' : '')} onClick={() => choose(i)}>
                    <span className="r18-opt">{pick(c.opts[o])}</span>
                  </button>
                ))}
              </div>
            </>
          )}>
          {M.el}
        </R22Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «Link» — меню из трёх Link над Routes; курсор жмёт Do'kon, Profil, Bosh sahifa: адрес меняется без белой вспышки.
// =============================================================================
const APP6 = appOf({ menu: MENU3 });
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const left = useSince();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const K = ["k:Do'kon", 'k:Profil', 'k:Bosh sahifa'];
  useAt(!solved, [[2600, () => A.run(K)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => {}, get wait() { return left(2600 + durOf(K)) + 200; } },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const hl = [1, 10, 11, 12, 13, 14];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R22Duo files={{ 'App.jsx': APP6 }} b={projC(APP6)} bkey="s6" croot={root} cls="r22-s6 ms-root" quiet ed={{ hl }}>
          {M.el}
        </R22Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОКАЗ «a против Link» — монеты в состоянии App: +20 и переходы через Link — 120 на месте; меню из <a href> — белая
// вспышка, монет снова 100.
// =============================================================================
const APP7L = appOf({ coins: true, menu: MENU3 });
const A3 = [['/', 'Bosh sahifa'], ['/shop', "Do'kon"], ['/profile', 'Profil']].map(([h, t]) => '        <a href="' + h + '">' + t + '</a>');
const APP7A = appOf({ coins: true, menu: A3 });
function S7({ p }) {
  const c = C.s7;
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [ph, setPh] = useState(solved ? 1 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const left = useSince();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const K1 = ['b', "k:Do'kon", 'k:Profil'];
  const K2 = ['b', "k:Do'kon"];
  useAt(!solved, [[3000, () => A.run(K1)]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => {}, get wait() { return left(3000 + durOf(K1)) + 300; } },
    { act: () => { setPh(1); A.later(900, () => A.run(K2)); }, wait: 900 + durOf(K2) + 300 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = ph ? APP7A : APP7L;
  const hl = [lnOf(code, '>Bosh sahifa<'), lnOf(code, ">Do'kon<"), lnOf(code, '>Profil<')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R22Duo files={{ 'App.jsx': code }} b={projC(code)} bkey={'s7:' + ph} flash={ph} croot={root} cls="r22-s7 ms-root" quiet ed={{ hl, add: ph && !solved ? hl : [] }}>
          {M.el}
        </R22Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. СБОРКА «Меню» — места в nav по порядку: <nav> | <Link to="/"> Bosh sahifa </Link> | <Link to="/shop"> Do'kon </Link> |
// </nav>; лишние: <a href="/shop">, <Link href="/shop">, <Link to="shop.html">. Готово — курсор жмёт +20 и ссылки.
// =============================================================================
const S8_BASE = appOf({ coins: true, menu: [] });
const S8_NAV0 = lnOf(S8_BASE, '<nav>');
function s8Lines(k) {
  // Строки nav из заполненных мест (k — сколько готово); незаполненное место — «¤» (поле), дальше — пусто.
  const rows = [];
  S8_ROWS.forEach((row, i) => {
    if (row === 'coins') { rows.push(...COINS); return; }
    const done = row.filter((x) => x < k), cur = row.indexOf(k) >= 0;
    if (!done.length && !cur) { rows.push(S8_IND[i] + '…'); return; }
    rows.push(S8_IND[i] + done.map((x) => S8_SLOTS[x]).join('') + (cur ? '¤' : ''));
  });
  const head = S8_BASE.slice(0, S8_NAV0 - 1), tail = S8_BASE.slice(S8_NAV0 + COINS.length + 1);
  return head.concat(rows, tail);
}
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [k, setK] = useState(solved ? S8_SLOTS.length : 0);
  const [used, setUsed] = useState(solved ? S8_PIECES.filter((x) => !x.why).map((x) => x.id) : []);
  const [bad, setBad] = useState(null);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const full = k >= S8_SLOTS.length;
  const lines = full ? S8_APP : s8Lines(k);
  const curLn = full ? 0 : lines.findIndex((x) => x.indexOf('¤') >= 0) + 1;
  const pickP = (pc) => {
    if (!canTap || full) return;
    sfx('tap', true);
    if (!pc.why && pc.t === S8_SLOTS[k]) {
      T.hit(); setBad(null);
      const nu = used.concat(pc.id);
      setUsed(nu);
      const nk = k + 1;
      setK(nk);
      if (nk >= S8_SLOTS.length) {
        setBusy(true);
        A.later(900, () => A.run(S8_RUN.map((x) => (x === 'add' ? 'b' : 'k:' + x.slice(5))), () => {
          setBusy(false); setOk(true); sfx('ok', true); sayNow(c.ok, 'cheer');
          put({ done: true }); log(logOf(T, 's8', 'build-menu'));
        }, true));
      }
      return;
    }
    setBad(pc.id);
    T.miss(c.no[pc.why || 'order'], sayNow);
  };
  const edit = full ? null : (n) => (n === curLn ? slotLine(lines[n - 1], <span className="r22-slot" translate="no">{pick(UI.slot)}</span>) : null);
  const left = S8_PIECES.filter((x) => used.indexOf(x.id) < 0);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R22Duo files={{ 'App.jsx': lines }} b={projC(full ? S8_APP : S8_BASE)} bkey={'s8:' + (full ? 1 : 0)} flash={full ? 1 : 0} croot={root} cls="r22-s8 ms-root" quiet
          ed={{ edit, hl: full ? [] : [curLn], add: full ? [S8_NAV0, S8_NAV0 + 1, S8_NAV0 + 2, S8_NAV0 + 5] : [] }}
          under={full ? null : (
            <div className="r22-pieces" translate="no">
              {left.map((pc) => <button key={pc.id} type="button" data-v={pc.id} className={'r22-pc' + (bad === pc.id ? ' is-bad' : '')} disabled={!canTap} onClick={() => pickP(pc)}><RxLine t={pc.t} /></button>)}
            </div>
          )}>
          {M.el}
        </R22Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. НАЙДИ И ПОЧИНИ — R1 main.jsx без BrowserRouter (первым падает Link: «Cannot destructure property 'basename'…»);
// R2 <Link href="/shop"> (нажатие молчит, в консоли TypeError «pathname»); R3 element={Shop} (пусто, «Functions are not
// valid…»). Вкладки main.jsx и App.jsx переключаются; сначала строка, потом правка; правку проверяет курсор.
// =============================================================================
function S9({ p }) {
  const c = C.s9;
  const log = useLog();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [tryF, setTryF] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const R = S9_R[r];
  const [tab, setTab] = useState(AF);
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !busy;
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const acts = (R.acts || []).map((x) => (x === 'add' ? 'b' : 'k:' + x.slice(5)));
  useEffect(() => { if (!solved && phase === 'line' && acts.length) { setBusy(true); A.later(1300, () => A.run(acts, () => setBusy(false), true)); } }, [r]); // eslint-disable-line react-hooks/exhaustive-deps
  const fixed = phase === 'ok' || phase === 'done';
  const okF = R.fixes.find((o) => o.ok);
  const cur = fixed ? okF : tryF != null ? R.fixes[tryF] : R.broken;
  const files = { [MF]: cur.main || (R.file === MF ? R.broken.main : MAINR), [AF]: cur.app || R.broken.app || APP9() };
  if (R.file === MF && cur.main) files[MF] = cur.main;
  const b = projC(files[AF], { main: files[MF] });
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (tab === R.file && R.lines.indexOf(n) >= 0) { T.hit(); setPhase('fix'); setTryF(null); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    const f = R.fixes[i];
    sfx('tap', true);
    setTryF(f.ok ? null : i); setStamp((s) => s + 1); setBusy(true);
    if (f.ok) setPhase('ok');
    const fin = () => {
      setBusy(false);
      if (!f.ok) { T.miss(c.no.fix, sayNow); return; }
      T.hit(); sfx('ok', true); sayNow(c.ok, 'cheer');
      A.later(2600, () => {
        if (r + 1 >= S9_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's9', 'fix-router')); return; }
        setR(r + 1); setPhase('line'); setTab(AF); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    };
    const ck = acts.length ? acts : ['b', "k:Do'kon"];
    A.later(700, () => A.run(ck, fin, true));
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' && tab === R.file ? R.lines[0] : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !busy && !!T.msg} />
        <R22Duo files={files} tab={phase === 'fix' ? R.file : tab} onTab={phase === 'line' ? setTab : undefined} b={b} bkey={'s9:' + r + ':' + stamp} flash={fixed} croot={root} cls="r22-s9 ms-root" quiet={!busy}
          ed={{ tap, add: phase === 'ok' && tab === R.file ? R.lines : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r18-fixes r22-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln"><span className="r18-sl"><RxLine t={o.t.trim()} /></span></span>
                </button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R22Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S10. СВОЯ СТРАНИЦА — pages/About.jsx готов («Men haqimda»); ученик пишет три строки App.jsx: import, Link в меню, Route.
// Проверка — курсор набирает адрес /about и /, жмёт «+20» и ссылку на /about (монеты на месте). Чек-лист из четырёх пунктов.
// =============================================================================
const S10_EMPTY = { imp: '', link: '', route: '' };
const S10_W = { imp: 30, link: 34, route: 40 };
function S10({ p }) {
  const pick = usePick();
  const c = C.s10;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s10');
  const solved = !!(rec && rec.done);
  const [f, setF] = useState(solved ? rec.f : S10_EMPTY);
  const [res, setRes] = useState(solved ? s10Check(rec.f) : null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const [tab, setTab] = useState(AF);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const save = () => {
    if (!canTap) return;
    const r0 = s10Check(f);
    setTab(AF);
    if (r0.why === 'fill') {
      T.note(c.no.fill, sayNow);
      const nx = S10_KEYS.find((x) => !f[x].trim());
      const el = nx && document.querySelector('[data-v="in-' + nx + '"]');
      if (el) el.focus();
      return;
    }
    if (r0.why === 'cyr') { T.miss(c.no.cyr, sayNow); return; }
    setRes(r0); setStamp((s) => s + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.white, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      put({ done: true, f: r0.f }); store.set('r22Own', { f: r0.f });
      log(logOf(T, 's10', 'own-page', { answer: r0.f, artifact: { type: 'react-router-page' } }));
      sayNow(c.ok, 'cheer');
      A.later(500, () => celebrate());
    };
    if (!isLive(r0.b)) { A.later(400, fin); return; }
    setBusy(true);
    A.later(500, () => A.run(['a:/about', 'a:/', 'b', 'h:/about'], fin, true));
  };
  useCtrlS(canTap, save);
  const inp = (key) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w: S10_W[key], ph: c.ph[key], dv: 'in-' + key, label: key,
    enter: () => {
      const nx = S10_KEYS.find((x) => !f[x].trim());
      if (nx && nx !== key) { const el = document.querySelector('[data-v="in-' + nx + '"]'); if (el) { el.focus(); return; } }
      save();
    },
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const lines = (ok || busy) && res && res.lines ? res.lines : s10Lines({ imp: '…', link: '…', route: '…' });
  const ind = { imp: '¤', link: '        ¤', route: '        ¤' };
  const edit = ok || busy || tab !== AF ? null : (n) => {
    const kk = S10_KEYS.find((x) => S10_LN[x] === n);
    return kk ? slotLine(ind[kk], inp(kk)) : null;
  };
  const b = res && res.b ? res.b : projC(APP9(), { about: true });
  const chk = res && res.chk && !busy ? res.chk : {};
  const live = [!!chk.route, !!chk.menu, !!chk.coins, !!chk.home];
  const files = { [AF]: lines, 'pages/About.jsx': ABOUT };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R22Duo files={files} tab={tab} onTab={canTap ? setTab : undefined} path={filePath} b={b} bkey={'s10:' + stamp} flash={stamp} croot={root} cls="r22-s10 ms-root" quiet={!busy} addr={{ can: canTap }}
          ed={{ edit, dirty: !ok, add: ok && tab === AF ? S10_KEYS.map((x) => S10_LN[x]) : [] }}
          under={(
            <div className="r3-row r5-row">
              <SaveBtn can={canTap} onSave={save} />
              {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{S10_KEYS.map((x) => <span key={x} className="r18-sl"><RxLine t={S10_OK[x]} /></span>)}</span> : null}
            </div>
          )}
          side={<ul className="r3-chk r4-chk r22-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>}>
          {M.el}
        </R22Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки «bitta HTML · Route: path va element · Link to · a = qayta yuklash»; сайт ученика из S10
// (store.r22Own; без него — эталон): курсор жмёт «+20», «Men haqimda» и «Do'kon». Мост к Уроку 23 «React Router — часть 2».
// =============================================================================
const E1_ROLES = [['html', '#FA4F28'], ['route', '#7B5CD6'], ['link', '#0FA38E'], ['a', '#B45309']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const mine = store.get('r22Own');
  const own = mine && mine.f ? s10Lines(mine.f) : null;
  const code = own && isLive(projC(own, { about: true })) ? own : s10Lines(S10_OK);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  useAt(true, [[1400, () => A.run(['b', 'h:/about', 'h:/shop'])]]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hl = S10_KEYS.map((x) => S10_LN[x]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r12-end r13-end">
          <R22Duo files={{ [AF]: code }} b={projC(code, { about: true })} bkey="e1" croot={root} cls="r12-e1 r22-e1 ms-root" quiet ed={{ hl }}>
            {M.el}
          </R22Duo>
          <div className="kz-roles r3-roles">
            {E1_ROLES.map(([k, col]) => <span key={k} className="kz-role" style={{ '--rc': col }} translate="no"><i aria-hidden="true" />{pick(c.roles[k])}</span>)}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// РЕЕСТР
// =============================================================================
const SCREENS = [
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 },
  { id: 's3', code: 'SHOW', Comp: S3 },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'PREDICT', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'SHOW', Comp: S7 },
  { id: 's8', code: 'LEVEL-2', Comp: S8 },
  { id: 's9', code: 'LEVEL-3', Comp: S9 },
  { id: 's10', code: 'LEVEL-4', Comp: S10 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
