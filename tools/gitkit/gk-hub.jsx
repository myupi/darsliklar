// ── Симулятор github.com (Уроки 10–14), светлая тема ─────────────────────────
// Настоящий аккаунт не нужен: репозиторий, Pages и Pull Request живут в S.hub учебного Git (gk-engine.jsx).
// GHub({ S, name, page, v, on, pt, press }) — page: 'home' | 'new' | 'repo' | 'pages' | 'prnew' | 'pr' | 'site' | 'auth';
//   v — поля формы ({ name, br, dir, title, body, tab, open, confirm, banner, pr }), on(действие, значение) — нажатие,
//   pt — что показывает указатель (data-pt), press — указатель нажимает. Курсор на компьютере, палец на телефоне.
const GH_URL = (S, name) => 'https://github.com/' + ((S.hub && S.hub.user) || GK_USER) + '/' + name + '.git';
const GH_PAGES = (S, name) => ((S.hub && S.hub.user) || GK_USER) + '.github.io/' + name + '/';
const GhLine = ({ d }) => <svg className="gh-ln" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
function GhIco({ k }) {
  const p = {
    cat: <path d="M8 0C3.6 0 0 3.6 0 8c0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4v-1.4c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.4.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.4.1 2 .3c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.7-3.6 3.9.3.3.5.8.5 1.5v2.2c0 .2.1.5.6.4C13.7 14.5 16 11.5 16 8c0-4.4-3.6-8-8-8z" />,
    repo: <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.8c.4 0 .7.3.7.8v12.5c0 .4-.3.7-.7.7h-2.5a.8.8 0 0 1 0-1.5h1.8v-2h-8a1 1 0 0 0-.7 1.7.8.8 0 0 1-1 1.1A2.5 2.5 0 0 1 2 11.5zm10.5-1h-8a1 1 0 0 0-1 1v6.7c.3-.1.6-.2 1-.2h8zM5 12.3v3.5c0 .2.2.3.4.2L7 15l1.6 1c.2.1.4 0 .4-.2v-3.5a.3.3 0 0 0-.3-.3H5.3a.3.3 0 0 0-.3.3z" />,
    dir: <path d="M1.8 1A1.8 1.8 0 0 0 0 2.8v10.4C0 14.2.8 15 1.8 15h12.4c1 0 1.8-.8 1.8-1.8V4.8C16 3.8 15.2 3 14.2 3H7.5a.3.3 0 0 1-.2-.1l-.9-1.2C6.1 1.3 5.6 1 5.1 1z" />,
    file: <path d="M2 1.8C2 .8 2.8 0 3.8 0h6.1c.5 0 .9.2 1.2.5l2.4 2.4c.3.3.5.8.5 1.2v9.1c0 1-.8 1.8-1.8 1.8H3.8C2.8 15 2 14.2 2 13.2zm1.8-.3a.3.3 0 0 0-.3.3v11.4c0 .1.1.3.3.3h8.4c.1 0 .3-.1.3-.3V6h-2.3C9.3 6 8.5 5.2 8.5 4.3V1.5zm6.2.6v2.2c0 .1.1.3.3.3h2.2z" />,
    pr: <path d="M1.5 3.3a2.3 2.3 0 1 1 3 2.1v5.2a2.3 2.3 0 1 1-1.5 0V5.4a2.3 2.3 0 0 1-1.5-2.1zm2.3-.8a.8.8 0 1 0 0 1.5.8.8 0 0 0 0-1.5zm0 9.5a.8.8 0 1 0 0 1.5.8.8 0 0 0 0-1.5zM10.4.3a.4.4 0 0 1 .6.3V2H12c1.2 0 2.3 1 2.3 2.3v6.4a2.3 2.3 0 1 1-1.5 0V4.3c0-.4-.3-.8-.8-.8h-1v1.4a.4.4 0 0 1-.6.2L8 3.1a.4.4 0 0 1 0-.6zm2.3 11.7a.8.8 0 1 0 0 1.5.8.8 0 0 0 0-1.5z" />,
    gear: <path d="M8 0c.4 0 .8 0 1.2.1.4.1.6.4.6.8l.1 1.2c.3.1.6.3.9.5l1.1-.5c.3-.2.7-.1 1 .2.5.6.9 1.2 1.2 1.9.1.4 0 .7-.3.9l-1 .7v1.1l1 .7c.3.2.4.6.3.9-.3.7-.7 1.3-1.2 1.9-.3.3-.7.4-1 .2l-1.1-.5-.9.5-.1 1.2c0 .4-.3.7-.6.8a8 8 0 0 1-2.4 0c-.4-.1-.6-.4-.6-.8L6 12.6c-.3-.1-.6-.3-.9-.5L4 12.6c-.3.2-.7.1-1-.2-.5-.6-.9-1.2-1.2-1.9-.1-.4 0-.7.3-.9l1-.7V7.8l-1-.7c-.3-.2-.4-.6-.3-.9.3-.7.7-1.3 1.2-1.9.3-.3.7-.4 1-.2l1.1.5.9-.5L6.2.9c0-.4.3-.7.6-.8C7.2 0 7.6 0 8 0zm0 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" />,
    copy: <path d="M0 6.8C0 5.8.8 5 1.8 5h1.5a.8.8 0 0 1 0 1.5H1.8a.3.3 0 0 0-.3.3v7.5c0 .1.1.3.3.3h7.5c.1 0 .3-.1.3-.3v-1.5a.8.8 0 0 1 1.5 0v1.5c0 1-.8 1.8-1.8 1.8H1.8C.8 16 0 15.2 0 14.2zM5 1.8C5 .8 5.8 0 6.8 0h7.5c1 0 1.8.8 1.8 1.8v7.5c0 1-.8 1.8-1.8 1.8H6.8c-1 0-1.8-.8-1.8-1.8zm1.8-.3a.3.3 0 0 0-.3.3v7.5c0 .1.1.3.3.3h7.5c.1 0 .3-.1.3-.3V1.8a.3.3 0 0 0-.3-.3z" />,
    ok: <path d="M13.8 3.7a.8.8 0 0 1 0 1.1l-7 7a.8.8 0 0 1-1.1 0l-3.5-3.5a.8.8 0 1 1 1.1-1.1l2.9 3 6.5-6.5a.8.8 0 0 1 1.1 0z" />,
    merged: <path d="M5.5 3.3a2.3 2.3 0 0 1-1.5 2.1v.1A4.5 4.5 0 0 0 8.5 10h.6a2.3 2.3 0 1 1 0 1.5h-.6A6 6 0 0 1 4 9.4v1.2a2.3 2.3 0 1 1-1.5 0V5.4a2.3 2.3 0 1 1 3-2.1zm-2.3.8a.8.8 0 1 0 0-1.5.8.8 0 0 0 0 1.5zm0 9.5a.8.8 0 1 0 0-1.5.8.8 0 0 0 0 1.5zm8.5-2.8a.8.8 0 1 0 1.5 0 .8.8 0 0 0-1.5 0z" />
  }[k];
  return <svg className={'gh-ico gh-ico-' + k} viewBox="0 0 16 16" aria-hidden="true">{p}</svg>;
}
const GH_UI = {
  newRepo: 'New', repos: 'Top repositories', createT: 'Create a new repository', owner: 'Owner', rname: 'Repository name', pub: 'Public', priv: 'Private',
  pubD: 'Anyone on the internet can see this repository.', readme: 'Add a README file', create: 'Create repository', quick: 'Quick setup',
  orPush: '…or push an existing repository from the command line', code: 'Code', prs: 'Pull requests', settings: 'Settings', commits: 'commits', commit1: 'commit',
  pages: 'Pages', build: 'Build and deployment', source: 'Source', fromBr: 'Deploy from a branch', branch: 'Branch', save: 'Save', none: 'None',
  live: 'Your site is live at', building: 'Your site is being built from the', visit: 'Visit site', general: 'General', collab: 'Collaborators', branches: 'Branches',
  recent: 'had recent pushes', compare: 'Compare & pull request', base: 'base:', cmp: 'compare:', title: 'Add a title', desc: 'Add a description', createPr: 'Create pull request',
  open: 'Open', merged: 'Merged', conv: 'Conversation', files: 'Files changed', mergeBtn: 'Merge pull request', confirm: 'Confirm merge', delBr: 'Delete branch',
  wants: 'wants to merge', into: 'into', from: 'from', commented: 'commented', mergedT: 'merged commit', clone: 'Clone', https: 'HTTPS', copied: 'Copied!',
  authT: 'Authorize Git Credential Manager', authD: 'Git Credential Manager by git-ecosystem wants to access your kodi account', authorize: 'Authorize git-ecosystem',
  authOk: 'Authentication Succeeded', authOkD: 'You may now close this tab and return to the application.',
  vsT: "The extension 'GitHub' wants to sign in using GitHub.", allow: 'Allow', cancel: 'Cancel', nf: '404', nfD: "There isn't a GitHub Pages site here.", deployed: 'deployed'
};
// Окно GitHub одно в сцене (колонка gk-wide, 12.12.2026, заказчик: «почему браузер, где он стоит один, такой маленький»):
// занимает всё свободное место колонки, а страница внутри крупнее — масштаб zoom по ширине и высоте места.
function useGhFit() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current; const col = el && el.parentElement;
    if (!el) return undefined;
    if (!col || !col.classList.contains('gk-wide') || typeof ResizeObserver === 'undefined') {
      if (el.classList.contains('gh-fit')) { el.classList.remove('gh-fit'); el.style.zoom = ''; el.style.width = ''; el.style.height = ''; }
      return undefined;
    }
    el.classList.add('gh-fit');
    const fit = () => {
      const W = col.clientWidth; let H = col.clientHeight; if (!W || !H) return;
      const gap = parseFloat(getComputedStyle(col).rowGap) || 0;
      Array.prototype.forEach.call(col.children, (c) => { if (c !== el) H -= c.getBoundingClientRect().height + gap; });
      const z = Math.max(1, Math.min(W / 660, H / 380, 1.5));
      el.style.zoom = String(z); el.style.width = (W / z) + 'px'; el.style.height = Math.max(200, H / z) + 'px';
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(col);
    return () => ro.disconnect();
  });
  return ref;
}
function GHub({ S, name, page, v, on, pt, press, dis }) {
  const pick = usePick();
  const tr = useGkTr();
  const lang = pick({ uz: 'uz', ru: 'ru', en: 'en' });
  const box = useRef(null);
  const fr = useGhFit();
  const V = v || {};
  const user = (S.hub && S.hub.user) || GK_USER;
  const h = name ? gkHubRepo(S, name) : null;
  useLayoutEffect(() => {
    const b = box.current; if (!b || !pt) return;
    const el = b.querySelector('[data-pt="' + pt + '"]'); if (!el) return;
    const br = b.getBoundingClientRect(); const er = el.getBoundingClientRect();
    if (er.top < br.top + 8 || er.bottom > br.bottom - 8) b.scrollTop += er.top - br.top - b.clientHeight / 3;
  }, [pt, page]);
  const Bt = ({ id, cls, children, val, kind }) => (
    <button type="button" className={(kind === 'a' ? 'gh-a' : 'gh-btn') + (cls ? ' ' + cls : '') + (pt === id ? ' gk-pt' + (press ? ' is-press' : '') : '')} data-pt={id} disabled={dis} onClick={() => on && on(id, val)}>
      {children}{pt === id ? <i className="gk-ptr" aria-hidden="true" /> : null}
    </button>
  );
  const addr = page === 'auth' ? 'github.com/login/oauth/authorize' : page === 'authok' ? '127.0.0.1:52186' : page === 'site' ? GH_PAGES(S, name) : page === 'home' || page === 'new' ? 'github.com' + (page === 'new' ? '/new' : '') : 'github.com/' + user + '/' + name + (page === 'pages' ? '/settings/pages' : page === 'prnew' ? '/compare' : page === 'pr' ? '/pull/' + (V.pr || 1) : '');
  const tip = name ? gkHubTip(S, name, V.view || 'main') : null;
  const files = name ? gkHubFiles(S, name, V.view || 'main') : {};
  const nC = name ? gkHubCount(S, name, V.view || 'main') : 0;
  const tree = (() => { const top = {}; Object.keys(files).forEach((p) => { const k = p.split('/'); top[k[0]] = k.length > 1 ? 'd' : 'f'; }); return Object.keys(top).sort((a, b) => (top[a] === top[b] ? (a < b ? -1 : 1) : top[a] === 'd' ? -1 : 1)).map((k) => ({ k, t: top[k] })); })();
  const head = (
    <div className="gh-top">
      <span className="gh-hb"><GhLine d="M2 4h12M2 8h12M2 12h12" /></span>
      <GhIco k="cat" />
      {page === 'auth' || page === 'authok' ? <span className="gh-crumb" /> : name && page !== 'home' && page !== 'new' ? <span className="gh-crumb"><b>{user}</b> / <b>{name}</b></span> : <span className="gh-crumb"><b>Dashboard</b></span>}
      <span className="gh-hs"><GhLine d="M10.5 10.5L14 14M11.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0z" /><span>Type <kbd>/</kbd> to search</span></span>
      <span className="gh-hb"><GhLine d="M8 3v10M3 8h10" /></span>
      <span className="gh-hb"><GhLine d="M4 11V7a4 4 0 0 1 8 0v4l1.2 1.2H2.8zM6.5 14a1.5 1.5 0 0 0 3 0" /></span>
      <span className="gh-av" aria-hidden="true">K</span>
    </div>
  );
  const tabs = h ? (
    <div className="gh-tabs">
      <Bt id="tab-code" cls={'gh-tab' + (page === 'repo' ? ' is-on' : '')}><GhIco k="file" />{GH_UI.code}</Bt>
      <Bt id="tab-pr" cls={'gh-tab' + (page === 'pr' || page === 'prnew' ? ' is-on' : '')}><GhIco k="pr" />{GH_UI.prs}{(h.prs || []).filter((p) => p.state === 'open').length ? <em className="gh-cnt">{(h.prs || []).filter((p) => p.state === 'open').length}</em> : null}</Bt>
      <Bt id="tab-settings" cls={'gh-tab' + (page === 'pages' ? ' is-on' : '')}><GhIco k="gear" />{GH_UI.settings}</Bt>
    </div>
  ) : null;
  let body = null;
  if (page === 'home') {
    body = (
      <div className="gh-dash">
        <div className="gh-dash-l">
          <div className="gh-row gh-between"><b className="gh-h3">{GH_UI.repos}</b><Bt id="new" cls="gh-green gh-sm"><GhIco k="repo" />{GH_UI.newRepo}</Bt></div>
          {Object.keys((S.hub && S.hub.repos) || {}).length
            ? <ul className="gh-list">{Object.keys(S.hub.repos).map((r) => <li key={r}><span className="gh-av sm">K</span>{user} / {r}</li>)}</ul>
            : <span className="gh-muted">Create your first project. Ready to start building? Create a repository for a new idea.</span>}
        </div>
        <div className="gh-dash-c">
          <b className="gh-h3">Home</b>
          <div className="gh-box gh-white"><b>Start writing code</b><span className="gh-muted">Start a new repository</span></div>
        </div>
      </div>
    );
  } else if (page === 'new') {
    body = (
      <div className="gh-pad">
        <b className="gh-h2">{GH_UI.createT}</b>
        <div className="gh-form">
          <label className="gh-lab"><span>{GH_UI.owner} <em className="gh-req">*</em></span><span className="gh-own"><span className="gh-av sm">K</span>{user}</span></label>
          <span className="gh-slash">/</span>
          <label className={'gh-lab gh-grow' + (pt === 'name' ? ' gk-pt' : '')} data-pt="name"><span>{GH_UI.rname} <em className="gh-req">*</em></span>
            {on ? <input className="gh-in" value={V.name || ''} disabled={dis} onChange={(e) => on('name', e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') on('create'); }} spellCheck="false" autoCapitalize="off" autoComplete="off" /> : <span className="gh-in">{V.name || ''}</span>}
            {pt === 'name' ? <i className="gk-ptr" aria-hidden="true" /> : null}
          </label>
        </div>
        <div className="gh-radio is-on"><i />{GH_UI.pub}<span className="gh-muted"> · {GH_UI.pubD}</span></div>
        <div className="gh-radio"><i />{GH_UI.priv}</div>
        <div className="gh-check"><i />{GH_UI.readme}</div>
        <Bt id="create" cls="gh-green">{GH_UI.create}</Bt>
      </div>
    );
  } else if (page === 'repo' && h && !tip) {
    body = (
      <div className="gh-pad">
        <div className="gh-box">
          <b className="gh-h3">{GH_UI.quick}</b>
          <div className="gh-url"><em>{GH_UI.https}</em><code>{GH_URL(S, name)}</code><Bt id="copy" cls="gh-ib"><GhIco k={V.copied ? 'ok' : 'copy'} /></Bt></div>
          <span className="gh-muted gh-sm2">{GH_UI.orPush}</span>
          <pre className="gh-pre">{'git remote add origin ' + GH_URL(S, name) + '\ngit branch -M main\ngit push -u origin main'}</pre>
        </div>
      </div>
    );
  } else if (page === 'repo' && h) {
    const last = h.commits[tip];
    body = (
      <div className="gh-pad">
        {V.banner ? <div className="gh-banner"><span><b>{V.banner}</b> {GH_UI.recent}</span><Bt id="compare" cls="gh-green gh-sm">{GH_UI.compare}</Bt></div> : null}
        <div className="gh-row">
          <span className="gh-chip"><GhIco k="pr" />{V.view || 'main'} ▾</span>
          <span className="gh-grow" />
          <Bt id="code" cls="gh-green gh-sm"><GhIco k="file" />{GH_UI.code} ▾</Bt>
        </div>
        {V.open ? (
          <div className="gh-drop"><b>{GH_UI.clone}</b><em className="gh-u">{GH_UI.https}</em><div className="gh-url"><code>{GH_URL(S, name)}</code><Bt id="copy" cls="gh-ib"><GhIco k={V.copied ? 'ok' : 'copy'} /></Bt></div></div>
        ) : null}
        <div className="gh-files">
          <div className="gh-fhead"><span className="gh-av sm">K</span><b>{user}</b><span className={'gh-msg' + (V.flash ? ' is-new' : '')}>{last ? last.msg : ''}</span><span className="gh-grow" /><span className="gh-muted"><GhIco k="file" />{nC} {nC === 1 ? GH_UI.commit1 : GH_UI.commits}</span></div>
          {tree.map((x) => <div key={x.k} className="gh-frow"><GhIco k={x.t === 'd' ? 'dir' : 'file'} /><span>{x.k}</span></div>)}
        </div>
        {h.pages && h.pages.state === 'live' ? <div className="gh-about"><b>{GH_UI.pages}</b><span className="gh-link">{GH_PAGES(S, name)}</span></div> : null}
      </div>
    );
  } else if (page === 'pages' && h) {
    const pg = h.pages;
    body = (
      <div className="gh-set">
        <div className="gh-side">
          <span>{GH_UI.general}</span><span>{GH_UI.collab}</span><span>{GH_UI.branches}</span>
          <Bt id="menu-pages" cls={'gh-side-i' + (V.inPages ? ' is-on' : '')} kind="a">{GH_UI.pages}</Bt>
        </div>
        <div className="gh-pad">
          {V.inPages ? <>
            <b className="gh-h2">GitHub {GH_UI.pages}</b>
            {pg ? <div className={'gh-live' + (pg.state === 'live' ? ' is-live' : '')}>
              {pg.state === 'live' ? <><i className="gh-dot is-ok"><GhIco k="ok" /></i><span>{GH_UI.live} <Bt id="visit" kind="a" cls="gh-link">{'https://' + GH_PAGES(S, name)}</Bt></span></> : <><i className="gh-dot" /><span>{GH_UI.building} <b>{pg.br}</b></span></>}
            </div> : null}
            <b className="gh-h3">{GH_UI.build}</b>
            <span className="gh-lab2">{GH_UI.source}</span><span className="gh-sel">{GH_UI.fromBr} ▾</span>
            <span className="gh-lab2">{GH_UI.branch}</span>
            <div className="gh-row gh-wrap">
              <span className="gh-pick">
                {['None', 'main'].map((b) => <Bt key={b} id={'br-' + b} val={b} cls={'gh-opt' + ((V.br || 'None') === b ? ' is-on' : '')}>{b === 'None' ? GH_UI.none : b}</Bt>)}
              </span>
              <span className="gh-pick">
                {['/', '/docs'].map((d) => <Bt key={d} id={'dir-' + (d === '/' ? 'root' : 'docs')} val={d} cls={'gh-opt' + ((V.dir || '/') === d ? ' is-on' : '')}>{d === '/' ? '/ (root)' : '/docs'}</Bt>)}
              </span>
              <Bt id="save" cls="gh-sm">{GH_UI.save}</Bt>
            </div>
          </> : <span className="gh-muted">{GH_UI.general}</span>}
        </div>
      </div>
    );
  } else if (page === 'prnew' && h) {
    body = (
      <div className="gh-pad">
        <b className="gh-h2">Open a pull request</b>
        <div className="gh-row gh-wrap"><span className="gh-chip">{GH_UI.base} main</span><span className="gh-arr">←</span><span className="gh-chip">{GH_UI.cmp} {V.head}</span></div>
        <label className={'gh-lab' + (pt === 'title' ? ' gk-pt' : '')} data-pt="title">{GH_UI.title}
          {on ? <input className="gh-in" value={V.title || ''} disabled={dis} onChange={(e) => on('title', e.target.value)} spellCheck="false" autoComplete="off" /> : <span className="gh-in">{gkTrType(V.title || '', lang)}</span>}
          {pt === 'title' ? <i className="gk-ptr" aria-hidden="true" /> : null}
        </label>
        <span className="gh-in gh-ta">{tr(V.body) || <span className="gh-muted">{GH_UI.desc}</span>}</span>
        <Bt id="create-pr" cls="gh-green">{GH_UI.createPr}</Bt>
      </div>
    );
  } else if (page === 'pr' && h) {
    const p = gkPr(S, name, V.pr || 1);
    if (p) {
      const cms = gkPrCommits(S, name, p.n); const df = gkPrDiff(S, name, p.n);
      const tab = V.tab || 'conv';
      body = (
        <div className="gh-pad">
          <b className="gh-h2">{tr(p.title)} <span className="gh-muted">#{p.n}</span></b>
          <div className="gh-row gh-wrap"><span className={'gh-state' + (p.state === 'merged' ? ' is-merged' : '')}><GhIco k={p.state === 'merged' ? 'merged' : 'pr'} />{p.state === 'merged' ? GH_UI.merged : GH_UI.open}</span><span className="gh-muted gh-sm2"><b>{user}</b> {p.state === 'merged' ? GH_UI.mergedT : GH_UI.wants} {GH_UI.into} <code>{p.base}</code> {GH_UI.from} <code>{p.head}</code></span></div>
          <div className="gh-tabs gh-tabs2">
            <Bt id="tab-conv" cls={'gh-tab' + (tab === 'conv' ? ' is-on' : '')}>{GH_UI.conv}</Bt>
            <Bt id="tab-commits" cls={'gh-tab' + (tab === 'commits' ? ' is-on' : '')}>{GH_UI.commits[0].toUpperCase() + GH_UI.commits.slice(1)}<em className="gh-cnt">{cms.length}</em></Bt>
            <Bt id="tab-files" cls={'gh-tab' + (tab === 'files' ? ' is-on' : '')}>{GH_UI.files}<em className="gh-cnt">{df.length}</em></Bt>
          </div>
          {tab === 'files' ? df.map((f) => (
            <div key={f.p} className="gh-diff"><b>{f.p}</b>{f.rows.map((r, i) => <div key={i} className={'gh-dl is-' + (r.k === '+' ? 'add' : 'del')}>{r.k + ' ' + tr(r.t)}</div>)}</div>
          )) : tab === 'commits' ? <ul className="gh-list">{cms.map((c) => <li key={c.id}><GhIco k="file" />{c.msg}<span className="gh-muted gh-mono">{c.id}</span></li>)}</ul> : (
            <div className="gh-feed">
              {p.body ? <div className="gh-cm"><span className="gh-av sm">K</span><div><b>{user}</b> <span className="gh-muted">{GH_UI.commented}</span><p>{tr(p.body)}</p></div></div> : null}
              {cms.map((c) => <div key={c.id} className="gh-ev"><GhIco k="file" /><span>{c.msg}</span></div>)}
              {p.comments.map((c, i) => <div key={i} className="gh-cm"><span className="gh-av sm is-r">{c.who[0]}</span><div><b>{c.who}</b> <span className="gh-muted">{GH_UI.commented}</span><p>{pick(c.text)}</p></div></div>)}
              {p.state === 'open' ? (
                <div className="gh-mbox"><i className="gh-dot is-ok"><GhIco k="ok" /></i><span>This branch has no conflicts with the base branch</span>
                  {V.confirm ? <Bt id="confirm" cls="gh-green gh-sm">{GH_UI.confirm}</Bt> : <Bt id="merge" cls="gh-green gh-sm">{GH_UI.mergeBtn}</Bt>}</div>
              ) : (
                <div className="gh-mbox is-merged"><GhIco k="merged" /><span>Pull request successfully merged and closed</span>{!p.deleted ? <Bt id="delete-branch" cls="gh-sm">{GH_UI.delBr}</Bt> : null}</div>
              )}
            </div>
          )}
        </div>
      );
    }
  } else if (page === 'authok') {
    body = (
      <div className="gh-pad gh-auth">
        <GhIco k="cat" />
        <b className="gh-h2">{GH_UI.authOk}</b>
        <span className="gh-muted">{GH_UI.authOkD}</span>
      </div>
    );
  } else if (page === 'auth') {
    body = (
      <div className="gh-pad gh-auth">
        <GhIco k="cat" />
        <b className="gh-h2">{GH_UI.authT}</b>
        <span className="gh-muted">{GH_UI.authD}</span>
        <Bt id="authorize" cls="gh-green">{GH_UI.authorize}</Bt>
      </div>
    );
  }
  if (page === 'site') return <GPagesSite S={S} name={name} />;
  return (
    <div className="gh-frame" translate="no" ref={fr}>
      <div className="gh-chrome"><span className="gh-tabn"><GhIco k="cat" />GitHub</span><span className="gh-addr">{addr}</span></div>
      <div className="gh-body" ref={box}>
        {head}
        {page !== 'home' && page !== 'new' && page !== 'auth' && page !== 'authok' ? tabs : null}
        {body}
      </div>
    </div>
  );
}
// окно VS Code «войти через GitHub» (первый push)
function GVsSign({ on, pt, press }) {
  return (
    <div className="gh-vs">
      <span className="gh-vs-i">i</span>
      <span>{GH_UI.vsT}</span>
      <span className="gh-row"><button type="button" className={'gh-btn gh-blue gh-sm' + (pt === 'allow' ? ' gk-pt' + (press ? ' is-press' : '') : '')} data-pt="allow" onClick={() => on && on('allow')}>{GH_UI.allow}{pt === 'allow' ? <i className="gk-ptr" aria-hidden="true" /> : null}</button><span className="gh-btn gh-sm">{GH_UI.cancel}</span></span>
    </div>
  );
}
// Шаги показа на GitHub (GkShow script): ctx.hub = { page, v, pt, press, vs }
const ghSet = (o, wait) => ({ act: (t, ctx) => {
  const h = ctx.hub || {};
  ctx.hub = Object.assign({}, h, o.page ? { page: o.page } : {}, 'vs' in o ? { vs: o.vs } : {}, 'gcm' in o ? { gcm: o.gcm } : {}, 'typing' in o ? { typing: o.typing } : {}, { v: Object.assign({}, h.v, o.v || {}), pt: 'pt' in o ? o.pt : h.pt, press: !!o.press });
  if (o.S) t.set(o.S(t.get()));
}, wait: wait || 500 });
const ghClick = (pt, after, wait) => [ghSet({ pt: pt }, 800), ghSet({ pt: pt, press: true }, 450), ghSet(Object.assign({ pt: null }, after || {}), wait || 600)];
const ghType = (pt, field, text) => { const out = [ghSet({ pt: pt }, 500)]; const n = Math.min(4, text.length); for (let k = 1; k <= n; k += 1) out.push(ghSet({ pt: pt, v: { [field]: text.slice(0, Math.round(text.length * k / n)) } }, 220)); out.push(ghSet({ pt: null }, 300)); return out; };
const ghOf = (ctx, d) => Object.assign({ page: 'home', v: {} }, d || {}, (ctx && ctx.hub) || {});
// значок сборки Pages: жёлтый — собирается, зелёный — сайт работает; auto — сам заканчивает сборку через ~2,5 с
function GPagesBadge({ term, name, auto, lab }) {
  const pick = usePick();
  const h = gkHubRepo(term.S, name || 'sayt'); const pg = h && h.pages;
  useEffect(() => {
    if (!auto || !pg || pg.state !== 'building') return undefined;
    const t = setTimeout(() => term.set(gkPagesTick(term.get(), name || 'sayt')), reduceMotion() ? 600 : 2500);
    return () => clearTimeout(t);
  }, [auto, pg && pg.state, pg && pg.next]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!pg) return null;
  const live = pg.state === 'live';
  return <div className={'gh-live gh-badge' + (live ? ' is-live' : '')}><i className={'gh-dot' + (live ? ' is-ok' : '')}>{live ? <GhIco k="ok" /> : null}</i><span>{pick(live ? lab.live : lab.building)}</span>{live ? <span className="gh-link">{'https://' + GH_PAGES(term.S, name || 'sayt')}</span> : null}</div>;
}
// Сайт по адресу Pages: что отдаёт сервер (регистр букв важен) или 404
function GPagesSite({ S, name, cls, h }) {
  const pf = gkPagesFiles(S, name || 'sayt');
  if (pf) return <GPage files={pf} url={GH_PAGES(S, name || 'sayt')} ci={false} cls={cls} h={h} />;
  return (
    <div className={'gh-frame gh-sitef' + (cls ? ' ' + cls : '')} translate="no"><div className="gh-chrome"><span className="gh-tabn">404</span><span className="gh-addr">{GH_PAGES(S, name || 'sayt')}</span></div>
      <div className="gh-404"><b>{GH_UI.nf}</b><span>{GH_UI.nfD}</span></div></div>
  );
}
// Короткий список файлов репозитория на GitHub (без всей страницы)
function GHubFiles({ S, name, hl, title }) {
  const files = gkHubFiles(S, name || 'sayt');
  const list = Object.keys(files).sort();
  return (
    <div className="gh-frame gh-fbox" translate="no">
      <div className="gh-fhead"><GhIco k="cat" /><b>{title || ('kodi / ' + (name || 'sayt'))}</b></div>
      {list.map((k) => <div key={k} className={'gh-frow' + (hl && hl.indexOf(k) >= 0 ? ' is-hl' : '')}><GhIco k="file" /><span>{k}</span></div>)}
    </div>
  );
}
