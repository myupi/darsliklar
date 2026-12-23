// =============================================================================
// ЭКРАН «Uyda tekshiramiz» (19.12.2026, заказчик: «Все пять») — показ настоящего Chrome DevTools: вкладка Network,
// список No throttling → Slow 4G, F5 — сначала «Yuklanmoqda…», потом список; → Offline, F5 — catch, текст ошибки и
// «Qayta urinish»; → No throttling обратно. Так ученик дома проверяет loading и catch без переключателя урока. Пункты
// списка — как в Chrome (Disabled · Presets: Fast 4G, Slow 4G, 3G · Offline · Custom). Slow 4G здесь — режим урока
// «sekin» (+3 с), Offline — «yo'q». Курсор — tools/mysh, кнопки урока не жмёт.
// =============================================================================
const NT_THR = { none: 'No throttling', slow: 'Slow 4G', off: 'Offline' };
const ntSvg = (d, k) => <svg viewBox="0 0 16 16" aria-hidden="true" className={k ? 'is-' + k : null}><path d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const NT_I = {
  clear: ntSvg('M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM4.1 4.1l7.8 7.8'),
  filter: ntSvg('M2.5 3.5h11L9.5 8.5v4l-3 1.5V8.5z'),
  find: ntSvg('M7 2.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM10.3 10.3l3.2 3.2'),
  wifi: ntSvg('M2 6.5a8.5 8.5 0 0 1 12 0M4.3 9a5.3 5.3 0 0 1 7.4 0M8 12.2h.01'),
  up: ntSvg('M8 12.5V3.5M4.5 7 8 3.5 11.5 7M3 13.5h10'),
  down: ntSvg('M8 3.5v9M4.5 9 8 12.5 11.5 9M3 13.5h10')
};
function NtBar({ thr, dd }) {
  const it = (k, t) => <span className={'r28-nt-it' + (thr === k ? ' is-on' : '')} data-v={'thr-' + k}>{t}</span>;
  return (
    <div className="r28-nt-bar" translate="no">
      <div className="r28-nt-row">
        <i className="r28-nt-rec" /><span className="r28-nt-ic">{NT_I.clear}</span><b className="r28-nt-sep" />
        <span className="r28-nt-ic">{NT_I.filter}</span><span className="r28-nt-ic">{NT_I.find}</span><b className="r28-nt-sep" />
        <span className="r28-nt-cb"><i />Preserve log</span><span className="r28-nt-cb"><i />Disable cache</span>
        <span className={'r28-nt-sel' + (thr !== 'none' ? ' is-thr' : '')} data-v="thr">{NT_THR[thr]}<em /></span>
        <span className="r28-nt-ic">{NT_I.wifi}</span><b className="r28-nt-sep" />
        <span className="r28-nt-ic">{NT_I.up}</span><span className="r28-nt-ic">{NT_I.down}</span>
      </div>
      <div className="r28-nt-row is-f">
        <span className="r28-nt-flt">Filter</span>
        {['All', 'Fetch/XHR', 'Doc', 'CSS', 'JS', 'Font', 'Img', 'Media', 'Other'].map((t, i) => <span key={t} className={'r28-nt-chip' + (i === 0 ? ' is-on' : '')}>{t}</span>)}
      </div>
      {dd ? (
        <div className="r28-nt-dd">
          <small>Disabled</small>{it('none', 'No throttling')}
          <small>Presets</small><span className="r28-nt-it">Fast 4G</span>{it('slow', 'Slow 4G')}<span className="r28-nt-it">3G</span>
          {it('off', 'Offline')}
          <small>Custom</small><span className="r28-nt-it">Add…</span>
        </div>
      ) : null}
    </div>
  );
}
function SNt({ p }) {
  const c = C.nt;
  const [rec, put] = useRec('nt');
  const solved = !!(rec && rec.done);
  const N = useNetPage('fast');
  const [thr, setThr] = useState('none');
  const [dd, setDd] = useState(false);
  const [key, setKey] = useState(null);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const pick3 = (k, net) => [
    { act: () => M.go('[data-v="thr"]', 0.5, 0.55, { hand: true }), wait: 850 },
    { act: () => { M.click(); setDd(true); }, wait: 650 },
    { act: () => M.go('[data-v="thr-' + k + '"]', 0.4, 0.55, { hand: true }), wait: 800 },
    { act: () => { M.click(); setDd(false); setThr(k); N.setNet(net); }, wait: 550 }
  ];
  const f5 = [
    { act: () => { M.hide(); setKey('F5'); sfx('tap', true); N.reload(); }, wait: 700 },
    { act: () => setKey(null), wait: 100 }
  ];
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [].concat(
    pick3('slow', 'slow'), f5,
    [{ say: [{ text: c.say[1], pose: 'point' }] }],
    pick3('off', 'off'), f5,
    [{ say: [{ text: c.say[2], pose: 'explain' }] }],
    pick3('none', 'fast'),
    [{ act: () => M.hide(), wait: 150 }, { say: [{ text: c.say[3], pose: 'smile' }] }, { act: () => put({ done: true }) }]
  ) });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const b = buildOf(filesOf(S5_APP), N.pg.mode);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r28-nt ms-root" ref={root}>
          <RxChrome key={'nt:' + N.pg.n} b={b} css={R28_CSS} dev devTab="network" net netBar={<NtBar thr={thr} dd={dd} />} cls="r28-nt-br" flash={N.pg.n} />
          {key ? <span className="r28-nt-key" translate="no"><kbd>{key}</kbd></span> : null}
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}
