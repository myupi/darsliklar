// =============================================================================
// КАРКАС ПРАКТИК КУРСА JAVASCRIPT (09.12.2026; облик «Редактор», устройство — как у практик CSS, tools/cssp/cp-kit.jsx).
//   · Код ученика выполняет общий движок курса (tools/jsengine: jsTrace) — тот же, что в уроках: консоль Chrome
//     с выводом и красными ошибками, «Память» (memVal). Проверка — по результату запуска, а не по тексту кода;
//     скрытый запуск на других данных — R.with([[было, стало]]).
//   · Порядок разбора: сначала цель задания (успех), потом своя причина задания (why), потом русские буквы вне
//     кавычек, потом красная ошибка консоли (своя фраза по виду ошибки, строка помечается), потом фраза цели.
//   · Редактор — прозрачная textarea над подсвеченными строками (шрифт поля = шрифт кода); в заданиях 1–2 — рамка
//     прямо в строке; кнопки знаков вставляют в место курсора и не забирают фокус; «Ishga tushirish» — запуск и проверка.
//   · Ход задания — как в практиках CSS: вторая неудача подряд добавляет ступень подсказки, на третьей — образец,
//     после него — дополнительная задача.
//   · Режим html (PR.mode = 'html', практика 1): ученик правит index.html; PR.run(code, pick) возвращает
//     { items, html } — страница в честной рамке без скриптов и консоль подключённого файла.
// Данные практики — в pNN.jsx: META, PR (вкладки-карта, крючок, задания jpTask, своё), C (тексты).
// =============================================================================

const jpQuotes = (s) => String(s || '').replace(/[“”«»„]/g, '"').replace(/[‘’]/g, "'");
const JP_CYR = /[Ѐ-ӿ]/;
// Код без строк и комментариев (русские буквы в тексте — не ошибка).
const jpBare = (s) => jpQuotes(s).replace(/\/\/.*$/gm, '').replace(/"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?|`[^`]*`?/g, '""');
const jpDist = (a, b) => {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j += 1) d[0][j] = j;
  for (let i = 1; i <= m; i += 1) for (let j = 1; j <= n; j += 1) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
};
// Слово ученика: метки U+2063…U+2064 уже стоят в шаблонах фраз ({w}), здесь — только строка.
const jpHide = (w) => String(w);
// Язык урока — для текстов внутри файлов практики (console.log на языке ученика); ставит корень.
let JP_LANG = 'uz';
const jpL = (x) => (x && typeof x === 'object' ? (x[JP_LANG] !== undefined ? x[JP_LANG] : x.ru) : x);
// Нужен движку (jsL); в практиках не вызывается.
const codeLine = (k, parts, extra) => Object.assign({ k, d: 0, place: k, parts }, extra || {});

// ─────────────────────────────────────────────────────────────────────────────
// ПОДСВЕТКА — как в редакторе уроков JS (цвета j1-*, j2-*), символ в символ: пробелы сохраняются, иначе
// прозрачное поле съедет с подсветки.
// ─────────────────────────────────────────────────────────────────────────────
const JP_KW = { let: 1, const: 1, var: 1, if: 1, else: 1, function: 1, return: 1, for: 1, while: 1, true: 1, false: 1, null: 1, undefined: 1, typeof: 1, new: 1, break: 1, continue: 1 };
const JP_OBJ = { console: 1, Math: 1, document: 1, alert: 1 };
function jpJsParts(line) {
  const out = [];
  const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?|`[^`]*`?|“[^”]*”?)|(\d+(?:\.\d+)?)|([A-Za-z_$][\w$]*)|(\s+)|([\s\S])/g;
  let m, n = 0, prev = '';
  while ((m = re.exec(line))) {
    const t = m[0];
    let c = null;
    if (m[1]) c = 'j1-cm';
    else if (m[2]) c = 'j1-str';
    else if (m[3]) c = 'j1-num';
    else if (m[4]) {
      const rest = line.slice(re.lastIndex);
      c = JP_KW[t] ? 'j2-kw' : prev === '.' ? 'j1-fn' : JP_OBJ[t] ? 'j1-obj' : /^\s*\(/.test(rest) ? 'j1-fn' : 'j2-var';
    } else if (m[5]) { out.push(t); continue; } else c = 'j1-punc';
    out.push(<span key={n++} className={c}>{t}</span>);
    prev = t;
  }
  return out;
}
function jpHtmlParts(line) {
  const parts = [];
  let n = 0;
  String(line).split(/(<\/?[a-z0-9!]+(?:\s[^>]*)?>?)/i).forEach((seg) => {
    if (!seg) return;
    const m = /^<(\/?)([a-z0-9!]+)((?:\s[^>]*)?)(>?)$/i.exec(seg);
    if (!m) { parts.push(<span key={n++} className="cp-t">{seg}</span>); return; }
    parts.push(<span key={n++} className="cp-tb">{'<' + m[1]}</span>, <span key={n++} className="cp-tn">{m[2]}</span>);
    String(m[3] || '').split(/(\s[\w-]+=)("[^"]*"?)/).forEach((a) => { if (a) parts.push(<span key={n++} className={/^"/.test(a) ? 'cp-hv' : 'cp-ha'}>{a}</span>); });
    if (m[4]) parts.push(<span key={n++} className="cp-tb">{'>'}</span>);
  });
  return parts;
}
// style.css (темы 26+): селектор — тег, свойство — атрибут, значение — строка.
function jpCssParts(line) {
  const m = /^(\s*)([\w-]+)(\s*:\s*)([^;]*)(;?)(.*)$/.exec(line);
  if (m && /^\s/.test(line)) return [m[1], <span key="p" className="cp-ha">{m[2]}</span>, <span key="c" className="cp-tb">{m[3]}</span>, <span key="v" className="cp-hv">{m[4]}</span>, <span key="s" className="cp-tb">{m[5]}</span>, m[6]];
  const k = /^([^{]*)(\{?.*)$/.exec(line) || ['', line, ''];
  return [<span key="s" className="cp-tn">{k[1]}</span>, <span key="b" className="cp-tb">{k[2]}</span>];
}
const jpHl = (lines, mode) => lines.map((l) => (mode === 'html' ? jpHtmlParts(l) : mode === 'css' ? jpCssParts(l) : jpJsParts(l)));
const CP_ZW = '​';

// Символ в место курсора: фокус и клавиатура остаются, React узнаёт о вводе.
function cpInsert(el, ch) {
  if (!el) return;
  el.focus();
  const a = typeof el.selectionStart === 'number' ? el.selectionStart : el.value.length;
  const b = typeof el.selectionEnd === 'number' ? el.selectionEnd : el.value.length;
  if (el.setRangeText) el.setRangeText(ch, a, b, 'end');
  else {
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set;
    setter.call(el, el.value.slice(0, a) + ch + el.value.slice(b));
    el.setSelectionRange(a + ch.length, a + ch.length);
  }
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

// ─────────────────────────────────────────────────────────────────────────────
// РАМКА В СТРОКЕ (задания 1–2): отличие начального кода от ответа — одно место в одной строке.
// ─────────────────────────────────────────────────────────────────────────────
const JP_SLOT_L = /[\s("'`=,+\-*/<>!{[;:.]/, JP_SLOT_R = /[\s)"'`;,+\-*/<>}\].(=:]/;
function jpSlotOf(a, b) {
  a = String(a || ''); b = String(b || '');
  if (!a || a === b) return null;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i += 1;
  let j = 0;
  while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j += 1;
  while (i > 0 && !JP_SLOT_L.test(a[i - 1])) i -= 1;
  while (j > 0 && !JP_SLOT_R.test(a[a.length - j])) j -= 1;
  const v0 = a.slice(i, a.length - j), ans = b.slice(i, b.length - j);
  if (/\n/.test(v0) || /\n/.test(ans) || !ans.trim()) return null;
  return { pre: a.slice(0, i), post: a.slice(a.length - j), v0, ans };
}

// ─────────────────────────────────────────────────────────────────────────────
// ЗАПУСК: код ученика между неизменяемыми строками задания (pre / post) → движок. R — что вышло.
// ─────────────────────────────────────────────────────────────────────────────
let jpRunN = 0;
function jpRun(spec, code, subs) {
  const pre = spec.pre || [], post = spec.post || [];
  if (PR.run) {
    const r = PR.run(jpQuotes(code), subs || [], spec);
    return Object.assign({ code, mark: null }, r, jpApi(r.items, r.tr, code, spec, subs));
  }
  let full = pre.concat(String(code || '').split('\n'), post).join('\n');
  (subs || []).forEach((s) => { full = full.split(s[0]).join(s[1]); });
  const lines = jpQuotes(full).split('\n');
  let tr;
  try { tr = jsTrace(lines, PR.file || 'script.js', spec.seed != null ? { seed: spec.seed } : undefined); } catch (e) { tr = { items: [{ type: 'err', text: 'Uncaught SyntaxError: Invalid or unexpected token', line: 1 }], mem: [] }; }
  // Таймеры (темы 41–42): у строки консоли, вышедшей позже, — время («3.0 s · script.js:2»), как в уроках 41–42.
  const items = (tr.items || []).map((x) => Object.assign({}, x, { file: (x.t ? (x.t / 1000).toFixed(1) + ' s · ' : '') + (PR.file || 'script.js') }));
  const err = items.find((x) => x.type === 'err') || null;
  const nCode = String(code || '').split('\n').length;
  const at = err ? err.line - 1 - pre.length : null;
  const api = jpApi(items, tr, code, spec, subs);
  // Цикл без конца (темы 19–20): в консоли — первые строки, «… ещё N» и спокойная серая строка остановки;
  // R.out остаётся полным (для проверки), R.inf — признак.
  if (err && err.inf) {
    const logs = items.filter((x) => x.type !== 'err');
    const head = logs.slice(0, 6);
    api.items = head.concat(logs.length > 6 ? [{ type: 'more', text: jpL(fillL(UI.more, { n: logs.length - 6 })), line: '' }] : [],
      [{ type: 'stop', text: jpL(UI.loopStop), line: err.line, file: err.file }]);
    api.inf = true;
  }
  // Интервал без остановки (тема 42): движок прерывает его на 30-м срабатывании (timers[].cut) — в консоли первые строки,
  // «… ещё N» и серая строка «наблюдение остановили мы»; R.out полный, R.endless — признак.
  if (!err && tr && (tr.timers || []).some((t) => t.cut)) {
    const logs = items.filter((x) => x.type !== 'err');
    api.items = logs.slice(0, 6).concat(logs.length > 6 ? [{ type: 'more', text: jpL(fillL(UI.more, { n: logs.length - 6 })), line: '' }] : [],
      [{ type: 'stop', text: jpL(UI.ivStop), line: '', file: '' }]);
    api.endless = true;
  }
  return Object.assign({ code, html: null, mark: at != null && at >= 0 && at < nCode ? at : null, errLine: err ? lines[err.line - 1] || '' : '' }, api);
}
function jpApi(items, tr, code, spec, subs) {
  const logs = (items || []).filter((x) => x.type !== 'err');
  return {
    items: items || [],
    tr,
    out: logs.map((x) => String(x.text)),
    logs,
    err: (items || []).find((x) => x.type === 'err') || null,
    box: (n) => (tr ? memVal(tr, n) : null),
    val: (n) => { const b = tr ? memVal(tr, n) : null; return b ? b.val : undefined; },
    has: (n) => !!(tr && memVal(tr, n)),
    with: (s) => jpRun(spec, code, (subs || []).concat(s)),
    // Случайность (темы 39–40): тот же код с n разными зёрнами Math.random — список выводов каждого прогона.
    sample: (n) => { const o = []; for (let s = 1; s <= (n || 200); s += 1) { const r = jpRun(Object.assign({}, spec, { seed: s * 7919 + 13 }), code, subs); o.push(r.err ? null : r.out); } return o; },
    times: (tr && tr.items ? tr.items.filter((x) => x.type !== 'err').map((x) => x.t || 0) : []),
    src: jpBare(code)
  };
}
// Своя фраза по красной ошибке консоли.
function jpErrMsg(e, ln) {
  const t = String(e.text || '');
  ln = String(ln || '');
  let m;
  if (e.inf) return FB.inf;
  if (/\.style\.\w+\s*-\s*\w/.test(ln)) return FB.styleDash;
  if ((m = /ReferenceError: (\S+) is not defined/.exec(t))) {
    const w = m[1];
    if (w !== 'console' && jpDist(w.toLowerCase(), 'console') <= 2) return fillL(FB.consoleTypo, { w: jpHide(w) });
    return fillL(FB.notDefined, { w: jpHide(w) });
  }
  if ((m = /TypeError: (\S+) is not a function/.exec(t))) return fillL(/^console\b|\.log$|^log$/i.test(m[1]) ? FB.notFn : FB.noMethod, { w: jpHide(m[1]) });
  if (/Cannot read properties of null/.test(t)) return FB.nullProp;
  if (/Cannot read properties of (undefined|null)/.test(t)) return FB.undefProp;
  if (/Cannot set properties of null/.test(t)) return FB.nullProp;
  if (/is not a valid selector|selector is empty/.test(t)) return FB.badSel;
  if (/Private field '#/.test(t)) return FB.selQuote;
  if (/Assignment to constant/.test(t)) return FB.constSet;
  if (/Missing initializer in const/.test(t)) return FB.constInit;
  if ((m = /Identifier '([^']+)' has already been declared/.exec(t))) return fillL(FB.dupLet, { w: jpHide(m[1]) });
  if (/SyntaxError/.test(t)) {
    if (/^\s*(If|IF)\b/.test(ln)) return FB.ifCase;
    if (/\bif\s+[^(\s]/.test(ln)) return FB.ifParens;
    if (/\belse\s*\(/.test(ln)) return FB.elseCond;
    if (/[\d)]\s*[x×хX]\s*[\d(]/.test(ln) || /×/.test(ln)) return FB.times;
    if (/\d,\d/.test(ln) && /Unexpected number/.test(t)) return FB.comma;
    if (/Unexpected token '\}'/.test(t)) return FB.extraBrace;
  }
  if (/missing \) after argument list/.test(t)) return /\(\s*[A-Za-z\u0400-\u04FF][^"'`()]*[\s!?.,:][^"'`()]*\)/.test(ln) && !/["'`]/.test(ln) ? FB.noQuote : FB.paren;
  if (/Invalid or unexpected token/.test(t)) return FB.quote;
  if (/Unexpected end of input/.test(t)) return FB.braceClose;
  if (/Unexpected token 'else'/.test(t)) return FB.elseNoIf;
  if (/Unexpected number/.test(t)) return FB.comma;
  if (/SyntaxError/.test(t)) return FB.syntax;
  return FB.runtime;
}

// ─────────────────────────────────────────────────────────────────────────────
// РЕДАКТОР — свои строки с номерами; pre / post — неизменяемые строки задания (тусклые), посередине —
// прозрачная textarea над подсветкой. Рамка в строке — CpSlotEditor.
// ─────────────────────────────────────────────────────────────────────────────
const CP_MAX = 2400;
function CpEditor({ before, value, onChange, after, single, big, inputRef, led, label, onEnter, mark, mode, file }) {
  const pick = usePick();
  const boxRef = useRef(null);
  const B = before || [], A = after || [];
  const lines = String(value || '').split('\n');
  const hl = jpHl(B.concat(lines, A), mode);
  const reveal = useCallback(() => {
    const box = boxRef.current;
    const ed = box && box.querySelector('.cp-edit');
    if (!box || !ed || box.scrollHeight <= box.clientHeight + 2) return;
    const top = ed.offsetTop, bot = top + ed.offsetHeight;
    if (top < box.scrollTop + 4 || bot > box.scrollTop + box.clientHeight - 4) box.scrollTop = Math.max(0, Math.min(top - 8, bot - box.clientHeight + 8));
  }, []);
  useLayoutEffect(() => { reveal(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const row = (n, key, cls) => (
    <div key={key} className={'cp-ln' + (cls ? ' ' + cls : '')} data-n={n}>{hl[n - 1] && hl[n - 1].length ? hl[n - 1] : CP_ZW}</div>
  );
  return (
    <div ref={boxRef} className={'kz-code cp-ed jp-ed' + (mode === 'html' ? ' is-html' : '') + (big ? ' is-big' : '') + (single ? ' is-single' : '')} data-file={file} translate="no"
      onClick={(e) => { if (inputRef && inputRef.current && !e.target.closest('textarea')) inputRef.current.focus(); }}>
      {B.map((t, i) => row(i + 1, 'b' + i, 'is-static'))}
      <div className={'cp-edit' + (led ? ' is-led' : '')}>
        <div className="cp-hl" aria-hidden="true">
          {!String(value || '').length ? (
            <div className="cp-ln" data-n={B.length + 1}><span className="cp-ghost">✎ {pick(UI.writeHere)}</span></div>
          ) : lines.map((ln, i) => (!ln.trim() && i > 0 && i < lines.length - 1 && !lines.slice(0, i).some((x, k) => k > 0 && !x.trim())
            ? <div key={'e' + i} className="cp-ln" data-n={B.length + i + 1}>{ln}<span className="cp-ghost">✎ {pick(UI.writeHere)}</span></div>
            : row(B.length + i + 1, 'e' + i, mark === i ? 'is-mark' : '')))}
        </div>
        <textarea ref={inputRef} className="cp-ta" value={value} rows={1} wrap="soft"
          onChange={(e) => { let v = e.target.value; if (single) v = v.replace(/\r?\n/g, ' '); onChange(v.slice(0, CP_MAX)); }}
          onFocus={() => { setTimeout(reveal, 80); setTimeout(reveal, 420); }}
          onKeyDown={(e) => { if (single && e.key === 'Enter') { e.preventDefault(); if (onEnter) onEnter(); } }}
          spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off"
          enterKeyHint={single ? 'done' : 'enter'} aria-label={pick(label || UI.editor)} />
      </div>
      {A.map((t, i) => row(B.length + lines.length + i + 1, 'a' + i, 'is-static'))}
    </div>
  );
}
const CP_MK = 'qqcpslotqq';
function CpSlotEditor({ before, after, slot, value, onChange, inputRef, led, onEnter, mode, file, ph }) {
  const B = before || [], A = after || [];
  const tl = (slot.pre + CP_MK + slot.post).split('\n');
  const hl = jpHl(B.concat(tl, A), mode);
  const vRef = useRef(value);
  vRef.current = value;
  const boxRef = useRef(null);
  const reveal = useCallback(() => {
    const box = boxRef.current;
    const ln = box && box.querySelector('.cp-slotln');
    if (!box || !ln || box.scrollHeight <= box.clientHeight + 2) return;
    const top = ln.offsetTop, bot = top + ln.offsetHeight;
    if (top < box.scrollTop + 4 || bot > box.scrollTop + box.clientHeight - 4) box.scrollTop = Math.max(0, Math.round(top - (box.clientHeight - ln.offsetHeight) / 2));
  }, []);
  useLayoutEffect(() => { reveal(); const t = setTimeout(reveal, 300); return () => clearTimeout(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const el = inputRef && inputRef.current;
    if (!el) return undefined;
    const h = () => { if (slot.v0 && vRef.current === slot.v0 && el.selectionStart === el.selectionEnd) { try { el.setSelectionRange(0, el.value.length); } catch (er) { /* нет выделения */ } } };
    el.addEventListener('click', h);
    return () => el.removeEventListener('click', h);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const gap = (
    <span key="gap" className={'cp-gap cp-gap-val' + (value ? '' : ' is-empty')}>
      <InlineInput value={value} onChange={onChange} inputRef={inputRef} onEnter={onEnter} placeholder={ph || UI.phCode} label={UI.editor} max={80} cls="cp-gap-in"
        onFocus={(e) => { const el = e.currentTarget; setTimeout(reveal, 80); setTimeout(reveal, 420); if (slot.v0 && vRef.current === slot.v0) setTimeout(() => { try { el.setSelectionRange(0, el.value.length); } catch (er) { /* нет выделения */ } }, 40); }} />
    </span>
  );
  const withGap = (parts) => {
    const out = [];
    (parts || []).forEach((el, k) => {
      const t = el && el.props ? el.props.children : null;
      if (typeof t !== 'string' || t.indexOf(CP_MK) < 0) { out.push(el); return; }
      const [x, y] = t.split(CP_MK);
      if (x) out.push(<span key={'x' + k} className={el.props.className}>{x}</span>);
      out.push(gap);
      if (y) out.push(<span key={'y' + k} className={el.props.className}>{y}</span>);
    });
    return out;
  };
  return (
    <div ref={boxRef} className={'kz-code cp-ed cp-sed jp-ed' + (mode === 'html' ? ' is-html' : '')} data-file={file} translate="no"
      onClick={(e) => { if (inputRef && inputRef.current && !e.target.closest('textarea')) inputRef.current.focus(); }}>
      {B.concat(tl, A).map((t, i) => {
        const inT = i >= B.length && i < B.length + tl.length;
        const has = inT && t.indexOf(CP_MK) >= 0;
        const parts = has ? withGap(hl[i]) : hl[i];
        return (
          <div key={i} className={'cp-ln' + (inT ? '' : ' is-static') + (has ? ' cp-slotln' + (led ? ' is-led' : '') : '')} data-n={i + 1}>
            {parts && parts.length ? parts : CP_ZW}
          </div>
        );
      })}
    </div>
  );
}
// Статичный код (крючок, образец, итог) — в той же рамке.
function CpCode({ lines, cls, mark, mode, file }) {
  const hl = jpHl(lines, mode);
  return (
    <div className={'kz-code cp-ed cp-static jp-ed' + (mode === 'html' ? ' is-html' : '') + (cls ? ' ' + cls : '')} data-file={file} translate="no">
      {lines.map((t, i) => <div key={i} className={'cp-ln' + (mark === i ? ' is-mark' : '')} data-n={i + 1}>{hl[i] && hl[i].length ? hl[i] : CP_ZW}</div>)}
    </div>
  );
}
// Файлы папки (практика 1): какие есть, чтобы ученик видел имена.
function JpFiles({ files, hl }) {
  const pick = usePick();
  return (
    <div className="jp-files" translate="no">
      <span className="jp-files-l">{pick(UI.files)}</span>
      {files.map((f) => <span key={f} className={'jp-file is-' + f.split('.').pop() + (hl === f ? ' is-hl' : '')}><i aria-hidden="true" />{f}</span>)}
    </div>
  );
}

// Ряд под редактором: символы (не забирают фокус) и «Ishga tushirish».
const CP_SYMS = ['(', ')', '"', ';'];
const JP_PLAY = <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>;
function CpKeys({ inputRef, onCheck, ready, syms }) {
  const pick = usePick();
  const keep = (e) => e.preventDefault();
  return (
    <div className="keys cp-keys" translate="no" role="group" aria-label={pick(UI.keys)}>
      <div className="cp-syms">
        {(syms || CP_SYMS).map((k) => (
          <button key={k} type="button" className="key-b mono" onPointerDown={keep} onMouseDown={keep}
            onClick={() => { cpInsert(inputRef.current, k); sfx('type', true); }}>{k}</button>
        ))}
      </div>
      <button type="button" className={'key-b key-go' + (ready ? ' is-ready' : '')} onMouseDown={keep} onClick={onCheck}>
        {JP_PLAY}{pick(UI.run)}
      </button>
    </div>
  );
}
function useRevealSample(ref) {
  useEffect(() => {
    const go = () => {
      const el = ref.current;
      const sc = el && el.closest('.stage-content');
      if (!sc) return;
      const sh = document.querySelector('.b-sheet:not(.is-ok)');
      const lim = sh ? Math.min(sh.getBoundingClientRect().top, window.innerHeight) : window.innerHeight;
      const r = el.getBoundingClientRect(), top0 = sc.getBoundingClientRect().top;
      if (r.bottom > lim - 8) sc.scrollTop += Math.max(0, Math.min(r.bottom - lim + 12, r.top - top0 - 8));
    };
    const t1 = setTimeout(go, 150), t2 = setTimeout(go, 550);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
const CpSample = ({ lines, mode }) => {
  const pick = usePick();
  const ref = useRef(null);
  useRevealSample(ref);
  return (
    <div ref={ref} className="cp-sample">
      <span className="cp-sample-l"><Icon name="bulb" size={14} />{pick(UI.sample)}</span>
      <CpCode lines={lines} cls="cp-sample-code" mode={mode} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// БРАУЗЕР С ВКЛАДКАМИ (карта): погасшая вкладка — серый «!», готовая — цветной значок, открытая — с названием.
// Внутри — консоль Chrome (DevTools); в режиме html — сверху ещё и страница.
// ─────────────────────────────────────────────────────────────────────────────
const CP_ICO = {
  game: <><rect x="2" y="6" width="20" height="12" rx="3" /><path d="M6 12h4M8 10v4" /><circle cx="15.5" cy="13" r=".6" /><circle cx="18" cy="11" r=".6" /></>,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  cup: <><path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z" /><path d="M17 10h2a2 2 0 0 1 0 4h-2" /><path d="M8 2v3M12 2v3" /></>,
  book: <><path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z" /><path d="M20 4h-4a3 3 0 0 0-3 3" /><path d="M20 4v14h-6" /></>,
  ball: <><circle cx="12" cy="12" r="9" /><path d="M12 7l4 3-1.5 5h-5L8 10z" /></>,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  rocket: <><path d="M12 2c4 3 5 8 4 12H8C7 10 8 5 12 2z" /><path d="M8 14l-3 3 3 1M16 14l3 3-3 1" /><circle cx="12" cy="9" r="1.6" /></>,
  cart: <><circle cx="9" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /><path d="M3 4h2l2.4 11h11L21 7H7" /></>,
  key: <><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M14 9l2 2" /></>,
  door: <><path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17" /><path d="M3 21h18" /><circle cx="15" cy="12" r="1" /></>,
  coin: <><circle cx="12" cy="12" r="9" /><path d="M12 7v10M9.5 9.5c0-1 1-1.6 2.5-1.6s2.5.7 2.5 1.7-1 1.4-2.5 1.6-2.5.7-2.5 1.7 1 1.7 2.5 1.7 2.5-.6 2.5-1.6" /></>,
  save: <><path d="M5 3h11l3 3v15H5z" /><path d="M8 3v5h7V3M8 14h8v7H8z" /></>,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  doc: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
  off: <><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /><path d="M12 9v4M12 17h.01" /></>
};
const CpFav = ({ ico, c, off }) => (
  <i className={'cp-fav' + (off ? ' is-off' : '')} style={{ '--fc': off ? '#9AA0A6' : c }} aria-hidden="true">
    <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{CP_ICO[off ? 'off' : ico] || CP_ICO.star}</svg>
  </i>
);
function CpBrowser({ tabs, cur, children, flash, cls }) {
  const t = tabs[cur] || {};
  return (
    <div className={'kz-br cp-br jp-br' + (cls ? ' ' + cls : '')}>
      <Cut c={KZ.ink} seed={31} n={16} amp={1.4} asp={1.6} cls="kz-br-frame" />
      <div className="kz-br-bar cp-bar">
        {tabs.map((tb, i) => (i === cur ? (
          <span key={i + ':' + (flash || 0)} className={'kz-br-tab cp-tab is-cur' + (flash ? ' cp-pop' : '')}>
            <CpFav ico={tb.ico} c={tb.c} off={tb.st === 'off'} />
            <span className="kz-br-tab-t">{t.name}</span>
            <i className="kz-br-x" aria-hidden="true" />
          </span>
        ) : (
          <span key={i} className={'cp-tab is-side' + (tb.st === 'off' ? ' is-off' : ' is-ok')} title={tb.name}>
            <CpFav ico={tb.ico} c={tb.c} off={tb.st === 'off'} />
          </span>
        )))}
        <span className="kz-br-win" aria-hidden="true"><i className="kz-w-min" /><i className="kz-w-max" /><i className="kz-w-close" /></span>
      </div>
      <div className="kz-br-tool">
        <Cut c="#E6DCC6" seed={33} n={12} amp={6} asp={12} cls="kz-br-tool-bg" />
        <span className="kz-br-arrows"><i className="kz-ar-l" aria-hidden="true" /><i className="kz-ar-r" aria-hidden="true" /></span>
        <span className="kz-br-url"><i className="kz-br-lock" aria-hidden="true" /><span className="kz-br-url-t">{t.page || 'index.html'}</span></span>
      </div>
      <div className="kz-br-body">
        <Cut c={KZ.cream} seed={32} n={16} amp={1.1} asp={1.6} cls="kz-br-paper" />
        <div className="kz-br-page cp-brpage">{children}</div>
      </div>
    </div>
  );
}
function useCpTabs(all) {
  const store = useStore();
  const pick = usePick();
  const last = PR.tabs.length - 1;
  return PR.tabs.map((tb, i) => {
    const rec = store.get('t' + (i + 1));
    const lit = all || !!(rec && rec.solved);
    const name = i === last ? (store.get('myName') || pick(tb.name)) : pick(tb.name);
    return { st: lit ? 'ok' : 'off', name, ico: tb.ico, c: tb.c, page: tb.page };
  });
}

// Страница в честной рамке без скриптов (режим html): что написано в index.html, то и видно.
const JP_PAGE_CSS = 'html{-webkit-text-size-adjust:100%}body{margin:8px 12px;font:14px/1.3 "Times New Roman",Times,serif;color:#202124}h1{margin:.2em 0 .3em;font-size:1.5em}p{margin:.3em 0}button{font:13px system-ui,sans-serif;padding:3px 10px}';
function JpPage({ html }) {
  const doc = useMemo(() => '<!DOCTYPE html><html><head><meta charset="utf-8"><style>' + JP_PAGE_CSS + '</style></head><body>' +
    String(html || '').replace(/<script[\s\S]*?(<\/script>|$)/gi, '').replace(/<\/?(html|head|body|!doctype)[^>]*>/gi, '').replace(/<title>[\s\S]*?<\/title>/gi, '') + '</body></html>', [html]);
  return (
    <div className="cp-pagebox jp-pagebox">
      <iframe className="cp-frame" title="page" sandbox="" srcDoc={doc} tabIndex={-1} />
    </div>
  );
}
// Результат во вкладке: страница (если есть) и консоль.
function JpResult({ R, html, empty, spec }) {
  if (PR.pages) return <JpDomResult R={R} spec={spec} empty={empty} />;
  return (
    <div className={'jp-res' + (html != null ? ' has-page' : '')}>
      {html != null ? <JpPage html={html} /> : null}
      <JsConsole items={R ? R.items : []} empty={empty || UI.runFirst} cls="jp-con" />
    </div>
  );
}

// «Xotira» — коробки после запуска (практики про переменные: PR.mem).
const jpMemOf = (R) => (R && R.tr && R.tr.mem && R.tr.mem.length ? R.tr.mem[R.tr.mem.length - 1] : []);
function JpMem({ R }) { const m = jpMemOf(R); return <JsMem mem={m} cls={'jp-mem' + (m.length ? '' : ' is-empty')} />; }

// Что должно выйти в консоли («Kerak»): строки цели задания; совпавшие с выводом загораются.
const jpSame = (R, want) => !R.err && R.out.length === want.length && want.every((w, i) => String(R.out[i]).trim() === String(w));
const jpSwapped = (R, want) => !R.err && R.out.length === want.length && want.slice().sort().join('|') === R.out.map((x) => String(x).trim()).sort().join('|');
function JpWant({ want, R }) {
  const pick = usePick();
  return (
    <div className="jp-want" translate="no">
      <span className="jp-want-l">{pick(UI.expected)}:</span>
      {want.map((w, i) => <code key={i} className={R && R.out && String(R.out[i] || '').trim() === String(w) ? 'is-ok' : ''}>{w}</code>)}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ХОД ЗАДАНИЯ. Стор tN: st — { code }; checks; fails подряд; lv — ступень подсказки; solved — вкладка горит;
// done — можно дальше (после дополнительной задачи, если была); drill — { st, checks, done }; first.
// ─────────────────────────────────────────────────────────────────────────────
const CP_AUTO_HINT = 2;
const cpDrillHint = (cfg, lv) => (lv <= 0 ? null : lv === 1 ? CP_DRILL.hint1 : lv === 2 ? (cfg.C.drillNo || CP_DRILL.hint1) : CP_DRILL.hint3);
function useCpTask(cfg) {
  const store = useStore();
  const log = useLog();
  const [rec0] = useState(() => store.get(cfg.id) || { st: cfg.init(), checks: 0, fails: 0, lv: 0, solved: false, done: false, drill: null });
  const [rec, setRec] = useState(rec0);
  const ref = useRef(rec0);
  const put = useCallback((patch) => {
    const v = Object.assign({}, ref.current, patch);
    ref.current = v; store.set(cfg.id, v); setRec(v);
    return v;
  }, [cfg.id, store]);
  const drilling = !!(rec.drill && !rec.drill.done);
  const [speaker, , spoken, sayNow] = useVoice([{ text: rec.done ? cfg.C.ok : drilling ? CP_DRILL.say : cfg.C.say, pose: rec.done ? 'smile' : 'point' }]);
  const canGo = useAdvanceGate(rec.done, spoken);
  const [msg, setMsg] = useState(null);
  const [flash, setFlash] = useState(0);
  // Последний запуск: что в консоли. У «почини» — сразу запуск начального кода (видна красная строка).
  const [res, setRes] = useState(() => {
    const sp = rec0.drill && !rec0.drill.done ? cfg.drill : cfg;
    const st = rec0.drill && !rec0.drill.done ? rec0.drill.st : rec0.st;
    return sp.show0 || rec0.solved ? jpRun(sp, st.code) : null;
  });
  useTipClears(setMsg);
  const pulse = useHintPulse();
  const p0 = useRef(pulse);
  useEffect(() => {
    if (pulse === p0.current) return;
    p0.current = pulse;
    const cur = ref.current;
    if (cur.drill && !cur.drill.done) {
      const dl = cur.drill.lv || 0;
      if (dl < 3) row(put({ drill: Object.assign({}, cur.drill, { lv: dl + 1 }) }));
      return;
    }
    if (cur.solved || cur.lv >= 3) return;
    row(put({ lv: cur.lv + 1 }));
  }, [pulse]); // eslint-disable-line react-hooks/exhaustive-deps
  const row = (v) => log({ screenId: cfg.id, type: cfg.kind, correct: !!v.solved && v.lv < 3, firstTry: !!v.first, attempts: v.checks, hintMax: v.lv,
    drill: v.drill ? { done: !!v.drill.done, attempts: v.drill.checks } : null });
  const [mark, setMark] = useState(null);
  const setSt = (st) => { setMsg(null); setMark(null); put({ st }); };
  const setDrillSt = (st) => { setMsg(null); setMark(null); put({ drill: Object.assign({}, ref.current.drill, { st }) }); };
  const fail = (m, at) => {
    setMark(at == null ? null : at);
    sfx('soft', true);
    const cur = ref.current;
    if (cur.drill && !cur.drill.done) {
      const df = (cur.drill.fails || 0) + 1, dl = cur.drill.lv || 0;
      if (df >= CP_AUTO_HINT && dl < 3) {
        const h = cpDrillHint(cfg, dl + 1);
        const both = h === m ? m : joinL(m, h);
        row(put({ drill: Object.assign({}, cur.drill, { fails: df, lv: dl + 1 }) }));
        setMsg(both); sayNow(both, 'think');
        return;
      }
      put({ drill: Object.assign({}, cur.drill, { fails: df }) });
      setMsg(m); sayNow(m, 'think');
      return;
    }
    const fails = (cur.fails || 0) + 1;
    if (fails >= CP_AUTO_HINT && cur.lv < 3 && !cur.solved) {
      const lv = cur.lv + 1;
      const both = joinL(m, cfg.C.hints[lv - 1]);
      row(put({ fails, lv }));
      setMsg(both); sayNow(both, 'think');
      return;
    }
    put({ fails });
    setMsg(m); sayNow(m, 'think');
  };
  const judge = (spec, st) => {
    const code = String(st.code || '');
    if (spec.slot && !String(st.v == null ? spec.slot.v0 : st.v).trim()) return { ok: false, msg: FB.slotEmpty };
    if (!code.trim()) return { ok: false, msg: FB.empty };
    // Случайность (темы 39–40, PR.rand): каждый запуск — новое зерно Math.random, как в браузере.
    const R = jpRun(PR.rand ? Object.assign({}, spec, { seed: 7 + jpRunN++ * 104729 }) : spec, code);
    setRes(R);
    let g;
    try { g = spec.goal(R, st); } catch (e) { g = FB.notYet; }
    if (g === true || g == null) return { ok: true, R };
    let w = null;
    try { w = spec.why ? spec.why(R, st) : null; } catch (e) { w = null; }
    if (w) return { ok: false, msg: w, at: spec.slot ? null : R.mark };
    if (JP_CYR.test(spec.mode === 'html' ? code.replace(/>[^<]*</g, '><') : jpBare(code))) return { ok: false, msg: FB.cyr };
    if (R.err) return { ok: false, msg: R.errMsg || jpErrMsg(R.err, R.errLine), at: spec.slot ? null : R.mark };
    return { ok: false, msg: g === false ? FB.notYet : g };
  };
  const check = () => {
    const cur = ref.current;
    if (cur.drill && !cur.drill.done) {
      const r = judge(cfg.drill, cur.drill.st);
      const d = Object.assign({}, cur.drill, { checks: cur.drill.checks + 1 });
      if (!r.ok) { put({ drill: d }); fail(r.msg, r.at); return; }
      sfx('ok', true); setMsg(null); setFlash((k) => k + 1);
      row(put({ drill: Object.assign(d, { done: true }), done: true, fails: 0 }));
      sayNow(CP_DRILL.done, 'smile');
      return;
    }
    if (cur.solved) return;
    const r = judge(cfg, cur.st);
    const checks = cur.checks + 1;
    if (!r.ok) { put({ checks }); fail(r.msg, r.at); return; }
    const needDrill = !!cfg.drill && cur.lv >= 3;
    const v = put({ checks, fails: 0, solved: true, first: checks === 1 && cur.lv === 0, done: !needDrill,
      drill: needDrill ? { st: cfg.drill.init(), checks: 0, done: false } : null });
    if (cfg.onSolved) cfg.onSolved(cur.st, r.R);
    sfx('win', true); setMsg(null); setFlash((k) => k + 1);
    row(v);
    if (needDrill) setRes(cfg.drill.show0 ? jpRun(cfg.drill, cfg.drill.init().code) : null);
    sayNow(needDrill ? joinL(cfg.C.ok, CP_DRILL.say) : cfg.C.ok, needDrill ? 'smile' : 'cheer');
  };
  return { rec, put, setSt, setDrillSt, check, fail, msg, setMsg, speaker, sayNow, canGo, flash, drilling, mark, res };
}

// ПЕРЕКЛЮЧАТЕЛЬ «Kod / Natija» НА ТЕЛЕФОНЕ (как в практиках HTML и CSS): от 7 строк в редакторе.
const VT_OPTS = [{ v: 'code', label: L3("Kod", 'Код', 'Code') }, { v: 'result', label: L3("Natija", 'Результат', 'Result') }];
function useViewToggle(num, workRef, lineSel, done, drilling, msg, lv) {
  const [many, setMany] = useState(false);
  const [view, setView] = useState(done ? 'result' : 'code');
  useLayoutEffect(() => { const el = workRef.current; if (!many && el && (PR.pages || el.querySelectorAll(lineSel).length >= 7)) setMany(true); });   // страница (темы 23+) — всегда
  const first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } setView(done ? 'result' : 'code'); }, [done, drilling]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (msg || lv > 0) setView('code'); }, [msg, lv]);
  return { many, view, setView };
}
const ViewToggle = ({ vt }) => (vt.many ? <div className="vt-row"><SegToggle value={vt.view} onChange={vt.setView} options={VT_OPTS} /></div> : null);

function CpTaskScreen({ p, cfg }) {
  const pick = usePick();
  const t = useCpTask(cfg);
  const rec = t.rec;
  const inRef = useRef(null);
  const drilling = t.drilling;
  const spec = drilling ? cfg.drill : cfg;
  const st = drilling ? rec.drill.st : rec.st;
  const tabs = useCpTabs(false);
  const lv = rec.solved ? 0 : rec.lv;
  const dlv = drilling ? (rec.drill.lv || 0) : 0;
  const slot = spec.slot;
  const sv = slot ? String(st.v == null ? slot.v0 : st.v) : '';
  const empty = slot ? !sv.trim() : !String(st.code || '').trim();
  const led = useIdleLed(!rec.done, empty ? 0 : 1);
  const ask = rec.done ? cfg.C.ok : drilling ? fillL(L3('{a}: {b}', '{a}: {b}', '{a}: {b}'), { a: UI.drill, b: cfg.C.drill }) : cfg.C.ask;
  const hint = t.msg || (drilling ? cpDrillHint(cfg, dlv) : !rec.solved && lv > 0 ? cfg.C.hints[lv - 1] : null);
  const workRef = useRef(null);
  const vt = useViewToggle(cfg.num, workRef, '.cp-main .cp-ln', rec.done, drilling, t.msg, drilling ? dlv : lv);
  const mode = PR.mode || 'js';
  const file = spec.file || cfg.file || PR.file || 'script.js';
  const html = mode === 'html' ? (spec.pre || []).concat(String(st.code || '').split('\n'), spec.post || []).join('\n') : null;
  // Условия «готово» своей работы — видны сразу и загораются по последнему запуску.
  const marks = spec.list ? spec.list.map((x) => { try { return !!(t.res && x.ok(t.res)); } catch (e) { return false; } }) : [];
  const qa = JSON.stringify({ a: cfg.answer, d: cfg.drill ? cfg.drill.answer : null,
    s: cfg.slot ? cfg.slot.ans : null, ds: cfg.drill && cfg.drill.slot ? cfg.drill.slot.ans : null });
  const setCode = drilling ? t.setDrillSt : t.setSt;
  const JP_ORD = ['(', ')', '"', ';', '{', '}', '=', '+', '-', '*', '/', '>', '<', '!', '.', ',', ':', '<', '/'];
  const ord = (a) => a.slice().sort((x, y) => (JP_ORD.indexOf(x) < 0 ? 99 : JP_ORD.indexOf(x)) - (JP_ORD.indexOf(y) < 0 ? 99 : JP_ORD.indexOf(y)));
  const syms = slot ? ord(Array.from(new Set(slot.ans.replace(/[\w\s']/g, '').split('')))).slice(0, 6)
    : (spec.syms || cfg.syms || ord(Array.from(new Set(CP_SYMS.concat(String(spec.answer || '').replace(/[\w\s'№]/g, '').split(''))))).slice(0, 9));
  const pre = spec.pre || [], post = spec.post || [];
  return (
    <StageB voiceTop eyebrow={cfg.C.eyebrow} screen={p.screen} total={p.total} speaker={t.speaker} done={t.canGo}
      hint={(drilling ? cpDrillHint(cfg, Math.min(3, dlv + 1)) : cfg.C.hints[Math.min(3, lv + 1) - 1]) || cfg.C.ask} nav={navOf(p, t.canGo)}>
      <Sheet cls={'cp-sheet jp-sheet cp-' + cfg.id + (cfg.big ? ' is-big' : '')}>
        <KzAsk text={ask} hint={rec.done ? null : hint} err={!!t.msg} />
        <ViewToggle vt={vt} />
        <div ref={workRef} className={'cp-work jp-work' + (cfg.big ? ' is-big' : '') + (vt.many ? ' has-vt is-v-' + vt.view : '') + (spec.list ? ' has-list' : '') + (spec.show0 ? ' is-show0' : '')} data-qa={qa}>
          <div className="cp-main">
            {PR.pages ? <JpHtmlView spec={spec} /> : null}
            {slot ? (
              <CpSlotEditor key={drilling ? 'd' : 'm'} before={pre} after={post} slot={slot} value={sv} mode={mode} file={file} ph={spec.ph}
                onChange={(v) => setCode({ v, code: slot.pre + v + slot.post })} inputRef={inRef} led={led || lv === 2 || dlv === 2} onEnter={t.check} />
            ) : (
              <CpEditor key={drilling ? 'd' : 'm'} before={pre} after={post} value={st.code} onChange={(code) => setCode({ code })} mode={mode} file={file}
                inputRef={inRef} led={led || lv === 2 || dlv === 2} single={!!spec.single} big={!!cfg.big} onEnter={t.check} mark={t.mark} />
            )}
            {spec.files ? <JpFiles files={spec.files} /> : null}
            {((!rec.solved && lv >= 3) || (drilling && dlv >= 3)) && (drilling ? cfg.drill.sample || cfg.sample : cfg.sample) ? <CpSample lines={drilling ? cfg.drill.sample || cfg.sample : cfg.sample} mode={mode} /> : null}
            {!rec.done ? <CpKeys inputRef={inRef} onCheck={t.check} ready={!empty} syms={syms} /> : null}
          </div>
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={cfg.num - 1} flash={t.flash}>
              <JpResult R={t.res} html={html} spec={spec} />
            </CpBrowser>
            {PR.mem ? <JpMem R={t.res} /> : null}
            {spec.want ? <JpWant want={spec.want} R={t.res} /> : null}
            {spec.wantPage ? <JpWantPage want={spec.wantPage} R={t.res} /> : null}
            {spec.list ? (
              <div className="cp-list">
                {spec.list.map((x, i) => (
                  <span key={i} className={'cp-li' + (marks[i] ? ' is-ok' : '')}><b>{marks[i] ? <Icon name="check" size={12} /> : i + 1}</b><span>{pick(x.t)}</span></span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}
function CpTask({ p, n }) {
  const store = useStore();
  const pick = usePick();
  const cfg = useMemo(() => PR.tasks[n](pick, store), []); // eslint-disable-line react-hooks/exhaustive-deps
  return <CpTaskScreen p={p} cfg={cfg} />;
}
// Задание: id t1…t4 и номер вкладки; init — начальный код; drill — та же форма. C — тексты из C.tN.
function jpTask(n, o) {
  const id = 't' + n;
  const mk = (x) => {
    const slot = n <= 2 && !o.big && x.slot !== false ? jpSlotOf(x.code0, x.answer) : null;
    return Object.assign({ init: () => (slot ? { code: x.code0 || '', v: slot.v0 } : { code: x.code0 || '' }), mode: PR.mode || 'js' }, x, { slot });
  };
  return Object.assign(mk(o), { id, num: n, C: C[id], kind: o.kind || 'write-js', drill: o.drill ? mk(Object.assign({ pre: o.pre, post: o.post, files: o.files, page: o.page, series: o.series }, o.drill)) : null });
}

// ─────────────────────────────────────────────────────────────────────────────
// КРЮЧОК: код Коди и «Ishga tushirish» — консоль показывает беду (красная строка или не то). Одно касание.
// ─────────────────────────────────────────────────────────────────────────────
function S1({ p }) {
  const pick = usePick();
  const c = C.s1;
  const [rec, put] = useRec('s1');
  const broke = !!(rec && rec.done);
  const [boom, setBoom] = useState(false);
  const [speaker, say, spoken, sayNow] = useVoice([{ text: broke ? c.done : c.say, pose: broke ? 'point' : 'wonder' }]);
  const canGo = useAdvanceGate(broke, spoken);
  const led = useIdleLed(!broke, 0);
  const tabs = useCpTabs(false);
  const lines = PR.hook.code(pick);
  const mode = PR.mode || 'js';
  const spec = { pre: [], post: [], mode, page: PR.hook.page, series: PR.hook.series, seed: PR.hook.seed };
  const R = useMemo(() => (broke ? jpRun(spec, lines.join('\n')) : null), [broke]); // eslint-disable-line react-hooks/exhaustive-deps
  const tap = () => {
    if (broke) return;
    sfx('off', true);
    setBoom(true);
    setTimeout(() => setBoom(false), 700);
    put({ done: true });
    sayNow(c.broke, 'think');
    say(c.done, 'point');
  };
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask} nav={navOf(p, canGo)}>
      <Sheet cls="cp-sheet jp-sheet cp-s1">
        <KzAsk text={broke ? c.askDone : c.ask} />
        <div className={'cp-work jp-work' + (broke ? ' is-ran' : '')}>
          <div className="cp-main">
            {PR.pages ? <JpHtmlView spec={spec} /> : null}
            <CpCode lines={lines} cls={boom ? 'cp-glitch' : ''} mode={mode} file={PR.hook.file || PR.file || 'script.js'} mark={R && R.mark != null ? R.mark : null} />
            {!broke ? (
              <div className="kz-row cp-row">
                <button type="button" className="kz-btn is-coral cp-refresh" onClick={tap}>{JP_PLAY}{pick(UI.run)}<Led on={led} /></button>
              </div>
            ) : null}
          </div>
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={0} cls={boom ? 'cp-glitch' : ''}>
              <JpResult R={R} spec={spec} html={mode === 'html' ? (R && R.html != null ? R.html : lines.join('\n')) : null} empty={broke ? c.silent || UI.runFirst : UI.runFirst} />
            </CpBrowser>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ВЫВОД: все вкладки горят, своя открыта; программа ученика и её консоль; что умеет (роли); дальше.
// ─────────────────────────────────────────────────────────────────────────────
function Fin({ p }) {
  const pick = usePick();
  const store = useStore();
  const c = C.fin;
  const [speaker, , spoken] = useVoice(c.say.map((x, i) => ({ text: x.text, pose: i === c.say.length - 1 ? 'celebrate' : i === 0 ? 'wonder' : 'point' })));
  const canGo = useAdvanceGate(true, spoken);
  useEffect(() => { const t = setTimeout(() => celebrate(), 900); return () => clearTimeout(t); }, []);
  const curK = (c.say.find((x) => x.text === speaker.text) || {}).k || null;
  const tabs = useCpTabs(true);
  const own = store.get('myCode') || PR.ownDefault(pick);
  const mode = PR.mode || 'js';
  const ownSpec = { pre: PR.ownPre ? PR.ownPre(pick) : [], post: PR.ownPost ? PR.ownPost(pick) : [], mode, files: PR.ownFiles, page: PR.ownPage, series: PR.ownSeries };
  const R = useMemo(() => jpRun(ownSpec, own), [own]); // eslint-disable-line react-hooks/exhaustive-deps
  const keys = Object.keys(c.roles);
  const COLS = ['#FA4F28', '#7C5CFA', '#0FA38E', '#F59E0B'];
  return (
    <StageB voiceTop eyebrow={c.eyebrow} screen={p.screen} total={p.total} speaker={speaker} done={canGo} hint={c.ask}
      nav={<><BackBtn onPrev={p.prev} /><NextBtn disabled={!canGo} onClick={p.finish} label={UI.finish} /></>}>
      <Sheet cls="cp-sheet jp-sheet cp-fin">
        <KzAsk text={c.ask} />
        <div className="cp-work jp-work">
          <div className="cp-main">
            <CpCode lines={ownSpec.pre.concat(String(own).split('\n'), ownSpec.post)} mode={mode} file={PR.ownFile || PR.file || 'script.js'} />
            <div className="kz-roles cp-roles">
              {keys.map((k, i) => (
                <span key={k} className={'kz-role' + (curK === k ? ' is-on' : '')} style={{ '--c': COLS[i % COLS.length] }}>
                  <i aria-hidden="true" />{pick(c.roles[k])}
                </span>
              ))}
            </div>
            <div className="kz-next"><Icon name="doc" size={18} /><span>{pick(UI.nextLesson)}: <b>{pick(PR.next)}</b></span></div>
          </div>
          <div className="cp-side">
            <CpBrowser tabs={tabs} cur={PR.tabs.length - 1}><JpResult R={R} spec={ownSpec} html={mode === 'html' ? (R.html != null ? R.html : own) : null} /></CpBrowser>
            <div className="cp-ready"><Icon name="check" size={16} />{pick(UI.workReady)}</div>
          </div>
        </div>
      </Sheet>
    </StageB>
  );
}

// =============================================================================
// РЕЕСТР И КОРЕНЬ
// =============================================================================
const T1 = ({ p }) => <CpTask p={p} n={0} />;
const T2 = ({ p }) => <CpTask p={p} n={1} />;
const T3 = ({ p }) => <CpTask p={p} n={2} />;
const T4 = ({ p }) => <CpTask p={p} n={3} />;
const SCREENS = [
  { id: 's1', code: 'HOOK', Comp: S1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 't3', code: 'CHECK-1', Comp: T3 },
  { id: 't4', code: 'LEVEL-4', Comp: T4 },
  { id: 'fin', code: 'ACHIEVEMENT', Comp: Fin }
];
const SCREEN_RESET = { s1: ['s1'], t1: ['t1'], t2: ['t2'], t3: ['t3'], t4: ['t4', 'myCode', 'myName'] };

function practiceArtifact(store) {
  const code = store.get('myCode');
  if (!code) return null;
  return { type: PR.mode === 'html' ? 'html-page' : 'js-program', file: PR.ownFile || PR.file || 'script.js', code };
}

export default function JsPraktika({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
  setLmsVoice(voiceGender);
  JP_LANG = lang && LANGS.indexOf(lang) >= 0 ? lang : 'uz';
  const R = useLessonRoot({
    meta: META, total: SCREENS.length, studentName, lang, ttsApiBase, ttsKey, studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,
    extraPayload: (store) => ({ artifact: practiceArtifact(store) })
  });
  useParallax();
  const cur = SCREENS[R.i];
  const Comp = cur.Comp;
  const nextId = SCREENS[R.i + 1] && SCREENS[R.i + 1].id;
  useEffect(() => {
    if (!R.audio || !R.audio.warm) return undefined;
    const t = setTimeout(() => {
      R.audio.warm(heroLines(C[cur.id], R.lang).concat(heroLines(C[nextId], R.lang)).map((s) => spokenHtml(s, R.lang)));
    }, 700);
    return () => clearTimeout(t);
  }, [cur.id, nextId, R.lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = useKzTransition(cur.id + ':' + R.runN);
  const p = { screen: R.i, total: SCREENS.length, next: go(R.next, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: R.finish, name: R.displayName };
  return (
    <R.Shell css={LESSON_CSS + CANON_UI_CSS}>
      <SpokenTags>
        {!R.done ? <Comp key={cur.id + ':' + R.runN} p={p} /> : null}
      </SpokenTags>
    </R.Shell>
  );
}
