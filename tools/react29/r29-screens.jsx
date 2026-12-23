// =============================================================================
// ЭКРАНЫ УРОКА 29 «Сайт в интернете: GitHub и Vercel». Сайт «Kodi Run» с Router (движок курса); проект kodi-run в VS Code:
// проводник с корнем, редактор, терминал Git Bash; справа — окно github.com, vercel.com, Chrome по адресу kodi-run.vercel.app
// или телефон друга. Показы идут по фазам (монотонно: поздний таймер не откатывает показ), курсор (tools/mysh) нажимает
// вещи на сайтах; кнопки урока не нажимает. Логика — r29-logic.jsx, набор — r29-kit.jsx.
// =============================================================================
const HAS0 = ROOT_DIRS.filter((n) => n !== 'dist').concat(ROOT_FILES);
const HAS1 = ROOT_DIRS.concat(ROOT_FILES);
const HASV = HAS1.concat(['vercel.json']);
const GIT_U = ['public', 'src'].concat(ROOT_FILES);
const IGN = ['node_modules', 'dist'];
const T_PRE = [cmd('git init')].concat(INIT_OUT);

function usePh(init) {
  const [ph, setPh] = useState(init);
  return [ph, (n) => setPh((v) => Math.max(v, n))];
}
// Таймеры показа: [[мс, фаза или функция]].
function useTl(up) {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  return (list) => list.forEach(([ms, n]) => tm.current.push(setTimeout(() => (typeof n === 'function' ? n() : up(n)), ms * ms1())));
}
// VS Code: слева проводник (или Source Control), рядом редактор и терминал.
function R29Vs({ left, ed, term, under, cls }) {
  return (
    <div className={'r29-vs' + (cls ? ' ' + cls : '')}>
      <div className="r29-vs-l">{left}</div>
      <div className="r29-vs-c">
        {ed ? <RxEditor {...ed} cls={'r4-tight r29-ed' + (ed.cls ? ' ' + ed.cls : '')} /> : null}
        {under || null}
        {term ? <R29Term lines={term} cls={ed ? 'r9-term-sm' : 'r29-term-lg'} /> : null}
      </div>
    </div>
  );
}
const edOf = (name, code, o) => Object.assign({ code, tabs: [name], cur: name, path: 'kodi-run › ' + (name === 'App.jsx' ? 'src › ' : '') + name }, o || {});
const Cap = ({ t }) => { const pick = usePick(); return <span className="r29-cap">{pick(t)}</span>; };
const Laptop = ({ b, host, port, cls, empty }) => (
  <div className={'r29-lap' + (cls ? ' ' + cls : '')}>
    <Cap t={UI.pc} />
    <RxChrome b={b} css={R29_SITE_CSS} cls="r29-br" host={host} port={port} empty={empty} />
  </div>
);
const Phone = (pp) => <div className="r29-phw"><Cap t={UI.friendPh} /><R29Phone {...pp} /></div>;
function R29Server() {
  const pick = usePick();
  const X = <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>;
  return (
    <div className="r29-srv" translate="no">
      <b>{pick(UI.srvT)}</b>
      {['index.html', 'assets/', 'favicon.svg', 'icons.svg'].map((f) => <span key={f} className="r29-srv-f"><i className="rx-ext r29-ext is-txt" />{f}</span>)}
      <span className="r29-srv-f is-miss">{X}/shop · {pick(UI.noFile)}</span>
    </div>
  );
}

// =============================================================================
// S1. КРЮЧОК — сайт готов у Коди (localhost:5173). Ученик жмёт ссылку localhost на телефоне друга — «Bu saytga ulanib
// bo'lmadi», ERR_CONNECTION_REFUSED: localhost — это сам телефон.
// =============================================================================
function S1({ p }) {
  const c = C.s1;
  const log = useLog();
  const [rec, put] = useRec('s1');
  const solved = !!(rec && rec.done);
  const [st, setSt] = useState(solved ? 2 : 0);
  const [speaker, , spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'hello' }]);
  const can = useCanAnswer(spoken) && st === 0 && !solved;
  const tm = useRef(null);
  useEffect(() => () => clearTimeout(tm.current), []);
  const onLink = () => {
    if (!can) return;
    sfx('tap', true); setSt(1);
    tm.current = setTimeout(() => {
      setSt(2); put({ done: true }); sfx('soft', true);
      log({ screenId: 's1', type: 'hook-localhost', correct: true, firstTry: true, attempts: 1, hints: 0, depth: 0 });
      sayNow(c.say[1], 'think');
    }, 1300 * ms1());
  };
  const done = solved || st === 2;
  const canGo = useAdvanceGate(done, spoken);
  const ask = done ? c.askDone : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} />
        <div className="kz-scene r29-scene r29-duo r29-s1">
          <Laptop b={siteB('/')} />
          <Phone msgs={[{ t: c.chat }, { me: true, link: 'http://localhost:5173' }]} web={st >= 1} url="localhost:5173" onLink={onLink} can={can} hot={can ? 1 : null}>
            {st >= 2 ? <ChromeErr /> : <div className="r29-load" />}
          </Phone>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S2. ПОКАЗ «Сборка» — npm run build: вывод Vite 8.4.3, в проводнике появляется dist (index.html, assets), в редакторе —
// dist/index.html со ссылкой на собранный JavaScript; npm run preview — тот же сайт на localhost:4173. Помощь 1-2-3.
// =============================================================================
function S2({ p }) {
  const c = C.s2;
  const [rec, put] = useRec('s2');
  const solved = !!(rec && rec.done);
  const [ph, up] = usePh(solved ? 4 : 0);
  const tl = useTl(up);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useEffect(() => { if (!solved) tl([[1200, 1], [2900, 2], [4600, 3]]); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { up(3); tl([[1500, 4]]); }, wait: 300 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => { up(4); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const term = termAt(ph, [[1, 'npm run build', BUILD_OUT], [4, 'npm run preview', PREVIEW_OUT]]);
  const ed = ph >= 3
    ? { code: DIST_INDEX, tabs: ['App.jsx', 'index.html'], cur: 'index.html', path: 'kodi-run › dist › index.html', hl: [8, 9] }
    : edOf('App.jsx', APP);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r29-scene r29-tri r29-s2">
          <R29Vs left={<R29Files o={{ has: ph >= 2 ? HAS1 : HAS0, open: ph >= 2 ? ['dist', 'dist/assets'] : [], add: ph === 2 ? ['dist'] : [], hl: ph >= 2 && ph < 4 ? ['dist'] : [] }} />} ed={ed} term={term} />
          <Laptop key={ph >= 4 ? 'p' : 'd'} b={siteB('/')} port={ph >= 4 ? 4173 : 5173} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S3. ПОКАЗ «.gitignore» — node_modules: 150 МБ, около 1 800 файлов; package.json — список покупок. .gitignore шаблона
// Vite (node_modules, dist); git init и git status: в списке нет node_modules и dist. Помощь 1-2-3.
// =============================================================================
function S3({ p }) {
  const c = C.s3;
  const [rec, put] = useRec('s3');
  const solved = !!(rec && rec.done);
  const [ph, up] = usePh(solved ? 5 : 0);
  const tl = useTl(up);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useEffect(() => { if (!solved) tl([[900, 1], [6200, 2]]); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { up(2); tl([[400, 3], [3200, 4], [4600, 5]]); }, wait: 300 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => { up(5); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const ed = ph >= 3 ? edOf('.gitignore', GITIGNORE, { tabs: ['package.json', '.gitignore'], hl: [GI_NM, GI_NM + 1] }) : edOf('package.json', PKG_JSON, { hl: ph >= 2 ? [12, 13, 14, 15, 16, 17, 18, 19, 20, 21] : [] });
  const term = termAt(ph, [[4, 'git init', INIT_OUT], [5, 'git status', STATUS_OUT]]);
  const fo = { has: HAS1, sizes: ph >= 1 ? { node_modules: NM_MB } : null, hl: ph >= 1 && ph < 3 ? ['node_modules'] : [], ign: ph >= 5 ? IGN : [], u: ph >= 5 ? GIT_U : [] };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r29-scene r29-s3">
          <R29Vs cls="is-wide" left={<R29Files o={fo} />} ed={ed} term={term} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S4. НАЖАТИЯ «Что уйдёт на GitHub» — ученик отмечает в проводнике всё, что уйдёт; справа — что получит GitHub.
// Верно: всё, кроме node_modules и dist. Причины: modules, dist, missed (src, index.html, package.json), missed2.
// =============================================================================
function S4({ p }) {
  const pick = usePick();
  const c = C.s4;
  const log = useLog();
  const [rec, put] = useRec('s4');
  const solved = !!(rec && rec.done);
  const [on, setOn] = useState(solved ? S4_ITEMS.filter((x) => S4_SKIP.indexOf(x) < 0) : []);
  const [bad, setBad] = useState(null);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const [ok, setOk] = useState(solved);
  const can = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(ok, spoken);
  const flip = (n) => { if (!can) return; sfx('tap', true); setBad(null); T.setMsg(null); setOn((a) => (a.indexOf(n) >= 0 ? a.filter((x) => x !== n) : a.concat([n]))); };
  const check = () => {
    if (!can) return;
    if (!on.length) { T.note(c.no.empty, sayNow); return; }
    const r = s4Check(on);
    if (r.why !== 'ok') { setBad(r.item); T.miss(c.no[r.why], sayNow); return; }
    T.hit(); setOk(true); put({ done: true }); sfx('ok', true); sayNow(c.ok, 'cheer');
    log(logOf(T, 's4', 'pick-github'));
  };
  const list = S4_ITEMS.filter((x) => on.indexOf(x) >= 0);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="kz-scene r29-scene r29-duo r29-s4">
          <div className="r29-pickc">
            <R29Files o={{ has: HAS1, sizes: { node_modules: NM_MB }, ign: ok ? IGN : [], pick: { on, bad, can, onPick: flip } }} />
            <div className="r3-save"><button type="button" data-v="check" className="kz-btn r3-savebtn" disabled={!can} onClick={check}>{pick(UI.check)}</button></div>
          </div>
          <div className="gh-frame r29-win r29-will" translate="no">
            <div className="gh-chrome"><span className="gh-tabn"><R29Gi k="cat" />GitHub</span><span className="gh-addr">github.com/kodi/kodi-run</span></div>
            <div className="gh-body"><div className="gh-pad">
              <b className="gh-h3">{pick(UI.ghWill)}</b>
              <div className="gh-files">
                <div className="gh-fhead"><span className="gh-av sm">K</span><b>kodi / kodi-run</b></div>
                {list.length ? list.map((f) => <div key={f} className={'gh-frow r29-gfr' + (f === bad ? ' is-bad' : '')}><R29Gi k={ROOT_DIRS.indexOf(f) >= 0 ? 'dir' : 'file'} /><span>{f}</span></div>) : <div className="gh-frow gh-muted">{pick(UI.ghEmpty)}</div>}
              </div>
            </div></div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S5. ПОКАЗ «GitHub» — git add, commit; на github.com — New repository «kodi-run», Create; git remote add, git push:
// на GitHub файлы проекта, node_modules нет. Помощь 1-2-3.
// =============================================================================
function S5({ p }) {
  const pick = usePick();
  const c = C.s5;
  const [rec, put] = useRec('s5');
  const solved = !!(rec && rec.done);
  const [ph, up] = usePh(solved ? 7 : 0);
  const tl = useTl(up);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useEffect(() => {
    if (solved) return;
    tl([[700, 1], [1700, 2], [3300, 3], [3800, 4], [4900, () => A.run([{ a: 'S:[data-v="gh-create"]', f: () => up(5) }], null, true)]]);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { up(5); M.hide(); tl([[400, 6], [1400, 7]]); }, wait: 300 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => { up(7); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const term = termAt(ph, [[1, 'git add .'], [2, 'git commit -m "Kodi Run sayti"', COMMIT_OUT], [6, 'git remote add origin ' + GH_GIT], [7, 'git push -u origin main', PUSH_OUT]], T_PRE);
  const pg = ph >= 7 ? 'repo' : ph >= 5 ? 'empty' : 'new';
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r29-scene r29-duo r29-s5 ms-root" ref={root}>
          <R29Vs cls="is-noex" term={term} />
          <div className="r29-side">
            <R29Hub pg={pg} nm={ph >= 4} fit />
            {ph >= 7 ? <span className="r29-note" translate="no">{pick(UI.noNm)}</span> : null}
            {ph >= 7 ? <span className="r29-note is-priv">{pick(UI.privNote)}</span> : null}
          </div>
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S6. ПОКАЗ «Vercel» — New Project → Import kodi-run → Framework Preset: Vite, Build and Output Settings (npm run build,
// dist) → Deploy: лог сборки → Congratulations → сайт по адресу kodi-run.vercel.app, курсор жмёт «Do'kon». Помощь 1-2-3.
// =============================================================================
function S6({ p }) {
  const c = C.s6;
  const [rec, put] = useRec('s6');
  const solved = !!(rec && rec.done);
  const [ph, up] = usePh(solved ? 6 : 0);
  const tl = useTl(up);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useEffect(() => {
    if (solved) return;
    tl([[900, () => A.run([{ a: 'S:[data-v="vc-imp-kodi-run"]', f: () => up(1) }, { w: 1300 }, { d: () => up(2) }, { w: 1500 }, { a: 'S:[data-v="vc-fold"]', f: () => up(3) }])]]);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { up(3); A.run([{ a: 'S:[data-v="vc-deploy"]', f: () => up(4) }], null, true); }, wait: 300 },
    { say: [{ text: c.say[1], pose: 'think' }] },
    { act: () => { if (!builtR.current) built(); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  // Сборка кончилась — поздравление, сайт по адресу и курсор жмёт «Do'kon» (если речь короче сборки — сразу после неё).
  const builtR = useRef(false);
  const built = () => { if (builtR.current) return; builtR.current = true; up(5); tl([[900, 6], [2300, () => A.run(["B:Do'kon"], null, true)]]); };
  const vc = ph >= 5 ? <R29Vc o={{ pg: 'done', fit: ph < 6 }} /> : ph >= 4 ? <R29Build anim fit onEnd={built} /> : <R29Vc o={{ pg: ph >= 1 ? 'config' : 'new', open: ph >= 3, pre: ph === 2, fit: true }} />;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className={'kz-scene r29-scene r29-s6 ms-root' + (ph >= 6 ? ' r29-duo' : ' r29-one')} ref={root}>
          {vc}
          {ph >= 6 ? <Laptop b={siteB('/')} host={VC_DOM} cls="r29-in" /> : null}
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S7. ПОКАЗ «404» (загадка) — друг открывает kodi-run.vercel.app/shop прямо: 404: NOT_FOUND (на сервере только dist:
// index.html, assets…). На ноутбуке Коди «Do'kon» через меню работает: там Router. Помощь 1-2-3.
// =============================================================================
function S7({ p }) {
  const c = C.s7;
  const [rec, put] = useRec('s7');
  const solved = !!(rec && rec.done);
  const [ph, up] = usePh(solved ? 5 : 0);
  const tl = useTl(up);
  const root = useRef(null);
  const M = useMysh(root);
  const A = useActor(root, M);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'think' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => A.run([{ a: 'S:[data-v="link-1"]', f: () => { up(1); tl([[900, 2]]); } }], null, true), wait: 2300 },
    { act: () => { up(2); tl([[1600, 3]]); }, wait: 200 },
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { act: () => { up(3); A.run(["B:Do'kon"], () => up(4), true); }, wait: 1900 },
    { say: [{ text: c.say[2], pose: 'rule' }] },
    { act: () => { up(5); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r29-scene r29-duo r29-s7 ms-root" ref={root}>
          <div className="r29-side">
            <Laptop b={siteB('/')} host={VC_DOM} />
            {ph >= 3 ? <R29Server /> : null}
          </div>
          <Phone msgs={[{ t: c.chat }, { me: true, link: 'https://' + VC_DOM + '/shop' }]} web={ph >= 1} url={VC_DOM + '/shop'} can={false}>
            {ph >= 2 ? <V404 /> : <div className="r29-load" />}
          </Phone>
          {M.el}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S8. ПОКАЗ «vercel.json» — готовый файл с rewrites; git add, commit, push; на Vercel новая версия Building → Ready;
// у друга /shop открылся напрямую, /abc — своя страница «Sahifa topilmadi». Помощь 1-2-3.
// =============================================================================
const DEP0 = { id: '9xA4bR2Nc', msg: 'Kodi Run sayti', s: 'r' };
function S8({ p }) {
  const c = C.s8;
  const [rec, put] = useRec('s8');
  const solved = !!(rec && rec.done);
  const [ph, up] = usePh(solved ? 9 : 0);
  const tl = useTl(up);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'explain' }]);
  useEffect(() => { if (!solved) tl([[900, 1], [3600, 2]]); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [
    { act: () => { up(2); tl([[300, 3], [1100, 4], [2000, 5], [2900, 6], [5600, 7], [6500, 8], [10200, 9]]); }, wait: 300 },
    { say: [{ text: c.say[1], pose: 'smile' }] },
    { act: () => { up(9); put({ done: true }); } }
  ] });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const help = useShowHelp(c.help);
  const term = termAt(ph, [[3, 'git add .'], [4, 'git commit -m "vercel.json"', COMMIT2_OUT('vercel.json')], [5, 'git push', PUSH2_OUT()]]);
  const ed = ph >= 1 ? edOf('vercel.json', VERCEL_JSON(), { tabs: ['App.jsx', 'vercel.json'], hl: ph >= 2 ? [VJ_DST - 1, VJ_DST] : [], add: ph === 1 ? [1, 2, 3, 4, 5, 6, 7, 8] : [] }) : edOf('App.jsx', APP);
  const fo = { has: ph >= 1 ? HASV : HAS1, ign: IGN, u: ph >= 1 && ph < 4 ? ['vercel.json'] : [], add: ph === 1 ? ['vercel.json'] : [] };
  const deps = (ph >= 6 ? [{ id: '5gT2kq7Lm', msg: 'vercel.json', s: ph >= 7 ? 'r' : 'b' }] : []).concat([DEP0]);
  const loc = ph >= 9 ? '/abc' : '/shop';
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={solved || demo.done ? c.askDone : c.ask} hint={help.now} />
        <div className="kz-scene r29-scene r29-tri r29-s8">
          <R29Vs left={<R29Files o={fo} />} ed={ed} term={term} />
          {ph >= 8 ? (
            <Phone web url={VC_DOM + loc}><PhoneSite key={loc} b={siteB(loc)} /></Phone>
          ) : <R29Vc o={{ pg: 'deps', deps }} />}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S9. ПОРЯДОК «Обновить сайт» — семь шагов нажатиями по порядку, две карточки-ловушки (node_modules, dist). В конце
// на kodi-run.vercel.app — новая версия сайта.
// =============================================================================
const S9_ALL = S9_STEPS.concat(S9_DECOYS);
function S9({ p }) {
  const pick = usePick();
  const c = C.s9;
  const log = useLog();
  const [rec, put] = useRec('s9');
  const solved = !!(rec && rec.done);
  const [n, setN] = useState(solved ? S9_STEPS.length : 0);
  const [bad, setBad] = useState(null);
  const T = useActTask(c.hints);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.ask, pose: solved ? 'cheer' : 'explain' }]);
  const ok = n >= S9_STEPS.length;
  const can = useCanAnswer(spoken) && !ok;
  const canGo = useAdvanceGate(ok, spoken);
  const placed = S9_STEPS.slice(0, n).map((x) => x.id);
  const tapCard = (id) => {
    if (!can || placed.indexOf(id) >= 0) return;
    sfx('tap', true);
    if (id === 'modules' || id === 'dist') { setBad(id); T.miss(c.no[id], sayNow); return; }
    if (id !== S9_STEPS[n].id) { setBad(id); T.miss(c.no.order, sayNow); return; }
    setBad(null); T.setMsg(null);
    const nn = n + 1;
    setN(nn);
    if (nn >= S9_STEPS.length) {
      T.hit(); put({ done: true }); sfx('ok', true); sayNow(c.ok, 'cheer');
      log(logOf(T, 's9', 'order-deploy'));
    }
  };
  const card = (x) => (
    <button key={x.id} type="button" data-v={'c-' + x.id} className={'r29-card' + (x.code ? ' is-code' : '') + (bad === x.id ? ' is-bad' : '')} disabled={!can} onClick={() => tapCard(x.id)}>{pick(x.t)}</button>
  );
  const pool = S9_POOL.map((id) => S9_ALL.find((x) => x.id === id)).filter((x) => placed.indexOf(x.id) < 0);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ok ? c.askDone : c.ask} hint={ok ? null : T.now()} err={!ok && !!T.msg} />
        <div className="kz-scene r29-scene r29-duo r29-s9">
          <div className="r29-ord">
            <div className="r29-pool"><b className="r29-h">{pick(UI.pool)}</b><div className="r29-cards">{pool.map(card)}</div></div>
            <div className="r29-steps"><b className="r29-h">{pick(UI.order)}</b>
              <ol>{S9_STEPS.map((x, i) => <li key={x.id} className={i < n ? 'is-on' + (i === n - 1 ? ' is-new' : '') : ''}><i>{i + 1}</i><span className={x.code ? 'is-code' : ''}>{i < n ? pick(x.t) : ''}</span></li>)}</ol>
            </div>
          </div>
          <Laptop key={ok ? 'v2' : 'v1'} b={siteB('/', ok ? { home2: true } : null)} host={VC_DOM} />
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// S10. НАЙДИ И ПОЧИНИ — R1: в .gitignore стёрта строка node_modules (Git видит 1 155 файлов); R2: vercel.json ведёт на
// «/index.htm» — /shop напрямую 404; R3: «./pages/shop» при файле Shop.jsx — Vercel не собрал. Нажать место, выбрать правку.
// =============================================================================
function S10({ p }) {
  const pick = usePick();
  const c = C.s10;
  const log = useLog();
  const [rec, put] = useRec('s10');
  const solved = !!(rec && rec.done);
  const [r, setR] = useState(solved ? 2 : 0);
  const R = S10_R[r];
  const [phase, setPhase] = useState(solved ? 'done' : 'line');
  const [tryF, setTryF] = useState(null);
  const [stamp, setStamp] = useState(0);
  const [busy, setBusy] = useState(false);
  const T = useActTask([c.hints[0], c.hints[1], c.last[r]]);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.r[0].say, pose: solved ? 'cheer' : 'think' }]);
  const canTap = useCanAnswer(spoken) && !busy;
  const canGo = useAdvanceGate(solved || phase === 'done', spoken);
  const tm = useRef([]);
  const finR = useRef(null);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const later = (ms, f) => tm.current.push(setTimeout(f, ms * ms1()));
  const fixed = phase === 'ok' || phase === 'done';
  const okF = R.fixes.find((o) => o.ok);
  const cur = fixed ? okF : tryF != null ? R.fixes[tryF] : null;
  const res = s10Res(R, cur);
  const onLine = (ln) => {
    if (!canTap || phase !== 'line') return;
    sfx('tap', true);
    if (ln === R.ln) { T.hit(); setPhase('fix'); setTryF(null); return; }
    T.miss(c.no.below, sayNow);
  };
  const fin = (f) => {
    setBusy(false);
    if (!f.ok) { T.miss(c.no.fix, sayNow); return; }
    T.hit(); sfx('ok', true); sayNow(c.ok, 'cheer');
    later(2800, () => {
      if (r + 1 >= S10_R.length) { setPhase('done'); put({ done: true }); log(logOf(T, 's10', 'fix-deploy')); return; }
      const nr = r + 1;
      setR(nr); setPhase('line'); setTryF(null); setStamp((s) => s + 1); T.setMsg(null); if (T.lad.clear) T.lad.clear();
      sayNow(c.r[nr].say || c.ask, 'think');
    });
  };
  const onFix = (i) => {
    if (!canTap || phase !== 'fix') return;
    const f = R.fixes[i];
    sfx('tap', true);
    setTryF(f.ok ? null : i); setStamp((s) => s + 1); setBusy(true);
    if (f.ok) setPhase('ok');
    if (R.kind !== 'imp') later(R.kind === 'vj' ? 2600 : 1300, () => fin(f));
    else finR.current = () => fin(f);
  };
  const ghost = R.ghost && !fixed && tryF == null;
  const code = s10Code(R, cur);
  const edit = (n) => {
    if (R.ghost && ghost && n === R.ln) {
      if (phase === 'line') return <button type="button" data-v={'l' + n} className="r6-ghost" disabled={!canTap} onClick={() => onLine(n)}>{pick(c.ghost)}</button>;
      return <span className="r6-ghost is-pick">{pick(c.ghost)}</span>;
    }
    return null;
  };
  const shown = ghost ? code.slice(0, R.ln - 1).concat([''], code.slice(R.ln - 1)) : code;
  const tap = { on: phase === 'line' || phase === 'fix', can: canTap && phase === 'line', pick: phase === 'fix' && !R.ghost ? R.ln : null, onLine };
  const ed = edOf(R.file, shown, { tap, edit, add: phase === 'ok' ? [R.ln] : [], hl: [] });
  let left = null, side = null;
  if (R.kind === 'gi') {
    left = <R29Scm key={'scm' + stamp} n={busy ? s10Res(R, null) : res} files={(busy ? 1155 : res) > 100 ? NM_FILES : COMMIT_FILES} />;
  } else if (R.kind === 'vj') {
    left = <R29Files o={{ has: HASV, ign: IGN, hl: ['vercel.json'] }} />;
    side = <Phone web url={VC_DOM + '/shop'}>{busy ? <div className="r29-load"><VStat s="b" /></div> : res === 'app' ? <PhoneSite b={siteB('/shop')} /> : <V404 />}</Phone>;
  } else {
    left = <R29Files o={{ has: HAS1, ign: IGN, open: ['src', 'src/pages'], hl: ['src/pages/Shop.jsx'] }} />;
    side = busy
      ? <R29Build key={'b' + stamp} anim fail={res} sha="3c1f9e2" msg="Do'kon sahifasi" onEnd={() => { const f = finR.current; finR.current = null; if (f) later(500, f); }} />
      : <R29Vc o={{ pg: 'build', fail: res, sha: fixed ? '3c1f9e2' : 'b81d04a', msg: "Do'kon sahifasi" }} />;
  }
  const ask = phase === 'done' ? c.askDone : phase === 'fix' ? c.askFix : c.ask;
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={T.next() || ask} nav={navOf(p, canGo)}>
      <Sheet cls="r3-sheet">
        <KzAsk text={ask} hint={fixed ? null : T.now()} err={!fixed && !busy && !!T.msg} />
        <div className={'kz-scene r29-scene r29-s10 is-' + R.kind + (side ? ' r29-tri' : '')}>
          <R29Vs left={left} ed={ed}
            under={phase === 'fix' ? (
              <div className="r3-fixes r5-fixes r29-fixes" translate="no">
                {R.fixes.map((o, i) => (
                  <button key={i} type="button" data-v={'f' + i} className={'r3-fix' + (tryF === i ? ' is-bad' : '')} disabled={!canTap} onClick={() => onFix(i)}>
                    <span className="r5-fixln"><span className="r18-sl"><RxLine t={o.t.trim()} /></span></span>
                  </button>
                ))}
              </div>
            ) : null} />
          {side ? <div className="r29-side">{fixed ? null : <div className="r25-goal" translate="no">{pick(c.goal[r])}</div>}{side}</div> : null}
          {!side && !fixed ? <div className="r25-goal r29-goal1" translate="no">{pick(c.goal[r])}</div> : null}
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// E1. ИТОГ — сайт по адресу kodi-run.vercel.app на ноутбуке и у друга (/shop), плашки урока, мост к финальному проекту.
// =============================================================================
const E1_ROLES = [['build', '#FA4F28'], ['gi', '#7B5CD6'], ['push', '#0FA38E'], ['vj', '#B45309'], ['ver', '#2563EB']];
function E1({ p }) {
  const pick = usePick();
  const c = C.e1;
  const [speaker, say, spoken, sayNow] = useVoice([{ text: c.say[0], pose: 'sorry' }]);
  const demo = useKzDemo({ run: true, spoken, sayNow, say, steps: [
    { say: [{ text: c.say[1], pose: 'explain' }] },
    { say: [{ text: c.say[2], pose: 'celebrate' }] }
  ] });
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo || demo.done} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="r3-sheet">
        <div className="kz-scene r3-end r29-end">
          <div className="r29-scene r29-duo r29-e1">
            <Laptop b={siteB('/')} host={VC_DOM} />
            <Phone web url={VC_DOM + '/shop'}><PhoneSite b={siteB('/shop')} /></Phone>
          </div>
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
  { id: 's6', code: 'SHOW', Comp: S6 },
  { id: 's7', code: 'SHOW', Comp: S7 },
  { id: 's8', code: 'SHOW', Comp: S8 },
  { id: 's9', code: 'LEVEL-2', Comp: S9 },
  { id: 's10', code: 'LEVEL-3', Comp: S10 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }
];
