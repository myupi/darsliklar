// ── ТЕСТЫ КУРСА REACT (19.12.2026, заказчик: «давай теперь тесты создадим по реакту») ──
// Подключается после tools/webtest/web-kit.jsx. Картинка вопроса — тот же WqVis, что у тестов JavaScript: окно кода
// (App.jsx с подсветкой JSX, терминал «bash», JSON), страница в окне Chrome и консоль. Страницу, консоль, плашку Vite
// и код на языке теста не рисует сам тест: их снимает движок курса React (tools/rxengine/rx-engine.jsx) при проверке
// node tools/webtest/reactcheck.mjs и кладёт в tools/webtest/react/real.json; сборка вставляет снимок в файл теста (RQ_REAL).

// JSX: JS-части — как wqJsLine; <Tag …> и </Tag> — теги (компонент с большой буквы — бирюзовый, как в VS Code),
// атрибуты — голубые, строки — терракота, { … } в теге и в тексте — снова JS; текст между тегами — светлый.
function wqJsxLine(line, key) {
  const out = []; let n = 0; const L = line.length;
  const push = (c, t) => { if (t) out.push(<span key={key + '-' + n++} className={c}>{t}</span>); };
  const slot = (c, t) => t.split(/(___)/).forEach((p) => (p === '___' ? out.push(<span key={key + '-' + n++} className="wq-slot">?</span>) : push(c, p)));
  // Имя компонента в коде (function App, export default App, import HeroCard) — зелёным, как в уроках (заказчик, 21.12.2026).
  const js = (t) => { if (t) wqJsLine(t, key + '-j' + n++).forEach((x) => out.push(x && x.props && /^wq-(at|fn)$/.test(x.props.className) && /^[A-Z]/.test(String(x.props.children)) ? <span key={x.key} className="wq-cmp">{x.props.children}</span> : x)); };
  // «<» — тег, если перед ним не имя, число, «)» или «]» (a < b — сравнение); после текста и после return — всегда тег.
  const isTag = (j) => line[j] === '<' && /[A-Za-z/>]/.test(line[j + 1] || '') && (inText || line[j + 1] === '/' || /\breturn\s*$/.test(line.slice(0, j)) || !/[\w$)\]]\s*$/.test(line.slice(0, j)));
  const brace = (j) => {   // парная «}» от «{» на месте j (строки внутри пропускаются); нет пары — конец строки
    let d = 0;
    for (let k = j; k < L; k += 1) {
      const c = line[k];
      if (c === '"' || c === "'" || c === '`') { k += 1; while (k < L && line[k] !== c) { if (line[k] === '\\') k += 1; k += 1; } continue; }
      if (c === '{') d += 1;
      else if (c === '}') { d -= 1; if (d === 0) return k; }
    }
    return L;
  };
  // Строка, начатая не с кода, а с текста между тегами (продолжение JSX со строки выше): «  Kodi» внутри <h1> на своей строке.
  // Строка-текст целиком (между тегами на своей строке): «      Sotib olish» — светлым, не как имя компонента.
  if (/^\s{4,}\S/.test(line)) {
    const t = line.trim();
    if (!/[=(){};<>"`[\]]/.test(t) && !/,$/.test(t) && !/^\/\//.test(t) && !/^[\w$]+\s*:/.test(t)
      && !/^(import|export|from|return|const|let|var|function|if|else|for|while|async|await)\b/.test(t)) {
      const lead = /^\s*/.exec(line)[0]; push('wq-tx', lead); slot('wq-tx', line.slice(lead.length)); return out;
    }
  }
  let i = 0; let inText = false; let buf = '';
  const flush = () => { if (!buf) return; if (inText) slot('wq-tx', buf); else js(buf); buf = ''; };
  while (i < L) {
    if (isTag(i)) {
      flush();
      const m = /^<(\/?)([A-Za-z][\w.]*)?/.exec(line.slice(i));
      push('wq-pn', '<' + m[1]);
      if (m[2]) push(/^[A-Z]/.test(m[2]) ? 'wq-cmp' : 'wq-tg', m[2]);
      i += m[0].length;
      let closed = false;
      while (i < L) {
        const c = line[i];
        if (c === '>') { push('wq-pn', '>'); i += 1; inText = true; closed = true; break; }   // после </b> текст продолжается: «</b> yuguradi»
        if (c === '/' && line[i + 1] === '>') { push('wq-pn', '/>'); i += 2; inText = false; closed = true; break; }
        if (c === '"' || c === "'") { let k = i + 1; while (k < L && line[k] !== c) k += 1; slot('wq-str', line.slice(i, k + 1)); i = k + 1; continue; }
        if (c === '{') { const k = brace(i); push('wq-pn', '{'); js(line.slice(i + 1, k)); if (k < L) push('wq-pn', '}'); i = k + 1; continue; }
        if (line.slice(i, i + 3) === '___') { out.push(<span key={key + '-' + n++} className="wq-slot">?</span>); i += 3; continue; }
        const a = /^[A-Za-z_$][\w$:-]*/.exec(line.slice(i));
        if (a) { push('wq-at', a[0]); i += a[0].length; continue; }
        if (line.slice(i, i + 3) === '___') { out.push(<span key={key + '-' + n++} className="wq-slot">?</span>); i += 3; continue; }
        push(c === '=' ? 'wq-pn' : 'wq-tx', c); i += 1;
      }
      if (!closed) inText = false;
      continue;
    }
    const c = line[i];
    if (inText && c === '{') { flush(); const k = brace(i); push('wq-pn', '{'); js(line.slice(i + 1, k)); if (k < L) push('wq-pn', '}'); i = k + 1; continue; }
    if (inText && /[)};]/.test(c) && !buf.trim()) { flush(); inText = false; }
    buf += c; i += 1;
  }
  flush();
  return out;
}
// Терминал VS Code: «~/Desktop/kodi-run $ buyruq» — приглашение зелёное, команда светлая; ответы — серые, ошибки — красные.
function wqTermLine(line, key) {
  const out = []; let n = 0;
  const push = (c, t) => { if (t) out.push(<span key={key + '-' + n++} className={c}>{t}</span>); };
  const slot = (c, t) => t.split(/(___)/).forEach((p) => (p === '___' ? out.push(<span key={key + '-' + n++} className="wq-slot">?</span>) : push(c, p)));
  const m = /^(\S*\s?\$)(\s)(.*)$/.exec(line);
  if (m) { push('wq-tm-pr', m[1]); push('wq-tx', m[2]); slot('wq-tm-cmd', m[3]); return out; }
  if (/^\s*(npm (ERR!|error)|error|Error|fatal|\[ERROR\]|ERR!)/.test(line)) { slot('wq-tm-err', line); return out; }
  if (/^\s*(✓|➜|VITE|added|> )/.test(line)) { slot('wq-tm-ok', line); return out; }
  slot('wq-tm-out', line);
  return out;
}

// Картинка вопроса из снимка движка: q.files (имя → строки или текст), q.show (какие файлы в окне кода; другие файлы —
// строкой-заголовком «// components/HeroCard.jsx»), q.term (терминал), q.json; RQ_REAL[q.id][L] — код, страница, консоль
// на языке теста. q.page: 'real' — страница как есть; 'hide' — «?» до верного ответа, потом настоящая; 'none' — без окна.
// q.con: 'real' / 'hide' / 'none' — так же для консоли (по умолчанию — показать, если в ней что-то есть).
const RQ_HIDE_PAGE = '<div data-rq-hide style="font:700 40px/1 Arial,sans-serif;color:#C9CDD3;text-align:center;padding:10px 0">?</div>';   // data-rq-hide: заглушка — замер не считает её спрятанное окно ошибкой
const RQ_PAGE_CSS = 'body{font:15px/1.35 Arial,sans-serif;margin:10px;color:#111}h1{font-size:24px;margin:0 0 8px}h2{font-size:20px;margin:6px 0}h3{font-size:17px;margin:6px 0}p{margin:6px 0}ul,ol{margin:6px 0;padding-left:22px}button,input,select{font:inherit}button{margin:2px 4px 2px 0}input{padding:2px 4px}img{max-width:100%}a+a{margin-left:12px}';
function rqAutoVis(list) {
  list.forEach((q) => {
    ['uz', 'ru', 'en'].forEach((L) => {
      const R = (q.real && q.real[L]) || {};
      if (q[L] && !q[L].opts && (R.opts || q.opts)) q[L].opts = R.opts || q.opts;
    });
    if (q.vis) return;
    q.vis = (L, T, ok) => {
      const R = (q.real && (q.real[L] || q.real.uz)) || {};
      const code = R.code != null ? R.code : null;
      const pageMode = q.page || (R.html != null ? 'real' : 'none');
      const html = pageMode === 'none' || R.html == null ? null : pageMode === 'hide' && !ok ? RQ_HIDE_PAGE : R.html;
      const conMode = q.con || (R.con && R.con.length ? 'real' : 'none');
      const con = conMode === 'none' || !R.con ? null : conMode === 'hide' && !ok ? ['___'] : R.con;
      return <WqVis file={R.file || 'App.jsx'} code={code} con={con} conFresh={!!(ok && conMode === 'hide')} html={html} css={(R.css || '') ? RQ_PAGE_CSS + R.css : RQ_PAGE_CSS} mark={q.mark || R.mark} title={R.title || 'kodi-run'} url={R.url || 'localhost:5173'} from={R.from} full={R.full} />;
    };
  });
  return list;
}
const RQ_CSS = `
/* окно кода у выделенной строки (cut): шапка «App.jsx» поверх строк, а не под ними */
.wq-ed-tabs { position: relative; z-index: 1; }
/* терминал — без номеров строк, как в настоящем */
.wq-ed.is-term .wq-no { display: none; }
.wq-ed.is-term .wq-code { padding-left: 14px; }
.wq-cmp { color: #4EC9B0; }
.wq-tm-pr { color: #23D18B; } .wq-tm-cmd { color: #F3F3F3; } .wq-tm-out { color: #BDBDBD; } .wq-tm-err { color: #F14C4C; } .wq-tm-ok { color: #8BD18B; }
.wq-ed-tab.is-jsx::before { content: 'JSX'; color: #61DAFB; font: 800 9px/1.2 Inter, sans-serif; }
.wq-ed-tab.is-term::before { content: '>_'; color: #23D18B; font: 800 10px/1 'JetBrains Mono', monospace; }
.wq-con-row.is-warn { background: #FFFBE6; color: #5C3C00; border-color: #FFF0B3; }
.wq-con-row.is-warn i { color: #B48A00; }
.wq-con-n { display: inline-block; min-width: 16px; padding: 0 4px; margin-right: 6px; border-radius: 8px; background: #8E99A6; color: #fff; font: 600 10px/16px Arial, sans-serif; text-align: center; }
`;
