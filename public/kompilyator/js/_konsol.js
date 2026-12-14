// Консоль Chrome внизу страницы-примера задания компилятора JavaScript (14.12.2026).
// Подключает просмотрщик (src/viewer/CompilerPage.jsx) перед кодом ученика: <script>window.__JSK_MODE='slide'</script>
// <script src="/kompilyator/js/_konsol.js"></script>. До уроков DOM результат задания — консоль, поэтому её видно на слайде.
// Режим «slide» (слайд и проверка tools/jskomp/check.mjs): случайность с постоянным зерном, таймеры — по виртуальным часам
// (__flush() прогоняет их по порядку времени), действия-показ __demo(acts): click, type, pick, check, submit.
// Режим «live» (живой пример): настоящие таймеры и случайность, консоль та же.
(function () {
  var MODE = window.__JSK_MODE || 'live';
  var lines = [];
  var box = null;
  window.__jskLines = lines;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function fmt(v, top) {
    if (v === null) return '<b class="k">null</b>';
    if (v === undefined) return '<b class="u">undefined</b>';
    var t = typeof v;
    if (t === 'string') return top ? esc(v) : '<b class="s">\'' + esc(v) + '\'</b>';
    if (t === 'number' || t === 'boolean') return '<b class="k">' + v + '</b>';
    if (t === 'function') return '<i>ƒ ' + esc(v.name || '') + '()</i>';
    if (v && v.nodeType === 1) {
      var tag = v.tagName.toLowerCase();
      return '<b class="e">&lt;' + tag + (v.id ? ' id="' + esc(v.id) + '"' : '') + (v.className ? ' class="' + esc(v.className) + '"' : '') + '&gt;</b>';
    }
    if (v && typeof v.length === 'number' && (Array.isArray(v) || v instanceof NodeList)) {
      var a = Array.prototype.slice.call(v, 0, 8).map(function (x) { return fmt(x, false); });
      return (v instanceof NodeList ? 'NodeList' : '') + '(' + v.length + ') [' + a.join(', ') + (v.length > 8 ? ', …' : '') + ']';
    }
    if (t === 'object') {
      var ks = Object.keys(v).slice(0, 6);
      return '{' + ks.map(function (k) { return esc(k) + ': ' + fmt(v[k], false); }).join(', ') + (Object.keys(v).length > 6 ? ', …' : '') + '}';
    }
    return esc(String(v));
  }
  function plain(v, top) {
    if (v === null || v === undefined) return String(v);
    if (typeof v === 'string') return top ? v : "'" + v + "'";
    if (v && v.nodeType === 1) return '<' + v.tagName.toLowerCase() + (v.id ? '#' + v.id : '') + '>';
    if (Array.isArray(v)) return '[' + v.map(function (x) { return plain(x, false); }).join(', ') + ']';
    if (v instanceof NodeList) return 'NodeList(' + v.length + ')';
    if (typeof v === 'object') return '{' + Object.keys(v).map(function (k) { return k + ': ' + plain(v[k], false); }).join(', ') + '}';
    return String(v);
  }
  function draw() {
    if (!document.body || !lines.length) return;   // консоль появляется с первой строкой: странице без вывода она не нужна
    if (!box) {
      box = document.createElement('div');
      box.id = '__con';
      var st = document.createElement('style');
      st.textContent = '#__con{margin:16px 0 0;border:1px solid #D0D7DE;border-radius:8px;overflow:hidden;font:13px/1.45 Menlo,Consolas,monospace;background:#fff;color:#1F2328;text-align:left}' +
        '#__con .h{padding:5px 10px;background:#F1F3F4;border-bottom:1px solid #D0D7DE;font:600 12px system-ui,sans-serif;color:#5F6368}' +
        '#__con .l{padding:3px 10px;border-bottom:1px solid #EEF0F2;white-space:pre-wrap;word-break:break-word}' +
        '#__con .l.err{background:#FDF2F2;color:#C5221F}#__con .l.err b{color:#C5221F}#__con .s{color:#C41A16;font-weight:400}' +
        '#__con .k{color:#1A1AA6;font-weight:400}#__con .u{color:#80868B;font-weight:400}#__con .e{color:#881280;font-weight:400}#__con .z{color:#9AA0A6}';
      box.appendChild(st);
      var h = document.createElement('div'); h.className = 'h'; h.textContent = 'Console';
      box.appendChild(h);
      document.body.appendChild(box);
    }
    // Задание только с консолью (на странице одни скрипты) — консоль без отступа сверху, она и есть результат.
    var alone = !Array.prototype.some.call(document.body.children, function (e) { return e !== box && e.tagName !== 'SCRIPT' && e.tagName !== 'STYLE'; });
    box.style.cssText = alone ? 'margin:0;border:0;border-radius:0' : '';
    document.body.style.margin = alone ? '0' : '';
    while (box.childNodes.length > 2) box.removeChild(box.lastChild);
    lines.slice(-40).forEach(function (ln) {
      var d = document.createElement('div');
      d.className = 'l' + (ln.err ? ' err' : '');
      d.innerHTML = ln.html;
      box.appendChild(d);
    });
  }
  var real = console.log;
  console.log = function () {
    var args = Array.prototype.slice.call(arguments);
    lines.push({ html: args.map(function (a) { return fmt(a, true); }).join(' '), text: args.map(function (a) { return plain(a, true); }).join(' ') });
    draw();
    try { real.apply(console, args); } catch (e) { /* no-op */ }
  };
  window.addEventListener('error', function (e) {
    var msg = 'Uncaught ' + (e.error && e.error.name ? e.error.name + ': ' + e.error.message : e.message);
    lines.push({ html: esc(msg), text: msg, err: true });
    draw();
  });
  document.addEventListener('DOMContentLoaded', draw);

  if (MODE !== 'slide') return;

  // Случайность с постоянным зерном — слайд одинаковый при каждом открытии.
  var seed = 7;
  Math.random = function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  // Виртуальные часы: таймеры ждут __flush().
  var now = 0, nextId = 1, timers = [];
  function add(fn, ms, rep) {
    var id = nextId++;
    if (typeof fn === 'function') timers.push({ id: id, fn: fn, at: now + Math.max(0, +ms || 0), ms: Math.max(1, +ms || 0), rep: rep, n: 0 });
    return id;
  }
  window.setTimeout = function (fn, ms) { return add(fn, ms, false); };
  window.setInterval = function (fn, ms) { return add(fn, ms, true); };
  window.clearTimeout = window.clearInterval = function (id) { timers = timers.filter(function (t) { return t.id !== id; }); };
  window.__flush = function () {
    for (var guard = 0; guard < 400 && timers.length; guard++) {
      timers.sort(function (a, b) { return a.at - b.at || a.id - b.id; });
      var t = timers[0];
      if (t.at > now + 120000) break;
      now = t.at;
      if (t.rep && t.n < 60) { t.at += t.ms; t.n++; } else timers.shift();
      try { t.fn(); } catch (e) { window.dispatchEvent(new ErrorEvent('error', { error: e, message: e.message })); }
    }
  };
  function fire(el, type) {
    var ev = type === 'submit' ? new Event('submit', { bubbles: true, cancelable: true }) : new Event(type, { bubbles: true });
    el.dispatchEvent(ev);
  }
  window.__demo = function (acts) {
    var waited = false;
    (acts || []).forEach(function (a) {
      var op = a[0];
      if (op === 'flush') { window.__flush(); waited = false; return; }
      if (op === 'wait') { waited = true; var until = now + a[1]; while (timers.length) { timers.sort(function (x, y) { return x.at - y.at; }); if (timers[0].at > until) break; window.__flushOne(); } now = until; return; }
      var el = document.querySelector(a[1]);
      if (!el) { lines.push({ html: esc('[demo] ' + a[1] + ' topilmadi'), text: '[demo] ' + a[1], err: true }); draw(); return; }
      try {
        if (op === 'click') { if (el.type === 'submit' && el.form) fire(el.form, 'submit'); else el.click(); }
        else if (op === 'type') { el.value = a[2]; fire(el, 'input'); }
        else if (op === 'pick') { el.value = a[2]; fire(el, 'input'); fire(el, 'change'); }
        else if (op === 'check') { el.checked = !!a[2]; fire(el, 'input'); fire(el, 'change'); }
        else if (op === 'submit') { fire(el.closest('form') || el, 'submit'); }
        else if (op === 'change') { fire(el, 'change'); }
      } catch (e) { window.dispatchEvent(new ErrorEvent('error', { error: e, message: e.message })); }
    });
    if (!waited) window.__flush();
  };
  window.__flushOne = function () {
    timers.sort(function (a, b) { return a.at - b.at || a.id - b.id; });
    var t = timers[0]; if (!t) return;
    now = t.at;
    if (t.rep && t.n < 60) { t.at += t.ms; t.n++; } else timers.shift();
    try { t.fn(); } catch (e) { window.dispatchEvent(new ErrorEvent('error', { error: e, message: e.message })); }
  };
})();
