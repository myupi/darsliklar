// =============================================================================
// PK. ПОКАЗ «Память React» (19.12.2026, заказчик: «покажи в графике и с анимациями» → «Да, встрой»; после S6 — ленты
// перерисовок). Полоса идёт по коду ShopButton сверху вниз на каждой отрисовке; let quti — новая коробка каждый раз, coins —
// из памяти React. Курсор жмёт «Qilich» только для вида (страница — сборка движка с нужным значением, щелчок в неё не идёт):
// quti становится 50, страница молчит; setCoins кладёт 50 в память и просит перерисовать; функция идёт заново — quti снова
// 100, coins 50 из памяти. Общие части — tools/rxengine/rx-pk.jsx и rx-pk.css.
// =============================================================================
// Имя обычной коробки — на языке урока: quti в узбекском, box в русском и английском (19.12.2026).
const pkQ = () => (typeof RX_TR !== 'undefined' && RX_TR.l !== 'uz' ? 'box' : 'quti');
const pkShop = (init) => [IMP, '', 'function ShopButton() {', '  let ' + pkQ() + ' = 100;', ST_LINE(init), '', '  function buy() {', '    ' + pkQ() + ' = ' + pkQ() + ' - 50;', '    setCoins(coins - 50);', '  }', '',
  '  return (', '    <div className="shop">', '      <p>Tanga: {coins}</p>', '      <p>Quti: {' + pkQ() + '}</p>', '      <button onClick={buy}>Qilich — 50</button>', '    </div>', '  )', '}', '', EXD + 'ShopButton'];
// Код окна считается при показе: язык урока (rxLang) ставит корень, а не загрузка файла.
const pkCode = () => pkShop(100);
function SPk({ p }) {
  const pick = usePick();
  const c = C.pk;
  const [rec, put] = useRec('pk');
  const solved = !!(rec && rec.done);
  const [ln, setLn] = useState(0);
  const [n, setN] = useState(solved ? 2 : 0);
  const [box, setBox] = useState(solved ? { quti: 100, coins: 50 } : { quti: null, coins: null });
  const [bst, setBst] = useState({});
  const [mem, setMem] = useState(solved ? 50 : null);
  const [memSt, setMemSt] = useState(null);
  const [lk, setLk] = useState(null);
  const [bell, setBell] = useState(false);
  const [page, setPage] = useState(solved ? 50 : 0);
  const [cnt, setCnt] = useState(solved ? { c: 1, r: 1 } : { c: 0, r: 0 });
  const root = useRef(null);
  const M = useMysh(root);
  const F = usePkFly(root);
  const later = usePkTm();
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  // Строки кода 5 и 9 — точки, откуда и куда летит число.
  useEffect(() => {
    const ls = root.current ? root.current.querySelectorAll('.pk-code .rx-ln') : [];
    if (ls[4]) ls[4].setAttribute('data-pk', 'ln5');
    if (ls[8]) ls[8].setAttribute('data-pk', 'ln9');
  });
  // Проход по коду: строка 4 — новая коробка quti, строка 5 — coins: в первый раз кладётся в память, потом берётся из неё.
  const pass = (t0, memV, first) => {
    let t = t0;
    const step = (l, f, w) => { later(t, () => { setLn(l); if (f) f(); }); t += w || 560; };
    step(3);
    step(4, () => { setBox((o) => Object.assign({}, o, { quti: 100 })); setBst((o) => Object.assign({}, o, { quti: 'new' })); }, 650);
    step(5, () => {
      if (first) {
        setMem(100); setMemSt('new'); setLk('first'); later(900, () => setLk(null));
        F.fly('[data-pk="ln5"]', '[data-pk="mem"]', '100');
        later(800, () => { setBox((o) => Object.assign({}, o, { coins: 100 })); setBst((o) => Object.assign({}, o, { coins: 'new' })); });
      } else {
        setLk('use'); later(900, () => setLk(null));
        F.fly('[data-pk="mem"]', '[data-pk="b-coins"]', String(memV), 'is-mem');
        later(800, () => { setBox((o) => Object.assign({}, o, { coins: memV })); setBst((o) => Object.assign({}, o, { coins: 'mem' })); });
      }
    }, 1150);
    step(12, null, 380);
    step(14, () => setPage(first ? 100 : memV), 450);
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
    { act: () => M.go('.pk-hs .rx-pg button', 0.5, 0.55, { hand: true }), wait: 850 },
    { act: () => { M.click(); setCnt({ c: 1, r: 0 }); setLn(8); setBox((o) => Object.assign({}, o, { quti: 50 })); setBst((o) => Object.assign({}, o, { quti: 'ch' })); }, wait: 900 },
    { act: () => { setLn(9); setLk('set'); F.fly('[data-pk="ln9"]', '[data-pk="mem"]', '50'); }, wait: 850 },
    { act: () => { setMem(50); setMemSt('ch'); setBell(true); setLk(null); sfx('pop', true); M.hide(); }, wait: 600 },
    { act: () => setLn(0), wait: 100 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => { setBst({ quti: 'out', coins: 'out' }); setBell(false); }, wait: 700 },
    { act: () => { setBox({ quti: null, coins: null }); setBst({}); setN(2); setCnt({ c: 1, r: 1 }); pass(150, 50, false); }, wait: 4900 },
    { say: [{ text: c.say[2], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const b = page ? pj(SB, pkShop(page)) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene pk-scene pk-hs ms-root" ref={root}>
          <div className="pk-ed">
            <RxEditor code={pkCode()} hl={ln ? [ln] : []} tabs={['App.jsx', SB]} cur={SB} cls="r4-tight pk-code" />
          </div>
          <div className="pk-mid">
            <div className="pk-card">
              <div className="pk-card-t"><span>{pick(PK.thisRender)}</span><b key={n}>{n ? pick(fillL(PK.renderN, { n })) : ''}</b></div>
              <div className="pk-boxes">
                {box.quti != null ? <PkBox name={pkQ()} v={box.quti} st={bst.quti} note={bst.quti === 'new' ? pick(PK.fresh) : bst.quti === 'out' ? pick(PK.thrown) : null} dv="b-quti" /> : <span className="pk-slot" />}
                {box.coins != null ? <PkBox name="coins" v={box.coins} st={bst.coins} note={bst.coins === 'mem' ? pick(PK.fromMem) : bst.coins === 'out' ? pick(PK.thrown) : null} dv="b-coins" /> : <span className="pk-slot" data-pk="b-coins" />}
              </div>
            </div>
            <div className="pk-link" aria-hidden="true">
              <span className={'pk-arr is-set' + (lk === 'set' || lk === 'first' ? ' is-on' : '')}>{PK_I.down}<b translate="no">{lk === 'first' ? 'useState(100)' : 'setCoins'}</b></span>
              <span className={'pk-arr is-use' + (lk === 'use' ? ' is-on' : '')}>{PK_I.up}<b translate="no">useState</b></span>
            </div>
            <div className={'pk-card pk-mem' + (memSt ? ' is-' + memSt : '')} key={'m' + String(mem)}>
              <div className="pk-card-t"><span className="pk-lock">{PK_I.lock}{pick(PK.mem)}</span><small>{pick(PK.memSub)}</small></div>
              <div className="pk-drawer" data-pk="mem" translate="no"><span>coins</span><b className={mem != null ? '' : 'is-empty'}>{mem != null ? mem : pick(PK.empty)}</b></div>
              {bell ? <span className="pk-bell">{PK_I.bell}{pick(PK.bell)}</span> : null}
            </div>
          </div>
          <div className="pk-right">
            <RxChrome key={'pk' + page} b={b} css={R13_CSS} flash={page === 50 ? 1 : 0} cls="r12-br" empty={!b} />
            <R13Count c={cnt.c} r={cnt.r} />
          </div>
          {F.el}
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}
