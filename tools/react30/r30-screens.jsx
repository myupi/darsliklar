// =============================================================================
// ЭКРАНЫ УРОКА 30 «Финальный проект». 14 экранов: S1 тема → S2 карта → S3–S10 станции 1–8 → S11 стиль → S12 «найди
// и почини» → S13 публикация → E1 итог. Сайт ученика живёт в store.r30: тема, название, русские слова, цвет, иконка, ник.
// Каждая станция начинается с эталона прошлых станций (с названием, словами, цветом и иконкой ученика).
// =============================================================================
const useSite30 = () => {
  const store = useStore();
  const s = store.get('r30') || {};
  return [s, (patch) => store.set('r30', Object.assign({}, store.get('r30') || {}, patch))];
};
// Что уже есть у сайта ученика — только заданные значения (иначе — эталон станции).
const baseOf30 = (S) => {
  const o = {};
  ['h1', 'ruT', 'ruA', 'ruN', 'color', 'icon'].forEach((k) => { if (S[k]) o[k] = S[k]; });
  return o;
};
const thOf30 = (S) => (S.th && TH30[S.th] ? S.th : 'klub');
const finSt30 = (S) => (S.color || S.icon ? 9 : 8);
const CHK_I = <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const uniq30 = (a) => a.filter((x, i) => a.indexOf(x) === i);
const after30 = (ms, fn) => setTimeout(fn, ms * ms1());

// =============================================================================
// S1. КРЮЧОК — выбор темы сайта: три карточки с маленьким видом готового сайта. Загадка «сайт пишут месяцами».
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const pick = usePick();
  const log = useLog();
  const [S, putS] = useSite30();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [th, setTh] = useState(solved ? thOf30(S) : null);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.say[1] : c.say[0], pose: solved ? 'wonder' : 'hello' }]);
  const canTap = useCanAnswer(spoken) && !th;
  const canGo = useAdvanceGate(!!th, spoken);
  const choose = (k) => {
    if (!canTap) return;
    sfx('pop', true);
    setTh(k);
    putS({ th: k });
    put({ done: true });
    log({ screenId: 's1', type: 'choice', correct: true, firstTry: true, attempts: 1, answer: k });
    sayNow(c.say[1], 'wonder');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={th ? c.askDone : c.ask} />
        <div className="kz-scene r30-scene r30-s1">
          <div className="r30-themes" translate="no">
            {TH_KEYS.map((k, i) => (
              <button key={k} type="button" data-v={'th-' + k} className={'r30-th' + (th === k ? ' is-on' : th ? ' is-off' : '')} disabled={!canTap} onClick={() => choose(k)}>
                <span className="r30-mini" aria-hidden="true">
                  <span className="r30-mini-h"><i />{TH30[k].name}</span>
                  <span className="r30-mini-f"><i /><b /></span>
                  {TH30[k].items.map((x) => <span key={x[0]} className="r30-mini-c"><b>{x[0]}</b><em>{x[1]}</em></span>)}
                </span>
                <strong>{pick(UI.themes[i])}</strong>
                <em>{pick(UI.themeSub[i])}</em>
                {th === k ? <span className="r30-tick">{CHK_I}</span> : null}
              </button>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «Карта» — девять станций загораются по одной под речь Коди; рядом — пустой проект Vite. Помощь 1-2-3.
// =============================================================================
const VITE_FILES = ['App.css', 'App.jsx', 'assets/react.svg', 'index.css', 'main.jsx'];
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [lit, setLit] = useState(solved ? 9 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => [900 + n * 620, () => setLit((v) => Math.max(v, n))]));
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setLit(9), wait: 200 },
    { say: [{ text: c.say[1], pose: 'point' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r30-scene r30-s2">
          <div className="r30-proj">
            <span className="r30-cap" translate="no">npm create vite@latest</span>
            <RxFiles files={VITE_FILES} cur="App.jsx" cls="r30-files" pn="MENING-SAYTIM" />
          </div>
          <R30Map lit={lit} cur={0} big />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3–S10. СТАНЦИИ 1–8 — поля в строках кода (F30), «Saqlash» проверяет сайт настоящим прогоном (check30).
// До проверки в окне — сайт прошлой станции, после — сайт с кодом ученика (при ошибке — то, что вышло).
// =============================================================================
// Файлы только для чтения рядом с полями: что принимает Card, какие страницы уже готовы.
const VIEW30 = { 2: ['components/Card.jsx'], 6: ['pages/About.jsx', 'pages/NotFound.jsx'] };
function Station({ p, st }) {
  const sid = 's' + (st + 2);
  const c = C[sid];
  const pick = usePick();
  const log = useLog();
  const [S, putS] = useSite30();
  const th = thOf30(S);
  const base = baseOf30(S);
  const [rec, put] = useRec(sid);
  const solved = !!(rec && rec.done);
  const flds = F30[st];
  const files = uniq30(flds.map((x) => x.file).concat(VIEW30[st] || []));
  const blank = {};
  flds.forEach((x) => { blank[x.k] = ''; });
  const [f, setF] = useState(solved ? rec.f : blank);
  const [res, setRes] = useState(solved ? { why: 'ok' } : null);
  const [ok, setOk] = useState(solved);
  const [cur, setCur] = useState(files[0]);
  const N = useNet30('fast');
  const T = useActTask([c.hints[0], c.hints[1], c.last]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const lnOfF = (x) => (x ? fieldLn30(st, th, x) : 0);
  const vv = {};
  flds.forEach((x) => { vv[x.k] = clean30(x.k, f[x.k]); });
  const mine = Object.assign({}, base, vv);
  const focusNow = (k) => { const el = document.querySelector('[data-v="in-' + k + '"]'); if (el) el.focus(); };
  const goField = (x) => { if (x.file !== cur) { setCur(x.file); setTimeout(() => focusNow(x.k), 40); } else focusNow(x.k); };
  const save = () => {
    if (!canTap) return;
    const r0 = check30(st, th, f, base);
    if (r0.why === 'blank') { T.note(NO30.blank, sayNow); const x = flds.find((y) => y.k === r0.k); if (x) goField(x); return; }
    if (r0.why === 'cyr') { T.miss(NO30.cyr, sayNow); return; }
    setRes(r0);
    if (st === 7) N.setNet(r0.mode || 'fast');
    if (r0.why !== 'ok') {
      const why = r0.why === 'dictSyntax' ? 'syntax' : r0.why;
      T.miss((c.no && c.no[why]) || NO30[why] || NO30.other, sayNow);
      return;
    }
    T.hit(); sfx('ok', true); setOk(true);
    put({ done: true, f });
    if (st === 1) putS({ h1: vv.h1 });
    if (st === 8) putS({ ruT: vv.ruT, ruA: vv.ruA, ruN: vv.ruN });
    log(logOf(T, sid, 'station', { answer: vv, artifact: { type: 'react-site', station: st } }));
    sayNow(c.ok, 'cheer');
    after30(500, () => celebrate());
  };
  useCtrlS(canTap, save);
  const inp = (x) => fld30({ k: x.k, val: f[x.k], can: canTap, bad: !!T.msg, w: x.w, label: x.k,
    enter: () => { const nx = flds.find((y) => y.k !== x.k && !String(f[y.k]).trim()); if (nx) { goField(nx); return; } save(); },
    set: (v) => { setF((o) => Object.assign({}, o, { [x.k]: v })); if (T.msg) T.setMsg(null); } });
  // Код окна: эталон станции (с названием ученика), строки полей — шаблоном с полем; после верного — код ученика.
  const P = proj30(st, th, ok ? mine : base);
  const code = P.files[cur];
  const here = flds.filter((x) => x.file === cur);
  const lines = {};
  here.forEach((x) => { lines[lnOfF(x)] = x; });
  const edit = ok ? null : (n) => (lines[n] ? slotLine(lines[n].tpl, inp(lines[n])) : null);
  const add = ok ? here.map(lnOfF) : [];
  const firstEmpty = here.find((x) => !String(f[x.k]).trim());
  const k = lnOfF(firstEmpty || here[0]);
  // Окно сайта.
  const shownP = res ? proj30(st, th, mine) : st > 1 ? proj30(st - 1, th, base) : null;
  const fresh = !res || res.why === 'ok' || st >= 7;
  const b = !shownP ? null : fresh ? build30(shownP, { mode: st === 7 ? N.pg.mode : 'fast', lng: st === 8 && res && res.why === 'ok' ? 'ru' : undefined }) : res.b;
  const bkey = sid + ':' + (res ? JSON.stringify(vv) : 'pre') + ':' + N.pg.n;
  const sample = T.lad.lv >= 3 && !ok ? <span className="r5-sample r30-sample" translate="no">{c.sample.map((x, i) => <span key={i} className="r18-sl"><RxLine t={x} /></span>)}</span> : null;
  return (
    <StageB voiceTop eyebrow={UI.stations[st - 1]} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R30Map cur={st} />
        <div className={'kz-scene r30-scene r30-duo r30-st' + st}>
          <div className="r30-left">
            <div className="r30-edw">
              <RxEditor code={code} tabs={files} cur={cur} onTab={(t) => setCur(t)} edit={edit} add={add} dirty={!ok} path={'mening-saytim › src › ' + cur.split('/').join(' › ')} title="mening-saytim — Visual Studio Code" cls="r4-tight r30-ed" />
              <R30Scroll k={ok ? add[0] : k} file={cur} ok={ok} />
            </div>
            <div className="r3-row r5-row r30-row">
              <SaveBtn can={canTap} onSave={save} />
              {sample}
            </div>
          </div>
          <div className="r30-right">
            <R30Site b={b} bkey={bkey} empty={!shownP} dev={hasCon30(b) && !(res && res.why === 'ok')} addr={st === 6 && ok ? { can: true } : null} tr={st !== 8} stop={!!(res && /^loop/.test(res.why))} />
            {st === 7 ? <R30Net N={N} can={ok || !!res} /> : null}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}
// Подъезд окна кода к строке k (соседнее окно .r30-edw).
function R30Scroll({ k, file, ok }) {
  const ref = useRef(null);
  useEffect(() => {
    const box = ref.current && ref.current.parentNode;
    const el = box && box.querySelector('.rx-vs-code');
    if (el) el.scrollLeft = 0;
    const ln = el && k ? el.querySelectorAll('.rx-ln')[k - 1] : null;
    if (!el || !ln) return;
    const bt = el.getBoundingClientRect(), et = ln.getBoundingClientRect();
    if (et.bottom > bt.bottom - 8 || et.top < bt.top) el.scrollTop += et.top - bt.top - Math.max(20, (bt.height - et.height) / 2.4);
  }, [k, file, ok]);
  return <i ref={ref} hidden />;
}
const S3 = ({ p }) => <Station p={p} st={1} />;
const S4 = ({ p }) => <Station p={p} st={2} />;
const S5 = ({ p }) => <Station p={p} st={3} />;
const S6 = ({ p }) => <Station p={p} st={4} />;
const S7 = ({ p }) => <Station p={p} st={5} />;
const S8 = ({ p }) => <Station p={p} st={6} />;
const S9 = ({ p }) => <Station p={p} st={7} />;
const S10 = ({ p }) => <Station p={p} st={8} />;

// =============================================================================
// S11. «Uslub» (не обязательна) — цвет рамки карточек ($color в styled Box) и иконка в шапке; сайт меняется сразу.
// =============================================================================
function S11({ p }) {
  const c = C.s11;
  const pick = usePick();
  const log = useLog();
  const [S, putS] = useSite30();
  const th = thOf30(S);
  const [rec, put] = useRec('s11');
  const [col, setCol] = useState(S.color || null);
  const [ic, setIc] = useState(S.icon || null);
  const [said, setSaid] = useState(!!(rec && rec.done));
  const [tab, setTab] = useState('components/Card.jsx');
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(true, spoken);
  const choose = (k, v) => {
    if (!canTap) return;
    sfx('pop', true);
    const nc = k === 'color' ? v : col, ni = k === 'icon' ? v : ic;
    setCol(nc); setIc(ni);
    if (k === 'color') setTab('components/Card.jsx'); else setTab('components/Header.jsx');
    putS({ color: nc || COLORS30[0], icon: ni || ICONS30[0] });
    if (nc && ni && !said) {
      setSaid(true);
      put({ done: true });
      log({ screenId: 's11', type: 'style', correct: true, firstTry: true, attempts: 1, answer: { color: nc, icon: ni } });
      sayNow(c.ok, 'cheer');
      after30(400, () => celebrate());
    }
  };
  const base = baseOf30(S);
  const styled = col || ic;
  const v = Object.assign({}, base, { color: col || COLORS30[0], icon: ic || ICONS30[0] });
  const P = proj30(styled ? 9 : 8, th, v);
  const b = build30(P);
  const P9 = proj30(9, th, v);
  const code = P9.files[tab];
  const hl = code.map((x, i) => ((tab === 'components/Card.jsx' ? /\$color/ : /<Fa|import \{ Fa/).test(x) ? i + 1 : 0)).filter(Boolean);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={said ? c.askDone : c.ask} />
        <div className="kz-scene r30-scene r30-duo r30-s11">
          <div className="r30-left">
            <div className="r30-pick" translate="no">
              <span className="r30-pick-l">{pick(UI.color)}</span>
              <div className="r30-sw">{COLORS30.map((x) => <button key={x} type="button" data-v={'col-' + x} className={'r30-swc' + (col === x ? ' is-on' : '')} style={{ '--c': x }} disabled={!canTap} aria-label={x} onClick={() => choose('color', x)} />)}</div>
              <span className="r30-pick-l">{pick(UI.icon)}</span>
              <div className="r30-sw">{ICONS30.map((x) => <button key={x} type="button" data-v={'ic-' + x} className={'r30-ic' + (ic === x ? ' is-on' : '')} disabled={!canTap} onClick={() => choose('icon', x)}><svg viewBox={R30_ICONS[x][0]} aria-hidden="true"><path d={R30_ICONS[x][1][0][1].d} fill="currentColor" /></svg><span>{x}</span></button>)}</div>
            </div>
            <div className="r30-edw"><RxEditor code={code} tabs={['components/Card.jsx', 'components/Header.jsx']} cur={tab} onTab={setTab} hl={hl} path={'mening-saytim › src › ' + tab.split('/').join(' › ')} title="mening-saytim — Visual Studio Code" cls="r4-tight r30-ed" /></div>
          </div>
          <div className="r30-right"><R30Site b={b} bkey={'s11:' + (col || '') + (ic || '')} /></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S12. «Найди и почини» — три раунда, где сталкиваются две темы. Нажать сломанную строку, выбрать исправление;
// исправление прогоняется на сайте (s12Run), верное — по итогу (s12Good).
// =============================================================================
function S12({ p }) {
  const c = C.s12;
  const pick = usePick();
  const log = useLog();
  const [S] = useSite30();
  const th = thOf30(S);
  const [rec, put] = useRec('s12');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [ph, setPh] = useState(solved ? 'done' : 'tap');   // tap → fix → done (раунд)
  const [pickN, setPickN] = useState(null);
  const [fix, setFix] = useState(solved ? S12_R[2].fixes.findIndex((x) => x.ok) : null);
  const [ok, setOk] = useState(solved);
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.r[0].say, pose: solved ? 'cheer' : 'think' }]);
  const canTap = useCanAnswer(spoken) && !ok && ph !== 'done';
  const canGo = useAdvanceGate(solved || ok, spoken);
  const R = S12_R[r];
  const runs = useMemo(() => ({}), [th]);
  const runOf = (line) => { const key = r + '|' + (line == null ? '' : line); if (!runs[key]) runs[key] = s12Run(th, r, line); return runs[key]; };
  const Q = s12Files(th, r, fix == null ? null : R.fixes[fix].t);
  const res = runOf(fix == null ? null : R.fixes[fix].t);
  const code = Q.files['pages/Home.jsx'];
  const onLine = (n) => {
    if (!canTap || ph !== 'tap') return;
    setPickN(n);
    if (n !== Q.ln) { T.miss(c.no.below, sayNow); return; }
    sfx('tap', true);
    T.setMsg(null);
    setPh('fix');
  };
  const choose = (i) => {
    if (!canTap || ph !== 'fix') return;
    const x = runOf(R.fixes[i].t);
    setFix(i);
    if (!s12Good(r, x)) { T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true);
    setPh('done');
    if (r < 2) {
      sayNow(nextPraiseL(), 'smile');
      after30(1800, () => { setR(r + 1); setPh('tap'); setPickN(null); setFix(null); if (T.lad.clear) T.lad.clear(); });
      return;
    }
    setOk(true);
    put({ done: true });
    log(logOf(T, 's12', 'fix', { answer: 'r3' }));
    sayNow(c.ok, 'cheer');
    after30(500, () => celebrate());
  };
  const tap = ph === 'tap' && !ok ? { on: true, can: canTap, pick: pickN, onLine } : null;
  const b = res.b;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : ph === 'fix' ? c.askFix : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="r30-rounds" translate="no">
          {[0, 1, 2].map((i) => <span key={i} className={'r30-rd' + (i < r || ok ? ' is-done' : i === r ? ' is-cur' : '')}>{i < r || ok ? CHK_I : i + 1}</span>)}
          <span className={'r30-goal' + (ph === 'done' ? ' is-ok' : '')}>{pick(c.goal[r])}</span>
        </div>
        <div className="kz-scene r30-scene r30-duo r30-s12">
          <div className="r30-left">
            <div className="r30-edw">
              <RxEditor code={code} tabs={['pages/Home.jsx']} cur="pages/Home.jsx" tap={tap} bad={ph !== 'tap' ? Q.ln : null} add={ph === 'done' ? [Q.ln] : []} path="mening-saytim › src › pages › Home.jsx" title="mening-saytim — Visual Studio Code" cls="r4-tight r30-ed" />
              <R30Scroll k={Q.ln} file={'r' + r} />
            </div>
            {ph === 'fix' || (ph === 'done' && !ok) ? (
              <div className="r30-fixes" translate="no">
                {R.fixes.map((x, i) => <button key={i} type="button" data-v={'fix-' + i} className={'r30-fix' + (fix === i ? (ph === 'done' ? ' is-ok' : ' is-bad') : '')} disabled={!canTap || ph !== 'fix'} onClick={() => choose(i)}><RxLine t={x.t.trim()} /></button>)}
              </div>
            ) : null}
          </div>
          <div className="r30-right">
            {/* эффект без массива шлёт запросы без конца: итог уже посчитан, часы окна стоят — иначе страница тормозит */}
            <R30Site b={b} bkey={'s12:' + r + ':' + fix} dev={hasCon30(b)} stop={r === 1 && ph !== 'done'} />
            {r === 1 ? <div className={'r30-reqs' + (res.net > 2 ? ' is-bad' : ' is-ok')} translate="no">{pick(UI.reqs)}: <b>{res.net}</b></div> : null}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S13. «В интернет» — показ курсором: npm run build, git push, Vercel Import (Vite) и сборка. Потом ученик сам:
// «Fayl qo'shish» (vercel.json), «Commit va push» (новая сборка), свой адрес «тема-ник.vercel.app» и /about напрямую.
// =============================================================================
const NM30 = 'mening-saytim';
const rn30 = (ls) => ls.map((l) => (l.t && l.t.indexOf('kodi-run') >= 0 ? Object.assign({}, l, { t: l.t.split('kodi-run').join(NM30) }) : l));
const cmd30 = (t) => ({ p: '~/Desktop/' + NM30 + ' $', t: ' ' + t });
const ROOT30 = ['node_modules', 'public', 'src', '.gitignore', 'index.html', 'package.json', 'vite.config.js'];
function R30Root({ json }) {
  return (
    <div className="rx-files r29-files r30-root" translate="no">
      <div className="rx-files-h">EXPLORER</div>
      <div className="rx-files-p">{NM30.toUpperCase()}</div>
      {ROOT30.concat(json ? ['vercel.json'] : []).map((n, i) => (
        <div key={n} className={(i < 3 ? 'rx-fdir' : 'rx-ffile') + (n === 'node_modules' ? ' is-ign' : '') + (n === 'vercel.json' ? ' is-add' : '')} style={{ '--d': 0 }}>
          {i < 3 ? <i className="rx-fchev is-shut" /> : <i className={'rx-ext r29-ext' + (/\.jsx?$/.test(n) ? ' is-jsx' : /\.json$/.test(n) ? ' is-json' : ' is-txt')} />}<span className="r29-fn">{n}</span>
        </div>
      ))}
    </div>
  );
}
function S13({ p }) {
  const c = C.s13;
  const pick = usePick();
  const log = useLog();
  const [S, putS] = useSite30();
  const th = thOf30(S);
  const [rec, put] = useRec('s13');
  const solved = !!(rec && rec.done);
  const [ph, setPh0] = useState(solved ? 9 : 0);
  const up = (n) => setPh0((v) => Math.max(v, n));
  const [own, setOwn] = useState(solved);
  const [json, setJson] = useState(solved);
  const [push, setPush] = useState(solved ? 'json' : null);   // null | 'none' (без изменений) | 'json'
  const [dep2, setDep2] = useState(solved ? 'r' : null);      // вторая сборка: 'b' | 'r'
  const [nick, setNick] = useState(solved ? S.nick || '' : '');
  const [res, setRes] = useState(solved ? { why: 'ok', nick: S.nick } : null);
  const [ok, setOk] = useState(solved);
  const T = useActTask(null);
  const root = useRef(null);
  const M = useMysh(root);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  // Показ: build → push → Vercel Import → Vite → сборка (по таймерам; сборка кончается сама — фаза 6).
  useAt(!solved, [[700, () => up(1)], [2200, () => up(2)], [3800, () => { up(3); M.go && M.go('[data-v="vc-imp-' + NM30 + '"]'); }], [5000, () => { M.click && M.click(); up(4); }], [6000, () => { M.go && M.go('[data-v="vc-deploy"]'); }], [6900, () => { M.click && M.click(); up(5); }]]);
  // Страница настройки Vercel в половине сцены не помещается: тело окна листается к кнопке Deploy.
  useEffect(() => {
    if (ph !== 4) return undefined;
    const t = setTimeout(() => { const el = root.current && root.current.querySelector('.r29-vc .v14-new'); if (el) el.scrollTop = el.scrollHeight; }, 150);
    return () => clearTimeout(t);
  }, [ph]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => {}, wait: 100 },
    { say: [{ text: c.say[1], pose: 'point' }] },
    { act: () => setOwn(true) }
  ] });
  const canOwn = (own || demo.done) && ph >= 6 && !ok;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const help = useShowHelp(c.help);
  const addFile = () => { if (!canOwn || json) return; sfx('pop', true); setJson(true); };
  const doPush = () => {
    if (!canOwn || (push === 'json') || (push === 'none' && !json)) return;
    sfx('tap', true);
    setRes(null); T.setMsg(null);
    if (json) { setPush('json'); setDep2('b'); } else setPush('none');
  };
  const check = () => {
    if (!canOwn) return;
    const r0 = nick30(nick, push === 'json' && dep2 === 'r');
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    setRes(r0);
    if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.nickBad, sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true);
    putS({ nick: r0.nick });
    put({ done: true });
    log(logOf(T, 's13', 'publish', { answer: r0.nick, artifact: { type: 'react-site-online', host: host30(th, r0.nick) } }));
    sayNow(c.ok, 'cheer');
    after30(500, () => celebrate());
  };
  const termL = [].concat(
    ph >= 1 ? [cmd30('npm run build')].concat(rn30(BUILD_OUT)) : [],
    ph >= 2 ? [cmd30('git add .'), cmd30('git commit -m "Mening saytim"'), { t: '[main 3fa91c2] Mening saytim' }, { t: ' 24 files changed, 612 insertions(+)' }, cmd30('git push')].concat(rn30(PUSH_OUT)) : [],
    push ? [cmd30('git add .'), cmd30('git commit -m "vercel.json"')].concat(push === 'json' ? COMMIT2_OUT('vercel.json', 'b7e21c4') : [{ t: 'On branch main' }, { t: 'nothing to commit, working tree clean' }], [cmd30('git push')], push === 'json' ? rn30(PUSH2_OUT('3fa91c2', 'b7e21c4')) : [{ t: 'Everything up-to-date' }]) : []
  );
  const fin = proj30(finSt30(S), th, baseOf30(S));
  const host = res && res.nick ? host30(th, res.nick) : null;
  let right;
  if (res && res.nick && (res.why === 'ok' || res.why === 'noJson')) {
    right = res.why === 'ok'
      ? <R30Site b={build30(fin, { loc: '/about' })} bkey={'s13:' + host} host={host} cls="r30-live" />
      : <R30Site b={null} empty bkey={'s13x:' + host} host={host + '/about'} cls="r30-live is-404"><V404 /></R30Site>;
  } else if (dep2) right = <R29Build key={'d2' + dep2} anim={dep2 === 'b'} sha="b7e21c4" msg="vercel.json" nm={NM30} onEnd={() => setDep2('r')} />;
  else if (ph >= 5) right = <R29Build anim={ph === 5} nm={NM30} msg="Mening saytim" sha="3fa91c2" onEnd={() => up(6)} />;
  else right = <R29Vc o={{ pg: ph >= 4 ? 'config' : 'new', nm: NM30, pre: ph >= 4 }} />;
  const busyBuild = dep2 === 'b' || ph < 6;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now() || help.now} err={!ok && !!T.msg} />
        <R30Map cur={9} />
        <div className="kz-scene r30-scene r30-duo r30-s13 ms-root" ref={root}>
          <div className="r30-left">
            <div className="r29-vs r30-vs">
              <div className="r29-vs-l"><R30Root json={json} /></div>
              <div className="r29-vs-c">
                {json ? <RxEditor code={VERCEL_JSON('/index.html')} tabs={['vercel.json']} cur="vercel.json" path={NM30 + ' › vercel.json'} title={NM30 + ' — Visual Studio Code'} add={push === 'json' ? [] : [1, 2, 3, 4, 5, 6, 7, 8]} cls="r4-tight r29-ed r30-vj" /> : null}
                <R29Term lines={termL} cls={json ? 'r9-term-sm' : 'r29-term-lg'} />
              </div>
            </div>
            <div className="r30-pub" translate="no">
              <button type="button" data-v="add-json" className={'r30-pb' + (json ? ' is-done' : '')} disabled={!canOwn || json} onClick={addFile}>{json ? CHK_I : null}{pick(UI.addFile)}</button>
              <button type="button" data-v="push" className={'r30-pb' + (push === 'json' ? ' is-done' : '')} disabled={!canOwn || push === 'json' || (push === 'none' && !json)} onClick={doPush}>{push === 'json' ? CHK_I : null}{pick(UI.commitPush)}</button>
              <div className={'r30-dom' + (T.msg ? ' is-bad' : '')}>
                <span>https://{th}-</span>
                <input value={nick} disabled={!canOwn || busyBuild} placeholder={pick(UI.addrPh)} size={Math.max(nick ? 8 : pick(UI.addrPh).length, nick.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="nick" data-v="in-nick"
                  onChange={(e) => { setNick(e.target.value.slice(0, 24)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
                <span>.vercel.app</span>
              </div>
              <button type="button" data-v="check" className="r30-pb is-go" disabled={!canOwn || busyBuild} onClick={check}>{pick(UI.check)}</button>
            </div>
          </div>
          <div className="r30-right">{right}</div>
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ИТОГ — сайт ученика по его адресу, девять станций плашками, разгадка и «дальше — своя идея». Моста нет.
// =============================================================================
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const [S] = useSite30();
  const th = thOf30(S);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const b = build30(proj30(finSt30(S), th, baseOf30(S)));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r30-end">
          <R30Site b={b} bkey="e1" host={host30(th, S.nick || 'kodi')} cls="r30-live" />
          <div className="r30-plates" translate="no">
            {UI.stations.map((x, i) => <span key={i} className="r30-plate"><i>{CHK_I}</i>{pick(x)}</span>)}
          </div>
          <div className="kz-next r30-next"><Icon name="doc" size={18} /><span><b>{pick(UI.nextIdea)}</b></span></div>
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
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'LEVEL-1', Comp: S5 },
  { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-2', Comp: S8 },
  { id: 's9', code: 'LEVEL-3', Comp: S9 },
  { id: 's10', code: 'LEVEL-3', Comp: S10 },
  { id: 's11', code: 'SHOW', Comp: S11 },
  { id: 's12', code: 'CHECK', Comp: S12 },
  { id: 's13', code: 'LEVEL-3', Comp: S13 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
