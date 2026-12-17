// =============================================================================
// ЭКРАНЫ УРОКА 1 КУРСА «GIT И GITHUB» «Зачем Git: машина времени для сайта» (11.12.2026).
// Решение — docs/resheniya-git/urok-01/03-reshenie.md. Кода и команд нет: Git показан панелью «Tarix» (кружки-commit с подписью),
// рядом — окно Chrome с сайтом Коди (честная страница из состояний SITE). Показы — вещи меняются сами под речь (useKzDemo).
// =============================================================================

// Состояния сайта Коди: t — заголовок, m — меню, p — фото ('ok' | 'old' | 'broken'), c — новый цвет, a — раздел «Aloqa».
const SITE = {
  v1: { t: 1 }, v2: { t: 1, m: 1 }, v2c: { t: 1, m: 1, c: 1 }, v3: { t: 1, m: 1, p: 'ok' }, v4: { t: 1, c: 1, p: 'broken' },
  v5: { t: 1, m: 1, p: 'ok', c: 1 }, v6: { t: 1, m: 1, p: 'ok', c: 1, a: 1 }, k4: { t: 1, m: 1, p: 'ok', a: 1 },
  final: { t: 1, c: 1, p: 'ok' }, final2: { t: 1, m: 1, p: 'old' }, yangi: { t: 1, p: 'ok' }, rostdan: {}
};

const GRobot = ({ old }) => (
  <svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid meet" className={'g1-robot' + (old ? ' is-old' : '')} aria-hidden="true">
    <rect x="0" y="0" width="120" height="80" fill={old ? '#E9E3D6' : '#DCEFFF'} />
    <circle cx="98" cy="18" r="9" fill={old ? '#D6CDBB' : '#FFD66B'} />
    <path d="M0 64 Q30 52 60 62 T120 58 V80 H0Z" fill={old ? '#D3CAB6' : '#BFE3C8'} />
    <line x1="60" y1="14" x2="60" y2="22" stroke="#4A4F63" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="60" cy="12" r="3.2" fill={old ? '#B5AC9A' : '#FA4F28'} />
    <rect x="44" y="22" width="32" height="24" rx="7" fill={old ? '#B9B3A6' : '#7B8CFF'} />
    <circle cx="54" cy="33" r="3.6" fill="#fff" /><circle cx="66" cy="33" r="3.6" fill="#fff" />
    <circle cx="54" cy="33" r="1.6" fill="#2A2E40" /><circle cx="66" cy="33" r="1.6" fill="#2A2E40" />
    <rect x="47" y="48" width="26" height="18" rx="5" fill={old ? '#A9A396' : '#5C6CF0'} />
    <rect x="40" y="51" width="6" height="12" rx="3" fill={old ? '#A9A396' : '#5C6CF0'} /><rect x="74" y="51" width="6" height="12" rx="3" fill={old ? '#A9A396' : '#5C6CF0'} />
  </svg>
);

// Страница сайта Коди. s — состояние из SITE; hlA — раздел «Aloqa» подсвечен зелёным (новое).
function GSite({ s, hlA, mini }) {
  const pick = usePick();
  const st = s || {};
  if (!st.t) return <div className={'g1-site is-empty' + (mini ? ' is-mini' : '')} />;
  return (
    <div className={'g1-site' + (st.c ? ' is-c' : '') + (mini ? ' is-mini' : '')} translate="no">
      <div className="g1-sh"><i className="g1-logo" aria-hidden="true" /><b>Kodi</b><span>{pick(UI.siteSub)}</span></div>
      {st.m ? <div className="g1-menu">{UI.menu.map((x, i) => <span key={i}>{pick(x)}</span>)}</div> : null}
      {st.p === 'ok' || st.p === 'old' ? <div className={'g1-photo' + (st.p === 'old' ? ' is-old' : '')}><GRobot old={st.p === 'old'} /></div> : null}
      {st.p === 'broken' ? <div className="g1-photo is-broken"><i className="g1-bimg" aria-hidden="true" /><span>kodi.png</span></div> : null}
      {st.a ? <div className={'g1-contact' + (hlA ? ' is-hl' : '')}><b>{pick(UI.contactT)}</b><span>{pick(UI.contactP)}</span><i>{pick(UI.write)}</i></div> : null}
    </div>
  );
}
function GBrowser({ s, file, hlA, glitch, cls }) {
  return (
    <PaperBrowser title="Kodi" url={file || 'index.html'} short cls={'g1-br' + (glitch ? ' is-glitch' : '') + (cls ? ' ' + cls : '')}>
      <GSite s={s} hlA={hlA} />
    </PaperBrowser>
  );
}

// Панель «Tarix»: линия, на ней кружки-commit с подписью. items — [{ k, m, ghost }]; sel — выбранный (оранжевый, сайт его);
// onPick — нажатие; born — только что появился; bad — «нет» (короткая дрожь); slots — сколько всего мест (пустые — пунктир).
function Tarix({ items, sel, onPick, born, bad, slots, cls, title, def }) {
  const pick = usePick();
  const n = Math.max(items.length, slots || 0);
  const list = [];
  for (let i = 0; i < n; i += 1) list.push(items[i] || { k: 'empty' + i, empty: true });
  return (
    <div className={'g1-tx' + (cls ? ' ' + cls : '')} style={{ '--n': n }}>
      <div className="g1-tx-h"><i className="g1-tx-ico" aria-hidden="true" />{pick(title || UI.history)}</div>
      <div className="g1-tx-line">
        {list.map((it, i) => {
          const c = 'g1-c' + (it.empty ? ' is-empty' : '') + (it.ghost ? ' is-ghost' : '') + (sel === it.k ? ' is-sel' : '') + (born === it.k ? ' is-born' : '') + (bad === it.k ? ' is-bad' : '') + (onPick && !it.empty ? ' is-tap' : '');
          const inner = (
            <>
              <i className="g1-dot" aria-hidden="true">{it.thumb ? <span className="g1-dthumb"><GSite s={SITE[it.thumb]} mini /></span> : null}</i>
              <span className="g1-m">{it.empty ? '' : it.ghost ? '?' : pick(it.m)}</span>
            </>
          );
          return onPick && !it.empty
            ? <button key={it.k} type="button" data-k={it.k} className={c} onClick={() => onPick(it.k)}>{inner}</button>
            : <span key={it.k} data-k={it.k} className={c}>{inner}</span>;
        })}
      </div>
      {def ? <div className="g1-def"><b>commit</b><span>{pick(def)}</span></div> : null}
    </div>
  );
}
const TX4 = [{ k: 'm1', m: M.m1 }, { k: 'm2', m: M.m2 }, { k: 'm3', m: M.m3 }, { k: 'm4', m: M.m4 }];
const TX_SITE = { m1: 'v1', m2: 'v2', m3: 'v3', m4: 'v4', m5: 'v5', m6: 'v6' };

// Папка сайта в стиле проводника VS Code (светлая).
const GFile = () => <svg viewBox="0 0 16 16" className="g1-fi" aria-hidden="true"><path d="M4 1.5h5.5L13 5v9.5H4z" fill="#fff" stroke="#9AA2B8" strokeWidth="1.2" strokeLinejoin="round" /><path d="M9.5 1.5V5H13" fill="none" stroke="#9AA2B8" strokeWidth="1.2" strokeLinejoin="round" /><rect x="5.6" y="8" width="5.6" height="1.3" rx=".6" fill="#E44D26" /><rect x="5.6" y="10.6" width="4" height="1.3" rx=".6" fill="#C5CBD9" /></svg>;
function GFolder({ files, open, seen, onOpen, count }) {
  const pick = usePick();
  return (
    <div className="g1-fold">
      <div className="g1-fold-h"><i className="g1-fold-ico" aria-hidden="true" />{pick(UI.folder)}: sayt</div>
      <div className="g1-fold-list" translate="no">
        {files.map((f) => (
          <button key={f.k} type="button" data-v={f.k} className={'g1-file' + (open === f.k ? ' is-open' : '') + (seen && seen.indexOf(f.k) >= 0 ? ' is-seen' : '')}
            disabled={!onOpen} onClick={() => onOpen && onOpen(f.k)}>
            <GFile /><span>{f.name}</span>
          </button>
        ))}
      </div>
      {count ? <div className="g1-count">{pick(count)}</div> : null}
    </div>
  );
}

// Помощь 1-2-3 на показах (как в уроках Tilda и CSS).
const useShowHelp = (help) => {
  const lad = useKzLadder(!!(help && help.length));
  const num = (k) => { const o = {}; LANGS.forEach((l) => { o[l] = k + '/' + help.length + ' · ' + (help[k - 1][l] !== undefined ? help[k - 1][l] : help[k - 1].ru); }); return o; };
  if (!help || !help.length) return { now: null, next: null };
  return { now: lad.lv > 0 ? num(Math.min(lad.lv, help.length)) : null, next: help[Math.min(lad.lv, help.length - 1)] };
};
// Повтор той же причины снова открывает панель ошибки: через раз к тексту дописывается невидимый U+200B (как в уроках JS).
const zwOdd = (m, n) => { if (!m || typeof m !== 'object' || n % 2 === 0) return m; const o = {}; for (const k in m) o[k] = m[k] + '​'; return o; };
function useActTask(hints0) {
  const lad = useKzLadder(!!hints0);
  const [msg, setMsg] = useState(null);
  const st = useRef({ tries: 0, misses: 0 });
  return {
    lad, msg, st, setMsg,
    miss: (m, sayNow) => { st.current.tries += 1; st.current.misses += 1; sfx('soft', true); const mm = zwOdd(m, st.current.misses); setMsg(mm); sayNow(mm, 'think'); if (hints0 && st.current.misses >= 2) lad.bump(); },
    hit: () => { st.current.tries += 1; setMsg(null); },
    now: () => msg || (hints0 ? hintAt(lad.lv, hints0) : null),
    next: () => (hints0 ? hintAt(Math.min(3, lad.lv + 1), hints0) : null)
  };
}
const logOf = (T, id, type, extra) => Object.assign({ screenId: id, type: type, correct: true, firstTry: T.st.current.misses === 0, attempts: T.st.current.tries, hints: T.lad.asked.current, depth: T.lad.lv }, extra || {});
const ms1 = () => (reduceMotion() ? 0.1 : 1);

// =============================================================================
// S1. КРЮЧОК «ПАПКА С КОПИЯМИ» — Коди «улучшил» сайт и сломал; в папке копии, нужной (меню + фото) нет ни в одной.
// После трёх открытых копий — загадка «чем больше копий, тем надёжнее» (разгадка — E1).
// =============================================================================
const S1_FILES = [
  { k: 'cur', name: 'sayt.html' }, { k: 'final', name: 'sayt-final.html' }, { k: 'final2', name: 'sayt-final-2.html' },
  { k: 'yangi', name: 'sayt-YANGI.html' }, { k: 'rostdan', name: 'sayt-final-rostdan.html' }
];
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [broken, setBroken] = useState(solved);
  const [folder, setFolder] = useState(solved);
  const [open, setOpen] = useState(solved ? 'yangi' : 'cur');
  const [seen, setSeen] = useState(solved ? ['final', 'final2', 'yangi'] : []);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.say[2] : c.say[0], pose: solved ? 'sorry' : 'hello' }]);
  useEffect(() => { if (solved) return undefined; const t = setTimeout(() => { sfx('soft', true); setBroken(true); }, reduceMotion() ? 300 : 4200); return () => clearTimeout(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setBroken(true) },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => { sfx('pop', true); setFolder(true); } }
  ] });
  const canTap = demo.done && folder && !solved;
  const canGo = useAdvanceGate(solved, spoken);
  const onOpen = (k) => {
    if (!canTap) return;
    sfx('tap', true); setOpen(k);
    if (k === 'cur') return;
    const nx = seen.indexOf(k) >= 0 ? seen : seen.concat(k);
    setSeen(nx);
    if (nx.length >= 3) {
      put({ done: true });
      log({ screenId: 's1', type: 'hook-copies', correct: true, firstTry: true, attempts: nx.length, hints: 0, depth: 0 });
      sayNow(joinL(c.files[k], c.say[2]), 'sorry');
      return;
    }
    sayNow(c.files[k], 'think');
  };
  const view = open === 'cur' ? (broken ? SITE.v4 : SITE.v3) : SITE[open];
  const file = open === 'cur' ? 'sayt.html' : (S1_FILES.find((f) => f.k === open) || {}).name;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? c.askDone : canTap ? c.ask : c.askWait} nav={navOf(p, canGo)}>
      <Sheet cls="g1-sheet">
        <KzAsk text={solved ? c.askDone : canTap ? c.ask : c.askWait} />
        <div className={'kz-scene g1-scene' + (folder ? '' : ' is-one')}>
          <GBrowser s={view} file={file} glitch={broken && open === 'cur'} />
          {folder ? (
            <GFolder files={S1_FILES} open={open} seen={seen} onOpen={canTap ? onOpen : null}
              count={fillL(UI.opened, { n: String(Math.min(3, seen.length)) })} />
          ) : null}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «МАШИНА ВРЕМЕНИ» — одна папка; на линии «Tarix» по шагам появляются четыре commit (те же, что в S3), потом первый загорается сам.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const ALL = TX4;
  const [n, setN] = useState(solved ? 4 : 0);
  const [sel, setSel] = useState(solved ? 'm1' : null);
  const [born, setBorn] = useState(null);
  const [site, setSite] = useState(solved ? SITE.v1 : SITE.v1);
  const [def, setDef] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const add = (i, s) => () => { sfx('pop', true); setN(i + 1); setBorn(ALL[i].k); setSel(ALL[i].k); setSite(s); };
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 300 * ms1(), act: add(0, SITE.v1) },
    { act: () => setDef(true) },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 500 * ms1(), act: add(1, SITE.v2) },
    { say: [{ text: c.steps[2], pose: 'point' }] },
    { wait: 500 * ms1(), act: add(2, SITE.v3) },
    { wait: 700 * ms1(), act: add(3, SITE.v4) },
    { say: [{ text: c.steps[3], pose: 'explain' }] },
    { wait: 500 * ms1(), act: () => { sfx('blip', true); setBorn(null); setSel('m1'); setSite(SITE.v1); } },
    { say: [{ text: c.steps[4], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="g1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene g1-scene">
          <GBrowser s={site} />
          <Tarix items={ALL.slice(0, n)} sel={sel} born={born} slots={4} def={def ? c.def : null} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. «ВЕРНИ САЙТ» — история из четырёх commit; нажатие сразу показывает версию в окне. Верно — «Rasm qo'shildi».
// =============================================================================
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [sel, setSel] = useState(solved ? 'm3' : 'm4');
  const [bad, setBad] = useState(null);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const onPick = (k) => {
    if (!canTap || solved) return;
    setSel(k);
    if (k !== 'm3') { setBad(k); setTimeout(() => setBad(null), 600); T.miss(c.no[k], sayNow); return; }
    T.hit(); sfx('ok', true); put({ done: true });
    log(logOf(T, 's3', 'restore-version'));
    sayNow(c.right, 'cheer');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="g1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} hint={solved ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene g1-scene">
          <GBrowser s={SITE[TX_SITE[sel]]} />
          <Tarix items={TX4} sel={sel} bad={bad} onPick={canTap && !solved ? onPick : null} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПРЕДСКАЗАНИЕ «НОВЫЙ COMMIT» — любой ответ засчитан, потом пятый кружок «Tuzatildi» встаёт в конец. Журнал — по ответу.
// =============================================================================
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [ans, setAns] = useState(solved ? rec.a : null);
  const [grown, setGrown] = useState(solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? (rec.a === 0 ? c.right : c.no[rec.a]) : c.say, pose: solved ? 'smile' : 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const choose = (i) => {
    if (!canTap || ans !== null) return;
    sfx('tap', true); setAns(i);
    log({ screenId: 's4', type: 'predict-commit', correct: i === 0, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i });
    tm.current = setTimeout(() => {
      sfx('pop', true); setGrown(true); put({ done: true, a: i });
      sayNow(i === 0 ? c.right : c.no[i], i === 0 ? 'cheer' : 'explain');
    }, reduceMotion() ? 100 : 700);
  };
  const items = TX4.concat(grown ? [{ k: 'm5', m: M.m5 }] : []);
  // 16.12.2026 (повторная проверка): верный вариант (индекс 0) не всегда первым — порядок перемешан один раз за показ экрана.
  const [ord] = useState(() => { const a = c.opts.map((x, i) => i); for (let k = a.length - 1; k > 0; k -= 1) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } if (a[0] === 0) a.push(a.shift()); return a; });
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="g1-sheet">
        <KzAsk text={grown ? c.askDone : c.ask} />
        <div className="kz-scene g1-scene">
          <GBrowser s={SITE.v5} cls="g1-hide-ph" />
          <div className="g1-col">
            <Tarix items={items} sel={grown ? 'm5' : null} born={grown && !solved ? 'm5' : null} slots={grown ? 5 : 4} />
            <div className="g1-opts">
              {ord.map((i) => (
                <button key={i} type="button" data-v={i} className={'kz-btn g1-opt' + (ans === i ? (i === 0 ? ' is-ok' : ' is-pick') : '') + (grown && i === 0 && ans !== 0 ? ' is-right' : '')}
                  disabled={!canTap || ans !== null} onClick={() => choose(i)}>{pick(c.opts[i])}</button>
              ))}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. «ПОДПИСЬ» — на сайте новый раздел «Aloqa» (зелёным); выбрать подпись commit. Верно — «Aloqa bo'limi qo'shildi».
// Подписи вариантов в речи не звучат (решение, правка C): разбор опирается на то, что видно на экране.
// =============================================================================
const S5_KEYS = ['change', 'asdf', 'good', 'newver'];
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const log = useLog();
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [bad, setBad] = useState(null);
  const T = useActTask(null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const choose = (k) => {
    if (!canTap || solved) return;
    if (k !== 'good') { setBad(k); setTimeout(() => setBad(null), 700); T.miss(c.no[k], sayNow); return; }
    T.hit(); sfx('ok', true); put({ done: true });
    log(logOf(T, 's5', 'commit-message'));
    sayNow(c.right, 'cheer');
  };
  const items = TX4.concat([{ k: 'm5', m: M.m5 }, solved ? { k: 'm6', m: M.m6 } : { k: 'm6', ghost: true }]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="g1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} hint={solved ? null : T.msg} err={!!T.msg} />
        <div className="kz-scene g1-scene">
          <GBrowser s={SITE.v6} hlA={!solved} cls="g1-tight-ph" />
          <div className="g1-col">
            <Tarix items={items} sel="m6" born={solved ? 'm6' : null} cls="is-six" />
            <div className="g1-opts is-msg">
              {S5_KEYS.map((k) => (
                <button key={k} type="button" data-v={k} className={'kz-btn g1-opt is-mono' + (solved && k === 'good' ? ' is-ok' : '') + (bad === k ? ' is-bad' : '')}
                  disabled={!canTap || solved} onClick={() => choose(k)}>{pick(c.opts[k])}</button>
              ))}
            </div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. «ПО ПОРЯДКУ» — четыре миниатюры сайта вперемешку; нажимать от самой старой, каждая встаёт на следующее место линии.
// Четвёртый промах подряд — нужная версия встаёт сама (correct: false).
// =============================================================================
const S6_ORDER = [{ k: 'm1', s: 'v1', m: M.m1 }, { k: 'm2', s: 'v2', m: M.m2 }, { k: 'm3', s: 'v3', m: M.m3 }, { k: 'm6', s: 'k4', m: M.m6 }];
const S6_POOL = ['m3', 'm1', 'm6', 'm2'];
function S6({ p }) {
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [placed, setPlaced] = useState(solved ? 4 : 0);
  const [bad, setBad] = useState(null);
  const [born, setBorn] = useState(null);
  const run = useRef(0);
  const auto = useRef(false);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.say, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const place = (n) => {
    sfx('pop', true); setPlaced(n); setBorn(S6_ORDER[n - 1].k); run.current = 0;
    if (n === 4) {
      put({ done: true });
      log(logOf(T, 's6', 'order-history', { correct: !auto.current }));
      sayNow(c.right, 'cheer');
    }
  };
  const tap = (k) => {
    if (!canTap || solved || placed >= 4) return;
    const want = S6_ORDER[placed].k;
    if (k === want) { T.hit(); T.setMsg(null); place(placed + 1); return; }
    run.current += 1;
    setBad(k); setTimeout(() => setBad(null), 600);
    if (run.current >= 4) { auto.current = true; T.st.current.tries += 1; T.st.current.misses += 1; T.setMsg(null); place(placed + 1); return; }
    T.miss(c.no, sayNow);
  };
  const items = S6_ORDER.slice(0, placed).map((o) => ({ k: o.k, m: o.m, thumb: o.s }));
  const left = S6_POOL.filter((k) => S6_ORDER.findIndex((o) => o.k === k) >= placed);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={solved ? null : (T.next() || c.ask)} nav={navOf(p, canGo)}>
      <Sheet cls="g1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} hint={solved ? null : T.now()} err={!!T.msg} />
        <div className="kz-scene g1-scene is-order">
          <div className="g1-pool">
            {left.map((k) => {
              const o = S6_ORDER.find((x) => x.k === k);
              return (
                <button key={k} type="button" data-v={k} className={'g1-thumb' + (bad === k ? ' is-bad' : '')} disabled={!canTap || solved} onClick={() => tap(k)}>
                  <GSite s={SITE[o.s]} mini />
                </button>
              );
            })}
          </div>
          <Tarix items={items} born={born} slots={4} cls="has-thumbs" />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОКАЗ «GIT И GITHUB» — две площадки: «Kompyuter» (папка + «Tarix») и «GitHub» (облако); стрелка уносит копию с историей.
// =============================================================================
const GCloud = () => <svg viewBox="0 0 64 40" className="g1-cloud" aria-hidden="true"><path d="M17 36h32a11 11 0 0 0 1-22 15 15 0 0 0-29-3A12 12 0 0 0 17 36z" fill="#fff" stroke="#24292F" strokeWidth="2.4" strokeLinejoin="round" /><circle cx="32" cy="23" r="7.5" fill="#24292F" /><path d="M29 23.5l2.2 2.2 4.3-4.6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const GLaptop = () => <svg viewBox="0 0 64 40" className="g1-laptop" aria-hidden="true"><rect x="12" y="4" width="40" height="26" rx="3" fill="#fff" stroke="#4A4F63" strokeWidth="2.4" /><rect x="17" y="9" width="30" height="16" rx="1.5" fill="#FFE7DF" /><path d="M5 34h54l-4 4H9z" fill="#4A4F63" /></svg>;
function GMiniHist({ n }) {
  return <span className="g1-mh" aria-hidden="true">{Array.from({ length: n }).map((_, i) => <i key={i} />)}</span>;
}
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 3 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { wait: 300 * ms1(), act: () => setSt(1) },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => { sfx('blip', true); setSt(2); } },
    { say: [{ text: c.steps[2], pose: 'point' }] },
    { wait: 300 * ms1(), act: () => setSt(3) },
    { say: [{ text: c.steps[3], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="g1-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene g1-two is-st' + st}>
          <div className={'g1-plat is-pc' + (st >= 1 ? ' is-on' : '')}>
            <GLaptop />
            <b>{pick(UI.computer)} · Git</b>
            <div className="g1-pf"><i className="g1-fold-ico" aria-hidden="true" /><span translate="no">sayt</span><GMiniHist n={4} /></div>
            <span className="g1-pcap">{pick(c.pc)}</span>
          </div>
          <div className="g1-arrow" aria-hidden="true">
            <i className="g1-ar-line" />
            {st >= 2 ? <span key="fly" className="g1-packet"><i className="g1-fold-ico" /><GMiniHist n={4} /></span> : null}
          </div>
          <div className={'g1-plat is-gh' + (st >= 2 ? ' is-on' : '')}>
            <GCloud />
            <b>GitHub</b>
            {st >= 2 ? <div className="g1-pf is-copy"><i className="g1-fold-ico" aria-hidden="true" /><span translate="no">sayt</span><GMiniHist n={4} /></div> : <div className="g1-pf is-void" />}
            <span className="g1-pcap">{pick(c.gh)}</span>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. «GIT ИЛИ GITHUB?» — четыре раунда, две кнопки. Промах — причина раунда, раунд повторяется; журнал — по первому ответу.
// =============================================================================
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? c.rounds.length - 1 : 0);
  const [okK, setOkK] = useState(solved ? c.rounds[c.rounds.length - 1].a : null);
  const [bad, setBad] = useState(null);
  const [msg, setMsg] = useState(null);
  const first = useRef([]);
  const misses = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right[3] : c.say, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const R = c.rounds[r];
  const tap = (k) => {
    if (!canTap || solved || okK) return;
    if (first.current[r] === undefined) first.current[r] = k === R.a;
    if (k !== R.a) {
      misses.current += 1; setBad(k); sfx('soft', true); setTimeout(() => setBad(null), 600);
      const m = zwOdd(R.no, misses.current); setMsg(m); sayNow(m, 'think');
      return;
    }
    sfx('ok', true); setOkK(k); setMsg(null);
    const last = r === c.rounds.length - 1;
    if (last) {
      put({ done: true });
      const fr = first.current.filter(Boolean).length;
      log({ screenId: 's8', type: 'git-or-github', correct: fr === c.rounds.length, firstTry: misses.current === 0, attempts: c.rounds.length + misses.current, hints: 0, depth: 0, score: fr, max: c.rounds.length });
      sayNow(c.right[3], 'cheer');
      return;
    }
    sayNow(c.right[r % 3], 'smile');
    tm.current = setTimeout(() => { setR((x) => x + 1); setOkK(null); }, reduceMotion() ? 300 : 1300);
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="g1-sheet">
        <KzAsk text={solved ? c.askDone : c.ask} hint={solved ? null : msg} err={!!msg} />
        <div className="kz-scene g1-quiz">
          <span className="g1-qdots" aria-hidden="true">{c.rounds.map((x, i) => <i key={i} className={i < r || (i === r && okK) ? 'is-done' : i === r ? 'is-now' : ''} />)}</span>
          <div key={r} className="g1-q kz-a-drop">{pick(R.q)}</div>
          <div className="g1-qb">
            {['git', 'github'].map((k) => (
              <button key={k} type="button" data-v={k} className={'g1-qk is-' + k + (okK === k ? ' is-ok' : '') + (bad === k ? ' is-bad' : '')}
                disabled={!canTap || solved || !!okK} onClick={() => tap(k)}>
                {k === 'git' ? <GLaptop /> : <GCloud />}
                <b>{k === 'git' ? 'Git' : 'GitHub'}</b>
              </button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка загадки S1, история сайта целиком, плашки commit / Tarix / Git / GitHub, следующий урок «Терминал».
// =============================================================================
const E1_ROLES = [['commit', '#FA4F28'], ['history', '#7952B3'], ['git', '#F05032'], ['github', '#24292F']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const items = TX4.concat([{ k: 'm5', m: M.m5 }, { k: 'm6', m: M.m6 }]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="g1-sheet">
        <div className="kz-scene g1-end">
          <Tarix items={items} sel="m6" cls="is-six" />
          <div className="kz-roles g1-roles">
            {E1_ROLES.map(([k, col]) => (
              <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--c': col }}>
                <i aria-hidden="true" />{pick(c.roles[k])}
              </span>
            ))}
          </div>
          <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(UI.next)}</b></span></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// РЕЕСТР И КОРЕНЬ
// =============================================================================
const SCREENS = [
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 },
  { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'PREDICT', Comp: S4 },
  { id: 's5', code: 'LEVEL-2', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'SHOW', Comp: S7 },
  { id: 's8', code: 'CHECK', Comp: S8 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));

export default function GitZachem({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
  setLmsVoice(voiceGender);
  const R = useLessonRoot({
    meta: META, total: SCREENS.length, studentName, lang, ttsApiBase, ttsKey, studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,
    extraPayload: () => ({ artifact: null })
  });
  useParallax();
  const cur = SCREENS[R.i];
  const Comp = cur.Comp;
  const nextId = SCREENS[R.i + 1] && SCREENS[R.i + 1].id;
  useEffect(() => {
    if (!R.audio || !R.audio.warm) return undefined;
    const t = setTimeout(() => {
      R.audio.warm(heroLines(C[cur.id], R.lang).concat(heroLines(C[nextId], R.lang)).map((s) => spokenHtml(s, R.lang)));
    }, 700);
    return () => clearTimeout(t);
  }, [cur.id, nextId, R.lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = useKzTransition(cur.id + ':' + R.runN);
  const p = { screen: R.i, total: SCREENS.length, next: go(R.next, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: R.finish, name: R.displayName };
  return (
    <R.Shell css={LESSON_CSS + CANON_UI_CSS}>
      <SpokenTags>
        {!R.done ? <Comp key={cur.id + ':' + R.runN} p={p} /> : null}
      </SpokenTags>
    </R.Shell>
  );
}
