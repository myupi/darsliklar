// ── КАРТИНКА ВОПРОСА ТЕСТОВ КУРСА «GIT И GITHUB» (13.12.2026) ──
// Как в уроках курса (tools/gitkit): терминал Git Bash в VS Code, граф коммитов (main — нижняя полоса), две папки
// «Kompyuter» и «GitHub», файл в редакторе (конфликт), окно сайта (GitHub, Vercel, GitHub Pages).
// Ответы Git в терминале — настоящие: их снимает учебный Git (tools/gitkit/gk-engine.jsx) в проверке
// node tools/webtest/gitcheck.mjs и кладёт в git/real.json; сборка подставляет их в вопрос (q.term, q.graph, q.sides, q.file).
// Строка-ответ, о которой спрашивают, закрыта «?»; после верного ответа терминал показывает настоящий вывод (q.reveal).
// Картинка ужимается целиком (zoom) по свободному месту теста; на ноутбуке части стоят рядом, на телефоне — друг под другом.
const gqL = (x, L) => (x && typeof x === 'object' && !Array.isArray(x) ? (x[L] != null ? x[L] : x.uz) : x);
const GqSlot = () => <span className="gq-slot">?</span>;
const gqSlots = (t) => String(t).split(/(___)/).map((p, j) => (p === '___' ? <GqSlot key={j} /> : p));
function GqPrompt({ p }) {
  if (p === '___') return <span className="gq-pr"><GqSlot /><i> $</i></span>;
  const m = String(p).match(/^(\S+)(?: (\([^)]+\)))? \$$/);
  if (!m) return <span className="gq-pr">{p}</span>;
  return <span className="gq-pr"><b className="gq-pr-w">{m[1]}</b>{m[2] ? <b className="gq-pr-b"> {m[2]}</b> : null}<i> $</i></span>;
}
function GqOut({ o, L }) {
  if (o.c === 'ls' && o.items) return <span className="gq-o gq-ls">{o.items.map((x, i) => <span key={i} className={/\/$/.test(x) ? 'is-dir' : ''}>{x}</span>)}</span>;
  if (o.hash && o.msg !== undefined) return <span className="gq-o"><b className="gq-y">{o.hash}</b>{o.lab ? <b className="gq-cy">{o.lab}</b> : null} {o.msg}</span>;
  const t = gqL(o.t, L);
  return <span className={'gq-o' + (o.c ? ' is-' + o.c : '')}>{t === '___' ? <GqSlot /> : t ? gqSlots(t) : ' '}</span>;
}
// hl — куски текста строк, о которых спрашивает вопрос: такие строки подсвечены (не ответ, а место, куда смотреть).
const gqHit = (t, hl) => !!(hl && hl.length && t && hl.some((x) => String(t).indexOf(x) >= 0));
function GqTerm({ lines, L, fresh, hl }) {
  return (
    <div className={'gq-term' + (fresh ? ' is-fresh' : '')}>
      <div className="gq-term-h"><span>TERMINAL</span><span className="gq-term-sh">bash</span></div>
      <div className="gq-term-b">
        {lines.map((h, i) => (h.k === 'cmd'
          ? <div key={i} className={'gq-line' + (gqHit(h.t, hl) ? ' is-mark' : '')}><GqPrompt p={h.p} />{h.t ? ' ' : ''}{h.t ? gqSlots(h.t) : null}</div>
          : <div key={i} className={'gq-line' + (gqHit(h.items ? h.items.join(' ') : h.msg !== undefined ? h.msg : gqL(h.t, L), hl) ? ' is-mark' : '')}><GqOut o={h} L={L} /></div>))}
      </div>
    </div>
  );
}
// Граф: { c: [{ m, lane, par: [номер] }], br: [{ n, at, lane }], head } — main (полоса 0) внизу, старые коммиты слева.
function GqGraph({ g, L, title, hl }) {
  const lanes = Math.max(1, ...g.c.map((x) => x.lane + 1));
  const W = g.c.length > 4 ? 90 : 98, H = 50, padX = g.c.length > 4 ? 46 : 52, top = 30; // пять commit — плотнее: на телефоне 360 px граф был мельче 0.6
  const w = padX * 2 + Math.max(0, g.c.length - 1) * W + 40;
  const h = top + lanes * H + 4;
  const X = (i) => padX + i * W; const Y = (lane) => top + (lanes - 1 - lane) * H + 10;
  const tipOf = {}; g.br.forEach((b) => { (tipOf[b.at] = tipOf[b.at] || []).push(b); });
  const cut = (s) => (s.length > 15 ? s.slice(0, 14) + '…' : s);
  return (
    <div className="gq-card gq-graph">
      <div className="gq-card-h">{gqL(title, L) || gqL({ uz: 'Tarix', ru: 'История', en: 'History' }, L)}</div>
      <svg viewBox={'0 0 ' + w + ' ' + h} width={w} height={h} aria-hidden="true">
        {g.c.map((x, i) => x.par.map((p, j) => {
          const a = g.c[p]; const x1 = X(p), y1 = Y(a.lane), x2 = X(i), y2 = Y(x.lane);
          return <path key={i + '-' + j} d={y1 === y2 ? 'M' + x1 + ' ' + y1 + 'H' + x2 : 'M' + x1 + ' ' + y1 + 'C' + (x1 + W * 0.6) + ' ' + y1 + ' ' + (x2 - W * 0.6) + ' ' + y2 + ' ' + x2 + ' ' + y2} fill="none" stroke={x.lane === 0 && a.lane === 0 ? '#FA4F28' : '#7C3AED'} strokeWidth="3" />;
        }))}
        {g.c.map((x, i) => (
          <g key={i}>
            {hl && gqL(x.m, L) === hl ? <circle cx={X(i)} cy={Y(x.lane)} r="17" fill="rgba(250, 79, 40, .18)" stroke="#FA4F28" strokeWidth="1.5" strokeDasharray="3 3" /> : null}
            <circle cx={X(i)} cy={Y(x.lane)} r="9" fill="#fff" stroke={x.lane === 0 ? '#FA4F28' : '#7C3AED'} strokeWidth="3" />
            {x.q ? <text x={X(i)} y={Y(x.lane) + 4} textAnchor="middle" className="gq-g-q">?</text> : null}
            <text x={X(i)} y={Y(x.lane) + 25} textAnchor="middle" className="gq-g-m">{cut(gqL(x.m, L))}</text>
          </g>
        ))}
        {Object.keys(tipOf).map((k) => tipOf[k].map((b, j) => {
          const i = +k; const head = g.head === b.n;
          const tw = b.n.length * 7 + 14 + (head ? 12 : 0);
          return (
            <g key={b.n}>
              <rect x={X(i) + 14} y={Y(b.lane) - 22 - j * 18} width={tw} height="16" rx="8" fill={b.lane === 0 ? '#FFF1EC' : '#F3EEFF'} stroke={b.lane === 0 ? '#FA4F28' : '#7C3AED'} />
              <text x={X(i) + 21} y={Y(b.lane) - 10.5 - j * 18} className="gq-g-b" fill={b.lane === 0 ? '#C2410C' : '#6D28D9'}>{(head ? '● ' : '') + b.n}</text>
            </g>
          );
        }))}
      </svg>
    </div>
  );
}
// Две папки: { pc: [сообщения], hub: [сообщения] | null } — кружки commit по порядку, новые справа.
function GqSides({ s, L }) {
  const col = (lab, list, cls) => (
    <div className={'gq-side ' + cls}>
      <div className="gq-side-h">{gqL(lab, L)}</div>
      <div className="gq-side-b">
        {list === null ? <span className="gq-side-empty">{gqL({ uz: "repozitoriy yo'q", ru: 'репозитория нет', en: 'no repository' }, L)}</span>
          : !list.length ? <span className="gq-side-empty">{gqL({ uz: "bo'sh", ru: 'пусто', en: 'empty' }, L)}</span>
          : list.map((m, i) => <span key={i} className="gq-side-c"><i />{gqL(m, L)}</span>)}
      </div>
    </div>
  );
  return (
    <div className="gq-card gq-sides">
      {col({ uz: 'Kompyuter', ru: 'Компьютер', en: 'Computer' }, s.pc, 'is-pc')}
      {col('GitHub', s.hub, 'is-hub')}
    </div>
  );
}
// Файл в редакторе VS Code (конфликт): { name, lines, mark: [номера] }.
function GqFile({ f }) {
  return (
    <div className="gq-ed">
      <div className="gq-ed-h"><span className="gq-ed-tab">{f.name}</span></div>
      <div className="gq-ed-b">
        {f.lines.map((t, i) => {
          const k = /^<<<<<<< /.test(t) ? ' is-ours' : /^=======$/.test(t) ? ' is-mid' : /^>>>>>>> /.test(t) ? ' is-theirs' : '';
          const no = (f.from || 1) + i;
          return <div key={i} className={'gq-ln' + k + ((f.mark || []).indexOf(no) >= 0 ? ' is-mark' : '')}><span className="gq-no">{no}</span><span>{t === '___' ? <GqSlot /> : t || ' '}</span></div>;
        })}
      </div>
    </div>
  );
}
// Окно сайта: { url, tab, rows: [[вид, …]] } — простые строки страницы GitHub, Vercel, Pages.
// Виды: ['h', текст] заголовок · ['sub', текст] серый · ['tabs', [имена], активная] · ['file', имя, commit] · ['dir', имя, commit]
// · ['btn', текст, 'g'|'o'|'w'] · ['banner', текст, кнопка] · ['pill', текст, цвет] · ['dep', метка, состояние, ветка, commit]
// · ['field', подпись, значение] · ['site', заголовок, текст] · ['err', текст] · ['note', текст] · ['row', текст, правое].
function GqPage({ p, L, hl }) {
  const T = (x) => { const v = gqL(x, L); return v === '___' ? <GqSlot /> : v; };
  const row = (r, i) => {
    const [k, a, b, c, d] = r;
    if (k === 'h') return <div key={i} className="gq-p-h">{T(a)}</div>;
    if (k === 'sub') return <div key={i} className="gq-p-sub">{T(a)}</div>;
    if (k === 'tabs') return <div key={i} className="gq-p-tabs">{a.map((t, j) => <span key={j} className={j === b ? 'is-on' : ''}>{T(t)}</span>)}</div>;
    if (k === 'file' || k === 'dir') return <div key={i} className="gq-p-file"><i className={k === 'dir' ? 'is-dir' : ''} /><b>{T(a)}</b><span>{T(b)}</span></div>;
    if (k === 'btn') return <div key={i} className="gq-p-btnrow"><span className={'gq-p-btn is-' + (b || 'w')}>{T(a)}</span></div>;
    if (k === 'banner') return <div key={i} className="gq-p-banner"><span>{T(a)}</span>{b ? <span className="gq-p-btn is-g">{T(b)}</span> : null}</div>;
    if (k === 'pill') return <div key={i} className="gq-p-btnrow"><span className={'gq-p-pill is-' + (b || 'g')}>{T(a)}</span>{c ? <span className="gq-p-pt">{T(c)}</span> : null}</div>;
    if (k === 'dep') return <div key={i} className="gq-p-dep"><span className={'gq-p-tag is-' + (/Prod/.test(a) ? 'prod' : 'pv')}>{T(a)}</span><span className={'gq-p-st is-' + (/Ready/.test(b) ? 'ok' : /Build/.test(b) ? 'wait' : 'q')}><i />{T(b) === '___' ? <GqSlot /> : T(b)}</span><span className="gq-p-br">{T(c)}</span><span className="gq-p-msg">{T(d)}</span></div>;
    if (k === 'field') return <div key={i} className="gq-p-field"><span>{T(a)}</span><b>{T(b) === '___' ? <GqSlot /> : T(b)}</b></div>;
    if (k === 'site') return <div key={i} className="gq-p-site"><b>{T(a)}</b><span>{T(b)}</span></div>;
    if (k === 'err') return <div key={i} className="gq-p-err">{T(a)}</div>;
    if (k === 'row') return <div key={i} className="gq-p-row"><span>{T(a)}</span><b>{T(b)}</b></div>;
    return <div key={i} className="gq-p-note">{T(a)}</div>;
  };
  return (
    <div className="gq-br">
      <div className="gq-br-bar"><span className="gq-br-tab"><i />{T(p.tab) || 'GitHub'}</span></div>
      <div className="gq-br-tool"><span className="gq-br-url">{T(p.url) === '___' ? <GqSlot /> : T(p.url)}</span></div>
      <div className="gq-br-b">{p.rows.map((r, i) => ((hl || []).indexOf(i) >= 0 ? <div key={i} className="gq-p-mark">{row(r, i)}</div> : row(r, i)))}</div>
    </div>
  );
}
function GqVis({ q, L, ok }) {
  const box = useRef(null); const inner = useRef(null);
  const tick = useAqFit(box, [ok]);
  const fresh = !!(ok && q.reveal);
  const term = fresh ? q.reveal : q.term;
  useEffect(() => {
    const f = aqFree(box.current); const el = inner.current;
    if (!f || !el) return;
    const parts = el.children.length;
    el.style.zoom = '1'; el.style.setProperty('--gqz', '1'); el.removeAttribute('data-row'); el.removeAttribute('data-solo'); el.removeAttribute('data-tight');
    el.querySelectorAll('.gq-term-b, .gq-ed-b, .gq-br-b').forEach((b) => { b.style.maxHeight = ''; b.scrollTop = 0; });
    if (parts > 1 && f.width >= 600) el.setAttribute('data-row', '');
    const fit = () => Math.min((f.free - 4) / Math.max(1, el.scrollHeight), f.width / Math.max(1, el.scrollWidth));
    let z = fit();
    // телефон, после ответа тесно: второстепенная часть (граф, окно) прячется — главное (терминал) остаётся читаемым
    if (z < 0.62 && parts > 1 && !el.hasAttribute('data-row')) { el.setAttribute('data-solo', ''); z = fit(); }
    // тесно — прячем заголовок карточки («История»): граф остаётся читаемым (23.12.2026)
    if (z < 0.64) { el.setAttribute('data-tight', ''); z = fit(); }
    // Не мельче 0.6 (после ответа на телефоне картинка ужималась до 0.45): вместо этого самая высокая часть показывает
    // свой кусок — терминал конец (там ответ), файл — помеченную строку, окно сайта — верх.
    if (z < 0.6) {
      z = 0.6;
      const need = el.scrollHeight - (f.free - 4) / z;
      const bodies = Array.prototype.filter.call(el.querySelectorAll('.gq-term-b, .gq-ed-b, .gq-br-b'), (b) => b.offsetParent);
      const b = bodies.sort((x, y) => y.offsetHeight - x.offsetHeight)[0];
      if (b && need > 0) {
        b.style.maxHeight = Math.max(44, b.offsetHeight - need - 2) + 'px';
        const mk = b.querySelector('.is-mark');
        b.scrollTop = b.classList.contains('gq-term-b') ? b.scrollHeight : mk ? Math.max(0, mk.offsetTop - b.offsetTop - 20) : 0;
      }
      z = Math.min(z, fit());
    }
    // места много — картинка крупнее (до 1.45): граф и короткий терминал не должны быть мелкими
    const zz = Math.max(0.45, Math.min(1.45, Math.floor(z * 100) / 100));
    el.style.zoom = String(zz); el.style.setProperty('--gqz', String(zz));
  }, [tick, ok]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={box} className="gq-vis">
      <div ref={inner} className="gq-in">
        {term ? <GqTerm lines={term} L={L} fresh={fresh} hl={q.hl && q.hl.t} /> : null}
        {q.file ? <GqFile f={q.file} /> : null}
        {q.graph ? <GqGraph g={q.graph} L={L} title={q.graphTitle} hl={q.hl && q.hl.c} /> : null}
        {q.sides ? <GqSides s={q.sides} L={L} /> : null}
        {q.page ? <GqPage p={q.page} L={L} hl={q.hl && q.hl.p} /> : null}
      </div>
    </div>
  );
}
function gqAutoVis(list) {
  list.forEach((q) => {
    ['uz', 'ru', 'en'].forEach((L) => { if (q[L] && !q[L].opts && q.opts) q[L].opts = q.opts; });
    if (!q.vis && (q.term || q.graph || q.sides || q.page || q.file)) q.vis = (L, T, ok) => <GqVis q={q} L={L} ok={ok} />;
  });
  return list;
}
const GQ_CSS = `
.gq-vis { width: 100%; display: flex; justify-content: center; min-height: 0; }
.gq-in { display: flex; flex-direction: column; align-items: stretch; gap: 12px; width: max-content; padding: 8px 10px 12px; --gqr: calc(12px / var(--gqz, 1)); }
/* тесное место на телефоне: карточка графа без заголовка */
.gq-in[data-tight] .gq-graph .gq-card-h { display: none; }
.gq-in[data-tight] .gq-graph { padding-top: 4px; padding-bottom: 4px; }
/* углы окон на экране всегда 12 px, как у вариантов (картинка ужимается zoom'ом); тень короткая — её не обрезает рамка картинки теста (17.12.2026) */
.gq-term, .gq-card, .gq-ed, .gq-br { border-radius: var(--gqr) !important; box-shadow: 0 3px 10px rgba(15, 23, 42, .10) !important; }
.gq-in > .gq-term, .gq-in > .gq-br, .gq-in > .gq-ed { max-width: 540px; }
.gq-in[data-row] { flex-direction: row; align-items: stretch; }
.gq-in[data-row] > * { flex: 0 1 auto; min-width: 0; }
.gq-in[data-row] > .gq-term, .gq-in[data-row] > .gq-ed { flex: 0 1 auto; max-width: 480px; }
.gq-in[data-solo] > :not(:first-child) { display: none; }
.gq-slot { display: inline-flex; align-items: center; justify-content: center; min-width: 26px; height: 1.3em; padding: 0 6px; margin: 0 2px; border-radius: 6px; background: #FA4F28; color: #fff; font-weight: 800; vertical-align: middle; }
.gq-term { background: #1E1E1E; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 26px rgba(15, 23, 42, .14); text-align: left; min-width: 280px; }
.gq-term-h { display: flex; justify-content: space-between; padding: 0 12px; background: #252526; box-shadow: inset 0 -1px 0 #333; font: 600 10.5px/26px Inter, system-ui, sans-serif; letter-spacing: .06em; color: #CCCCCC; }
.gq-term-sh { color: #8B949E; letter-spacing: 0; font-weight: 500; }
.gq-term-b { overflow: hidden; padding: 8px 12px 10px; font: 500 14px/1.5 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #D4D4D4; }
.gq-line { white-space: pre-wrap; overflow-wrap: anywhere; min-height: 1.5em; }
.gq-pr-w { color: #E5C07B; font-weight: 600; } .gq-pr-b { color: #56B6C2; font-weight: 600; } .gq-pr i { font-style: normal; color: #D4D4D4; }
.gq-o.is-r { color: #F48771; } .gq-o.is-g { color: #89D185; } .gq-o.is-y { color: #E5C07B; } .gq-o.is-d { color: #8B949E; }
.gq-o.is-e { color: #F48771; } .gq-o.is-cy { color: #56B6C2; } .gq-o.is-b { color: #fff; font-weight: 700; } .gq-o.is-f, .gq-o.is-s { color: #D4D4D4; }
.gq-y { color: #E5C07B; font-weight: 600; } .gq-cy { color: #56B6C2; font-weight: 600; }
.gq-ls { display: inline-flex; flex-wrap: wrap; gap: 0 16px; } .gq-ls .is-dir { color: #6CB6FF; font-weight: 600; }
.gq-term.is-fresh .gq-line { animation: gqIn .5s ease-out; }
@keyframes gqIn { from { opacity: .2; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .gq-term.is-fresh .gq-line { animation: none; } }
.gq-card { background: #fff; border: 1px solid #E2E8F0; border-radius: 12px; box-shadow: 0 10px 26px rgba(15, 23, 42, .10); overflow: hidden; text-align: left; }
.gq-card-h { padding: 6px 12px; font: 700 11px/1.3 Inter, system-ui, sans-serif; letter-spacing: .05em; text-transform: uppercase; color: #64748B; border-bottom: 1px solid #F1F5F9; }
.gq-graph svg { display: block; margin: 2px 8px 6px; max-width: none; }
.gq-g-m { font: 500 10.5px Inter, system-ui, sans-serif; fill: #334155; }
.gq-g-b { font: 700 10.5px Inter, system-ui, sans-serif; }
.gq-g-q { font: 800 11px Inter, system-ui, sans-serif; fill: #FA4F28; }
.gq-sides { display: grid; grid-template-columns: 1fr 1fr; }
.gq-side + .gq-side { border-left: 1px solid #E2E8F0; }
.gq-side-h { padding: 7px 12px; font: 700 12.5px/1.3 Inter, system-ui, sans-serif; color: #0F172A; background: #F8FAFC; border-bottom: 1px solid #E2E8F0; }
.gq-side.is-hub .gq-side-h { background: #F6F8FA; }
.gq-side-b { display: flex; flex-direction: column; gap: 4px; padding: 8px 12px 10px; min-width: 150px; }
.gq-side-c { display: flex; align-items: center; gap: 8px; font: 500 12.5px/1.35 Inter, system-ui, sans-serif; color: #1E293B; }
.gq-side-c i { flex: none; width: 11px; height: 11px; border-radius: 50%; border: 2.5px solid #FA4F28; background: #fff; }
.gq-side.is-hub .gq-side-c i { border-color: #1F2328; }
.gq-side-empty { font: 500 12.5px/1.35 Inter, system-ui, sans-serif; color: #94A3B8; }
.gq-ed { background: #1E1E1E; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 26px rgba(15, 23, 42, .14); text-align: left; }
.gq-ed-h { background: #252526; padding: 0 8px; }
.gq-ed-tab { display: inline-block; padding: 0 12px; font: 500 11.5px/28px Inter, system-ui, sans-serif; color: #fff; background: #1E1E1E; border-top: 2px solid #FA4F28; }
.gq-ed-b { overflow: hidden; padding: 6px 0 8px; font: 500 13.5px/1.5 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #D4D4D4; }
.gq-ln { display: flex; gap: 12px; padding: 0 12px 0 0; white-space: pre; }
.gq-no { flex: none; width: 30px; text-align: right; color: #6E7681; }
.gq-ln.is-ours { background: rgba(64, 200, 174, .22); } .gq-ln.is-theirs { background: rgba(64, 166, 255, .22); } .gq-ln.is-mid { background: rgba(255, 255, 255, .06); }
.gq-ln.is-mark { box-shadow: inset 3px 0 0 #FA4F28; background: rgba(250, 79, 40, .16); }
.gq-line.is-mark { margin: 0 -12px; padding: 0 12px 0 9px; border-left: 3px solid #FA4F28; background: rgba(250, 79, 40, .22); }
.gq-p-mark { display: flex; flex-direction: column; border-radius: 8px; outline: 2px dashed #FA4F28; outline-offset: 3px; background: rgba(250, 79, 40, .08); }
.gq-br { background: #fff; border: 1px solid #D9DEE7; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 26px rgba(15, 23, 42, .10); text-align: left; min-width: 280px; }
.gq-br-bar { display: flex; padding: 6px 8px 0; background: #DEE1E6; }
.gq-br-tab { display: inline-flex; align-items: center; gap: 6px; max-width: 220px; padding: 5px 12px; border-radius: 8px 8px 0 0; background: #fff; font: 500 11.5px/1.2 Inter, system-ui, sans-serif; color: #202124; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.gq-br-tab i { flex: none; width: 10px; height: 10px; border-radius: 50%; background: #1F2328; }
.gq-br-tool { padding: 5px 10px; background: #fff; border-bottom: 1px solid #E5E7EB; }
.gq-br-url { display: block; padding: 4px 12px; border-radius: 14px; background: #F1F3F4; font: 500 12px/1.3 Inter, system-ui, sans-serif; color: #3C4043; }
.gq-br-b { overflow: hidden; padding: 10px 14px 12px; display: flex; flex-direction: column; gap: 7px; font: 500 13px/1.35 Inter, system-ui, sans-serif; color: #1F2328; }
.gq-p-h { font-weight: 700; font-size: 15px; }
.gq-p-sub { color: #59636E; font-size: 12px; }
.gq-p-tabs { display: flex; gap: 14px; border-bottom: 1px solid #D1D9E0; font-size: 12px; color: #59636E; }
.gq-p-tabs span { padding: 3px 0 6px; } .gq-p-tabs .is-on { color: #1F2328; font-weight: 600; box-shadow: inset 0 -2px 0 #FD8C73; }
.gq-p-file { display: flex; align-items: center; gap: 8px; padding: 4px 8px; border: 1px solid #D1D9E0; border-radius: 6px; font-size: 12.5px; }
.gq-p-file i { flex: none; width: 11px; height: 13px; border: 1.5px solid #59636E; border-radius: 2px; } .gq-p-file i.is-dir { height: 10px; border-radius: 2px 2px 2px 2px; background: #54AEFF; border-color: #54AEFF; }
.gq-p-file b { font-weight: 600; } .gq-p-file span { margin-left: auto; color: #59636E; font-size: 11.5px; }
.gq-p-btnrow { display: flex; align-items: center; gap: 8px; }
.gq-p-btn { display: inline-block; padding: 5px 12px; border-radius: 6px; font-weight: 600; font-size: 12.5px; border: 1px solid #D1D9E0; background: #F6F8FA; color: #1F2328; }
.gq-p-btn.is-g { background: #1F883D; border-color: #1A7F37; color: #fff; } .gq-p-btn.is-o { background: #FA4F28; border-color: #E2401C; color: #fff; } .gq-p-btn.is-k { background: #111; border-color: #111; color: #fff; }
.gq-p-banner { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 7px 10px; border: 1px solid #D4A72C66; background: #FFF8C5; border-radius: 6px; font-size: 12.5px; }
.gq-p-pill { display: inline-block; padding: 3px 10px; border-radius: 12px; font-weight: 600; font-size: 12px; color: #fff; background: #1F883D; }
.gq-p-pill.is-p { background: #8250DF; } .gq-p-pill.is-y { background: #BF8700; } .gq-p-pill.is-r { background: #CF222E; }
.gq-p-pt { color: #59636E; font-size: 12px; }
.gq-p-dep { display: grid; grid-template-columns: auto auto auto 1fr; align-items: center; gap: 10px; padding: 6px 8px; border: 1px solid #EAEAEA; border-radius: 8px; font-size: 12px; }
.gq-p-tag { padding: 1px 7px; border-radius: 10px; font-weight: 600; font-size: 11px; } .gq-p-tag.is-prod { background: #E6F4EA; color: #137333; } .gq-p-tag.is-pv { background: #E8F0FE; color: #1A56DB; }
.gq-p-st { display: inline-flex; align-items: center; gap: 5px; font-weight: 600; } .gq-p-st i { width: 8px; height: 8px; border-radius: 50%; background: #9CA3AF; }
.gq-p-st.is-ok i { background: #16A34A; } .gq-p-st.is-wait i { background: #F59E0B; }
.gq-p-br { font-family: 'JetBrains Mono', ui-monospace, Menlo, monospace; color: #475569; } .gq-p-msg { color: #475569; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.gq-p-field { display: flex; justify-content: space-between; gap: 10px; padding: 6px 8px; border: 1px solid #D1D9E0; border-radius: 6px; font-size: 12.5px; } .gq-p-field span { color: #59636E; }
.gq-p-site { display: flex; flex-direction: column; gap: 4px; padding: 12px; border-radius: 8px; background: #FFF7F2; } .gq-p-site b { color: #FA4F28; font-size: 18px; } .gq-p-site span { font-size: 12.5px; }
.gq-p-err { padding: 14px 10px; text-align: center; font-weight: 700; font-size: 15px; color: #59636E; background: #F6F8FA; border-radius: 8px; }
.gq-p-note { font-size: 12px; color: #59636E; padding: 6px 8px; border-left: 3px solid #D1D9E0; background: #F6F8FA; border-radius: 0 6px 6px 0; }
.gq-p-row { display: flex; justify-content: space-between; gap: 10px; font-size: 12.5px; } .gq-p-row b { font-weight: 600; }
@media (max-width: 719px) { .gq-in { padding: 4px 3px 7px; } .gq-term-b { font-size: 13px; } .gq-ed-b { font-size: 12.5px; } }
`;
