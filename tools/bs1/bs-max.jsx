// ─────────────────────────────────────────────────────────────────────────────
// КОД НА ВЕСЬ ЭКРАН — в уроках и практиках Bootstrap (заказчик, 12.12.2026: «добавь сюда кнопочку для кодов как добавили
// в жс»; копия tools/jsp/jp-max.jsx). В шапке окна кода (от 3 строк) справа — значок; нажатие разворачивает то же окно
// поверх урока: поле ввода, нажатия по строкам и подсветка работают, шрифт крупнее; закрыть — значок, Esc или щелчок
// по затемнению; смена экрана закрывает само. Стили — tools/bs1/bs-max.css.
// Дерево React не трогаем: только атрибуты data-jz-* и свои узлы (кнопка, затемнение).
// ─────────────────────────────────────────────────────────────────────────────
(function bsMaxCode() {
  if (typeof document === 'undefined' || window.__bsMax) return;
  window.__bsMax = true;
  const ICON_MAX = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICON_MIN = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M8 3v5H3M12 3v5h5M8 17v-5H3M12 17v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const MAXL = { open: { uz: 'Kodni butun ekranda ochish', ru: 'Код на весь экран', en: 'Full-screen code' }, close: { uz: 'Kichraytirish', ru: 'Свернуть', en: 'Exit full screen' } };
  let lang = 'uz', maxEl = null, maxKey = '', zoomTimer = 0;
  const langOf = () => {
    for (const b of document.querySelectorAll('button')) {
      const t = (b.textContent || '').trim();
      if (/^(Orqaga|Davom etish|Tekshirish|Darsni tugatish)/.test(t)) return 'uz';
      if (/^(Назад|Дальше|Проверить|Завершить)/.test(t)) return 'ru';
      if (/^(Back|Next|Check|Finish)/.test(t)) return 'en';
    }
    return lang;
  };
  const keyOf = () => (document.querySelector('.b-count') || {}).textContent || '';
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
      code.setAttribute('data-jz-max', ''); maxEl = code; maxKey = keyOf();
      if (!bg) { bg = document.createElement('div'); bg.className = 'jz-maxbg'; bg.addEventListener('click', () => setMax(null)); }
      code.parentNode.insertBefore(bg, code);   // в том же слое, что и окно: затемняет практику, но не само окно
      // предки окна со своим слоем (z-index, анимация появления) держали бы окно под шапкой — поднимаем их, пока окно открыто
      for (let e = code.parentElement; e && e !== document.body && !e.classList.contains('stage-content'); e = e.parentElement) { const cs = getComputedStyle(e); if (cs.zIndex !== 'auto' || cs.position !== 'static') e.setAttribute('data-jz-up', ''); }
      fixZoom();
      if (!zoomTimer) zoomTimer = setInterval(fixZoom, 300);
      const ta = code.querySelector('textarea, input');
      if (ta && document.activeElement === ta) setTimeout(() => { const r = ta.getBoundingClientRect(), c = code.getBoundingClientRect(); if (r.bottom > c.bottom || r.top < c.top) code.scrollTop += r.top - c.top - 40; }, 60);
    } else { if (bg) bg.remove(); if (zoomTimer) { clearInterval(zoomTimer); zoomTimer = 0; } }
    for (const b of document.querySelectorAll('.jz-maxbtn')) paint(b);
  }
  function paint(b) {
    const on = b.parentNode === maxEl;
    const t = (on ? MAXL.close : MAXL.open)[lang];
    if (b.__on !== on) { b.__on = on; b.innerHTML = on ? ICON_MIN : ICON_MAX; }
    if (b.getAttribute('aria-label') !== t) { b.setAttribute('aria-label', t); b.title = t; }
    const c = b.parentNode;
    b.style.transform = on ? '' : 'translate(' + (c.scrollLeft || 0) + 'px,' + (c.scrollTop || 0) + 'px)';   // окно листается — значок остаётся в шапке
  }
  function tick() {
    lang = langOf();
    if (maxEl && (!maxEl.isConnected || !document.querySelector('.jz-maxbg') || maxKey !== keyOf())) setMax(null);
    for (const code of document.querySelectorAll('.r28 .kz-code')) {
      let b = code.querySelector(':scope > .jz-maxbtn');
      const n = code.querySelectorAll(':scope > .kz-line, .cp-ln').length;
      const ok = n >= 3 && (code.offsetParent !== null || code === maxEl);
      if (!ok) { if (b) b.remove(); continue; }
      if (!b) {
        b = document.createElement('button'); b.type = 'button'; b.className = 'jz-maxbtn';
        b.addEventListener('pointerdown', (ev) => ev.preventDefault());   // фокус остаётся в поле, клавиатура не прячется
        b.addEventListener('click', (ev) => { ev.stopPropagation(); setMax(maxEl === code ? null : code); });
        code.appendChild(b);
      } else if (b.nextSibling) code.appendChild(b);
      paint(b);
    }
  }
  let busy = false;
  const ask = () => { if (!busy) { busy = true; requestAnimationFrame(() => setTimeout(() => { busy = false; tick(); }, 30)); } };
  document.addEventListener('scroll', (ev) => { const t = ev.target; if (t && t.classList && t.classList.contains('kz-code')) { const b = t.querySelector(':scope > .jz-maxbtn'); if (b) paint(b); } }, true);
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && maxEl) setMax(null); });
  const start = () => {
    new MutationObserver((ms) => { for (const m of ms) { if (m.target.closest && m.target.closest('.jz-maxbtn')) continue; ask(); return; } })
      .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'], characterData: true });
    window.addEventListener('resize', ask);
    ask();
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
