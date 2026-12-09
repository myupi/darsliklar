// =============================================================================
// УРОК 43 «Финальный проект» — помощники: страница игры, код игры по станциям, прогон, игровое поле в реальном времени, карта станций.
// Основа — j27.helpers.jsx (подключён выше: KINDS, mkPage, runSer, cutT, TimerPane, PageSide10, Scene, Goal …).
// =============================================================================
// Игра идёт до 30 секунд, монета прыгает до 75 раз (400 мс): интервалы живут дольше, чем в Уроках 41–42 (там 30 срабатываний).
JS_LIMITS.interval = 100;
KINDS.game = (l) => [H1(l, 'gameH1'), '<p id="score"></p>', '<p id="time"></p>', '<div id="board"></div>', '<p id="info"></p>'];
TITLES.game = 'gameH1';
CSS_PAGE.push('#board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; max-width: 210px; margin: 6px 0; }',
  '.cell { height: 44px; border-radius: 8px; background-color: lightgray; }', '.cell.coin { background-color: gold; }');

// ── Код игры. Строка: t — шаблон (место ответа «¤»), st — станция (2–8), gap — ключ ответа, ctx — станции, где строка нужна для понимания,
// to — последняя станция, где строка есть, rg — часть для «Nega ishlamayapti?», id — имя строки для поломок, tp — темы курса (S12).
const BTK = '`';
const tplOf = (k, l, a) => BTK + O(k, l).replace('{n}', '${' + a + '}') + BTK;
function gameLines(l) {
  const G = (t, st, o) => Object.assign({ t: t, st: st }, o);
  return [
    G('let score = ¤;', 2, { gap: 'score', tp: [0] }),
    G('let time = ¤;', 2, { gap: 'time', tp: [0] }),
    G('const board = document.querySelector("#board");', 2, { tp: [5] }),
    G('const scoreEl = document.querySelector("#score");', 2, { tp: [5] }),
    G('const timeEl = document.querySelector("#time");', 2, { tp: [5] }),
    G('const info = document.querySelector("#info");', 2, { tp: [5] }),
    G('const cells = [];', 3, { tp: [3] }),
    G('for (let i = 0; i < ¤; i++) {', 3, { gap: 'n', tp: [3] }),
    G('  const cell = document.createElement("div");', 3, { tp: [5, 4] }),
    G('  cell.classList.add("cell");', 3, { tp: [5] }),
    G('  board.append(cell);', 3, { tp: [5] }),
    G('  cells.push(cell);', 3, { tp: [7] }),
    G('}', 3, { tp: [3] }),
    G('let coinCell = null;', 4, { tp: [0] }),
    G('function moveCoin() {', 4, { ctx: [5], rg: 'move', tp: [2] }),
    G('  cells.forEach(¤);', 5, { gap: 'clr', rg: 'move', tp: [7] }),
    G('  coinCell = ¤;', 4, { gap: 'rand', id: 'sel', rg: 'move', tp: [9] }),
    G('  coinCell.classList.add("coin");', 4, { rg: 'move', tp: [5] }),
    G('}', 4, { ctx: [5], rg: 'move', tp: [2] }),
    G('function clearCoin(c) {', 5, { tp: [2] }),
    G('  c.classList.remove("coin");', 5, { tp: [5] }),
    G('}', 5, { tp: [2] }),
    G('moveCoin();', 4, { tp: [2] }),
    G('moveCoin();', 5, { to: 5, ctx: [5] }),
    G('moveCoin();', 5, { to: 5, ctx: [5] }),
    G('function hit(event) {', 6, { ctx: [7], rg: 'hit', tp: [2] }),
    G('  if (¤) {', 6, { gap: 'cond', rg: 'hit', tp: [1, 6] }),
    G('    score++;', 6, { ctx: [7], id: 'inc', rg: 'hit', tp: [0] }),
    G('    scoreEl.textContent = ¤;', 7, { gap: 'text', rg: 'hit', tp: [8, 5] }),
    G('    moveCoin();', 6, { ctx: [7], rg: 'hit', tp: [2] }),
    G('  }', 6, { ctx: [7], rg: 'hit' }),
    G('}', 6, { ctx: [7], rg: 'hit' }),
    G('board.addEventListener("click", hit);', 6, { tp: [6] }),
    G('function tick() {', 8, { rg: 'tick', tp: [2] }),
    G('  time--;', 8, { rg: 'tick', tp: [0] }),
    G('  timeEl.textContent = ' + tplOf('timeT', l, 'time') + ';', 8, { rg: 'tick', tp: [8, 5] }),
    G('  if (time ¤ 0) {', 8, { gap: 'sign', rg: 'tick', tp: [1] }),
    G('    clearInterval(¤);', 8, { gap: 'stop', id: 'stop', rg: 'tick', tp: [10] }),
    G('    clearInterval(timeId);', 8, { rg: 'tick', tp: [10] }),
    G('    info.textContent = ¤;', 8, { gap: 'end', rg: 'tick', tp: [8, 5] }),
    G('  }', 8, { rg: 'tick' }),
    G('}', 8, { rg: 'tick' }),
    G('const coinId = setInterval(moveCoin, ¤);', 8, { gap: 'speed', rg: 'tick', tp: [10] }),
    G('const timeId = setInterval(tick, 1000);', 8, { rg: 'tick', tp: [10] })
  ];
}
// Верные ответы по умолчанию (для всего, что ученик ещё не вписывал или уже вписал верно).
const gameAns = (l) => ({ score: '0', time: '10', n: '9', rand: 'cells[Math.floor(Math.random() * cells.length)]', clr: 'clearCoin', cond: 'event.target === coinCell', text: tplOf('score', l, 'score'), sign: '===', stop: 'coinId', speed: '1000', end: tplOf('over', l, 'score') });
// Код на станции stage: строки st ≤ stage ≤ to; vals — переопределённые ответы; sub — подмена целой строки по id (поломки S10).
function buildCode(l, stage, vals, sub) {
  const A = Object.assign(gameAns(l), vals || {});
  const ln = gameLines(l).filter((x) => x.st <= stage && (x.to == null || x.to >= stage));
  const code = ln.map((x) => (sub && x.id && sub[x.id] != null ? sub[x.id] : x.gap ? x.t.replace('¤', A[x.gap]) : x.t));
  return { code: code, ln: ln };
}
const gameCtx = {};
// Прогон кода игры. click: нажать на две другие клетки, потом на монету (монету находит первый проход с тем же зерном). Возвращает { code, ln, tr (для показа), T (полный) }.
const coinOf = (t0) => {
  const st = dom4At(t0, mainN(t0));
  const ix = Object.keys(st).map(Number).filter((k) => dom4Toks(st[k].c || '').indexOf('coin') >= 0);
  return ix.length ? ix[0] : null;
};
function runGame(P, l, stage, vals, o) {
  o = o || {};
  const L = buildCode(l, stage, vals, o.sub);
  const seed = o.seed == null ? 7 : o.seed;
  let clicks = [];
  if (o.click) {
    const t0 = domTrace10(L.code, P.pg, 'script.js', { clicks: [], seed: seed });
    const coin = coinOf(t0);
    const cells = Object.keys(t0.created9 || {}).map(Number).sort((a, b) => a - b);
    const others = cells.filter((x) => x !== coin);
    if (coin != null && others.length > 1) clicks = [{ ix: others[0], dt: 100 }, { ix: others[1], dt: 100 }, { ix: coin, dt: 100 }];
  }
  const tr0 = domTrace10(L.code, P.pg, 'script.js', { clicks: clicks, seed: seed });
  const tr = cutT(tr0, o.cap || 12000);
  return { L: L, code: L.code, ln: L.ln, tr: tr, T: fullOf(tr), clicks: clicks };
}
const numAt = (T, name) => { const b = memVal(T, name); return b && typeof b.val === 'number' ? b.val : b ? Number(b.val) : null; };
// Выборка значений выражения «coinCell = v» на заглушках клеток c0…c(N-1): { vals } или { syn / err }.
function sampleCell(v, N, n) {
  const cs = 'const cells = [' + Array.from({ length: N }, (_, i) => '"c' + i + '"').join(', ') + '];';
  const lines = [cs, 'let coinCell = null;', 'coinCell = ' + v + ';', 'console.log(coinCell);'];
  const vals = [];
  for (let i = 0; i < n; i += 1) {
    const tr = jsTrace(lines, 'script.js', { seed: 3 + i * 17 });
    if (tr.syn) return { syn: true };
    const e = tr.items.find((x) => x.type === 'err' && !x.inf);
    if (e) return { err: e.text };
    const lg = tr.items.filter((x) => x.type === 'log');
    vals.push(lg.length ? lg[lg.length - 1].text : 'undefined');
  }
  return { vals: vals };
}

// ── Код на экране: строки не своей станции сворачиваются в одну серую «… N qator» ───────────────────────────────────────────────────────
// vis(x) — показывать ли строку; open — ключ ответа, где стоит поле (gapNode); future — ключи ответов, скрытые «…» до своего раунда; extra(i, x) — свой класс строки.
function gameRows(code, ln, A, o) {
  const pick = usePick();
  const rows = [];
  let hid = 0, hidAt = 0;
  const flush = () => { if (hid) { rows.push(codeLine('f' + hidAt, [<span key="f" className="je-fold">{'… ' + pick(jeFill(UI.foldRows, { n: hid }))}</span>], { d: 0, cls: 'j1-line je-foldrow g28-fold' })); hid = 0; } };
  code.forEach((t, i) => {
    const x = ln[i];
    if (!o.vis(x)) { if (!hid) hidAt = i; hid += 1; return; }
    flush();
    const ex = o.extra ? o.extra(i, x) : {};
    const cls = (A ? execCls(A, i + 1) : '') + (ex.cls || '');
    const gn = x.gap ? (o.gaps && o.gaps[x.gap]) || (x.gap === o.open ? o.gapNode : null) : null;
    if (gn) {
      rows.push(gapLine('l' + i, x.t, gn, { cls: 'is-hl j1-line' + cls, onTap: ex.onTap, disabled: ex.disabled }));
      return;
    }
    const shownT = x.gap && o.future && o.future.indexOf(x.gap) >= 0 ? x.t.replace('¤', '…') : t;
    const tt = String(shownT).trim();
    const parts = A && !A.scanning && A.cur === i + 1 && A.k ? domRdParts(tt, A.mem) : jsParts(tt);
    rows.push(codeLine('l' + i, parts, Object.assign({ d: indOf(shownT), cls: 'j1-line' }, ex, { cls: cls + (o.tcls ? o.tcls(x) : '') + (ex.cls || '') })));
  });
  flush();
  return rows;
}

// ── Игровое поле в реальном времени (S1 играет само, S9 и S11 — ученик) ──────────────────────────────────────────────────────────────────
// time0 — секунд, speed — мс между прыжками монеты, endOf(score) — итоговая строка, auto — игра идёт сама (S1), run — номер запуска (меняется — игра начинается),
// onEnd(score), onHit(), locked — нельзя нажимать. Окно Chrome с тем же видом, что у страницы урока.
function GameBoard({ time0, speed, endOf, auto, run, onEnd, onHit, locked, cls, idle, pageUp }) {
  const pick = usePick();
  const lang = useLang();
  const [g, setG] = useState({ ph: 'idle', score: 0, time: time0 || 10, coin: -1, press: -1, miss: -1 });
  const gr = useRef(g);
  gr.current = g;
  const tm = useRef({ coin: null, time: null, auto: null, n: 0 });
  const rnd = (prev) => { let c = Math.floor(Math.random() * 9); if (c === prev) c = (c + 1 + Math.floor(Math.random() * 8)) % 9; return c; };
  const clear = () => { clearInterval(tm.current.coin); clearInterval(tm.current.time); clearTimeout(tm.current.auto); };
  const start = () => {
    clear();
    tm.current.n = 0;
    setG({ ph: 'run', score: 0, time: time0 || 10, coin: rnd(-1), press: -1, miss: -1 });
    tm.current.coin = setInterval(() => setG((s) => (s.ph === 'run' ? Object.assign({}, s, { coin: rnd(s.coin) }) : s)), speed || 1000);
    tm.current.time = setInterval(() => setG((s) => (s.ph === 'run' ? (s.time <= 1 ? Object.assign({}, s, { time: 0, ph: 'end' }) : Object.assign({}, s, { time: s.time - 1 })) : s)), 1000);
  };
  useEffect(() => { if (run) start(); return clear; }, [run]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (g.ph !== 'end') return;
    clear();
    if (onEnd) onEnd(g.score);
  }, [g.ph]); // eslint-disable-line react-hooks/exhaustive-deps
  const hit = (i, byBot) => {
    const s = gr.current;
    if (s.ph !== 'run') return;
    if (i === s.coin) {
      if (!byBot) sfx('pop', true);
      if (onHit) onHit();
      setG((x) => Object.assign({}, x, { score: x.score + 1, coin: rnd(x.coin), press: i }));
      setTimeout(() => setG((x) => (x.press === i ? Object.assign({}, x, { press: -1 }) : x)), 260);
    } else if (!byBot) {
      setG((x) => Object.assign({}, x, { miss: i }));
      setTimeout(() => setG((x) => (x.miss === i ? Object.assign({}, x, { miss: -1 }) : x)), 260);
    }
  };
  // Игра сама: на новую монету «нажимает» через ~половину прыжка, каждую третью пропускает.
  useEffect(() => {
    if (!auto || g.ph !== 'run') return;
    tm.current.n += 1;
    if (tm.current.n % 3 === 0) return;
    const c = g.coin;
    tm.current.auto = setTimeout(() => hit(c, true), Math.max(120, (speed || 1000) * 0.45));
    return () => clearTimeout(tm.current.auto);
  }, [g.coin, g.ph, auto]); // eslint-disable-line react-hooks/exhaustive-deps
  const on = g.ph !== 'idle';
  const endT = g.ph === 'end' ? (endOf ? endOf(g.score) : fillT('over', lang, { n: g.score })) : '';
  return (
    <PaperBrowser title={pick(OUT.gameH1)} url="index.html" cls={'c1-br j1-br g28-br ' + (cls || '')}>
      <div className={'g28-pg' + (g.ph === 'end' ? ' is-end' : '')} translate="no">
        <h1>{pick(OUT.gameH1)}</h1>
        <p>{on ? fillT('score', lang, { n: g.score }) : ''}</p>
        <p>{on ? fillT('timeT', lang, { n: g.time }) : ''}</p>
        <div className="g28-grid">
          {Array.from({ length: 9 }, (_, i) => (
            <button key={i} type="button" data-v={'c' + i} disabled={locked || auto || g.ph !== 'run'} onClick={() => hit(i, false)}
              className={'g28-cell' + (on && g.ph === 'run' && g.coin === i ? ' is-coin' : '') + (g.press === i ? ' is-press' : '') + (g.miss === i ? ' is-miss' : '')} aria-label={'cell ' + (i + 1)} />
          ))}
        </div>
        <p className="g28-info">{endT}</p>
        {g.ph !== 'run' && idle && !auto ? <button type="button" data-v="gstart" className="g28-start key-b is-ready" disabled={locked} onClick={start}>{pick(g.ph === 'end' ? UI.again : UI.start)}</button> : null}
      </div>
    </PaperBrowser>
  );
}

// ── Карта станций: семь точек, пройденные горят, текущая — оранжевая ───────────────────────────────────────────────────────────────────
function StMap({ k, all, onlyNames }) {
  const pick = usePick();
  const names = pick(UI.stations);
  return (
    <div className="g28-map" translate="no">
      {names.map((nm, i) => {
        const st = i + 2;
        const cls = all || st < k ? ' is-done' : st === k ? ' is-now' : '';
        return <span key={i} className={'g28-st' + cls}><i>{all || st < k ? CHECK_SVG : i + 1}</i>{onlyNames === false ? null : <em>{nm}</em>}</span>;
      })}
    </div>
  );
}
