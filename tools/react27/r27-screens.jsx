// =============================================================================
// ЭКРАНЫ УРОКА 27 «Axios». Проект «Kodi Run» — движок курса (rxProject): main.jsx со StrictMode и App.jsx; axios —
// запрос по часам окна Chrome, вкладка Network (rx-api.jsx). Сервер — учебная копия JSONPlaceholder: «Serverda yangi
// mehmon» добавляет одиннадцатого гостя (API_ADD, на каждом экране сначала apiReset). Курсор показа (tools/mysh) жмёт
// кнопки и ссылки страницы, кнопку сервера и строку адреса (обновить страницу); кнопки урока не жмёт. Логика — r27-logic.jsx.
// =============================================================================
const R27_CSS = [
  '.app { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 4px 2px; }',
  'h1 { margin: 0; font-size: 24px; }',
  '.guests { margin: 0; padding-left: 20px; columns: 2; column-gap: 26px; font-size: 13.5px; line-height: 1.5; }',
  '.guest { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding: 4px 2px; }',
  '.guest h1 { font-size: 26px; }',
  '.guest a { color: #FA4F28; font-weight: 700; }',
  '.card { width: 100%; box-sizing: border-box; padding: 8px 12px; border-radius: 10px; background: #fff; box-shadow: 0 1px 0 #E5E7EB, 0 0 0 1px #E5E7EB; }',
  '.card h3 { margin: 0 0 4px; font-size: 14px; }',
  '.card p { margin: 0; font-size: 12px; color: #4B5563; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }'
].join('\n');
const filePath = (t) => (t === 'package.json' ? t : 'src › ' + t);
const PROMPT = '~/Desktop/kodi-run $';
const NPM_AX = [{ t: '' }, { t: 'added 26 packages, and audited 107 packages in 2s' }, { t: '' }, { t: '22 packages are looking for funding' }, { t: '  run `npm fund` for details', c: 'd' }, { t: '' }, { t: 'found 0 vulnerabilities', c: 'g' }];
const PKG = (on) => ['{', '  "name": "kodi-run",', '  "private": true,', '  "version": "0.0.0",', '  "type": "module",', '  "dependencies": {'].concat(on ? ['    "axios": "^1.22.0",'] : [], ['    "i18next": "^27.2.13",', '    "react": "^19.3.1",', '    "react-dom": "^19.3.1",', '    "react-i18next": "^18.0.3",', '    "react-icons": "^5.7.0",', '    "react-router": "^8.5.4",', '    "styled-components": "^6.7.0"', '  }', '}']);
const PKG_LN = 7;
// Свежая сборка — когда сервер поменялся (одиннадцатый гость): кеш projOf помнит старый ответ.
const freshOf = (files, o) => rxProject(files, AF, Object.assign({ pkgs: PKGS }, o || {}));

// ── Курсор показа: кнопки и ссылки страницы по тексту, любые вещи сцены по селектору ─────────────────────────
const SPD = { n: { mv: 750, gap: 320 }, f: { mv: 420, gap: 180 } };
const actMs = (s) => 150 + s.mv + s.gap + 500;
const durOf = (acts, fast) => acts.length * actMs(fast ? SPD.f : SPD.n);
let MS_N = 0;
function useActor(root, M) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const mark = (a) => {
    if (!root.current) return null;
    let el = null;
    if (a.indexOf('S:') === 0) el = root.current.querySelector(a.slice(2));
    else {
      const want = rxTr(a.slice(2)).toLowerCase();
      el = [...root.current.querySelectorAll('.rx-pg button, .rx-pg a')].find((x) => x.textContent.trim().toLowerCase() === want) || null;
    }
    if (!el) return null;
    const id = 'm' + (++MS_N);
    el.setAttribute('data-ms', id);
    return { el, sel: '[data-ms="' + id + '"]' };
  };
  // f — что сделать вместо щелчка по самой вещи (строка адреса: страница загружается заново).
  const one = (a, s, done, f) => {
    let t = 150;
    const L = mark(a);
    if (L) {
      later(t, () => M.go(L.sel, a.indexOf('S:.kz-br-url') === 0 ? 0.25 : 0.5, 0.55, { hand: a.indexOf('S:') !== 0 || a.indexOf('srv') > 0 })); t += s.mv;
      later(t, () => { M.click(); if (f) { f(); return; } const el = L.el && L.el.isConnected ? L.el : root.current && root.current.querySelector(L.sel); if (el) el.click(); }); t += s.gap + 500;
    }
    later(t, done);
  };
  const run = (acts, after, fast) => {
    const s = fast ? SPD.f : SPD.n;
    const step = (k) => {
      if (k >= acts.length) { M.hide(); if (after) after(); return; }
      const a = acts[k];
      if (typeof a === 'object') { one(a.a, s, () => step(k + 1), a.f); return; }
      one(a, s, () => step(k + 1));
    };
    step(0);
  };
  return { later, run };
}
function R27Term({ lines, two }) {
  const body = useRef(null);
  useEffect(() => { const el = body.current; if (el) el.scrollTop = el.scrollHeight; }, [lines.length]);
  const ico = <svg viewBox="0 0 16 16" className="r9-term-ico" aria-hidden="true"><path d="M2 3l5 5-5 5M8 13h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  return (
    <div className="r9-term r9-term-sm r22-term r27-term" translate="no">
      <div className="r9-term-h">
        <span className="r9-term-lab">TERMINAL</span>
        <div className="r9-term-tabs">
          {two ? <span className="r9-term-tab">{ico}node</span> : null}
          <span className="r9-term-tab is-on">{ico}bash</span>
        </div>
      </div>
      <div className="r9-term-body" ref={body}>
        {lines.map((l, i) => <div key={i} className={'r9-tl' + (l.c ? ' is-' + l.c : '')}>{l.p ? <span className="r9-tp">{l.p}</span> : null}{l.t || ' '}</div>)}
      </div>
    </div>
  );
}
// Сервер (учебный JSONPlaceholder): сколько гостей и кнопка «Serverda yangi mehmon»; page — сколько на странице.
function R27Server({ n, page, can, onAdd, hot }) {
  const pick = usePick();
  return (
    <div className={'r27-srv' + (hot ? ' is-hot' : '')} translate="no">
      <div className="r27-srv-h">
        <svg viewBox="0 0 24 24" className="r27-srv-ico" aria-hidden="true"><rect x="4" y="3.5" width="16" height="7" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" /><rect x="4" y="13.5" width="16" height="7" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="8" cy="7" r="1.2" fill="currentColor" /><circle cx="8" cy="17" r="1.2" fill="currentColor" /></svg>
        <b>{pick(UI.srv)}</b><span className="r27-srv-host">jsonplaceholder.typicode.com</span>
      </div>
      <div className="r27-srv-n" key={'n' + n}>{pick(fillL(UI.srvN, { n: String(n) }))}</div>
      <button type="button" data-v="srv-add" className="r27-srv-btn" disabled={!can} onClick={onAdd}>{pick(UI.add)}</button>
      {page != null ? <div className={'r27-cnt' + (page !== n ? ' is-bad' : ' is-ok')}>{pick(fillL(UI.cnt, { a: String(n), b: String(page) }))}</div> : null}
    </div>
  );
}
// Лента времени S3: запрос ушёл → следующая строка → ждём → ответ (then).
function R27Time({ k }) {
  const pick = usePick();
  const L = [UI.tGet, UI.tNext, UI.tWait, UI.tAns];
  return (
    <div className="r27-time" translate="no">
      <span className="r25-lane-t">{pick(UI.timeT)}</span>
      <div className="r27-time-row">{L.slice(0, k).map((t, i) => <span key={i} className={'r27-tc is-' + i}><i>{i + 1}</i>{pick(t)}</span>)}</div>
    </div>
  );
}
// Окно кода (вкладки файлов) и окно Chrome с DevTools: Console и Network.
function R27Duo({ files, tab, onTab, ed, b, bkey, under, side, cls, croot, flash, speed, clock, dev0, onPress, addr, children }) {
  const own = useRef(null);
  const root = croot || own;
  const [dt, setDt] = useState(dev0 || 'console');
  const [ns, setNs] = useState(null);
  useEffect(() => { setDt(dev0 || 'console'); setNs(null); }, [bkey, dev0]);
  const onEv = (rows, h, next) => { if (onPress) onPress({ rows, next, h }); };
  const names = Object.keys(files);
  const cur = tab && files[tab] ? tab : names[0];
  const e2 = ed || {};
  return (
    <div className={'kz-scene r3-duo r12-duo r22-duo r25-duo r27-duo' + (cls ? ' ' + cls : '')} ref={root}>
      <div className="r3-col r12-c">
        <RxEditor code={files[cur]} tabs={names} cur={cur} onTab={onTab} path={filePath(cur)} {...e2} cls={'r4-tight r22-ed' + (e2.cls ? ' ' + e2.cls : '')} />
        {under || null}
      </div>
      <div className="r12-right is-quiet">
        <RxChrome key={bkey} b={b} css={R27_CSS} dev devTab={dt} onDevTab={setDt} flash={flash} onEv={onEv} cls="r12-br r27-br" empty={!b} addr={addr} clock={clock} speed={speed}
          net netSel={ns} onNetSel={(i) => setNs(ns === i ? null : i)} />
        {side || null}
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
      {show ? <span className="r5-sample" translate="no">{[].concat(sample).map((t, i) => <span key={i} className="r18-sl"><RxLine t={t} /></span>)}</span> : null}
    </div>
  );
};
const fieldOf = (o) => (
  <input ref={o.inRef} className={'rx-in' + (o.bad ? ' is-bad' : '')} value={o.val} disabled={!o.can} placeholder={o.ph || ''} size={Math.max(o.w || 6, o.val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={o.label || 'code'} data-v={o.dv || 'in'}
    onChange={(e) => o.set(e.target.value.slice(0, 100))} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); o.enter(); } }} />
);
const liN = (b) => (isLive(b) ? elsOf(b, 'li').length : 0);
const useServer = () => useState(() => { apiReset(); return 0; });

// =============================================================================
// S1. КРЮЧОК — гости вписаны в код руками (копия JSON). Ученик жмёт «Serverda yangi mehmon»: на сервере 11, на странице
// по-прежнему 10. Подводка: ma'lumotni serverdan so'raymiz.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  useServer();
  const [n, setN] = useState(solved ? 11 : 10);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const canTap = useCanAnswer(spoken) && !solved && n === 10;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const add = () => {
    if (!canTap) return;
    sfx('tap', true);
    API_ADD.users.push(NEW_GUEST);
    setN(11);
    tm.current = setTimeout(() => {
      put({ done: true }); sfx('soft', true);
      log({ screenId: 's1', type: 'hook-copy', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
      sayNow(c.say[1], 'think');
    }, 1100 * ms1());
  };
  const done = solved || n === 11;
  const canGo = useAdvanceGate(done, spoken);
  const files = filesOf(S1_APP);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={done ? c.askDone : c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={done ? c.askDone : c.ask} />
        <R27Duo files={files} b={projOf(files)} bkey="s1" cls={'r27-s1' + (canTap ? ' is-try' : '')} ed={{ hl: [1, 12] }}
          side={<R27Server n={n} page={10} can={canTap} onAdd={add} hot={n === 11} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «Первый запрос» — второй терминал: npm install axios (26 пакетов), строка в package.json; App.jsx: import axios и
// useEffect с axios.get(…).then(…); окно Chrome: Network — users 200 (дважды: StrictMode), консоль — массив из 10. Помощь.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  useServer();
  const [inst, setInst] = useState(solved ? 2 : 0);
  const [ph, setPh] = useState(solved ? 2 : 0);
  const [tab, setTab] = useState(solved ? AF : 'package.json');
  const [dt, setDt] = useState('network');
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useAt(!solved, [[1400, () => { sfx('pop', true); setInst(1); }], [3400, () => { sfx('ok', true); setInst(2); }]]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => setInst(2), wait: 400 },
    { act: () => { sfx('pop', true); setPh(1); setTab(AF); }, wait: 700 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => { sfx('pop', true); setPh(2); setDt('network'); later(6200, () => setDt('console')); }, wait: 300 },
    { say: [{ text: c.say[2], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const files = Object.assign({ 'package.json': PKG(inst >= 2) }, ph >= 1 ? { [AF]: S2_APP, [MF]: MAIN } : {});
  const cur = files[tab] ? tab : 'package.json';
  const ed = cur === 'package.json' ? { hl: inst >= 2 ? [PKG_LN] : [], add: inst >= 2 && !solved ? [PKG_LN] : [] }
    : cur === AF ? { hl: [S2_HL.imp, S2_HL.get, S2_HL.then], add: ph === 1 && !solved ? [S2_HL.imp, S2_HL.fx, S2_HL.get, S2_HL.then] : [] } : {};
  const term = [{ p: PROMPT, t: inst ? ' npm install axios' : '' }].concat(inst >= 2 ? NPM_AX.concat([{ p: PROMPT, t: '' }]) : []);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R27Duo files={files} tab={cur} onTab={solved || demo.done ? setTab : undefined} b={ph >= 2 ? projOf(filesOf(S2_APP)) : null} bkey={'s2:' + ph} flash={ph >= 2 ? 1 : 0} cls="r27-s2" speed={0.4} dev0={dt} ed={ed}
          under={ph < 2 ? <R27Term lines={term} two /> : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «Javob keyin keladi» — const users = axios.get(url); console.log(users) → Promise {<pending>}. Лента времени:
// запрос ушёл → код пошёл дальше → ждём → ответ (then). Загадка Коди разгадана. Помощь 1-2-3.
// =============================================================================
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  useServer();
  const [ph, setPh] = useState(solved ? 1 : 0);
  const [k, setK] = useState(solved ? 4 : 0);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'cheer' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setPh(1); }, wait: 1500 },
    { act: () => { [0, 1, 2, 3].forEach((i) => later(i * 750, () => { sfx('pop', true); setK(i + 1); })); }, wait: 3200 },
    { say: [{ text: c.say[1], pose: 'sorry' }] },
    { say: [{ text: c.say[2], pose: 'explain' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const files = filesOf(S3_APP);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R27Duo files={files} b={ph ? projOf(files) : null} bkey={'s3:' + ph} flash={ph} cls="r27-s3" ed={{ hl: S3_HL }}
          side={k ? <R27Time k={k} /> : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОЛЕ — R1 axios.¤(url) → get (post: 201 и { id: 11 }; Get — регистр; fetch и прочее — нет такой функции);
// R2 console.log(¤) → res.data (res — весь ответ; users — нет такой коробки; res.json — undefined). Скрыто — другой адрес.
// =============================================================================
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  useServer();
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal2] = useState(solved ? 'res.data' : '');
  const [res, setRes] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints[r]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const inRef = useRef(null);
  useEffect(() => { if (canTap && inRef.current) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S4_R[r];
  const check = () => {
    if (!canTap) return;
    const r0 = s4Check(val, r);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (r0.why === 'cyr') { T.miss(c.no.cyr, sayNow); return; }
    setRes(r0); setStamp((x) => x + 1); setBusy(true);
    later(1700, () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      sayNow(c.ok, 'cheer');
      if (r === 0) {
        later(3200, () => { setR(1); setVal2(''); setRes(null); setOk(false); setStamp((x) => x + 1); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); });
      } else {
        put({ done: true });
        log(logOf(T, 's4', 'gap-axios', { answer: val.trim() }));
      }
    });
  };
  const field = fieldOf({ inRef, val, can: canTap, bad: !!T.msg, w: R.w, ph: pick(c.ph[r]), enter: check, set: (v) => { setVal2(v); if (T.msg) T.setMsg(null); } });
  const ln = lnOf(S2_APP, R.at);
  const lines0 = S2_APP.map((x, i) => (i + 1 === ln ? R.line('…') : x));
  const shown = (ok || busy) && res && res.lines ? res.lines : lines0;
  const files = filesOf(shown);
  const edit = ok || busy ? null : (k) => (k === ln ? slotLine(R.slot, field) : null);
  const b = res && res.lines ? projOf(filesOf(res.lines)) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R27Duo files={files} b={b} bkey={'s4:' + r + ':' + stamp} flash={stamp} cls="r27-s4" dev0={res && res.why === 'post' ? 'network' : 'console'}
          ed={{ edit, dirty: !ok && !busy, add: ok ? [ln] : [], hl: ok || busy ? [] : [ln] }}
          under={<CheckRow can={canTap} onCheck={check} sample={R.sample} show={T.lad.lv >= 3 && !ok} />} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «Sahifaga chiqaramiz» — useState([]), setUsers(res.data), map. Ответ приходит — список на миг пуст, потом 10
// имён. Курсор жмёт «Serverda yangi mehmon», потом строку адреса (страница заново): 11 имён. Помощь 1-2-3.
// =============================================================================
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  useServer();
  const [ph, setPh] = useState(solved ? 1 : 0);
  const [n, setN] = useState(10);
  const [load, setLoad] = useState(0);
  const [pg, setPg] = useState(0);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const files = filesOf(S5_APP);
  const b = useMemo(() => (ph ? freshOf(files) : null), [ph, load]); // eslint-disable-line react-hooks/exhaustive-deps
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  const addSrv = () => { API_ADD.users.push(NEW_GUEST); setN(11); sfx('pop', true); };
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setPh(1); }, wait: 2600 },
    { act: () => A.later(4200, () => A.run([{ a: 'S:[data-v="srv-add"]', f: addSrv }, { a: 'S:.kz-br-url', f: () => { setLoad((x) => x + 1); } }], null, true)), wait: 0 },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const onPress = ({ next }) => { if (next) setPg(liN(next)); };
  useEffect(() => { setPg(0); }, [b]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <R27Duo files={files} b={b} bkey={'s5:' + ph + ':' + load} flash={ph + load} croot={root} cls="r27-s5 ms-root" speed={0.4} ed={{ hl: S5_HL }} onPress={onPress}
          side={<R27Server n={n} page={ph ? pg : null} can={false} onAdd={() => {}} hot={n === 11} />}>
          {load ? <span key={'rl' + load} className="r27-reload" translate="no">{pick(UI.reload)}</span> : null}
          {M.el}
        </R27Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПРЕДСКАЗАНИЕ — три раунда с близнецами: useState() без [] (белая страница reading 'map'), setUsers(res) (сначала
// пусто, потом «users.map is not a function»), запрос прямо в компоненте (запросы без конца; после верного — почему).
// =============================================================================
function S6({ p }) {
  const pick = usePick();
  const c = C.s6;
  const log = useLog();
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  useServer();
  const [r, setR] = useState(solved ? 2 : 0);
  const [twin, setTwin] = useState(false);
  const [ans, setAns] = useState(null);
  const [open, setOpen] = useState(solved);
  const [shown, setShown] = useState(solved);
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const Q = twin ? S6_R[r].t : S6_R[r].a;
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const next = () => {
    if (r + 1 >= S6_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null); setOpen(false); setShown(false);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === Q.right;
    setAns(i); sfx('tap', true);
    if (!twin) log({ screenId: 's6', type: 'predict-axios', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: Q.o[i], round: r + 1 });
    setOpen(true);
    later(2600, () => {
      setShown(true);
      if (ok) {
        sfx('ok', true); sayNow(c.right, 'cheer');
        if (S6_R[r].why) { say(c.why, 'explain'); later(9500, next); } else later(2800, next);
        return;
      }
      miss.current += 1;
      const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      later(4500, () => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); setOpen(false); setShown(false); } });
    });
  };
  const app = S6_APP[Q.app];
  const files = filesOf(app);
  const q = r === 2 ? c.q.net : c.q.page;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg && ans !== null && ans !== Q.right} />
        <R27Duo files={files} b={open ? projOf(files) : null} bkey={'s6:' + r + ':' + twin + ':' + open} cls="r27-s6" speed={0.5} dev0={r === 2 ? 'network' : 'console'}
          ed={{ hl: [lnOf(app, S6_HL[Q.app])] }}
          under={(
            <>
              <div className="r22-act" translate="no">{pick(q)}</div>
              <div className="r12-opts r13-opts r18-opts" translate="no">
                {Q.o.map((o, i) => (
                  <button key={r + ':' + twin + ':' + i} type="button" data-v={i} disabled={!canTap || ans !== null || done}
                    className={'r12-opt r13-opt' + (ans === i ? (!shown ? ' is-on' : i === Q.right ? ' is-ok' : ' is-bad') : '') + (shown && i === Q.right ? ' is-right' : '')} onClick={() => choose(i)}>
                    <span className="r18-opt">{pick(c.o[o])}</span>
                  </button>
                ))}
              </div>
            </>
          )} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. СБОРКА «Bitta mehmon» — страница /user/:id: семь мест по порядку; лишние: "…/users/id" (literal — 404), }, []);
// (emptyDeps — ссылка на /user/5, а имя прежнее), <h1>{user.name}</h1> без проверки (noCheck — белая страница).
// Неверный кусочек ненадолго встаёт и показывает себя; в конце курсор жмёт «Keyingi mehmon».
// =============================================================================
const S7_OPTS = { pkgs: ['axios', 'react-router'], loc: '/user/3' };
const s7Ln = (k) => (k < 6 ? S7_HEAD.length + 1 + k : S7_HEAD.length + 6 + S7_TAIL0.length + 1);
function S7({ p }) {
  const pick = usePick();
  const c = C.s7;
  const log = useLog();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  useServer();
  const good = S7_PIECES.filter((x) => !x.why);
  const [picked, setPicked] = useState(solved ? good.map((x) => x.t) : []);
  const [used, setUsed] = useState(solved ? good.map((x) => x.id) : []);
  const [bad, setBad] = useState(null);
  const [trial, setTrial] = useState(null);
  const [ok, setOk] = useState(solved);
  const [stamp, setStamp] = useState(0);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !trial;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const k = picked.length;
  const full = k >= 7;
  const pickP = (pc) => {
    if (!canTap || full) return;
    sfx('tap', true);
    if (pc.place !== k) { setBad(pc.id); T.miss(c.no.place, sayNow); return; }
    if (pc.why) {
      setBad(pc.id); setTrial(pc.why); setStamp((s) => s + 1);
      T.miss(c.no[pc.why], sayNow);
      if (pc.why === 'emptyDeps') A.later(1800, () => A.run(['B:Keyingi mehmon'], null, true));
      A.later(5600, () => { setTrial(null); setBad(null); setStamp((s) => s + 1); });
      return;
    }
    T.hit(); setBad(null);
    const np = picked.concat(pc.t);
    setPicked(np); setUsed(used.concat(pc.id));
    if (np.length >= 7) {
      setOk(true); setStamp((s) => s + 1);
      A.later(1800, () => A.run(['B:Keyingi mehmon'], () => {
        sfx('ok', true); sayNow(c.ok, 'cheer');
        put({ done: true }); log(logOf(T, 's7', 'build-axios-param', { answer: np.join(' ') }));
      }, true));
    }
  };
  const code = trial ? s7Variant(trial) : s7Lines(picked);
  const files = { [AF]: code, [MF]: MAIN_R };
  const edit = full || trial ? null : (n) => (n === s7Ln(k) ? slotLine(S7_IND[k] + '¤', <span className="r22-slot" translate="no">{pick(UI.slot)}</span>) : null);
  const left = S7_PIECES.filter((x) => used.indexOf(x.id) < 0);
  const b = trial || full ? projOf(files, S7_OPTS) : null;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <R27Duo files={files} b={b} bkey={'s7:' + stamp} flash={stamp} croot={root} cls="r27-s7 ms-root" dev0={trial === 'literal' ? 'network' : 'console'}
          ed={{ edit, hl: full || trial ? [] : [s7Ln(k)], add: full ? [0, 1, 2, 3, 4, 5, 6].map(s7Ln) : [] }}
          under={full ? null : (
            <div className="r22-pieces r25-pieces r27-pieces" translate="no">
              {left.map((pc) => <button key={pc.id} type="button" data-v={pc.id} className={'r22-pc' + (bad === pc.id ? ' is-bad' : '')} disabled={!canTap} onClick={() => pickP(pc)}><RxLine t={pc.t} /></button>)}
            </div>
          )}
          side={<div className="r25-goal" translate="no">{pick(c.goal)}</div>}>
          {M.el}
        </R27Duo>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — R1 запрос прямо в компоненте (запросы без конца), R2 setUsers(res) (после ответа белая страница),
// R3 useState() (белая сразу). Сначала строка, потом правка; правка идёт в окне.
// =============================================================================
function S8({ p }) {
  const pick = usePick();
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  useServer();
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [tryF, setTryF] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const R = S8_R[r];
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !busy;
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const fixed = phase === 'ok' || phase === 'done';
  const okF = R.fixes.find((o) => o.ok);
  const cur = fixed ? okF : tryF != null ? R.fixes[tryF] : null;
  const files = filesOf(s8Code(R, cur));
  const b = projOf(files);
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (n === R.ln) { T.hit(); setPhase('fix'); setTryF(null); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    const f = R.fixes[i];
    sfx('tap', true);
    setTryF(f.ok ? null : i); setStamp((s) => s + 1); setBusy(true);
    if (f.ok) setPhase('ok');
    later(2400, () => {
      setBusy(false);
      if (!f.ok) { T.miss(c.no.fix, sayNow); return; }
      T.hit(); sfx('ok', true); sayNow(c.ok, 'cheer');
      later(2800, () => {
        if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-axios')); return; }
        setR(r + 1); setPhase('line'); setTryF(null); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
        sayNow(c.ask, 'think');
      });
    });
  };
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' ? R.ln : null, onLine };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !busy && !!T.msg} />
        <R27Duo files={files} b={b} bkey={'s8:' + r + ':' + stamp} flash={fixed} cls="r27-s8" speed={0.6} dev0={r === 0 ? 'network' : 'console'}
          ed={{ tap, add: phase === 'ok' ? [R.ln] : [], hl: [] }}
          side={<div className="r25-goal" translate="no">{pick(c.goal[r])}</div>}
          under={phase === 'fix' ? (
            <div className="r3-fixes r5-fixes r7-fixes r18-fixes r22-fixes r27-fixes" translate="no">
              {R.fixes.map((o, i) => (
                <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                  <span className="r5-fixln"><span className="r18-sl"><RxLine t={o.t.trim()} /></span></span>
                </button>
              ))}
            </div>
          ) : null} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ «Yangiliklar» — пять мест: начало состояния, строка useEffect, что из ответа (.slice(0, 5) — готовый),
// закрытие с [], key. Проверка — окно Chrome: пять карточек, Network 200 один раз (в dev — два), без красных строк.
// =============================================================================
const S9_EMPTY = { a: '', b: '', c: '', d: '', e: '' };
const S9_SAMPLE = ['useState([])', 'useEffect(() => {', 'setPosts(res.data.slice(0, 5))', '}, []);', 'key={p.id}'];
const S9_CHK = ['fx', 'data', 'start', 'key', 'net'];
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  useServer();
  const [f, setF] = useState(solved ? rec.f : S9_EMPTY);
  const [res, setRes] = useState(solved ? s9Check(rec.f) : null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok && !busy;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, fn) => tm.current.push(setTimeout(fn, ms * ms1()));
  const focusKey = (k) => { const el = document.querySelector('[data-v="in-' + k + '"]'); if (el) el.focus(); };
  const save = () => {
    if (!canTap) return;
    const r0 = s9Check(f);
    if (r0.why === 'empty') { T.note(c.no.empty, sayNow); const nx = S9_NEED.find((x) => !f[x].trim()); if (nx) focusKey(nx); return; }
    if (r0.why === 'cyr') { T.miss(c.no.cyr, sayNow); return; }
    setRes(r0); setStamp((s) => s + 1); setBusy(true);
    later(r0.why === 'loop' || r0.why === 'loopDeps' ? 2600 : 1800, () => {
      setBusy(false);
      if (r0.why !== 'ok') { T.miss(c.no[r0.why] || c.no.other, sayNow); return; }
      T.hit(); sfx('ok', true); setOk(true);
      put({ done: true, f: r0.v }); store.set('r27Own', { f: r0.v });
      log(logOf(T, 's9', 'own-axios', { answer: r0.v, artifact: { type: 'react-axios' } }));
      sayNow(c.ok, 'cheer');
      later(500, () => celebrate());
    });
  };
  useCtrlS(canTap, save);
  const inp = (key) => fieldOf({ val: f[key], can: canTap, bad: !!T.msg, w: Math.max(S9_W[key], pick(c.ph[key]).length + 1), ph: pick(c.ph[key]), dv: 'in-' + key, label: key,
    enter: () => { const nx = S9_NEED.find((x) => x !== key && !f[x].trim()); if (nx) { focusKey(nx); return; } save(); },
    set: (v) => { setF((o) => Object.assign({}, o, { [key]: v })); if (T.msg) T.setMsg(null); } });
  const tpl = s9Lines({}, true);
  const showRes = (ok || busy) && res && res.lines;
  const files = filesOf(showRes ? res.lines : tpl.map((x) => x.replace(/¤[a-e]/, '…')));
  const edit = ok || busy ? null : (n) => { const m = /¤([a-e])/.exec(tpl[n - 1] || ''); return m ? slotLine(tpl[n - 1].replace('¤' + m[1], '¤'), inp(m[1])) : null; };
  const slotLns = tpl.map((x, i) => (/¤[a-e]/.test(x) ? i + 1 : 0)).filter(Boolean);
  const b = res && res.lines ? projOf(filesOf(res.lines)) : null;
  const chk = res && res.checks && !busy ? res.checks : {};
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !busy && !!T.msg} />
        <R27Duo files={files} b={b} bkey={'s9:' + stamp} flash={stamp} cls="r27-s9" dev0={res && (res.why === 'loop' || res.why === 'loopDeps') ? 'network' : 'console'}
          ed={{ edit, dirty: !ok, add: ok ? slotLns : [] }}
          under={(
            <div className="r3-row r5-row">
              <SaveBtn can={canTap} onSave={save} />
              {T.lad.lv >= 3 && !ok ? <span className="r5-sample" translate="no">{S9_SAMPLE.map((x, i) => <span key={i} className="r18-sl"><RxLine t={x} /></span>)}</span> : null}
            </div>
          )}
          side={<ul className="r3-chk r4-chk r22-chk r27-chk" translate="no">{S9_CHK.map((k) => <li key={k} className={chk[k] || ok ? 'is-on' : ''}><i aria-hidden="true" />{pick(c.checks[k])}</li>)}</ul>} />
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка; плашки «axios.get · .then · res.data · useEffect([]) · boshida []»; страница «Yangiliklar» ученика
// (store.r27Own; без неё — эталон). Мост к Уроку 28 «Загрузка и ошибки».
// =============================================================================
const E1_ROLES = [['get', '#FA4F28'], ['then', '#7B5CD6'], ['data', '#0FA38E'], ['fx', '#B45309'], ['start', '#2563EB']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  useServer();
  const mine = store.get('r27Own');
  const own = mine && mine.f ? s9Lines(mine.f) : null;
  const lines = own && isLive(projOf(filesOf(own))) ? own : s9Lines(S9_OK);
  const files = filesOf(lines);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const hl = [lnOf(lines, 'useState('), lnOf(lines, 'useEffect('), lnOf(lines, '.then(')];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r12-end r13-end">
          <R27Duo files={{ [AF]: files[AF] }} b={projOf(files)} bkey="e1" cls="r12-e1 r22-e1 r25-e1 r27-e1" speed={0.5} ed={{ hl }} />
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
  { id: 's3', code: 'SHOW', Comp: S3 },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: S5 },
  { id: 's6', code: 'PREDICT', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-3', Comp: S8 },
  { id: 's9', code: 'LEVEL-4', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
