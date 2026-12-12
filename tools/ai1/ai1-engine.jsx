// Движок модуля «ИИ» — копия движка урока 17 CSS (tools/css17/c17-engine.jsx) с расширенным списком свойств.
// =============================================================================
// ДВИЖОК УРОКА 17 КУРСА CSS «Финальный проект» (11.11.2026) — копия движка урока 16 (tools/css16/c16-screens.jsx)
// с картинками-файлами (FILES, как в уроке 4: фон url("…") и тег img) и align-self. Экраны — c17-screens.jsx.
// Ниже — исходное описание движка урока 16.
// ЭКРАНЫ УРОКА 16 КУРСА CSS «Адаптивность» (облик «Редактор», 07.11.2026). Основа кода — урок 15 (tools/css15/).
// Типы заданий — по разделу 3а навыка: s3 вписать 100% — s4 px или %; s6 вписать 600px — s7 сработает ли @media;
// s9 вписать none — s10 в @media или всегда; s12 исправить условие без скобок — s13 найти правило; w1 правило @media
// целиком (спрятать баннер на телефоне); s14 своя адаптивная страница; q1 верно или нет.
// Честный браузер: ширина окна (vw) — настоящая ширина страницы (800 — компьютер, 360 — телефон), страница уменьшается,
// чтобы влезть в окно урока; @media (max-width / min-width) решает по этой ширине, условие проверяет matchMedia. Бумаги нет.
// =============================================================================
const normT = (s) => String(s || '').replace(/\s+/g, '').toLowerCase();


// ── CSS ДВИЖОК УРОКА ───────────────────────────────────────────────────────
const CSS_PROPS = ['color', 'background-color', 'font-size', 'font-family', 'font-weight', 'text-align', 'text-decoration', 'width', 'height', 'padding', 'margin', 'border', 'box-sizing', 'border-radius', 'box-shadow', 'border-top', 'border-right', 'border-bottom', 'border-left', 'display', 'flex-direction', 'justify-content', 'align-items', 'gap', 'flex-wrap', 'position', 'top', 'right', 'bottom', 'left', 'transform', 'cursor', 'transition', 'animation',
  'background-image', 'background-repeat', 'background-size', 'align-self',
  // Модуль «ИИ» (11.11.2026): сайты, которые «делает» ИИ, — современные лендинги.
  'flex', 'line-height', 'opacity', 'letter-spacing', 'margin-bottom', 'margin-top', 'max-width',
  // Урок 2 модуля «ИИ»: облик под аудиторию.
  'text-transform',
  // Урок 4: неон и «пиксельные» тени.
  'text-shadow',
  // Урок 5: поведение сайта — появление по очереди, точка вращения.
  'animation-delay', 'transform-origin',
  // Урок 5: широкий блок (вопросы, контакты) — на всю строку.
  'flex-basis'];
const cssOk = (p, v) => {
  if (CSS_PROPS.indexOf(p) < 0 || !v) return false;
  try { return typeof CSS === 'undefined' || !CSS.supports ? true : CSS.supports(p, v); } catch (e) { return false; }
};
// Русские (кириллические) буквы вместо латинских (09.11.2026, проход «слабого ученика»): «рх», «р» выглядят как px, p —
// своя причина раньше любой проверки, иначе ученик видит «верный» ответ и не понимает отказа.
const CYR_MSG = L3("Harflar kirillchada yozilganga o'xshaydi. Bu maydonga lotin harflarida yozish kerak: klaviaturada EN tilini tanlang-da, qayta yozing.",
  'Похоже, буквы набраны по-русски. В CSS пишут английскими буквами: переключи клавиатуру на EN и набери ещё раз.',
  'Looks like some letters are Cyrillic. CSS uses English letters: switch your keyboard to EN and type again.');
const cyrIn = (...vs) => (vs.some((x) => /[\u0400-\u04FF]/.test(String(x == null ? '' : x))) ? CYR_MSG : null);
// Лишняя «;» в конце значения (ученик помнит, что правило кончается ею) — не ошибка: значение без неё.
const noSemi = (s) => String(s || '').replace(/[“”«»„]/g, '"').trim().replace(/;+\s*$/, '').trim();
// Образец на третьей ступени помощи (09.11.2026, проход «слабого ученика»): третья подсказка звучит словами — без
// символов, а на экране под кодом печатью стоит готовый ответ; ученик переписывает его сам и жмёт «Проверить».
const HELP_CODE = L3('Namuna', 'Образец', 'Example');
function HelpCode({ code }) {
  const pick = usePick();
  return <div className="kz-helpcode" translate="no"><span>{pick(HELP_CODE)}</span><code>{code}</code></div>;
}
// Селектор: тег, .class или #id (ровно один простой селектор, как в уроке); иное — ничего не выбирает.
// Селектор: тег, .class или #id (ровно один простой селектор, как в уроке), с :hover на конце или без.
// «.tugma :hover» (с пробелом) — уже другой селектор: «то, над чем мышь, внутри .tugma»; у кнопки внутри ничего нет.
function selOf(raw) {
  let s = String(raw || '').trim();
  let hover = false;
  const h = /^(\S+):hover$/.exec(s);
  if (h) { hover = true; s = h[1]; }
  let m = /^\.(-?[A-Za-z_][\w-]*)$/.exec(s);
  if (m) return { kind: 'cls', name: m[1], spec: 10 + (hover ? 10 : 0), hover };
  m = /^#(-?[A-Za-z_][\w-]*)$/.exec(s);
  if (m) return { kind: 'id', name: m[1], spec: 100 + (hover ? 10 : 0), hover };
  m = /^([A-Za-z][A-Za-z0-9]*)$/.exec(s);
  if (m) return { kind: 'tag', name: m[1].toLowerCase(), spec: 1 + (hover ? 10 : 0), hover };
  return { kind: 'bad', spec: 0 };
}
function cssParse(text) {
  const rules = [];
  const re = /([^{}]+)\{([^}]*)\}/g;
  let m, n = 0;
  while ((m = re.exec(String(text || '')))) {
    const sel = selOf(m[1]);
    const decls = [];
    m[2].split(';').forEach((d) => {
      const i = d.indexOf(':');
      if (i < 0) return;
      const p = d.slice(0, i).trim().toLowerCase(), v = d.slice(i + 1).trim();
      if (cssOk(p, v)) decls.push({ p, v });
    });
    rules.push({ sel, decls, n: n++ });
  }
  return rules;
}
// @keyframes имя { from { … } 50% { … } to { … } } — рецепт движения. Кадр с неверным выбором (например «50» без %)
// браузер выбрасывает; свойства кадра проверяет Chrome (CSS.supports), как и в правилах.
const KF_RE = /^@keyframes\s+([A-Za-z_][\w-]*)\s*\{([\s\S]*)\}\s*$/;
const isKf = (t) => /^\s*@keyframes\b/.test(String(t || ''));
function kfParse(text) {
  const m = KF_RE.exec(String(text || '').trim());
  if (!m) return null;
  const frames = [];
  const re = /([^{}]+)\{([^}]*)\}/g;
  let f;
  while ((f = re.exec(m[2]))) {
    const sels = f[1].split(',').map((x) => x.trim().toLowerCase());
    if (!sels.every((x) => x === 'from' || x === 'to' || /^\d+(\.\d+)?%$/.test(x))) continue;
    const decls = [];
    f[2].split(';').forEach((d) => {
      const i = d.indexOf(':');
      if (i < 0) return;
      const pp = d.slice(0, i).trim().toLowerCase(), v = d.slice(i + 1).trim();
      if (cssOk(pp, v)) decls.push({ p: pp, v });
    });
    frames.push({ sel: sels.join(', '), decls });
  }
  return { name: m[1], frames };
}
// Как браузер поймёт значение animation (через настоящий стиль) — для проверок: имя, время, повторы, скорость, направление.
function animOf(v) {
  try {
    const d = document.createElement('div');
    d.style.animation = String(v || '');
    if (!d.style.animation) return null;
    return { name: d.style.animationName, dur: d.style.animationDuration, count: d.style.animationIterationCount, fn: d.style.animationTimingFunction, dir: d.style.animationDirection };
  } catch (e) { return null; }
}
// Подходит ли правило элементу { t, cls: 'a b', id }.
const matches = (sel, el, hovered) => {
  if (sel.hover && !hovered) return false;
  if (sel.kind === 'tag') return sel.name === el.t;
  if (sel.kind === 'cls') return String(el.cls || '').split(/\s+/).indexOf(sel.name) >= 0;
  if (sel.kind === 'id') return el.id === sel.name;
  return false;
};
const camel = (p) => p.replace(/-([a-z])/g, (a, b) => b.toUpperCase());
const styleFor = (rules, el, hovered) => {
  const st = {};
  rules.filter((r) => matches(r.sel, el, hovered)).sort((a, b) => a.sel.spec - b.sel.spec || a.n - b.n)
    .forEach((r) => r.decls.forEach((d) => { st[camel(d.p)] = d.v; }));
  if (st.backgroundImage) st.backgroundImage = bgUrl(st.backgroundImage);
  return st;
};
// Пробел в строке редактора — свой кусок (строка — flex, голые пробелы схлопываются).
const sp = () => <span className="c17-sp">{' '}</span>;
const spaced = (parts) => (parts || []).map((x) => (x === ' ' ? sp() : x));
// Строка CSS в редакторе: селектор (знак . или # отдельно), скобки, свойство, двоеточие, значение. lit — горящая часть.
function cssTokens(text, lit) {
  const out = [];
  const s = String(text);
  const b = s.indexOf('{');
  const cls = (k) => (lit && (lit === k || (Array.isArray(lit) && lit.indexOf(k) >= 0)) ? ' is-cur' : '');
  if (b < 0) return [<span key="t" className="c17-raw">{s}</span>];
  const selT = s.slice(0, b).trim();
  const mk = /^([.#])(.*)$/.exec(selT);
  if (mk) out.push(<span key="m" className={'c17-mark c17-part' + cls('mark') + cls('sel')}>{mk[1]}</span>, <span key="s" className={'c17-sel c17-part' + cls('name') + cls('sel')}>{mk[2]}</span>);
  else out.push(<span key="s" className={'c17-sel c17-part' + cls('name') + cls('sel')}>{selT}</span>);
  out.push(' ', <span key="b1" className="c17-punc">{'{'}</span>, ' ');
  const e = s.lastIndexOf('}');
  const inner = s.slice(b + 1, e < 0 ? s.length : e).trim();
  let mode = 'prop', n = 0;
  inner.split(/(\s+|:|;)/).forEach((tok) => {
    if (!tok) return;
    n += 1;
    if (/^\s+$/.test(tok)) { out.push(' '); return; }
    if (tok === ':') { out.push(<span key={'p' + n} className="c17-punc">:</span>); mode = 'val'; return; }
    if (tok === ';') { out.push(<span key={'p' + n} className="c17-punc">;</span>); mode = 'prop'; return; }
    if (mode === 'prop') { out.push(<span key={'w' + n} className="c17-prop">{tok}</span>); mode = 'val'; return; }
    out.push(<span key={'w' + n} className="c17-val">{tok}</span>);
  });
  if (e >= 0) out.push(' ', <span key="b2" className="c17-punc">{'}'}</span>);
  return spaced(out);
}
// Строка HTML: <тег class="…">текст</тег> (или id). lit — горит атрибут.
function elParts(el, lit) {
  const attr = el.cls != null && el.cls !== '' ? ['class', el.cls] : el.id != null && el.id !== '' ? ['id', el.id] : null;
  const open = <span key="o" className="kz-tag" translate="no"><span className="kz-tk-b">{'<'}</span><span className="kz-tk-n">{el.t}</span>{attr ? <span className={'c17-att c17-part' + (lit ? ' is-cur' : '')}>{' '}<span className="c17-attr">{attr[0]}</span><span className="kz-tk-b">=</span><span className="c17-aval">{'"' + attr[1] + '"'}</span></span> : null}<span className="kz-tk-b">{'>'}</span></span>;
  return [open, W_(el.text), T_(el.t, true)];
}

function useFitPage(dep, off) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const page = el && el.closest('.kz-br-page');
    if (!el || !page || off) return undefined;   // урок 16: страница своей ширины уменьшается целиком (scale), шрифт не ужимаем
    const fit = () => {
      let k = 1;
      el.style.fontSize = '';
      // Страница короткая — шрифт ужимаем, чтобы она влезла целиком. Увеличенная кнопка страницу не ужимает:
      // у .c17-doc overflow: clip. Пока ужимаем — класс is-fit (transition: none), иначе при «all» шрифт кнопки
      // сам плавно уменьшался бы (переход font-size), а замер шёл бы по ещё большому шрифту.
      el.classList.add('is-fit');
      while (page.scrollHeight > page.clientHeight + 1 && k > 0.7) { k -= 0.05; el.style.fontSize = k.toFixed(2) + 'em'; }
      void getComputedStyle(el.querySelector('[data-hk]') || el).fontSize;   // стиль посчитан без перехода
      el.classList.remove('is-fit');
    };
    fit();
    if (typeof ResizeObserver === 'undefined') return undefined;
    // Ужатие — в следующем кадре: fit сам меняет размеры, внутри наблюдателя это зацикливало бы ResizeObserver.
    let raf = 0;
    const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); });
    ro.observe(page);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [dep]); // eslint-disable-line react-hooks/exhaustive-deps
  return ref;
}
// Страница из настоящих тегов: элемент { t, text | kids, k, hl }; kids — строки и вложенные элементы (span в абзаце).
// У каждого тега свой display по умолчанию, как в браузере: div, p, h1 — блоки, span и a — строчные.
const BG_KEYS = ['backgroundColor', 'backgroundImage', 'backgroundRepeat', 'backgroundSize', 'backgroundPosition'];
const pxN = (v) => Math.round(parseFloat(v) || 0);
// «Инспектор»: у каждого тега пунктирная рамка, у подсвеченных — оранжевая; их размеры «тег ширина×высота» — строкой
// под страницей (ярлыки над тегами налезали бы на соседей). Меряет сам браузер (getBoundingClientRect), так видно,
// что строчный элемент не берёт width.
// Курсор мыши показа (как в уроках 4–5 курса HTML): стрелка, над элементом с cursor: pointer — рука.
const MouseCur = ({ at, press }) => (
  <span className={'c17-mouse' + (at.hand ? ' is-hand' : '') + (press ? ' is-press' : '')} style={{ left: at.x + 'px', top: at.y + 'px' }} aria-hidden="true">
    {at.hand
      ? <svg viewBox="0 0 24 24" width="24" height="24"><path d="M9 2.5c-.9 0-1.6.7-1.6 1.6v8.6l-1.3-1.4c-.6-.7-1.7-.7-2.3-.1-.6.6-.6 1.5-.1 2.1l4.2 5.6c.8 1.1 2.1 1.7 3.4 1.7h3.6c2.2 0 4-1.8 4-4v-5.1c0-.9-.7-1.6-1.6-1.6-.4 0-.7.1-1 .4v-.3c0-.9-.7-1.6-1.6-1.6-.5 0-.9.2-1.2.5-.2-.7-.8-1.2-1.5-1.2-.4 0-.8.1-1.1.4V4.1c0-.9-.7-1.6-1.6-1.6z" fill="#fff" stroke="#111" strokeWidth="1.3" strokeLinejoin="round" /></svg>
      : <svg viewBox="0 0 24 24" width="24" height="24"><path d="M5 2.5 L5 19.5 L9.4 15.4 L12.3 21.6 L15.2 20.3 L12.4 14.3 L18.4 14.1 Z" fill="#fff" stroke="#111" strokeWidth="1.5" strokeLinejoin="round" /></svg>}
  </span>
);
// Полоса анимаций (урок 15) — как панель анимаций в DevTools: имя анимации, сколько секунд один раз, сколько раз
// (∞ — infinite) и полоса, что бежит так же (то же время, скорость, повторы и направление) — по данным самого браузера:
// событие animationstart и getComputedStyle. Имя есть, а такой @keyframes нет — серая строка «—»: браузер ничего не делает.
const hashS = (t) => { let h = 0; const s0 = String(t); for (let i = 0; i < s0.length; i++) h = (h * 31 + s0.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const secOf = (v) => { const n = parseFloat(v) || 0; return /ms$/.test(v) ? n / 1000 : n; };
const durLabel = (sec) => (Math.round(sec * 100) / 100) + 's';
function TimeBar({ rows }) {
  return (
    <div className="c17-tl" aria-hidden="true" translate="no">
      {rows.map((r) => (
        <span key={r.p + r.id} className={'c17-tl-row' + (r.d ? '' : ' is-zero') + (r.miss ? ' is-miss' : '')}>
          <i className="c17-tl-p">{r.p}</i>
          <span className="c17-tl-bar"><b style={r.miss ? { width: 0 } : r.d && !reduceMotion() ? { animation: 'c17Fill ' + r.d + 's ' + r.fn + ' ' + r.count + ' ' + r.dir + ' both' } : { width: '100%' }} /></span>
          <i className="c17-tl-d">{r.miss ? '—' : durLabel(r.d) + (r.count === 'infinite' ? ' ∞' : r.count && r.count !== '1' ? ' ×' + r.count : '')}</i>
        </span>
      ))}
    </div>
  );
}
let KF_N = 0;
// Окно своей ширины: страница шириной w пикселей уменьшается (scale), чтобы влезть в окно браузера урока, — как режим
// устройства в DevTools. Сверху справа — сколько пикселей сейчас ширина окна. w == null — обычная страница (как раньше).
function VwFrame({ w, boxW, setBoxW, children }) {
  const ref = useRef(null);
  const [h, setH] = useState(0);
  const [sw, setSw] = useState(0);
  // Защита от петли (19.11.2026, LMS: React #185 при смене масштаба на Windows): ширина окна зависит от полосы прокрутки,
  // полоса — от высоты страницы, высота — от ширины. Полоса то появлялась, то пропадала, и замер после каждой перерисовки
  // гонял её без конца. Теперь: за один кадр — не больше трёх замеров сразу после перерисовки (дальше — через кадр,
  // от ResizeObserver), а если ширина скачет туда-обратно между двумя значениями, берётся меньшая — страница влезает и с полосой.
  const burst = useRef(0);
  const hist = useRef([]);
  useLayoutEffect(() => {
    if (w == null) return undefined;
    const el = ref.current;
    const page = el && el.closest('.kz-br-page');
    if (!el || !page) return undefined;
    const read = () => {
      const raw = page.clientWidth;
      const hs = hist.current;   // [последний замер, предпоследний, найденный «потолок» или 0]
      if (hs[2] && Math.abs(raw - hs[2]) > 40) hs[2] = 0;   // окно правда сменило размер — потолок снимаем
      if (!hs[2] && hs[1] === raw && hs[0] != null && hs[0] !== raw && Math.abs(hs[0] - raw) <= 40) hs[2] = Math.min(raw, hs[0]);
      hs[1] = hs[0]; hs[0] = raw;
      const bw = hs[2] ? Math.min(raw, hs[2]) : raw;
      setBoxW((o) => (o === bw ? o : bw));
      const inner = el.firstElementChild;
      const ih = inner ? inner.offsetHeight : 0;
      setH((o) => (o === ih ? o : ih));
      // Страница шире окна (что-то вылезло) — ширину содержимого показываем красным, как браузер даёт прокрутку вбок.
      const d = inner && inner.firstElementChild;
      const sw = d && d.scrollWidth > d.clientWidth + 1 ? d.scrollWidth : 0;
      setSw((o) => (o === sw ? o : sw));
    };
    if (burst.current === 0) requestAnimationFrame(() => { burst.current = 0; });
    burst.current += 1;
    if (burst.current <= 3) read();
    if (typeof ResizeObserver === 'undefined') return undefined;
    let raf = 0;
    const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(read); });
    ro.observe(page);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }); // eslint-disable-line react-hooks/exhaustive-deps
  if (w == null) return children;
  const k = boxW ? Math.min(1, boxW / w) : 1;
  return (
    <div ref={ref} className="c17-vwrap" style={{ height: Math.ceil(h * k) + 'px' }}>
      <div className="c17-vscale" style={{ transform: 'scale(' + k + ')', width: w + 'px' }}>{children}</div>
      <span className={'c17-vw' + (sw ? ' is-over' : '')} aria-hidden="true" translate="no">{w}px{sw ? <i>{' ↔ ' + sw + 'px'}</i> : null}</span>
    </div>
  );
}
// Ширина окна плавно меняется (как если тянуть край окна в DevTools): страница перестраивается на каждом шаге.
function useAnimNum(target, ms) {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    if (target == null) { setV(target); cur.current = target; return undefined; }
    const from = cur.current == null ? target : cur.current;
    if (reduceMotion() || from === target) { setV(target); cur.current = target; return undefined; }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / (ms || 900));
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const x = Math.round(from + (target - from) * e);
      cur.current = x; setV(x);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]); // eslint-disable-line react-hooks/exhaustive-deps
  return v;
}
// Подходит ли условие @media ширине окна.
const mqHolds = (mq, w) => (mq.kind === 'max' ? w <= mq.px : w >= mq.px);
// Модуль «ИИ», урок 5: rest — к какому элементу курсор едет и возле какого ждёт (их на странице несколько); press — щелчок.
function CssPage({ els, rules, insp = false, scroll = null, hover: hover0 = null, mouse = false, pulse = null, timer = false, vw = null, rest = null, press = false }) {
  const R0 = rules || [];
  const vwA = useAnimNum(vw);
  // Правила внутри @media — только когда условие подходит ширине окна (как в браузере); порядок — как в коде.
  // Урок 17: окно без своей ширины (vw) — условие @media проверяется по настоящей ширине окна браузера урока (pw).
  const [pw, setPw] = useState(800);
  const R = R0.filter((r) => !r.mq || mqHolds(r.mq, vw == null ? pw : vwA));
  R.kf = R0.kf;
  const [boxW, setBoxW] = useState(0);
  // @keyframes страницы — настоящий <style> внутри страницы. Имена — со своей приставкой (на экране бывает две
  // страницы с одинаковыми именами), в animation приставка ставится только к именам, что объявлены здесь: имя с
  // опечаткой или другим регистром остаётся как есть — и браузер, как в жизни, ничего не находит.
  const kf = R.kf || [];
  const preRef = useRef(null);
  if (!preRef.current) { KF_N += 1; preRef.current = 'k' + KF_N + '-'; }
  const pre = preRef.current;
  const kfNames = kf.map((k) => k.name);
  const kfText = kf.map((k) => '@keyframes ' + pre + k.name + ' { ' + k.frames.map((f) => f.sel + ' { ' + f.decls.map((d) => d.p + ': ' + d.v + ';').join(' ') + ' }').join(' ') + ' }').join('\n');
  const scopeAnim = (v) => String(v).replace(/[A-Za-z_][\w-]*/g, (w) => (kfNames.indexOf(w) >= 0 ? pre + w : w));
  const unpre = (n) => (String(n).indexOf(pre) === 0 ? String(n).slice(pre.length) : String(n));
  // Новый шаг (другие правила или кадры) — анимация начинается заново: у элементов новый ключ.
  const ver = JSON.stringify([R.map((r) => [r.sel, r.decls]), kf]);
  // pulse (урок 14) — показ «туда и обратно»: курсор сам наезжает на элемент и уезжает, снова и снова, чтобы был
  // виден переход в обе стороны. Под «меньше движения» — просто «мышь над элементом».
  const [pOn, setPOn] = useState(false);
  useEffect(() => {
    if (!pulse) { setPOn(false); return undefined; }
    if (reduceMotion()) { setPOn(true); return undefined; }
    let on = false, t = 0;
    const tick = () => { on = !on; setPOn(on); t = setTimeout(tick, on ? 2600 : 1700); };
    t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, [pulse]);
  const hover = pulse ? (pOn ? pulse : null) : hover0;
  // Над каким элементом мышь (или куда коснулись на телефоне); hover — состояние, которое экран показывает сам.
  // mouse — показ курсором (урок 13): стрелка сама подъезжает к элементу, и только когда она на месте, срабатывает
  // :hover; уезжает — :hover сразу снимается. Курсор только наводится и ничего не нажимает.
  const [hk, setHk] = useState(null);
  const [hv, setHv] = useState(mouse ? null : hover);
  const [aimOk, setAimOk] = useState(!mouse);
  useEffect(() => {
    if (!mouse) { setHv(hover); return undefined; }
    if (!hover || reduceMotion()) { setHv(hover); return undefined; }
    const t = setTimeout(() => setHv(hover), 620);
    return () => clearTimeout(t);
  }, [hover, mouse]);
  useEffect(() => {   // сначала курсор появляется в стороне, потом едет к элементу
    if (!mouse) return undefined;
    const t = setTimeout(() => setAimOk(true), reduceMotion() ? 0 : 160);
    return () => clearTimeout(t);
  }, [mouse]);
  const aim = mouse && aimOk ? hover : null;
  const [mpos, setMpos] = useState(null);
  const hovered = (el) => !!el.k && (hv === el.k || hk === el.k);
  // Полоса времени: что меняется плавно (по событиям браузера).
  const [trs, setTrs] = useState([]);
  const trId = useRef(0);
  const started = useRef({});
  useEffect(() => {
    setTrs([]); started.current = {};
    const d = ref.current;
    if (!timer || !d) return undefined;
    // Имя анимации есть, а она не началась (нет такого @keyframes) — серая строка «—».
    const t0 = setTimeout(() => {
      const miss = [];
      [...d.querySelectorAll('[data-t]')].forEach((e) => {
        String(getComputedStyle(e).animationName).split(',').map((x) => x.trim()).filter((x) => x && x !== 'none').forEach((n) => {
          if (!started.current[n] && miss.indexOf(unpre(n)) < 0) miss.push(unpre(n));
        });
      });
      if (miss.length) setTrs((old) => old.concat(miss.map((n) => ({ p: n, d: 0, miss: true, id: (trId.current += 1) }))).slice(-2));
    }, 450);
    return () => clearTimeout(t0);
  }, [ver, timer]); // eslint-disable-line react-hooks/exhaustive-deps
  const ref = useFitPage(JSON.stringify([els, R.map((r) => [r.sel, r.decls])]), vw != null);
  const doc = Object.assign({}, styleFor(R, { t: 'body' }));
  const [boxes, setBoxes] = useState([]);
  const [ph, setPh] = useState(0);
  const key = JSON.stringify([els, R.map((r) => [r.sel, r.decls]), hv, hk, aim, mouse, rest]);
  const hlDone = useRef(null);
  // Страница — обычный поток (static), как body: «absolute» без родителя-якоря считается от страницы окна.
  // Координаты «Инспектора» — от страницы окна с её прокруткой.
  useLayoutEffect(() => {
    const d = ref.current;
    const page = d && d.closest('.kz-br-page');
    if (!d || !page) return undefined;
    const measure = () => {
      // Страница уменьшена (окно своей ширины) — слой fixed в её пикселях выше во столько же раз.
      const kd = d.offsetWidth ? d.getBoundingClientRect().width / d.offsetWidth : 1;
      const phk = Math.round(page.clientHeight / (kd || 1));
      setPh((old) => (old === phk ? old : phk));
      setPw((old) => (old === page.clientWidth ? old : page.clientWidth));
      if (mouse) {
        // Где курсор: на элементе (чуть правее середины) или в стороне от него. Рука — если браузер дал элементу cursor: pointer.
        // Курсор стоит внутри страницы (.c17-doc), а она бывает уменьшена (окно своей ширины, урок 5 модуля «ИИ»):
        // координаты — от страницы и в её собственных пикселях (делим на масштаб).
        const dr = d.getBoundingClientRect(), ks = d.offsetWidth ? dr.width / d.offsetWidth : 1;
        const tk = aim || rest;
        const e = (tk && d.querySelector('[data-hk="' + tk + '"]')) || d.querySelector('[data-hk]');
        if (e) {
          const r = e.getBoundingClientRect(), w = e.offsetWidth, hh = e.offsetHeight;
          const cx = (r.left + r.width / 2 - dr.left) / ks, cy = (r.top + r.height / 2 - dr.top) / ks;
          const on = aim && aim === e.getAttribute('data-hk');
          const np = on ? { x: Math.round(cx + w * 0.16), y: Math.round(cy + hh * 0.05), hand: hv === aim && getComputedStyle(e).cursor === 'pointer' }
            : { x: Math.round(cx + w / 2 + 44), y: Math.round(cy - 6), hand: false };
          setMpos((old) => (old && old.x === np.x && old.y === np.y && old.hand === np.hand ? old : np));
        }
      } else setMpos(null);
      // К подсвеченному — один раз на каждый новый сайт (13.11.2026: раньше это шло и на каждую прокрутку, и окно
      // возвращалось назад — сайт на телефоне нельзя было листать пальцем).
      if (scroll == null && hlDone.current !== key) {
        const h = d.querySelector('.is-hl');
        if (page.scrollHeight > page.clientHeight + 1 && h && getComputedStyle(h).position !== 'fixed') {
          page.scrollTop = Math.max(0, h.getBoundingClientRect().top - page.getBoundingClientRect().top + page.scrollTop - 30);
          hlDone.current = key;
        } else if (!h) hlDone.current = key;
      }
      if (!insp) return;
      const o = page.getBoundingClientRect();
      const nb = [...d.querySelectorAll('[data-t]')].filter((e) => e.getClientRects().length).map((e) => {
        const r = e.getBoundingClientRect();
        return { x: Math.round(r.left - o.left + page.scrollLeft), y: Math.round(r.top - o.top + page.scrollTop), w: Math.round(r.width), h: Math.round(r.height), t: e.getAttribute('data-t'), hl: e.classList.contains('is-hl'), hv: e.getAttribute('data-hover') === '1' };
      });
      setBoxes((old) => (JSON.stringify(old) === JSON.stringify(nb) ? old : nb));
    };
    measure();
    page.addEventListener('scroll', measure, { passive: true });
    // Пока идёт переход, рамки «Инспектора» и курсор едут вместе с элементом (меряем каждый кадр).
    let live = 0, raf = 0;
    const loop = () => { measure(); if (live > 0) raf = requestAnimationFrame(loop); else raf = 0; };
    const onAnim = (ev) => {
      if (!timer || !ev.target || !ev.target.getAttribute || !ev.target.getAttribute('data-t')) return;
      started.current[ev.animationName] = 1;
      const cs = getComputedStyle(ev.target);
      const ns = String(cs.animationName).split(',').map((x) => x.trim());
      let j = ns.indexOf(ev.animationName); if (j < 0) j = 0;
      const at = (v) => { const a = String(v).split(/,(?![^(]*\))/).map((x) => x.trim()); return a[j % a.length]; };
      const row = { p: unpre(ev.animationName), d: secOf(at(cs.animationDuration)), fn: at(cs.animationTimingFunction) || 'ease', count: at(cs.animationIterationCount) || '1', dir: at(cs.animationDirection) || 'normal', id: (trId.current += 1) };
      setTrs((old) => old.filter((x) => x.p !== row.p).concat(row).slice(-2));
    };
    d.addEventListener('animationstart', onAnim);
    const onRun = (ev) => {
      live += 1; if (!raf) raf = requestAnimationFrame(loop);
      const t = ev.target;
      if (!timer || !t || !t.getAttribute || !t.getAttribute('data-hk')) return;
      if (/^(outline|font-size|border-.*-color)/.test(ev.propertyName)) return;   // служебные мелочи браузера при «all»
      const cs = getComputedStyle(t);
      const ps = String(cs.transitionProperty).split(',').map((x) => x.trim());
      const ds = String(cs.transitionDuration).split(',').map((x) => x.trim());
      const fs = String(cs.transitionTimingFunction).split(/,(?![^(]*\))/).map((x) => x.trim());
      let j = ps.indexOf(ev.propertyName); if (j < 0) j = ps.indexOf('all'); if (j < 0) j = 0;
      const row = { p: ev.propertyName, d: secOf(ds[j % ds.length]), fn: fs[j % fs.length] || 'ease', id: (trId.current += 1) };
      setTrs((old) => old.filter((x) => x.d && x.p !== row.p).concat(row).slice(-2));
    };
    const onEnd = () => { live = Math.max(0, live - 1); };
    d.addEventListener('transitionrun', onRun);
    d.addEventListener('transitionend', onEnd);
    d.addEventListener('transitioncancel', onEnd);
    const off = () => { cancelAnimationFrame(raf); d.removeEventListener('animationstart', onAnim); d.removeEventListener('transitionrun', onRun); d.removeEventListener('transitionend', onEnd); d.removeEventListener('transitioncancel', onEnd); page.removeEventListener('scroll', measure); };
    if (typeof ResizeObserver === 'undefined') return off;
    let raf2 = 0;
    const ro = new ResizeObserver(() => { cancelAnimationFrame(raf2); raf2 = requestAnimationFrame(measure); });
    ro.observe(d); ro.observe(page);
    // Урок 17: окно своей ширины — высота обёртки меняется позже (масштаб), прокрутка к подсвеченному — по ней.
    const vwrap = d.closest('.c17-vwrap'); if (vwrap) ro.observe(vwrap);
    [...d.querySelectorAll('[data-t]')].forEach((c) => ro.observe(c));
    return () => { cancelAnimationFrame(raf2); ro.disconnect(); off(); };
  }, [key, insp, scroll, mouse, timer]); // eslint-disable-line react-hooks/exhaustive-deps
  // Прокрутка страницы по шагу показа: 0 — верх, 1 — низ.
  useEffect(() => {
    const page = ref.current && ref.current.closest('.kz-br-page');
    if (!page || scroll == null) return undefined;
    const to = Math.round(scroll * Math.max(0, page.scrollHeight - page.clientHeight));
    // Своя плавная прокрутка (behavior: 'smooth' в окне урока не срабатывает): 12 шагов по 25 мс.
    if (reduceMotion()) { page.scrollTop = to; return undefined; }
    const from = page.scrollTop;
    let i = 0;
    const iv = setInterval(() => { i += 1; const k = i / 12; page.scrollTop = Math.round(from + (to - from) * (1 - (1 - k) * (1 - k))); if (i >= 12) clearInterval(iv); }, 25);
    return () => { clearInterval(iv); page.scrollTop = to; };
  }, [scroll, key]); // eslint-disable-line react-hooks/exhaustive-deps
  const node = (el, i, fixedLayer) => {
    const st = styleFor(R, el, hovered(el));
    if (st.animation) st.animation = scopeAnim(st.animation);
    const props = { key: (el.k || i) + ':' + ver.length + ':' + hashS(ver), className: 'c17-el c17-' + el.t + (el.cls ? ' ' + el.cls : '') + (el.hl ? ' is-hl' : ''), style: fixedLayer ? Object.assign({}, st, { position: 'absolute' }) : st, 'data-t': el.t + (el.cls ? '.' + el.cls.split(' ').join('.') : '') };
    if (fixedLayer) props['data-fixed'] = '1';
    if (el.t === 'a') { props.href = '#'; props.onClick = (e) => e.preventDefault(); props.tabIndex = -1; }
    if (el.t === 'button') { props.type = 'button'; props.tabIndex = -1; }
    if (el.t === 'img') { props.src = FILES[el.src] || ''; props.alt = el.alt || ''; props.draggable = false; }
    if (el.hoverable) {
      props['data-hk'] = el.k;
      // Мышь — настоящий :hover; касание на телефоне включает и выключает его, как в мобильных браузерах.
      props.onMouseEnter = () => setHk(el.k);
      props.onMouseLeave = () => setHk((k) => (k === el.k ? null : k));
      props.onTouchStart = () => setHk((k) => (k === el.k ? null : el.k));
      if (hovered(el)) props['data-hover'] = '1';
    }
    // 09.12.2026: эмодзи в тексте сайта — рисунками (emoR, блок @IKONKALAR-E@).
    const kids = el.kids ? el.kids.map((k, j) => (typeof k === 'string' ? emoR(k, 'k' + j) : node(Object.assign({ k: (el.k || i) + '-' + j }, k), j))) : emoR(el.text);
    return el.t === 'img' ? React.createElement('img', props) : React.createElement(el.t, props, kids);
  };
  // position: fixed — слой, прилипший к видимой части окна браузера (sticky): страница прокручивается, слой — нет.
  // Так fixed держится окна браузера урока, а не всего экрана ученика.
  const isFixed = (el) => styleFor(R, el, hovered(el)).position === 'fixed';
  const fixedEls = els.filter(isFixed);
  const flowEls = els.filter((el) => !isFixed(el));
  return (
    <VwFrame w={vw == null ? null : vwA} boxW={boxW} setBoxW={setBoxW}><div ref={ref} className={'c17-doc' + (vw != null ? ' is-vw' : '') + (insp ? ' is-insp' : '')} style={vw != null ? Object.assign({}, doc, { width: vwA + 'px' }) : doc}>
      {kfText ? <style>{kfText}</style> : null}
      {fixedEls.length ? (   // слой position: fixed (урок 12) — только когда он нужен: пустой, он растягивался на всё окно
        <div className="c17-fixlayer" style={{ height: ph, marginBottom: -ph }}>
          {fixedEls.map((el, i) => node(el, 'f' + i, true))}
        </div>
      ) : null}
      {[].concat(...flowEls.map((el, i) => (i ? [' ', node(el, i)] : [node(el, i)])))}   {/* пробел между тегами, как перенос строки в HTML */}
      {insp ? boxes.map((b, i) => (
        <span key={'b' + i} className={'c17-ibox' + (b.hl ? ' is-hl' : '')} style={{ left: b.x, top: b.y, width: b.w, height: b.h }} aria-hidden="true">{b.hv ? <i className="c17-hovtag" translate="no">:hover</i> : null}</span>
      )) : null}
      {timer && trs.length ? <TimeBar rows={trs} /> : insp && boxes.some((b) => b.hl) ? (
        <div className="c17-ilist" aria-hidden="true" translate="no">{boxes.filter((b) => b.hl).map((b, i) => <i key={i}>{b.t}{b.hv ? ':hover' : ''} {b.w}×{b.h}</i>)}</div>
      ) : null}
      {mouse && mpos ? <MouseCur at={mpos} press={press} /> : null}
    </div></VwFrame>
  );
}
const Br = ({ title, short, cls, children, url }) => <PaperBrowser title={title} url={url || 'index.html'} short={short} cls={'c17-br' + (cls ? ' ' + cls : '')}>{children}</PaperBrowser>;
const codeLine = (k, parts, extra) => Object.assign({ k, d: 0, place: k, parts: spaced(parts) }, extra || {});
const tagL = (k, d, t, close, extra) => codeLine(k, [T_(t, close)], Object.assign({ d }, extra || {}));
const cssL = (k, d, text, extra, lit) => codeLine(k, cssTokens(text, lit), Object.assign({ d, cls: 'c17-cssline' }, extra || {}));
const elL = (k, d, el, extra, lit) => codeLine(k, elParts(el, lit), Object.assign({ d }, extra || {}));
// Два куска кода: style с правилами и body с элементами.
function bothLines(css, els, opts) {
  const o = opts || {};
  const out = [tagL('so', 0, 'style', false, { cls: 'c17-edge' })];
  css.forEach((r) => out.push(r.parts ? codeLine(r.k, r.parts, { d: 1, cls: 'c17-cssline ' + (r.cls || '') }) : cssL(r.k, 1, r.text, { cls: r.cls || '' }, r.lit)));
  out.push(tagL('sc', 0, 'style', true, { cls: 'c17-edge' }), tagL('bo', 0, 'body', false, { cls: 'c17-edge' }));
  els.forEach((el, i) => out.push(el.parts ? codeLine('e' + i, el.parts, { d: 1, cls: el.lcls || '' }) : elL('e' + i, 1, el, { cls: el.lcls || '' }, el.lit)));
  out.push(tagL('bc', 0, 'body', true, { cls: 'c17-edge' }));
  return o.only ? out.slice(o.only[0], o.only[1]) : out;
}
const TagChip = ({ t, cls, on }) => <span className={'c17-chip' + (on ? ' is-on' : '') + (cls ? ' ' + cls : '')} translate="no">{t}</span>;
// Цвет к одному виду (#rrggbb) — сам браузер (canvas): так «#00F» и «#0000FF» — один цвет.
let CK_CTX = null;
const colorKey = (v) => {
  const s = String(v || '').trim();
  if (!s || !cssOk('color', s)) return null;
  try {
    if (!CK_CTX) CK_CTX = document.createElement('canvas').getContext('2d');
    CK_CTX.fillStyle = '#010203'; CK_CTX.fillStyle = s;
    return String(CK_CTX.fillStyle).toLowerCase();
  } catch (e) { return s.toLowerCase(); }
};
const P = (k, cls, t) => <span key={k} className={cls}>{t}</span>;
// Правило «sel { prop: VALUE; }» с готовыми кусками значения.
const ruleParts = (sel, prop, val) => [P('s', 'c17-sel c17-part', sel), ' ', P('b', 'c17-punc', '{'), ' ', P('p', 'c17-prop', prop), P('c', 'c17-punc', ':'), ' ']
  .concat(val, [P('sc', 'c17-punc', ';'), ' ', P('b2', 'c17-punc', '}')]);
const styleWrap = (rows) => [tagL('so', 0, 'style', false, { cls: 'c17-edge' })].concat(rows, [tagL('sc', 0, 'style', true, { cls: 'c17-edge' })]);
const ruleLine = (k, parts, cls) => codeLine(k, parts, { d: 1, cls: 'c17-cssline ' + (cls || '') });
const CheckRow = ({ canTap, ready, onCheck }) => {
  const pick = usePick();
  return (
    <div className="keys" translate="no">
      <button type="button" className={'key-b key-go' + (ready ? ' is-ready' : '')} disabled={!canTap} onClick={onCheck}>{pick(UI.check)}</button>
    </div>
  );
};
// Ступени подсказки в заданиях с набором — как во всём курсе.
function useTypeTask(id, solved) {
  const [msg, setMsg] = useState(null);
  const [okNow, setOkNow] = useState(solved);
  const lad = useKzLadder(!okNow);
  const st = useRef({ tries: 0, misses: 0 });
  return { msg, setMsg, okNow, setOkNow, lad, st };
}


// @IKONKALAR-E@ — рисунки вместо эмодзи сайтов «ИИ» (09.12.2026); вставляет node tools/ikonkalar/build.mjs.
const EMO_SVG = {"asbob":"<path d=\"M14 50L38 26\" stroke=\"#64748B\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M36 14a10 10 0 0 0 14 14l-6-6 0-8z\" fill=\"#94A3B8\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M48 50L24 26\" stroke=\"#FA4F28\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M14 14l8 2 4 8-6 2-8-4z\" fill=\"#475569\"/>","avatar":"<circle cx=\"32\" cy=\"32\" r=\"30\" fill=\"#FFCC80\"/><path d=\"M12 54c3-10 11-15 20-15s17 5 20 15a30 30 0 0 1-40 0z\" fill=\"#FA4F28\"/><circle cx=\"32\" cy=\"27\" r=\"12\" fill=\"#FDE3C8\"/><path d=\"M20 25c0-8 6-13 12-13s12 5 12 13c-3-4-8-6-12-6s-9 2-12 6z\" fill=\"#5B3A1E\"/><circle cx=\"27.5\" cy=\"28\" r=\"1.8\" fill=\"#3F2A16\"/><circle cx=\"36.5\" cy=\"28\" r=\"1.8\" fill=\"#3F2A16\"/><path d=\"M28 33c2 2 6 2 8 0\" stroke=\"#3F2A16\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>","barg":"<path d=\"M10 54C8 30 22 10 54 8c2 30-14 46-40 46z\" fill=\"#22C55E\" stroke=\"#15803D\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M12 52C24 40 34 28 46 16\" stroke=\"#15803D\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/>","belgi":"<circle cx=\"32\" cy=\"32\" r=\"27\" fill=\"#22C55E\"/><path d=\"M19 33l9 9 18-19\" fill=\"none\" stroke=\"#FFF\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","chat":"<path d=\"M10 10h44a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H28l-12 10v-10h-6a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z\" fill=\"#FA4F28\"/><g fill=\"#FFF\"><circle cx=\"21\" cy=\"27\" r=\"3.5\"/><circle cx=\"32\" cy=\"27\" r=\"3.5\"/><circle cx=\"43\" cy=\"27\" r=\"3.5\"/></g>","chodir":"<path d=\"M6 54L32 10l26 44z\" fill=\"#FA4F28\" stroke=\"#9A3412\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M32 10v44M24 54l8-16 8 16z\" fill=\"#7C2D12\"/><path d=\"M2 56h60\" stroke=\"#15803D\" stroke-width=\"4\" stroke-linecap=\"round\"/>","ichimlik":"<path d=\"M12 24h34v14c0 10-7 16-17 16s-17-6-17-16z\" fill=\"#FFF\" stroke=\"#7C2D12\" stroke-width=\"3\"/><path d=\"M46 28h4a7 7 0 0 1 0 14h-5\" fill=\"none\" stroke=\"#7C2D12\" stroke-width=\"3\"/><path d=\"M16 28h26v8c0 7-5 12-13 12s-13-5-13-12z\" fill=\"#92400E\"/><path d=\"M22 18c-2-3 2-5 0-9M32 18c-2-3 2-5 0-9\" fill=\"none\" stroke=\"#94A3B8\" stroke-width=\"3\" stroke-linecap=\"round\"/>","it":"<ellipse cx=\"14\" cy=\"28\" rx=\"7\" ry=\"14\" fill=\"#92400E\"/><ellipse cx=\"50\" cy=\"28\" rx=\"7\" ry=\"14\" fill=\"#92400E\"/><circle cx=\"32\" cy=\"32\" r=\"20\" fill=\"#FDE68A\"/><circle cx=\"25\" cy=\"29\" r=\"2.8\" fill=\"#3F2A16\"/><circle cx=\"39\" cy=\"29\" r=\"2.8\" fill=\"#3F2A16\"/><ellipse cx=\"32\" cy=\"38\" rx=\"5\" ry=\"3.5\" fill=\"#3F2A16\"/><path d=\"M32 41v4M28 46c2 2 6 2 8 0\" stroke=\"#3F2A16\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>","joy":"<path d=\"M32 60C20 45 12 34 12 24a20 20 0 0 1 40 0c0 10-8 21-20 36z\" fill=\"#EF4444\" stroke=\"#B91C1C\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"24\" r=\"8\" fill=\"#FFF\"/>","kalendar":"<rect x=\"8\" y=\"12\" width=\"48\" height=\"44\" rx=\"6\" fill=\"#FFF\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M8 18a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v8H8z\" fill=\"#EF4444\"/><path d=\"M20 6v12M44 6v12\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/><g fill=\"#94A3B8\"><rect x=\"16\" y=\"32\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"29\" y=\"32\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"42\" y=\"32\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"16\" y=\"43\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"29\" y=\"43\" width=\"7\" height=\"6\" rx=\"1\"/></g><rect x=\"42\" y=\"43\" width=\"7\" height=\"6\" rx=\"1\" fill=\"#FA4F28\"/>","karta":"<rect x=\"5\" y=\"14\" width=\"54\" height=\"36\" rx=\"6\" fill=\"#6366F1\"/><rect x=\"5\" y=\"22\" width=\"54\" height=\"7\" fill=\"#1E1B4B\"/><rect x=\"11\" y=\"36\" width=\"12\" height=\"8\" rx=\"2\" fill=\"#FBBF24\"/><path d=\"M30 40h20\" stroke=\"#C7D2FE\" stroke-width=\"3\" stroke-linecap=\"round\"/>","kitob":"<path d=\"M8 12c8-3 17-3 24 3v41c-7-6-16-6-24-3z\" fill=\"#3B82F6\"/><path d=\"M56 12c-8-3-17-3-24 3v41c7-6 16-6 24-3z\" fill=\"#60A5FA\"/><path d=\"M14 22c5-1 9-1 13 1M14 30c5-1 9-1 13 1M37 23c4-2 8-2 13-1M37 31c4-2 8-2 13-1\" stroke=\"#DBEAFE\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>","krossovka":"<path d=\"M6 40c0-6 2-14 6-18l8 2c4 6 10 8 18 8l14 4c6 2 10 5 10 10v2H6z\" fill=\"#FA4F28\" stroke=\"#9A3412\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M4 46h58v6c0 2-2 4-4 4H8c-2 0-4-2-4-4z\" fill=\"#F8FAFC\" stroke=\"#64748B\" stroke-width=\"2.5\"/><path d=\"M22 28l6 6M28 26l6 6M34 26l4 4\" stroke=\"#FFF\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M12 24l8 2\" stroke=\"#9A3412\" stroke-width=\"3\"/>","kubok":"<path d=\"M20 10h24v14c0 9-5 16-12 16s-12-7-12-16z\" fill=\"#FBBF24\" stroke=\"#B45309\" stroke-width=\"2.5\"/><path d=\"M20 16h-8c0 8 4 12 9 13M44 16h8c0 8-4 12-9 13\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"2.5\"/><rect x=\"28\" y=\"40\" width=\"8\" height=\"8\" fill=\"#D97706\"/><rect x=\"18\" y=\"48\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#92400E\"/><path d=\"M32 16l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z\" fill=\"#FFF\"/>","lampa":"<path d=\"M32 4a18 18 0 0 0-10 33c2 2 3 4 3 7h14c0-3 1-5 3-7A18 18 0 0 0 32 4z\" fill=\"#FDE047\" stroke=\"#CA8A04\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><rect x=\"24\" y=\"46\" width=\"16\" height=\"6\" rx=\"2\" fill=\"#94A3B8\"/><rect x=\"26\" y=\"54\" width=\"12\" height=\"5\" rx=\"2\" fill=\"#64748B\"/><path d=\"M28 30l4 6 4-6\" fill=\"none\" stroke=\"#CA8A04\" stroke-width=\"2.5\"/>","mashina":"<path d=\"M8 40v-8l6-12c1-3 4-4 7-4h22c3 0 6 1 7 4l6 12v8z\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M17 30l4-9h22l4 9z\" fill=\"#BAE6FD\"/><rect x=\"6\" y=\"38\" width=\"52\" height=\"8\" rx=\"3\" fill=\"#B91C1C\"/><circle cx=\"18\" cy=\"48\" r=\"7\" fill=\"#1E293B\"/><circle cx=\"46\" cy=\"48\" r=\"7\" fill=\"#1E293B\"/><circle cx=\"18\" cy=\"48\" r=\"3\" fill=\"#CBD5E1\"/><circle cx=\"46\" cy=\"48\" r=\"3\" fill=\"#CBD5E1\"/>","meva":"<path d=\"M32 18c-6-4-22-3-22 15s11 25 17 25c2 0 3-1 5-1s3 1 5 1c6 0 17-7 17-25S38 14 32 18z\" fill=\"#EF4444\"/><path d=\"M32 18c0-6 2-10 6-12\" stroke=\"#7C2D12\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M36 12c4-5 11-5 13-2-3 4-9 5-13 2z\" fill=\"#22C55E\"/><ellipse cx=\"21\" cy=\"30\" rx=\"3\" ry=\"6\" fill=\"#FCA5A5\"/>","mikrofon":"<rect x=\"22\" y=\"4\" width=\"20\" height=\"32\" rx=\"10\" fill=\"#94A3B8\" stroke=\"#334155\" stroke-width=\"2.5\"/><path d=\"M22 16h20M22 24h20\" stroke=\"#334155\" stroke-width=\"2\"/><path d=\"M14 30a18 18 0 0 0 36 0\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M32 48v10M22 60h20\" stroke=\"#334155\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>","mold":"<path d=\"M32 6C17 6 6 17 6 30c0 12 9 19 17 17 5-1 5 4 3 7-2 4 2 6 7 6 15 0 25-13 25-28C58 18 47 6 32 6z\" fill=\"#FDE68A\" stroke=\"#B45309\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"20\" cy=\"26\" r=\"5\" fill=\"#EF4444\"/><circle cx=\"31\" cy=\"17\" r=\"5\" fill=\"#3B82F6\"/><circle cx=\"44\" cy=\"22\" r=\"5\" fill=\"#22C55E\"/><circle cx=\"46\" cy=\"37\" r=\"5\" fill=\"#A855F7\"/>","murabbiy":"<rect x=\"34\" y=\"8\" width=\"26\" height=\"18\" rx=\"2\" fill=\"#15803D\" stroke=\"#14532D\" stroke-width=\"2\"/><path d=\"M39 14h12M39 19h8\" stroke=\"#DCFCE7\" stroke-width=\"2\"/><circle cx=\"22\" cy=\"22\" r=\"10\" fill=\"#FDE3C8\"/><path d=\"M12 20c0-7 5-10 10-10s10 3 10 10c-3-3-6-4-10-4s-7 1-10 4z\" fill=\"#3F2A16\"/><path d=\"M6 58c0-12 7-20 16-20s16 8 16 20z\" fill=\"#3B82F6\"/><path d=\"M30 44l10-12\" stroke=\"#FDE3C8\" stroke-width=\"4\" stroke-linecap=\"round\"/>","nota":"<path d=\"M24 46V12l28-6v32\" fill=\"none\" stroke=\"#7C3AED\" stroke-width=\"5\" stroke-linejoin=\"round\"/><ellipse cx=\"17\" cy=\"47\" rx=\"9\" ry=\"7\" fill=\"#7C3AED\"/><ellipse cx=\"45\" cy=\"40\" rx=\"9\" ry=\"7\" fill=\"#7C3AED\"/><path d=\"M24 20l28-6\" stroke=\"#7C3AED\" stroke-width=\"5\"/>","olov":"<path d=\"M32 4c4 10 16 16 16 32a16 16 0 0 1-32 0c0-8 4-12 7-16 0 6 3 9 6 9-3-9 0-18 3-25z\" fill=\"#F97316\"/><path d=\"M32 30c3 6 8 8 8 16a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 2 4 3 4-1-4 0-8 1-12z\" fill=\"#FDE047\"/>","ovqat":"<path d=\"M6 30h52c0 14-11 24-26 24S6 44 6 30z\" fill=\"#FB923C\" stroke=\"#C2410C\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M8 30h48\" stroke=\"#FDE68A\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M22 22c-3-4 3-6 0-11M32 22c-3-4 3-6 0-11M42 22c-3-4 3-6 0-11\" fill=\"none\" stroke=\"#94A3B8\" stroke-width=\"3\" stroke-linecap=\"round\"/>","oyin":"<path d=\"M18 18h28c8 0 13 8 14 20 1 9-3 14-8 14-4 0-6-4-9-8H21c-3 4-5 8-9 8-5 0-9-5-8-14 1-12 6-20 14-20z\" fill=\"#334155\"/><path d=\"M19 27v12M13 33h12\" stroke=\"#FFF\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"43\" cy=\"29\" r=\"3.5\" fill=\"#22C55E\"/><circle cx=\"49\" cy=\"35\" r=\"3.5\" fill=\"#EF4444\"/>","pitsa":"<path d=\"M32 58L6 12c16-8 36-8 52 0z\" fill=\"#FBBF24\" stroke=\"#D97706\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M8 14c15-7 33-7 48 0\" stroke=\"#B45309\" stroke-width=\"5\" fill=\"none\"/><circle cx=\"24\" cy=\"24\" r=\"4.5\" fill=\"#DC2626\"/><circle cx=\"38\" cy=\"26\" r=\"4.5\" fill=\"#DC2626\"/><circle cx=\"31\" cy=\"38\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"32\" cy=\"22\" r=\"1.8\" fill=\"#15803D\"/><circle cx=\"27\" cy=\"32\" r=\"1.8\" fill=\"#15803D\"/>","pul":"<rect x=\"4\" y=\"16\" width=\"56\" height=\"32\" rx=\"4\" fill=\"#22C55E\" stroke=\"#15803D\" stroke-width=\"2.5\"/><circle cx=\"32\" cy=\"32\" r=\"9\" fill=\"#BBF7D0\"/><path d=\"M32 26v12M29 29h5a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h5\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"13\" cy=\"32\" r=\"3\" fill=\"#BBF7D0\"/><circle cx=\"51\" cy=\"32\" r=\"3\" fill=\"#BBF7D0\"/>","qalqon":"<path d=\"M32 4l22 8v16c0 14-9 25-22 32C19 53 10 42 10 28V12z\" fill=\"#2563EB\" stroke=\"#1E3A8A\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M22 31l7 7 13-14\" fill=\"none\" stroke=\"#FFF\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>","qol":"<rect x=\"6\" y=\"44\" width=\"22\" height=\"12\" rx=\"3\" fill=\"#64748B\"/><path d=\"M17 44V30l16-14\" stroke=\"#94A3B8\" stroke-width=\"8\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"17\" cy=\"30\" r=\"5\" fill=\"#475569\"/><circle cx=\"33\" cy=\"16\" r=\"5\" fill=\"#475569\"/><path d=\"M38 12l10-6M38 20l12 2\" stroke=\"#FA4F28\" stroke-width=\"4\" stroke-linecap=\"round\"/>","raketa":"<path d=\"M32 4c9 7 13 17 13 28v14H19V32C19 21 23 11 32 4z\" fill=\"#ECEFF4\"/><path d=\"M32 4c4 3 7 7 9 12H23c2-5 5-9 9-12z\" fill=\"#FA4F28\"/><circle cx=\"32\" cy=\"27\" r=\"6\" fill=\"#38BDF8\" stroke=\"#1E3A5F\" stroke-width=\"2.5\"/><path d=\"M19 34l-8 10v6l8-4zM45 34l8 10v6l-8-4z\" fill=\"#FA4F28\"/><rect x=\"26\" y=\"46\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#94A3B8\"/><path d=\"M27 50h10l-2 8c-1 3-5 3-6 0z\" fill=\"#FBBF24\"/><path d=\"M30 50h4l-1 6c0 1-2 1-2 0z\" fill=\"#FA4F28\"/>","robot":"<path d=\"M32 6v8\" stroke=\"#475569\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"6\" r=\"3.5\" fill=\"#FA4F28\"/><rect x=\"12\" y=\"14\" width=\"40\" height=\"30\" rx=\"8\" fill=\"#CBD5E1\" stroke=\"#475569\" stroke-width=\"2.5\"/><circle cx=\"24\" cy=\"28\" r=\"5\" fill=\"#38BDF8\"/><circle cx=\"40\" cy=\"28\" r=\"5\" fill=\"#38BDF8\"/><rect x=\"24\" y=\"36\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#475569\"/><rect x=\"18\" y=\"46\" width=\"28\" height=\"14\" rx=\"4\" fill=\"#94A3B8\"/>","samolyot":"<path d=\"M56 8c-3-3-8-1-11 2L35 20 12 14l-5 5 19 11-9 10-7-1-4 4 10 5 5 10 4-4-1-7 10-9 11 19 5-5-6-23 10-10c3-3 5-8 2-11z\" fill=\"#0EA5E9\" stroke=\"#0369A1\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>","savat":"<path d=\"M4 10h9l7 32h30l6-22H17\" fill=\"none\" stroke=\"#334155\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M18 20h38l-6 20H22z\" fill=\"#93C5FD\"/><circle cx=\"24\" cy=\"52\" r=\"5\" fill=\"#334155\"/><circle cx=\"46\" cy=\"52\" r=\"5\" fill=\"#334155\"/>","savol":"<circle cx=\"32\" cy=\"32\" r=\"27\" fill=\"#8B5CF6\"/><path d=\"M23 24a9 9 0 1 1 13 8c-3 2-4 3-4 7\" fill=\"none\" stroke=\"#FFF\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"32\" cy=\"48\" r=\"3.8\" fill=\"#FFF\"/>","shar":"<ellipse cx=\"32\" cy=\"24\" rx=\"17\" ry=\"20\" fill=\"#EF4444\"/><path d=\"M29 44h6l-3 4z\" fill=\"#B91C1C\"/><path d=\"M32 48c-4 4 4 7 0 12\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><ellipse cx=\"25\" cy=\"16\" rx=\"4\" ry=\"6\" fill=\"#FCA5A5\"/>","shaxmat":"<circle cx=\"32\" cy=\"14\" r=\"8\" fill=\"#1E293B\"/><path d=\"M26 22h12l3 20H23z\" fill=\"#1E293B\"/><rect x=\"16\" y=\"44\" width=\"32\" height=\"10\" rx=\"3\" fill=\"#334155\"/><path d=\"M21 42h22\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/>","shifo":"<rect x=\"8\" y=\"16\" width=\"48\" height=\"38\" rx=\"6\" fill=\"#FFF\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M24 16v-5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2.5\"/><path d=\"M28 25h8v8h8v8h-8v8h-8v-8h-8v-8h8z\" fill=\"#EF4444\"/>","shirinlik":"<path d=\"M14 34h36l-5 22H19z\" fill=\"#F472B6\"/><path d=\"M20 34l3 22M28 34l1 22M36 34l-1 22M44 34l-3 22\" stroke=\"#DB2777\" stroke-width=\"2\"/><path d=\"M12 34c0-8 6-12 10-12 2-7 7-10 10-10s8 3 10 10c4 0 10 4 10 12z\" fill=\"#FEF3C7\" stroke=\"#F59E0B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"10\" r=\"4\" fill=\"#EF4444\"/>","soat":"<circle cx=\"32\" cy=\"32\" r=\"26\" fill=\"#FFF\" stroke=\"#2563EB\" stroke-width=\"5\"/><path d=\"M32 16v16l11 7\" fill=\"none\" stroke=\"#1E293B\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"32\" r=\"3\" fill=\"#FA4F28\"/>","sovga":"<rect x=\"9\" y=\"26\" width=\"46\" height=\"30\" rx=\"3\" fill=\"#EF4444\"/><rect x=\"6\" y=\"18\" width=\"52\" height=\"11\" rx=\"3\" fill=\"#F87171\"/><rect x=\"28\" y=\"18\" width=\"8\" height=\"38\" fill=\"#FBBF24\"/><path d=\"M32 18c-4-9-14-11-14-5s10 5 14 5zM32 18c4-9 14-11 14-5s-10 5-14 5z\" fill=\"none\" stroke=\"#FBBF24\" stroke-width=\"4\" stroke-linejoin=\"round\"/>","suv":"<path d=\"M4 26c7-7 14-7 21 0s14 7 21 0 11-7 14-4v10c-3-3-7-3-14 4s-14 7-21 0-14-7-21 0z\" fill=\"#38BDF8\"/><path d=\"M4 42c7-7 14-7 21 0s14 7 21 0 11-7 14-4v14H4z\" fill=\"#0284C7\"/>","telefon":"<path d=\"M17 6c4-1 7 2 9 8l2 6c1 3-1 5-4 7 2 6 7 11 13 13 2-3 4-5 7-4l6 2c6 2 9 5 8 9-1 6-6 10-12 10C29 57 7 35 7 18 7 12 11 7 17 6z\" fill=\"#22C55E\" stroke=\"#15803D\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>","top":"<circle cx=\"32\" cy=\"32\" r=\"26\" fill=\"#FFF\" stroke=\"#111827\" stroke-width=\"2.5\"/><path d=\"M32 22l9.5 7-3.6 11.2H26.1L22.5 29z\" fill=\"#111827\"/><path d=\"M32 22v-8M41.5 29l7.6-2.5M37.9 40.2l4.7 6.5M26.1 40.2l-4.7 6.5M22.5 29l-7.6-2.5\" stroke=\"#111827\" stroke-width=\"2\"/><path d=\"M26 7.5l6 6.5 6-6.5a26 26 0 0 0-12 0zM49.1 26.5l8.3 3.6a26 26 0 0 0-3.7-11.4zM42.6 46.7l.4 9a26 26 0 0 0 9.7-7.2zM21.4 46.7l-10.1 1.8a26 26 0 0 0 9.7 7.2zM14.9 26.5L10.3 18.7a26 26 0 0 0-3.7 11.4z\" fill=\"#111827\"/>","tort":"<rect x=\"10\" y=\"30\" width=\"44\" height=\"24\" rx=\"4\" fill=\"#F9A8D4\" stroke=\"#BE185D\" stroke-width=\"2.5\"/><path d=\"M10 38c6 4 10-4 15 0s10-4 15 0 10-4 14 0\" stroke=\"#FFF\" stroke-width=\"3\" fill=\"none\"/><rect x=\"22\" y=\"18\" width=\"4\" height=\"12\" fill=\"#60A5FA\"/><rect x=\"38\" y=\"18\" width=\"4\" height=\"12\" fill=\"#60A5FA\"/><path d=\"M24 10c2 3 2 5 0 7-2-2-2-4 0-7zM40 10c2 3 2 5 0 7-2-2-2-4 0-7z\" fill=\"#F59E0B\"/><rect x=\"6\" y=\"54\" width=\"52\" height=\"4\" rx=\"2\" fill=\"#CBD5E1\"/>","uchqun":"<path d=\"M26 6l5 16 16 5-16 5-5 16-5-16-16-5 16-5z\" fill=\"#FBBF24\"/><path d=\"M48 34l3 9 9 3-9 3-3 9-3-9-9-3 9-3z\" fill=\"#FDE047\"/><path d=\"M50 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z\" fill=\"#FCD34D\"/>","yulduz":"<path d=\"M32 4l8 17 18 2-13 13 4 19-17-9-17 9 4-19L6 23l18-2z\" fill=\"#FBBF24\" stroke=\"#F59E0B\" stroke-width=\"2\" stroke-linejoin=\"round\"/>","yurak":"<path d=\"M32 56S6 40 6 22C6 13 13 8 20 8c6 0 10 4 12 8 2-4 6-8 12-8 7 0 14 5 14 14 0 18-26 34-26 34z\" fill=\"#EF4444\" stroke=\"#B91C1C\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>"};
const EMO_MAP = {"✅":"belgi","✔":"belgi","📞":"telefon","📱":"telefon","📍":"joy","🗺":"joy","🕘":"soat","🕒":"soat","⏰":"soat","🗓":"kalendar","📅":"kalendar","🔥":"olov","❓":"savol","🎁":"sovga","🧸":"sovga","🛡":"qalqon","📚":"kitob","📖":"kitob","📘":"kitob","📗":"kitob","📜":"kitob","📋":"kitob","📊":"kitob","🎮":"oyin","🕹":"oyin","👾":"oyin","🎨":"mold","🖌":"mold","✏":"mold","💳":"karta","🎟":"karta","💸":"pul","🏊":"suv","🌊":"suv","🏖":"suv","🎈":"shar","♟":"shaxmat","🧁":"shirinlik","🍪":"shirinlik","🍦":"shirinlik","🍫":"shirinlik","🎂":"tort","🍰":"tort","🍓":"meva","🍎":"meva","🍜":"ovqat","🍲":"ovqat","🍚":"ovqat","🍛":"ovqat","🥞":"ovqat","🥐":"ovqat","🍔":"ovqat","☕":"ichimlik","🥤":"ichimlik","🍵":"ichimlik","✨":"uchqun","⚡":"uchqun","💥":"uchqun","⭐":"yulduz","💡":"lampa","✈":"samolyot","🏎":"mashina","🛵":"mashina","🚚":"mashina","🌳":"barg","💊":"shifo","🦷":"shifo","🧑‍⚕":"shifo","🎵":"nota","💃":"nota","🕺":"nota","💬":"chat","⚽":"top","🏀":"top","🎾":"top","🛝":"top","🤖":"robot","🏆":"kubok","🏅":"kubok","🍕":"pitsa","⛺":"chodir","🐾":"it","🎤":"mikrofon","👟":"krossovka","🏃":"krossovka","🛒":"savat","🛍":"savat","🔧":"asbob","📐":"asbob","🧱":"asbob","🌌":"yulduz","🚀":"raketa","👩‍🏫":"murabbiy","🧑‍🏫":"murabbiy","👨‍🏫":"murabbiy","🧑‍🍳":"avatar","👩‍🍳":"avatar","👧":"avatar","👥":"avatar","🦸":"avatar","🤝":"qol","♥":"yurak","❤":"yurak","👉":null};
// @/IKONKALAR-E@
// Эмодзи на сайтах «ИИ» → рисунки (09.12.2026: «давай уберем в целом и это и эмодзи»). \u2630 \u2713 \u2715 \u2717 — текст, не эмодзи.
const EMO_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}]\uFE0F?(?:\u200D[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]\uFE0F?)*/gu;
const emoSplit = (s) => {
  const str = String(s); const out = []; let last = 0; let hit = false;
  str.replace(EMO_RE, (m, off) => {
    const key = m.replace(/\uFE0F/g, '');
    if (/^[\u2630\u2713\u2715\u2717]$/.test(key)) return m;
    hit = true;
    let a = str.slice(last, off);
    const name = EMO_MAP[key] || EMO_MAP[key.split('\u200D')[0]] || null;
    if (!name && !a.trim() && out.length === 0) a = '';
    if (a) out.push(a);
    if (name) out.push({ emo: name });
    last = off + m.length;
    if (!name && str.charAt(last) === ' ' && (!a || /\s$/.test(a))) last += 1;
    return m;
  });
  if (!hit) return null;
  if (last < str.length) out.push(str.slice(last));
  return out;
};
const EMO_URI = {};
const emoSrc = (n) => EMO_URI[n] || (EMO_URI[n] = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' + (EMO_SVG[n] || '') + '</svg>'));
const EMO_ST = { width: '1em', height: '1em', verticalAlign: '-0.15em', display: 'inline-block' };
const emoR = (s, key) => {
  if (typeof s !== 'string') return s;
  const p = emoSplit(s);
  if (!p) return s;
  return p.map((x, i) => (typeof x === 'string' ? x : React.createElement('img', { key: (key || 'e') + i, className: 'emo', src: emoSrc(x.emo), alt: '', draggable: false, style: EMO_ST })));
};

// ── ФАЙЛЫ УРОКА: картинки сайта лагеря (свои SVG, имена — как у файлов сайта; как в уроке 4) ───────
const svgUri = (s) => 'data:image/svg+xml,' + encodeURIComponent(s);
const FILES = {
  // Небо с горами и солнцем — плитка 160×80: повтор (repeat) сразу виден рядом одинаковых гор.
  'osmon.jpg': svgUri("<svg xmlns='http://www.w3.org/2000/svg' width='160' height='80' viewBox='0 0 160 80'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#4FA9E8'/><stop offset='1' stop-color='#BFE3FA'/></linearGradient></defs><rect width='160' height='80' fill='url(#g)'/><circle cx='128' cy='20' r='9' fill='#FFD54A'/><path d='M0 80 L38 34 L62 58 L92 22 L136 80 Z' fill='#2F7D5B'/><path d='M92 22 L82 34 L88 33 L92 38 L97 33 L102 34 Z' fill='#fff'/><path d='M0 80 L24 60 L48 80 Z' fill='#3E9B6A'/></svg>"),
  // Фото лагеря: палатки у озера, 600×160 — шире окна телефона, пока у img нет width.
  'lager.jpg': svgUri("<svg xmlns='http://www.w3.org/2000/svg' width='600' height='160' viewBox='0 30 600 160' preserveAspectRatio='xMidYMid slice'><rect width='600' height='220' fill='#BFE3FA'/><circle cx='520' cy='48' r='26' fill='#FFD54A'/><path d='M0 150 L120 70 L220 130 L330 50 L470 140 L600 90 L600 220 L0 220 Z' fill='#5BAF7A'/><rect y='160' width='600' height='60' fill='#4FA9E8'/><path d='M60 160 L110 96 L160 160 Z' fill='#FA4F28'/><path d='M110 96 L100 160 L120 160 Z' fill='#C93A1A'/><path d='M200 162 L240 112 L280 162 Z' fill='#FFB020'/><path d='M240 112 L232 162 L248 162 Z' fill='#D98E00'/><path d='M380 162 L425 104 L470 162 Z' fill='#1E9E72'/><path d='M425 104 L416 162 L434 162 Z' fill='#147A57'/><path d='M500 175 h50 l-10 12 h-30 z' fill='#8B5A2B'/></svg>")
};
// url("имя") → настоящий файл урока; имени нет среди файлов — картинки нет (как «файл не найден»).
function bgUrl(v) {
  return String(v).replace(/url\(\s*(["']?)([^"')]*)\1\s*\)/gi, (m, q, name) => (FILES[name.trim()] ? 'url("' + FILES[name.trim()] + '")' : 'none'));
}
const V = (t, cls) => [P('v', 'c17-val' + (cls ? ' ' + cls : ''), t)];
const blockL = (k, sel, decls, cls) => [codeLine(k + 'a', [P('s', 'c17-sel c17-part', sel), ' ', P('b', 'c17-punc', '{')], { d: 1, cls: 'c17-cssline ' + (cls || '') })]
  .concat(decls.map((x, i) => codeLine(k + 'd' + i + (x.key || ''), [P('p', 'c17-prop', x.prop), P('c', 'c17-punc', ':'), ' '].concat(x.val, [P('sc', 'c17-punc', ';')]),
    { d: 2, cls: 'c17-cssline ' + (x.cls != null ? x.cls : (cls || '')) })),
  [codeLine(k + 'z', [P('b2', 'c17-punc', '}')], { d: 1, cls: 'c17-cssline ' + (cls || '') })]);
// Текст «sel { a: b; c: d; }» → строки блока.
const blockOf = (k, text, cls, litVal) => {
  const m = /^([^{]+)\{([^}]*)\}/.exec(text);
  const decls = m[2].split(';').map((d) => d.trim()).filter(Boolean).map((d, i) => {
    const j = d.indexOf(':');
    return { prop: d.slice(0, j).trim(), val: V(d.slice(j + 1).trim(), litVal === i ? 'is-cur' : '') };
  });
  return blockL(k, m[1].trim(), decls, cls);
};
// Полоса «Файлы»: картинки урока с именами (lit — горит файл).

const ruleTxt = (sel, decls) => sel + ' { ' + decls.map(([pr, v]) => pr + ': ' + v + ';').join(' ') + ' }';
const norm = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
// Поле ввода урока — копия InlineInput общего набора (растёт по тексту), но подгонка по наблюдателю размеров —
// в следующем кадре: рядом с блоком @keyframes рост поля переносит строку кода, и подгонка прямо в наблюдателе
// зацикливала ResizeObserver. Общий набор не трогаем.
function LessonInput({ value, onChange, placeholder, label, max = 40, inputRef, onEnter, cls, onFocus }) {
  const pick = usePick();
  const ref = useRef(null);
  const setRef = (el) => { ref.current = el; if (inputRef) inputRef.current = el; };
  const fit = () => fitGrow(ref.current);
  useLayoutEffect(fit, [value]);
  useEffect(() => {
    const host = ref.current && ref.current.parentElement;
    if (typeof ResizeObserver === 'undefined' || !host) {
      window.addEventListener('resize', fit);
      return () => window.removeEventListener('resize', fit);
    }
    let raf = 0;
    const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); });
    ro.observe(host);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <textarea ref={setRef} rows={1} className={'tk-input tk-grow' + (cls ? ' ' + cls : '')} value={value} maxLength={max}
      placeholder={placeholder ? pick(placeholder) : ''} aria-label={label ? pick(label) : undefined}
      autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="done"
      onFocus={onFocus} onChange={(e) => onChange(e.target.value.replace(/\r?\n/g, ' '))}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (onEnter) onEnter(); else e.currentTarget.blur(); } }} />
  );
}
// Поле в строке правила.
const Slot = ({ ty, led, onEnter, label, cls, max, onChange }) => (
  <span key="g" className={'kz-gap c17-slot ' + (cls || 'c17-slot-col') + (led ? ' kz-gap-led' : '')}>
    <LessonInput value={ty.val} onChange={onChange || ((x) => ty.setVal(x))} inputRef={ty.inputRef} onEnter={onEnter} placeholder={L3('…', '…', '…')} label={label} max={max || 24} />
  </span>
);
// Задание «впиши значение»: одно поле, проверка по want(v) → msg | null.
function useFill(id, c, issueOf, pose) {
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const ty = useTagTyping({ max: 24 });
  const T = useTypeTask(id, solved);
  const [speaker, , spoken, sayNow] = useVoice([{ text: solved ? c.ok : c.say, pose: solved ? 'smile' : (pose || 'explain') }]);
  const canTap = useCanAnswer(spoken);
  const canGo = useAdvanceGate(solved || T.okNow, spoken);
  const led = useIdleLed(canTap && !T.okNow && !ty.val, 0);
  const check = () => {
    if (!canTap || T.okNow) return;
    T.st.current.tries += 1;
    const issue = cyrIn(ty.val) || issueOf(noSemi(ty.val));
    if (!issue) {
      sfx('win', true); T.setMsg(null); T.setOkNow(true); put({ done: true });
      log({ screenId: id, type: 'write-value', correct: true, firstTry: T.st.current.misses === 0 && T.lad.asked.current === 0, attempts: T.st.current.tries, hints: T.lad.asked.current, depth: T.lad.lv });
      sayNow(c.ok, 'cheer');
      return;
    }
    T.st.current.misses += 1;
    sfx('soft', true); T.setMsg(issue); sayNow(issue, 'think');
    if (T.st.current.misses >= 2) T.lad.bump();
  };
  return { ty, T, speaker, canTap, canGo, led, check, onChange: (x) => { ty.setVal(x); T.setMsg(null); } };
}
// Строка основы (жёлтый фон заметок) — тусклая, она есть на каждом экране; правила страницы — всегда вместе с ней.
// Основа страницы (тусклая строка кода): кнопка сиреневая, с внутренним отступом.
// Основа сайта лагеря (урок 17): то, что не относится ни к одной станции, — отступы, размеры, белые карточки.
// Цвет кнопки — отдельной строкой (TUGMA_BG): в «большой проверке» её нет, там цвет кнопки задаёт сама поломка.
const TUGMA_BG = '.tugma { background-color: #FA4F28; }';
const BASE_LAGER = ['.shapka { padding: 14px 12px; }', 'h1 { margin: 0; font-size: 24px; }', '.quyosh { display: inline-block; }', '.nav { padding: 6px 0; }', '.menu { padding: 4px 8px; }',
  '.rasm { align-self: flex-start; }', '.karta { background-color: white; width: 28%; box-sizing: border-box; }', '.yangi { background-color: gold; padding: 2px 6px; font-size: 12px; }',
  '.tugma { color: white; padding: 10px 18px; border: none; border-radius: 8px; font-size: 16px; cursor: pointer; }'];
const BASES = { site: BASE_LAGER.concat([TUGMA_BG]), boss: BASE_LAGER, none: [] };
// Урок 15: основа кубика в редакторе свёрнута — «.kub { … }» (рядом с блоком @keyframes код иначе не влезает в телефон);
// целиком она — на странице и в артефакте.
const baseL = (page) => (BASES[page] || BASES.site).map((r, i) => cssL('base' + i, 1, r.replace(/\{[^}]*\}/, '{ … }'), { cls: 'c17-dim' }));
// @media (условие) { правила } — правила внутри получают mq и действуют, только когда условие подходит ширине окна.
// Условие проверяет сам браузер (matchMedia): «max-width: 600px» без скобок или «600» без px — «not all», и браузер
// выбрасывает весь блок. Урок знает max-width и min-width в px.
const isMq = (t) => /^\s*@media\b/.test(String(t || ''));
const MQ_RE = /^@media\s*([^{]*)\{([\s\S]*)\}\s*$/;
function mqOf(cond) {
  const c = String(cond || '').trim();
  try { if (typeof matchMedia !== 'undefined' && matchMedia(c).media === 'not all') return null; } catch (e) { return null; }
  const m = /^\(\s*(max|min)-width\s*:\s*(\d+(?:\.\d+)?)px\s*\)$/i.exec(c);
  return m ? { kind: m[1].toLowerCase(), px: parseFloat(m[2]) } : null;
}
const withBase = (list, page) => {
  const all = (BASES[page] || BASES.site).concat(list || []);
  const out = [];
  all.forEach((t) => {
    if (isKf(t)) return;
    if (isMq(t)) {
      const m = MQ_RE.exec(String(t).trim());
      const mq = m && mqOf(m[1]);
      if (!mq) return;
      cssParse(m[2]).forEach((r) => out.push(Object.assign(r, { mq })));
      return;
    }
    cssParse(t).forEach((r) => out.push(r));
  });
  out.forEach((r, i) => { r.n = i; });   // порядок — как в коде: позже написанное правило побеждает
  out.kf = all.filter(isKf).map(kfParse).filter(Boolean);
  return out;
};
// Экран «впиши значение»: правило sel { prop: [pre] ▢ [post]; } (и готовые правила given), страница честно.
function FillScreen({ p, c, F, sel, prop, want, given, hl, pre, post, propSlot, fixed, page, scroll, hoverOk, pulseOk }) {
  const pick = usePick();
  const v = F.T.okNow ? want : noSemi(F.ty.val);
  const full = [pre, v, post].filter(Boolean).join(' ');
  // Пустое поле — правила ещё нет (иначе «transition: 0.5s» уже сработал бы: без свойства это all).
  const rules = (given || []).concat(v ? [ruleTxt(sel, [propSlot ? [v, fixed] : [prop, full]])] : []);
  const slot = F.T.okNow ? [P('v', propSlot ? 'c17-prop' : 'c17-val', want)] : [<Slot key="slot" ty={F.ty} led={F.led} onEnter={F.check} label={c.ask} onChange={F.onChange} />];
  const val = [].concat(pre ? [P('pre', 'c17-val', pre), ' '] : [], slot, post ? [' ', P('post', 'c17-val', post)] : []);
  // Поле на месте свойства: «sel { ▢: fixed; }».
  const partsOf = () => (propSlot ? [P('s', 'c17-sel c17-part', sel), ' ', P('b', 'c17-punc', '{'), ' '].concat(slot, [P('c', 'c17-punc', ':'), ' ', P('fx', 'c17-val', fixed), P('sc', 'c17-punc', ';'), ' ', P('b2', 'c17-punc', '}')]) : ruleParts(sel, prop, val));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={F.speaker} done={F.canGo} hint={hintAt(Math.min(3, F.T.lad.lv + 1), c.hints) || c.ask} nav={navOf(p, F.canGo)}>
      <Sheet cls="c17-sheet">
        <KzAsk text={F.T.okNow ? c.ok : c.ask} hint={F.T.okNow ? null : (F.T.msg || hintAt(F.T.lad.lv, c.hints))} err={!!F.T.msg} />
        <div className="kz-scene c17-s5 c17-pair">
          <div className="kz-col"><KzCode lines={styleWrap(baseL(page).concat((given || []).map((r, i) => cssL('g' + i, 1, r, { cls: 'c17-dim' })), [ruleLine('r', partsOf(), F.T.okNow ? 'is-new' : 'is-hl')]))} cls="kz-code-sm" />{!F.T.okNow && F.T.lad.lv >= 3 ? <HelpCode code={want} /> : null}</div>
          <div className="kz-col"><Br title={pick(C.site.title)} short><CssPage els={site(pick, { hl: hl, page })} rules={withBase(rules, page)} scroll={scroll == null ? null : scroll} hover={hoverOk && F.T.okNow ? hoverOk : null} pulse={pulseOk && F.T.okNow ? pulseOk : null} mouse={!!((hoverOk || pulseOk) && F.T.okNow)} timer /></Br></div>
        </div>
        {!F.T.okNow ? <KeyRow keys={[]} ty={F.ty} canTap={F.canTap} onCheck={F.check} ready={F.ty.val.trim().length > 1} /> : null}
      </Sheet>
    </StageB>
  );
}
// Блок @keyframes в редакторе: заголовок, кадры (каждый — строка), закрывающая скобка. Обычное правило — одна строка.
// slots — поля ввода на месте меток («▢», «▢1»…): кусок кода с таким текстом заменяется полем.
const slotify = (parts, slots) => (slots ? parts.map((x) => (x && x.props && typeof x.props.children === 'string' && slots[x.props.children] ? slots[x.props.children] : x)) : parts);
const lc = (base, extra) => Object.assign({}, extra || {}, { cls: 'c17-cssline ' + base + ' ' + ((extra && extra.cls) || '') });
// Условие @media в редакторе: скобки, имя, двоеточие, значение — своими цветами; метка ▢ — поле.
const mqParts = (cond) => String(cond).split(/(\(|\)|:|\s+)/).filter((x) => x !== '' && x !== undefined).map((x, i) => (
  /^\s+$/.test(x) ? ' ' : x === '(' || x === ')' || x === ':' ? P('q' + i, 'c17-punc', x) : /width$/.test(x) ? P('q' + i, 'c17-prop', x) : P('q' + i, 'c17-val', x)));
function ruleLines(k, d, text, extra, slots) {
  const t = String(text).trim();
  if (isMq(t)) {
    const m = /^@media\s*([^{]*)\{([\s\S]*)\}\s*$/.exec(t);
    const head = codeLine(k + 'h', slotify([P('at', 'c17-at', '@media'), ' '].concat(mqParts(m ? m[1].trim() : ''), [' ', P('b', 'c17-punc', '{')]), slots), Object.assign({ d }, lc('c17-mq', extra)));
    const rules = [];
    const re = /([^{}]+)\{([^}]*)\}/g;
    let f;
    while ((f = re.exec(m ? m[2] : ''))) rules.push(f[1].trim() + ' { ' + f[2].trim() + ' }');
    const body = rules.map((x, i) => { const l = codeLine(k + 'r' + i, cssTokens(x), Object.assign({ d: d + 1 }, lc('c17-mq', extra))); l.parts = slotify(l.parts, slots); return l; });
    return [head].concat(body, [codeLine(k + 'z', [P('z', 'c17-punc', '}')], Object.assign({ d }, lc('c17-mq', extra)))]);
  }
  if (!isKf(t)) { const l = cssL(k, d, t, extra); l.parts = slotify(l.parts, slots); return [l]; }
  const m = /^@keyframes\s+(\S+)\s*\{([\s\S]*)\}\s*$/.exec(t);
  const inner = m ? m[2] : '';
  const head = codeLine(k + 'h', [P('at', 'c17-at', '@keyframes'), ' ', P('n', 'c17-kfn', m ? m[1] : ''), ' ', P('b', 'c17-punc', '{')], Object.assign({ d }, lc('c17-kf', extra)));
  const frames = [];
  const re = /([^{}]+)\{([^}]*)\}/g;
  let f;
  while ((f = re.exec(inner))) frames.push(f[1].trim() + ' { ' + f[2].trim() + ' }');
  const body = frames.map((x, i) => { const l = codeLine(k + 'f' + i, cssTokens(x), Object.assign({ d: d + 1 }, lc('c17-kf', extra))); l.parts = slotify(l.parts, slots); return l; });
  return [head].concat(body, [codeLine(k + 'z', [P('z', 'c17-punc', '}')], Object.assign({ d }, lc('c17-kf', extra)))]);
}
// Экран «впиши»: tpl — правила и блоки @keyframes, в одном из них метка ▢ (поле). Пустое поле — этого правила ещё нет.
// Переключатель ширины окна: компьютер (800 px) или телефон (360 px) — ученик сам проверяет страницу на обоих.
const VWS = [800, 360];
function WidthToggle({ vw, setVw }) {
  const pick = usePick();
  return (
    <div className="c17-wt" role="group" aria-label={pick(UI.width)}>
      {VWS.map((w) => (
        <button key={w} type="button" data-w={w} className={'c17-wt-b' + (vw === w ? ' is-on' : '')} onClick={() => { if (vw !== w) { sfx('tap', true); setVw(w); } }}>
          <Icon name={w > 600 ? 'screen' : 'phone'} size={14} /><span>{pick(w > 600 ? UI.pc : UI.phone)}</span><b translate="no">{w}px</b>
        </button>
      ))}
    </div>
  );
}
function CodeFill({ p, c, F, tpl, want, keys, vw0 }) {
  const pick = usePick();
  const [vw, setVw] = useState(vw0 || 360);
  const v = F.T.okNow ? want : noSemi(F.ty.val);
  const items = tpl.map((t) => (t.indexOf('▢') >= 0 ? (v ? t.replace('▢', v) : null) : t)).filter(Boolean);
  const slot = F.T.okNow ? P('v', 'c17-val', want) : <Slot key="slot" ty={F.ty} led={F.led} onEnter={F.check} label={c.ask} onChange={F.onChange} />;
  const lines = baseL().concat(...tpl.map((t, i) => ruleLines('t' + i, 1, t, { cls: t.indexOf('▢') >= 0 ? (F.T.okNow ? 'is-new' : 'is-hl') : '' }, { '▢': slot })));
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={F.speaker} done={F.canGo} hint={hintAt(Math.min(3, F.T.lad.lv + 1), c.hints) || c.ask} nav={navOf(p, F.canGo)}>
      <Sheet cls="c17-sheet c17-fill">
        <KzAsk text={F.T.okNow ? c.ok : c.ask} hint={F.T.okNow ? null : (F.T.msg || hintAt(F.T.lad.lv, c.hints))} err={!!F.T.msg} />
        <div className="kz-scene c17-s5 c17-pair">
          <div className="kz-col"><KzCode lines={styleWrap(lines)} cls="kz-code-sm" />{!F.T.okNow && F.T.lad.lv >= 3 ? <HelpCode code={want} /> : null}</div>
          <div className="kz-col"><Br title={pick(C.site.title)} short><CssPage els={site(pick)} rules={withBase(items)} vw={vw} /></Br><WidthToggle vw={vw} setVw={setVw} /></div>
        </div>
        {!F.T.okNow ? <KeyRow keys={keys || []} ty={F.ty} canTap={F.canTap} onCheck={F.check} ready={F.ty.val.trim().length > 1} /> : null}
      </Sheet>
    </StageB>
  );
}
// Экран-показ: шаги правил по очереди; steps[n] — список правил, hl[n] — подсвеченный элемент.
// Помощь на экране-объяснении (заказчик, 09.11.2026): ступени 1-2-3 по лампочке (useKzLadder) — 1 на что смотреть,
// 2 что это значит, 3 пример из жизни. now — открытая ступень с номером «2/3» для панели, next — текст следующей
// ступени без номера: его читает вслух лампочка.
function useShowHelp(help) {
  const lad = useKzLadder(!!(help && help.length));
  const num = (k) => { const o = {}; LANGS.forEach((l) => { o[l] = k + '/' + help.length + ' · ' + (help[k - 1][l] !== undefined ? help[k - 1][l] : help[k - 1].ru); }); return o; };
  if (!help || !help.length) return { now: null, next: null };
  return { now: lad.lv > 0 ? num(Math.min(lad.lv, help.length)) : null, next: help[Math.min(lad.lv, help.length - 1)] };
}
function ShowScreen({ p, c, id, steps, says, asks, pose, hl, page, scrolls, hovers, pulse, vws }) {
  const pick = usePick();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const last = steps.length - 1;
  const [n, setN] = useState(solved ? last : 0);
  const [speaker, say, spoken, sayNow] = useVoice(solved ? [{ text: c.done, pose: 'smile' }] : [{ text: c.say, pose: pose || 'explain' }]);
  const demo = useKzDemo({ run: !solved, spoken, sayNow, say, steps: [].concat(...says.map((t, i) => [{ act: () => { sfx(i ? 'ok' : 'pop', true); setN(i + 1); } }, { say: [{ text: t, pose: i % 2 ? 'wonder' : 'point' }] }]),
    [{ say: [{ text: c.done, pose: 'smile' }] }, { act: () => put({ done: true }) }]) });
  const canGo = useAdvanceGate(solved || demo.done, spoken);
  const live = !solved && !demo.done;
  const rules = steps[n];
  const askText = solved || demo.done ? asks.done : asks.list[n];
  const prev = n > 0 ? steps[n - 1] : [];
  const help = useShowHelp(c.help);
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={help.next || askText} nav={navOf(p, canGo)}>
      <Sheet cls="c17-sheet">
        <KzAsk text={askText} hint={help.now} />
        <div className="kz-scene c17-s5 c17-pair">
          <div className="kz-col"><KzCode lines={styleWrap(baseL(page).concat(...rules.map((r, i) => ruleLines('r' + i + hashS(r), 1, r, { cls: live && prev.indexOf(r) < 0 ? 'is-new is-read' : '' }))))} cls="kz-code-sm" /></div>
          <div className="kz-col"><Br title={pick(C.site.title)} short><CssPage els={site(pick, { hl: hl ? hl[Math.min(n, hl.length - 1)] : null, page })} rules={withBase(rules, page)} scroll={scrolls ? scrolls[n] : null} vw={vws ? vws[Math.min(n, vws.length - 1)] : 800} /></Br></div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
function useRounds(id, c, list, keyOf, whyOf, ansOf) {
  const log = useLog();
  const [rec, put] = useRec(id);
  const solved = !!(rec && rec.done);
  const [ii, setIi] = useState(solved ? list.length - 1 : 0);
  const [ok, setOk] = useState(solved);
  const [off, setOff] = useState([]);
  const [next, setNext] = useState(false);
  const [speaker, , spoken, sayNow] = useVoice(solved ? [{ text: c.ok, pose: 'smile' }] : [{ text: c.say, pose: 'curious' }]);
  const canTap = useCanAnswer(spoken);
  const done = ok && ii === list.length - 1;
  const canGo = useAdvanceGate(solved || done, spoken);
  const st = useRef({ tries: 0, misses: 0 });
  const led = useIdleLed(canTap && !ok, ii * 10 + off.length);
  const it = list[ii];
  const ch = useChoiceHints(!ok, ii);
  // Быстрая проверка из раундов двух видов (qz): у раунда свои hint1/hint2/rightL.
  const hints = choiceHints(it.hint1 || c.hint1, it.hint2 || c.hint2, it.why, ansOf(it));
  const choose = (v) => {
    if (!canTap || ok || off.indexOf(v) >= 0) return;
    st.current.tries += 1;
    if (v !== keyOf(it)) { st.current.misses += 1; sfx('soft', true); setOff(off.concat(v)); sayNow(ch.miss(it.why, hints), 'think'); return; }
    sfx('ok', true); setOk(true); ch.clear();
    const line = joinL(it.rightL || c.right, it.why);
    if (ii === list.length - 1) {
      put({ done: true });
      log({ screenId: id, type: 'choose', correct: true, firstTry: st.current.misses === 0, attempts: st.current.tries, hints: ch.lad.asked.current, depth: ch.lad.lv });
      sayNow(joinL(line, c.ok), 'cheer');
    } else { sayNow(line, 'smile'); setNext(true); }
  };
  useEffect(() => {
    if (!next || !spoken) return undefined;
    const t = setTimeout(() => { setNext(false); setIi((x) => x + 1); setOk(false); setOff([]); }, reduceMotion() ? 300 : 1100);
    return () => clearTimeout(t);
  }, [next, spoken]); // eslint-disable-line react-hooks/exhaustive-deps
  return { it, ii, ok, off, done, canTap, canGo, led, ch, hints, choose, speaker };
}
const cssStyle = (decl) => { const st = styleFor(cssParse('x { ' + decl + ' }').map((r) => Object.assign(r, { sel: { kind: 'tag', name: 'x', spec: 1 } })), { t: 'x' }); return st; };


const nows = (v) => norm(v).replace(/\s+/g, '');
const MQ = (cond, inner) => '@media ' + cond + ' { ' + inner + ' }';
// Размер в px: «600px» → 600; иначе null.
const pxOf = (v) => { const m = /^(\d+)px$/.exec(nows(v)); return m ? parseInt(m[1], 10) : null; };
