// Ровность сцен всего курса Git (17.12.2026, заказчик: окна и карточки разной высоты и ширины — «исправь везде в гит и гитхабе»).
// В сцене урока (.kz-scene) берутся видимые части: прямые дети сцены, а у колонок-обёрток (без рамки и фона) — их дети.
//   • части одного ряда (рядом по горизонтали) — один верх и один низ (±6 px);
//   • части друг под другом — одни левый и правый края (±6 px);
//   • пустота между частями одной колонки больше 60 px — «дыра».
// node tools/gitkit/test/even-check.mjs [--sizes 1280x720,800x1366,390x844] [--lessons a,b] [--langs uz] --base URL
import { readdirSync } from 'node:fs';
import { launchChrome, openPage } from '../../qa/lesson-team/lib/chrome.mjs';
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d; };
const sizes = opt('--sizes', '1280x720,800x1366,390x844').split(',').map((s) => s.split('x').map(Number));
const langs = opt('--langs', 'uz').split(',');
const base = opt('--base', 'http://localhost:5173');
const lessons = opt('--lessons', '') ? opt('--lessons', '').split(',') : readdirSync('lessons/git').filter((f) => /^\d\d(q\d)?-.*\.jsx$/.test(f) && !/q\dt\d/.test(f)).map((f) => f.replace(/\.jsx$/, '')).sort();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = await launchChrome();
const page = await openPage(chrome.port);
await page.send('Page.enable'); await page.send('Runtime.enable');
const M = `(() => {
  const sc = document.querySelector('.kz-scene'); if (!sc) return null;
  const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 24 && r.height > 24 && cs.display !== 'none' && cs.visibility !== 'hidden' && cs.position !== 'absolute' && cs.position !== 'fixed'; };
  const isBox = (e) => { const cs = getComputedStyle(e); if (/(^| )(kz-br|gk-term|gk-win|g1-q)( |$)/.test(e.className)) return true; return (cs.borderTopWidth !== '0px' && cs.borderTopStyle !== 'none') || (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') || cs.boxShadow !== 'none' || e.tagName === 'BUTTON'; };
  const union = (els) => { const rs = els.map((e) => e.getBoundingClientRect()); return { top: Math.min(...rs.map((r) => r.top)), bottom: Math.max(...rs.map((r) => r.bottom)), left: Math.min(...rs.map((r) => r.left)), right: Math.max(...rs.map((r) => r.right)) }; };
  const ext = (e) => { if (isBox(e)) { const q = e.getBoundingClientRect(); return { top: q.top, bottom: q.bottom, left: q.left, right: q.right }; } const k = [...e.children].filter(vis); const q = e.getBoundingClientRect(); if (!k.length) return { top: q.top, bottom: q.bottom, left: q.left, right: q.right }; const u = union(k); if (getComputedStyle(e).overflow !== 'visible') { u.top = Math.max(u.top, q.top); u.bottom = Math.min(u.bottom, q.bottom); u.left = Math.max(u.left, q.left); u.right = Math.min(u.right, q.right); } return u; };
  const name = (e) => (String(e.className || e.tagName).split(' ').filter((c) => /^(g\\d|gk|kz|g1|r)/.test(c))[0] || e.tagName).slice(0, 22);
  const SKIP = /(^| )(g1-arrow|gk-arrow|kz-roles|kz-next|gk-dots|g1-qdots|kz-help|kz-sheet)( |$)/;
  const out = [];
  // части группы — в ряды (по вертикальному перекрытию); в ряду — один верх и низ; ряды друг под другом — одни края
  const check = (els, where, depth) => {
    const R = els.map((e) => ({ e, r: ext(e) })).sort((x, y) => x.r.top - y.r.top);
    const rows = [];
    R.forEach((u) => { const row = rows.find((w) => { const ov = Math.min(w.r.bottom, u.r.bottom) - Math.max(w.r.top, u.r.top); return ov > 0.4 * Math.min(w.r.bottom - w.r.top, u.r.bottom - u.r.top); }); if (row) { row.items.push(u); row.r = { top: Math.min(row.r.top, u.r.top), bottom: Math.max(row.r.bottom, u.r.bottom), left: Math.min(row.r.left, u.r.left), right: Math.max(row.r.right, u.r.right) }; } else rows.push({ items: [u], r: Object.assign({}, u.r) }); });
    rows.forEach((w) => { if (w.items.some((u) => /gk-own-side/.test(u.e.className))) return; if (w.items.length < 2) return; const t = Math.min(...w.items.map((u) => u.r.top)); const b = Math.max(...w.items.map((u) => u.r.bottom));
      w.items.forEach((u) => { const dt = Math.round(u.r.top - t), db = Math.round(b - u.r.bottom); if (dt > 6 || db > 6) out.push(where + 'ряд: ' + name(u.e) + ' ниже верха на ' + dt + ', выше низа на ' + db); }); });
    for (let k = 0; k + 1 < rows.length; k++) { const A = rows[k].r, B = rows[k + 1].r;
      const dl = Math.round(B.left - A.left), dr = Math.round(B.right - A.right);
      if (Math.abs(dl) > 6 || Math.abs(dr) > 6) out.push(where + 'друг под другом: ' + rows[k].items.map((u) => name(u.e)).join('+') + ' / ' + rows[k + 1].items.map((u) => name(u.e)).join('+') + ' края ' + dl + '/' + dr);
      if (depth > 0 && B.top - A.bottom > 60) out.push(where + 'дыра ' + Math.round(B.top - A.bottom) + 'px'); }
    if (depth < 2) R.forEach((u) => { if (!isBox(u.e)) { const k = [...u.e.children].filter((e) => vis(e) && !SKIP.test(e.className)); if (k.length > 1) check(k, name(u.e) + ': ', depth + 1); } });
  };
  check([...sc.children].filter((e) => vis(e) && !SKIP.test(e.className)), '', 0);
  return { out, txt: (document.body.innerText.match(/(\\d+)\\/(\\d+)/) || [])[0] };
})()`;
let bad = 0;
for (const [W, H] of sizes) {
  await page.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 760 });
  for (const lang of langs) for (const f of lessons) {
    let last = '';
    for (let n = 0; n < 20; n++) {
      await page.send('Page.navigate', { url: `${base}/player.html?file=git/${f}&lang=${lang}&voice=fast&start=${n}` });
      await sleep(5000);
      const m = await page.evaluate(M).catch(() => null);
      if (m && m.txt === last) break; last = m && m.txt;
      if (m && m.out.length) { bad += 1; console.log(W + 'x' + H, lang, f, n + 1, '—', m.out.join('; ')); }
    }
  }
}
console.log('экранов с замечаниями: ' + bad);
chrome.close(); process.exit(0);
