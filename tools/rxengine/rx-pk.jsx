// =============================================================================
// «ВНУТРИ REACT» — общие части показов Урока 13 (память React: функция выполняется заново, let — новая коробка, useState
// берёт значение из памяти) и Урока 25 (React сравнивает массив зависимостей). Заказчик, 19.12.2026: «покажи в графике и с
// анимациями» → «Да, встрой». Подключать после текстов урока (нужен L3); стили — rx-pk.css.
// =============================================================================
const PK = {
  thisRender: L3("Shu chizish", 'Эта отрисовка', 'This render'),
  renderN: L3("{n}-chizish", 'Отрисовка {n}', 'Render {n}'),
  mem: L3("React xotirasi", 'Память React', 'React memory'),
  memSub: L3("funksiyadan tashqarida", 'вне функции', 'outside the function'),
  empty: L3("hali bo'sh", 'пока пусто', 'empty yet'),
  bell: L3("qayta chizish!", 'перерисовать!', 're-render!'),
  thrown: L3("tashlandi", 'выброшено', 'thrown away'),
  fresh: L3("yangi", 'новая', 'new'),
  fromMem: L3("xotiradan", 'из памяти', 'from memory'),
  order: L3("Tartib", 'Порядок', 'Order'),
  steps: [L3("Chizish", 'Отрисовка', 'Render'), L3("Sahifa ekranda", 'Страница на экране', 'Page on screen'), L3("React solishtiradi", 'React сравнивает', 'React compares'), L3("Effekt", 'Эффект', 'Effect')],
  cmp: L3("React solishtiradi", 'React сравнивает', 'React compares'),
  before: L3("oldin", 'было', 'before'),
  now: L3("endi", 'стало', 'now'),
  first: L3("sahifa ochildi: effekt ishlaydi", 'страница открылась: эффект работает', 'page opened: the effect runs'),
  diff: L3("farq bor: effekt ishlaydi", 'есть разница: эффект работает', 'different: the effect runs'),
  same: L3("hammasi bir xil: effekt jim", 'всё одинаково: эффект молчит', 'all the same: the effect is quiet'),
  none: L3("solishtiradigan narsa yo'q: jim", 'сравнивать нечего: молчит', 'nothing to compare: quiet')
};
const PK_I = {
  lock: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="currentColor" strokeWidth="2" /></svg>,
  bell: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>,
  down: <svg viewBox="0 0 24 60" aria-hidden="true"><path d="M12 4v48M5 44l7 9 7-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  up: <svg viewBox="0 0 24 60" aria-hidden="true"><path d="M12 56V8M5 16l7-9 7 9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
};
// Таймеры экрана (снимаются при уходе); время растягивается вместе с темпом показа (ms1 — «Быстро» в просмотрщике).
function usePkTm() {
  const tm = useRef([]);
  useEffect(() => () => tm.current.forEach(clearTimeout), []);
  return (ms, f) => tm.current.push(setTimeout(f, ms));
}
// Число летит от одной вещи к другой (поверх сцены): from / to — селекторы внутри root.
function usePkFly(root) {
  const [f, setF] = useState(null);
  const fly = (from, to, text, cls) => {
    const r = root.current;
    const a = r && r.querySelector(from), b = r && r.querySelector(to);
    if (!a || !b) return;
    const R = r.getBoundingClientRect(), A = a.getBoundingClientRect(), B = b.getBoundingClientRect();
    const z = r.currentCSSZoom || 1;
    const k = Date.now() + Math.random();
    const at = (E) => ({ x: (E.left - R.left + E.width / 2) / z, y: (E.top - R.top + E.height / 2) / z });
    setF(Object.assign({ k, text, cls }, at(A)));
    requestAnimationFrame(() => requestAnimationFrame(() => setF((o) => (o && o.k === k ? Object.assign({}, o, at(B)) : o))));
    setTimeout(() => setF((o) => (o && o.k === k ? null : o)), 900);
  };
  const el = f ? <span key={f.k} className={'pk-fly' + (f.cls ? ' ' + f.cls : '')} style={{ left: f.x, top: f.y }} translate="no">{f.text}</span> : null;
  return { fly, el };
}
const PkBox = ({ name, v, st, note, dv }) => (
  <div className={'pk-box' + (st ? ' is-' + st : '')} data-pk={dv} translate="no">
    <span className="pk-box-n">{name}</span><b key={String(v)}>{v}</b>{note ? <small>{note}</small> : null}
  </div>
);
// Консоль Chrome одной строкой: n — сколько раз вышла строка (Chrome склеивает одинаковые строки со счётчиком).
const PkCon = ({ n, text }) => (
  <div className="pk-con" translate="no">
    <div className="pk-con-t">Console</div>
    {n ? <div key={n} className="pk-con-r">{n > 1 ? <b>{n}</b> : null}{text}</div> : <div className="pk-con-r is-empty">›</div>}
  </div>
);
// Полоса порядка (Урок 25): st — 1…4 шаг идёт, 5 — эффект промолчал.
function PkOrder({ st }) {
  const pick = usePick();
  return (
    <div className="pk-card pk-order">
      <div className="pk-card-t"><span>{pick(PK.order)}</span></div>
      {PK.steps.map((s, i) => {
        const on = st === i + 1, done = st > i + 1 && i < 3, off = i === 3 && st === 5;
        return <div key={i} className={'pk-step' + (on ? ' is-on' : done ? ' is-done' : '') + (off ? ' is-off' : '')}><i>{i + 1}</i><span>{pick(s)}</span></div>;
      })}
    </div>
  );
}
// Окно «React сравнивает» (Урок 25): cmp = { old: [..] | null, now: [..], v: 'first' | 'wait' | 'diff' | 'same' | 'none' }.
function PkCmp({ deps, cmp }) {
  const pick = usePick();
  const cells = (a) => (a && a.length ? a.map((x, i) => <span key={i} className="pk-cell">{x}</span>) : <span className="pk-cell is-empty">[ ]</span>);
  const verdict = cmp && cmp.v !== 'wait' ? pick(PK[cmp.v]) : '';
  const mark = cmp && cmp.old && cmp.v !== 'wait' && cmp.now.length ? (cmp.v === 'diff' ? '≠' : '=') : '';
  return (
    <div className={'pk-card pk-cmp' + (cmp ? ' is-' + cmp.v : '')} translate="no">
      <div className="pk-card-t"><span>{pick(PK.cmp)}</span><b className="pk-deps">{deps}</b></div>
      <div className="pk-rows">
        <div className="pk-row"><small>{pick(PK.before)}</small>{cmp && cmp.old ? cells(cmp.old) : <span className="pk-cell is-empty">–</span>}</div>
        <div className="pk-sign" key={mark}>{mark}</div>
        <div className="pk-row"><small>{pick(PK.now)}</small>{cmp ? cells(cmp.now) : <span className="pk-cell is-empty">–</span>}</div>
      </div>
      <span key={verdict} className="pk-verdict">{verdict}</span>
    </div>
  );
}
