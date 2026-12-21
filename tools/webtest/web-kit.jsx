// =============================================================================
// ТЕСТЫ КУРСОВ HTML И CSS — КАРТИНКИ ВОПРОСА (16.11.2026). Поверх набора тестов «ИИ» (tools/aitest/kit.jsx: AqTest,
// AqBrowser, aqFree, useAqFit, AQ_CSS): формат CRM «JSX savol / test», облик Quiz CoddyCamp, экран без прокрутки.
// Картинка вопроса — то, что ученик видел в уроках: код в тёмном редакторе (как VS Code в облике «Редактор») и/или
// окно Chrome с настоящей страницей. Страница — честная: iframe srcdoc без скриптов, HTML и CSS рисует сам браузер
// (в том числе @media — по ширине страницы vw, :hover — нет, анимации идут).
//
//   <WqVis code="…" file="index.html" mark={[3]} />            — только код (строки mark подсвечены, ___ — пустое место «?»)
//   <WqVis html="…" css="…" />                                — только страница (название вкладки — из <title>)
//   <WqVis code="…" html="…" css="…" />                       — код и результат: на ноутбуке рядом, на телефоне друг под другом
//   параметры страницы: vw — ширина страницы в px (по умолчанию 360 на телефоне, 420 рядом с кодом, 560 одна на ноутбуке), focus — селектор,
//   с которого показывать страницу, если целиком она стала бы мельче читаемого; title — своё название вкладки.
//   bs={BS_CSS} — страница с настоящим CSS Bootstrap 6 (тесты модуля Bootstrap, 20.11.2026: строку BS_CSS кладёт сборщик;
//   тема всегда светлая — data-bs-theme="light"; без bs страница голая, как без строки link).
// Картинки и фоны: src="sher.png" / url(fon.png) с именем из WQ_FILES подменяются рисунком; другое имя — сломанная картинка
// (как в браузере: значок и alt).
// =============================================================================

// Рисунки-файлы для src и url(): простые цветные картинки.
// @IKONKALAR-W@ — рисунки картинок страниц вместо эмодзи (01.12.2026); вставляет node tools/ikonkalar/build.mjs.
const WQ_ICONS = {"sher":"<circle cx=\"32\" cy=\"32\" r=\"27\" fill=\"#D97706\"/><circle cx=\"32\" cy=\"34\" r=\"18\" fill=\"#FBBF24\"/><circle cx=\"18\" cy=\"20\" r=\"5\" fill=\"#FBBF24\"/><circle cx=\"46\" cy=\"20\" r=\"5\" fill=\"#FBBF24\"/><circle cx=\"25\" cy=\"31\" r=\"2.5\" fill=\"#3F2A16\"/><circle cx=\"39\" cy=\"31\" r=\"2.5\" fill=\"#3F2A16\"/><path d=\"M29 38h6l-3 3z\" fill=\"#7C2D12\"/><path d=\"M27 43c2 2 8 2 10 0\" stroke=\"#7C2D12\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>","mushuk":"<path d=\"M12 10l12 12h16l12-12v26c0 12-9 20-20 20S12 48 12 36z\" fill=\"#F9A8D4\" stroke=\"#BE185D\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><ellipse cx=\"24\" cy=\"34\" rx=\"3\" ry=\"4\" fill=\"#3F2A16\"/><ellipse cx=\"40\" cy=\"34\" rx=\"3\" ry=\"4\" fill=\"#3F2A16\"/><path d=\"M30 41h4l-2 2z\" fill=\"#BE185D\"/><path d=\"M8 40h12M8 45h12M44 40h12M44 45h12\" stroke=\"#BE185D\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>","it":"<ellipse cx=\"14\" cy=\"28\" rx=\"7\" ry=\"14\" fill=\"#92400E\"/><ellipse cx=\"50\" cy=\"28\" rx=\"7\" ry=\"14\" fill=\"#92400E\"/><circle cx=\"32\" cy=\"32\" r=\"20\" fill=\"#FDE68A\"/><circle cx=\"25\" cy=\"29\" r=\"2.8\" fill=\"#3F2A16\"/><circle cx=\"39\" cy=\"29\" r=\"2.8\" fill=\"#3F2A16\"/><ellipse cx=\"32\" cy=\"38\" rx=\"5\" ry=\"3.5\" fill=\"#3F2A16\"/><path d=\"M32 41v4M28 46c2 2 6 2 8 0\" stroke=\"#3F2A16\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>","pingvin":"<ellipse cx=\"32\" cy=\"36\" rx=\"20\" ry=\"24\" fill=\"#1E293B\"/><ellipse cx=\"32\" cy=\"40\" rx=\"13\" ry=\"18\" fill=\"#F8FAFC\"/><circle cx=\"26\" cy=\"24\" r=\"2.8\" fill=\"#FFF\"/><circle cx=\"38\" cy=\"24\" r=\"2.8\" fill=\"#FFF\"/><circle cx=\"26\" cy=\"24\" r=\"1.4\" fill=\"#1E293B\"/><circle cx=\"38\" cy=\"24\" r=\"1.4\" fill=\"#1E293B\"/><path d=\"M28 30h8l-4 5z\" fill=\"#F59E0B\"/><ellipse cx=\"24\" cy=\"60\" rx=\"6\" ry=\"3\" fill=\"#F59E0B\"/><ellipse cx=\"40\" cy=\"60\" rx=\"6\" ry=\"3\" fill=\"#F59E0B\"/>","robot":"<path d=\"M32 6v8\" stroke=\"#475569\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"6\" r=\"3.5\" fill=\"#FA4F28\"/><rect x=\"12\" y=\"14\" width=\"40\" height=\"30\" rx=\"8\" fill=\"#CBD5E1\" stroke=\"#475569\" stroke-width=\"2.5\"/><circle cx=\"24\" cy=\"28\" r=\"5\" fill=\"#38BDF8\"/><circle cx=\"40\" cy=\"28\" r=\"5\" fill=\"#38BDF8\"/><rect x=\"24\" y=\"36\" width=\"16\" height=\"3\" rx=\"1.5\" fill=\"#475569\"/><rect x=\"18\" y=\"46\" width=\"28\" height=\"14\" rx=\"4\" fill=\"#94A3B8\"/>","pitsa":"<path d=\"M32 58L6 12c16-8 36-8 52 0z\" fill=\"#FBBF24\" stroke=\"#D97706\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M8 14c15-7 33-7 48 0\" stroke=\"#B45309\" stroke-width=\"5\" fill=\"none\"/><circle cx=\"24\" cy=\"24\" r=\"4.5\" fill=\"#DC2626\"/><circle cx=\"38\" cy=\"26\" r=\"4.5\" fill=\"#DC2626\"/><circle cx=\"31\" cy=\"38\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"32\" cy=\"22\" r=\"1.8\" fill=\"#15803D\"/><circle cx=\"27\" cy=\"32\" r=\"1.8\" fill=\"#15803D\"/>","tort":"<rect x=\"10\" y=\"30\" width=\"44\" height=\"24\" rx=\"4\" fill=\"#F9A8D4\" stroke=\"#BE185D\" stroke-width=\"2.5\"/><path d=\"M10 38c6 4 10-4 15 0s10-4 15 0 10-4 14 0\" stroke=\"#FFF\" stroke-width=\"3\" fill=\"none\"/><rect x=\"22\" y=\"18\" width=\"4\" height=\"12\" fill=\"#60A5FA\"/><rect x=\"38\" y=\"18\" width=\"4\" height=\"12\" fill=\"#60A5FA\"/><path d=\"M24 10c2 3 2 5 0 7-2-2-2-4 0-7zM40 10c2 3 2 5 0 7-2-2-2-4 0-7z\" fill=\"#F59E0B\"/><rect x=\"6\" y=\"54\" width=\"52\" height=\"4\" rx=\"2\" fill=\"#CBD5E1\"/>","top":"<circle cx=\"32\" cy=\"32\" r=\"26\" fill=\"#FFF\" stroke=\"#111827\" stroke-width=\"2.5\"/><path d=\"M32 22l9.5 7-3.6 11.2H26.1L22.5 29z\" fill=\"#111827\"/><path d=\"M32 22v-8M41.5 29l7.6-2.5M37.9 40.2l4.7 6.5M26.1 40.2l-4.7 6.5M22.5 29l-7.6-2.5\" stroke=\"#111827\" stroke-width=\"2\"/><path d=\"M26 7.5l6 6.5 6-6.5a26 26 0 0 0-12 0zM49.1 26.5l8.3 3.6a26 26 0 0 0-3.7-11.4zM42.6 46.7l.4 9a26 26 0 0 0 9.7-7.2zM21.4 46.7l-10.1 1.8a26 26 0 0 0 9.7 7.2zM14.9 26.5L10.3 18.7a26 26 0 0 0-3.7 11.4z\" fill=\"#111827\"/>","chodir":"<path d=\"M6 54L32 10l26 44z\" fill=\"#FA4F28\" stroke=\"#9A3412\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M32 10v44M24 54l8-16 8 16z\" fill=\"#7C2D12\"/><path d=\"M2 56h60\" stroke=\"#15803D\" stroke-width=\"4\" stroke-linecap=\"round\"/>","barg":"<path d=\"M10 54C8 30 22 10 54 8c2 30-14 46-40 46z\" fill=\"#22C55E\" stroke=\"#15803D\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M12 52C24 40 34 28 46 16\" stroke=\"#15803D\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/>","yulduz":"<path d=\"M32 4l8 17 18 2-13 13 4 19-17-9-17 9 4-19L6 23l18-2z\" fill=\"#FBBF24\" stroke=\"#F59E0B\" stroke-width=\"2\" stroke-linejoin=\"round\"/>","tog":"<path d=\"M2 54l20-32 10 14 8-10 22 28z\" fill=\"#64748B\"/><path d=\"M22 22l6 9-4-2-4 3-3-3z M40 26l5 7-3-1-3 2-2-2z\" fill=\"#FFF\"/><circle cx=\"50\" cy=\"14\" r=\"6\" fill=\"#FBBF24\"/><path d=\"M2 54h60v6H2z\" fill=\"#22C55E\"/>","qol":"<rect x=\"6\" y=\"44\" width=\"22\" height=\"12\" rx=\"3\" fill=\"#64748B\"/><path d=\"M17 44V30l16-14\" stroke=\"#94A3B8\" stroke-width=\"8\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"17\" cy=\"30\" r=\"5\" fill=\"#475569\"/><circle cx=\"33\" cy=\"16\" r=\"5\" fill=\"#475569\"/><path d=\"M38 12l10-6M38 20l12 2\" stroke=\"#FA4F28\" stroke-width=\"4\" stroke-linecap=\"round\"/>","asbob":"<path d=\"M14 50L38 26\" stroke=\"#64748B\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M36 14a10 10 0 0 0 14 14l-6-6 0-8z\" fill=\"#94A3B8\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M48 50L24 26\" stroke=\"#FA4F28\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M14 14l8 2 4 8-6 2-8-4z\" fill=\"#475569\"/>","kubok":"<path d=\"M20 10h24v14c0 9-5 16-12 16s-12-7-12-16z\" fill=\"#FBBF24\" stroke=\"#B45309\" stroke-width=\"2.5\"/><path d=\"M20 16h-8c0 8 4 12 9 13M44 16h8c0 8-4 12-9 13\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"2.5\"/><rect x=\"28\" y=\"40\" width=\"8\" height=\"8\" fill=\"#D97706\"/><rect x=\"18\" y=\"48\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#92400E\"/><path d=\"M32 16l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z\" fill=\"#FFF\"/>","raketa":"<path d=\"M32 4c9 7 13 17 13 28v14H19V32C19 21 23 11 32 4z\" fill=\"#ECEFF4\"/><path d=\"M32 4c4 3 7 7 9 12H23c2-5 5-9 9-12z\" fill=\"#FA4F28\"/><circle cx=\"32\" cy=\"27\" r=\"6\" fill=\"#38BDF8\" stroke=\"#1E3A5F\" stroke-width=\"2.5\"/><path d=\"M19 34l-8 10v6l8-4zM45 34l8 10v6l-8-4z\" fill=\"#FA4F28\"/><rect x=\"26\" y=\"46\" width=\"12\" height=\"4\" rx=\"1\" fill=\"#94A3B8\"/><path d=\"M27 50h10l-2 8c-1 3-5 3-6 0z\" fill=\"#FBBF24\"/><path d=\"M30 50h4l-1 6c0 1-2 1-2 0z\" fill=\"#FA4F28\"/>","murabbiy":"<rect x=\"34\" y=\"8\" width=\"26\" height=\"18\" rx=\"2\" fill=\"#15803D\" stroke=\"#14532D\" stroke-width=\"2\"/><path d=\"M39 14h12M39 19h8\" stroke=\"#DCFCE7\" stroke-width=\"2\"/><circle cx=\"22\" cy=\"22\" r=\"10\" fill=\"#FDE3C8\"/><path d=\"M12 20c0-7 5-10 10-10s10 3 10 10c-3-3-6-4-10-4s-7 1-10 4z\" fill=\"#3F2A16\"/><path d=\"M6 58c0-12 7-20 16-20s16 8 16 20z\" fill=\"#3B82F6\"/><path d=\"M30 44l10-12\" stroke=\"#FDE3C8\" stroke-width=\"4\" stroke-linecap=\"round\"/>"};
// @/IKONKALAR-W@
// Картинка: цветной фон и рисунки по центру (01.12.2026: эмодзи нет — рисунки из tools/ikonkalar); ks — имя или список имён.
const wqSvg = (bg, ks, w = 160, h = 120) => { const list = [].concat(ks); const z = Math.round(Math.min(h * 0.62, w * 0.8 / list.length));
  const x0 = (w - z * list.length) / 2, y0 = (h - z) / 2;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><rect width="${w}" height="${h}" fill="${bg}"/>`
    + list.map((k, i) => `<svg x="${x0 + i * z}" y="${y0}" width="${z}" height="${z}" viewBox="0 0 64 64">${WQ_ICONS[k] || ''}</svg>`).join('') + '</svg>'); };
const WQ_FILES = {
  'sher.png': wqSvg('#FDE68A', 'sher'), 'mushuk.png': wqSvg('#FBCFE8', 'mushuk'), 'it.png': wqSvg('#BFDBFE', 'it'),
  'pingvin.png': wqSvg('#E0F2FE', 'pingvin'), 'robot.png': wqSvg('#DDD6FE', 'robot'), 'pitsa.png': wqSvg('#FED7AA', 'pitsa'),
  'tort.png': wqSvg('#FCE7F3', 'tort'), 'top.png': wqSvg('#DCFCE7', 'top'), 'logo.png': wqSvg('#FFEDD5', 'chodir', 90, 90),
  'fon.png': wqSvg('#A7F3D0', 'barg', 120, 120), 'yulduz.png': wqSvg('#1E1B4B', 'yulduz', 80, 80), 'tog.png': wqSvg('#BAE6FD', 'tog', 320, 180),
  'robot1.jpg': wqSvg('#BFE3FF', 'robot', 320, 200), 'robot2.jpg': wqSvg('#FDE7DC', 'qol', 320, 200), 'robot3.jpg': wqSvg('#DCFCE7', 'asbob', 320, 200),
  'slayd1.jpg': wqSvg('#FFEDD5', 'kubok', 480, 200), 'slayd2.jpg': wqSvg('#E0E7FF', 'raketa', 480, 200),
  'jamoa.jpg': wqSvg('#FEF3C7', ['robot', 'robot', 'robot'], 800, 300), 'murabbiy.jpg': wqSvg('#FDE7DC', 'murabbiy', 160, 160)
};
const wqFiles = (s) => s
  .replace(/(src\s*=\s*")([^"]+)(")/g, (m, a, n, b) => (WQ_FILES[n] ? a + WQ_FILES[n] + b : m))
  .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (m, q, n) => (WQ_FILES[n] ? 'url("' + WQ_FILES[n] + '")' : m));

// ── РЕДАКТОР: подсветка как в VS Code (тег — синий, атрибут — голубой, значение — терракота; в CSS — селектор жёлтый) ──
function wqHtmlLine(line, key) {
  const out = []; let i = 0; let n = 0;
  const re = /<!--.*?-->|<\/?[a-zA-Z!][\w-]*|\/?>|___/g;
  let m; let inTag = false;
  const text = (t) => {
    if (!t) return;
    if (!inTag) { out.push(<span key={key + '-' + n++} className="wq-tx">{t}</span>); return; }
    t.split(/(\s+|=|"[^"]*"|'[^']*')/).forEach((p) => {
      if (!p) return;
      const c = /^["']/.test(p) ? 'wq-str' : p === '=' ? 'wq-pn' : /^\s+$/.test(p) ? 'wq-tx' : 'wq-at';
      out.push(<span key={key + '-' + n++} className={c}>{p}</span>);
    });
  };
  while ((m = re.exec(line))) {
    text(line.slice(i, m.index));
    const t = m[0];
    if (t === '___') out.push(<span key={key + '-' + n++} className="wq-slot">?</span>);
    else if (t.startsWith('<!--')) out.push(<span key={key + '-' + n++} className="wq-cm">{t}</span>);
    else if (t === '>' || t === '/>') { out.push(<span key={key + '-' + n++} className="wq-pn">{t}</span>); inTag = false; }
    else { const sl = t[1] === '/' ? 2 : 1; out.push(<span key={key + '-' + n++} className="wq-pn">{t.slice(0, sl)}</span>, <span key={key + '-' + n++} className="wq-tg">{t.slice(sl)}</span>); inTag = true; }
    i = m.index + t.length;
  }
  text(line.slice(i));
  return out;
}
function wqCssLine(line, key) {
  const out = []; let n = 0;
  const push = (c, t) => { if (t) out.push(<span key={key + '-' + n++} className={c}>{t}</span>); };
  const slot = (c, t) => t.split(/(___)/).forEach((p) => (p === '___' ? out.push(<span key={key + '-' + n++} className="wq-slot">?</span>) : push(c, p)));
  if (/^\s*\/\*/.test(line)) { const k = line.search(/\S/); push('wq-tx', line.slice(0, k)); push('wq-cm', line.slice(k)); return out; }
  let rest = line;
  const lead = /^\s*/.exec(rest)[0]; push('wq-tx', lead); rest = rest.slice(lead.length);
  if (/^@/.test(rest)) { const a = /^@[\w-]+/.exec(rest)[0]; push('wq-kw', a); rest = rest.slice(a.length); const b = rest.indexOf('{'); slot('wq-str', b >= 0 ? rest.slice(0, b) : rest); if (b >= 0) push('wq-pn', rest.slice(b)); return out; }
  if (rest.includes('{') || (!rest.includes(':') && !rest.includes('}') && rest.trim())) {
    const b = rest.indexOf('{'); slot('wq-sel', b >= 0 ? rest.slice(0, b) : rest);
    if (b >= 0) { push('wq-pn', '{'); rest = rest.slice(b + 1); } else return out;
  }
  // свойства: prop: value;  (могут быть и в той же строке после «{»)
  const re = /([\w-]+|___)(\s*:\s*)([^;}]*)(;?)|(\})|(\s+)|([^\s])/g; let m;
  while ((m = re.exec(rest))) {
    if (m[1] !== undefined && m[2]) { slot('wq-at', m[1]); push('wq-pn', m[2]); slot(/^-?[\d.]/.test(m[3]) ? 'wq-num' : 'wq-str', m[3]); push('wq-pn', m[4]); }
    else if (m[5]) push('wq-pn', '}');
    else if (m[6]) push('wq-tx', m[6]);
    else slot('wq-tx', m[0]);
  }
  return out;
}
// JavaScript (тесты курса JavaScript, 10.12.2026): let/const и true/false — синие, if/for/return — сиреневые, строки — терракота,
// числа — зелёные, вызов — жёлтый, имена — голубые, комментарий — зелёный; ___ — пустое место «?» (и внутри строки).
function wqJsLine(line, key) {
  const out = []; let n = 0;
  const push = (c, t) => { if (t) out.push(<span key={key + '-' + n++} className={c}>{t}</span>); };
  const slot = (c, t) => t.split(/(___)/).forEach((p) => (p === '___' ? out.push(<span key={key + '-' + n++} className="wq-slot">?</span>) : push(c, p)));
  const re = /(\/\/.*$)|(`(?:\\.|[^`\\])*`?|"(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?)|(___)|\b(let|const|var|function|true|false|null|undefined|typeof|new|this)\b|\b(if|else|for|while|of|in|return|break)\b|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)|(\s+)|([\s\S])/g;
  let m;
  while ((m = re.exec(line))) {
    if (m[1]) push('wq-cm', m[1]);
    else if (m[2]) slot('wq-str', m[2]);
    else if (m[3]) out.push(<span key={key + '-' + n++} className="wq-slot">?</span>);
    else if (m[4]) push('wq-tg', m[4]);
    else if (m[5]) push('wq-kw', m[5]);
    else if (m[6]) push('wq-num', m[6]);
    else if (m[7]) push('wq-fn', m[7]);
    else if (m[8]) push('wq-at', m[8]);
    else if (m[9]) push('wq-tx', m[9]);
    else push('wq-pn', m[10]);
  }
  return out;
}
// Консоль Chrome под кодом: строки con — что вывел console.log; «!…» — красная ошибка; «___» — пустое место «?».
function WqCon({ lines, innerRef, fresh }) {
  return (
    <div className={'wq-con' + (fresh ? ' is-fresh' : '')} ref={innerRef} translate="no">
      <div className="wq-con-tabs"><span>Elements</span><b>Console</b></div>
      <div className="wq-con-list">
        {lines.map((t0, i) => {
          const err = /^!/.test(t0); const warn = /^~/.test(t0); const t1 = err || warn ? t0.slice(1) : t0;
          const cnt = /^\[(\d+)\] /.exec(t1); const t = cnt ? t1.slice(cnt[0].length) : t1;   // «~» — предупреждение, «[N] » — повторы (тесты React, 19.12.2026)
          return <div key={i} className={'wq-con-row' + (err ? ' is-err' : warn ? ' is-warn' : '')}>{cnt ? <b className="wq-con-n">{cnt[1]}</b> : err ? <i aria-hidden="true">×</i> : warn ? <i aria-hidden="true">!</i> : null}{t === '___' ? <span className="wq-slot is-light">?</span> : <span>{t.split(/(___)/).map((p, j) => (p === '___' ? <span key={j} className="wq-slot is-light">?</span> : p))}</span>}</div>;
        })}
        {!lines.length ? <div className="wq-con-row is-empty">&nbsp;</div> : null}
      </div>
    </div>
  );
}
// Код на весь экран (заказчик, 11.12.2026: «добавь в тесты тоже кнопку которая открывает код»): значок в шапке редактора;
// нажатие открывает весь код крупно поверх теста (обрезанный код — целиком), закрыть — значок, Esc или щелчок по затемнению.
const WQ_MAXL = { open: { uz: 'Kodni butun ekranda ochish', ru: 'Код на весь экран', en: 'Full-screen code' }, close: { uz: 'Kichraytirish', ru: 'Свернуть', en: 'Exit full screen' } };
const wqLang = () => { const l = typeof window !== 'undefined' && window.__aqLang; return l === 'ru' || l === 'en' ? l : 'uz'; };
const WqMaxIcon = ({ on }) => (
  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d={on ? 'M8 3v5H3M12 3v5h5M8 17v-5H3M12 17v-5h5' : 'M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
function WqCode({ code, file, mark, fs, cut, innerRef, w, wrap, from, full }) {
  // from / full (тесты React, 19.12.2026): в окне — кусок файла с настоящими номерами строк, на весь экран — файл целиком
  const lines = String(code).replace(/^\n+|\s+$/g, '').split('\n');
  const from0 = from || 1;
  const fullLines = full ? String(full).replace(/^\n+|\s+$/g, '').split('\n') : null;
  const css = /\.css$/.test(file || '');
  const isJs = /\.(jsx?|json)$/.test(file || '') || file === 'bash';   // тесты React (19.12.2026): .jsx, .json и терминал — тоже без переносов
  const isJsx = /\.jsx$/.test(file || '');
  const isTerm = file === 'bash';
  const marks = mark || [];
  const [max, setMax] = useState(false);
  const maxRef = useRef(null);
  const body = (style, all) => {
    let inStyle = false;
    const ls = all && fullLines ? fullLines : lines; const st = all && fullLines ? 1 : from0;
    return (
      <div className="wq-ed-body" style={style}>
        {ls.map((ln, i) => {
          let toks;
          if (isTerm && typeof wqTermLine === 'function') toks = wqTermLine(ln, i);
          else if (isJsx && typeof wqJsxLine === 'function') toks = wqJsxLine(ln, i);
          else if (isJs) toks = wqJsLine(ln, i);
          else if (css || inStyle) toks = /<\/style>/.test(ln) ? wqHtmlLine(ln, i) : wqCssLine(ln, i);
          else toks = wqHtmlLine(ln, i);
          if (!css) { if (/<style[\s>]/.test(ln) && !/<\/style>/.test(ln)) inStyle = true; else if (/<\/style>/.test(ln)) inStyle = false; }
          return <div key={i} className={'wq-ln' + (marks.indexOf(i + st) >= 0 ? ' is-mark' : '')}><span className="wq-no">{i + st}</span><span className="wq-code">{toks.length ? toks : ' '}</span></div>;
        })}
      </div>
    );
  };
  useEffect(() => {
    if (!max) return undefined;
    const k = (e) => { if (e.key === 'Escape') setMax(false); };
    document.addEventListener('keydown', k);
    // тест ужат (zoom у карточки) — окно и затемнение возвращаем к настоящему размеру
    const el = maxRef.current;
    if (el) { let z = 1; for (let e = el.parentElement; e; e = e.parentElement) z *= parseFloat(getComputedStyle(e).zoom) || 1; const zz = Math.abs(z - 1) > 0.001 ? String(+(1 / z).toFixed(4)) : ''; el.style.zoom = zz; if (el.previousSibling) el.previousSibling.style.zoom = zz; }
    return () => document.removeEventListener('keydown', k);
  }, [max]);
  const L = wqLang();
  const tab = (on) => (
    <div className="wq-ed-tabs">
      <span className={'wq-ed-tab ' + (css ? 'is-css' : isTerm ? 'is-term' : isJsx ? 'is-jsx' : isJs ? 'is-js' : 'is-html')}>{file || 'index.html'}</span>
      {on || lines.length >= 3 || cut ? <button type="button" className="wq-maxbtn" aria-label={(on ? WQ_MAXL.close : WQ_MAXL.open)[L]} title={(on ? WQ_MAXL.close : WQ_MAXL.open)[L]}
        onClick={(e) => { e.stopPropagation(); setMax(!on); }}><WqMaxIcon on={on} /></button> : null}
    </div>
  );
  return (
    <div className={'wq-ed' + (isJs ? ' is-js' : '') + (isTerm ? ' is-term' : '') + (wrap ? ' is-wrap' : '') + (cut ? ' is-cut' : '')} ref={innerRef} style={Object.assign({}, fs ? { fontSize: fs } : null, cut ? { maxHeight: cut.max } : null, w ? { flex: '0 0 ' + w + 'px' } : null)}>
      {tab(false)}
      {body(cut && cut.off ? { marginTop: -cut.off } : undefined)}
      {max ? <div className="wq-maxbg" onClick={() => setMax(false)} /> : null}
      {max ? <div ref={maxRef} className={'wq-ed wq-ed-max' + (isJs ? ' is-js' : '')} onClick={(e) => e.stopPropagation()}>{tab(true)}{body(undefined, true)}</div> : null}
    </div>
  );
}

// ── СТРАНИЦА: честный браузер ──
function wqDoc(html, css, bs) {
  if (bs) {   // Bootstrap: свой CSS сайта не мешает, отступ страницы — после сброса Bootstrap
    return '<!doctype html><html data-bs-theme="light"><head><meta charset="utf-8"><style>' + bs + '</style><style>body{padding:12px}' + (css ? wqFiles(css) : '') + '</style></head><body>' + wqFiles(html) + '</body></html>';
  }
  const body = /<html[\s>]/i.test(html) ? null : html;
  const base = '<style>html{font-family:Arial,Helvetica,sans-serif;color:#111;background:#fff}body{margin:12px}img{max-width:100%}</style>';
  const own = css ? '<style>' + wqFiles(css) + '</style>' : '';
  if (body === null) {
    const full = wqFiles(html);
    return /<head[\s>]/i.test(full) ? full.replace(/<head([^>]*)>/i, '<head$1>' + base).replace(/<\/head>/i, own + '</head>') : full.replace(/<html([^>]*)>/i, '<html$1>' + base + own);
  }
  return '<!doctype html><html><head><meta charset="utf-8">' + base + own + '</head><body>' + wqFiles(body) + '</body></html>';
}
function WqVis({ code, file, mark, html, css, bs, vw: vwOwn, focus, title, con, conFresh, url, from, full }) {
  const box = useRef(null);
  const edRef = useRef(null);
  const frame = useRef(null);
  const ifr = useRef(null);
  const conRef = useRef(null);
  const hasCon = Array.isArray(con);
  const tick = useAqFit(box, [code, html, css, bs, hasCon ? con.join('\n') : '']);
  const [docH, setDocH] = useState(0);
  const [docTitle, setDocTitle] = useState('');
  const [fit, setFit] = useState(null);
  const hasPage = html != null;
  const hasCode = code != null;
  const js = /\.(jsx?|json)$/.test(file || '') || file === 'bash';   // тесты React (19.12.2026)
  const rx = /\.jsx$/.test(file || '');   // тесты React: страница рядом с кодом чаще (строки JSX длинные), см. ниже
  const srcDoc = hasPage ? wqDoc(html, css, bs) : null;
  const tabTitle = title || docTitle || 'index.html';   // название вкладки — то, что прочитал сам браузер (document.title)
  const measure = () => {
    const f = ifr.current; const d = f && f.contentDocument;
    if (!d || !d.documentElement) return;
    const old = f.style.height; f.style.height = '10px';   // иначе высота документа не меньше высоты окна
    const h = Math.max(rx ? 64 : 120, d.documentElement.scrollHeight, d.body ? d.body.scrollHeight : 0);   // пустая страница — белое окно, а не полоска (React: страницы короткие — окно ниже, на 360×640 оно не прячется)
    f.style.height = old;
    if (d.title !== docTitle) setDocTitle(d.title);
    setDocH((p) => (Math.abs(p - h) > 1 ? h : p));
  };
  useEffect(() => { if (!hasPage) return undefined; const t = [setTimeout(measure, 60), setTimeout(measure, 400)]; return () => t.forEach(clearTimeout); }, [srcDoc]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const f = aqFree(box.current);
    if (!f) return;
    const wide = f.width >= 600;
    const both = hasCode && hasPage;
    let row = both && wide;
    const wideDoc = vwOwn > 520;   // широкая страница (vw 800 — «компьютер» в @media): рядом с кодом ей — 60% ширины
    const gap = 12;
    // Тесты JavaScript (заказчик, 11.12.2026: «код странно переносится»): строки кода не переносятся. Окно кода берёт ширину
    // своей самой длинной строки (не меньше половины), странице — остаток, но не меньше 36%; не влезает рядом
    // и при 11.5 px — код во всю ширину над страницей; не влезает и так (телефон, длинная строка) — перенос только по пробелам.
    let codeW = null; let wrap = false; let fsW = null; let side = false;
    if (js && hasCode && edRef.current) {
      const ed = edRef.current; const b0 = wide ? 15 : 13;
      ed.style.fontSize = b0 + 'px'; ed.style.width = 'max-content'; ed.style.maxWidth = 'none'; ed.style.flex = 'none';
      const r = (ed.offsetWidth + 2) / b0;   // ширина окна кода на 1 px шрифта
      const h0b = ed.offsetHeight;   // высота кода без переносов при b0
      ed.style.width = ''; ed.style.maxWidth = ''; ed.style.flex = '';
      if (row) {
        const half = Math.floor((f.width - gap) / 2);
        const pageMinW = Math.max(rx ? 200 : 220, Math.round((f.width - gap) * (rx ? 0.3 : 0.36)));
        const fsRow = Math.min(b0, Math.floor((f.width - gap - pageMinW) / r * 10) / 10);
        if (fsRow >= (rx ? 10 : 11.5)) { fsW = fsRow; codeW = Math.max(half, Math.ceil(r * fsRow)); } else row = false;
      }
      // Код и консоль без страницы (11.12.2026: после ответа «Maslahat» съедал место — код сжимался до шапки): если под кодом
      // консоли тесно (код мельче 11.5 px не влез бы), на ноутбуке консоль встаёт справа от кода, как в уроках.
      if (!row && hasCon && !hasPage && wide && conRef.current) {
        conRef.current.style.maxHeight = '';
        const cH = conRef.current.offsetHeight + gap + 4;
        if (34 + (h0b - 34) * 11.5 / b0 + cH > f.free) side = true;
      }
      if (!row) { const fsCol = Math.floor((side ? (f.width - gap) * 0.62 : f.width) / r * 10) / 10; if (fsCol >= 11) fsW = Math.min(b0, fsCol); else { wrap = true; fsW = b0; } }   // телефон: мельче 11 px не ужимаем — лучше перенос по пробелам с отступом
    }
    // Код: шрифт уменьшается (не мельче 10 px), пока редактор не влезет в свою долю высоты; не влез и так — редактор
    // показывает часть кода от первой выделенной строки (как окно сайта в тестах «ИИ» — часть от focus).
    // Телефон, код и страница друг под другом: до ответа странице остаётся 90–170 px; после ответа, если обоим тесно,
    // окно страницы прячется, а код берёт всё место.
    const answered = !!(box.current && box.current.closest('.aq-main') && box.current.closest('.aq-main').querySelector('.aq-fb'));
    let fs = null; let codeH = 0; let cut = null; let dropPage = false; let conH = 0;
    if (hasCode && edRef.current) {
      const pageMin = Math.max(90, Math.min(170, Math.round(f.free * 0.42)));
      if (hasCon && conRef.current) conRef.current.style.maxHeight = '';   // мерить консоль без прошлого ужатия
      conH = hasCon && conRef.current && !side ? conRef.current.offsetHeight + gap + 4 : 0;   // +4 — рамка консоли (после ответа на 360×640 вылезала на 3 px)   // консоль под кодом (тесты JavaScript)
      // React (19.12.2026): код над страницей, а странице под полосами Chrome (~64 px) не осталось бы и 70 px — окно страницы
      // прячется сразу, код берёт всё место (раньше место под окно оставалось пустым, а код показывал 5–6 строк)
      if (rx && wide && both && !row && pageMin - 64 < 70) dropPage = true;   // только ноутбук: на телефоне окно страницы до ответа нужно
      let limit = (both && !row && !dropPage ? f.free - pageMin - gap : f.free) - conH;
      edRef.current.style.maxHeight = 'none'; const body0 = edRef.current.querySelector('.wq-ed-body'); if (body0) body0.style.marginTop = '0px';
      const base = fsW || (wide ? 15 : 13);
      edRef.current.style.fontSize = base + 'px';
      const h0 = edRef.current.offsetHeight;
      // код важнее консоли (11.12.2026: после «Maslahat» код сжимался до шапки): не влезает код хотя бы в 11 px — консоль под кодом
      // получает не больше трети места (не меньше 60 px), лишние её строки уходят под край
      const conCap = (n) => Math.min(n, Math.max(60, Math.round(f.free * 0.3)));
      if (js && conH && 34 + (h0 - 34) * 11 / base > limit) limit += conH - conCap(conH);
      fs = base;
      if (h0 > limit) fs = Math.max(10, Math.floor(base * (limit - 34) / Math.max(1, h0 - 34) * 10) / 10);
      edRef.current.style.fontSize = fs + 'px';
      while (fs > 10 && edRef.current.offsetHeight > limit - 2) { fs = Math.max(10, Math.round((fs - 0.3) * 10) / 10); edRef.current.style.fontSize = fs + 'px'; }   // точная подгонка
      // Тесты JavaScript (10.12.2026): на телефоне код + консоль + страница — если коду тесно (не влез или мельче 11.5 px),
      // окно страницы прячется сразу: вопрос о консоли, а код — главное (иначе видны две строки кода).
      if (both && !row && (answered || hasCon) && (edRef.current.offsetHeight > limit || (hasCon && fs < 11.5))) {   // после ответа — код важнее окна
        dropPage = true; limit = f.free - conH;
        if (js && conH && 34 + (h0 - 34) * 11 / base > limit) limit += conH - conCap(conH);
        fs = base; edRef.current.style.fontSize = fs + 'px';
        while (fs > 10 && edRef.current.offsetHeight > limit - 2) { fs = Math.max(10, Math.round((fs - 0.3) * 10) / 10); edRef.current.style.fontSize = fs + 'px'; }
      }
      codeH = edRef.current.offsetHeight;
      if (codeH > limit) {
        const max = Math.max(hasCon ? 30 : 60, limit - 2);   // с консолью редактор может стать ниже 60 px — консоль важнее (360×640 после ответа)
        const ln = edRef.current.querySelector('.wq-ln.is-mark') || null;
        const body = edRef.current.querySelector('.wq-ed-body');
        const head = body ? body.offsetTop : 0;
        const lineH = ln ? ln.offsetHeight : 16;
        let off = 0;
        if (ln && body) off = Math.max(0, Math.min(body.offsetHeight - (max - head), ln.offsetTop - body.offsetTop - lineH));
        cut = { max, off: Math.round(off) };
        codeH = max;
      }
      // Консоль не влезает даже при самом низком редакторе (после ответа, длинный вывод) — консоль ужимается, лишние строки уходят под край.
      if (hasCon && conRef.current && side) conRef.current.style.maxHeight = f.free + 'px';
      else if (hasCon && conRef.current) {
        const room = f.free - codeH - gap - 2;
        conRef.current.style.maxHeight = conH - gap - 4 > room ? Math.max(40, room) + 'px' : '';
      }
      // те же стили — сразу в DOM: если расчёт не изменился, React не перерисует, а сброс выше уже стёр их
      edRef.current.style.maxHeight = cut ? cut.max + 'px' : '';
      if (body0) body0.style.marginTop = cut && cut.off ? -cut.off + 'px' : '';
    }
    let pg = null;
    if (hasPage && frame.current && docH) {
      const big = bs && f.width >= 900;   // Bootstrap на широком ноутбуке: страница шире (блок теста там шире — CSS .is-bs)
      const maxW = row ? (codeW ? f.width - gap - codeW : Math.floor((f.width - gap) * (wideDoc ? 0.6 : 0.5))) : Math.min(f.width, wide ? (big ? 820 : 640) : 480);
      // JS рядом с широким кодом: страница уже (не меньше 280 px), чтобы её текст не мельчал (11.12.2026)
      const vw = vwOwn || (row && codeW ? Math.max(280, Math.min(420, Math.round(maxW / 0.72))) : row ? (big ? 480 : 420) : wide ? (big ? 720 : 560) : 360);   // текст страницы — почти в натуральную величину
      // высота полос Chrome — по самим полосам: у спрятанного окна высота 0, и разность ушла бы в минус (окно мигало бы)
      const chrome = Array.prototype.reduce.call(frame.current.querySelectorAll('.aq-br-bar, .aq-br-tool'), (n, el) => n + el.offsetHeight, 0);
      const freeH = (both && !row ? f.free - codeH - gap - conH : f.free) - chrome;   // на телефоне консоль тоже над окном страницы (тесты JS, 10.12.2026)
      const kW = maxW / vw; const kH = freeH / docH;
      const kMin = Math.min(kW, wide ? 0.5 : 0.55);
      const k = Math.max(Math.min(kW, kH), kMin);
      const fullH = Math.round(docH * k);
      const viewH = Math.max(0, Math.min(fullH, freeH));
      let off = 0;
      if (viewH < fullH && focus && ifr.current && ifr.current.contentDocument) {
        const el = ifr.current.contentDocument.querySelector(focus);
        if (el) off = Math.min(fullH - viewH, Math.max(0, Math.round((el.getBoundingClientRect().top - 8) * k)));
      }
      // Bootstrap (заказчик, 21.11.2026: «окна не вровень»): рядом с кодом окно страницы не ниже редактора — страница
      // белая до низа, как в настоящем браузере; редактор, если он ниже, тянется до низа окна (CSS .is-bs).
      const viewH2 = bs && row && codeH ? Math.max(viewH, Math.min(freeH, codeH - chrome)) : js && row && codeH ? Math.max(viewH, Math.min(freeH, codeH + (conH ? conH - 4 : 0) - chrome)) : viewH;   // JS: окно страницы вровень с колонкой «код + консоль» (11.12.2026)
      pg = { vw, k, viewH: viewH2, off, hide: dropPage || viewH < Math.min(70, fullH - 1) };   // короткая страница видна целиком — не прячем (тесты Bootstrap, 20.11.2026)   // места на окно нет (телефон после ответа) — окно прячется, как в тестах «ИИ»
    }
    const next = { row, wideDoc: row && wideDoc, fs, cut, pg, codeW: row ? codeW : null, wrap, side };
    setFit((p) => (JSON.stringify(p) === JSON.stringify(next) ? p : next));
  }, [tick, docH, code, html, css]); // eslint-disable-line react-hooks/exhaustive-deps
  const pg = fit && fit.pg;
  const vw = pg ? pg.vw : (vwOwn || 360);
  useEffect(() => { if (hasPage) measure(); }, [vw]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={box} className={'wq-vis' + (bs ? ' is-bs' : '') + (js ? ' is-js' : '') + (fit && fit.row ? ' is-row' : '') + (fit && fit.wideDoc ? ' is-wide-doc' : '') + (hasCode && hasPage ? ' is-both' : '')}>
      {hasCode && hasCon ? (
        <div className={'wq-stack' + (fit && fit.side ? ' is-side' : '')} style={fit && fit.codeW ? { flex: '0 0 ' + fit.codeW + 'px' } : undefined}><WqCode code={code} file={file} mark={mark} fs={fit && fit.fs} cut={fit && fit.cut} innerRef={edRef} wrap={fit && fit.wrap} from={from} full={full} /><WqCon lines={con} innerRef={conRef} fresh={conFresh} /></div>
      ) : hasCode ? <WqCode code={code} file={file} mark={mark} fs={fit && fit.fs} cut={fit && fit.cut} innerRef={edRef} w={fit && fit.codeW} wrap={fit && fit.wrap} from={from} full={full} /> : null}
      {hasPage ? (
        <AqBrowser title={tabTitle} url={url} innerRef={frame} style={pg ? (pg.hide ? { width: Math.round(vw * pg.k), visibility: 'hidden', height: 0, position: 'absolute' } : { width: Math.round(vw * pg.k) }) : { visibility: 'hidden', width: 240 }}>
          <div className="wq-page" style={{ height: pg ? pg.viewH : 1 }}>
            <iframe ref={ifr} title={tabTitle} srcDoc={srcDoc} sandbox="allow-same-origin" scrolling="no" tabIndex={-1} onLoad={measure}
              style={{ width: vw, height: docH || 10, transform: 'translateY(' + -(pg ? pg.off : 0) + 'px) scale(' + (pg ? pg.k : 1) + ')' }} />
          </div>
        </AqBrowser>
      ) : null}
    </div>
  );
}

const WQ_CSS = `
.wq-vis { display: flex; flex-direction: column; align-items: center; gap: 12px; width: 100%; min-height: 0; }
.wq-vis.is-row { flex-direction: row; align-items: flex-start; justify-content: center; }
.wq-vis.is-row > .wq-ed { flex: 1 1 50%; min-width: 0; }
.wq-vis.is-row.is-wide-doc > .wq-ed { flex-basis: 38%; }
.wq-ed { flex: none; align-self: stretch; overflow: hidden; border-radius: 12px; background: #1E1E1E; box-shadow: 0 10px 26px rgba(15, 23, 42, .14); font: 600 13px/1.45 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #D4D4D4; text-align: left; }
.wq-vis.is-row > .wq-ed { align-self: flex-start; }
.wq-ed-tabs { display: flex; background: #252526; }
.wq-ed-tab { display: flex; align-items: center; gap: 7px; padding: 6px 14px; background: #1E1E1E; border-top: 2px solid #FA4F28; color: #fff; font-family: Inter, system-ui, sans-serif; font-size: 12px; font-weight: 500; }
.wq-ed-tab::before { content: '<>'; color: #E44D26; font: 700 11px/1 'JetBrains Mono', monospace; }
.wq-ed-tab.is-css::before { content: '#'; color: #42A5F5; }
.wq-ed-body { padding: 8px 0 10px; }
.wq-ed.is-cut { position: relative; }
.wq-ed.is-cut::after { content: ''; pointer-events: none; position: absolute; left: 0; right: 0; bottom: 0; height: 18px; background: linear-gradient(rgba(30, 30, 30, 0), #1E1E1E); }
@media (max-width: 719px) { .wq-ed { line-height: 1.36; } .wq-ed-tab { padding: 4px 12px; font-size: 11.5px; } .wq-ed-body { padding: 5px 0 7px; } }
.wq-ln { display: flex; padding: 0 12px 0 0; white-space: pre; }
.wq-ln.is-mark { background: rgba(250, 79, 40, .16); box-shadow: inset 3px 0 0 #FA4F28; }
.wq-no { flex: 0 0 2.6em; padding-right: 1em; text-align: right; color: #6E7681; user-select: none; }
.wq-code { min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.wq-fn { color: #DCDCAA; }
.wq-ed-tab.is-js::before { content: 'JS'; color: #1E1E1E; background: #F7DF1E; padding: 1px 3px; border-radius: 2px; font: 800 9px/1.2 Inter, sans-serif; }
.wq-ed.is-js .wq-code { white-space: pre; overflow-wrap: normal; }
.wq-ed.is-js.is-wrap .wq-code, .wq-ed.wq-ed-max.is-js .wq-code { white-space: pre-wrap; overflow-wrap: break-word; padding-left: 2ch; text-indent: -2ch; }
.wq-vis.is-row.is-js { align-items: stretch; }
.wq-stack.is-side { flex-direction: row; align-items: stretch; width: 100%; }
.wq-stack.is-side > .wq-ed { flex: 1 1 auto; min-width: 0; align-self: stretch; }
.wq-stack.is-side > .wq-con { flex: 0 0 calc(38% - 12px); min-width: 0; }
.wq-vis.is-row.is-js > .wq-stack > .wq-ed { flex-grow: 1; }
.wq-vis.is-row.is-js > .wq-ed { align-self: stretch; }
.wq-con.is-fresh .wq-con-row { animation: wqConIn .6s ease-out; }
@keyframes wqConIn { from { opacity: 0; background: rgba(34, 197, 94, .25); } 40% { opacity: 1; background: rgba(34, 197, 94, .25); } }
@media (prefers-reduced-motion: reduce) { .wq-con.is-fresh .wq-con-row { animation: none; } }
.wq-ed-tabs { align-items: center; }
.wq-maxbtn { all: unset; box-sizing: border-box; margin: 0 6px 0 auto; width: 26px; height: 22px; display: inline-flex; align-items: center; justify-content: center; position: relative;
  border-radius: 6px; color: #9CA3AF; cursor: pointer; transition: color .15s, background .15s; touch-action: manipulation; }
.wq-maxbtn::before { content: ''; position: absolute; inset: -10px -8px; }
.wq-maxbtn:hover, .wq-maxbtn:focus-visible { color: #fff; background: rgba(255, 255, 255, .1); }
.wq-maxbtn svg { display: block; pointer-events: none; }
.wq-maxbg { position: fixed; inset: 0; z-index: 2147483000; background: rgba(15, 23, 42, .55); animation: wqMaxIn .18s ease-out; }
.wq-ed.wq-ed-max { position: fixed; z-index: 2147483001; top: 16px; left: 0; right: 0; margin: 0 auto; width: min(1100px, calc(100vw - 32px)); max-height: calc(100dvh - 32px); overflow: hidden auto;
  font-size: 18px; line-height: 1.45; box-shadow: 0 24px 64px rgba(15, 23, 42, .45); animation: wqMaxIn .18s ease-out; }
.wq-ed.wq-ed-max .wq-ed-tabs { position: sticky; top: 0; z-index: 1; }
.wq-ed.wq-ed-max .wq-maxbtn { width: 32px; height: 28px; color: #E5E7EB; background: rgba(255, 255, 255, .12); }
@keyframes wqMaxIn { from { opacity: 0; } }
@media (max-width: 719px) { .wq-ed.wq-ed-max { top: 8px; width: calc(100vw - 16px); max-height: calc(100dvh - 16px); font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .wq-maxbg, .wq-ed.wq-ed-max { animation: none; } }
.wq-stack { display: flex; flex-direction: column; gap: 12px; align-self: stretch; min-width: 0; }
.wq-vis.is-row > .wq-stack { flex: 1 1 50%; }
.wq-con { flex: none; overflow: hidden; border-radius: 12px; background: #fff; border: 1px solid #D9DEE7; box-shadow: 0 10px 26px rgba(15, 23, 42, .10); text-align: left; }
.wq-con-tabs { display: flex; gap: 14px; padding: 5px 12px; background: #F1F3F4; border-bottom: 1px solid #DADCE0; font: 500 11.5px/1.3 Inter, system-ui, sans-serif; color: #5F6368; }
.wq-con-tabs b { color: #1A73E8; font-weight: 600; box-shadow: inset 0 -2px 0 #1A73E8; padding-bottom: 2px; }
.wq-con-list { padding: 2px 0; font: 500 13px/1.45 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #202124; }
.wq-con-row { display: flex; align-items: baseline; gap: 6px; padding: 3px 12px; border-bottom: 1px solid #F1F3F4; white-space: pre-wrap; overflow-wrap: anywhere; }
.wq-con-row.is-err { background: #FCEBEB; color: #C5221F; border-bottom-color: #F8D3D1; }
.wq-con-row.is-err i { font-style: normal; font-weight: 800; }
.wq-con-row.is-empty { color: #9AA0A6; }
.wq-slot.is-light { color: #C2410C; background: #FFF4EE; }
@media (max-width: 719px) { .wq-con-list { font-size: 12px; } .wq-con-row { padding: 2px 10px; } }
.wq-tg { color: #569CD6; } .wq-at { color: #9CDCFE; } .wq-str { color: #CE9178; } .wq-num { color: #B5CEA8; }
.wq-pn { color: #808080; } .wq-tx { color: #D4D4D4; } .wq-cm { color: #6A9955; } .wq-sel { color: #D7BA7D; } .wq-kw { color: #C586C0; }
.wq-slot { display: inline-block; min-width: 2.2em; margin: 0 2px; padding: 0 6px; border: 1.5px dashed #FA4F28; border-radius: 5px; color: #FDBA74; text-align: center; line-height: 1.25; }
.wq-page { overflow: hidden; background: #fff; }
.wq-page iframe { display: block; border: 0; transform-origin: 0 0; background: #fff; pointer-events: none; }
.wq-vis .aq-br { flex: none; }
/* Тесты Bootstrap (заказчик, 21.11.2026: «узко, окна не вровень»): на широком ноутбуке блок теста шире; код и окно страницы
   рядом — одной высоты. */
.wq-vis.is-row.is-bs { align-items: stretch; }
.wq-vis.is-row.is-bs > .wq-ed { align-self: stretch; }
@media (min-width: 1100px) {
  .aq-main:has(.wq-vis.is-bs) { max-width: 1040px; }
  .aq:has(.wq-vis.is-bs) .aq-fb-in { max-width: 1040px; }
}
`;

// Тесты JavaScript (10.12.2026): вопрос задаёт картинку полями, без JSX (файл вопросов читает и проверка запуском — jscheck.mjs):
// code — script.js, con — консоль, html/css — страница, mark — выделенные строки; opts — общие варианты на всех языках.
// Страница вопросов JS — плотнее обычной: заголовок не больше 22 px, поля и кнопки крупнее для глаза.
const WQ_JS_PAGE = 'body{font:15px/1.35 Arial,sans-serif;margin:10px}h1{font-size:22px;margin:0 0 8px}h2{font-size:18px;margin:0 0 6px}p{margin:6px 0}ul,ol{margin:6px 0;padding-left:22px}button,input,select{font:inherit}';
function wqAutoVis(list) {
  list.forEach((q) => {
    ['uz', 'ru', 'en'].forEach((L) => { if (q[L] && !q[L].opts && q.opts) q[L].opts = q.opts; });
    if (!q.vis && (q.code != null || q.html != null)) {
      // после верного ответа консоль показывает настоящий вывод кода (conReal — снят запуском в Chrome, tools/webtest/jscheck.mjs; 11.12.2026)
    q.vis = (L, T, ok) => <WqVis file={q.file || 'script.js'} code={q.code} con={ok && q.conReal ? q.conReal : q.con} conFresh={!!(ok && q.conReal)} html={q.html} css={q.css != null ? q.css : WQ_JS_PAGE} mark={q.mark} vw={q.vw} title={q.title} />;
    }
  });
  return list;
}
