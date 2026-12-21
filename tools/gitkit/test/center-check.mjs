// Положение сцены и ширина окон над списками во всём курсе Git (19.12.2026, заказчик: «yo centered bo'lsin, yo width full
// bo'lsin parent divga nisbatan», «ты во всем модуле рассмотрел это?»). На каждом экране:
//   • сцена в листе урока: пустота над содержимым и под ним — не больше 90 px разницы (иначе «прижато вниз/вверх»);
//   • части сцены друг под другом (и плашки итога) — одной ширины (±8 px);
//   • снимок экрана — в папку --out.
// node tools/gitkit/test/center-check.mjs --base URL [--size 1280x720] [--lang en] [--lessons a,b] [--out папка]
import { readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { launchChrome, openPage } from '../../qa/lesson-team/lib/chrome.mjs';
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d; };
const [W, H] = opt('--size', '1280x720').split('x').map(Number);
const lang = opt('--lang', 'en');
const base = opt('--base', 'http://localhost:5173');
const out = opt('--out', '');
const course = opt('--course', 'git');
if (out) mkdirSync(out, { recursive: true });
const lessons = opt('--lessons', '') ? opt('--lessons', '').split(',') : readdirSync('lessons/' + course).filter((f) => /^\d\d(q\d)?-.*\.jsx$/.test(f) && !/q\dt\d/.test(f)).map((f) => f.replace(/\.jsx$/, '')).sort();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = await launchChrome();
const page = await openPage(chrome.port);
await page.send('Page.enable'); await page.send('Runtime.enable');
await page.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 760 });
const M = `(() => {
  const sc = document.querySelector('.kz-scene'); const sh = document.querySelector('.kz-sheet, .gk-sheet'); if (!sc || !sh) return null;
  const vis = (e) => { if (!e.children.length && !String(e.textContent || '').trim() && /gk-col|gk-own-side/.test(e.className)) return false; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 24 && r.height > 12 && cs.display !== 'none' && cs.visibility !== 'hidden' && cs.position !== 'absolute' && cs.position !== 'fixed'; };
  const kids = [...sc.children].filter(vis);
  const res = [];
  if (kids.length) {
    const rs = kids.map((e) => e.getBoundingClientRect());
    const top = Math.min(...rs.map((r) => r.top)), bot = Math.max(...rs.map((r) => r.bottom));
    const ask = sh.querySelector('.kz-ask'); const t0 = ask && vis(ask) ? ask.getBoundingClientRect().bottom : sh.getBoundingClientRect().top;
    const b0 = sh.getBoundingClientRect().bottom;
    const up = Math.round(top - t0), dn = Math.round(b0 - bot);
    if (Math.abs(up - dn) > 90 && Math.max(up, dn) > 110) res.push((up > dn ? 'прижато вниз' : 'прижато вверх') + ': сверху ' + up + ', снизу ' + dn);
  }
  const box = (e) => { if (e.classList.contains('gk-col') || e.classList.contains('gk-endv')) { const k = [...e.children].filter(vis); if (k.length === 1) return box(k[0]); } return e.getBoundingClientRect(); };
  const stack = (els, where) => {
    const rows = [];
    els.map((e) => ({ e, r: box(e) })).sort((x, y) => x.r.top - y.r.top).forEach((u) => {
      const w = rows.find((w) => Math.min(w.bottom, u.r.bottom) - Math.max(w.top, u.r.top) > 0.4 * Math.min(w.bottom - w.top, u.r.bottom - u.r.top));
      if (w) { w.n.push(u.e); w.top = Math.min(w.top, u.r.top); w.bottom = Math.max(w.bottom, u.r.bottom); w.left = Math.min(w.left, u.r.left); w.right = Math.max(w.right, u.r.right); }
      else rows.push({ n: [u.e], top: u.r.top, bottom: u.r.bottom, left: u.r.left, right: u.r.right });
    });
    for (let i = 0; i + 1 < rows.length; i++) { const A = rows[i], B = rows[i + 1];
      const dl = Math.round(B.left - A.left), dr = Math.round(B.right - A.right);
      if (Math.abs(dl) > 8 || Math.abs(dr) > 8) res.push(where + 'разная ширина: ' + A.n.map((e) => String(e.className).split(' ')[0]).join('+') + ' / ' + B.n.map((e) => String(e.className).split(' ')[0]).join('+') + ' ' + dl + '/' + dr); } };
  stack(kids, '');
  const end = document.querySelector('.kz-scene.gk-end'); if (end) stack([...end.children].filter(vis), 'итог: ');
  const ce = document.querySelector('.cc-count, .b-count'); const t = ce ? ce.textContent.trim() : (document.body.innerText.match(/(\\d+)\\/(\\d+)/) || [])[0];
  return { res, t };
})()`;
let bad = 0, n0 = 0;
for (const f of lessons) {
  let last = '';
  for (let n = 0; n < 20; n++) {
    await page.send('Page.navigate', { url: `${base}/player.html?file=${course}/${f}&lang=${lang}&voice=fast&start=${n}` });
    await sleep(4500);
    let m = await page.evaluate(M).catch(() => null);
    for (let k = 0; k < 3 && (!m || m.t === last); k++) { await sleep(2500); m = await page.evaluate(M).catch(() => null); }
    if (!m || m.t === last) break; last = m.t; n0 += 1;
    if (out) { const s = await page.send('Page.captureScreenshot', { format: 'jpeg', quality: 60 }); writeFileSync(`${out}/${f}-${String(n + 1).padStart(2, '0')}.jpg`, Buffer.from(s.data, 'base64')); }
    if (m.res.length) { bad += 1; console.log(f, n + 1, '—', m.res.join('; ')); }
  }
}
console.log('экранов: ' + n0 + ', с замечаниями: ' + bad);
chrome.close(); process.exit(0);
