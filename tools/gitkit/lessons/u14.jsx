// УРОК 14 «Vercel: сайт из GitHub одним нажатием» (lessons/git/07q2-pull-request.jsx; 13.12.2026, заказчик: «да, делай между PR и финалом»).
// Решение — docs/resheniya-git/urok-14/03-reshenie.md. Vercel — симулятор в окне Chrome с указателем (VWin): вход через GitHub,
// Import, Deploy, сборка, Production и Preview. Развёртывания не хранятся отдельно — они выводятся из GitHub-стороны учебного Git (vcDeps):
// commit на первой линии main — Production, остальные новые commit — Preview своей ветки. Новое развёртывание сначала Building, потом Ready.
const META = {
  lessonId: 'git-07q2-vercel',
  module: 'git-m5',
  lessonTitle: TX.meta
};
const P = (uz, ru, en) => L3(uz, ru, en);
const C = gkC(TX, {
  h2: { eyebrow: P('Vercel', 'Vercel', 'Vercel'), ask: P("git push dan keyin nima bo'ladi?", 'Что будет после git push?', 'What happens after git push?') },
  s1: { eyebrow: P('Vercel bilan tanishuv', 'Знакомство с Vercel', 'Meet Vercel'), ask: P("Saytni Vercel'ga ulashni kuzating", 'Смотри, как сайт подключают к Vercel', 'Watch the site being connected to Vercel'), askDone: P('Sayt internetda', 'Сайт в интернете', 'The site is online') },
  s2: { eyebrow: P('Ulaymiz', 'Подключаем', 'Connecting'), ask: P("Sayt repozitoriyini Vercel'ga ulang", 'Подключи репозиторий sayt к Vercel', 'Connect the sayt repository to Vercel'), askDone: P('Sayt internetda', 'Сайт в интернете', 'The site is online'),
    why: {} },
  s3: { eyebrow: P('Production va Preview', 'Production и Preview', 'Production and Preview'), ask: P("push dan keyin Vercel'da nima bo'lishini kuzating", 'Смотри, что происходит в Vercel после push', 'Watch what happens in Vercel after a push'), askDone: P('Preview havolasi bor', 'Ссылка Preview есть', 'There is a Preview link') },
  s4: { eyebrow: P("Nima bo'ladi?", 'Что будет?', 'What happens?'), askDone: P("Vercel yo'li aniq", 'Путь Vercel понятен', 'The Vercel path is clear'),
    right: [P("To'g'ri! Commit hali kompyuterda: git status buni aytyapti.", 'Верно! Commit пока на компьютере: git status так и говорит.', 'Right! The commit is still on the computer: git status says so.'), P("To'g'ri! Asosiy sayt o'sha-o'sha, Preview esa yangi.", 'Верно! Основной сайт прежний, а Preview новый.', 'Right! The main site is the same, and the Preview is new.'), P("To'g'ri! Merge'dan keyin asosiy sayt o'zi yangilandi.", 'Верно! После Merge основной сайт обновился сам.', 'Right! After the merge, the main site updated by itself.')] },
  s5: { eyebrow: P('Yozamiz', 'Пишем', 'Typing'), askDone: P('Preview tayyor', 'Preview готов', 'The Preview is ready'),
    hints: [P("Kerakli buyruq: push yoki switch.", 'Нужная команда: push или switch.', 'The command you need: push or switch.'), P("Branch nomi: rang.", 'Имя ветки — rang.', 'The branch name is rang.')],
    why: Object.assign({}, TX.s5.why, {
      cyr: P('Klaviatura ruschada qolibdi: lotin harflari bilan yozing.', 'Раскладка русская: пиши латиницей.', 'The keyboard is in Russian: type in Latin letters.'),
      glued: P("So'zlar o'rtasida bo'sh joy kerak.", 'Между словами нужен пробел.', 'Words need a space between them.'),
      typo: P("Git bu so'zni tanimadi. Uning javobini o'qing.", 'Git не узнал слово. Прочитай его ответ.', "Git didn't know the word. Read its answer.") }),
    right: [P("To'g'ri! Vercel sayt yangilanishini boshladi.", 'Верно! Vercel начал обновлять сайт.', 'Right! Vercel started updating the site.'), P("To'g'ri! Branch tayyor.", 'Верно! Ветка готова.', 'Right! The branch is ready.'), P("Zo'r! Preview havolasi paydo bo'ldi.", 'Здорово! Появилась ссылка Preview.', 'Great! A Preview link appeared.')] },
  s6: { eyebrow: P("Butun yo'l", 'Весь путь', 'The whole path'), ask: P('Kartochkalarni bajarilish tartibida bosing', 'Нажми карточки в порядке выполнения', 'Tap the cards in the order they happen'), askDone: P("Yo'l to'g'ri", 'Путь верный', 'The path is right'),
    why: Object.assign({}, TX.s6.why, { deployFirst: P("Deploy Import'dan oldin bo'ldi: Vercel hali qaysi repozitoriy ekanini bilmaydi.", 'Deploy раньше Import: Vercel ещё не знает, какой репозиторий.', "Deploy came before Import: Vercel doesn't know which repository yet.") }),
    right: P("Zo'r! Bir marta ulanish, keyin push.", 'Здорово! Один раз подключиться, дальше push.', 'Great! Connect once, then push.') },
  s7: { eyebrow: P('Tuzatamiz', 'Чиним', 'Fixing'), ask: P('Muammoli qatorni bosing', 'Нажми строку с проблемой', 'Tap the line with the problem'), askDone: P("Uchala sayt joyida", 'Все три сайта в порядке', 'All three sites are fine'),
    why: Object.assign({}, TX.s7.why, { below: P("Bu qator hali ishlamadi. Muammo tepada.", 'Эта строка ещё не запускалась. Проблема выше.', "This line hasn't run yet. The problem is above.") }) },
  s8: { eyebrow: P("O'z Preview'ingiz", 'Свой Preview', 'Your Preview'), ask: P("O'zgarishni Preview orqali saytga qo'shing", 'Добавь правку на сайт через Preview', 'Add your change to the site through a Preview'), askDone: P('Asosiy sayt yangilandi', 'Основной сайт обновился', 'The main site updated') },
  e2: { eyebrow: P('Xulosa', 'Итог', 'Summary'), eyebrowNext: TX.e2.eyebrow,
    roles: [P('Continue with GitHub — bir marta', 'Continue with GitHub — один раз', 'Continue with GitHub: just once'), P('Import va Deploy', 'Import и Deploy', 'Import and Deploy'), P("main ga push — sayt o'zi yangilanadi", 'push в main — сайт обновится сам', 'push to main: the site updates itself'), P('branch — Preview havolasi', 'ветка — ссылка Preview', 'a branch: a Preview link')] }
});

// ── Учебный мир ──────────────────────────────────────────────────────────────
const URL0 = 'https://github.com/kodi/sayt.git';
const VC_DOM = 'kodi-sayt.vercel.app';
const vcPrev = (br) => 'kodi-sayt-git-' + br + '-kodi.vercel.app';
const R_ = (S) => { const x = gkRepoOf(S, GK_PP); return x ? x.R : null; };
const hubTip = (S, b) => gkHubTip(S, 'sayt', b || 'main');
const locTip = (S, b) => { const R = R_(S); return R ? R.br[b || 'main'] : null; };
const MENU2 = gkSub('index.html', 'Bosh sahifa | Robotlar | Aloqa', 'Bosh sahifa | Robotlar | Galereya | Aloqa');
const ALOQA = gkBody('<p>Aloqa: kodi@example.com</p>');
const RANG = gkSub('style.css', '#2563EB', '#16A34A');
const FOOT = gkBody('<footer>Kodi, 2026</footer>');
const HOME = () => gkHist(gkHubNew(gkSiteHist([['menu', 'Add menu'], ['colour', 'Change colour']]), 'sayt'), ['git remote add origin ' + URL0, 'git push -u origin main']).S;
// Vercel подключён: всё, что уже было на GitHub, кроме вершины main, — до Vercel
function vcOn(S0) {
  const S = gkCopy(S0); const h = gkHubRepo(S, 'sayt'); const tip = h.br.main;
  S.vc = { on: true, old: Object.keys(h.commits).filter((id) => id !== tip) };
  return S;
}
const CONN = () => vcOn(HOME());
const W = (fn, h) => () => ({ S: fn(), hist: h || [] });
const at = (S, lines) => gkHist(S, lines).S;
// Развёртывания из GitHub-стороны: первая линия main — Production, остальное новое — Preview своей ветки
function vcDeps(S) {
  if (!S || !S.vc || !S.vc.on) return [];
  const h = gkHubRepo(S, 'sayt'); if (!h) return [];
  const old = {}; (S.vc.old || []).forEach((id) => { old[id] = 1; });
  const fp = {}; let x = h.br.main; while (x && h.commits[x]) { fp[x] = 1; x = h.commits[x].par[0]; }
  const onBr = (b, id) => { let y = h.br[b]; while (y && h.commits[y] && !fp[y]) { if (y === id) return true; y = h.commits[y].par[0]; } return false; };
  const brOf = (id) => Object.keys(h.br).find((b) => b !== 'main' && onBr(b, id)) || 'main';
  return Object.keys(h.commits).filter((id) => !old[id]).map((id) => {
    const c = h.commits[id]; const prod = !!fp[id];
    return { id, msg: c.msg, n: c.n, prod, br: prod ? 'main' : brOf(id) };
  }).sort((a, b) => b.n - a.n);
}
// Merge на GitHub всегда делает merge commit (как кнопка Merge pull request), даже когда можно перемотать: у Vercel — новое Production
function prMerge14(S0, n) {
  const h0 = gkHubRepo(S0, 'sayt'); const p0 = h0 && (h0.prs || []).find((x) => x.n === n);
  if (!p0 || p0.state !== 'open' || !gkAnc(h0.commits, h0.br[p0.head])[h0.br[p0.base]]) return gkPrMerge(S0, 'sayt', n);
  const S = gkCopy(S0); const h = S.hub.repos.sayt; const p = h.prs.find((x) => x.n === n);
  const H = h.br[p.head]; const B = h.br[p.base];
  const msg = 'Merge pull request #' + n + ' fr' + 'om ' + (S.hub.user || GK_USER) + '/' + p.head;
  const mx = Object.values(h.commits).reduce((m, c) => Math.max(m, c.n || 0), 0);
  const id = gkHash(msg + '|' + mx + '|' + B + '|' + H);
  h.commits[id] = { id, msg, par: [B, H], snap: gkCopy(h.commits[H].snap), n: mx + 1, au: S.hub.user || GK_USER };
  h.br[p.base] = id; p.state = 'merged';
  return S;
}
const vcPreviewOf = (S, br) => vcDeps(S).find((d) => !d.prod && d.br === br) || null;

// ── Окно Vercel ──────────────────────────────────────────────────────────────
const VLogo = () => <svg className="v14-logo" viewBox="0 0 76 65" aria-hidden="true"><path d="M37.5 0L75 65H0z" /></svg>;
const VGh = () => <svg className="v14-ghm" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>;
const VBr = () => <svg className="v14-bri" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM3.5 6v4M3.5 10a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM12.5 5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM12.5 5c0 3-4 3-8.2 5.2" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>;
const Pt = ({ x, k, cls, children, tag }) => { const T = tag || 'span'; return <T data-pt={k} className={(cls || '') + (x.pt === k ? ' is-aim' : '')}>{children}</T>; };
function VTyped({ text, ms }) {
  const [n, setN] = useState(reduceMotion() ? text.length : 0);
  useEffect(() => { if (n >= text.length) return undefined; const t = setTimeout(() => setN(n + 1), ms || 80); return () => clearTimeout(t); }, [n, text]); // eslint-disable-line react-hooks/exhaustive-deps
  return <>{text.slice(0, n)}{n < text.length ? <i className="v14-caret" aria-hidden="true" /> : null}</>;
}
// Маленький сайт в рамке (честная страница из файлов, без своей рамки Chrome)
function VMini({ files, h }) {
  const wrap = useRef(null);
  const [k, setK] = useState(0.5);
  const Wd = 460; const Hd = h || 300;
  useLayoutEffect(() => {
    const el = wrap.current; if (!el) return undefined;
    const fit = () => setK(Math.min(1.2, (el.clientWidth || Wd) / Wd));
    fit(); const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null; if (ro) ro.observe(el);
    return () => ro && ro.disconnect();
  }, []);
  const tr = useGkTr();
  const doc = files && files['index.html'] ? tr(gkSrcdoc(files, false)) : null;
  return <div className="v14-mini" ref={wrap} style={{ height: Math.round(Hd * k) }}>{doc ? <iframe title="sayt" sandbox="allow-same-origin" srcDoc={doc} tabIndex={-1} style={{ width: Wd, height: Hd, transform: 'scale(' + k + ')' }} /> : null}</div>;
}
const VStat = ({ b }) => <span className={'v14-st' + (b ? ' is-b' : '')}><i />{b ? 'Building' : 'Ready'}</span>;
const VHead = ({ x, S, crumb }) => (
  <div className="v14-head">
    <VLogo /><span className="v14-sl">/</span><span className="v14-team"><span className="v14-av">K</span>kodi's projects<em>Hobby</em></span>
    {crumb ? <><span className="v14-sl">/</span><b className="v14-crumb">{crumb}</b></> : null}
    <span className="v14-sp" />
    <Pt x={x} k="addnew" cls="v14-btn is-dark v14-add">Add New…<i>&#9662;</i></Pt>
    <span className="v14-av is-me">K</span>
    {x.menu ? <div className="v14-menu"><Pt x={x} k="mproject" cls="v14-mi">Project</Pt><span className="v14-mi">Domain</span><span className="v14-mi">Store</span><span className="v14-mi">Team</span></div> : null}
  </div>
);
function VPage({ x, S, bld }) {
  const pg = x.pg || 'tab';
  const deps = vcDeps(S);
  const ready = (d) => d && !bld[d.id];
  const prod = deps.find((d) => d.prod && ready(d)) || null;
  const prodNow = deps.find((d) => d.prod) || null;
  const prodFiles = prod ? gkHubAt(S, 'sayt', prod.id) : {};
  if (pg === 'tab') return <div className="v14-blank"><VLogo /></div>;
  if (pg === 'land') return (
    <div className="v14-land">
      <div className="v14-lnav"><VLogo /><b>Vercel</b><span>Products</span><span>Resources</span><span>Solutions</span><span>Pricing</span><span className="v14-sp" /><span className="v14-btn">Log In</span><Pt x={x} k="signup" cls="v14-btn is-dark">Sign Up</Pt></div>
      <div className="v14-hero"><h1>Build and deploy on the AI Cloud.</h1><p>Vercel provides the developer tools and cloud infrastructure to build, scale, and secure a faster, more personalized web.</p>
        <div className="v14-hbtn"><span className="v14-btn is-dark is-lg"><VLogo />Start Deploying</span><span className="v14-btn is-lg">Get a Demo</span></div></div>
      <div className="v14-grid" aria-hidden="true" />
    </div>
  );
  if (pg === 'signup') return (
    <div className="v14-card-pg"><VLogo /><h2>Let's create your account</h2>
      <div className="v14-lab">Plan Type</div>
      <Pt x={x} k="hobby" cls={'v14-plan' + (x.hob ? ' is-on' : '')}><i />I'm working on personal projects<em>Hobby</em></Pt>
      <span className="v14-plan"><i />I'm working on commercial projects<em>Pro</em></span>
      <div className="v14-lab">Your Name</div>
      <Pt x={x} k="vname" cls={'v14-in' + (x.nm ? ' is-f' : '')}>{x.nm ? <VTyped text="Kodi" ms={110} /> : null}</Pt>
      <Pt x={x} k="cont" cls={'v14-btn is-dark is-wide' + (x.hob && x.nm ? '' : ' is-off')}>Continue</Pt>
    </div>
  );
  if (pg === 'signup2') return (
    <div className="v14-card-pg"><VLogo /><h2>Let's connect your Git provider</h2>
      <Pt x={x} k="vgh" cls="v14-btn is-dark is-wide is-gh"><VGh />Continue with GitHub</Pt>
      <span className="v14-btn is-wide is-gl">Continue with GitLab</span>
      <span className="v14-btn is-wide is-bb">Continue with Bitbucket</span>
      <small>By joining, you agree to our Terms of Service and Privacy Policy.</small>
    </div>
  );
  if (pg === 'gh') return (
    <div className="v14-ghp"><VGh />
      <div className="v14-ghc"><div className="v14-ghl"><span className="v14-av is-v"><VLogo /></span><span className="v14-dots">&#183; &#183; &#183;</span><span className="v14-av is-me">K</span></div>
        <h2>Authorize Vercel</h2><p><b>Vercel</b> by <b>vercel</b> wants to access your <b>kodi</b> account</p>
        <ul><li>Public and private repositories</li><li>Email addresses (read-only)</li></ul>
        <Pt x={x} k="auth" cls="v14-ghbtn">Authorize Vercel</Pt><small>Authorizing will redirect to vercel.com</small></div>
    </div>
  );
  if (pg === 'dash') return (
    <div className="v14-app"><VHead x={x} S={S} />
      <div className="v14-tabs"><b>Overview</b><span>Integrations</span><span>Deployments</span><span>Activity</span><span>Domains</span><span>Usage</span><span>Settings</span></div>
      <div className="v14-dash">{prodNow ? (
        <Pt x={x} k="pcard" cls="v14-pcard"><VMini files={prodFiles} h={260} /><div><b>kodi-sayt</b><span>{VC_DOM}</span><span className="v14-src"><VGh />kodi/sayt</span></div></Pt>
      ) : (
        <div className="v14-empty"><b>Deploy your first project</b><span>Import a Git repository or start from a template.</span><span className="v14-btn is-dark">Import Project</span></div>
      )}</div>
    </div>
  );
  if (pg === 'new') {
    const repos = Object.keys((S.hub && S.hub.repos) || {});
    return (
      <div className="v14-app"><VHead x={x} S={S} />
        <div className="v14-new"><h2>Let's build something new.</h2><p>To deploy a new Project, import an existing Git Repository.</p>
          <div className="v14-box"><b>Import Git Repository</b>
            <div className="v14-irow is-top"><span className="v14-sel"><VGh />kodi<i>&#9662;</i></span><span className="v14-in is-s">Search…</span></div>
            {repos.map((r) => <div key={r} className="v14-irow"><VGh /><b>{r}</b><span className="v14-dt">· 1d ago</span><span className="v14-sp" /><Pt x={x} k={'imp-' + r} cls="v14-btn is-dark is-sm">Import</Pt></div>)}
          </div>
        </div>
      </div>
    );
  }
  if (pg === 'config') return (
    <div className="v14-app"><VHead x={x} S={S} />
      <div className="v14-new"><h2>New Project</h2>
        <div className="v14-box"><div className="v14-imp">Importing from GitHub <VGh /><b>kodi/sayt</b><VBr />main</div>
          <div className="v14-lab">Project Name</div><div className="v14-in is-f">kodi-sayt</div>
          <div className="v14-lab">Framework Preset</div><div className="v14-in is-f is-sel">Other<i>&#9662;</i></div>
          <div className="v14-lab">Root Directory</div><div className="v14-in is-f">./</div>
          <div className="v14-fold">&#8250; Build and Output Settings</div><div className="v14-fold">&#8250; Environment Variables</div>
          <Pt x={x} k="deploy" cls="v14-btn is-dark is-wide">Deploy</Pt></div>
      </div>
    </div>
  );
  if (pg === 'build' || pg === 'congrats') {
    const d = prodNow; const b = !!(d && bld[d.id]);
    if (pg === 'congrats' && !b) return (
      <div className="v14-app"><VHead x={x} S={S} />
        <div className="v14-congr"><h2>Congratulations!</h2><p>You just deployed a new Project to Vercel.</p>
          <div className="v14-shot"><VMini files={prodFiles} h={280} /><span className="v14-dom">{VC_DOM}</span></div>
          <Pt x={x} k="todash" cls="v14-btn is-dark">Continue to Dashboard</Pt></div>
        <i className="v14-conf" aria-hidden="true" />
      </div>
    );
    return (
      <div className="v14-app"><VHead x={x} S={S} crumb="kodi-sayt" />
        <div className="v14-new"><h2>Deployment</h2>
          <div className="v14-box"><div className="v14-imp"><VStat b={b} /><VBr />main<span className="v14-dt">{d ? d.msg : ''}</span></div>
            <div className="v14-log">
              <span>Cloning github.com/kodi/sayt (Branch: main)</span>
              <span>Cloning completed: 312ms</span>
              {b ? <span className="v14-run">Building…</span> : <><span>Build Completed in /vercel/output [41ms]</span><span>Deploying outputs…</span><span className="v14-ok">Deployment completed</span></>}
            </div></div>
        </div>
      </div>
    );
  }
  if (pg === 'project') return (
    <div className="v14-app"><VHead x={x} S={S} crumb="kodi-sayt" />
      <div className="v14-tabs"><b>Project</b><Pt x={x} k="tdeps">Deployments</Pt><span>Analytics</span><span>Logs</span><span>Settings</span></div>
      <div className="v14-proj"><b className="v14-pt">Production Deployment</b>
        <div className="v14-pbox"><VMini files={prodFiles} h={260} />
          <div className="v14-pinfo"><span className="v14-lab">Deployment</span><span>{prodNow ? 'kodi-sayt-' + prodNow.id.slice(0, 7) + '-kodi.vercel.app' : ''}</span>
            <span className="v14-lab">Domains</span><Pt x={x} k="dom" cls="v14-a">{VC_DOM}</Pt>
            <span className="v14-lab">Status</span><VStat b={!!(prodNow && bld[prodNow.id])} />
            <span className="v14-lab">Source</span><span><VBr />main · {prodNow ? prodNow.msg : ''}</span></div></div>
      </div>
    </div>
  );
  if (pg === 'deps') return (
    <div className="v14-app"><VHead x={x} S={S} crumb="kodi-sayt" />
      <div className="v14-tabs"><span>Project</span><b>Deployments</b><span>Analytics</span><span>Logs</span><span>Settings</span></div>
      <div className="v14-deps">{deps.slice(0, 6).map((d, i) => (
        <div key={d.id} className={'v14-drow' + (i === 0 ? ' is-new' : '')}>
          <span className="v14-did">{d.id.slice(0, 9)}<em className={d.prod ? 'is-prod' : 'is-prev'}>{d.prod ? 'Production' : 'Preview'}</em>{d.prod && d === prodNow ? <em className="is-cur">Current</em> : null}</span>
          <VStat b={!!bld[d.id]} />
          <span className="v14-dsrc"><VBr />{d.br}<i>{d.msg}</i></span>
          {d.prod ? <span className="v14-dlink">{VC_DOM}</span> : <Pt x={x} k={'pv-' + d.br} cls="v14-dlink is-pv">{vcPrev(d.br)}</Pt>}
        </div>))}
        {!deps.length ? <div className="v14-none">No deployments yet</div> : null}
      </div>
    </div>
  );
  if (pg === 'site') {
    const pv = x.br ? vcPreviewOf(S, x.br) : null;
    const files = pv ? gkHubAt(S, 'sayt', pv.id) : prodFiles;
    return <div className="v14-site"><VMini files={files} h={420} />{pv ? <span className="v14-pvbar"><VLogo />Preview · {x.br}</span> : null}{x.browse ? <Pt x={x} k="vback" cls="v14-back">&#8592; Deployments</Pt> : null}</div>;
  }
  return null;
}
const V_ADDR = { tab: '', land: 'vercel.com', signup: 'vercel.com/signup', signup2: 'vercel.com/signup', gh: 'github.com/login/oauth/authorize', dash: 'vercel.com/kodi', new: 'vercel.com/new', config: 'vercel.com/new/import', build: 'vercel.com/kodi/kodi-sayt', congrats: 'vercel.com/new/success', project: 'vercel.com/kodi/kodi-sayt', deps: 'vercel.com/kodi/kodi-sayt/deployments' };
const V_TITLE = { tab: 'New Tab', land: 'Vercel', signup: 'Sign Up – Vercel', signup2: 'Sign Up – Vercel', gh: 'Authorize application', dash: 'Dashboard – Vercel', new: 'New Project – Vercel', config: 'New Project – Vercel', build: 'kodi-sayt – Vercel', congrats: 'Congratulations – Vercel', project: 'kodi-sayt – Vercel', deps: 'Deployments – Vercel', site: 'Kodi' };
// Окно Chrome с Vercel; указатель — к [data-pt]; on(id) — нажатие ученика (задание)
function VWin({ x: x0, S, on, fresh, small, browse }) {
  const ref = useRef(null); const inRef = useRef(null);
  const [pos, setPos] = useState(null);
  const [nav, setNav] = useState(null); // browse: ученик сам открывает ссылку Preview и возвращается
  const x = nav ? Object.assign({}, x0, nav) : x0;
  const pg = x.pg || 'tab';
  const deps = vcDeps(S);
  const seen = useRef(null);
  if (seen.current === null) seen.current = new Set(fresh ? [] : deps.map((d) => d.id));
  const [bld, setBld] = useState({});
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const ids = deps.map((d) => d.id).join(',');
  useEffect(() => {
    const nw = deps.filter((d) => !seen.current.has(d.id)); if (!nw.length) return;
    nw.forEach((d) => seen.current.add(d.id));
    setBld((b) => { const o = Object.assign({}, b); nw.forEach((d) => { o[d.id] = 1; }); return o; });
    timers.current.push(setTimeout(() => setBld((b) => { const o = Object.assign({}, b); nw.forEach((d) => { delete o[d.id]; }); return o; }), 2200 * (reduceMotion() ? 0.3 : 1)));
  }, [ids]); // eslint-disable-line react-hooks/exhaustive-deps
  const fit = () => {
    const st = ref.current, el = inRef.current; if (!st || !el) return;
    const SW = st.clientWidth, SH = st.clientHeight; if (!SW || !SH) return;
    const wMin = small ? 520 : 760, hMin = small ? 300 : 470;
    const z = Math.max(0.45, Math.min(SW / wMin, SH / hMin, 1.5));
    el.style.zoom = String(z); el.style.width = Math.min(SW / z, wMin * 1.35) + 'px'; el.style.height = (SH / z) + 'px';
  };
  const measure = () => {
    const st = ref.current; if (!st) return;
    const el = x.pt ? st.querySelector('[data-pt="' + x.pt + '"]') : null;
    const R = st.getBoundingClientRect(); if (!R.width) return;
    const k = st.offsetWidth / R.width;
    if (!el) return;
    const sc0 = el.closest('.v14-new, .v14-card-pg, .v14-deps, .v14-proj, .v14-congr, .v14-ghp');
    if (sc0 && sc0.scrollHeight > sc0.clientHeight) { const a = sc0.getBoundingClientRect(), e = el.getBoundingClientRect(); if (e.bottom > a.bottom - 6 || e.top < a.top) sc0.scrollTop += e.top - a.top - sc0.clientHeight / 2; }
    const r = el.getBoundingClientRect();
    setPos({ l: (r.left - R.left + Math.min(r.width * 0.6, r.width - 8)) * k, t: (r.top - R.top + r.height * 0.6) * k });
  };
  useLayoutEffect(() => { fit(); });
  useLayoutEffect(() => { measure(); const t1 = setTimeout(measure, 90), t2 = setTimeout(measure, 330), t3 = setTimeout(measure, 650); return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); }; },
    [x.pt, pg, x.menu, x.hob, x.nm, ids]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined' || !ref.current) return undefined;
    const ro = new ResizeObserver(() => { fit(); measure(); }); ro.observe(ref.current);
    return () => ro.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const click = (e) => {
    const t = e.target.closest('[data-pt]'); const k = t ? t.getAttribute('data-pt') : null;
    if (browse && k && /^pv-/.test(k)) { sfx('tap', true); setNav({ pg: 'site', br: k.slice(3) }); return; }
    if (browse && k === 'vback') { sfx('tap', true); setNav(null); return; }
    if (on && k) on(k);
  };
  const addr = pg === 'site' ? (x.br ? vcPrev(x.br) : VC_DOM) : V_ADDR[pg];
  return (
    <div className={'v14-stage' + (on || browse ? ' is-act' : '') + (small ? ' is-small' : '')} ref={ref} onClick={click}>
      <div className="v14-fit" ref={inRef} translate="no">
        <div className="v14-win">
          <div className="v14-bar"><span className="v14-tab">{pg === 'gh' ? <VGh /> : <VLogo />}{V_TITLE[pg] || 'Vercel'}</span>
            <span className="v14-addr">{pg === 'tab' ? (x.typ ? <VTyped text="vercel.com" ms={95} /> : <span className="v14-ph">Search Google or type a URL</span>) : addr}</span><span className="v14-wb">&#8212; &#9633; &#10005;</span></div>
          <div key={pg} className="v14-body"><VPage x={x} S={S} bld={bld} /></div>
        </div>
      </div>
      {pos && (!on || x.pt) ? <i className={'v14-cur' + (x.press ? ' is-press' : '')} style={{ left: pos.l + 'px', top: pos.t + 'px' }} aria-hidden="true" /> : null}
      {pos && x.pc ? <i key={'c' + x.pc} className="v14-click" style={{ left: pos.l + 'px', top: pos.t + 'px' }} aria-hidden="true" /> : null}
    </div>
  );
}
// шаги показа: v(o) — поменять окно, vp() — нажатие
const v = (o, wait) => ({ act: (term, x) => { x.vc = Object.assign({}, x.vc, { press: false }, o); if (o.S) term.set(o.S(term.get())); }, wait: wait || 600 });
const vp = (wait) => ({ act: (term, x) => { x.vc = Object.assign({}, x.vc, { press: true, pc: ((x.vc && x.vc.pc) || 0) + 1 }); }, wait: wait || 750 });
const vOf = (ctx, d) => Object.assign({}, d || {}, (ctx && ctx.vc) || {});
const TermV = ({ term, typed, x, f }) => (
  <>{f ? <GkInTerm term={term} f={f} /> : <GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed !== null && term.typed !== undefined ? term.typed : typed} />}
    <div className="gk-col v14-col"><VWin x={x} S={term.S} small /></div></>
);
const Wide = ({ term, x, on, fresh }) => <div className="gk-col gk-wide v14-wcol"><VWin x={x} S={term.S} on={on} fresh={fresh} /></div>;

function whyV(line, res, r) {
  const t = String(line || '').trim();
  if (!t) return null;
  if (GK_CYR.test(t)) return 'cyr';
  if (/^git(switch|push|pull)/i.test(t) || /^git\s+(switch|push)-/.test(t)) return 'glued';
  if (r === 0 && !/^git\s+push\b/.test(t) && !(res.r && res.r.near)) return 'notPushed';
  if (r === 1 && /^git\s+switch\s+(?!-c)\S+/.test(t)) return 'noC';
  if (r === 2 && /^git\s+push\b.*\bmain\s*$/.test(t)) return 'pushMain';
  if (/^git\s+push(\s+-u)?\s+origin\s*$/.test(t)) return 'noBranchName';
  if (res.r && res.r.near) return 'typo';
  return null;
}

// S8: GitHub-страница своего запроса + бот Vercel, ниже — список развёртываний
const VC_BOT = (br) => P("Preview tayyor: " + vcPrev(br) + " — Visit Preview", 'Preview готов: ' + vcPrev(br) + ' — Visit Preview', 'Preview ready: ' + vcPrev(br) + ' — Visit Preview');
function PrDesk14({ term }) {
  const S = term.S;
  const pr = gkPr(S, 'sayt', 1);
  const br = (() => { const h = gkHubRepo(S, 'sayt'); return h ? Object.keys(h.br).find((b) => b !== 'main') : null; })();
  const [page, setPage] = useState('repo');
  const [vv, setV] = useState({});
  useEffect(() => { if (pr && page !== 'pr') { setPage('pr'); setV((o) => Object.assign({}, o, { pr: 1 })); } }, [!!pr]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!pr || pr.comments.length) return undefined;
    const t = setTimeout(() => term.set(gkPrComment(term.get(), 'sayt', 1, 'vercel', VC_BOT(pr.head))), reduceMotion() ? 300 : 1400);
    return () => clearTimeout(t);
  }, [!!pr]); // eslint-disable-line react-hooks/exhaustive-deps
  const on = (id, val) => {
    if (id === 'compare' && br && !pr) { setPage('prnew'); setV({ head: br, title: '' }); return; }
    if (id === 'title') { setV((o) => Object.assign({}, o, { title: val })); return; }
    if (id === 'create-pr' && !pr && br) { term.set(gkPrOpen(term.get(), 'sayt', { head: br, base: 'main', title: (vv.title || '').trim() || br, body: '' })); sfx('ok', true); return; }
    if (/^tab-(conv|commits|files)$/.test(id)) { setV((o) => Object.assign({}, o, { tab: id.slice(4) })); return; }
    if (id === 'merge' && pr && pr.comments.length) { setV((o) => Object.assign({}, o, { confirm: true })); return; }
    if (id === 'confirm' && pr && pr.state === 'open') { term.set(prMerge14(term.get(), 1)); setV((o) => Object.assign({}, o, { confirm: false })); sfx('ok', true); }
  };
  const pt = !br || !hubTip(S, br) ? null : !pr ? (page === 'prnew' ? ((vv.title || '').trim() ? 'create-pr' : 'title') : 'compare') : pr.state === 'open' ? (pr.comments.length ? (vv.confirm ? 'confirm' : 'merge') : null) : null;
  return <GHub S={S} name="sayt" page={page} v={Object.assign({ banner: br && hubTip(S, br) && !pr ? br : null }, vv)} on={on} pt={pt} />;
}
const CARDS8 = [
  { label: P('Galereya menyusi', 'Меню с галереей', 'Gallery menu'), act: MENU2 },
  { label: P('Aloqa', 'Контакты', 'Contacts'), act: ALOQA },
  { label: P('Footer', 'Подвал', 'Footer'), act: FOOT },
  { label: P('Yangi rang', 'Новый цвет', 'New colour'), act: RANG }
];
// S6: шаги Vercel в карточках порядка
const EV6 = {
  '# Vercel: Continue with GitHub': (S) => Object.assign(gkCopy(S), { vc0: Object.assign({}, S.vc0, { gh: true }) }),
  '# Vercel: Import sayt': (S) => (S.vc0 && S.vc0.gh ? Object.assign(gkCopy(S), { vc0: Object.assign({}, S.vc0, { imp: true }) }) : S),
  '# Vercel: Deploy': (S) => (S.vc0 && S.vc0.imp ? vcOn(S) : S)
};
const H2_INIT = () => ({ S: at(MENU2(CONN()), ['git add .', 'git commit -m "Change menu"']), hist: [] });
const S3_INIT = () => ({ S: CONN(), hist: [] });
const S4_R2 = () => at(RANG(at(CONN(), ['git switch -c rang'])), ['git add .', 'git commit -m "Change colour"']);
const PR_OPEN = () => gkPrOpen(at(S4_R2(), ['git push -u origin rang']), 'sayt', { head: 'rang', base: 'main', title: 'Yangi rang' });
const PR_MERGED = () => prMerge14(PR_OPEN(), 1);
const S4_MERGED = PR_MERGED();
const E2_S = () => { const S = at(ALOQA(at(MENU2(CONN()), ['git add .', 'git commit -m "Change menu"', 'git push', 'git switch -c aloqa'])), ['git add .', 'git commit -m "Add contacts"', 'git push -u origin aloqa']); return S; };

const S1_SCRIPT = [
  { say: 0 }, v({ pg: 'tab', typ: true }, 1500), v({ pg: 'land', typ: false, pt: 'signup' }, 900), vp(), v({ pg: 'signup', pt: 'hobby' }, 900),
  { say: 1, pose: 'point' }, vp(), v({ hob: true, pt: 'vname' }, 700), vp(), v({ nm: true }, 900), v({ pt: 'cont' }, 600), vp(), v({ pg: 'signup2', pt: 'vgh' }, 900), vp(), v({ pg: 'gh', pt: 'auth' }, 900),
  { say: 2, pose: 'point' }, vp(), v({ pg: 'dash', pt: 'addnew' }, 900), vp(), v({ menu: true, pt: 'mproject' }, 700), vp(), v({ menu: false, pg: 'new', pt: 'imp-sayt' }, 900), vp(), v({ pg: 'config', pt: 'deploy' }, 900),
  { say: 3, pose: 'explain' }, vp(), v({ pg: 'build', pt: null, S: vcOn }, 2600), v({ pg: 'congrats', pt: 'todash' }, 900),
  { say: 4, pose: 'cheer' }, vp(), v({ pg: 'project', pt: 'dom' }, 900)
];
const S1_END = { pg: 'project', pt: 'dom' };
const S3_SCRIPT = [
  { act: (t) => t.set(MENU2(t.get())), wait: 400 }, { cmd: 'git add .' }, { cmd: 'git commit -m "Change menu"' }, { cmd: 'git push' }, v({ pg: 'deps', pt: null }, 600),
  { say: 0 }, v({ pg: 'site' }, 1200),
  { say: 1, pose: 'explain' }, { cmd: 'git switch -c aloqa' }, { act: (t) => t.set(ALOQA(t.get())), wait: 400 }, { cmd: 'git add .' }, { cmd: 'git commit -m "Add contacts"' }, { cmd: 'git push -u origin aloqa' }, v({ pg: 'deps', pt: 'pv-aloqa' }, 1200),
  { say: 2, pose: 'point' }, vp(), v({ pg: 'site', br: 'aloqa', pt: null }, 1400), v({ pg: 'site', br: null }, 1200),
  { act: (t, x) => { x.vc = Object.assign({}, x.vc, { gh: true }); t.set(gkPrComment(gkPrOpen(t.get(), 'sayt', { head: 'aloqa', base: 'main', title: "Aloqa bo'limi" }), 'sayt', 1, 'vercel', VC_BOT('aloqa'))); }, wait: 900 },
  { say: 3, pose: 'cheer' }
];
const S3V = ({ term, ctx, done }) => {
  const x = done ? { pg: 'deps', gh: true } : vOf(ctx, { pg: 'project' });
  if (x.gh) return <><GTerm hist={term.hist} prompt={gkPrompt(term.S)} typed={term.typed} /><div className="gk-col"><GHub S={term.S} name="sayt" page="pr" v={{ pr: 1 }} /></div></>;
  return <TermV term={term} x={x} />;
};

const SCREENS = gkScreens([
  { id: 'h2', code: 'HOOK', kind: 'guess', log: 'hook-vercel', init: H2_INIT, cmd: 'git push', a: 0,
    view: (term, ph) => <TermV term={term} typed={ph.typed} x={{ pg: 'project' }} /> },
  { id: 's1', code: 'SHOW', kind: 'show', init: W(HOME), final: () => ({ S: vcOn(HOME()), hist: [] }), sceneCls: 'v14-scene', script: S1_SCRIPT,
    view: (term, x, st0) => <Wide term={term} x={st0.done ? S1_END : vOf(x, { pg: 'tab' })} fresh /> },
  { id: 's2', code: 'ACTION', kind: 'hub', log: 'vercel-import', init: W(HOME), page: 'dash', sceneCls: 'v14-scene',
    steps: [
      { pt: 'addnew', do: (id) => (id === 'addnew' ? { v: { menu: true }, ok: true } : null) },
      { pt: 'mproject', do: (id) => (id === 'mproject' ? { page: 'new', v: { menu: false }, ok: true } : null) },
      { pt: 'imp-sayt', do: (id) => (id === 'imp-sayt' ? { page: 'config', ok: true } : null) },
      { pt: 'deploy', do: (id, val, X) => (id === 'deploy' ? { page: 'build', S: vcOn(X.S), ok: true, later: { S: (S) => S, page: 'congrats', ms: 2600 } } : null) }
    ],
    view: (term, h) => <Wide term={term} x={Object.assign({ pg: h.X.page, pt: h.pt }, h.X.v)} on={(id) => h.on(id)} fresh /> },
  { id: 's3', code: 'SHOW', kind: 'show', init: S3_INIT, final: () => ({ S: E2_S(), hist: [] }), script: S3_SCRIPT,
    view: (term, x, st0) => <S3V term={term} ctx={x} done={st0.done} /> },
  { id: 's4', code: 'PREDICT', kind: 'predict', log: 'predict-vercel',
    rounds: [
      { init: H2_INIT, cmd: 'git status', a: 1,
        q: P("Commit qildik, lekin push qilmadik. Vercel'dagi asosiy sayt-chi?", 'Сделали commit, но без push. А основной сайт на Vercel?', "We committed but didn't push. And the main site on Vercel?"),
        opts: [P("O'zi yangilanadi", 'Обновится сам', 'It updates by itself'), P('Eski qoladi', 'Останется старым', 'It stays old'), P("O'chib qoladi", 'Пропадёт', 'It disappears'), P('Preview chiqadi', 'Появится Preview', 'A Preview appears')] },
      { init: () => ({ S: S4_R2(), hist: [] }), cmd: 'git push -u origin rang', a: 2,
        q: P("rang branchini yubordik. Asosiy sayt-chi?", 'Отправили ветку rang. А основной сайт?', 'We pushed the rang branch. And the main site?'),
        opts: [P('Yangi rangga o\'tadi', 'Станет нового цвета', 'It turns the new colour'), P('Qizil xato chiqadi', 'Будет красная ошибка', 'A red error appears'), P("O'zgarmaydi, Preview havolasi chiqadi", 'Не изменится, появится ссылка Preview', "It doesn't change; a Preview link appears"), P("Branch o'chib ketadi", 'Ветка удалится', 'The branch is deleted')] },
      { init: () => ({ S: PR_OPEN(), hist: [] }), a: 0,
        q: P("GitHub'da Merge bosildi. Vercel'dagi asosiy sayt?", 'На GitHub нажали Merge. Основной сайт на Vercel?', 'Merge was clicked on GitHub. The main site on Vercel?'),
        opts: [P("O'zi yangilanadi", 'Обновится сам', 'It updates by itself'), P('Faqat git pull dan keyin', 'Только после git pull', 'Only after git pull'), P('Yangi Import kerak', 'Нужен новый Import', 'A new Import is needed'), P('Preview bo\'lib qoladi', 'Останется Preview', 'It stays a Preview')] }
    ],
    view: (term, ph, R) => (R.key === 'R3' ? <div className="gk-col gk-wide v14-wcol"><VWin x={{ pg: 'deps' }} S={ph.ran ? S4_MERGED : term.S} /></div>
      : <TermV term={term} typed={term.typed !== null ? term.typed : ph.typed} x={{ pg: 'deps' }} />) },
  { id: 's5', code: 'LEVEL-1', kind: 'fill', log: 'vercel-fill', view: (term, f) => <TermV term={term} f={f} x={{ pg: 'deps' }} />,
    rounds: [
      { init: () => gkHist(MENU2(CONN()), ['git add .', 'git commit -m "Change menu"']), sample: 'git push', goal: (res, l, S0, S) => !!locTip(S) && locTip(S) === hubTip(S), why: (l, res) => whyV(l, res, 0) },
      { init: () => ({ S: CONN(), hist: [] }), sample: 'git switch -c rang', goal: (res, l, S0, S) => R_(S).head === 'rang', why: (l, res) => whyV(l, res, 1) },
      { init: () => ({ S: S4_R2(), hist: [] }), sample: 'git push -u origin rang', goal: (res, l, S0, S) => !!vcPreviewOf(S, 'rang'), why: (l, res) => whyV(l, res, 2) }
    ] },
  { id: 's6', code: 'ORDER', kind: 'order', log: 'order-vercel', init: () => gkHist(MENU2(HOME()), ['git add .']), ev: EV6,
    first: '# Vercel: Continue with GitHub',
    cards: ['git push', '# Vercel: Import sayt', 'git commit -m "Change menu"', '# Vercel: Deploy', '# Vercel: Continue with GitHub'],
    goal: (S, lines) => { const i = (k) => lines.indexOf(k); return i('# Vercel: Continue with GitHub') < i('# Vercel: Import sayt') && i('# Vercel: Import sayt') < i('# Vercel: Deploy') && i('git commit -m "Change menu"') < i('git push'); },
    why: (lines) => { const i = (k) => lines.indexOf(k);
      if (i('# Vercel: Import sayt') < i('# Vercel: Continue with GitHub')) return 'importBeforeLogin';
      if (i('# Vercel: Deploy') < i('# Vercel: Import sayt')) return 'deployFirst';
      if (i('git push') < i('git commit -m "Change menu"')) return 'pushBeforeCommit'; return null; },
    side: (term) => <div className="gk-col v14-col"><VWin x={{ pg: term.S.vc ? 'deps' : 'dash' }} S={term.S} small /></div> },
  { id: 's7', code: 'LEVEL-2', kind: 'fix', log: 'fix-vercel', side: (term) => <div className="gk-col v14-col"><VWin x={{ pg: 'deps' }} S={term.S} small /></div>,
    rounds: [
      { init: () => gkHist(MENU2(CONN()), ["# index.html o'zgardi", 'git add .']), lines: ['git commit -m "Change menu"', 'git pull'], bad: 1, sample: 'git push',
        fix: (res, l, S) => locTip(S) === hubTip(S), why: () => 'R1' },
      { init: () => gkHist(RANG(at(CONN(), ['git switch -c rang'])), ["# style.css o'zgardi", 'git add .']), lines: ['git commit -m "Change colour"', 'git push origin main'], bad: 1, sample: 'git push -u origin rang',
        fix: (res, l, S) => !!hubTip(S, 'rang'), why: () => 'R2' },
      { init: () => gkHist(FOOT(at(CONN(), ['git switch -c rang', 'git switch main'])), ["# index.html o'zgardi", 'git add .']), lines: ['git commit -m "Add footer"', 'git push origin rang'], bad: 1, sample: 'git push',
        fix: (res, l, S) => locTip(S) === hubTip(S), why: () => 'R3' }
    ] },
  { id: 's8', code: 'CHECK', kind: 'own', log: 'own-vercel', sample: 'git push -u origin menyu', init: W(CONN),
    actions: CARDS8.map((c) => ({ label: c.label, act: c.act })),
    checks: [
      (S) => { const R = R_(S); return Object.keys(R.br).some((b) => b !== 'main'); },
      (S) => vcDeps(S).some((d) => !d.prod),
      (S) => !!gkPr(S, 'sayt', 1),
      (S) => { const p = gkPr(S, 'sayt', 1); return !!p && p.state === 'merged'; }
    ],
    why: (line, res) => {
      const t = String(line || '').trim();
      if (/^git\s+push\b.*\bmain\s*$/.test(t) && R_(res.S).head !== 'main') return TX.s5.why.pushMain;
      if (res.r && res.r.noUp) return P("Birinchi marta branchni -u origin va nomi bilan yuboring.", 'В первый раз отправь ветку с -u origin и именем.', 'The first time, push the branch with -u origin and its name.');
      const k = whyV(line, res, -1); return k ? (C.s5.why[k] || null) : null;
    },
    store: { key: 'git14', val: (S) => ({ deps: vcDeps(S).length }) }, artifact: { type: 'git-vercel' },
    view: (term, f) => <><GkInTerm term={term} f={f} /><div className="gk-col v14-s8"><PrDesk14 term={term} /><VWin x={{ pg: 'deps', browse: true }} S={term.S} small browse /></div></> },
  { id: 'e2', code: 'ACHIEVEMENT', kind: 'final', view: () => <div className="gk-col gk-wide v14-wcol v14-end"><VWin x={{ pg: 'deps' }} S={E2_S()} /></div> }
]);
