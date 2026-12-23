// =============================================================================
// НАБОР УРОКА 29: проводник VS Code с корнем проекта, терминал, Source Control, github.com и vercel.com (классы gh-* и
// v14-* — из курса Git: gk-hub.css и lessons/u14.css), телефон друга (чат, страница ошибки Chrome, 404 Vercel, сайт).
// Курсор показа (tools/mysh) ездит по [data-v]; вещи урока не нажимает — делает их действие сам (f).
// =============================================================================
const SPD = { n: { mv: 750, gap: 320 }, f: { mv: 420, gap: 180 } };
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
  const one = (a, s, done, f) => {
    let t = 150;
    const L = mark(a);
    if (L) {
      // Цель ниже видимой части окна (страница окна крупнее) — окно само прокручивается к ней.
      // Меряется в момент шага: страница могла перестроиться (раскрылись настройки) уже после вызова.
      if (L.el.closest('.v14-new, .gh-body')) {
        later(t, () => {
          const el = L.el.isConnected ? L.el : root.current && root.current.querySelector(L.sel);
          const sc = el && el.closest('.v14-new, .gh-body');
          if (!sc) return;
          const ra = sc.getBoundingClientRect(), rb = el.getBoundingClientRect();
          if (rb.bottom > ra.bottom - 8) sc.scrollTop += (rb.bottom - ra.bottom + 28) / (sc.currentCSSZoom || 1);
        });
        t += 450;
      }
      later(t, () => M.go(L.sel, 0.5, 0.55, { hand: true })); t += s.mv;
      later(t, () => { M.click(); if (f) { f(); return; } const el = L.el && L.el.isConnected ? L.el : root.current && root.current.querySelector(L.sel); if (el) el.click(); }); t += s.gap + 500;
    } else if (f) later(t, f);
    later(t, done);
  };
  // acts: 'S:css' | 'B:текст' | { a, f } — f вместо щелчка; { w: мс } — пауза; { d: () => … } — действие без курсора.
  const run = (acts, after, fast) => {
    const s = fast ? SPD.f : SPD.n;
    const step = (k) => {
      if (k >= acts.length) { M.hide(); if (after) after(); return; }
      const a = acts[k];
      if (a && a.w != null) { later(a.w, () => step(k + 1)); return; }
      if (a && a.d) { a.d(); later(80, () => step(k + 1)); return; }
      if (typeof a === 'object') { one(a.a, s, () => step(k + 1), a.f); return; }
      one(a, s, () => step(k + 1));
    };
    step(0);
  };
  return { later, run };
}
// Время действия курсора (для пауз между репликами).
const actMs = (n, fast) => n * (150 + (fast ? SPD.f : SPD.n).mv + (fast ? SPD.f : SPD.n).gap + 500);

// ── Проводник VS Code: корень проекта ─────────────────────────────────────────
// o: { has: имена, что есть (dist, vercel.json…), open: раскрытые папки, ign: Git не видит (бледные), u: Git видит новые
// (зелёные с U), hl, add, sizes: { node_modules: '150 MB' }, pick: S4 — { on: [], bad, onPick } }
function R29Files({ o }) {
  const x = o || {};
  const has = (n) => (x.has ? x.has.indexOf(n) >= 0 : true);
  const rows = [];
  const add = (n, d, dir, kids, p) => {
    rows.push({ n, d, dir, p });
    if (dir && kids && (x.open || []).indexOf(p) >= 0) kids.forEach((k) => add(k.n, d + 1, !!k.dir, k.kids, p + '/' + k.n));
  };
  ROOT_DIRS.filter(has).forEach((n) => add(n, 0, true, n === 'dist' ? DIST_KIDS : n === 'src' ? SRC_KIDS : null, n));
  ROOT_FILES.concat(['vercel.json']).filter((n) => (n === 'vercel.json' ? has(n) && x.has : has(n))).sort((a, b) => (a.toLowerCase() < b.toLowerCase() ? -1 : 1)).forEach((n) => add(n, 0, false, null, n));
  const on = (k) => (x[k] || []);
  const pk = x.pick;
  return (
    <div className={'rx-files r29-files' + (pk ? ' is-pick' : '')} translate="no">
      <div className="rx-files-h">EXPLORER</div>
      <div className="rx-files-p">KODI-RUN</div>
      {rows.map((r) => {
        const top = r.d === 0;
        const ign = on('ign').indexOf(r.p.split('/')[0]) >= 0 && top;
        const u = !ign && on('u').indexOf(r.p.split('/')[0]) >= 0;
        const k = (r.dir ? 'rx-fdir' : 'rx-ffile') + (ign ? ' is-ign' : '') + (u ? ' is-u' : '') + (on('hl').indexOf(r.p) >= 0 ? ' is-hl' : '') + (on('add').indexOf(r.p) >= 0 ? ' is-add' : '');
        const ico = r.dir ? <i className={'rx-fchev' + ((x.open || []).indexOf(r.p) >= 0 ? '' : ' is-shut')} /> : <i className={'rx-ext r29-ext' + (/\.jsx?$/.test(r.n) ? ' is-jsx' : /\.css$/.test(r.n) ? ' is-css' : /\.json$/.test(r.n) ? ' is-json' : ' is-txt')} />;
        const tail = <>{x.sizes && x.sizes[r.p] ? <em className="r29-size">{x.sizes[r.p]}</em> : null}{u ? <b className="r29-u">U</b> : null}</>;
        if (pk && top) {
          const sel = pk.on.indexOf(r.n) >= 0;
          return (
            <button key={r.p} type="button" data-v={'pk-' + r.n} className={k + ' r29-pk' + (sel ? ' is-sel' : '') + (pk.bad === r.n ? ' is-bad' : '')} style={{ '--d': r.d }} disabled={!pk.can} onClick={() => pk.onPick(r.n)}>
              <span className="r29-box" aria-hidden="true">{sel ? <svg viewBox="0 0 12 12"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}</span>
              {ico}<span className="r29-fn">{r.n}</span>{tail}
            </button>
          );
        }
        return <div key={r.p} data-v={'f-' + r.p} className={k} style={{ '--d': r.d }}>{ico}<span className="r29-fn">{r.n}</span>{tail}</div>;
      })}
    </div>
  );
}
// Терминал VS Code (Git Bash): строки { p, t, c }. Новые строки проявляются по одной (как вывод команды).
function R29Term({ lines, cls }) {
  const body = useRef(null);
  const seen = useRef(lines.length);
  const from = seen.current;
  useEffect(() => { seen.current = lines.length; const el = body.current; if (el) el.scrollTop = el.scrollHeight; }, [lines.length]);
  const ico = <svg viewBox="0 0 16 16" className="r9-term-ico" aria-hidden="true"><path d="M2 3l5 5-5 5M8 13h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  return (
    <div className={'r9-term r22-term r29-term' + (cls ? ' ' + cls : '')} translate="no">
      <div className="r9-term-h"><span className="r9-term-lab">TERMINAL</span><div className="r9-term-tabs"><span className="r9-term-tab is-on">{ico}bash</span></div></div>
      <div className="r9-term-body" ref={body}>
        {lines.map((l, i) => <div key={i} className={'r9-tl' + (l.c ? ' is-' + l.c : '') + (i >= from ? ' r29-new' : '')} style={i >= from ? { animationDelay: Math.min(1600, (i - from) * 55) + 'ms' } : null}>{l.p ? <span className="r9-tp">{l.p}</span> : null}{l.t || ' '}</div>)}
        {lines.length ? null : <div className="r9-tl"><span className="r9-tp">{PROMPT}</span> <i className="r29-caret" aria-hidden="true" /></div>}
      </div>
    </div>
  );
}
// Терминал по фазам: [[фаза, команда, вывод]] — строки тех шагов, до которых дошёл показ.
const termAt = (ph, list, pre) => (pre || []).concat(...list.filter((x) => ph >= x[0]).map((x) => [cmd(x[1])].concat(x[2] || [])));
// Source Control VS Code: число изменений и файлы с U.
function R29Scm({ n, files }) {
  return (
    <div className="rx-files r29-scm" translate="no">
      <div className="rx-files-h">SOURCE CONTROL</div>
      <div className="rx-files-p r29-scm-h">Changes<b key={n} className={'r29-scm-n' + (n > 100 ? ' is-many' : '')}>{n > 999 ? Math.floor(n / 1000) + ' ' + String(n % 1000).padStart(3, '0') : n}</b></div>
      {files.map((f) => <div key={f} className="rx-ffile is-u" style={{ '--d': 0 }}><i className="rx-ext r29-ext is-txt" /><span className="r29-fn">{f}</span><b className="r29-u">U</b></div>)}
      {n > files.length ? <div className="rx-ffile r29-more" style={{ '--d': 0 }}>… {n - files.length}</div> : null}
    </div>
  );
}

// ── github.com ───────────────────────────────────────────────────────────────
function R29Gi({ k }) {
  const p = {
    cat: <path d="M8 0C3.6 0 0 3.6 0 8c0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4v-1.4c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.4.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.4.1 2 .3c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.7-3.6 3.9.3.3.5.8.5 1.5v2.2c0 .2.1.5.6.4C13.7 14.5 16 11.5 16 8c0-4.4-3.6-8-8-8z" />,
    dir: <path d="M1.8 1A1.8 1.8 0 0 0 0 2.8v10.4C0 14.2.8 15 1.8 15h12.4c1 0 1.8-.8 1.8-1.8V4.8C16 3.8 15.2 3 14.2 3H7.5a.3.3 0 0 1-.2-.1l-.9-1.2C6.1 1.3 5.6 1 5.1 1z" />,
    file: <path d="M2 1.8C2 .8 2.8 0 3.8 0h6.1c.5 0 .9.2 1.2.5l2.4 2.4c.3.3.5.8.5 1.2v9.1c0 1-.8 1.8-1.8 1.8H3.8C2.8 15 2 14.2 2 13.2zm1.8-.3a.3.3 0 0 0-.3.3v11.4c0 .1.1.3.3.3h8.4c.1 0 .3-.1.3-.3V6h-2.3C9.3 6 8.5 5.2 8.5 4.3V1.5zm6.2.6v2.2c0 .1.1.3.3.3h2.2z" />
  }[k];
  return <svg className={'gh-ico gh-ico-' + k} viewBox="0 0 16 16" aria-hidden="true">{p}</svg>;
}
const GH_FILES = (v2) => ['public', 'src', '.gitignore', '.oxlintrc.json', 'README.md', 'index.html', 'package-lock.json', 'package.json'].concat(v2 ? ['vercel.json'] : [], ['vite.config.js']);
// Окно github.com: pg — 'new' (имя nm печатается), 'empty' (Quick setup), 'repo' (файлы; v2 — после второго push).
function R29Hub({ pg, nm, v2, fit }) {
  const zr = useWinZoom(fit, 430);
  const addr = pg === 'new' ? 'github.com/new' : 'github.com/kodi/kodi-run';
  let body = null;
  if (pg === 'new') body = (
    <div className="gh-pad">
      <b className="gh-h2">Create a new repository</b>
      <div className="gh-form">
        <label className="gh-lab"><span>Owner <em className="gh-req">*</em></span><span className="gh-own"><span className="gh-av sm">K</span>kodi</span></label>
        <span className="gh-slash">/</span>
        <label className="gh-lab gh-grow"><span>Repository name <em className="gh-req">*</em></span><span className="gh-in" data-v="gh-name">{nm ? <R29Typed text="kodi-run" /> : ''}</span></label>
      </div>
      <div className="gh-radio is-on"><i />Public<span className="gh-muted"> · Anyone on the internet can see this repository.</span></div>
      <div className="gh-radio"><i />Private</div>
      <button type="button" tabIndex={-1} className="gh-btn gh-green" data-v="gh-create">Create repository</button>
    </div>
  );
  else if (pg === 'empty') body = (
    <div className="gh-pad">
      <div className="gh-box">
        <b className="gh-h3">Quick setup</b>
        <div className="gh-url"><em>HTTPS</em><code>{GH_GIT}</code></div>
        <span className="gh-muted gh-sm2">…or push an existing repository from the command line</span>
        <pre className="gh-pre">{'git remote add origin ' + GH_GIT + '\ngit branch -M main\ngit push -u origin main'}</pre>
      </div>
    </div>
  );
  else body = (
    <div className="gh-pad">
      <div className="gh-row"><span className="gh-chip">main ▾</span><span className="gh-grow" /><span className="gh-btn gh-green gh-sm">Code ▾</span></div>
      <div className="gh-files">
        <div className="gh-fhead"><span className="gh-av sm">K</span><b>kodi</b><span className={'gh-msg' + (v2 ? ' is-new' : '')}>{v2 ? 'vercel.json' : 'Kodi Run sayti'}</span><span className="gh-grow" /><span className="gh-muted">{v2 ? '2 commits' : '1 commit'}</span></div>
        {GH_FILES(v2).map((f) => <div key={f} className="gh-frow"><R29Gi k={f === 'public' || f === 'src' ? 'dir' : 'file'} /><span>{f}</span></div>)}
      </div>
    </div>
  );
  return (
    <div className="gh-frame r29-win" translate="no">
      <div className="gh-chrome"><span className="gh-tabn"><R29Gi k="cat" />GitHub</span><span className="gh-addr">{addr}</span></div>
      <div className="gh-top"><R29Gi k="cat" /><span className="gh-crumb">{pg === 'new' ? <b>New repository</b> : <><b>kodi</b> / <b>kodi-run</b></>}</span><span className="gh-av">K</span></div>
      <div className="gh-body" ref={zr}>{body}</div>
    </div>
  );
}
function R29Typed({ text, ms }) {
  const [n, setN] = useState(reduceMotion() ? text.length : 0);
  useEffect(() => { if (n >= text.length) return undefined; const t = setTimeout(() => setN(n + 1), (ms || 70) * ms1()); return () => clearTimeout(t); }, [n, text]); // eslint-disable-line react-hooks/exhaustive-deps
  return <>{text.slice(0, n)}{n < text.length ? <i className="v14-caret" aria-hidden="true" /> : null}</>;
}

// Окно крупнее (19.12.2026, заказчик: «Все пять»): если окно GitHub или Vercel шире своей страницы, страница увеличивается
// целиком (zoom), как окна в уроках Git 10 и 14 (useGhFit). base — ширина, под которую свёрстана страница окна.
function useWinZoom(on, base) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!on || typeof ResizeObserver === 'undefined') { el.style.zoom = ''; return undefined; }
    const win = el.parentElement;
    const fit = () => { const W = win.clientWidth; if (!W) return; const z = Math.max(1, Math.min(W / base, 1.5)); el.style.zoom = z > 1.02 ? String(Math.round(z * 100) / 100) : ''; };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(win);
    return () => ro.disconnect();
  });
  return ref;
}

// ── vercel.com ───────────────────────────────────────────────────────────────
const VLogo = () => <svg className="v14-logo" viewBox="0 0 76 65" aria-hidden="true"><path d="M37.5 0L75 65H0z" /></svg>;
const ViteLogo = () => <svg className="r29-vite" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 4.5L12.6 21.4c-.2.4-.8.4-1 0L2 4.5c-.2-.4.1-.9.6-.8l9.3 1.7h.2l9.2-1.7c.5-.1.8.4.7.8z" fill="#8B5CF6" /><path d="M16.6 2.3l-6.9 1.4c-.1 0-.2.1-.2.2L9.1 11c0 .2.1.3.3.3l1.9-.4c.2 0 .3.1.3.3l-.6 2.8c0 .2.1.3.3.3l1.2-.4c.2 0 .3.1.3.3l-.9 4.4c-.1.3.3.4.4.2l.1-.2 4-7.9c.1-.2-.1-.4-.3-.3l-2 .4c-.2 0-.3-.1-.3-.3l1.3-4.4c.1-.2-.1-.4-.3-.3z" fill="#FFD62E" /></svg>;
const VStat = ({ s }) => <span className={'v14-st' + (s === 'b' ? ' is-b' : s === 'e' ? ' is-e' : '')}><i />{s === 'b' ? 'Building' : s === 'e' ? 'Error' : 'Ready'}</span>;
const V_ADDR = { new: 'vercel.com/new', config: 'vercel.com/new/import', build: 'vercel.com/kodi/kodi-run', done: 'vercel.com/new/success', deps: 'vercel.com/kodi/kodi-run/deployments' };
// Окно vercel.com. o: { pg, log: сколько строк лога видно, fail, sha, deps: [{ id, msg, s }], open: Build and Output Settings }
function R29Vc({ o }) {
  const x = o || {};
  const zr = useWinZoom(!!x.fit, 600);
  const nm = x.nm || 'kodi-run';   // имя проекта (с Урока 30: свой сайт ученика)
  const head = (crumb) => <div className="v14-head"><VLogo /><span className="v14-sl">/</span><span className="v14-team"><span className="v14-av">K</span>kodi's projects<em>Hobby</em></span>{crumb ? <><span className="v14-sl">/</span><b className="v14-crumb">{nm}</b></> : null}<span className="v14-sp" /><span className="v14-av is-me">K</span></div>;
  let body = null;
  if (x.pg === 'new') body = (
    <div className="v14-app">{head()}
      <div className="v14-new"><h2>Let's build something new.</h2><p>To deploy a new Project, import an existing Git Repository.</p>
        <div className="v14-box"><b>Import Git Repository</b>
          {[nm, 'portfolio', 'sayt'].map((r) => <div key={r} className="v14-irow"><R29Gi k="cat" /><b>{r}</b><span className="v14-dt">{r === nm ? '· just now' : '· 3d ago'}</span><span className="v14-sp" /><span className="v14-btn is-dark is-sm" data-v={'vc-imp-' + r}>Import</span></div>)}
        </div>
      </div>
    </div>
  );
  else if (x.pg === 'config') body = (
    <div className="v14-app">{head()}
      <div className="v14-new"><h2>New Project</h2>
        <div className="v14-box"><div className="v14-imp">Importing from GitHub <R29Gi k="cat" /><b>kodi/{nm}</b> · main</div>
          <div className="v14-lab">Project Name</div><div className="v14-in is-f">{nm}</div>
          <div className="v14-lab">Framework Preset</div><div className={'v14-in is-f is-sel r29-preset' + (x.pre ? ' is-hl' : '')} data-v="vc-preset"><span><ViteLogo />Vite</span><i>&#9662;</i></div>
          <div className="v14-fold r29-fold" data-v="vc-fold">{x.open ? '⌄' : '›'} Build and Output Settings</div>
          {x.open ? (
            <div className="r29-bo">
              <span className="v14-lab">Build Command</span><span className="v14-in is-f r29-mono">npm run build</span>
              <span className="v14-lab">Output Directory</span><span className="v14-in is-f r29-mono">dist</span>
              <span className="v14-lab">Install Command</span><span className="v14-in is-f r29-mono">npm install</span>
            </div>
          ) : null}
          <span className="v14-btn is-dark is-wide" data-v="vc-deploy">Deploy</span>
        </div>
      </div>
    </div>
  );
  else if (x.pg === 'build') {
    const all = VC_LOG(x.sha, x.fail).map((l) => (nm === 'kodi-run' ? l : Object.assign({}, l, { t: l.t.split('kodi-run').join(nm) })));  // x.fail — путь импорта, который не нашёлся
    const k = x.log == null ? all.length : x.log;
    const st = k < all.length ? 'b' : x.fail ? 'e' : 'r';
    body = (
      <div className="v14-app">{head(true)}
        <div className="v14-new r29-bnew"><h2>{st === 'e' ? 'Build Failed' : 'Deployment'}</h2>
          <div className="v14-box r29-bbox"><div className="v14-imp"><VStat s={st} /> · main · <span className="v14-dt">{x.msg || 'Kodi Run sayti'}</span></div>
            <R29Log lines={all.slice(0, k)} run={st === 'b'} />
          </div>
        </div>
      </div>
    );
  } else if (x.pg === 'done') body = (
    <div className="v14-app">{head()}
      <div className="v14-congr"><h2>Congratulations!</h2><p>You just deployed a new Project to Vercel.</p>
        <div className="v14-shot r29-shot" data-v="vc-visit"><div className="r29-shot-pg"><b>Kodi Run</b><span>Bosh sahifa · Do'kon · Mehmonlar</span><i /></div><span className="v14-dom">{VC_DOM}</span></div>
        <span className="v14-btn is-dark">Continue to Dashboard</span></div>
    </div>
  );
  else if (x.pg === 'deps') body = (
    <div className="v14-app">{head(true)}
      <div className="v14-tabs"><span>Project</span><b>Deployments</b><span>Logs</span><span>Settings</span></div>
      <div className="v14-deps">{(x.deps || []).map((d, i) => (
        <div key={d.id} className={'v14-drow' + (i === 0 ? ' is-new' : '')}>
          <span className="v14-did">{d.id}<em className="is-prod">Production</em>{i === 0 && d.s === 'r' ? <em className="is-cur">Current</em> : null}</span>
          <VStat s={d.s} /><span className="v14-dsrc">main<i>{d.msg}</i></span><span className="v14-dlink">{VC_DOM}</span>
        </div>))}</div>
    </div>
  );
  return (
    <div className="v14-win r29-win r29-vc" translate="no">
      <div className="v14-bar"><span className="v14-tab"><VLogo />{x.pg === 'build' || x.pg === 'deps' ? nm + ' – Vercel' : 'New Project – Vercel'}</span><span className="v14-addr">{(V_ADDR[x.pg] || 'vercel.com').replace('kodi-run', nm)}</span><span className="v14-wb">&#8212; &#9633; &#10005;</span></div>
      <div key={x.pg} className="v14-body" ref={zr}>{body}</div>
    </div>
  );
}
function R29Log({ lines, run }) {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; if (el) el.scrollTop = el.scrollHeight; }, [lines.length]);
  return <div className="v14-log r29-log" ref={ref}>{lines.map((l, i) => <span key={i} className={l.c ? 'is-' + l.c : ''}>{l.t || ' '}</span>)}{run ? <span className="v14-run">Building…</span> : null}</div>;
}
// Сборка на Vercel заново: лог по строке, в конце onEnd (fail — путь импорта, который не нашёлся).
function R29Build({ fail, sha, msg, anim, onEnd, nm, fit }) {
  const total = VC_LOG(sha, fail).length;
  const k = useVcLog(total, !!anim, 200);
  const ended = useRef(false);
  useEffect(() => { if (anim && k >= total && !ended.current) { ended.current = true; if (onEnd) onEnd(); } }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
  return <R29Vc o={{ pg: 'build', log: anim ? k : null, fail, sha, msg, nm, fit }} />;
}
// Лог Vercel по строке: k растёт до конца; done — когда весь.
function useVcLog(total, go, step) {
  const [k, setK] = useState(0);
  useEffect(() => {
    if (!go) { setK(0); return undefined; }
    if (k >= total) return undefined;
    const t = setTimeout(() => setK((v) => v + 1), (step || 260) * ms1());
    return () => clearTimeout(t);
  }, [go, k, total]); // eslint-disable-line react-hooks/exhaustive-deps
  return k;
}

// ── Страница 404 Vercel (как настоящая) ──────────────────────────────────────
const V404 = () => (
  <div className="r29-404" translate="no">
    <div className="r29-404-box">
      <b>404: NOT_FOUND</b>
      <span>Code: <code>NOT_FOUND</code></span>
      <span>ID: <code>fra1::7xq2k-1797493875403-5c1e8d0a2b41</code></span>
    </div>
    <span className="r29-404-doc">Read our documentation to learn more about this error.</span>
  </div>
);
// Страница ошибки Chrome на телефоне (localhost — это сам телефон).
function ChromeErr() {
  const pick = usePick();
  return (
    <div className="r29-cerr" translate="no">
      <svg viewBox="0 0 48 48" className="r29-cerr-ico" aria-hidden="true"><path d="M10 8h20l8 8v24H10z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /><path d="M30 8v8h8M18 26c2-2 10-2 12 0M19 21h.1M29 21h.1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
      <b>{pick(UI.errT)}</b>
      <span>{pick(UI.errD)}</span>
      <code>ERR_CONNECTION_REFUSED</code>
    </div>
  );
}
// Телефон друга: чат (msgs: { me, t, link }) или браузер (url и содержимое). onLink(link) — нажатие на ссылку в чате.
function R29Phone({ msgs, web, url, onLink, can, hot, children }) {
  const pick = usePick();
  return (
    <div className="r29-phone" translate="no">
      <div className="r29-ph-notch" aria-hidden="true" />
      {web ? (
        <div className="r29-ph-web">
          <div className="r29-ph-url"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v6.5h-9z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg><span>{url}</span></div>
          <div className="r29-ph-pg">{children}</div>
        </div>
      ) : (
        <div className="r29-ph-chat">
          <div className="r29-ph-top"><span className="r29-ph-av" aria-hidden="true">D</span><b>{pick(UI.friend)}</b></div>
          <div className="r29-ph-msgs">
            {(msgs || []).map((m, i) => (
              <div key={i} className={'r29-msg' + (m.me ? ' is-me' : '')}>
                {m.link ? <button type="button" data-v={'link-' + i} className={'r29-link' + (hot === i ? ' is-try' : '')} disabled={!can} onClick={() => onLink && onLink(m.link)}>{m.link}</button> : pick(m.t)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
// Сайт внутри телефона: настоящая страница React (без окна Chrome).
const R29_SITE_CSS = [
  '.app { display: flex; flex-direction: column; gap: 8px; padding: 10px 10px; font: 14px/1.4 system-ui, sans-serif; color: #1F2433; }',
  '.app h1 { margin: 0; font-size: 19px; color: #FA4F28; }',
  'nav { display: flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: 10px; background: #F4F1EA; }',
  'nav a { padding: 3px 7px; border-radius: 8px; background: #fff; color: #1F2433; text-decoration: none; font-weight: 600; font-size: 12px; }',
  '.page { padding: 8px 10px; border: 2px solid #E4E2DC; border-radius: 12px; background: #fff; }',
  '.page h2 { margin: 0 0 4px; font-size: 16px; }',
  '.page p { margin: 2px 0; color: #5F6470; }',
  '.page a { color: #FA4F28; font-weight: 700; }',
  '.heroes { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 8px; margin-top: 8px; }',
  '.hero { display: flex; flex-direction: column; gap: 2px; padding: 10px; border-radius: 10px; background: #FFF5F1; border-top: 3px solid #FA4F28; }',
  '.hero:nth-child(2) { background: #F3F0FF; border-top-color: #7B5CD6; }',
  '.hero:nth-child(3) { background: #ECFDF8; border-top-color: #0FA38E; }',
  '.hero:nth-child(4) { background: #FFF8E6; border-top-color: #B45309; }',
  '.hero b { font-size: 15px; color: #1F2433; }',
  '.hero span { font-size: 12px; color: #5F6470; }'
].join('\n');
const PhoneSite = ({ b }) => <RxPage tree={b && b.ok && !b.rt ? b.tree : null} css={R29_SITE_CSS} />;
