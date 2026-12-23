// =============================================================================
// PK. ПОКАЗ «React сравнивает» (19.12.2026, заказчик: «покажи в графике и с анимациями» → «Да, встрой»; после S3 — трёх
// запусков массива). Полоса «Порядок»: отрисовка → страница на экране → React сравнивает → эффект (или эффект молчит); окно
// «было / стало» сравнивает массив зависимостей по ячейкам. Курсор жмёт кнопки страницы только для вида (страница — сборка
// движка с нужным состоянием). Консоль — как в Chrome: одинаковые строки одной строкой со счётчиком; при открытии в dev
// эффект пишет дважды (StrictMode, разбор — в S6). Общие части — tools/rxengine/rx-pk.jsx и rx-pk.css.
// =============================================================================
const PK_LOG = 'console.log("Effekt ishladi");';
const pkApp = (deps, st) => appOf(Object.assign({ body: fxL([PK_LOG], deps) }, st ? { coins: st.coins, who: st.name } : {}));
function SPk({ p }) {
  const c = C.pk;
  const [rec, put] = useRec('pk');
  const solved = !!(rec && rec.done);
  const [deps, setDeps] = useState(solved ? '[]' : '[coins]');
  const [st, setSt] = useState({ coins: solved ? 90 : 100, name: 'Kodi' });
  const [stage, setStage] = useState(solved ? 5 : 0);
  const [cmp, setCmp] = useState(solved ? { old: [], now: [], v: 'none' } : null);
  const [con, setCon] = useState(solved ? 2 : 0);
  const [ed, setEd] = useState(null);
  const [pflash, setPflash] = useState(0);
  const root = useRef(null);
  const M = useMysh(root);
  const later = usePkTm();
  const prev = useRef([100]);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  // Один цикл: отрисовка → страница → сравнение → эффект или тишина. first — страница только открылась (в dev эффект дважды).
  const cycle = (t0, next, arr, first) => {
    let t = t0;
    later(t, () => { setStage(1); setCmp(null); }); t += 500;
    later(t, () => { setSt(next); setPflash((v) => v + 1); setStage(2); }); t += 600;
    later(t, () => {
      setStage(3);
      if (first) { setCmp({ old: null, now: arr, v: 'first' }); return; }
      const old = prev.current;
      setCmp({ old, now: arr, v: 'wait' });
      later(600, () => setCmp({ old, now: arr, v: !arr.length ? 'none' : arr.some((x, i) => x !== old[i]) ? 'diff' : 'same' }));
    }); t += first ? 700 : 1300;
    later(t, () => {
      const run = first || (arr.length && arr.some((x, i) => x !== prev.current[i]));
      setStage(run ? 4 : 5);
      if (run) { setCon((v) => v + (first ? 2 : 1)); sfx('pop', true); }
      prev.current = arr;
    });
    return t + 300;
  };
  useEffect(() => {
    if (solved) return;
    cycle(400, { coins: 100, name: 'Kodi' }, [100], true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const click = (txt) => [
    { act: () => { const el = [...(root.current ? root.current.querySelectorAll('.rx-pg button') : [])].find((x) => x.textContent.trim() === rxTr(txt)); if (el) el.setAttribute('data-pk', 'go'); M.go('[data-pk="go"]', 0.5, 0.55, { hand: true }); }, wait: 850 },
    { act: () => { M.click(); const el = root.current && root.current.querySelector('[data-pk="go"]'); if (el) el.removeAttribute('data-pk'); }, wait: 250 }
  ];
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [].concat(
    click(BUY),
    [{ act: () => { M.hide(); cycle(0, { coins: 90, name: 'Kodi' }, [90]); }, wait: 2900 },
      { say: [{ text: c.say[1], pose: 'point' }] }],
    click(NAME),
    [{ act: () => { M.hide(); cycle(0, { coins: 90, name: 'Robo' }, [90]); }, wait: 2900 },
      { say: [{ text: c.say[2], pose: 'explain' }] },
      // Пустой массив: код сохранён — страница открывается заново (консоль чистая), потом покупка.
      { act: () => { setSt({ coins: 100, name: 'Kodi' }); setDeps('[]'); setEd(lnOf(pkApp('[]'), '}, [])')); setCon(0); setStage(0); setCmp(null); prev.current = []; cycle(150, { coins: 100, name: 'Kodi' }, [], true); }, wait: 2050 }],
    click(BUY),
    [{ act: () => { M.hide(); setEd(null); cycle(0, { coins: 90, name: 'Kodi' }, []); }, wait: 2900 },
      { say: [{ text: c.say[3], pose: 'smile' }] },
      { act: () => put({ done: true }) }]
  ) });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = pkApp(deps);
  const effL = [lnOf(code, 'useEffect(() =>'), lnOf(code, PK_LOG), lnOf(code, '}, [')];
  const files = filesOf(pkApp(deps, st));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene pk-scene pk-he ms-root" ref={root}>
          <div className="pk-ed">
            <RxEditor code={code} hl={stage === 4 ? effL : []} add={ed ? [ed] : []} tabs={[AF, MF]} cur={AF} path={filePath(AF)} cls="r4-tight pk-code" />
          </div>
          <div className="pk-mid">
            <PkOrder st={stage} />
            <PkCmp deps={deps} cmp={cmp} />
          </div>
          <div className="pk-right">
            <RxChrome key={'pk' + pflash} b={projOf(files)} css={R25_CSS} flash={pflash > 1 ? 1 : 0} cls="r12-br" />
            <PkCon n={con} text="Effekt ishladi" />
          </div>
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}
