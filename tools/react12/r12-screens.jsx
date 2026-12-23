// =============================================================================
// ЭКРАНЫ УРОКА 12 «События». Проект — движок курса (rxProject, tools/rxengine; с Урока 12 — события: onClick и прочие on…,
// функции внутри компонента, вывод при отрисовке дважды (StrictMode), нажатие вызывает обработчик, тексты предупреждений
// React 19 — как у живого Vite 8.4.3 + React 19.3.1). Курсор показа — tools/mysh: в окне страницы подъезжает и нажимает
// кнопку сайта, кнопки урока не нажимает. Журнал «Bosishlar» — каждое нажатие на странице и что оно вывело.
// =============================================================================

// Строки кода со словами импорта и экспорта пишутся склейкой — иначе сборщик принимает их за импорт урока.
const EXD = 'export def' + 'ault ';
const FROM = ' fr' + 'om ';
const SB = 'components/ShopButton.jsx';
const SP = 'components/Shop.jsx';
const GR = 'components/Greeting.jsx';
const R12_CSS = '.shop { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-family: Arial, sans-serif; } .shop p { flex: 1 0 100%; margin: 0 0 2px; font: 700 16px Arial, sans-serif; color: #B45309; } button { padding: 9px 16px; border: none; border-radius: 10px; background: gold; color: #1F2433; font: 700 15px Arial, sans-serif; cursor: pointer; transition: transform .12s; } button:active { transform: scale(.94); }';
const hasCyr = (t) => rxCyr(t);

// ── Файлы проекта ─────────────────────────────────────────────────────────────
const appOf = (name) => ["import './App.css'", 'import ' + name + FROM + "'./components/" + name + "'", '', 'function App() {', '  return <' + name + ' />', '}', '', EXD + 'App'];
// ShopButton.jsx: функция buy в строках 2–4, кнопка — строка 8 (без функции — строка 4). o — своя функция (близнецы S5), false — без неё.
const sbOf = (attr, o) => {
  const f = o === false ? null : Object.assign({ fn: 'buy', msg: 'Sotib olindi!', text: 'Sotib olish' }, o || {});
  return ['function ShopButton() {'].concat(f ? ['  function ' + f.fn + '() {', '    console.log("' + f.msg + '");', '  }', ''] : [],
    ['  return (', '    <div className="shop">', '      <button' + (attr || '') + '>' + (f ? f.text : 'Sotib olish') + '</button>', '    </div>', '  )', '}', '', EXD + 'ShopButton']);
};
// Shop.jsx: buy(item), три кнопки — строки 8, 9, 10 (с монетами — 9, 10, 11).
const ITEMS = [['qilich', 'Qilich'], ['qalqon', 'Qalqon'], ['kalit', 'Kalit']];
const shopOf = (attrs, coins) => ['function Shop() {', '  function buy(item) {', '    console.log(item + " sotib olindi");', '  }', '', '  return (', '    <div className="shop">']
  .concat(coins ? ['      <p>Tanga: 100</p>'] : [], ITEMS.map(([, t], i) => '      <button' + (attrs[i] || '') + '>' + t + '</button>'), ['    </div>', '  )', '}', '', EXD + 'Shop']);
const arr = (it) => ' onClick={() => buy("' + it + '")}';
const cal = (it) => ' onClick={buy("' + it + '")}';
// Greeting.jsx: hello и greet(name), кнопки — строки 11 и 12.
const grOf = (a, b) => ['function Greeting() {', '  function hello() {', '    console.log("Salom!");', '  }', '  function greet(name) {', '    console.log("Salom, " + name);', '  }', '', '  return (', '    <div className="shop">',
  '      <button onClick={' + a + '}>Salom</button>', '      <button onClick={' + b + '}>Kodi</button>', '    </div>', '  )', '}', '', EXD + 'Greeting'];
// Проект: App.jsx показывает один компонент. Сборки запоминаются по тексту — одна и та же сборка не пересоздаётся.
const PJC = {};
const pj = (path, lines) => {
  const name = path.replace(/^components\//, '').replace(/\.jsx$/, '');
  const k = path + '\n' + lines.join('\n');
  if (!PJC[k]) PJC[k] = rxProject({ 'App.jsx': appOf(name), [path]: lines }, 'App.jsx');
  return PJC[k];
};

// ── Разбор страницы ──────────────────────────────────────────────────────────
// Кнопки страницы по порядку: номер обработчика onClick (hix) или текст вместо функции (str).
function btnsOf(b) {
  const out = [];
  const walk = (nd) => {
    if (!nd) return;
    if (nd.t === 'el' && nd.tag === 'button') {
      const a = nd.attrs.find((x) => x.name === 'onClick');
      const v = a && a.value;
      out.push({ hix: v && typeof v === 'object' && v.hix != null ? v.hix : null, str: !!a && (typeof v === 'string' || (!!v && typeof v === 'object' && typeof v.val === 'string')) });
    }
    (nd.kids || []).forEach(walk);
  };
  if (b && b.ok && !b.rt && b.tree) walk(b.tree);
  return out;
}
const STR_ERR = 'Uncaught Error: Expected `onClick` listener to be a function, instead got a value of `string` type.';
// Что выведет нажатие кнопки i (без экрана): строки консоли.
function pressRows(b, i) {
  const h = btnsOf(b)[i];
  if (!h) return [];
  if (h.hix != null) return b.click(h.hix);
  return h.str ? [{ lvl: 'error', text: STR_ERR }] : [];
}
const loadLogs = (b) => (b && b.ok && !b.rt ? (b.warns || []).filter((w) => w.lvl === 'log') : []);
const logsOf = (rows) => rows.filter((r) => r.lvl === 'log').map((r) => r.text);
const isLive = (b) => !!(b && b.ok && !b.rt && !b.overlay);
// Имя из «ReferenceError: X is not defined» при нажатии (или null).
const refName = (rows) => { const e = rows.find((x) => x.lvl === 'error' && /ReferenceError: \S+ is not defined/.test(x.text)); return e ? e.text.match(/ReferenceError: (\S+) is not defined/)[1] : null; };

// ── Курсор и нажатия ─────────────────────────────────────────────────────────
const NTH = (i) => '.rx-pg button:nth-of-type(' + (i + 1) + ')';
const pressDom = (root, i) => { const bs = root.current && root.current.querySelectorAll('.rx-pg button'); const el = bs && bs[i]; if (el) el.click(); };
// Курсор подъезжает к кнопке и нажимает: seq — номера кнопок по порядку нажатий; после — after.
function useClicker(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const run = (seq, after) => {
    let t = 250, prev = -1;
    seq.forEach((i) => {
      if (i !== prev) { later(t, () => M.go(NTH(i), 0.5, 0.55, { hand: true })); t += 950; prev = i; }
      later(t, () => { M.click(); pressDom(root, i); }); t += 700;
    });
    later(t, () => { M.hide(); if (after) after(); });
  };
  return { run, later, stop: () => { tm.current.forEach(clearTimeout); tm.current = []; } };
}

// ── Окно кода и окно Chrome с журналом нажатий ───────────────────────────────
function useLineInView(root, n) {
  useEffect(() => {
    const box = root.current && root.current.querySelector('.r12-ed .rx-vs-code');
    if (!box || !n) return;
    const el = box.querySelectorAll('.rx-ln')[n - 1];
    if (!el) return;
    const bt = box.getBoundingClientRect(), et = el.getBoundingClientRect();
    if (et.bottom > bt.bottom - 6) box.scrollTop += et.bottom - bt.bottom + 28;
    else if (et.top < bt.top + 4) box.scrollTop -= bt.top - et.top + 12;
  }, [n]); // eslint-disable-line react-hooks/exhaustive-deps
}
// Журнал «Bosishlar»: номер нажатия, кнопка, что вышло в консоли (или «—»).
function R12Journal({ list }) {
  const pick = usePick();
  const last = list.length ? list[list.length - 1].n : 0;
  return (
    <div className="r12-jr" translate="no">
      <div className="r12-jr-h"><span>{pick(UI.clicks)}</span><b key={last} className={last ? '' : 'is-0'}>{last}</b></div>
      {list.length ? <div className="r12-jr-b">
        {list.slice().reverse().map((x) => {
          const err = x.rows.find((r) => r.lvl === 'error');
          const lg = x.rows.find((r) => r.lvl === 'log');
          return (
            <div key={x.n} className="r12-jr-row">
              <span className="r12-jr-n">{x.n}</span><span className="r12-jr-btn">{x.t}</span><span className="r12-jr-ar">→</span>
              {lg ? <span className="r12-jr-out">{lg.text}</span> : err ? <span className="r12-jr-out is-err">{err.text}</span> : <span className="r12-jr-none">—</span>}
            </div>
          );
        })}
      </div> : null}
    </div>
  );
}
function R12Duo({ code, ed, b, bkey, under, before, cls, tabs, cur, dev, croot, jr, quiet, flash, onPress, children }) {
  const own = useRef(null);
  const root = croot || own;
  const [jl, setJl] = useState([]);
  const last = useRef(null);
  const cnt = useRef(0);
  useEffect(() => { setJl([]); cnt.current = 0; }, [bkey, b]);
  const onEv = (rows) => { last.current = rows; };
  const onWrap = (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('.rx-pg button') : null;
    if (!btn || quiet) return;
    const rows = last.current || [];
    last.current = null;
    cnt.current += 1;
    const ent = { n: cnt.current, t: btn.textContent.trim(), rows };
    setJl((l) => l.concat([ent]).slice(-4));
    if (onPress) onPress(ent);
  };
  const e2 = ed || {};
  useLineInView(root, Math.max(0, ...[].concat(e2.add || [], e2.hl || [])));
  return (
    <div className={'kz-scene r3-duo r12-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        {before || null}
        <RxEditor code={code} tabs={tabs || ['App.jsx', SB]} cur={cur || SB} {...e2} cls={'r4-tight r12-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className={'r12-right' + (quiet ? ' is-quiet' : '')} onClick={onWrap}>
        <RxChrome key={bkey} b={b} css={R12_CSS} dev={dev !== false} devTab="console" flash={flash} onEv={onEv} cls="r12-br" empty={!b} />
        {jr === false ? null : <R12Journal list={jl} />}
      </div>
      {children}
    </div>
  );
}
const CheckRow = ({ can, onCheck, sample, show }) => {
  const pick = usePick();
  return (
    <div className="r3-save">
      <button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!can} onClick={onCheck}>{pick(UI.check)}</button>
      <span className="r3-kbd"><kbd>Enter</kbd></span>
      {show ? <span className="r5-sample" translate="no">{[].concat(sample).map((t, i) => <RxLine key={i} t={t} />)}</span> : null}
    </div>
  );
};
const fieldOf = (o) => (
  <input ref={o.inRef} className={'rx-in' + (o.bad ? ' is-bad' : '')} value={o.val} disabled={!o.can} placeholder={o.ph || ''} size={Math.max(o.w || 6, o.val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={o.label || 'code'} data-v={o.dv || 'in'}
    onChange={(e) => o.set(e.target.value.slice(0, 60))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); o.enter(); } }} />
);

// =============================================================================
// S1. КРЮЧОК — Коди написал buy() и onClick={buy()}; «Saqlash» — в консоли сразу «Sotib olindi!» (дважды: StrictMode, Chrome
// склеивает в одну строку со счётчиком 2); ученик нажимает кнопку — ничего. Загадка: qavsli buy bosilganda ishlaydimi?
// =============================================================================
const S1_OLD = sbOf('', false);
const S1_NEW = sbOf(' onClick={buy()}');
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 1 : 0);
  const [saved, setSaved] = useState(solved);
  const [clicked, setClicked] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(1); }, wait: 600 },
    { say: [{ text: c.say[1], pose: 'think' }] }
  ] });
  const canSave = !solved && !saved && st === 1 && demo.done;
  const canGo = useAdvanceGate(solved || clicked, spoken);
  const save = () => { if (!canSave) return; setSaved(true); sfx('soft', true); };
  useCtrlS(canSave, save);
  const onPress = () => {
    if (!saved || clicked) return;
    setClicked(true); put({ done: true });
    log({ screenId: 's1', type: 'hook-click', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    sayNow(c.say[2], 'sorry');
  };
  const ask = clicked ? c.askDone : canSave || saved ? c.ask : c.askWait;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} />
        <R12Duo code={st === 1 ? S1_NEW : S1_OLD} b={pj(SB, saved ? S1_NEW : S1_OLD)} bkey={saved ? 'n' : 'o'} flash={saved} onPress={onPress}
          cls={'r12-s1' + (saved && !clicked ? ' r12-tap' : '')}
          ed={{ dirty: st === 1 && !saved, add: st === 1 && !saved ? [2, 3, 4, 8] : [], hl: saved ? [8] : [] }}
          under={<div className="r3-row"><SaveBtn can={canSave} onSave={save} /></div>} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «onClick» — onClick={buy}: части on · Click · {buy}; курсор нажимает кнопку трижды — в консоли «Sotib olindi!»
// со счётчиком 1, 2, 3; строка «есть и другие события».
// =============================================================================
const S2_CODE = sbOf(' onClick={buy}');
function S2({ p }) {
  const pick = usePick();
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [lit, setLit] = useState(solved ? 3 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1000, () => setLit(1)], [2600, () => setLit(2)], [4600, () => setLit(3)]]);
  const press = () => { M.click(); pressDom(root, 0); };
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setLit(3); M.go(NTH(0), 0.5, 0.55, { hand: true }); }, wait: M.slow + 200 },
    { act: press, wait: 900 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: press, wait: 800 },
    { act: press, wait: 900 },
    { act: () => { M.hide(); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R12Duo code={S2_CODE} b={pj(SB, S2_CODE)} bkey="s2" cls="r12-s2 ms-root" croot={root} ed={{ hl: [8] }}
          under={(
            <div className="r12-onc" translate="no">
              <div className="r12-parts">
                <span className={'r12-pt' + (lit >= 1 ? ' is-on' : '')}><code>on</code><small>{pick(c.part.on)}</small></span>
                <span className={'r12-pt is-c' + (lit >= 2 ? ' is-on' : '')}><code><b>C</b>lick</code><small>{pick(c.part.click)}</small></span>
                <span className={'r12-pt' + (lit >= 3 ? ' is-on' : '')}><code>{'={buy}'}</code><small>{pick(c.part.fn)}</small></span>
              </div>
              <div className={'r12-more' + (lit >= 3 ? ' is-on' : '')}><span>{pick(c.more)}</span><code>onMouseEnter</code><code>onChange</code></div>
            </div>
          )}>
          {M.el}
        </R12Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОЛЕ — R1 <button ¤={buy}> → onClick; R2 onClick={¤} → buy. Проверка: курсор нажимает кнопку дважды — при загрузке 0 строк,
// после нажатий — 2. Причины: lower, click, ael (решение), caseOn, otherEv, whole, syntax, other; called, quoted, typo (решение),
// braces, syntax, other; empty, cyr.
// =============================================================================
const S3_R = [
  { slot: '      <button ¤={buy}>Sotib olish</button>', file: (v) => sbOf(' ' + v + '={buy}'), ans: 'onClick', w: 8, sample: '<button onClick={buy}>' },
  { slot: '      <button onClick={¤}>Sotib olish</button>', file: (v) => sbOf(' onClick={' + v + '}'), ans: 'buy', w: 6, sample: 'onClick={buy}' }
];
function s3Check(v, r) {
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  if (r === 0 && /[={}]/.test(v)) return { why: 'whole' };
  if (r === 1 && /^\{/.test(v)) return { why: 'braces' };
  const lines = S3_R[r].file(v);
  const b = pj(SB, lines);
  const out = (why) => ({ why, b, lines });
  if (b.overlay) return out('syntax');
  if (r === 0) {
    if (/^addeventlistener$/i.test(v)) return out('ael');
    if (/^click$/i.test(v)) return out('click');
    const evn = rxEvName(v);
    if (evn === 'onClick' && v !== 'onClick') return out(v === 'onclick' ? 'lower' : 'caseOn');
    if (evn && evn !== 'onClick') return out('otherEv');
    const got = logsOf(pressRows(b, 0).concat(pressRows(b, 0)));
    return out(v === 'onClick' && got.length === 2 ? 'ok' : 'other');
  }
  if (b.rt) return out(/\(/.test(v) ? 'called' : 'typo');
  if (/^["'`]/.test(v)) return out('quoted');
  if (loadLogs(b).length) return out('called');
  const got = logsOf(pressRows(b, 0).concat(pressRows(b, 0)));
  return out(got.length === 2 && got.every((t) => t === 'Sotib olindi!') ? 'ok' : 'other');
}
function S3({ p }) {
  const pick = usePick();
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? 'buy' : '');
  const [shown, setShown] = useState(solved ? S3_R[1].file('buy') : null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S3_R[r];
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const res = s3Check(v, r);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!res.b) { T.miss(c.no[res.why], sayNow); return; }
    setShown(res.lines); setStamp((n) => n + 1);
    const fin = () => {
      setBusy(false);
      if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
      if (r === 0) {
        CK.later(2600, () => { setR(1); setVal(''); setShown(null); setOk(false); setStamp((n) => n + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's3', 'gap-onclick', { answer: v }));
      }
    };
    if (!isLive(res.b)) { fin(); return; }
    setBusy(true);
    CK.run([0, 0], fin);
  };
  const b = shown ? pj(SB, shown) : pj(SB, sbOf(''));
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(r === 0 ? c.ph : c.ph2), enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const lines = ok ? R.file(R.ans) : sbOf(r === 0 ? ' ¤={buy}' : ' onClick={¤}');
  const edit = ok ? null : (n) => (n === 8 ? slotLine(R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R12Duo code={lines} b={b} bkey={'s3:' + stamp} flash={stamp} cls="r12-s3 ms-root" croot={root}
          ed={{ edit, dirty: !ok, add: ok ? [8] : [] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R12Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОКАЗ «СКОБКИ» — полоса времени: onClick={buy()} — buy() срабатывает при рисовании (дважды), onClick пустой, нажатие — ничего;
// onClick={buy} — React запомнил buy, нажатие — «Sotib olindi!». Разгадка; StrictMode — одной фразой.
// =============================================================================
const S4_A = sbOf(' onClick={buy()}');
const S4_B = sbOf(' onClick={buy}');
function R12Time({ ta, tb, tw }) {
  const pick = usePick();
  const t = C.s4.t;
  const cell = (on, kids, cls) => <div className={'r12-tc' + (on ? ' is-on' : '') + (cls ? ' ' + cls : '')}>{kids}</div>;
  return (
    <div className="r12-time" translate="no">
      <span />
      <span className="r12-th">{pick(t.draw)}</span>
      <span className="r12-th">{pick(t.click)}</span>
      <code className={'r12-tcode' + (ta ? ' is-on' : '')}>{'onClick={buy()}'}</code>
      {cell(ta >= 1, <><b>{pick(t.called)}</b><span className={'r12-tw' + (tw ? ' is-on' : '')}><span className="r12-tw-row">Sotib olindi!<i>2</i></span><small>{pick(t.twice)}</small></span><small>{pick(t.undef)}</small></>, 'is-a')}
      {cell(ta >= 2, <b>{pick(t.silent)}</b>, 'is-mute')}
      <code className={'r12-tcode' + (tb ? ' is-on' : '')}>{'onClick={buy}'}</code>
      {cell(tb >= 1, <b>{pick(t.kept)}</b>)}
      {cell(tb >= 2, <><b>{pick(t.runs)}</b><span className="r12-tw-row">Sotib olindi!</span></>, 'is-b')}
    </div>
  );
}
function S4({ p }) {
  const c = C.s4;
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 1 : 0);
  const [ta, setTa] = useState(solved ? 2 : 0);
  const [tb, setTb] = useState(solved ? 2 : 0);
  const [tw, setTw] = useState(solved);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1200, () => setTa(1)], [5200, () => setTa(2)]]);
  const press = () => { M.click(); pressDom(root, 0); };
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setTa(2); M.go(NTH(0), 0.5, 0.55, { hand: true }); }, wait: M.slow + 200 },
    { act: press, wait: 1100 },
    { act: () => { sfx('pop', true); setSt(1); setTb(1); }, wait: 800 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => { press(); setTb(2); }, wait: 1000 },
    { act: () => { M.hide(); setTw(true); sfx('pop', true); }, wait: 400 },
    { say: [{ text: c.say[2], pose: 'curious' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = st ? S4_B : S4_A;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R12Duo code={code} b={pj(SB, code)} bkey={'s4:' + st} flash={st} cls="r12-s4 ms-root" croot={root}
          ed={{ hl: [8], add: st && !solved ? [8] : [] }}
          under={<R12Time ta={ta} tb={tb} tw={tw} />}>
          {M.el}
        </R12Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПРЕДСКАЗАНИЕ — 3 раунда с близнецами: сколько записей при открытии и за 2 нажатия. R1 onClick={buy} → 0 · 2;
// R2 onClick={buy()} → 2 · 0 (StrictMode); R3 onclick={buy} → 0 · 0 и предупреждение. Верный вариант считает движок.
// После ответа окно открывается, курсор нажимает кнопку дважды.
// =============================================================================
const sellOf = (attr) => sbOf(attr, { fn: 'sell', msg: 'Sotildi!', text: 'Sotish' });
const S5_R = [
  { a: sbOf(' onClick={buy}'), t: sellOf(' onClick={sell}'), oa: ['22', '02', '00', '20'], ot: ['20', '00', '02', '22'] },
  { a: sbOf(' onClick={buy()}'), t: sellOf(' onClick={sell()}'), oa: ['20', '02', '22', '00'], ot: ['00', '20', '02', '22'] },
  { a: sbOf(' onclick={buy}'), t: sbOf(' OnClick={buy}'), oa: ['20', '02', '22', '00'], ot: ['02', '00', '22', '20'] }
];
const keyOf5 = (b) => String(Math.min(9, loadLogs(b).length)) + String(Math.min(9, logsOf(pressRows(b, 0).concat(pressRows(b, 0))).length));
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
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const Q = S5_R[r];
  const code = twin ? Q.t : Q.a;
  const opts = twin ? Q.ot : Q.oa;
  const b = pj(SB, code);
  const ri = opts.indexOf(keyOf5(b));
  const next = () => {
    if (r + 1 >= S5_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's5', type: 'predict-events', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: opts[i], round: r + 1 });
    CK.later(300, () => setOpen(true));
    CK.later(600, () => CK.run([0, 0], () => {
      if (ok) { sfx('ok', true); sayNow(c.right, 'cheer'); CK.later(2600, next); return; }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      CK.later(3800, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); } });
    }));
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== ri} />
        <R12Duo code={code} b={b} bkey={'s5:' + r + ':' + twin + ':' + open} cls="r12-s5 ms-root" croot={root} quiet={!open} jr={open} dev={open}
          ed={{ hl: [8] }}
          under={(
            <div className="r12-opts" translate="no">
              {opts.map((o, i) => (
                <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                  className={'r12-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (ans !== null && i === ri && open ? ' is-right' : '')} onClick={() => choose(i)}>
                  <span><small>{pick(c.load)}</small><b>{o[0]}</b></span>
                  <span><small>{pick(c.clicks)}</small><b>{o[1]}</b></span>
                </button>
              ))}
            </div>
          )}>
          {M.el}
        </R12Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «СТРЕЛКА» — три кнопки с buy("…") — в консоли сразу шесть строк; сжатие function () { buy("qilich"); } → () => buy("qilich")
// (пустые скобки · стрелка · что выполнить); кнопки со стрелкой — курсор нажимает меч и щит.
// =============================================================================
const S6_C = shopOf(ITEMS.map(([k]) => cal(k)));
const S6_A = shopOf(ITEMS.map(([k]) => arr(k)));
function R12Arrow({ fs }) {
  const pick = usePick();
  const lab = C.s6.lab;
  return (
    <div className={'r12-arrow is-s' + fs} translate="no">
      <div className="r12-ar-from"><RxLine t={'function () { buy("qilich"); }'} /></div>
      <div className="r12-ar-to">
        <span className="r12-ap"><code><RxLine t="()" /></code><small>{pick(lab.par)}</small></span>
        <span className="r12-ap"><code><RxLine t="=>" /></code><small>{pick(lab.arrow)}</small></span>
        <span className="r12-ap"><code><RxLine t={'buy("qilich")'} /></code><small>{pick(lab.body)}</small></span>
      </div>
    </div>
  );
}
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 1 : 0);
  const [fs, setFs] = useState(solved ? 3 : 0);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const go = (i) => M.go(NTH(i), 0.5, 0.55, { hand: true });
  const press = (i) => { M.click(); pressDom(root, i); };
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { setFs(1); CK.later(2800, () => setFs(2)); CK.later(5600, () => setFs(3)); }, wait: 300 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => { setFs(3); setSt(1); sfx('pop', true); }, wait: 900 },
    { act: () => go(0), wait: M.slow + 200 },
    { act: () => press(0), wait: 900 },
    { act: () => go(1), wait: M.slow + 200 },
    { act: () => press(1), wait: 700 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => { M.hide(); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = st ? S6_A : S6_C;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R12Duo code={code} b={pj(SP, code)} bkey={'s6:' + st} flash={st} cls="r12-s6 ms-root" croot={root} tabs={['App.jsx', SP]} cur={SP}
          ed={{ hl: [8, 9, 10], add: st && !solved ? [8, 9, 10] : [] }}
          under={fs ? <R12Arrow fs={fs} /> : null}>
          {M.el}
        </R12Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОЛЕ СТРЕЛКИ — R1 кнопка «Qalqon»: onClick={¤} → () => buy("qalqon") (с подсказкой-шаблоном в поле); R2 кнопка «Kalit»:
// onClick={¤} → () => buy("kalit") (без шаблона). Тело в { } тоже успех. Проверка — курсор нажимает эту кнопку.
// Причины: called, noParens, gt, noArg, ref (решение); item, bare, noArrow, quoted, braces, syntax, typo, empty, cyr.
// =============================================================================
const S7_R = [
  { idx: 1, item: 'qalqon', line: 9, slot: '      <button onClick={¤}>Qalqon</button>', file: (v) => shopOf([arr('qilich'), ' onClick={' + v + '}', '']), w: 18 },
  { idx: 2, item: 'kalit', line: 10, slot: '      <button onClick={¤}>Kalit</button>', file: (v) => shopOf([arr('qilich'), arr('qalqon'), ' onClick={' + v + '}']), w: 18 }
];
function s7Check(v0, r) {
  const R = S7_R[r];
  // Вещь в кавычках ученик пишет на языке урока («ключ» / «key») — проверка ждёт слово исходника (kalit).
  const v = rxTrBack(v0);
  if (!v) return { why: 'empty' };
  if (hasCyr(v)) return { why: 'cyr' };
  if (/^\{/.test(v)) return { why: 'braces' };
  const lines = R.file(v);
  const b = pj(SP, lines);
  const out = (why) => ({ why, b, lines });
  if (b.overlay) {
    if (/^=>/.test(v)) return out('noParens');
    if (/^\(\s*\)\s*(>|=\s+>|-\s*>)/.test(v)) return out('gt');
    return out('syntax');
  }
  if (b.rt) return out('typo');
  if (/^["'`]/.test(v)) return out('quoted');
  if (loadLogs(b).length) return out('called');
  if (/^\(\s*[A-Za-z_$][\w$]*\s*\)\s*=>/.test(v)) return out('notEmpty');
  const rows = pressRows(b, R.idx);
  const rn = refName(rows);
  if (rn) return out(rn.toLowerCase() === R.item ? 'bare' : 'typoFn');
  const lg = logsOf(rows);
  if (!lg.length) return out('ref');
  if (lg[0] === R.item + ' sotib olindi') return out('ok');
  if (lg[0] === 'undefined sotib olindi') return out('noArg');
  if (/\[object Object\]/.test(lg[0])) return out('noArrow');
  return out('item');
}
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? '() => buy("kalit")' : '');
  const [shown, setShown] = useState(solved ? S7_R[1].file('() => buy("kalit")') : null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S7_R[r];
  const ansOf = (k) => '() => buy("' + S7_R[k].item + '")';
  const check = () => {
    if (!canTap) return;
    const v = val.trim();
    const res = s7Check(v, r);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!res.b) { T.miss(c.no[res.why], sayNow); return; }
    setShown(res.lines); setStamp((n) => n + 1);
    const fin = () => {
      setBusy(false);
      if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
      if (r === 0) {
        CK.later(2600, () => { setR(1); setVal(''); setShown(null); setOk(false); setStamp((n) => n + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's7', 'gap-arrow', { answer: v }));
      }
    };
    if (!isLive(res.b)) { fin(); return; }
    setBusy(true);
    CK.run([R.idx], fin);
  };
  const before0 = r === 0 ? shopOf([arr('qilich'), '', '']) : shopOf([arr('qilich'), arr('qalqon'), '']);
  const b = pj(SP, shown || before0);
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: r === 0 ? pick(c.ph) : '', enter: check, set: (v) => { setVal(v); if (T.msg) T.setMsg(null); } });
  const lines = ok ? R.file(ansOf(r)) : r === 0 ? shopOf([arr('qilich'), ' onClick={¤}', '']) : shopOf([arr('qilich'), arr('qalqon'), ' onClick={¤}']);
  const edit = ok ? null : (n) => (n === R.line ? slotLine(R.slot, field) : null);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R12Duo code={lines} b={b} bkey={'s7:' + stamp} flash={stamp} cls="r12-s7 ms-root" croot={root} tabs={['App.jsx', SP]} cur={SP}
          ed={{ edit, dirty: !ok, add: ok ? [R.line] : [], hl: [8] }}
          under={<CheckRow can={canTap} onCheck={check} sample={'onClick={' + ansOf(r) + '}'} show={T.lad.lv >= 3 && !ok} />}>
          {M.el}
        </R12Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 onClick={buy()} (ShopButton), R2 onClick={() => buy} у кнопки «Kalit» (Shop), R3 onClick="buy" (ShopButton).
// Нажать сломанную строку, выбрать верную из трёх; неверная показывает свою страницу; после верной курсор нажимает кнопку.
// =============================================================================
const S8_R = [
  { path: SB, line: 8, idx: 0, file: (fx) => sbOf(fx != null ? fx : ' onClick={buy()}'),
    fixes: [{ t: ' onClick={buy}', ok: true }, { t: ' onClick={buy("")}' }, { t: ' onClick="buy()"' }] },
  { path: SP, line: 10, idx: 2, file: (fx) => shopOf([arr('qilich'), arr('qalqon'), fx != null ? fx : ' onClick={() => buy}']),
    fixes: [{ t: ' onClick={() => buy()}' }, { t: ' onClick={() => buy("kalit")}', ok: true }, { t: ' onClick={buy("kalit")}' }] },
  { path: SB, line: 8, idx: 0, file: (fx) => sbOf(fx != null ? fx : ' onClick="buy"'),
    fixes: [{ t: ' onClick={"buy"}' }, { t: ' onclick={buy}' }, { t: ' onClick={buy}', ok: true }] }
];
function S8({ p }) {
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [tryF, setTryF] = useState(null);
  const R = S8_R[r];
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const fixed = phase === 'ok' || phase === 'done' || phase === 'run';
  const okT = R.fixes.find((o) => o.ok).t;
  const fx = fixed ? okT : tryF != null ? R.fixes[tryF].t : null;
  const code = R.file(fx);
  const b = pj(R.path, code);
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (n === R.line) { T.hit(); setPhase('fix'); setTryF(null); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    if (!R.fixes[i].ok) { setTryF(i); T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); setTryF(null); setPhase('run');
    CK.run([R.idx], () => {
      setPhase('ok'); sayNow(c.ok, 'cheer');
      CK.later(2600, () => {
        if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-events')); return; }
        setR(r + 1); setPhase('line'); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    });
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.line : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  const lineT = (t) => R.file(t)[R.line - 1].trim();
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !!T.msg} />
        <R12Duo code={code} b={b} bkey={'s8:' + r + ':' + (fx || '')} flash={fixed} cls="r12-s8 ms-root" croot={root}
          tabs={['App.jsx', R.path]} cur={R.path}
          ed={{ tap, add: phase === 'ok' || phase === 'run' ? [R.line] : [] }}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}><span className="r5-fixln"><RxLine t={lineT(o.t)} /></span></button>
              ))}
            </div>
          ) : null}>
          {M.el}
        </R12Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОИ КНОПКИ — Greeting: «Salom» вызывает hello по имени, «Kodi» передаёт greet имя Kodi стрелкой. После «Saqlash» курсор
// нажимает обе кнопки. Чек-лист: при открытии консоль пустая · Salom пишет «Salom!» · Kodi даёт имя · у второй есть стрелка.
// =============================================================================
function s9Check(a, b2) {
  if (!a || !b2) return { why: 'empty' };
  if (hasCyr(a + b2)) return { why: 'cyr' };
  const lines = grOf(a, b2);
  const b = pj(GR, lines);
  const out = (why, t1, t2) => ({ why, b, lines, t1: t1 || '', t2: t2 || '' });
  if (b.overlay) return out('syntax');
  if (b.rt) return out('typo');
  if (/^["'`]/.test(a) || /^["'`]/.test(b2)) return out('quoted');
  if (loadLogs(b).length) return out('onLoad');
  const r1 = pressRows(b, 0), r2 = pressRows(b, 1);
  const t1 = logsOf(r1)[0] || '', t2 = logsOf(r2)[0] || '';
  const rn = refName(r1.concat(r2));
  if (rn) return out(rn.toLowerCase() === 'kodi' ? 'bare' : 'typoFn', t1, t2);
  if (t1 !== 'Salom!' && t2 === 'Salom!') return out('swap', t1, t2);
  if (/^Salom, /.test(t1)) return out('swap', t1, t2);
  if (t1 !== 'Salom!') return out('silent1', t1, t2);
  if (!t2) return out('noCall', t1, t2);
  if (t2 === 'Salom, Kodi') return out('ok', t1, t2);
  if (t2 === 'Salom, undefined' || /\[object Object\]/.test(t2)) return out('noName', t1, t2);
  return out('otherName', t1, t2);
}
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [f, setF] = useState(solved ? rec.f : { a: '', b: '' });
  const [res, setRes] = useState(solved ? s9Check(rec.f.a, rec.f.b) : null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const CK = useClicker(root, M);
  const save = () => {
    if (!canTap) return;
    const a = f.a.trim(), b2 = f.b.trim();
    const r0 = s9Check(a, b2);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (!r0.b) { T.miss(c.no[r0.why], sayNow); return; }
    setRes(r0); setStamp((n) => n + 1);
    const fin = () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why], sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      put({ done: true, f: { a, b: b2 } }); store.set('r12Own', { a, b: b2 });
      log(logOf(T, 's9', 'own-events', { answer: { a, b: b2 }, artifact: { type: 'react-events' } }));
      sayNow(c.ok, 'cheer');
      CK.later(500, () => celebrate());
    };
    if (!isLive(r0.b)) { fin(); return; }
    setBusy(true);
    CK.run([0, 1], fin);
  };
  useCtrlS(canTap, save);
  const inp = (k, ph, w) => fieldOf({ val: f[k], can: canTap, bad: !!T.msg, w, ph: pick(ph), dv: 'in-' + k, label: k, enter: save,
    set: (v) => { setF((o) => Object.assign({}, o, { [k]: v })); if (T.msg) T.setMsg(null); } });
  const lines = ok ? grOf(f.a.trim(), f.b.trim()) : grOf('¤', '¤');
  const edit = ok ? null : (n) => {
    if (n === 11) return slotLine('      <button onClick={¤}>Salom</button>', inp('a', c.ph1, 8));
    if (n === 12) return slotLine('      <button onClick={¤}>Kodi</button>', inp('b', c.ph2, 18));
    return null;
  };
  const b = res ? res.b : pj(GR, grOf('hello', '() => greet("Kodi")').map((x) => x.replace(/ onClick=\{[^}]*\}\}?/, '')));
  const live = [!!res && isLive(res.b) && !loadLogs(res.b).length, !!res && res.t1 === 'Salom!', !!res && res.t2 === 'Salom, Kodi', /=>/.test(f.b)];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R12Duo code={lines} b={b} bkey={'s9:' + stamp} flash={stamp} cls="r12-s9 ms-root" croot={root} tabs={['App.jsx', GR]} cur={GR}
          ed={{ edit, dirty: !ok, add: ok ? [11, 12] : [] }}
          under={(
            <>
              <div className="r3-row r5-row">
                <SaveBtn can={canTap} onSave={save} />
                {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no"><RxLine t="onClick={hello}" /><RxLine t={'onClick={() => greet("Kodi")}'} /></span> : null}
              </div>
              <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={live[i] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
            </>
          )}>
          {M.el}
        </R12Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки onClick · nomi bilan, qavssiz · () => · argument; лавка с «Tanga: 100»: курсор покупает меч —
// в консоли «qilich sotib olindi», а монеты не меняются (мост к useState).
// =============================================================================
const E1_ROLES = [['on', '#FA4F28'], ['name', '#7B5CD6'], ['arrow', '#0FA38E'], ['arg', '#B45309']];
const E1_CODE = shopOf(ITEMS.map(([k]) => arr(k)), true);
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => M.go(NTH(0), 0.5, 0.55, { hand: true }), wait: M.slow + 200 },
    { act: () => { M.click(); pressDom(root, 0); }, wait: 900 },
    { act: () => M.hide(), wait: 200 },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r12-end">
          <R12Duo code={E1_CODE} b={pj(SP, E1_CODE)} bkey="e1" cls="r12-e1 ms-root" croot={root} tabs={['App.jsx', SP]} cur={SP} ed={{ hl: [9, 10, 11] }}>
            {M.el}
          </R12Duo>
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
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: S4 },
  { id: 's5', code: 'PREDICT', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 's9', code: 'LEVEL-4', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
