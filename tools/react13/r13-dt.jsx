// =============================================================================
// ЭКРАН «React Developer Tools» (19.12.2026, заказчик: «Все пять» — показ, откуда берётся окно Components). Показ «как на
// видео»: Google → Chrome Web Store → Add to Chrome → окно Chrome «Add extension» → сообщение «has been added» → свой сайт,
// F12 → в DevTools новая вкладка Components, курсор её открывает. Страница магазина свёрстана как настоящая в 1280 px и
// уменьшается целиком (1em = 16 px настоящей страницы, как nodejs.org в Уроке 2). Курсор — tools/mysh, кнопки урока не жмёт.
// Слова Chrome и магазина — английские, как в настоящих (сверено 19.12.2026: страница расширения, версия 8.0.1).
// =============================================================================
const DtAtom = ({ cls }) => (
  <svg viewBox="-11.5 -10.23 23 20.46" className={cls} aria-hidden="true"><circle r="2.05" fill="currentColor" /><g stroke="currentColor" strokeWidth="1" fill="none"><ellipse rx="11" ry="4.2" /><ellipse rx="11" ry="4.2" transform="rotate(60)" /><ellipse rx="11" ry="4.2" transform="rotate(120)" /></g></svg>
);
const dtSvg = (d) => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={d} /></svg>;
const DT_I = {
  find: dtSvg('M9.5 3a6.5 6.5 0 0 1 5.2 10.4l5.4 5.4-1.4 1.4-5.4-5.4A6.5 6.5 0 1 1 9.5 3zm0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z'),
  dots: dtSvg('M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'),
  apps: dtSvg('M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'),
  info: dtSvg('M11 17h2v-6h-2v6zm1-15C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM11 9h2V7h-2v2z'),
  star: dtSvg('M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z'),
  share: dtSvg('M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z'),
  puzzle: dtSvg('M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4c-1.1 0-2 .9-2 2v3.8h1.5a2.7 2.7 0 0 1 0 5.4H2V20c0 1.1.9 2 2 2h3.8v-1.5a2.7 2.7 0 0 1 5.4 0V22H17c1.1 0 2-.9 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z')
};
const DtIcon = ({ sm }) => <i className={'r13-cws-ico' + (sm ? ' is-sm' : '')}><DtAtom /></i>;
// Логотип магазина: сумка с кругом Chrome.
const DtBag = () => (
  <i className="r13-cws-bag">
    <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 9V7.5a5 5 0 0 1 10 0V9" fill="none" stroke="#9AA0A6" strokeWidth="2" /><path d="M5 9h22l-1.5 17.3a2 2 0 0 1-2 1.7H8.5a2 2 0 0 1-2-1.7z" fill="#F1F3F4" stroke="#DADCE0" /></svg>
    <i className="r13-chr" />
  </i>
);
function DtGoogle({ q, results }) {
  return (
    <div className="r13-goo" translate="no">
      {results ? (
        <div className="r13-goo-res">
          <div className="r13-goo-top"><span className="r13-goo-logo is-sm"><b>G</b><b>o</b><b>o</b><b>g</b><b>l</b><b>e</b></span><span className="r13-goo-box is-sm">{q}</span></div>
          <div className="r13-goo-hit" data-dt="hit">
            <small>chromewebstore.google.com › detail › react-developer-tools</small>
            <span className="r13-goo-t">React Developer Tools - Chrome Web Store</span>
            <p>Adds React debugging tools to the Chrome Developer Tools.</p>
          </div>
          <div className="r13-goo-hit is-dim">
            <small>react.dev › learn › react-developer-tools</small>
            <span className="r13-goo-t">React Developer Tools – React</span>
            <p>Use React Developer Tools to inspect React components, edit props and state...</p>
          </div>
        </div>
      ) : (
        <div className="r13-goo-home">
          <span className="r13-goo-logo"><b>G</b><b>o</b><b>o</b><b>g</b><b>l</b><b>e</b></span>
          <span className="r13-goo-box" data-dt="gbox">{q ? <>{q}<i className="r5-caret" /></> : ''}</span>
        </div>
      )}
    </div>
  );
}
function DtStore({ added, dlg, bub }) {
  return (
    <div className="r13-cws" translate="no">
      <div className="r13-cws-pg">
        <div className="r13-cws-top">
          <span className="r13-cws-logo"><DtBag /><span>chrome web store</span></span>
          <span className="r13-cws-q">{DT_I.find}<span>Search extensions and themes</span></span>
          <span className="r13-cws-ic">{DT_I.dots}</span><span className="r13-cws-ic">{DT_I.apps}</span>
          <span className="r13-cws-in">Sign in</span>
        </div>
        <div className="r13-cws-tabs"><span>Discover</span><span className="is-on">Extensions</span><span>Themes</span></div>
        <div className="r13-cws-main">
          <div className="r13-cws-head">
            <DtIcon /><h1>React Developer Tools</h1>
            <span className={'r13-cws-add' + (added ? ' is-rm' : '')} data-dt="add">{added ? 'Remove from Chrome' : 'Add to Chrome'}</span>
          </div>
          <div className="r13-cws-stats">
            <span><b>3.6{DT_I.star}<i className="r13-cws-inf">{DT_I.info}</i></b><small className="is-a">1.6K ratings</small></span>
            <span><b>5M</b><small>users</small></span>
            <span><b>This week</b><small>latest update</small></span>
          </div>
          <div className="r13-cws-chips"><span>Extension</span><span>Developer Tools</span><span className="is-share">{DT_I.share}Share</span></div>
          <div className="r13-cws-shot">
            <div className="r13-cws-shot-pg">todos</div>
            <div className="r13-cws-shot-dev">
              <span>Elements</span><span>Sources</span><span>Console</span><span className="is-on"><DtAtom />Components</span><span><DtAtom />Profiler</span><span>Performance</span><span>Network</span>
            </div>
            <div className="r13-cws-shot-tree"><span>▾ App</span><span style={{ '--d': 1 }}>▾ Header</span><span className="is-on" style={{ '--d': 2 }}>TodoTextInput</span><span style={{ '--d': 1 }}>▾ MainSection</span></div>
          </div>
        </div>
        {dlg ? (
          <div className="r13-cws-dlg">
            <div className="r13-cws-dh"><DtIcon sm /><b>Add "React Developer Tools"?</b></div>
            <p>It can:</p>
            <p className="is-li">Read and change all your data on all websites</p>
            <div className="r13-cws-db"><span className="is-ok" data-dt="ok">Add extension</span><span>Cancel</span></div>
          </div>
        ) : null}
        {bub ? (
          <div className="r13-cws-bub">
            <DtIcon sm />
            <div><b>React Developer Tools has been added to Chrome</b><small>Use this extension by clicking on this icon. {DT_I.puzzle}</small></div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
const DT_URL = {
  google: ['Google', 'google.com'],
  results: ['react developer tools - Google', 'google.com/search?q=react+developer+tools'],
  store: ['React Developer Tools - Chrome Web Store', 'chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi']
};
function SDt({ p }) {
  const c = C.dt;
  const [rec, put] = useRec('dt');
  const solved = !!(rec && rec.done);
  const [pg, setPg] = useState(solved ? 'site' : 'google');
  const [gq, setGq] = useState('');
  const [dlg, setDlg] = useState(false);
  const [added, setAdded] = useState(solved);
  const [bub, setBub] = useState(false);
  const [f12, setF12] = useState(false);
  const [dev, setDev] = useState(solved);
  const [tab, setTab] = useState(solved ? 'components' : 'elements');
  const root = useRef(null);
  const M = useMysh(root);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms));
  const typeIn = (set, text, ms) => { for (let i = 1; i <= text.length; i++) later(i * ms, () => set(text.slice(0, i))); };
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  // Google и магазин — под первую реплику (по таймерам от начала экрана).
  useEffect(() => {
    if (solved) return;
    later(600, () => M.go('[data-dt="gbox"]', 0.3, 0.5));
    later(1400, () => { M.click(); typeIn(setGq, 'react developer tools', 55); });
    later(2800, () => setPg('results'));
    later(3200, () => M.go('[data-dt="hit"] .r13-goo-t', 0.35, 0.5, { hand: true }));
    later(4100, () => { M.click(); setPg('store'); });
    later(4600, () => M.hide());
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const toStore = () => { tm.current.forEach(clearTimeout); tm.current = []; setGq('react developer tools'); setPg('store'); };
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => toStore(), wait: 150 },
    { say: [{ text: c.say[1], pose: 'point' }] },
    { act: () => M.go('[data-dt="add"]', 0.5, 0.5, { hand: true }), wait: 850 },
    { act: () => { M.click(); setDlg(true); }, wait: 800 },
    { act: () => M.go('[data-dt="ok"]', 0.5, 0.5, { hand: true }), wait: 850 },
    { act: () => { M.click(); setDlg(false); setAdded(true); setBub(true); sfx('pop', true); }, wait: 900 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => { M.hide(); setBub(false); setPg('site'); }, wait: 900 },
    { act: () => { setF12(true); sfx('tap', true); }, wait: 450 },
    { act: () => setDev(true), wait: 1000 },
    { act: () => { setF12(false); M.go('.r13-dt .rx-dev-react', 0.5, 0.5, { hand: true }); }, wait: 850 },
    { act: () => { M.click(); setTab('components'); }, wait: 700 },
    { say: [{ text: c.say[3], pose: 'explain' }] },
    { act: () => { M.hide(); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const site = pg === 'site';
  const [title, url] = site ? [null, null] : DT_URL[pg];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene r13-dt ms-root' + (dev && tab !== 'components' ? ' is-new' : '')} ref={root}>
          {site ? (
            <RxChrome key="site" b={pj(SB, S1_CODE)} css={R13_CSS} dev={dev} devTab={tab} react cls="r13-dtc" />
          ) : (
            <PaperBrowser title={title} url={url} short cls="rx-br r13-web">
              {pg === 'store' ? <DtStore added={added} dlg={dlg} bub={bub} /> : <DtGoogle q={gq} results={pg === 'results'} />}
            </PaperBrowser>
          )}
          {f12 ? <span className="r13-f12" translate="no"><kbd>F12</kbd><small>Mac: Cmd Option I</small></span> : null}
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}
