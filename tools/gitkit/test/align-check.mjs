// Ровность сцен курса Git на компьютере (12.12.2026): варианты и карточки под окнами — те же края и та же средняя щель,
// окна одного ряда — одной высоты (кроме «своего задания»: там колонка справа на два этажа — 17.12.2026). node tools/gitkit/test/align-check.mjs [--size 1280x720] [--lessons a,b]
import { readdirSync } from 'node:fs';
import { launchChrome, openPage } from '../../qa/lesson-team/lib/chrome.mjs';
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d; };
const [W, H] = opt('--size', '1280x720').split('x').map(Number);
const base = opt('--base', 'http://localhost:5173');
const lessons = opt('--lessons', '') ? opt('--lessons', '').split(',') : readdirSync('lessons/git').filter((f) => f.endsWith('.jsx')).map((f) => f.replace(/\.jsx$/, '')).sort();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = await launchChrome();
const page = await openPage(chrome.port);
await page.send('Page.enable'); await page.send('Runtime.enable');
await page.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
const M = `(() => {
  const sc = document.querySelector('.kz-scene.gk-scene'); if (!sc) return null;
  const n = document.querySelector('.r28 [class*="count"], .b-count'); 
  const kids = [...sc.children].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 20 && r.height > 20 && getComputedStyle(e).display !== 'none'; });
  const R = (e) => e.getBoundingClientRect();
  const low = kids.filter((e) => /gk-opts|gk-ord/.test(e.className));
  const top = kids.filter((e) => !/gk-opts|gk-ord|gk-dots/.test(e.className));
  const out = [];
  if (low.length && top.length) {
    const L = Math.min(...top.map((e) => R(e).left)), Rr = Math.max(...top.map((e) => R(e).right));
    low.forEach((e) => { const r = R(e); if (Math.abs(r.left - L) > 4 || Math.abs(r.right - Rr) > 4) out.push('края вариантов ' + Math.round(r.left - L) + '/' + Math.round(r.right - Rr));
      const row = top.filter((t) => R(t).top < R(top[0]).bottom - 10).sort((x, y) => R(x).left - R(y).left);
      const ch = [...e.children].map(R).filter((c) => c.width > 10);
      if (row.length === 2 && ch.length >= 2 && Math.abs(ch[0].top - ch[1].top) < 4) {
        const g1 = (R(row[0]).right + R(row[1]).left) / 2, g2 = (ch[0].right + ch[1].left) / 2;
        if (Math.abs(g1 - g2) > 6) out.push('щель окон и вариантов разошлась на ' + Math.round(g1 - g2) + 'px'); } });
  }
  const row = top.filter((t) => R(t).top < R(top[0]).top + 10);
  if (row.length === 2 && !sc.classList.contains('gk-own') && Math.abs(R(row[0]).bottom - R(row[1]).bottom) > 8 && Math.abs(R(row[0]).bottom - R(row[1]).bottom) < 400) out.push('окна ряда разной высоты: ' + Math.round(R(row[0]).height) + ' и ' + Math.round(R(row[1]).height));
  const t = document.querySelector('.r28 .b-step, [class*="stepnum"]');
  return { out, txt: (document.body.innerText.match(/(\\d+)\\/(\\d+)/) || [])[0] };
})()`;
for (const f of lessons) {
  let last = '';
  for (let n = 0; n < 20; n++) {
    await page.send('Page.navigate', { url: `${base}/player.html?file=git/${f}&lang=uz&voice=fast&start=${n}` });
    await sleep(3200);
    const m = await page.evaluate(M).catch(() => null);
    if (m && m.txt === last) break; last = m && m.txt;
    if (m && m.out.length) console.log(f, n + 1, '—', m.out.join('; '));
  }
}
chrome.close(); process.exit(0);
