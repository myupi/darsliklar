// =============================================================================
// КАРКАС ПРАКТИК JS — СТРАНИЦА (темы 23–30, DOM; 10.12.2026). Подключается сборкой tools/jsp/build.mjs только у практик
// с пометкой «@jsp-dom» в pNN.jsx — вместе со слоями движка dom … dom8 (tools/jsengine). Код ученика выполняется
// на странице index.html (domTrace8): поиск, текст, классы и вид, нажатия, ввод, выбор, отправка анкеты.
//
// Данные практики:
//   PR.pages  — { ключ: { title: L3, html: (pk) => [строки body], css: [строки style.css], showCss } };
//   PR.page   — ключ страницы по умолчанию; spec.page — у задания (и у дополнительной задачи);
//   spec.series — что делается на странице после запуска (видно полосой «Sinov» над страницей):
//     { click: '#start' } · { type: 'Ali', at: '#name' } · { erase: 2, at: '#name' } · { pick: 'hard', at: '#level' } ·
//     { tick: '#sound' } · { tap: '#name' } · { press: '#send' } · { enter: '#name' } · { leave: '#name' }.
// Результат R (к обычному из jpApi): R.dom, R.page, R.html; R.txt(sel) — текст элемента после всего, R.cls(sel) — его классы,
// R.css(sel) — style, R.hid(sel) — спрятан ли; R.on(ключ[, серия]) — тот же код на другой странице; R.act(серия) — с другой
// серией; R.rows — снимки после каждого действия серии (dom7Snaps: texts / hid / out / calls); R.ls — слушатели.
// После запуска страница живая: ученик сам нажимает, печатает и выбирает — код выполняется заново с этими действиями
// (только для вида; проверка задания — по серии задания).
// =============================================================================
// Слои создания и удаления элементов (dom9, dom10) — только у практик с пометкой «@jsp-dom9» (темы 32–33).
const JPD9 = typeof domTrace10 === 'function';
const JPD_PAGES = {};
function jpdPage(key) {
  const k = (key || PR.page) + '|' + JP_LANG;
  if (JPD_PAGES[k]) return JPD_PAGES[k];
  const d = PR.pages[key || PR.page];
  const lines = d.html(jpL);
  const P = { key: key || PR.page, lines, css: d.css || [], showCss: !!d.showCss, title: jpL(d.title || ''), pg: domPage(lines, { title: jpL(d.title || '') }) };
  JPD_PAGES[k] = P;
  return P;
}
const jpdNode = (pg, sel) => { if (sel == null) return null; if (typeof sel === 'number') return pg.nodes[sel] || null; const r = domQuery(pg, null, sel, true); return r && r.found.length ? r.found[0] : null; };
const jpdIx = (pg, sel) => { const n = jpdNode(pg, sel); return n ? n.ix : null; };
// Описание серии → действия движка (opts.clicks).
function jpdSeries(pg, list) {
  const out = [];
  (list || []).forEach((x) => {
    if (x.click != null) out.push({ ix: jpdIx(pg, x.click) });
    else if (x.type != null) String(x.type).split('').forEach((ch) => out.push({ act: 'ch', ch, ix: jpdIx(pg, x.at) }));
    else if (x.erase != null) for (let j = 0; j < x.erase; j += 1) out.push({ act: 'er', ix: jpdIx(pg, x.at) });
    else if (x.pick != null) out.push({ act: 'pick', ix: jpdIx(pg, x.at), v: x.pick });
    else if (x.tick != null) out.push({ act: 'tick', ix: jpdIx(pg, x.tick) });
    else if (x.tap != null) out.push({ act: 'tap', ix: jpdIx(pg, x.tap) });
    else if (x.press != null) out.push({ act: 'press', ix: jpdIx(pg, x.press) });
    else if (x.enter != null) out.push({ act: 'enter', ix: jpdIx(pg, x.enter) });
    else if (x.leave != null) out.push({ act: 'leave', ix: jpdIx(pg, x.leave) });
  });
  return out.filter((a) => a.ix != null);
}
// Страница после первых k шагов прогона: текст, значения полей, выбор, классы и style; data-ji — для нажатий.
// found — что нашли querySelector / querySelectorAll (синие рамки, как в уроках 23–24; ярлык — у единственного).
function jpdHtml(tr, pg, k, found) {
  const tx = domTxAt(tr, k);
  const page = dom7Page(dom6Page(JPD9 ? dom9Page(tr, k) : domPageTx(pg, tx), dom6Vals(tr, k)), dom7At(tr, k));
  return dom4PageHtml(page, dom4At(tr, k), { ids: true, found: found || [] });
}
// Все найденные элементы прогона (номера узлов).
const jpdFound = (tr) => { const o = []; (tr.dom || []).forEach((e) => [].concat(e.found == null ? [] : e.found).forEach((ix) => { if (o.indexOf(ix) < 0) o.push(ix); })); return o; };
// Запуск кода ученика на странице (PR.run каркаса).
function jpDomRun(code, subs, spec) {
  const P = jpdPage(spec.page);
  const pre = spec.pre || [], post = spec.post || [];
  let full = pre.concat(String(code || '').split('\n'), post).join('\n');
  (subs || []).forEach((s) => { full = full.split(s[0]).join(s[1]); });
  const lines = full.split('\n');
  const file = PR.file || 'script.js';
  const acts = jpdSeries(P.pg, spec.series).concat(spec.acts || []);
  let tr;
  try { tr = (JPD9 ? domTrace10 : domTrace8)(lines, P.pg, file, { clicks: acts }); } catch (e) { tr = { items: [{ type: 'err', text: 'Uncaught SyntaxError: Invalid or unexpected token', line: 1 }], mem: [], steps: [], page: P.pg }; }
  const items = (tr.items || []).map((x) => Object.assign({}, x, { file }));
  const err = items.find((x) => x.type === 'err') || null;
  const nCode = String(code || '').split('\n').length;
  const at = err ? err.line - 1 - pre.length : null;
  const k = (tr.steps || []).length;
  const tx = tr.steps ? domTxAt(tr, k) : {};
  const S4 = tr.steps ? dom4At(tr, k) : {};
  const F9 = JPD9 && tr.steps ? dom9Final(tr) : null;
  const txt = (sel) => { const n = jpdNode(P.pg, sel); return n ? (F9 ? (F9.on(n.ix) ? F9.text(n.ix) : null) : dom3Text(n, { tx })) : null; };
  // Дети элемента после прогона (dom9): тексты по порядку — R.list('#chat') → ['Salom', 'Qalay'].
  const list = (sel) => { const n = jpdNode(P.pg, sel); if (!n) return []; if (!F9) return n.kids.map((c) => dom3Text(c, { tx })); return F9.on(n.ix) ? F9.kids(n.ix).map((c) => F9.text(c.ix)) : []; };
  const cls = (sel) => { const n = jpdNode(P.pg, sel); if (!n) return []; const st = S4[n.ix]; return dom4Toks(st ? st.c : n.attr('class')); };
  const css = (sel) => { const n = jpdNode(P.pg, sel); if (!n) return ''; const st = S4[n.ix]; return String((st ? st.s : n.attr('style')) || ''); };
  const again = (o) => jpRun(Object.assign({}, spec, o), code, subs);
  return {
    items, tr, dom: true, page: P, acts, mark: at != null && at >= 0 && at < nCode ? at : null, errLine: err ? lines[err.line - 1] || '' : '',
    found: tr.dom ? jpdFound(tr) : [],
    html: tr.steps ? jpdHtml(tr, P.pg, k, PR.showFound ? jpdFound(tr) : null) : dom4PageHtml(P.pg, {}, { ids: true }),
    txt, cls, css, list,
    hid: (sel) => { const n = jpdNode(P.pg, sel); return n ? dom6Hidden(tr, n.ix) : false; },
    fval: (sel) => { const n = jpdNode(P.pg, sel); if (!n || !tr.steps) return ''; const v = dom6Vals(tr, k); return Object.prototype.hasOwnProperty.call(v, n.ix) ? v[n.ix] : (n.attr('value') || ''); },
    txtAt: (i, sel) => { const n = jpdNode(P.pg, sel); const r = (tr.steps ? dom7Snaps(tr, n ? [n.ix] : []) : [])[i]; return r && n ? r.texts[n.ix] : null; },
    rows: tr.steps ? dom7Snaps(tr, P.pg.nodes.map((n) => n.ix)) : [],
    ls: tr.ls5 || [],
    waiting: !!tr.waiting,
    reloaded: (tr.clicks5 || []).some((r) => r && r.reload8),
    on: (key, ser) => again({ page: key, series: ser === undefined ? spec.series : ser, acts: [] }),
    act: (ser) => again({ series: ser, acts: [] }),
    rerun: (extra) => again({ acts: extra })
  };
}

// Подпись действия серии для полосы «Sinov»: «Boshlash» (нажатие), «"Ali"» (ввод), «hard» (выбор).
function jpdActLabel(pg, x) {
  const nm = (sel) => { const n = jpdNode(pg, sel); return n ? (n.text || (n.attr('placeholder') || '') || '#' + (n.id || n.tag)) : String(sel); };
  if (x.click != null) return nm(x.click);
  if (x.press != null) return nm(x.press);
  if (x.type != null) return '"' + x.type + '"';
  if (x.erase != null) return '⌫';
  if (x.pick != null) { const s = jpdNode(pg, x.at); const o = s ? s.kids.find((c) => (c.attr('value') != null ? c.attr('value') : c.text) === x.pick) : null; return o ? o.text : x.pick; }
  if (x.tick != null) return nm(x.tick);
  if (x.enter != null) return 'Enter';
  return null;
}
// index.html (и style.css) — только для чтения, над редактором.
function JpHtmlView({ spec }) {
  const P = jpdPage(spec && spec.page);
  const [f, setF] = useState(P.showCss && PR.cssFirst ? 'css' : 'html');
  const css = P.showCss && f === 'css';
  return (
    <div className={'jp-hv' + (P.showCss ? ' has-tabs' : '')}>
      {P.showCss ? (
        <div className="jp-hv-tabs" translate="no">
          {['html', 'css'].map((k) => <button key={k} type="button" className={'jp-hv-tab' + (f === k ? ' is-on' : '')} onClick={() => setF(k)}>{k === 'html' ? 'index.html' : 'style.css'}</button>)}
        </div>
      ) : null}
      <CpCode lines={css ? P.css : P.lines} mode={css ? 'css' : 'html'} file={css ? 'style.css' : 'index.html'} cls={'jp-hv-code' + (css ? ' is-css' : '')} />
    </div>
  );
}
// Результат DOM-практики: полоса «Sinov», живая страница, «Kod tugadi · sahifa kutyapti», консоль.
function JpDomResult({ R, spec, empty }) {
  const pick = usePick();
  const P = R ? R.page : jpdPage(spec && spec.page);
  const [extra, setExtra] = useState([]);
  useEffect(() => { setExtra([]); }, [R]);
  const R2 = useMemo(() => (R && extra.length ? R.rerun(extra) : R), [R, extra]);
  const html = R2 ? R2.html : dom4PageHtml(P.pg, {}, { ids: true });
  const ser = (R && spec && spec.series) || [];
  const chips = ser.map((x) => jpdActLabel(P.pg, x)).filter(Boolean);
  const onLive = (e) => {
    let a = null;
    if (e.k === 'ch') a = { act: 'ch', ix: e.ix, ch: e.ch };
    else if (e.k === 'er') a = { act: 'er', ix: e.ix };
    else if (e.k === 'click') { const n = P.pg.nodes[e.ix]; a = n && dom8IsSubmit(n) && dom8Form(n) ? { act: 'press', ix: e.ix } : { ix: e.ix }; }
    else if (e.k === 'pick') a = { act: 'pick', ix: e.ix, v: e.v };
    else if (e.k === 'tick') a = { act: 'tick', ix: e.ix };
    else if (e.k === 'enter') a = { act: 'enter', ix: e.ix };
    else if (e.k === 'leave') a = { act: 'leave', ix: e.ix };
    if (a) setExtra((x) => x.concat([a]));
  };
  // Страница выше окна (телефон): после запуска окно само подъезжает к тому, что должно измениться.
  const boxRef = useRef(null);
  useEffect(() => {
    const box = boxRef.current;
    if (!box || !R) return undefined;
    const sels = ((spec && spec.wantPage) || []).map((w) => w.sel).concat(ser.map((x) => x.at || x.click || x.tick || x.press || x.enter || x.leave || x.tap).filter((x) => typeof x === 'string'));
    const t = setTimeout(() => {
      const fr = box.querySelector('iframe');
      const doc = fr && fr.contentDocument;
      if (!doc || box.scrollHeight <= box.clientHeight + 2) return;
      let el = null;
      for (let i = 0; i < sels.length && !el; i += 1) { try { el = doc.querySelector(sels[i]); } catch (e) { el = null; } }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const top = fr.offsetTop + r.top, bot = fr.offsetTop + r.bottom;
      if (bot > box.scrollTop + box.clientHeight || top < box.scrollTop) box.scrollTop = Math.max(0, bot - box.clientHeight + 10);
    }, 400);
    return () => clearTimeout(t);
  }, [R2]);
  return (
    <div className="jp-res has-page jp-dres">
      {chips.length ? (
        <div className="jp-acts" translate="no"><span>{pick(UI.autoActs)}</span>{chips.map((c, i) => <code key={i}>{c}</code>)}</div>
      ) : null}
      <div className="jp-dpage" ref={boxRef}>
        <DomFrame7 html={html} css={P.css.join('\n') + '@media (max-width:440px){html{zoom:.9}}'} cls={R ? '' : 'je6-ro'} onLive={R ? onLive : null} cur={null} press={0} open={null} resetKey={R ? 1 : 0} blurKey={0} />
        {R2 && R2.waiting && !R2.err ? <div className="je5-wait">{pick(UI.waitPage)}</div> : null}
      </div>
      <JsConsole items={R2 ? R2.items : []} empty={empty || UI.runFirst} cls="jp-con" />
    </div>
  );
}

// «Kerak» для страницы: [{ sel, text }] — что должно быть на странице после запуска; совпавшее загорается.
function JpWantPage({ want, R }) {
  const pick = usePick();
  return (
    <div className="jp-want" translate="no">
      <span className="jp-want-l">{pick(UI.expectedPage)}:</span>
      {want.map((w, i) => <code key={i} className={R && R.dom && R.txt(w.sel) === w.text ? 'is-ok' : ''}>{w.text}</code>)}
    </div>
  );
}
