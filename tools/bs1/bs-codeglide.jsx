// ─────────────────────────────────────────────────────────────────────────────
// ОКНО КОДА ЛИСТАЕТСЯ ВБОК — ПОКАЗАТЬ, ЧТО ДАЛЬШЕ ЕСТЬ ЕЩЁ (проход ученика по модулю, 11.12.2026: на телефоне нужное
// слово строки — theme-danger, md:col-4 — стояло за правым краем, а что окно листается, ученик не догадывался).
// Окно кода, где строка не влезла (правило прокрутки вбок в конце bs1.css), один раз само проезжает вправо и обратно;
// код сменился (новый раунд) — снова. Пока ученик пишет в этом окне, оно не двигается. Для всех уроков модуля.
// ─────────────────────────────────────────────────────────────────────────────
const BS_GLIDE_SEEN = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
function bsCodeGlide(el) {
  const run = (to, ms, then) => {
    const from = el.scrollLeft, t0 = performance.now();
    const step = (t) => {
      if (el.contains(document.activeElement)) return;
      const p = Math.min(1, (t - t0) / ms);
      el.scrollLeft = from + (to - from) * (0.5 - Math.cos(Math.PI * p) / 2);
      if (p < 1) requestAnimationFrame(step); else if (then) then();
    };
    requestAnimationFrame(step);
  };
  const max = el.scrollWidth - el.clientWidth;
  if (max > 8) run(max, Math.min(1400, 500 + max * 3), () => setTimeout(() => run(0, 700), 600));
}
function bsCodeGlideScan() {
  if (!BS_GLIDE_SEEN || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  document.querySelectorAll('.r28 .kz-code').forEach((el) => {
    const ox = getComputedStyle(el).overflowX;
    if (ox !== 'auto' && ox !== 'scroll') return;
    if (el.scrollWidth - el.clientWidth <= 8 || !el.offsetParent) return;
    const key = el.textContent.length + ':' + el.textContent.slice(0, 80);
    if (BS_GLIDE_SEEN.get(el) === key) return;
    BS_GLIDE_SEEN.set(el, key);
    if (el.contains(document.activeElement) || el.scrollLeft > 0) return;
    setTimeout(() => bsCodeGlide(el), 900);
  });
}
if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined' && !window.__bsCodeGlide) {
  window.__bsCodeGlide = 1;
  let t = 0;
  const kick = () => { if (!t) t = setTimeout(() => { t = 0; bsCodeGlideScan(); }, 700); };   // не чаще раза в 0,7 с
  const start = () => { new MutationObserver(kick).observe(document.body, { childList: true, subtree: true, characterData: true }); kick(); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
}
