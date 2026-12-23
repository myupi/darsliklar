// =============================================================================
// ЭКРАНЫ УРОКА 4 КУРСА REACT «Данные в JSX» (15.12.2026). Решение — docs/resheniya-react/urok-04.md.
// Сцена — как в Уроке 3: VS Code с App.jsx слева, Chrome localhost:5173 со страницей и DevTools справа. Значения в { }
// считает ядро движка JS курса (tools/jsengine), всё остальное — tools/rxengine (rxBuild, RxEditor, RxChrome).
// =============================================================================
const R4_CARD = ".card { display: inline-block; padding: 10px 18px; border: 2px solid #FA4F28; border-radius: 14px; background: #FFF4EF; font-family: Arial, sans-serif; }";
const R4_HERO = ['const hero = {', '  name: "Robo",', '  power: 75,', '  coins: 30,', '  photo: "/robo.png"', '};'];
const r4Code = (decl, body) => rxAppD(decl, body).join('\n');
const r4Hero = (h) => ['const hero = {', '  name: "' + h.name + '",', '  power: ' + h.power + ',', '  coins: ' + h.coins + ',', '  photo: "' + h.photo + '"', '};'];
const r4Text = (b, tag, i) => (b && b.ok && !b.rt ? rxTextOf(rxFind(b.tree, tag, i)) : null);
const hasCyr = (t) => rxCyr(t);

// Мини-страница варианта (текст абзаца, как его нарисует браузер).
const R4Mini = ({ t }) => <div className="rx-pg"><p>{t}</p></div>;

// =============================================================================
// S1. КРЮЧОК — Коди кладёт имя в коробку name и пишет в заголовок name; «Сохранить» — на странице слово «name». Загадка.
// =============================================================================
const S1_DECL = ['const name = "Kodi";'];
const s1Body = (h) => ['<div className="card">', '  <img src="/kodi.png" alt="Kodi" />', '  <h2>' + h + '</h2>', '  <p>Kuch: 90</p>', '</div>'];
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const code0 = useMemo(() => r4Code([], s1Body('Kodi')), []);
  const codeP = useMemo(() => r4Code(S1_DECL, s1Body('name')), []);
  const [moved, setMoved] = useState(solved);
  const [saved, setSaved] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: solved ? c.say[2] : c.say[0], pose: solved ? 'think' : 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'smile' }] }
  ] });
  useAt(!solved, [[3800, () => { sfx('pop', true); setMoved(true); }]]);
  const canTap = !solved && !saved && moved && demo.done;
  const canGo = useAdvanceGate(solved || saved, spoken);
  const save = () => {
    if (!canTap) return;
    sfx('soft', true); setSaved(true); put({ done: true });
    log({ screenId: 's1', type: 'hook-name', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
    setTimeout(() => sayNow(c.say[2], 'wonder'), 700);
  };
  useCtrlS(canTap, save);
  const b = useMemo(() => rxBuild(saved ? codeP : code0), [saved, codeP, code0]);
  const code = (moved ? codeP : code0).split('\n');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={saved ? c.askDone : canTap ? c.ask : c.askWait} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={saved ? c.askDone : canTap ? c.ask : c.askWait} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={code} add={moved && !saved ? [4, 8] : []} dirty={moved && !saved} />
            <SaveBtn can={canTap} onSave={save} />
          </div>
          <RxChrome b={b} css={R4_CARD} dev devTab="elements" flash={saved} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ { } — name в фигурных скобках → «Kodi»; коробка = "Robo" → карточка меняется сама. Разгадка.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [br, setBr] = useState(solved);
  const [robo, setRobo] = useState(solved);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { say: [{ text: c.steps[1], pose: 'smile' }] },
    { act: () => put({ done: true }) }
  ] });
  useAt(!solved, [[2600, () => { sfx('pop', true); setBr(true); }]]);
  useAt(!solved && demo.idx === 0 && br, [[2000, () => { sfx('tap', true); setRobo(true); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const code = r4Code(['const name = "' + (robo ? 'Robo' : 'Kodi') + '";'], s1Body(br ? '{name}' : 'name'));
  const b = useMemo(() => rxBuild(code), [code]);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo">
          <RxEditor code={code.split('\n')} add={[].concat(br && !solved ? [8] : [], robo && !solved ? [4] : [])} />
          <RxChrome b={b} css={R4_CARD} dev devTab="elements" flash={(br ? 1 : 0) + (robo ? 1 : 0)} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПРЕДСКАЗАНИЕ — 3 раунда, после промаха близнец; верный текст считает движок, у близнеца он на другом месте.
// =============================================================================
const S3_R = [
  { a: [['const coins = 50;'], '{coins}', ['coins', '{coins}']], t: [['const lives = 3;'], '{lives}', ['lives', '{lives}']], right: 0 },
  { a: [['const coins = 50;'], 'coins', ['50', '{coins}']], t: [['const lives = 3;'], 'lives', ['3', '{lives}']], right: 1 },
  { a: [['const coins = 50;'], '{coins + 10}', ['50 + 10', 'coins + 10']], t: [['const lives = 3;'], '{lives * 2}', ['3 * 2', 'lives * 2']], right: 2 }
];
function S3({ p }) {
  const c = C.s3;
  const log = useLog();
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [twin, setTwin] = useState(false);
  const [ans, setAns] = useState(null);
  const [done, setDone] = useState(solved);
  const [msg, setMsg] = useState(null);
  const miss = useRef(0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.right : c.ask, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || done, spoken);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const R = S3_R[r];
  const [decl, expr, wrong] = twin ? R.t : R.a;
  const ri = twin ? (R.right + 2) % 3 : R.right;
  const code = r4Code(decl, ['<p>' + expr + '</p>']);
  const rightT = useMemo(() => r4Text(rxBuild(code), 'p'), [code]);
  const opts = useMemo(() => { const o = wrong.slice(); o.splice(ri, 0, rightT); return o; }, [code]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => {
    if (r + 1 >= S3_R.length) { setDone(true); put({ done: true }); return; }
    setR(r + 1); setTwin(false); setAns(null); setMsg(null);
  };
  const choose = (i) => {
    if (!canTap || ans !== null || done) return;
    const ok = i === ri;
    setAns(i);
    if (!twin) log({ screenId: 's3', type: 'predict-braces', correct: ok, firstTry: true, attempts: 1, hints: 0, depth: 0, answer: i, round: r + 1 });
    if (ok) {
      sfx('ok', true); sayNow(c.right, 'cheer');
      tm.current.push(setTimeout(next, reduceMotion() ? 300 : 2200));
    } else {
      miss.current += 1; const m = zwN(c.no, miss.current);
      sfx('soft', true); setMsg(m); sayNow(m, 'explain');
      tm.current.push(setTimeout(() => { if (twin) next(); else { setTwin(true); setAns(null); setMsg(null); } }, reduceMotion() ? 400 : 3600));
    }
  };
  const lines = code.split('\n');
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.no} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAskP tip={c.no} off={done} text={done ? c.askDone : twin ? c.askTwin : c.ask} hint={msg} err={!!msg} />
        <div className="kz-scene r3-pred">
          <RxEditor code={lines} hl={[4, 6]} cls="r3-pred-ed" />
          <div className="r3-opts">
            {opts.map((t, i) => (
              <div key={r + ':' + twin + ':' + i} role="button" data-v={i} tabIndex={!canTap || ans !== null || done ? -1 : 0} aria-disabled={!canTap || ans !== null || done}
                className={'r3-opt r4-opt' + (ans === i ? (i === ri ? ' is-ok' : ' is-bad') : '') + (ans !== null && ans !== ri && i === ri ? ' is-right' : '')}
                onClick={() => choose(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i); } }}>
                <span className="r3-opt-bar"><i /><i /><i /><b>localhost:5173</b></span>
                <R4Mini t={t} />
              </div>
            ))}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. ПОЛЕ — R1 {name} в h2, R2 {power} в абзаце. Проверка — прогоном (видимым и скрытым: name = "Robo", power = 75).
// =============================================================================
const S4_DECL = ['const name = "Kodi";', 'const power = 90;'];
const S4_HID = ['const name = "Robo";', 'const power = 75;'];
const s4Body = (r, v, prev) => ['<div className="card">', '  <h2>' + (r === 0 ? v : prev) + '</h2>', '  <p>Kuch: ' + (r === 1 ? v : '90') + '</p>', '</div>'];
const S4_R = [
  { tag: 'h2', tpl: '      <h2>¤</h2>', k: 1, want: 'Kodi', hid: 'Robo' },
  { tag: 'p', tpl: '      <p>Kuch: ¤</p>', k: 2, want: 'Kuch: 90', hid: 'Kuch: 75' }
];
function s4Check(v, r, prev) {
  const t = v.trim();
  const R = S4_R[r];
  if (!t) return { why: 'empty' };
  if (hasCyr(t)) return { why: 'cyr' };
  const b = rxBuild(r4Code(S4_DECL, s4Body(r, t, prev)));
  const bh = rxBuild(r4Code(S4_HID, s4Body(r, t, '{name}')));
  const vis = r4Text(b, R.tag), hid = r4Text(bh, R.tag);
  if (vis === R.want && hid === R.hid && t.indexOf('{') >= 0) return { why: 'ok', b };
  if (/\$/.test(t)) return { why: 'dollar', b };
  if (/["'`]/.test(t) && vis !== R.want) return { why: 'quotes', b };
  if (t.indexOf('{') < 0 && vis !== R.want) return { why: 'noBraces', b };
  if (b.rt && /ReferenceError: (\w+) is not defined/.test(b.rt.text)) {
    const id = b.rt.text.match(/ReferenceError: (\w+) is not defined/)[1].toLowerCase();
    if (id === 'name' || id === 'power') return { why: 'caseName', b };
  }
  if (vis === R.want && hid !== R.hid) return { why: 'byHand', b };
  return { why: 'other', b };
}
function S4({ p }) {
  const c = C.s4;
  const log = useLog();
  const pick = usePick();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 1 : 0);
  const [val, setVal] = useState(solved ? '{power}' : '');
  const [prev, setPrev] = useState('{name}');
  const [shown, setShown] = useState(solved ? '{power}' : null);
  const [ok, setOk] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || (ok && r === 1), spoken);
  const inRef = useRef(null);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  useEffect(() => { if (canTap && inRef.current && window.matchMedia && window.matchMedia('(min-width: 760px)').matches) inRef.current.focus({ preventScroll: true }); }, [canTap, r]);
  const R = S4_R[r];
  const check = () => {
    if (!canTap) return;
    const res = s4Check(val, r, prev);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) setShown(val.trim());
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true); sayNow(c.ok, 'cheer');
    if (r === 0) {
      tm.current = setTimeout(() => { setPrev(val.trim()); setR(1); setVal(''); setShown(null); setOk(false); if (T.lad.clear) T.lad.clear(); sayNow(c.ask[1], 'explain'); }, reduceMotion() ? 300 : 2400);
    } else {
      put({ done: true });
      log(logOf(T, 's4', 'gap-braces', { answer: val.trim() }));
    }
  };
  const showCode = r4Code(S4_DECL, s4Body(r, shown == null ? (r === 0 ? 'Kodi' : '90') : shown, prev));
  // До первой проверки страница — как было (имя и сила руками); после — то, что написал ученик.
  const b = useMemo(() => rxBuild(shown == null ? r4Code(S4_DECL, s4Body(r, r === 0 ? 'Kodi' : '90', prev).map((x) => x.replace('Kuch: 90</p>', 'Kuch: 90</p>'))) : showCode), [showCode, shown, r, prev]);
  const line = rxBodyLine(S4_DECL, R.k);
  const edit = (n) => (n !== line ? null : slotLine(R.tpl, (
    <input ref={inRef} className={'rx-in' + (T.msg ? ' is-bad' : '')} value={val} disabled={!canTap} size={Math.max(8, val.length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label="jsx" data-v="in"
      onChange={(e) => { setVal(e.target.value.slice(0, 30)); if (T.msg) T.setMsg(null); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
  )));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask[r]} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok && r === 1 ? c.askDone : c.ask[r]} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={showCode.split('\n')} edit={ok ? null : edit} add={ok ? [line] : []} hl={[4, 5]} />
            <div className="r3-save"><button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!canTap} onClick={check}>{pick(UI.check)}</button><span className="r3-kbd"><kbd>Enter</kbd></span><RxSample T={T} off={ok} lines={[R.tpl.replace('¤', r === 0 ? '{name}' : '{power}').trim()]} /></div>
          </div>
          <RxChrome b={b} css={R4_CARD} dev devTab="console" flash={shown} key={'r' + r} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «ОБЪЕКТ И ВЫРАЖЕНИЯ» — hero.name, hero.power * 2, hero.coins + 20; {hero} целиком — белая страница и ошибка React.
// =============================================================================
const S5_A = ['<div className="card">', '  <h2>{hero.name}</h2>', '</div>'];
const S5_B = ['<div className="card">', '  <h2>{hero.name}</h2>', '  <p>Kuch: {hero.power * 2}</p>', '  <p>Tanga: {hero.coins + 20}</p>', '</div>'];
const S5_C = ['<div className="card">', '  <h2>{hero.name}</h2>', '  <p>Kuch: {hero.power * 2}</p>', '  <p>Tanga: {hero.coins + 20}</p>', '  <p>{hero}</p>', '</div>'];
function S5({ p }) {
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(1); } },
    { say: [{ text: c.steps[1], pose: 'point' }] },
    { act: () => { sfx('pop', true); setSt(2); } },
    { say: [{ text: c.steps[2], pose: 'think' }] },
    { act: () => put({ done: true }) }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const body = st === 0 ? S5_A : st === 1 ? S5_B : S5_C;
  const code = r4Code(R4_HERO, body);
  const b = useMemo(() => rxBuild(code), [code]);
  const k0 = rxBodyLine(R4_HERO, 0);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo">
          <RxEditor code={code.split('\n')} hl={st === 0 ? [k0 + 1] : []} add={solved ? [] : st === 1 ? [k0 + 2, k0 + 3] : st === 2 ? [k0 + 4] : []} bad={st === 2 ? k0 + 4 : null} cls="r4-tight" />
          <RxChrome b={b} css={R4_CARD} dev devTab="console" flash={st} cls="r3-tall" />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «АТРИБУТЫ» — src={hero.photo} → картинка; src="hero.photo" и src="{hero.photo}" — сломанная картинка (Elements).
// =============================================================================
const s6Body = (src) => ['<div className="card">', '  <img src=' + src + ' alt={hero.name} />', '  <h2>{hero.name}</h2>', '</div>'];
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 0 : 0);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.steps[0], pose: 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { sfx('pop', true); setSt(1); } },
    { say: [{ text: c.steps[1], pose: 'think' }] },
    { act: () => { setSt(0); put({ done: true }); } }
  ] });
  useAt(!solved && demo.idx === 1, [[3600, () => { sfx('pop', true); setSt(2); }]]);
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const src = st === 0 ? '{hero.photo}' : st === 1 ? '"hero.photo"' : '"{hero.photo}"';
  const code = r4Code(R4_HERO, s6Body(src));
  const b = useMemo(() => rxBuild(code), [code]);
  const ln = rxBodyLine(R4_HERO, 1);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r3-duo">
          <RxEditor code={code.split('\n')} hl={st === 0 ? [ln] : []} add={st > 0 ? [ln] : []} bad={st > 0 ? ln : null} cls="r4-tight" />
          <RxChrome b={b} css={R4_CARD} dev devTab="elements" flash={st} cls="r3-tall" />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. СБОРКА — тег img из кусочков: место src, место alt; причина — по месту. После — тот же код на другом герое (Zap).
// =============================================================================
const S7_PIECES = ['{hero.photo}', '"hero.photo"', '{hero.name}', '${hero.name}', '"{hero.name}"', '{hero.Photo}'];
const S7_RIGHT = { src: '{hero.photo}', alt: '{hero.name}' };
const S7_ZAP = { name: 'Zap', power: 60, coins: 15, photo: '/zap.png' };
function s7Why(piece, slot) {
  if (piece === S7_RIGHT[slot]) return 'ok';
  if (piece === S7_RIGHT[slot === 'src' ? 'alt' : 'src']) return 'place';
  if (/^\$/.test(piece)) return 'dollar';
  if (/^"/.test(piece)) return 'quoted';
  if (/[A-Z]/.test(piece.replace('hero', ''))) return 'caseKey';
  return 'quoted';
}
const s7Body = (src, alt) => ['<div className="card">', '  <img src=' + (src || '""') + ' alt=' + (alt || '""') + ' />', '  <h2>{hero.name}</h2>', '</div>'];
function S7({ p }) {
  const c = C.s7;
  const log = useLog();
  const pick = usePick();
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [got, setGot] = useState(solved ? S7_RIGHT : { src: null, alt: null });
  const [tryP, setTryP] = useState(null);
  const [zap, setZap] = useState(solved);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !(got.src && got.alt);
  const done = !!(got.src && got.alt);
  const canGo = useAdvanceGate(solved || done, spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const slot = !got.src ? 'src' : 'alt';
  const choose = (pc) => {
    if (!canTap) return;
    sfx('tap', true);
    const why = s7Why(pc, slot);
    if (why !== 'ok') { setTryP({ slot, pc }); T.miss(c.no[why], sayNow); return; }
    T.hit(); setTryP(null);
    const g = Object.assign({}, got, { [slot]: pc });
    setGot(g);
    if (g.src && g.alt) {
      sfx('ok', true); sayNow(c.ok, 'cheer'); put({ done: true });
      log(logOf(T, 's7', 'build-img'));
      tm.current = setTimeout(() => { sfx('pop', true); setZap(true); }, reduceMotion() ? 200 : 2600);
    }
  };
  const src = tryP && tryP.slot === 'src' ? tryP.pc : got.src;
  const alt = tryP && tryP.slot === 'alt' ? tryP.pc : got.alt;
  const decl = zap ? r4Hero(S7_ZAP) : R4_HERO;
  const code = r4Code(decl, s7Body(src, alt));
  const b = useMemo(() => rxBuild(code), [code]);
  const ln = rxBodyLine(decl, 1);
  const slotBox = (s, v) => (
    <span className={'r4-slot' + (v ? ' is-full' : '') + (tryP && tryP.slot === s ? ' is-bad' : '') + (!v && slot === s && !done ? ' is-now' : '')}>{v ? <RxLine t={v} /> : pick(s === 'src' ? c.srcSlot : c.altSlot)}</span>
  );
  const edit = (n) => (n !== ln ? null : <><RxLine t="      <img src=" />{slotBox('src', src)}<RxLine t=" alt=" />{slotBox('alt', alt)}<RxLine t=" />" /></>);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={done ? c.askDone : c.ask} hint={done ? null : T.now()} err={!done && !!T.msg} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={code.split('\n')} edit={edit} add={zap && !solved ? [5, 8] : []} cls="r4-tight" />
            <div className="r4-pieces" translate="no">
              {S7_PIECES.map((pc) => {
                const used = got.src === pc || got.alt === pc;
                return <button key={pc} type="button" data-v={'p' + S7_PIECES.indexOf(pc)} className={'r4-piece' + (used ? ' is-used' : '') + (tryP && tryP.pc === pc ? ' is-bad' : '')} disabled={!canTap || used} onClick={() => choose(pc)}><RxLine t={pc} /></button>;
              })}
            </div>
          </div>
          <RxChrome b={b} css={R4_CARD} dev devTab="elements" flash={zap ? 2 : done ? 1 : 0} cls="r3-tall" />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. НАЙДИ И ПОЧИНИ — 3 раунда: hero.name без скобок, src="{hero.photo}", hero.coin (пусто, без ошибки — Коди говорит о тишине).
// =============================================================================
const S8_OK = ['  <h2>{hero.name}</h2>', '  <img src={hero.photo} alt={hero.name} />', '  <p>Tanga: {hero.coins}</p>'];
const S8_R = [
  { k: 0, bad: '  <h2>hero.name</h2>', fixes: ['  <h2>"hero.name"</h2>', '  <h2>{hero.name}</h2>', '  <h2>${hero.name}</h2>'], right: 1 },
  { k: 1, bad: '  <img src="{hero.photo}" alt={hero.name} />', fixes: ['  <img src={hero.photo} alt={hero.name} />', '  <img src="hero.photo" alt={hero.name} />', '  <img src={"hero.photo"} alt={hero.name} />'], right: 0 },
  { k: 2, bad: '  <p>Tanga: {hero.coin}</p>', fixes: ['  <p>Tanga: {hero.Coins}</p>', '  <p>Tanga: {coins}</p>', '  <p>Tanga: {hero.coins}</p>'], right: 2 }
];
function s8Body(r, fixed, tryFix) {
  const rows = S8_OK.slice();
  const R = S8_R[r];
  rows[R.k] = tryFix != null ? R.fixes[tryFix] : fixed ? S8_OK[R.k] : R.bad;
  return ['<div className="card">'].concat(rows, ['</div>']);
}
function S8({ p }) {
  const c = C.s8;
  const log = useLog();
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [pickL, setPickL] = useState(null);
  const [badFix, setBadFix] = useState(null);
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const R = S8_R[r];
  const isFixed = phase === 'ok' || phase === 'done';
  const code = r4Code(R4_HERO, s8Body(r, isFixed, badFix));
  const b = useMemo(() => rxBuild(code), [code]);
  const line = rxBodyLine(R4_HERO, R.k + 1);
  const onLine = (n) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (n === line) { T.hit(); setPickL(n); setPhase('fix'); return; }
    T.miss(c.no.below, sayNow);
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    if (i !== R.right) { setBadFix(i); T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); setBadFix(null); setPhase('ok');
    sayNow(c.ok, 'cheer');
    tm.current = setTimeout(() => {
      if (r + 1 >= S8_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's8', 'fix-data')); return; }
      setR(r + 1); setPhase('line'); setPickL(null); T.setMsg(null); T.lad.clear();
      if (r + 1 === 2) sayNow(c.r[2].say, 'think'); else sayNow(c.ask, 'explain');
    }, reduceMotion() ? 300 : 2400);
  };
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={phase === 'ok' || phase === 'done' ? null : T.now()} err={phase !== 'ok' && phase !== 'done' && !!T.msg} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={code.split('\n')} add={phase === 'ok' ? [line] : []} tap={{ on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: pickL, onLine }} cls="r4-tight" />
            {phase === 'fix' ? (
              <div className="r3-fixes" translate="no">
                {R.fixes.map((f, i) => (
                  <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (badFix === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}><RxLine t={f.trim()} /></button>
                ))}
              </div>
            ) : null}
          </div>
          <RxChrome b={b} css={R4_CARD} dev devTab={R.k === 1 ? 'elements' : 'console'} flash={isFixed} key={'r' + r} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. СВОЙ ГЕРОЙ — объект (имя, сила, монеты) и две строки JSX. Проверка — прогоном (скрытый герой: Uchqun, 64, 12).
// =============================================================================
const S9_HID = { name: 'Uchqun', power: 64, coins: 12, photo: '/kodi.png' };
const s9Hero = (f) => ({ name: f.name, power: f.power || 0, coins: f.coins || 0, photo: '/kodi.png' });
const s9Body = (h, cn) => ['<div className="card">', '  <img src={hero.photo} alt={hero.name} />', '  <h2>' + h + '</h2>', '  <p>Kuch: {hero.power}</p>', '  <p>Tanga: ' + cn + '</p>', '</div>'];
function s9Check(f) {
  const h = f.h.trim(), cn = f.c.trim();
  if (!f.name.trim() || !f.power || !f.coins || !h || !cn) return { why: 'empty' };
  if (/["'`]/.test(f.name)) return { why: 'quote' };
  const hero = s9Hero(f);
  const b = rxBuild(r4Code(r4Hero(hero), s9Body(h, cn)));
  const bh = rxBuild(r4Code(r4Hero(S9_HID), s9Body(h, cn)));
  const vh = r4Text(b, 'h2'), vc = r4Text(b, 'p', 1);
  const hh = r4Text(bh, 'h2'), hc = r4Text(bh, 'p', 1);
  const okVis = vh === hero.name && vc === 'Tanga: ' + hero.coins;
  if (okVis && hh === S9_HID.name && hc === 'Tanga: ' + S9_HID.coins && h.indexOf('{') >= 0 && cn.indexOf('{') >= 0) return { why: 'ok', b };
  if (/\$/.test(h + cn)) return { why: 'dollar', b };
  if ((h.indexOf('{') < 0 && vh !== hero.name) || (cn.indexOf('{') < 0 && vc !== 'Tanga: ' + hero.coins)) return { why: 'noBraces', b };
  if (!b.ok) return { why: 'noBraces', b };
  if (b.rt) return { why: 'broke', b };
  if (vh === '' || vc === 'Tanga: ') return { why: 'empty2', b };
  if (okVis) return { why: 'byHand', b };
  return { why: 'wrongKey', b };
}
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const store = useStore();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const empty = { name: '', power: '', coins: '', h: '', c: '' };
  const [f, setF] = useState(solved ? rec.f : empty);
  const [shownF, setShownF] = useState(solved ? rec.f : null);
  const [ok, setOk] = useState(solved);
  const [stamp, setStamp] = useState(0);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say[0], pose: solved ? 'cheer' : 'explain' }]);
  const canTap = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(solved || ok, spoken);
  const save = () => {
    if (!canTap) return;
    const res = s9Check(f);
    if (res.why === 'empty') { T.note(c.no.empty, sayNow); return; }
    if (res.b) { setShownF(f); setStamp((n) => n + 1); }
    if (res.why !== 'ok') { T.miss(c.no[res.why], sayNow); return; }
    T.hit(); sfx('ok', true); setOk(true);
    put({ done: true, f: f }); store.set('r4Hero', s9Hero(f));
    log(logOf(T, 's9', 'own-hero', { answer: { h: f.h.trim(), c: f.c.trim() }, artifact: { type: 'react-jsx-data' } }));
    sayNow(c.ok, 'cheer');
    setTimeout(() => celebrate(), 500);
  };
  useCtrlS(canTap, save);
  const cur = ok ? f : f;
  const heroNow = s9Hero(cur);
  const fillTxt = (x) => (x === '' ? ' ' : x);
  const code = r4Code(['const hero = {', '  name: "' + fillTxt(cur.name) + '",', '  power: ' + fillTxt(cur.power) + ',', '  coins: ' + fillTxt(cur.coins) + ',', '  photo: "/kodi.png"', '};'], s9Body(fillTxt(cur.h), fillTxt(cur.c)));
  const b = useMemo(() => (shownF ? rxBuild(r4Code(r4Hero(s9Hero(shownF)), s9Body(shownF.h.trim(), shownF.c.trim()))) : rxBuild(r4Code([], ['<div className="card">', '  <img src="/kodi.png" alt="" />', '</div>']))), [shownF]);
  void heroNow;
  const field = (k, ph, n, digits) => (
    <input className={'rx-in' + (T.msg ? ' is-bad' : '')} value={f[k]} disabled={!canTap} placeholder={pick(ph)} size={Math.max(pick(ph).length + 1, f[k].length + 1)} spellCheck={false} autoComplete="off" autoCapitalize="off" aria-label={k} data-v={'in-' + k} inputMode={digits ? 'numeric' : undefined}
      onChange={(e) => { let v = e.target.value.slice(0, n); if (digits) v = v.replace(/\D/g, ''); setF((o) => Object.assign({}, o, { [k]: v })); if (T.msg) T.setMsg(null); }}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }} />
  );
  const tpl = { 5: ['    name: "¤",', 'name', c.phName, 14], 6: ['    power: ¤,', 'power', c.phNum, 4, 1], 7: ['    coins: ¤,', 'coins', c.phNum, 4, 1], 13: ['      <h2>¤</h2>', 'h', c.phJsx, 24], 15: ['      <p>Tanga: ¤</p>', 'c', c.phJsx, 24] };
  const edit = (n) => (tpl[n] ? slotLine(tpl[n][0], field(tpl[n][1], tpl[n][2], tpl[n][3], tpl[n][4])) : null);
  const chk = [/^\{\s*hero\.name\s*\}$/.test(f.h.trim()), /^\{\s*hero\.coins\s*\}$/.test(f.c.trim()), !!(f.h.trim() && f.c.trim()) && !/\d/.test(f.h + f.c)];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="kz-scene r3-duo">
          <div className="r3-col">
            <RxEditor code={code.split('\n')} edit={ok ? null : edit} cls="r4-tight r4-own" dirty={!ok} />
            <div className="r3-row">
              <SaveBtn can={canTap} onSave={save} />
              <RxSample T={T} off={ok} lines={['<h2>{hero.name}</h2>', '<p>Tanga: {hero.coins}</p>']} />
            </div>
          </div>
          <div className="r3-col">
            <RxChrome b={b} css={R4_CARD} dev devTab="console" flash={stamp} />
            <ul className="r3-chk r4-chk">{c.checks.map((t, i) => <li key={i} className={chk[i] ? 'is-on' : ''}><i aria-hidden="true" />{pick(t)}</li>)}</ul>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ВЫВОД — разгадка, плашки jingalak qavs · ifoda · atribut · bo'sh joy, герой ученика, мост к «Компонентам».
// =============================================================================
const E1_ROLES = [['braces', '#FA4F28'], ['expr', '#7B5CD6'], ['attr', '#0FA38E'], ['empty', '#2563EB']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const store = useStore();
  const hero = store.get('r4Hero') || { name: 'Robo', power: 75, coins: 30, photo: '/robo.png' };
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x, pose: i === 0 ? 'sorry' : i === c.say.length - 1 ? 'celebrate' : 'explain' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const b = useMemo(() => rxBuild(r4Code(r4Hero(hero), s9Body('{hero.name}', '{hero.coins}'))), []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end">
          <RxChrome b={b} css={R4_CARD} cls="r3-end-br r4-end-br" />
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
  { id: 's3', code: 'PREDICT', Comp: S3 },
  { id: 's4', code: 'LEVEL-1', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: S5 },
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's8', code: 'LEVEL-2', Comp: S8 },
  { id: 's9', code: 'LEVEL-3', Comp: S9 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
