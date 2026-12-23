// =============================================================================
// ЭКРАНЫ ПРОБЫ «Что происходит внутри React» (19.12.2026). Показы без действий ученика: курсор жмёт только кнопки страницы в
// окне Chrome. HS — шкаф React (useState): полоса идёт по коду сверху вниз на каждой отрисовке, коробки отрисовки появляются и
// выбрасываются, число летит в память React и обратно. HE — useEffect: полоса порядка (отрисовка → страница → сравнение →
// эффект) и окно «React сравнивает» (было / стало, ячейки «=» или «≠»).
// =============================================================================
const RP_I = {
  lock: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="currentColor" strokeWidth="2" /></svg>,
  bell: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
};
// Число летит от одной вещи к другой (поверх сцены).
function useFly(root) {
  const [f, setF] = useState(null);
  const fly = (from, to, text, cls) => {
    const r = root.current;
    const a = r && r.querySelector(from), b = r && r.querySelector(to);
    if (!a || !b) return;
    const R = r.getBoundingClientRect(), A = a.getBoundingClientRect(), B = b.getBoundingClientRect();
    const k = Date.now() + Math.random();
    setF({ k, text, cls, x: A.left - R.left + A.width / 2, y: A.top - R.top + A.height / 2 });
    requestAnimationFrame(() => requestAnimationFrame(() => setF((o) => (o && o.k === k ? Object.assign({}, o, { x: B.left - R.left + B.width / 2, y: B.top - R.top + B.height / 2 }) : o))));
    setTimeout(() => setF((o) => (o && o.k === k ? null : o)), 900);
  };
  const el = f ? <span key={f.k} className={'rp-fly' + (f.cls ? ' ' + f.cls : '')} style={{ left: f.x, top: f.y }}>{f.text}</span> : null;
  return { fly, el };
}
function useTm() {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  return (ms, f) => tm.current.push(setTimeout(f, ms));
}
const RpBox = ({ name, v, st, note, dv }) => (
  <div className={'rp-box' + (st ? ' is-' + st : '')} data-rp={dv}>
    <span className="rp-box-n">{name}</span><b key={String(v)}>{v}</b>{note ? <small>{note}</small> : null}
  </div>
);

// ── HS: useState ───────────────────────────────────────────────────────────
const RP_S_CODE = [
  'import { useState } fr\u006Fm "react";',
  '',
  'function ShopButton() {',
  '  let quti = 100;',
  '  const [coins, setCoins] = useState(100);',
  '',
  '  function buy() {',
  '    quti = quti - 50;',
  '    setCoins(coins - 50);',
  '  }',
  '',
  '  return (',
  '    <div className="shop">',
  '      <p>Tanga: {coins}</p>',
  '      <p>Quti: {quti}</p>',
  '      <button onClick={buy}>Qilich — 50</button>',
  '    </div>',
  '  );',
  '}'
];
function SHs({ p }) {
  const pick = usePick();
  const c = C.hs;
  const [rec, put] = useRec('hs');
  const solved = !!(rec && rec.done);
  const [ln, setLn] = useState(0);
  const [n, setN] = useState(solved ? 2 : 0);
  const [box, setBox] = useState(solved ? { quti: 100, coins: 50 } : { quti: null, coins: null });
  const [bst, setBst] = useState({});
  const [mem, setMem] = useState(solved ? 50 : null);
  const [memSt, setMemSt] = useState(null);
  const [bell, setBell] = useState(false);
  const [lk, setLk] = useState(null);
  const [page, setPage] = useState(solved ? { coins: 50, quti: 100 } : null);
  const [pflash, setPflash] = useState(0);
  const root = useRef(null);
  const M = useMysh(root);
  const F = useFly(root);
  const later = useTm();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  // Проход по коду: строки по очереди; на строке 4 — новая коробка quti, на 5 — coins из памяти React.
  const pass = (t0, memV, first) => {
    let t = t0;
    const step = (l, f, w) => { later(t, () => { setLn(l); if (f) f(); }); t += w || 560; };
    step(3);
    step(4, () => { setBox((o) => Object.assign({}, o, { quti: 100 })); setBst((o) => Object.assign({}, o, { quti: 'new' })); }, 650);
    step(5, () => {
      if (first) { setMem(100); setMemSt('new'); setLk('first'); later(900, () => setLk(null)); F.fly('[data-rp="ln5"]', '[data-rp="mem"]', '100'); later(800, () => { setBox((o) => Object.assign({}, o, { coins: 100 })); setBst((o) => Object.assign({}, o, { coins: 'new' })); }); }
      else { setLk('use'); later(900, () => setLk(null)); F.fly('[data-rp="mem"]', '[data-rp="b-coins"]', String(memV), 'is-mem'); later(800, () => { setBox((o) => Object.assign({}, o, { coins: memV })); setBst((o) => Object.assign({}, o, { coins: 'mem' })); }); }
    }, 1150);
    step(12, null, 380);
    step(14, () => { setPage({ coins: first ? 100 : memV, quti: 100 }); setPflash((v) => v + 1); }, 450);
    step(15, null, 450);
    step(19, () => setLn(0), 300);
    return t;
  };
  useEffect(() => {
    if (solved) return;
    setN(1);
    pass(500, null, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => M.go('.rp-pg button', 0.5, 0.55, { hand: true }), wait: 850 },
    { act: () => { M.click(); setLn(8); setBox((o) => Object.assign({}, o, { quti: 50 })); setBst((o) => Object.assign({}, o, { quti: 'ch' })); }, wait: 900 },
    { act: () => { setLn(9); setLk('set'); F.fly('[data-rp="ln9"]', '[data-rp="mem"]', '50'); }, wait: 850 },
    { act: () => { setMem(50); setMemSt('ch'); setBell(true); setLk(null); sfx('pop', true); M.hide(); }, wait: 600 },
    { act: () => setLn(0), wait: 100 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => { setBst({ quti: 'out', coins: 'out' }); setBell(false); }, wait: 700 },
    { act: () => { setBox({ quti: null, coins: null }); setBst({}); setN(2); pass(150, 50, false); }, wait: 4300 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  // Строки кода 5 и 9 — точки, откуда и куда летит число.
  useEffect(() => {
    const ls = root.current ? root.current.querySelectorAll('.rp-code .rx-ln') : [];
    if (ls[4]) ls[4].setAttribute('data-rp', 'ln5');
    if (ls[8]) ls[8].setAttribute('data-rp', 'ln9');
  });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene rp-scene rp-hs ms-root" ref={root}>
          <div className={'rp-ed' + (ln ? ' is-running' : '')}>
            <RxEditor code={RP_S_CODE} hl={ln ? [ln] : []} tabs={['App.jsx', 'ShopButton.jsx']} cur="ShopButton.jsx" path="src › components › ShopButton.jsx" cls="r4-tight rp-code" />
          </div>
          <div className="rp-mid">
            <div className="rp-card rp-now">
              <div className="rp-card-t"><span>{pick(RP.thisRender)}</span><b key={n}>{n ? pick(fillL(RP.renderN, { n })) : ''}</b></div>
              <div className="rp-boxes">
                {box.quti != null ? <RpBox name="quti" v={box.quti} st={bst.quti} note={bst.quti === 'new' ? pick(RP.fresh) : bst.quti === 'out' ? pick(RP.thrown) : null} dv="b-quti" /> : <span className="rp-slot" />}
                {box.coins != null ? <RpBox name="coins" v={box.coins} st={bst.coins} note={bst.coins === 'mem' ? pick(RP.fromMem) : bst.coins === 'out' ? pick(RP.thrown) : null} dv="b-coins" /> : <span className="rp-slot" data-rp="b-coins" />}
              </div>
            </div>
            <div className="rp-link" aria-hidden="true">
              <span className={'rp-arr is-set' + (lk === 'set' || lk === 'first' ? ' is-on' : '')}><svg viewBox="0 0 24 60"><path d="M12 4v48M5 44l7 9 7-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg><b>{lk === 'first' ? 'useState(100)' : 'setCoins'}</b></span>
              <span className={'rp-arr is-use' + (lk === 'use' ? ' is-on' : '')}><svg viewBox="0 0 24 60"><path d="M12 56V8M5 16l7-9 7 9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg><b>useState</b></span>
            </div>
            <div className={'rp-card rp-mem' + (memSt ? ' is-' + memSt : '')} key={'m' + String(mem)}>
              <div className="rp-card-t"><span className="rp-lock">{RP_I.lock}{pick(RP.mem)}</span><small>{pick(RP.memSub)}</small></div>
              <div className="rp-drawer" data-rp="mem"><span>coins</span><b className={mem != null ? '' : 'is-empty'}>{mem != null ? mem : pick(RP.empty)}</b></div>
              {bell ? <span className="rp-bell">{RP_I.bell}{pick(RP.bell)}</span> : null}
            </div>
          </div>
          <PaperBrowser title="kodi-run" url="localhost:5173" short cls="rx-br rp-br">
            <div className="rx-pg rp-pg">
              {page ? (
                <div key={pflash} className={'shop' + (pflash > 1 ? ' rp-flash' : '')}>
                  <p>Tanga: {page.coins}</p>
                  <p>Quti: {page.quti}</p>
                  <button type="button" tabIndex={-1}>Qilich — 50</button>
                </div>
              ) : null}
            </div>
          </PaperBrowser>
          {F.el}
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}

// ── HE: useEffect ──────────────────────────────────────────────────────────
const rpEffCode = (deps) => [
  'import { useState, useEffect } fr\u006Fm "react";',
  '',
  'function App() {',
  '  const [coins, setCoins] = useState(100);',
  '  const [name, setName] = useState("Kodi");',
  '  useEffect(() => {',
  '    console.log("Effekt ishladi");',
  '  }, ' + deps + ');',
  '  return (',
  '    <div className="app">',
  '      <h1>{name}</h1>',
  '      <p>Tanga: {coins}</p>',
  '      <button onClick={() => setCoins(coins - 10)}>Sotib olish</button>',
  '      <button onClick={() => setName("Robo")}>Ism almashsin</button>',
  '    </div>',
  '  );',
  '}'
];
function SHe({ p }) {
  const pick = usePick();
  const c = C.he;
  const [rec, put] = useRec('he');
  const solved = !!(rec && rec.done);
  const [deps, setDeps] = useState(solved ? '[]' : '[coins]');
  const [st, setSt] = useState({ coins: solved ? 80 : 100, name: solved ? 'Robo' : 'Kodi' });
  const [stage, setStage] = useState(solved ? 4 : 0);
  const [cmp, setCmp] = useState(solved ? { old: [], now: [], v: 'none' } : null);
  const [con, setCon] = useState(solved ? 2 : 0);
  const [ed, setEd] = useState(null);
  const [pflash, setPflash] = useState(0);
  const root = useRef(null);
  const M = useMysh(root);
  const later = useTm();
  const prev = useRef([100]);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  // Один цикл: отрисовка → страница → сравнение → эффект или тишина.
  const cycle = (t0, next, arr, first) => {
    let t = t0;
    later(t, () => { setStage(1); setCmp(null); }); t += 550;
    later(t, () => { setSt(next); setPflash((v) => v + 1); setStage(2); }); t += 650;
    later(t, () => {
      setStage(3);
      if (first) { setCmp({ old: null, now: arr, v: 'first' }); return; }
      const old = prev.current;
      setCmp({ old, now: arr, v: 'wait' });
      later(650, () => setCmp({ old, now: arr, v: !arr.length ? 'none' : arr.some((x, i) => x !== old[i]) ? 'diff' : 'same' }));
    }); t += first ? 700 : 1400;
    later(t, () => {
      const run = first || (arr.length && arr.some((x, i) => x !== prev.current[i]));
      setStage(run ? 4 : 5);
      if (run) { setCon((v) => v + 1); sfx('pop', true); }
      prev.current = arr;
    });
    return t + 300;
  };
  useEffect(() => {
    if (solved) return;
    cycle(400, { coins: 100, name: 'Kodi' }, [100], true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const click = (i) => [
    { act: () => M.go('.rp-pg2 button:nth-of-type(' + (i + 1) + ')', 0.5, 0.55, { hand: true }), wait: 850 },
    { act: () => M.click(), wait: 250 }
  ];
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [].concat(
    click(0),
    [{ act: () => { M.hide(); cycle(0, { coins: 90, name: 'Kodi' }, [90]); }, wait: 3100 },
      { say: [{ text: c.say[1], pose: 'point' }] }],
    click(1),
    [{ act: () => { M.hide(); cycle(0, { coins: 90, name: 'Robo' }, [90]); }, wait: 3100 },
      { say: [{ text: c.say[2], pose: 'explain' }] },
      { act: () => { setDeps('[]'); setEd(8); prev.current = []; }, wait: 900 }],
    click(0),
    [{ act: () => { M.hide(); setEd(null); cycle(0, { coins: 80, name: 'Robo' }, []); }, wait: 3100 },
      { say: [{ text: c.say[3], pose: 'smile' }] },
      { act: () => put({ done: true }) }]
  ) });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const cells = (a) => (a && a.length ? a.map((x, i) => <span key={i} className="rp-cell">{x}</span>) : <span className="rp-cell is-empty">[ ]</span>);
  const verdict = cmp && cmp.v !== 'wait' ? pick(RP[cmp.v]) : '';
  const mark = cmp && cmp.old && cmp.v !== 'wait' && cmp.now.length ? (cmp.v === 'diff' ? '≠' : '=') : '';
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene rp-scene rp-he ms-root" ref={root}>
          <div className="rp-ed">
            <RxEditor code={rpEffCode(deps)} hl={stage === 4 ? [6, 7, 8] : []} add={ed ? [ed] : []} tabs={['App.jsx', 'main.jsx']} cur="App.jsx" path="src › App.jsx" cls="r4-tight rp-code" />
          </div>
          <div className="rp-mid">
            <div className="rp-card rp-order">
              <div className="rp-card-t"><span>{pick(RP.order)}</span></div>
              {RP.steps.map((s, i) => (
                <div key={i} className={'rp-step' + (stage === i + 1 || (i === 3 && stage === 4) ? ' is-on' : stage > i + 1 && !(i === 3) ? ' is-done' : '') + (i === 3 && stage === 5 ? ' is-off' : '')}>
                  <i>{i + 1}</i><span>{pick(s)}</span>
                </div>
              ))}
            </div>
            <div className={'rp-card rp-cmp' + (cmp ? ' is-' + cmp.v : '')}>
              <div className="rp-card-t"><span>{pick(RP.cmp)}</span><b className="rp-deps">{deps}</b></div>
              <div className="rp-rows">
                <div className="rp-row"><small>{pick(RP.before)}</small>{cmp && cmp.old ? cells(cmp.old) : <span className="rp-cell is-empty">–</span>}</div>
                <div className="rp-sign" key={mark}>{mark}</div>
                <div className="rp-row"><small>{pick(RP.now)}</small>{cmp ? cells(cmp.now) : <span className="rp-cell is-empty">–</span>}</div>
              </div>
              <span key={verdict} className="rp-verdict">{verdict}</span>
            </div>
          </div>
          <div className="rp-right">
            <PaperBrowser title="kodi-run" url="localhost:5173" short cls="rx-br rp-br">
              <div className="rx-pg rp-pg rp-pg2">
                <div key={pflash} className={'app' + (pflash > 1 ? ' rp-flash' : '')}>
                  <h1>{st.name}</h1>
                  <p>Tanga: {st.coins}</p>
                  <button type="button" tabIndex={-1}>Sotib olish</button>{' '}
                  <button type="button" tabIndex={-1}>Ism almashsin</button>
                </div>
              </div>
            </PaperBrowser>
            <div className="rp-con">
              <div className="rp-con-t">Console</div>
              {con ? <div key={con} className="rp-con-r"><b>{con}</b>Effekt ishladi</div> : <div className="rp-con-r is-empty">›</div>}
            </div>
          </div>
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}

const SCREENS = [
  { id: 'hs', code: 'SHOW', Comp: SHs },
  { id: 'he', code: 'SHOW', Comp: SHe }
];
