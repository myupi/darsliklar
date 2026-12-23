// =============================================================================
// НАБОР УРОКА 30: карта станций, окно сайта ученика (Chrome с адресом), окна кода с полями (одно или два файла),
// переключатель сети (как в Уроке 28). Терминал, проводник, github.com и vercel.com — из Урока 29 (r29-kit.jsx).
// =============================================================================
const R30_SITE_CSS = [
  '.app { display: flex; flex-direction: column; gap: 10px; padding: 4px 2px; font: 14px/1.4 system-ui, sans-serif; color: #1F2433; }',
  'header.top { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 14px; padding: 8px 12px; border-radius: 12px; background: #FFF1EC; }',
  'header.top h1 { display: flex; align-items: center; gap: 6px; margin: 0; font-size: 20px; color: #C2410C; }',
  'header.top h1 svg { width: 18px; height: 18px; }',
  'header.top nav { display: flex; gap: 6px; }',
  'header.top nav a { padding: 3px 9px; border-radius: 8px; background: #fff; color: #1F2433; text-decoration: none; font-weight: 600; font-size: 12.5px; }',
  'header.top nav a.active { background: #FA4F28; color: #fff; }',
  '.lang { margin-left: auto; display: flex; gap: 4px; }',
  '.lang button { padding: 2px 8px; border: 1px solid #E4E2DC; border-radius: 6px; background: #fff; font-size: 11.5px; cursor: pointer; }',
  '.home { display: flex; flex-direction: column; gap: 8px; }',
  'form { display: flex; gap: 6px; }',
  'input { padding: 5px 8px; border: 1px solid #D6D3CC; border-radius: 8px; font-size: 13px; min-width: 0; }',
  'form button { padding: 5px 12px; border: 0; border-radius: 8px; background: #FA4F28; color: #fff; font-weight: 700; cursor: pointer; }',
  '.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px; }',
  '.card { padding: 8px 10px; border-radius: 10px; background: #fff; box-shadow: 0 0 0 1px #E5E7EB; }',
  '.card h3 { margin: 0 0 2px; font-size: 14px; }',
  '.card p { margin: 0 0 6px; font-size: 12px; color: #6B7280; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
  '.like { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border: 1px solid #F3D3C8; border-radius: 999px; background: #FFF7F4; color: #E11D48; font-size: 12px; cursor: pointer; }',
  '.like svg { width: 12px; height: 12px; }',
  '.none { margin: 0; color: #9A3412; }',
  '.page h2 { margin: 0 0 4px; } .page p { margin: 0; color: #4B5563; }'
].join('\n');

// Карта станций: done — сколько пройдено, cur — текущая (1…9).
function R30Map({ cur, lit, big }) {
  const pick = usePick();
  return (
    <ol className={'r30-map' + (big ? ' is-big' : '')} translate="no">
      {UI.stations.map((s, i) => {
        const n = i + 1;
        const on = lit != null ? n <= lit : n < cur;
        return <li key={n} className={(on ? 'is-done' : '') + (n === cur ? ' is-cur' : '')}><i>{n}</i><span>{pick(s)}</span></li>;
      })}
    </ol>
  );
}
// Сайт ученика в окне Chrome: адрес localhost или свой адрес в интернете.
// tr: сайт переводится на язык урока; на станции словарей (st 8) — нет, там языки сайта — само задание.
const R30Site = ({ b, host, cls, empty, bkey, dev, addr, children, tr, stop }) => (
  <RxChrome clock={stop ? false : undefined} key={bkey} b={b} css={R30_SITE_CSS} cls={'r30-br' + (cls ? ' ' + cls : '')} host={host} empty={empty || !b} tab="mening-saytim" dev={dev} devTab="console" addr={addr} tr={tr !== false}>{children}</RxChrome>
);
// Есть что показать в консоли: предупреждения или ошибка сборки.
const hasCon30 = (b) => !!(b && b.ok && ((b.warns || []).length || b.rt));

// Сеть экрана (как в Уроке 28): переключатель и страница, открытая в своём режиме.
function useNet30(init) {
  const [net, setNet0] = useState(init || 'fast');
  const [pg, setPg] = useState({ mode: init || 'fast', n: 0 });
  API_NET.mode = net;
  const setNet = (v) => { API_NET.mode = v; setNet0(v); setPg((o) => ({ mode: v, n: o.n + 1 })); };
  const reload = () => setPg((o) => ({ mode: API_NET.mode, n: o.n + 1 }));
  return { net, setNet, pg, reload };
}
const NETL30 = { fast: 'netFast', slow: 'netSlow', off: 'netOff' };
function R30Net({ N, can }) {
  const pick = usePick();
  return (
    <div className="r28-net r30-net" translate="no">
      <span className="r28-net-l">{pick(UI.net)}:</span>
      <div className="r28-net-chips">
        {['fast', 'slow', 'off'].map((m) => (
          <button key={m} type="button" data-v={'net-' + m} className={'r28-chip is-' + m + (N.net === m ? ' is-on' : '')} disabled={!can} onClick={() => { sfx('tap', true); N.setNet(m); }}>{pick(UI[NETL30[m]])}</button>
        ))}
      </div>
      <button type="button" data-v="reload" className="r28-reload" disabled={!can} onClick={() => { sfx('pop', true); N.reload(); }}>{pick(UI.reload)}</button>
    </div>
  );
}
// Поле ввода в строке кода.
function fld30(o) {
  return (
    <input className={'rx-in' + (o.bad ? ' is-bad' : '')} value={o.val} disabled={!o.can} placeholder={o.ph || ''} size={Math.max(o.w || 6, o.val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={o.label || 'code'} data-v={'in-' + o.k}
      onChange={(e) => o.set(e.target.value.slice(0, 140))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); o.enter(); } }} />
  );
}
