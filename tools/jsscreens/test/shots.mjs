// Снимки копии Урока 12 и настоящего урока рядом, в фоновом Chrome (страница primer/view.html на dev-сервере):
//   node tools/jsscreens/test/shots.mjs <папка> [--sizes 360x640] [--langs uz] [--screens 0-9] [--base http://localhost:5173]
// По каждому экрану: снимок copy и orig, замер (выход .stage-content за край, сцена на задании, кнопки на сцене,
// ошибки страницы) и сравнение замеров. Сначала собрать копию: node tools/jsscreens/primer/build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launchChrome, openPage } from '../../qa/lesson-team/lib/chrome.mjs';
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d; };
const out = a[0];
if (!out || out.startsWith('--')) { console.log('Укажите папку для снимков'); process.exit(1); }
const sizes = opt('--sizes', '360x640').split(',').map((s) => s.split('x').map(Number));
const langs = opt('--langs', 'uz').split(',');
const [s0, s1] = opt('--screens', '0-9').split('-').map(Number);
const base = opt('--base', 'http://localhost:5173'), wait = +opt('--wait', '3500');
mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const MEASURE = `(() => { const s = document.querySelector('.stage-content'); if (!s) return 'нет .stage-content'; const out = []; const o = s.scrollHeight - s.clientHeight; if (o > 1) out.push('выход за край ' + o + 'px');
  const ask = document.querySelector('.kz-ask-wrap'), sc = document.querySelector('.kz-scene');
  const kids = sc ? [...sc.querySelectorAll('.kz-col > *')].filter((e) => e.offsetHeight > 2 && getComputedStyle(e).position !== 'absolute') : [];
  const top = kids.length ? Math.min(...kids.map((e) => e.getBoundingClientRect().top)) : (sc ? sc.getBoundingClientRect().top : 0);
  const bot = kids.length ? Math.max(...kids.map((e) => e.getBoundingClientRect().bottom)) : (sc ? sc.getBoundingClientRect().bottom : 0);
  if (ask && sc) { const d = ask.getBoundingClientRect().bottom - top; if (d > 1) out.push('сцена на задании ' + Math.round(d) + 'px'); }
  const row = document.querySelector('.kz-sheet-body > .kz-row, .kz-sheet-body > .kz-pick, .kz-sheet-body > .keys, .kz-sheet-body > .kz-ready-row, .kz-sheet-body > button'); if (row && sc) { const d = bot - row.getBoundingClientRect().top; if (d > 1) out.push('кнопки на сцене ' + Math.round(d) + 'px'); }
  const cls = sc ? sc.className : '';
  return JSON.stringify({ m: out.join('; '), cls, text: (document.querySelector('.kz-ask-wrap') || {}).innerText || '', h: sc ? Math.round(sc.getBoundingClientRect().height) : 0 }); })()`;
const chrome = await launchChrome();
const page = await openPage(chrome.port);
await page.send('Page.enable');
await page.send('Runtime.enable');
const errs = [];
page.on && page.on('Runtime.exceptionThrown', (e) => errs.push(e.exceptionDetails.exception && e.exceptionDetails.exception.description));
let diff = 0;
try {
  for (const [w, h] of sizes) {
    await page.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 720 });
    for (const lang of langs) {
      for (let n = s0; n <= s1; n++) {
        const res = {};
        for (const v of ['orig', 'copy']) {
          await page.send('Page.navigate', { url: `${base}/tools/jsscreens/primer/view.html?v=${v}&lang=${lang}&start=${n}` });
          await sleep(wait);
          res[v] = await page.evaluate(MEASURE).then((x) => { try { return JSON.parse(x); } catch (e) { return { m: x }; } }).catch((e) => ({ m: 'ошибка ' + e.message }));
          const shot = await page.send('Page.captureScreenshot', { format: 'jpeg', quality: 72 });
          writeFileSync(join(out, `s${String(n + 1).padStart(2, '0')}-${w}x${h}-${lang}-${v}.jpg`), Buffer.from(shot.data, 'base64'));
        }
        const same = res.orig.m === res.copy.m && res.orig.text === res.copy.text && res.orig.h === res.copy.h;
        if (!same) diff++;
        console.log(`${n + 1} ${w}x${h} ${lang} ${same ? '= ' : '≠ '}orig[${res.orig.m || 'чисто'} · h${res.orig.h}] copy[${res.copy.m || 'чисто'} · h${res.copy.h}]${res.orig.text !== res.copy.text ? ' · задание разное: «' + res.orig.text.slice(0, 60) + '» / «' + res.copy.text.slice(0, 60) + '»' : ''}`);
      }
    }
  }
} finally { chrome.close(); }
console.log(errs.length ? 'Ошибки страницы: ' + errs.join(' | ') : 'Ошибок страницы нет');
console.log('Экранов с разницей: ' + diff);
