// =============================================================================
// ЧАСТИ ЭКРАНА КУРСА «GIT И GITHUB» (12.12.2026): терминал VS Code (Git Bash), дерево папок с меткой «Siz shu yerdasiz»,
// граф commit с ветками, честная страница сайта в окне Chrome, файл в редакторе. Состояние — учебный Git (gk-engine.jsx).
// Подписи берутся из GK_UI (урок кладёт свои строки поверх: Object.assign(GK_UI, …)).
// =============================================================================
const GK_UI = {
  terminal: L3('TERMINAL', 'TERMINAL', 'TERMINAL'),
  here: L3('Siz shu yerdasiz', 'Ты здесь', 'You are here'),
  history: L3('Tarix', 'История', 'History'),
  noCommits: L3("Hali commit yo'q", 'Commit пока нет', 'No commits yet'),
  hidden: L3('yashirin', 'скрытая', 'hidden'),
  enter: L3('Enter', 'Enter', 'Enter'),
  typeHere: L3('buyruq yozing…', 'напиши команду…', 'type a command…'),
  folders: L3('Papkalar', 'Папки', 'Folders'),
  site: L3('Sayt', 'Сайт', 'Site')
};

// ── Терминал ─────────────────────────────────────────────────────────────────
// Состояние терминала: S (учебный Git) + история строк. exec — выполнить сразу; type — «напечатать» и выполнить (показы).
function useTerm(S0, hist0) {
  const [S, setS] = useState(S0);
  const [hist, setHist] = useState(hist0 || []);
  const [typed, setTyped] = useState(null);
  const ref = useRef(S0);
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  const exec = (line) => {
    const before = ref.current;
    const res = gkRun(before, line);
    ref.current = res.S; setS(res.S);
    const row = { k: 'cmd', p: gkPrompt(before), t: line };
    setHist((h) => (res.clear ? [] : h.concat([row], res.out.map((o) => Object.assign({ k: 'out' }, o)))));
    return res;
  };
  const type = (line, done) => {
    if (reduceMotion()) { setTyped(null); const r = exec(line); if (done) done(r); return; }
    let i = 0;
    const step = () => {
      i += 1; setTyped(line.slice(0, i));
      if (i < line.length) { tm.current.push(setTimeout(step, 34)); return; }
      tm.current.push(setTimeout(() => { setTyped(null); sfx('tap', true); const r = exec(line); if (done) done(r); }, 260));
    };
    tm.current.push(setTimeout(step, 120));
  };
  const reset = (S1, h1) => { ref.current = S1; setS(S1); setHist(h1 || []); setTyped(null); };
  const set = (S1) => { ref.current = S1; setS(S1); };
  return { S, hist, exec, type, typed, reset, set, get: () => ref.current, setHist };
}
// Готовая история для экрана (строки, уже выполненные до показа): прогон команд, вывод в историю.
// ev — события урока: строка «# …» не команда, а то, что произошло с файлами (ev[строка](S) → S), в терминале — серой строкой.
function gkHist(S0, lines, ev) {
  let S = S0; const h = [];
  lines.forEach((l) => {
    if (/^#/.test(l)) { if (ev && ev[l]) S = ev[l](S); h.push({ k: 'out', t: l, c: 'd' }); return; }
    const r = gkRun(S, l); h.push({ k: 'cmd', p: gkPrompt(S), t: l }); r.out.forEach((o) => h.push(Object.assign({ k: 'out' }, o))); S = r.S;
  });
  return { S, hist: h };
}
const GkPrompt = ({ p }) => {
  const m = String(p).match(/^(\S+)(?: (\([^)]+\)))? \$$/);
  if (!m) return <span className="gk-pr">{p}</span>;
  return <span className="gk-pr"><b className="gk-pr-w">{m[1]}</b>{m[2] ? <b className="gk-pr-b"> {m[2]}</b> : null}<i> $</i></span>;
};
// Сайт Коди и заметки «# …» — на языке урока (23.12.2026, проверка курса, п. 14). Мир учебного Git остаётся узбекским:
// проверки заданий смотрят на него, а перевод делается только при показе. Имена папок, файлов и веток не переводятся.
// [узбекский, русский, английский]; длинные строки — раньше коротких.
const GK_TR = [
  ["# index.html: menyu yo'qoldi · style.css: yangi tugma rangi", '# index.html: пропало меню · style.css: новый цвет кнопки', '# index.html: the menu is gone · style.css: a new button colour'],
  ["# index.html: link o'chdi, yangi abzats qo'shildi", '# index.html: пропал link, добавлен новый абзац', '# index.html: link is gone, a new paragraph was added'],
  ["# index.html: <p> o'chirildi", '# index.html: <p> удалён', '# index.html: <p> was removed'],
  ['# index.html: Kodi olami qoldi', '# index.html: остался «Мир Коди»', "# index.html: “Kodi's world” is kept"],
  ["# index.html buzildi, style.css'da yangi rang", '# index.html сломан, в style.css новый цвет', '# index.html is broken, style.css has a new colour'],
  ['# index.html buzildi, add qilinmagan', '# index.html сломан, add не делали', '# index.html is broken, not added'],
  ['# index.html va style.css buzildi', '# index.html и style.css сломаны', '# index.html and style.css are broken'],
  ['# index.html yana buzildi', '# index.html снова сломан', '# index.html is broken again'],
  ['# index.html buzildi', '# index.html сломан', '# index.html is broken'],
  ["# index.html o'zgardi", '# index.html изменён', '# index.html changed'],
  ["# style.css o'zgardi, commit qilinmadi", '# style.css изменён, commit не сделан', '# style.css changed, no commit yet'],
  ["# style.css o'zgardi", '# style.css изменён', '# style.css changed'],
  ['# style.css: chiroyli yangi tugma rangi', '# style.css: красивый новый цвет кнопки', '# style.css: a nice new button colour'],
  ['# style.css: qora fon', '# style.css: тёмный фон', '# style.css: a dark background'],
  ['# main: futer · sarlavha: sarlavha', '# main: футер · sarlavha: заголовок', '# main: the footer · sarlavha: the title'],
  ['# tajriba hali birlashtirilmagan', '# tajriba ещё не слита', '# tajriba is not merged yet'],
  ['Men Kodi. Bu robotlar haqida sayt.', 'Я Коди. Это сайт о роботах.', "I'm Kodi. This site is about robots."],
  ["Salom! Men kod yozishni o'rganyapman.", 'Привет! Я учусь писать код.', "Hi! I'm learning to code."],
  ['Yangilik: robot klubi ochildi!', 'Новость: открылся клуб роботов!', 'News: the robot club is open!'],
  ['Yangi robotlar har hafta!', 'Новые роботы каждую неделю!', 'New robots every week!'],
  ['Maktabdan yangilik!', 'Новость из школы!', 'News from school!'],
  ['Robotlar bilan tanishish', 'Познакомиться с роботами', 'Meet the robots'],
  ['Bosh sahifa | Robotlar', 'Главная | Роботы', 'Home | Robots'],
  ['Robototexnika klubi', 'Клуб робототехники', 'Robotics club'],
  ['Robotlar klubi', 'Клуб роботов', 'Robot club'],
  ['Kodi olami', 'Мир Коди', "Kodi's world"],
  ['Kodi sayti', 'Сайт Коди', "Kodi's site"],
  ['Mening loyihalarim', 'Мои проекты', 'My projects'],
  ['Mening ishlarim', 'Мои работы', 'My works'],
  ["Mening o'yinim", 'Моя игра', 'My game'],
  ['Mening saytim', 'Мой сайт', 'My site'],
  ["JavaScript o'yin", 'Игра на JavaScript', 'JavaScript game'],
  ['HTML sahifa', 'HTML-страница', 'HTML page'],
  ['CSS dizayn', 'CSS-дизайн', 'CSS design'],
  ['>Animatsiya<', '>Анимация<', '>Animation<'],
  ["Aloqa bo'limini qo'shdim", 'Новый раздел с контактами', 'A new contacts section'],
  ["Aloqa bo'limi", 'Раздел «Контакты»', 'Contacts section'],
  ["Galereya bo'limi", 'Раздел «Галерея»', 'Gallery section'],
  ["Uchta rasm qo'shdim", 'Три новые картинки', 'Three new pictures'],
  ['Yangi rang', 'Новый цвет', 'New colour'],
  ['Salom, dunyo!', 'Привет, мир!', 'Hello, world!'],
  ['Assalomu alaykum!', 'Здравствуйте!', 'Good morning!'],
  ['Salom!', 'Привет!', 'Hello!'],
  ['| Galereya', '| Галерея', '| Gallery'],
  ['Aloqa: ', 'Контакты: ', 'Contact: '],
  ['Telefon: ', 'Телефон: ', 'Phone: '],
  ['| Aloqa', '| Контакты', '| Contact'],
  ['>Aloqa<', '>Контакты<', '>Contact<'],
  ['alt="Fon"', 'alt="Фон"', 'alt="Background"']
];
const gkTr = (t, lang) => {
  if (lang === 'uz' || typeof t !== 'string' || !t) return t;
  const k = lang === 'ru' ? 1 : 2;
  let s = t;
  GK_TR.forEach((r) => { if (s.indexOf(r[0]) >= 0) s = s.split(r[0]).join(r[k]); });
  return s;
};
// Название, которое печатается по буквам: перевод тоже растёт по буквам, а не меняется в конце.
const gkTrType = (t, lang) => {
  if (lang === 'uz' || !t) return t;
  const r = t.length > 1 ? GK_TR.find((x) => x[0].indexOf(t) === 0) : null;
  if (!r) return t;
  const full = r[lang === 'ru' ? 1 : 2];
  return full.slice(0, Math.ceil(full.length * t.length / r[0].length));
};
const useGkTr = () => { const l = usePick()({ uz: 'uz', ru: 'ru', en: 'en' }); return (t) => gkTr(t, l); };
const GkOut = ({ o }) => {
  const tr = useGkTr();
  if (o.c === 'ls' && o.items) return <span className="gk-o gk-ls">{o.items.map((x, i) => <span key={i} className={/\/$/.test(x) ? 'is-dir' : ''}>{x}</span>)}</span>;
  if (o.hash && o.msg !== undefined) return <span className="gk-o"><b className="gk-y">{o.hash}</b>{o.lab ? <b className="gk-cy">{o.lab}</b> : null} {tr(o.msg)}</span>;
  return <span className={'gk-o' + (o.c ? ' is-' + o.c : '')}>{tr(o.t) || ' '}</span>;
};
// Терминал. hist — строки; prompt — строка приглашения ввода; onRun — ввод открыт; typed — «печатается» в показе;
// onTap(i) — нажатие строки-команды (найди и почини); bad — номер строки с ошибкой (подсветка); dim — номера строк, что не запустились.
function GTerm({ hist, prompt, onRun, typed, onTap, bad, picked, dim, cls, ph, value, setValue, inputRef, disabled, title, noScroll, hlRe, outTap }) {
  const pick = usePick();
  const body = useRef(null);
  const [v0, setV0] = useState('');
  const val = value !== undefined ? value : v0;
  const setVal = setValue || setV0;
  useLayoutEffect(() => { const b = body.current; if (b && !noScroll) b.scrollTop = b.scrollHeight; }, [hist.length, typed, onRun]);
  const submit = () => { if (!onRun || disabled) return; const t = val; onRun(t); };
  let ci = -1;
  return (
    <div className={'gk-term' + (cls ? ' ' + cls : '')} translate="no">
      <div className="gk-term-h"><span className="gk-term-tab">{pick(title || GK_UI.terminal)}</span><span className="gk-term-sh">bash</span></div>
      <div className="gk-term-b" ref={body}>
        {hist.map((h, i) => {
          if (h.k === 'cmd') {
            ci += 1;
            const n = ci;
            const row = <><GkPrompt p={h.p} /><span className="gk-cmd">{' ' + h.t}</span></>;
            const c = 'gk-row is-cmd' + (bad === n ? ' is-bad' : '') + (picked === n ? ' is-pick' : '') + (dim && dim.indexOf(n) >= 0 ? ' is-dim' : '') + (onTap ? ' is-tap' : '');
            return onTap ? <button key={i} type="button" data-line={n} className={c} onClick={() => onTap(n)}>{row}</button> : <div key={i} className={c}>{row}</div>;
          }
          const oc = 'gk-row' + (h.k === 'out' && dim && dim.indexOf(ci) >= 0 ? ' is-dim' : '') + (hlRe && h.k === 'out' && typeof h.t === 'string' && hlRe.test(h.t) ? ' is-hl' : '');
          // outTap: { ok(h, i) — строку можно нажать, on(h, i), sel — выбранная, bad — неверная, good — верная }
          if (outTap && h.k === 'out' && outTap.ok(h, i)) {
            return <button key={i} type="button" data-o={i} className={oc + ' is-tapo' + (outTap.sel === i ? ' is-pick' : '') + (outTap.bad === i ? ' is-bado' : '') + (outTap.good === i ? ' is-goodo' : '')} onClick={() => outTap.on(h, i)}><GkOut o={h} /></button>;
          }
          return <div key={i} className={oc}><GkOut o={h} /></div>;
        })}
        {typed !== null && typed !== undefined ? <div className="gk-row is-cmd is-typing"><GkPrompt p={prompt} /><span className="gk-cmd">{' ' + typed}</span><i className="gk-caret" /></div> : null}
        {onRun ? (
          <div className="gk-row is-in">
            <GkPrompt p={prompt} />
            <input ref={inputRef} className="gk-in" value={val} disabled={disabled} placeholder={ph ? pick(ph) : pick(GK_UI.typeHere)}
              autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} enterKeyHint="go" aria-label="terminal"
              onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } }} />
            <button type="button" className="gk-enter" disabled={disabled} onClick={submit}>{pick(GK_UI.enter)} <span aria-hidden="true">⏎</span></button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

// ── Дерево папок ─────────────────────────────────────────────────────────────
const GkIco = ({ d, git }) => (d
  ? <svg viewBox="0 0 16 16" className="gk-ico" aria-hidden="true"><path d="M1.5 4.2c0-.7.5-1.2 1.2-1.2h3.2l1.4 1.5h6c.7 0 1.2.5 1.2 1.2v6.6c0 .7-.5 1.2-1.2 1.2H2.7c-.7 0-1.2-.5-1.2-1.2z" fill={git ? '#CBD5E1' : '#F2B84B'} /></svg>
  : <svg viewBox="0 0 16 16" className="gk-ico" aria-hidden="true"><path d="M4 1.5h5.5L13 5v9.5H4z" fill="#fff" stroke="#9AA2B8" strokeWidth="1.2" strokeLinejoin="round" /><path d="M9.5 1.5V5H13" fill="none" stroke="#9AA2B8" strokeWidth="1.2" /></svg>);
// root — с какой папки рисовать (по умолчанию «~»); open — пути, которые раскрыты (кроме пути к cwd — он раскрыт всегда);
// marks — цвета файлов (gkMarks); showGit — показывать .git (бледной, «yashirin»).
function GTree({ S, root, open, showGit, marks, cls, here, flash }) {
  const pick = usePick();
  const r = root || [];
  const cwd = S.cwd.join('/');
  const isOpen = (p) => cwd === p || cwd.indexOf(p + '/') === 0 || (open || []).indexOf(p) >= 0 || p === r.join('/');
  const rows = [];
  const walk = (node, path, depth) => {
    const names = Object.keys(node.ch).filter((k) => showGit || !node.ch[k].git)
      .sort((a, b) => { const da = node.ch[a].t === 'd' ? 0 : 1; const db = node.ch[b].t === 'd' ? 0 : 1; return da - db || (a.toLowerCase() < b.toLowerCase() ? -1 : 1); });
    names.forEach((k) => {
      const c = node.ch[k]; const p = path.concat(k).join('/');
      rows.push({ k, p, d: c.t === 'd', git: !!c.git, depth, open: c.t === 'd' && !c.git && isOpen(p) });
      if (c.t === 'd' && !c.git && isOpen(p)) walk(c, path.concat(k), depth + 1);
    });
  };
  const top = gkNode(S.fs, r);
  const topName = r.length ? r[r.length - 1] : '~';
  if (top) walk(top, r, 1);
  const m = marks || {};
  // в низком окне дерево листается само: строка «Siz shu yerdasiz» всегда видна
  const bRef = useRef(null);
  useEffect(() => {
    const b = bRef.current; if (!b) return undefined;
    const fit = () => {
      const h = b.querySelector('.gk-tr.is-here'); if (!h) return;
      const top = h.offsetTop, bt = top + h.offsetHeight;
      if (top < b.scrollTop || bt > b.scrollTop + b.clientHeight) b.scrollTop = Math.max(0, top - (b.clientHeight - h.offsetHeight) / 2);
    };
    fit();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(b);
    return () => { if (ro) ro.disconnect(); };
  });
  const rowOf = (x) => (
    <div key={x.p || '~'} className={'gk-tr' + (x.p === cwd ? ' is-here' : '') + (x.git ? ' is-git' : '') + (m[x.p] ? ' is-' + m[x.p] : '') + (flash === x.p ? ' is-flash' : '')} style={{ '--d': x.depth }} data-p={x.p}>
      <span className="gk-tw">{x.d && !x.git ? <i className={'gk-car' + (x.open ? ' is-open' : '')} /> : null}<GkIco d={x.d} git={x.git} /></span>
      <span className="gk-tn">{x.k}{x.git ? <em> {pick(GK_UI.hidden)}</em> : null}{m[x.p] === 'u' ? <b className="gk-st">U</b> : m[x.p] === 'm' ? <b className="gk-st">M</b> : m[x.p] === 's' ? <b className="gk-st">A</b> : m[x.p] === 'c' ? <b className="gk-st">!</b> : null}</span>
      {x.p === cwd && here !== false ? <span className="gk-here">{pick(GK_UI.here)}</span> : null}
    </div>
  );
  return (
    <div className={'gk-tree' + (cls ? ' ' + cls : '')} translate="no">
      <div className="gk-tree-h"><i className="gk-tree-ico" aria-hidden="true" />{pick(GK_UI.folders)}</div>
      <div className="gk-tree-b" ref={bRef}>
        {rowOf({ k: topName, p: r.join('/'), d: true, depth: 0, open: true })}
        {rows.map(rowOf)}
      </div>
    </div>
  );
}

// ── Граф commit ──────────────────────────────────────────────────────────────
// R — репозиторий; дорожки: первая цепочка main — верхняя, остальные ветки — ниже. born — только что появившийся commit;
// sel — выделенный (окно сайта показывает его); onPick — нажатие кружка; extra — пунктирный «будущий» кружок.
function gkLanes(R) {
  const order = R.order.slice();
  const lane = {}; const names = Object.keys(R.br);
  const mainName = R.br.main !== undefined ? 'main' : (R.br.master !== undefined ? 'master' : R.head);
  const chain = (id) => { const out = []; let x = id; while (x && R.commits[x]) { out.push(x); x = R.commits[x].par[0]; } return out; };
  chain(R.br[mainName]).forEach((id) => { lane[id] = 0; });
  let li = 1;
  names.filter((b) => b !== mainName).forEach((b) => {
    const ch = chain(R.br[b]).filter((id) => lane[id] === undefined);
    if (ch.length) { ch.forEach((id) => { lane[id] = li; }); li += 1; }
  });
  order.forEach((id) => { if (lane[id] === undefined) lane[id] = li; });
  return { lane, lanes: Math.max(1, li + (order.some((id) => lane[id] === li) ? 1 : 0)), mainName };
}
function GGraph({ R: R0, born, sel, onPick, extra, cls, title, remote, bad, small }) {
  const pick = usePick();
  const R = R0 || { order: [], br: {}, commits: {}, head: 'main' };
  const box = useRef(null);
  const order = R ? R.order : [];
  useLayoutEffect(() => { const b = box.current; if (b) b.scrollLeft = b.scrollWidth; }, [order.length]);
  const rt = useRef(null); const [fit, setFit] = useState(1);
  const { lane, lanes, mainName } = gkLanes(R);
  const W = small ? 64 : 78; const H = small ? 52 : 60; const top = 26; const X0 = 46;
  const pos = {}; order.forEach((id, i) => { pos[id] = { x: X0 + i * W, y: top + (lanes - 1 - lane[id]) * H }; });
  const n = order.length + (extra ? 1 : 0);
  const width = Math.max(140, X0 + n * W);
  const height = top + lanes * H + 4;
  // В колонке (.gk-col) граф уменьшается под свободное место, иначе нижняя метка уходит за край
  useLayoutEffect(() => {
    const el = rt.current; const col = el && el.parentElement;
    if (!el || !col || !col.classList.contains('gk-col') || typeof ResizeObserver === 'undefined') return undefined;
    const go = () => {
      const cs = getComputedStyle(col); const gap = parseFloat(cs.rowGap) || 0;
      let used = 0; let n = 0;
      Array.prototype.forEach.call(col.children, (c) => { if (c !== el && c.offsetParent !== null && !c.classList.contains('gk-br')) { used += c.offsetHeight; n += 1; } });
      const hd = el.firstChild ? el.firstChild.offsetHeight : 30;
      const free = col.clientHeight - used - gap * n - hd - 10;
      const f = Math.max(0.5, Math.min(1, free / height));
      setFit((o) => (Math.abs(o - f) > 0.02 ? f : o));
    };
    go(); const ro = new ResizeObserver(go); ro.observe(col); return () => ro.disconnect();
  }, [height]);
  const labs = {};
  Object.keys(R.br).forEach((b) => { const id = R.br[b]; if (id) (labs[id] = labs[id] || []).push(b); });
  const rem = remote || {};
  Object.keys(rem).forEach((b) => { const id = rem[b]; if (id && pos[id]) (labs[id] = labs[id] || []).push('origin/' + b); });
  return (
    <div ref={rt} className={'gk-graph' + (cls ? ' ' + cls : '')} translate="no">
      <div className="gk-graph-h"><i className="g1-tx-ico" aria-hidden="true" />{pick(title || GK_UI.history)}</div>
      {!order.length && !extra ? <div className="gk-graph-empty"><span className="gk-ge-line" /><span>{pick(GK_UI.noCommits)}</span></div> : (
        <div className="gk-graph-b" ref={box}>
          <div style={fit < 1 ? { width: width * fit, height: height * fit } : null}><div className="gk-graph-in" style={fit < 1 ? { width, height, transform: 'scale(' + fit + ')', transformOrigin: '0 0' } : { width, height }}>
            <svg className="gk-graph-svg" width={width} height={height} aria-hidden="true">
              {order.map((id) => R.commits[id].par.map((p, k) => (pos[p] ? <path key={id + p} d={pos[p].y === pos[id].y ? `M${pos[p].x} ${pos[p].y}H${pos[id].x}` : `M${pos[p].x} ${pos[p].y}C${pos[p].x + W * 0.5} ${pos[p].y} ${pos[id].x - W * 0.5} ${pos[id].y} ${pos[id].x} ${pos[id].y}`} className={'gk-edge' + (k ? ' is-merge' : '') + (lane[id] ? ' is-l' + Math.min(lane[id], 3) : '')} /> : null)))}
              {extra && order.length ? <path d={`M${pos[order[order.length - 1]].x} ${top}H${X0 + order.length * W}`} className="gk-edge is-ghost" /> : null}
            </svg>
            {order.map((id) => {
              const c = R.commits[id]; const ps = pos[id];
              const isHead = R.br[R.head] === id;
              const k = 'gk-cm' + (lane[id] ? ' is-l' + Math.min(lane[id], 3) : '') + (born === id ? ' is-born' : '') + (sel === id ? ' is-sel' : '') + (bad === id ? ' is-bad' : '') + (isHead ? ' is-head' : '') + (onPick ? ' is-tap' : '') + (c.par.length > 1 ? ' is-mg' : '');
              const inner = (
                <>
                  <i className="gk-dot" />
                  <span className="gk-msg">{c.msg}</span>
                  {labs[id] ? <span className="gk-labs">{labs[id].sort((a, b) => (a === R.head ? -1 : b === R.head ? 1 : a.indexOf('origin') - b.indexOf('origin'))).map((b) => <b key={b} className={'gk-lab' + (b === R.head ? ' is-head' : '') + (b.indexOf('origin/') === 0 ? ' is-remote' : '')}>{b === R.head ? 'HEAD → ' + b : b}</b>)}</span> : null}
                </>
              );
              const st = { left: ps.x, top: ps.y, width: W };
              return onPick ? <button key={id} type="button" data-id={id} className={k} style={st} onClick={() => onPick(id)}>{inner}</button> : <span key={id} data-id={id} className={k} style={st}>{inner}</span>;
            })}
            {extra ? <span className="gk-cm is-ghost" style={{ left: X0 + order.length * W, top: top, width: W }}><i className="gk-dot" /><span className="gk-msg">?</span></span> : null}
          </div></div>
        </div>
      )}
      {void mainName}
    </div>
  );
}

// ── Страница сайта (честно, в iframe без скриптов) ──────────────────────────
const GK_IMG = {
  kodi: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#DCEFFF"/><circle cx="98" cy="18" r="9" fill="#FFD66B"/><path d="M0 64 Q30 52 60 62 T120 58 V80 H0Z" fill="#BFE3C8"/><line x1="60" y1="14" x2="60" y2="22" stroke="#4A4F63" stroke-width="2.5" stroke-linecap="round"/><circle cx="60" cy="12" r="3.2" fill="#FA4F28"/><rect x="44" y="22" width="32" height="24" rx="7" fill="#7B8CFF"/><circle cx="54" cy="33" r="3.6" fill="#fff"/><circle cx="66" cy="33" r="3.6" fill="#fff"/><circle cx="54" cy="33" r="1.6" fill="#2A2E40"/><circle cx="66" cy="33" r="1.6" fill="#2A2E40"/><rect x="47" y="48" width="26" height="18" rx="5" fill="#5C6CF0"/><rect x="40" y="51" width="6" height="12" rx="3" fill="#5C6CF0"/><rect x="74" y="51" width="6" height="12" rx="3" fill="#5C6CF0"/></svg>'),
  fon: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#FFE8D9"/><circle cx="20" cy="20" r="10" fill="#FFC7A8"/><circle cx="96" cy="58" r="16" fill="#FFD9C2"/></svg>'),
  galereya: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#E8F5E9"/><rect x="12" y="14" width="44" height="52" rx="6" fill="#A5D6A7"/><rect x="64" y="14" width="44" height="52" rx="6" fill="#81C784"/></svg>')
};
// Страница из файлов: <link href="style.css"> → встроенный стиль; картинки — рисунки GK_IMG (точное имя файла — как на GitHub Pages).
// ci — компьютер (Windows, Mac) прощает регистр букв в именах файлов; сервер Pages — нет
function gkSrcdoc(files, ci) {
  const get = (n) => files[n] || (ci ? files[Object.keys(files).find((k) => k.toLowerCase() === String(n).toLowerCase())] : null);
  let html = (get('index.html') || []).join('\n');
  html = html.replace(/<link[^>]*href=["']([^"']+)["'][^>]*>/gi, (m, href) => (get(href) ? '<style>' + get(href).join('\n') + '</style>' : ''));
  html = html.replace(/(<img[^>]*src=["'])([^"']+)(["'])/gi, (m, a, src, b) => {
    const f = get(src);
    const key = f && /^@img:/.test(f[0] || '') ? f[0].slice(5) : null;
    return a + (key && GK_IMG[key] ? GK_IMG[key] : 'data:image/png;base64,AA==') + b;
  });
  const base = '<style>html,body{margin:0}body{padding:14px 18px;font:15px/1.45 system-ui,sans-serif;color:#1F2937}img{max-width:100%;height:auto;display:block;border-radius:8px}h1{margin:.2em 0 .4em;font-size:26px}p{margin:.4em 0}</style>';
  return '<!DOCTYPE html><html><head><meta charset="utf-8">' + base + '</head><body>' + html.replace(/<!DOCTYPE html>|<\/?html>|<\/?head>|<title>[^<]*<\/title>/gi, '') + '</body></html>';
}
function GPage({ files, url, cls, title, empty, h, ci = true }) {
  const wrap = useRef(null);
  const fr = useRef(null);
  const [k, setK] = useState(1);
  const [ht, setHt] = useState(h || 220);
  // страница шириной 460 и уже — уменьшается; в окне шире — сама растягивается во всю ширину окна (19.12.2026)
  const [W, setW] = useState(460);
  const tr = useGkTr();
  const doc = files && (files['index.html'] || (ci && Object.keys(files).some((k) => k.toLowerCase() === 'index.html'))) ? tr(gkSrcdoc(files, ci)) : null;
  useLayoutEffect(() => {
    const el = wrap.current; if (!el) return undefined;
    const fit = () => { const cw = el.clientWidth || 460; setW(Math.max(460, cw)); setK(Math.min(1, cw / 460)); };
    fit();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(el);
    return () => ro && ro.disconnect();
  }, []);
  const onLoad = () => { try { const d = fr.current.contentDocument; d.documentElement.style.overflowX = 'hidden'; setHt(Math.min(520, Math.max(120, d.documentElement.scrollHeight))); } catch (e) { /* без доступа */ } };
  useEffect(() => { const t = setTimeout(() => { if (fr.current) onLoad(); }, 30); return () => clearTimeout(t); }, [W]); // eslint-disable-line react-hooks/exhaustive-deps
  const ttl = title || ((files && (files['index.html'] || []).join('\n').match(/<title>([^<]*)<\/title>/) || [])[1]) || 'Kodi';
  return (
    <PaperBrowser title={ttl} url={url || 'index.html'} short cls={'gk-br' + (cls ? ' ' + cls : '')}>
      <div className="gk-page" ref={wrap} style={{ height: Math.round(ht * k) }}>
        {doc ? <iframe ref={fr} title="sayt" sandbox="allow-same-origin" srcDoc={doc} onLoad={onLoad} style={{ width: W, height: ht, transform: 'scale(' + k + ')' }} />
          : <div className="gk-page-empty">{empty || '404'}</div>}
      </div>
    </PaperBrowser>
  );
}

// ── Файл в редакторе VS Code (только чтение; подсветка строк) ───────────────
function GFile({ name, lines, hl, cls, onTap, mark }) {
  const tr = useGkTr();
  return (
    <div className={'gk-ed' + (cls ? ' ' + cls : '')} translate="no">
      <div className="gk-ed-h"><span className="gk-ed-tab">{name}</span></div>
      <div className="gk-ed-b">
        {(lines || []).map((t, i) => {
          const c = 'gk-el' + (hl && hl.indexOf(i) >= 0 ? ' is-hl' : '') + (/^(<<<<<<<|=======|>>>>>>>)/.test(t) ? ' is-mk' : '') + (mark && mark[i] ? ' is-' + mark[i] : '') + (onTap ? ' is-tap' : '');
          const inner = <><span className="gk-ln">{i + 1}</span><span className="gk-lt">{tr(t) || ' '}</span></>;
          return onTap ? <button key={i} type="button" className={c} data-i={i} onClick={() => onTap(i)}>{inner}</button> : <div key={i} className={c}>{inner}</div>;
        })}
      </div>
    </div>
  );
}

// ── Конфликт в файле, как в VS Code (Урок 9) ────────────────────────────────
// Зелёный — Current (наша ветка), синий — Incoming (пришедшая); над меткой — строка кнопок Accept…
const gkConfOf = (L) => {
  const a = (L || []).findIndex((x) => /^<{7}/.test(x)); if (a < 0) return null;
  const m = L.findIndex((x, i) => i > a && /^={7}/.test(x)); const b = L.findIndex((x, i) => i > m && /^>{7}/.test(x));
  return m > a && b > m ? { a, m, b } : null;
};
const gkAccept = (L, kind) => {
  const k = gkConfOf(L); if (!k) return L;
  const cur = L.slice(k.a + 1, k.m); const inc = L.slice(k.m + 1, k.b);
  return L.slice(0, k.a).concat(kind === 'cur' ? cur : kind === 'inc' ? inc : cur.concat(inc), L.slice(k.b + 1));
};
const gkHasMarks = (L) => (L || []).some((x) => /^(<{7}|={7}|>{7})/.test(x));
const GK_CF = { cur: 'Accept Current Change', inc: 'Accept Incoming Change', both: 'Accept Both Changes', curL: '(Current Change)', incL: '(Incoming Change)' };
function GConflict({ name, lines, mode, onAccept, onTap, dis, from, to, flash }) {
  const tr = useGkTr();
  const L = lines || []; const k = gkConfOf(L);
  const s = from !== undefined ? from : 0; const e = to !== undefined ? Math.min(L.length, to) : L.length;
  const zone = (i) => (!k ? '' : i === k.a ? ' is-cfa' : i < k.m && i > k.a ? ' is-cur' : i === k.m ? ' is-cfm' : i < k.b && i > k.m ? ' is-inc' : i === k.b ? ' is-cfb' : '');
  const rows = [];
  for (let i = s; i < e; i += 1) {
    const t = L[i];
    if (k && i === k.a && mode !== 'manual') {
      rows.push(<div key="lens" className={'gk-lens' + (mode === 'buttons' && !dis ? ' is-on' : '')}>
        {['cur', 'inc', 'both'].map((x, j) => <React.Fragment key={x}>{j ? <span className="gk-lens-s">|</span> : null}{mode === 'buttons' ? <button type="button" data-k={x} disabled={dis} onClick={() => onAccept && onAccept(x)}>{GK_CF[x]}</button> : <span>{GK_CF[x]}</span>}</React.Fragment>)}
      </div>);
    }
    const c = 'gk-el' + zone(i) + (/^(<{7}|={7}|>{7})/.test(t) ? ' is-mk' : '') + (mode === 'manual' ? ' is-tap' : '') + (flash === i ? ' is-flash' : '');
    const suf = k && i === k.a ? GK_CF.curL : k && i === k.b ? GK_CF.incL : null;
    const inner = <><span className="gk-ln">{i + 1}</span><span className="gk-lt">{tr(t) || ' '}{suf ? <em className="gk-cf-suf"> {suf}</em> : null}</span></>;
    rows.push(mode === 'manual' ? <button key={i} type="button" className={c} data-i={i} disabled={dis} onClick={() => onTap && onTap(i)}>{inner}</button> : <div key={i} className={c}>{inner}</div>);
  }
  return (
    <div className="gk-ed gk-cf" translate="no">
      <div className="gk-ed-h"><span className="gk-ed-tab">{name}</span>{k ? <span className="gk-ed-badge">!</span> : null}</div>
      <div className="gk-ed-b">{rows}</div>
    </div>
  );
}

// ── Три зоны: Papka → Tayyorlov → Tarix (Урок 4 и дальше) ─────────────────────
// Папка — все файлы сайта (красные — новые или изменённые), подготовка — то, что войдёт в commit (зелёные), Tarix — граф.
const GK_Z = { folder: L3('Papka', 'Папка', 'Folder'), stage: L3('Tayyorlov', 'Подготовка', 'Staging'), empty: L3("bo'sh", 'пусто', 'empty') };
function GZones({ S, at, cls, noGraph, flash }) {
  const pick = usePick();
  const root = at || gkPP(S);
  const rp = gkRepoOf(S, root);
  const files = Object.keys(gkSiteFiles(S, root)).filter((p) => p.split('/')[0] !== '.git').sort();
  const st = rp ? gkStatus(S, rp) : { staged: [], unstaged: [], untracked: files, conflict: [] };
  const pp = (x) => (typeof x === 'string' ? x : x.p);
  const red = {}; st.unstaged.concat(st.untracked).forEach((x) => { red[pp(x)] = 1; });
  st.conflict.forEach((p) => { red[p] = 2; });
  return (
    <div className={'gk-zones' + (cls ? ' ' + cls : '')} translate="no">
      <div className="gk-z">
        <div className="gk-z-h"><i className="gk-tree-ico" aria-hidden="true" />{pick(GK_Z.folder)}</div>
        <ul className="gk-z-b">{files.map((p) => <li key={p} className={(red[p] === 2 ? 'is-c' : red[p] ? 'is-r' : '') + (flash === p ? ' is-flash' : '')}><GkIco d={false} /><span>{p}</span></li>)}</ul>
      </div>
      <i className="gk-z-arr" aria-hidden="true" />
      <div className="gk-z is-stage">
        <div className="gk-z-h"><i className="gk-z-box" aria-hidden="true" />{pick(GK_Z.stage)}</div>
        <ul className="gk-z-b">{st.staged.length ? st.staged.map((x) => <li key={pp(x)} className="is-g"><GkIco d={false} /><span>{pp(x)}</span></li>) : <li className="is-empty">{pick(GK_Z.empty)}</li>}</ul>
      </div>
      {noGraph ? null : <GGraph R={rp ? rp.R : null} small cls="gk-z-graph" />}
    </div>
  );
}

// ── Правки сайта Коди (общие для уроков 4–14) ────────────────────────────────
// gkSet(S, 'index.html', (lines) => lines) — меняет файл в папке сайта (по умолчанию ~/Desktop/sayt), не трогая остальное.
function gkSet(S, file, fn, at) {
  const x = gkCopy(S); const p = (at || gkPP(S)).concat(file.split('/'));
  const n = gkNode(x.fs, p); gkPut(x.fs, p, gkFile(fn(n && n.c ? n.c.slice() : [])));
  return x;
}
const gkBody = (line) => (S) => gkSet(S, 'index.html', (L) => { const at = L.findIndex((t) => /<\/body>/.test(t)); L.splice(at < 0 ? L.length : at, 0, '  ' + line); return L; });
const gkSub = (file, from, to) => (S) => gkSet(S, file, (L) => L.map((t) => t.split(from).join(to)));
const GK_ED = {
  menu: gkBody('<nav>Bosh sahifa | Robotlar | Aloqa</nav>'),
  colour: gkSub('style.css', '#FA4F28', '#2563EB'),
  aloqa: gkBody('<p>Aloqa: kodi@example.com</p>'),
  rasm: gkBody('<img src="rasmlar/fon.jpg" alt="Fon">'),
  hello: gkSub('index.html', '<h1>Salom!</h1>', '<h1>Assalomu alaykum!</h1>'),
  unlink: (S) => gkSet(S, 'index.html', (L) => L.filter((t) => !/<link /.test(t)))
};
// Сайт с историей: steps — [[правка, подпись], …] после первого commit «Add first version».
function gkSiteHist(steps, o) {
  let x = gkHist(gkWorld(Object.assign({ cwd: gkPP(null, o && o.proj) }, o || {})), ['git init', 'git add .', 'git commit -m "Add first version"']);
  (steps || []).forEach(([ed, msg]) => { x = gkHist(GK_ED[ed] ? GK_ED[ed](x.S) : ed(x.S), ['git add .', 'git commit -m "' + msg + '"']); });
  return x.S;
}
const GK_H4 = [['menu', 'Add menu'], ['colour', 'Change colour'], ['aloqa', 'Add contacts']];
const gkSiteRp = (S) => gkRepoOf(S, gkPP(S));
const gkSnapOf = (S, id) => { const x = gkSiteRp(S); return x && x.R.commits[id] ? x.R.commits[id].snap : null; };
