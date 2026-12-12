// ── Проба нового вида (заказчик, 11.12.2026: «мне вот эта вот понравилась» — значения в коде и одно окно результата) ──────────────
// Подключается только в пробную сборку (tools/js22/build-proba.mjs → lessons/test/91-js37-proba.jsx); настоящий урок 37 её не видит:
// j22.helpers.jsx зовёт J37P, только если он есть (typeof J37P === 'object').
// 1) Значения прямо в строке кода: у строки, где коробка получила значение, справа бледная метка «имя: значение».
// 2) Одно окно результата: вкладки «Sahifa | Konsol | Xotira» (и «Bosishlar», если были нажатия). Вкладка сама открывается там,
//    где сейчас что-то изменилось; на остальных — точка «тут новое». В живом режиме (ученик сам жмёт на странице) окно не переключается.
const J37P_UI = {
  page: L3('Sahifa', 'Страница', 'Page'),
  con: L3('Konsol', 'Консоль', 'Console'),
  mem: L3('Xotira', 'Память', 'Memory'),
  clk: L3('Bosishlar', 'Нажатия', 'Clicks')
};
const j37Short = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const j37Val = (v) => {
  if (isDomList(v)) return 'NodeList(' + v.items.length + ')';
  if (isDomEl(v)) return domLabel(v.n);
  return memShow(v);
};
// Метка значения у строки n: объявление (let / const / var) — всегда, когда коробка уже есть; присваивание (x = …, x += …, x++) — на своём шаге.
function j37Inline(t, n, A) {
  if (typeof J37V === 'number' && J37V !== 0 && J37V !== 3) return null;
  if (!A || !A.mem || A.scanning) return null;
  const m = /^\s*(?:(let|const|var)\s+)?([A-Za-z_$][\w$]*)\s*(=(?!=)|\+=|-=|\*=|\/=|\+\+|--)/.exec(t);
  if (!m) return null;
  if (!m[1] && A.cur !== n) return null;
  const b = A.mem.find((x) => x.name === m[2] && !x.fr);
  if (!b || isFnV(b.val)) return null;
  const hot = A.cur === n || b.nw || b.ch;
  return <span key="j37iv" className={'j37p-iv' + (hot ? ' is-hot' : '')} translate="no">{m[2]}: <b>{j37Short(j37Val(b.val), 30)}</b></span>;
}
function J37Tabs({ title, frame, items, empty, mem, rows, journal, waiting, A, live, res, extra, pageIn }) {
  const pick = usePick();
  const nar6 = useJ37Narrow();
  const v6 = typeof J37V === 'number' && J37V === 6 && !nar6 && res !== undefined;   // только где экран дал «Natija» (J37Side)
  const n = A ? (A.shown || []).length : 0;
  const memSig = A ? (A.mem || []).filter((b) => !b.fr).map((b) => b.name + ':' + j37Val(b.val)).join('|') : '';
  const pageSig = A ? (A.ev9 || []).length + ':' + (A.ev4 || []).length + ':' + JSON.stringify(A.w4 || {}) : '';
  const rn = (rows || []).length;
  const [tab, setTab] = useState(v6 ? 'res' : 'page');
  const [dots, setDots] = useState({});
  const prev = useRef({ n: 0, mem: '', page: '', rn: 0 });
  useEffect(() => {
    if (!A) { prev.current = { n: 0, mem: '', page: '', rn: 0 }; setDots({}); setTab(v6 ? 'res' : 'page'); return; }
    const p = prev.current;
    const d = {};
    let to = null;
    if (n > p.n) { d.con = 1; to = 'con'; }
    if (pageSig !== p.page) { d.page = 1; if (!to) to = 'page'; }
    if (memSig !== p.mem) { d.mem = 1; if (!to) to = 'mem'; }
    if (rn > p.rn) d.clk = 1;
    if (live || v6) to = null;
    if (to) setTab(to);
    setDots((o) => { const x = Object.assign({}, o, d); if (to) delete x[to]; return x; });
    prev.current = { n, mem: memSig, page: pageSig, rn };
  }, [A ? A.k : -1, n, memSig, pageSig, rn]); // eslint-disable-line react-hooks/exhaustive-deps
  if (v6) {   // три зоны (11.12.2026): «Natija» крупно, остальное — полоской кнопок под ним, открывается на том же месте
    const br = <PaperBrowser title={title} url="index.html" cls="c1-br j1-br je-br j37p-br"><div className="j1-win je-win"><div className="j1-pagearea je-pagearea">{frame}</div>{waiting ? <div className="je5-wait" translate="no">{pick(UI.done)} · {pick(UI.waiting)}</div> : null}</div></PaperBrowser>;
    const X = (extra || []).filter(Boolean);
    const TT = [['res', J37V_UI.res]].concat(pageIn ? [] : [['page', J37P_UI.page]], [['con', J37P_UI.con], ['mem', J37P_UI.mem]], X.map((e) => [e.k, e.l]), rn ? [['clk', J37P_UI.clk]] : []);
    const go6 = (t) => { setTab(t); setDots((o) => { const x = Object.assign({}, o); delete x[t]; return x; }); };
    return (
      <div className="j37p-res j37p-wide">
        <div className="j37p-panes">
          <div className={'j37p-pane is-main' + (tab === 'res' ? ' is-on' : '')}>{res || (pageIn ? null : <div className="j37p-wait">{pick(J37V_UI.wait)}</div>)}{pageIn ? br : null}</div>
          {pageIn ? null : <div className={'j37p-pane is-page' + (tab === 'page' ? ' is-on' : '')}>{br}</div>}
          <div className={'j37p-pane is-con' + (tab === 'con' ? ' is-on' : '')}><DomConsole items={items} empty={empty} /></div>
          <div className={'j37p-pane is-mem' + (tab === 'mem' ? ' is-on' : '')}>{mem}</div>
          {X.map((e) => <div key={e.k} className={'j37p-pane is-x' + (tab === e.k ? ' is-on' : '')}>{e.el}</div>)}
          {rn ? <div className={'j37p-pane is-clk' + (tab === 'clk' ? ' is-on' : '')}>{journal}</div> : null}
        </div>
        <div className="j37p-strip" role="tablist">
          {TT.map(([k, l]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} className={(tab === k ? 'is-on' : '') + (k === 'res' ? ' is-res' : '') + (dots[k] && tab !== k ? ' has-dot' : '')} onClick={() => go6(k)}>{pick(l)}{k === 'clk' ? ' ' + rn : ''}</button>
          ))}
        </div>
      </div>
    );
  }
  if (typeof J37V === 'number' && J37V >= 5) <div className="j37p-res"><PaperBrowser title={title} url="index.html" cls="c1-br j1-br je-br j37p-br"><div className="j1-win je-win"><div className="j1-pagearea je-pagearea">{frame}</div></div></PaperBrowser></div>;
  const go = (t) => { setTab(t); setDots((o) => { const x = Object.assign({}, o); delete x[t]; return x; }); };
  const T = [['page', J37P_UI.page], ['con', J37P_UI.con], ['mem', J37P_UI.mem]].concat(rn ? [['clk', J37P_UI.clk]] : []);
  return (
    <div className="j37p-res">
      <div className="j37p-tabs" role="tablist">
        {T.map(([k, l]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} className={(tab === k ? 'is-on' : '') + (dots[k] && tab !== k ? ' has-dot' : '')} onClick={() => go(k)}>
            {pick(l)}{k === 'clk' ? ' ' + rn : ''}
          </button>
        ))}
      </div>
      <div className="j37p-panes">
        <div className={'j37p-pane is-page' + (tab === 'page' ? ' is-on' : '')}>
          <PaperBrowser title={title} url="index.html" cls="c1-br j1-br je-br j37p-br">
            <div className="j1-win je-win">
              <div className="j1-pagearea je-pagearea">{frame}</div>
              {waiting ? <div className="je5-wait" translate="no">{pick(UI.done)} · {pick(UI.waiting)}</div> : null}
            </div>
          </PaperBrowser>
        </div>
        <div className={'j37p-pane is-con' + (tab === 'con' ? ' is-on' : '')}><DomConsole items={items} empty={empty} /></div>
        <div className={'j37p-pane is-mem' + (tab === 'mem' ? ' is-on' : '')}>{mem}</div>
        {rn ? <div className={'j37p-pane is-clk' + (tab === 'clk' ? ' is-on' : '')}>{journal}</div> : null}
      </div>
    </div>
  );
}
const J37P = { iv: j37Inline, Tabs: J37Tabs };

// ── Варианты разгрузки экрана показа (заказчик, 11.12.2026: «покажи на реальных примерах») — ?v=1…4 в адресе плеера ──────────
// v=1 прожектор: ярко только текущая строка, под кодом одна плашка с её результатом; таблица, «Hisob» и окно свёрнуты в кнопки.
// v=2 один вид: на экране map — конвейер «элемент → функция → ответ» и новый массив; без таблицы, «Hisob», консоли и «Xotira».
// v=3 короткий код: данные массива свёрнуты в одну строку «[4 ta ▸]» (нажатие раскрывает); остальное — как в пробе с вкладками.
// v=4 вместе: 1 + 2 + 3.
const J37V = (() => { try { const m = /[?&]v=(\d)/.exec(window.location.search); return m ? +m[1] : 6; } catch (e) { return 6; } })();   // по умолчанию — три зоны / два шага (11.12.2026)
const J37V_UI = {
  items: L3('{n} ta', '{n} шт.', '{n} items'),
  newArr: L3('yangi massiv', 'новый массив', 'new array'),
  tbl: L3('Jadval', 'Таблица', 'Table'),
  win: L3('Konsol va Xotira', 'Консоль и Память', 'Console and Memory'),
  wait: L3('Kod ishga tushadi…', 'Код запускается…', 'The code is starting…'),
  want: L3('Kerak', 'Нужно', 'Needed'),
  got: L3('Chiqdi', 'Вышло', 'Got'),
  all: L3('Butun kod', 'Весь код', 'Whole code'),
  less: L3('Yig\'ish', 'Свернуть', 'Collapse'),
  res: L3('Natija', 'Результат', 'Result'),
  calc: L3('Hisob', 'Расчёт', 'Calculation'),
  conds: L3('Shartlar', 'Условия', 'Conditions')
};
// Строки кода со свёрнутым литералом массива объектов (let team = [ … ];).
function j37Fold(code, lines, A, open, onTap, pick) {
  const out = [];
  for (let i = 0; i < code.length; i += 1) {
    const m1 = /^\s*(let|const)\s+([A-Za-z_$][\w$]*)\s*=\s*\[(\s*\{.*\})\s*\];?\s*$/.exec(code[i]);
    if (m1 && !open && (m1[3].match(/\{/g) || []).length >= 2) {
      const c = A ? execCls(A, i + 1) : '';
      out.push(codeLine('fold' + i, jsParts(m1[1] + ' ' + m1[2] + ' = [').concat([<span key="fb" className="j37p-fold">{pick(fillL(J37V_UI.items, { n: (m1[3].match(/\{/g) || []).length }))} ▸</span>], jsParts('];')), { d: 0, cls: ' j1-line j37p-foldl' + c + (A ? '' : ' j2-dim'), onTap }));
      continue;
    }
    const m = /^\s*(let|const)\s+([A-Za-z_$][\w$]*)\s*=\s*\[\s*$/.exec(code[i]);
    let j = i + 1;
    while (m && j < code.length && !/^\s*\];?\s*$/.test(code[j])) j += 1;
    if (!m || open || j >= code.length || j - i < 3) { out.push(lines[i]); continue; }
    let cls = ' j1-line j37p-foldl';
    for (let x = i + 1; x <= j + 1; x += 1) { const c = A ? execCls(A, x) : ''; if (c.indexOf('is-exec') >= 0) { cls += ' is-exec'; break; } if (c.indexOf('is-past') >= 0 && cls.indexOf('is-past') < 0) cls += ' is-past'; }
    out.push(codeLine('fold' + i, jsParts(m[1] + ' ' + m[2] + ' = [').concat([<span key="fb" className="j37p-fold">{pick(fillL(J37V_UI.items, { n: j - i - 1 }))} ▸</span>], jsParts('];')), { d: 0, cls: cls + (A ? '' : ' j2-dim'), onTap }));
    i = j;
  }
  return out;
}
// Результат текущей строки одной плашкой: «rich = [false, true, …]» или вывод console.log.
function j37Plate(code, A) {
  if (!A || !A.cur) return null;
  const t = String(code[A.cur - 1] || '');
  const m = /^\s*(?:let|const|var)?\s*([A-Za-z_$][\w$]*)\s*(?:=(?!=)|\+=|-=)/.exec(t);
  if (m) { const b = (A.mem || []).find((x) => x.name === m[1] && !x.fr); if (b && !isFnV(b.val)) return { k: m[1] + ' =', v: j37Val(b.val) }; }
  if (/console\.log/.test(t)) { const s = (A.shown || []).filter((x) => x.line === A.cur); const last = s[s.length - 1]; if (last) return { k: 'console', v: last.text }; }
  return null;
}
function J37Conveyor({ code, T, A, pick }) {
  const rows = A ? chkRows(T, A.k, pick) : [];
  const line = code.find((l) => /\.map\(/.test(l)) || '';
  const mm = /([A-Za-z_$][\w$]*)\s*=\s*([A-Za-z_$][\w$]*)\.map\(\s*([A-Za-z_$][\w$]*)/.exec(line);
  if (!rows.length || !mm) return null;
  return (
    <div className="j37p-conv" translate="no">
      {rows.map((r) => (
        <div key={r.n} className={'j37p-cv is-' + r.st}>
          <span className="j37p-cv-el">{r.el}</span><i>→</i><span className="j37p-cv-fn">{mm[3]}</span><i>→</i><b>{r.st === 'found' ? r.ans : r.st === 'now' ? '…' : ''}</b>
        </div>
      ))}
      <div className="j37p-cv-arr"><em>{mm[1]}</em> = [{rows.map((r, i) => <span key={i} className={r.st === 'found' ? 'is-on' : ''}>{r.st === 'found' ? r.ans : '_'}{i < rows.length - 1 ? ', ' : ''}</span>)}]<small>{pick(J37V_UI.newArr)}</small></div>
    </div>
  );
}
function J37Scene({ v, code, T, A, P, lines, Base, cls, runs }) {
  const Sc = (o) => <Scene cls={(cls || '') + ' j37p-v' + v} left={o.left} right={o.right} />;
  const pick = usePick();
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(null);
  const spot = v === 1 || v >= 4, conv = v === 2 || v >= 4, fold = v === 3 || v >= 4;
  const narrow = useJ37Narrow();
  const [full, setFull] = useState(false);
  const L = fold ? j37Fold(code, lines, A, open, () => setOpen((x) => !x), pick) : lines;
  const plate = spot ? j37Plate(code, A) : null;
  const cv = conv ? <J37Conveyor code={code} T={T} A={A} pick={pick} /> : null;
  const codeEl = <KzCode lines={L} cls={'kz-code-sm j1-js j1-num' + (spot ? ' j37p-spot' : '')} />;
  if (v === 3) return Sc(Base(codeEl));
  if (v === 6 && !narrow) return Sc({ left: <>{runs}{codeEl}</>, right: <J37Side P={P} A={A} code={code} T={T} calc={A ? <Hisob code={code} tr={T} A={A} /> : null} tbl={A ? <CheckTable rows={chkRows(T, A.k, pick)} /> : null} /> });
  if (v >= 5 && narrow) {   // телефон, два шага: до запуска — только код; после — одна строка кода и результат крупно
    if (!A) return Sc({ left: <>{runs}{codeEl}<div className="j37p-wait">{pick(J37V_UI.wait)}</div></>, right: null });
    const mapLn = code.findIndex((l) => /\.map\(/.test(l)) + 1;
    const n = A.cur || mapLn;
    const one = full ? L : [codeLine('one', jsParts(String(code[n - 1] || '').trim()), { d: 0, cls: ' j1-line is-exec' })];
    return Sc({ left: <>
      {runs}
      <div className="j37p-one" style={full ? null : { '--ln': n - 1 }}>
        <KzCode lines={one} cls={'kz-code-sm j1-js' + (full ? ' j1-num j37p-spot' : '')} />
        <button type="button" className="j37p-one-t" onClick={() => setFull((x) => !x)}>{pick(full ? J37V_UI.less : J37V_UI.all)} {full ? '▴' : '▾'}</button>
      </div>
      {plate ? <div className="j37p-plate kz-a-drop" key={A.k} translate="no"><span>{plate.k}</span> <b>{plate.v}</b></div> : null}
      {cv}
      {code.some((l) => /document\./.test(l)) ? <PageSide10 P={P} A={A} /> : null}
    </>, right: null });
  }
  const chips = spot && !conv ? (
    <div className="j37p-chips">
      <button type="button" className={more === 't' ? 'is-on' : ''} onClick={() => setMore(more === 't' ? null : 't')}>{pick(J37V_UI.tbl)} ▾</button>
      <button type="button" className={more === 'w' ? 'is-on' : ''} onClick={() => setMore(more === 'w' ? null : 'w')}>{pick(J37V_UI.win)} ▾</button>
    </div>
  ) : null;
  const left = <>
    {runs}
    {codeEl}
    {plate ? <div className="j37p-plate kz-a-drop" key={A.k} translate="no"><span>{plate.k}</span> <b>{plate.v}</b></div> : null}
    {chips}
    {more === 't' && A ? <CheckTable rows={chkRows(T, A.k, pick)} /> : null}
    {more === 'w' ? <PageSide10 P={P} A={A} /> : null}
  </>;
  const right = cv || (A ? null : <div className="j37p-wait">{pick(J37V_UI.wait)}</div>);
  return Sc({ left, right });
}
J37P.v = J37V;
J37P.Scene = J37Scene;

function useJ37Narrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 759px)').matches);
  useEffect(() => { const q = window.matchMedia('(max-width: 759px)'); const f = () => setNarrow(q.matches); q.addEventListener('change', f); return () => q.removeEventListener('change', f); }, []);
  return narrow;
}
// Задание, шаг 2 на телефоне: одна строка кода (идёт запуск — текущая; после — строка с полем ученика), «Butun kod», результат крупно.
function J37Step2({ code, lines, A, T, P, n, rows, after, noRes, live }) {
  const pick = usePick();
  const [full, setFull] = useState(false);
  const conv = A && chkRows(T, A.k, pick).length;
  const miss = !A.fresh && rows && rows.length ? rows[0] : null;
  const logs = (A.shown || []).filter((x) => x.type === 'log' || !x.type);
  const plate = miss ? null : j37Plate(code, A) || (!conv && !A.fresh && logs.length ? { k: 'console', v: logs[logs.length - 1].text } : null);
  return <>
    <div className="j37p-one" style={full ? null : { '--ln': n - 1 }}>
      <KzCode lines={full ? lines : [lines[n - 1]]} cls={'kz-code-sm j1-js' + (full ? ' j1-num j37p-spot' : '')} />
      <button type="button" className="j37p-one-t" onClick={() => setFull((x) => !x)}>{pick(full ? J37V_UI.less : J37V_UI.all)} {full ? '▴' : '▾'}</button>
    </div>
    {plate ? <div className="j37p-plate kz-a-drop" key={A.k} translate="no"><span>{plate.k}</span> <b>{plate.v}</b></div> : null}
    {miss ? <div className="j37p-miss kz-a-drop" translate="no">
      <div className="is-want"><span>{pick(J37V_UI.want)}</span><b>{miss.want}</b></div>
      <div className="is-got"><span>{pick(J37V_UI.got)}</span><b>{miss.got}</b></div>
    </div> : null}
    {miss || noRes ? null : <J37Conveyor code={code} T={T} A={A} pick={pick} />}
    {after || null}
    {code.some((l) => /document\./.test(l)) ? <PageSide10 P={P} A={A} live={live} /> : null}
  </>;
}
J37P.useNarrow = useJ37Narrow;
J37P.Step2 = J37Step2;

// Промах без свёртки кода: «Kerak / Chiqdi» по первой видимой строке таблицы прогонов.
function J37Miss({ rows }) {
  const pick = usePick();
  const r = (rows || []).find((x) => !x.hidden) || (rows || [])[0];
  if (!r) return null;
  return <div className="j37p-miss kz-a-drop" translate="no">
    <div className="is-want"><span>{pick(J37V_UI.want)}</span><b>{r.want}</b></div>
    <div className="is-got"><span>{pick(J37V_UI.got)}</span><b>{r.got}</b></div>
  </div>;
}
J37P.Miss = J37Miss;
J37P.on5 = () => J37V >= 5;

J37P.Conv = ({ code, T, A }) => { const pick = usePick(); return <J37Conveyor code={code} T={T} A={A} pick={pick} />; };

// Главный результат для широкого экрана: плашка строки, «Kerak / Chiqdi» при промахе, конвейер map.
function J37Res({ code, T, A, rows }) {
  const pick = usePick();
  if (!A) return null;
  const conv = chkRows(T, A.k, pick).length;
  const miss = !A.fresh && rows && rows.length ? (rows.find((x) => !x.hidden) || rows[0]) : null;
  const logs = (A.shown || []).filter((x) => x.type === 'log' || !x.type);
  const plate = miss ? null : j37Plate(code, A) || (!conv && logs.length ? { k: 'console', v: logs[logs.length - 1].text } : null);
  if (!plate && !miss && !conv) return <div className="j37p-wait">{pick(J37V_UI.wait)}</div>;
  return <>
    {plate ? <div className="j37p-plate kz-a-drop" key={A.k} translate="no"><span>{plate.k}</span> <b>{plate.v}</b></div> : null}
    {miss ? <div className="j37p-miss kz-a-drop" translate="no">
      <div className="is-want"><span>{pick(J37V_UI.want)}</span><b>{miss.want}</b></div>
      <div className="is-got"><span>{pick(J37V_UI.got)}</span><b>{miss.got}</b></div>
    </div> : <J37Conveyor code={code} T={T} A={A} pick={pick} />}
  </>;
}
// Правая колонка широкого экрана: окно «Natija» и полоска деталей (Konsol, Xotira, Hisob, Jadval…).
function J37Side({ P, A, code, T, rows, main, calc, tbl, more, live, page }) {
  const res = main || (A ? <J37Res code={code} T={T} A={A} rows={rows} /> : null);
  const extra = [calc ? { k: 'calc', l: J37V_UI.calc, el: calc } : null, tbl ? { k: 'tbl', l: J37V_UI.tbl, el: tbl } : null].concat(more || []);
  return <PageSide10 P={P} A={A} live={live} res={res || null} extra={extra} pageIn={!!page || (code || []).some((l) => /document\./.test(l))} />;
}
J37P.Side = J37Side;
J37P.w6 = (nar) => J37V === 6 && !nar;
J37P.condL = J37V_UI.conds;
