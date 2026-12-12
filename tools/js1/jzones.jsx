// =============================================================================
// ТРИ ЗОНЫ И ДВА ШАГА — общий слой всех уроков JavaScript (заказчик, 11.12.2026: «мне этот больше понравилось, давай делаем во всех
// уроках»). Экран урока JS — сцена из двух колонок: слева задание и код, справа окна результата (консоль, «Xotira», страница), а по ходу
// запуска добавляются «Hisob», таблицы, исходник index.html, чек-лист. Всё сразу — перегруз. Слой раскладывает уже готовые окна:
//   • крупно — одно-два главных окна: то, о чём говорят задание и панель («Jadval va Xotiraga qarang»), иначе страница (уроки DOM),
//     иначе консоль и «Xotira»; свежая таблица после запуска — тоже главная;
//   • остальное — полоской кнопок под ними («Konsol · Xotira · Hisob · Jadval…»); нажатие показывает окно на том же месте,
//     точка на кнопке — «тут что-то изменилось»;
//   • окна из левой колонки (Hisob, таблицы, index.html, чек-лист) показываются справа копией, оригинал слева спрятан;
//   • телефон (уже 760 px), после запуска: код свёрнут до текущей строки, рядом «Butun kod ▾» — весь код по нажатию.
// Слой ничего не переставляет в дереве React: только метки data-jz-* на элементах и свои узлы (полоска, копии, кнопка кода).
// Строки, где ученик пишет или нажимает (поле, строка-кнопка), не сворачиваются никогда.
(function jsZones() {
  if (typeof window === 'undefined' || typeof document === 'undefined' || window.__jsZones) return;
  window.__jsZones = true;
  const KINDS = [
    ['page', '.kz-br'],
    ['time', '.j42-vt'],
    ['con', '.j1-concard'],
    ['mem', '.j2-mem, .je6-vl, .je5-ls'],
    ['calc', '.j4-calc'],
    ['tbl', '.j6-tbl, .j29-tbl, .j6b-tbl'],
    ['src', '.j29-src, .kz-code.je-html, .je-fold, .j14b-files'],
    ['cond', '.j6b-check']
  ];
  const LBL = {
    page: { uz: 'Sahifa', ru: 'Страница', en: 'Page' },
    time: { uz: 'Vaqt', ru: 'Время', en: 'Time' },
    con: { uz: 'Konsol', ru: 'Консоль', en: 'Console' },
    mem: { uz: 'Xotira', ru: 'Память', en: 'Memory' },
    calc: { uz: 'Hisob', ru: 'Расчёт', en: 'Calculation' },
    tbl: { uz: 'Jadval', ru: 'Таблица', en: 'Table' },
    src: { uz: 'index.html', ru: 'index.html', en: 'index.html' },
    cond: { uz: 'Shartlar', ru: 'Условия', en: 'Checklist' },
    all: { uz: 'Butun kod', ru: 'Весь код', en: 'Whole code' },
    less: { uz: "Yig'ish", ru: 'Свернуть', en: 'Collapse' }
  };
  // Слова в задании и панели, по которым окно становится главным.
  const REFS = {
    page: /sahifa|страниц|\bpage\b/i,
    con: /konsol|консол|console/i,
    mem: /xotira|памят|memory/i,
    calc: /hisob|расч[её]т|calculation/i,
    tbl: /jadval|таблиц|\btable\b/i,
    time: /vaqt chizig|полос[аеу] времени|timeline/i
  };
  const SKIP = '.j1-opts, .j7-cards, .j6-fixes, .j7-evs, button, .jz-clone, .kz-roles, .j1-endpair';
  let lang = 'uz';
  const langOf = () => {
    for (const b of document.querySelectorAll('button')) {
      const t = (b.textContent || '').trim();
      if (/^(Orqaga|Davom etish|Ishga tushirish)/.test(t)) return 'uz';
      if (/^(Назад|Дальше|Запустить)/.test(t)) return 'ru';
      if (/^(Back|Next|Run)$/.test(t)) return 'en';
    }
    return lang;
  };
  const sig = (e) => { const t = e.textContent || ''; return t.length + ':' + t.slice(-80); };
  let busy = false;
  const ask = () => { if (!busy) { busy = true; requestAnimationFrame(() => setTimeout(tick, 30)); } };

  function blocksOf(sc) {
    const out = [];
    const seen = new Set();
    for (const [k, sel] of KINDS) {
      for (const e of sc.querySelectorAll(sel)) {
        if (seen.has(e) || e.closest(SKIP)) continue;
        let nested = false;
        for (const o of out) if (o.e.contains(e) || e.contains(o.e)) { nested = true; break; }
        if (nested) continue;
        seen.add(e);
        out.push({ k, e });
      }
    }
    return out;
  }

  // Телефон, итоговый экран: не помещается — прячем окно страницы (ученик видел её на прошлом экране), код и «что запомнить» важнее.
  function fitEnd() {
    const st = document.querySelector('.stage-content');
    const br = document.querySelector('.r28 .j1-sheet:has(.j1-endroles) .kz-scene .kz-br');
    for (const e of document.querySelectorAll('[data-jz-fit]')) if (e !== br) e.removeAttribute('data-jz-fit');
    if (!st || !br) return;
    if (window.innerWidth >= 760) { br.removeAttribute('data-jz-fit'); return; }
    if (br.hasAttribute('data-jz-fit')) return;
    if (st.scrollHeight - st.clientHeight > 8) br.setAttribute('data-jz-fit', '');
  }

  function tick() {
    busy = false;
    fitEnd();
    lang = langOf();
    maxButtons();
    const st0 = document.querySelector('.stage-content'), sc = st0 && st0.querySelector('.r28 .j1-sheet .kz-scene.j1-pair');
    lang = langOf();
    if (!sc || sc.querySelector('.j37p-wide, .j37p-one, .j37p-res')) return;
    const cols = [...sc.children].filter((c) => c.classList.contains('kz-col'));
    if (cols.length < 2) return;
    const right = cols[cols.length - 1];
    const key = ((document.querySelector('.b-count') || {}).textContent || '') + '|' + (document.querySelector('.kz-ask') || {}).textContent;
    const S = sc.__jz || (sc.__jz = {});
    if (S.key !== key) { S.key = key; S.pick = null; S.view = {}; S.start = null; S.fresh = {}; S.full = false; }
    // окно, которое урок сам прячет (на телефоне, до запуска…), — не наше: ни кнопки, ни копии.
    const B0 = blocksOf(sc), mine = B0.filter((b) => b.e.hasAttribute('data-jz-hide'));
    for (const b of mine) b.e.removeAttribute('data-jz-hide');
    const B = B0.filter((b) => b.e.offsetParent !== null);
    for (const b of mine) b.e.setAttribute('data-jz-hide', '');
    const has = {};
    for (const b of B) (has[b.k] = has[b.k] || []).push(b);
    const kinds = KINDS.map((x) => x[0]).filter((k) => has[k]);
    if (!S.start) S.start = kinds.slice();
    for (const k of kinds) if (S.start.indexOf(k) < 0 && !S.fresh[k]) S.fresh[k] = Date.now();
    // главные окна
    const txt = ((document.querySelector('.kz-ask') || {}).textContent || '') + ' ' + [...document.querySelectorAll('.b-sheet-tx')].map((e) => e.textContent).join(' ');
    let vis;
    if (S.pick && has[S.pick]) vis = [S.pick];
    else {
      const refs = kinds.filter((k) => REFS[k] && REFS[k].test(txt));
      const fresh = kinds.filter((k) => k === 'tbl' && S.fresh[k]);
      const base = has.page ? ['page'] : has.time ? ['time', 'con'] : ['con', 'mem'];
      vis = [];
      for (const k of refs.concat(fresh, base)) if (has[k] && vis.indexOf(k) < 0) vis.push(k);
      vis = vis.slice(0, 2);
      if (!vis.length && kinds.length) vis = [kinds[0]];
    }
    // показать / спрятать
    let clones = right.querySelector(':scope > .jz-clone');
    const need = [];
    for (const b of B) {
      const on = vis.indexOf(b.k) >= 0;
      const inRight = right.contains(b.e);
      const hide = !on || !inRight;
      if (hide) { if (!b.e.hasAttribute('data-jz-hide')) b.e.setAttribute('data-jz-hide', ''); }
      else if (b.e.hasAttribute('data-jz-hide')) b.e.removeAttribute('data-jz-hide');
      if (on && !inRight) need.push(b);
    }
    const cur = {};
    for (const k of kinds) { cur[k] = has[k].map((b) => sig(b.e)).join('|'); if (vis.indexOf(k) >= 0 || S.view[k] === undefined) S.view[k] = cur[k]; }
    if (need.length) {
      if (!clones) { clones = document.createElement('div'); clones.className = 'jz-clone'; right.appendChild(clones); }
      const html = need.map((b) => '<div class="jz-cl" data-k="' + b.k + '">' + b.e.outerHTML.replace(/ data-jz-hide=""/g, '') + '</div>').join('');
      if (clones.__html !== html) { clones.__html = html; clones.innerHTML = html; }
    } else if (clones) { clones.remove(); }
    // полоска кнопок
    let bar = right.querySelector(':scope > .jz-bar');
    if (kinds.every((k) => vis.indexOf(k) >= 0)) { if (bar) bar.remove(); }
    else {
      if (!bar) {
        bar = document.createElement('div'); bar.className = 'jz-bar'; bar.setAttribute('role', 'tablist');
        bar.addEventListener('click', (ev) => {
          const t = ev.target.closest('button[data-k]'); if (!t) return;
          const k = t.getAttribute('data-k');
          S.pick = S.pick === k ? null : k;
          ask();
        });
      }
      if (bar.parentNode !== right || bar.nextSibling) right.appendChild(bar);
      const html = kinds.map((k) => {
        const on = vis.indexOf(k) >= 0;
        const dot = !on && S.view[k] !== cur[k];
        return '<button type="button" role="tab" data-k="' + k + '" aria-selected="' + on + '" class="' + (on ? 'is-on' : '') + (dot ? ' has-dot' : '') + '">' + LBL[k][lang] + '</button>';
      }).join('');
      if (bar.__html !== html) { bar.__html = html; bar.innerHTML = html; }
    }
    foldCode(sc, S);
  }

  // Телефон: после запуска — одна строка кода и «Butun kod».
  function foldCode(sc, S) {
    const narrow = window.innerWidth < 760;
    // кнопка, оставшаяся от прежнего кода (React заменил окно кода), — убрать
    for (const b of sc.querySelectorAll('.jz-codebtn')) { const p = b.previousElementSibling; if (!p || !p.matches('.kz-code.j1-js')) b.remove(); }
    for (const code of sc.querySelectorAll('.kz-code.j1-js')) {
      if (code.closest(SKIP)) continue;
      const lines = [...code.children].filter((l) => l.classList.contains('kz-line'));
      const ran = lines.some((l) => /\bis-(exec|past)\b/.test(l.className));
      const live = code.querySelector('input, textarea, button:not(.jz-maxbtn)') || lines.some((l) => getComputedStyle(l).cursor === 'pointer');
      let btn = code.nextElementSibling && code.nextElementSibling.classList.contains('jz-codebtn') ? code.nextElementSibling : null;
      const bad = !!document.querySelector('.r28.is-sheet-hint');   // панель ошибки или подсказки — ученику нужен весь код
      const on = narrow && ran && !live && !bad && lines.length > 3 && !code.hasAttribute('data-jz-max');
      if (!on) {
        for (const l of lines) if (l.hasAttribute('data-jz-fold')) { l.removeAttribute('data-jz-fold'); l.style.counterSet = ''; }
        if (btn) btn.remove();
        continue;
      }
      let keep = lines.filter((l) => /\bis-exec\b/.test(l.className));
      if (!keep.length) { const p = lines.filter((l) => /\bis-past\b/.test(l.className)); keep = p.slice(-1); }
      lines.forEach((l, i) => {
        const fold = !S.full && keep.indexOf(l) < 0;
        if (fold && !l.hasAttribute('data-jz-fold')) l.setAttribute('data-jz-fold', '');
        if (!fold && l.hasAttribute('data-jz-fold')) l.removeAttribute('data-jz-fold');
        const cs = !S.full && !fold ? 'r28ln ' + i : '';
        if (l.style.counterSet !== cs) l.style.counterSet = cs;
      });
      if (!btn) {
        btn = document.createElement('button'); btn.type = 'button'; btn.className = 'jz-codebtn';
        btn.addEventListener('click', () => { S.full = !S.full; ask(); });
        code.parentNode.insertBefore(btn, code.nextSibling);
      }
      const t = (S.full ? LBL.less[lang] + ' ▴' : LBL.all[lang] + ' ▾');
      if (btn.textContent !== t) btn.textContent = t;
    }
  }

  // Телефон: пока поле в фокусе (открыта клавиатура) — под кодом полоска редких знаков этого кода
  // ({ } [ ] ` ${ < > = + * спрятаны на второй-третьей странице символов, обратной кавычки на многих клавиатурах нет).
  // Только у широкого поля (выражение: шаблон, условие, массив); узкое поле — одно слово или число, знаки там только путают.
  // Набор всегда один и тот же — ученик запоминает, где какой знак.
  const RARE = ['`', '${', '[', ']', '{', '}', '<', '>', '='];
  function keyStrip() {
    const f = document.activeElement;
    let strip = document.querySelector('.jz-keys');
    const ok = window.innerWidth < 760 && f && f.matches && f.matches('.r28 .kz-code .kz-gap.j1-wide textarea, .r28 .kz-code .kz-gap.j1-wide input');
    if (!ok) { if (strip) strip.remove(); return; }
    const code = f.closest('.kz-code');
    const keys = RARE;
    if (!strip) {
      strip = document.createElement('div'); strip.className = 'jz-keys';
      strip.addEventListener('pointerdown', (ev) => ev.preventDefault());   // фокус остаётся в поле
      strip.addEventListener('mousedown', (ev) => ev.preventDefault());
      strip.addEventListener('click', (ev) => {
        const b = ev.target.closest('button[data-k]'); const t = document.activeElement;
        if (!b || !t || !t.matches('.kz-gap textarea, .kz-gap input')) return;
        const k = b.getAttribute('data-k');
        const a = t.selectionStart == null ? t.value.length : t.selectionStart, z = t.selectionEnd == null ? a : t.selectionEnd;
        const ins = k === '${' ? '${}' : k, caret = a + (k === '${' ? 2 : k.length);
        const v = t.value.slice(0, a) + ins + t.value.slice(z);
        if (t.maxLength > 0 && v.length > t.maxLength) return;
        Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t), 'value').set.call(t, v);
        t.dispatchEvent(new Event('input', { bubbles: true }));
        try { t.setSelectionRange(caret, caret); } catch (e) { /* поле без выделения */ }
      });
    }
    const html = keys.map((k) => '<button type="button" tabindex="-1" data-k="' + k + '">' + k.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</button>').join('');
    if (strip.__html !== html) { strip.__html = html; strip.innerHTML = html; }
    let after = code; if (after.nextElementSibling && after.nextElementSibling.classList.contains('jz-codebtn')) after = after.nextElementSibling;
    if (strip.previousElementSibling !== after) after.parentNode.insertBefore(strip, after.nextSibling);
  }
  document.addEventListener('focusin', (ev) => {
    keyStrip();
    const t = ev.target;
    if (window.innerWidth < 760 && t && t.matches && t.matches('.r28 .kz-gap textarea, .r28 .kz-gap input'))
      setTimeout(() => { if (document.activeElement === t) t.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }, 350);   // клавиатура выехала — поле не под ней
  });
  document.addEventListener('focusout', () => setTimeout(keyStrip, 0));

  // Код на весь экран (заказчик, 11.12.2026: «кнопочку, который делает код на весь экран»): в шапке окна кода справа — значок;
  // нажатие разворачивает то же окно поверх урока (поля, строки-кнопки, подсветка работают), крупнее шрифт; закрыть — тот же значок,
  // Esc или щелчок по затемнению. Сменился экран — окно само возвращается на место.
  const ICON_MAX = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICON_MIN = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M8 3v5H3M12 3v5h5M8 17v-5H3M12 17v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const MAXL = { open: { uz: 'Kodni butun ekranda ochish', ru: 'Код на весь экран', en: 'Full-screen code' }, close: { uz: 'Kichraytirish', ru: 'Свернуть', en: 'Exit full screen' } };
  let maxEl = null, maxKey = '', zoomTimer = 0;
  // сцена урока ужата (zoom) — развёрнутое окно и затемнение возвращаем к настоящему размеру
  function fixZoom() {
    if (!maxEl) return;
    let z = 1; for (let e = maxEl.parentElement; e; e = e.parentElement) z *= parseFloat(getComputedStyle(e).zoom) || 1;
    const zz = Math.abs(z - 1) > 0.001 ? String(+(1 / z).toFixed(4)) : '';
    for (const e of [maxEl, document.querySelector('.jz-maxbg')]) if (e && e.style.zoom !== zz) e.style.zoom = zz;
  }
  function setMax(code) {
    const prev = maxEl;
    if (prev) { prev.removeAttribute('data-jz-max'); prev.style.removeProperty('zoom'); maxEl = null; }
    for (const e of document.querySelectorAll('[data-jz-up]')) e.removeAttribute('data-jz-up');
    let bg = document.querySelector('.jz-maxbg');
    if (code && code !== prev) {
      code.setAttribute('data-jz-max', ''); maxEl = code; maxKey = (document.querySelector('.b-count') || {}).textContent || '';
      if (!bg) { bg = document.createElement('div'); bg.className = 'jz-maxbg'; bg.addEventListener('click', () => setMax(null)); }
      code.parentNode.insertBefore(bg, code);
      fixZoom();
      if (!zoomTimer) zoomTimer = setInterval(fixZoom, 300);   // урок подгоняет ужатие сцены и после открытия   // в том же слое, что и окно: затемняет весь урок, но не само окно
      code.scrollLeft = 0;
      // предки окна внутри листа урока (свой z-index, слой от анимации появления листа) держали бы окно под шапкой урока — поднимаем их, пока окно открыто
      for (let e = code.parentElement; e && e !== document.body && !e.classList.contains('stage-content'); e = e.parentElement) { const cs = getComputedStyle(e); if (cs.zIndex !== 'auto' || cs.position !== 'static') e.setAttribute('data-jz-up', ''); }
    } else { if (bg) bg.remove(); if (zoomTimer) { clearInterval(zoomTimer); zoomTimer = 0; } }
    for (const b of document.querySelectorAll('.jz-maxbtn')) paintMax(b);
    ask();
  }
  function paintMax(b) {
    const on = b.parentNode === maxEl;
    const html = on ? ICON_MIN : ICON_MAX, t = (on ? MAXL.close : MAXL.open)[lang];
    if (b.__on !== on) { b.__on = on; b.innerHTML = html; }
    if (b.getAttribute('aria-label') !== t) { b.setAttribute('aria-label', t); b.title = t; }
    b.style.transform = on ? '' : 'translateX(' + (b.parentNode.scrollLeft || 0) + 'px)';
  }
  function maxButtons() {
    if (maxEl && (!maxEl.isConnected || !document.querySelector('.jz-maxbg') || maxKey !== ((document.querySelector('.b-count') || {}).textContent || ''))) setMax(null);
    for (const code of document.querySelectorAll('.r28 .j1-sheet .kz-code')) {
      let b = code.querySelector(':scope > .jz-maxbtn');
      const lines = code.querySelectorAll(':scope > .kz-line').length;
      const ok = lines >= 3 && !code.closest('.jz-clone, .j1-opts, .j7-cards, .j6-fixes, .j1-endpair') && (code.offsetParent !== null || code === maxEl);
      if (!ok) { if (b) b.remove(); continue; }
      if (!b) {
        b = document.createElement('button'); b.type = 'button'; b.className = 'jz-maxbtn'; b.tabIndex = 0;
        b.addEventListener('pointerdown', (ev) => ev.preventDefault());   // фокус остаётся в поле, клавиатура не прячется
        b.addEventListener('click', (ev) => { ev.stopPropagation(); setMax(maxEl === code ? null : code); });
        code.appendChild(b);
      } else if (b.nextSibling) code.appendChild(b);
      paintMax(b);
    }
  }
  document.addEventListener('scroll', (ev) => { const t = ev.target; if (t && t.classList && t.classList.contains('kz-code')) { const b = t.querySelector(':scope > .jz-maxbtn'); if (b) paintMax(b); } }, true);
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && maxEl) setMax(null); });

  const start = () => {
    new MutationObserver((ms) => { for (const m of ms) { if (m.target.closest && m.target.closest('.jz-bar, .jz-clone, .jz-maxbtn')) continue; ask(); return; } })
      .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'], characterData: true });
    window.addEventListener('resize', ask);
    ask();
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
