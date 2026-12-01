// Замер тестов в эмуляции страницы ученика LMS (01.12.2026): node tools/webtest/sweep-lms.mjs <курс|all> [--mode frame|flow]
//   [--langs uz,ru,en] [--sizes 360x640,390x844,1280x720] [--base URL] [--from N --to M] [--shots DIR]
// На go.junior-it.uz тест стоит в окне, растущем под его высоту, — тесты съёживались до 240 px и прятали варианты C–D.
// Здесь каждый тест открывается в плеере с ?lms=frame (окно по высоте теста) или ?lms=flow (тест в потоке страницы),
// с шапкой и нижней кнопкой платформы; экран телефона — на 110 px выше окна (панели браузера).
// Ошибки: виден не каждый из 4 вариантов; вариант, плашка или картинка обрезаны; картинка спрятана; тест ниже вопроса
// с вариантами; высота окна теста «плывёт» (меняется сама после загрузки). Код выхода 1, если есть ошибки.
import { readdirSync } from 'node:fs';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome, openPage } from '../qa/lesson-team/lib/chrome.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const courseArg = args[0] && !args[0].startsWith('--') ? args[0] : 'all';
const mode = opt('--mode', 'frame');
const base = opt('--base', 'http://localhost:5173');
const langs = opt('--langs', 'uz,ru,en').split(',');
const shots = opt('--shots', null);
const SIZES = opt('--sizes', '360x640,390x844,1280x720').split(',').map((s) => s.split('x').map(Number));
const courses = courseArg === 'all' ? ['html', 'css', 'bootstrap', 'ai'] : courseArg.split(',');
let files = [];
for (const c of courses) files.push(...readdirSync(join(root, 'lessons', c)).filter((f) => /^\d\d(?:q\d)?t\d-.+\.jsx$/.test(f)).sort().map((f) => c + '/' + f.replace(/\.jsx$/, '')));
const from = Number(opt('--from', 0)), to = Number(opt('--to', files.length));
files = files.slice(from, to);
if (shots) mkdirSync(shots, { recursive: true });

// Документ теста: во frame — документ внутреннего окна, во flow — сама страница.
const DOC = mode === 'frame' ? "(document.querySelector('iframe') && document.querySelector('iframe').contentDocument)" : 'document';
const MEASURE = (after) => `(() => {
  const d = ${DOC}; if (!d) return { err: 'нет окна теста' };
  const aq = d.querySelector('.aq'), m = d.querySelector('.aq-main'); if (!aq || !m) return { err: 'нет теста' };
  const out = [];
  const fr = ${mode === 'frame' ? "document.querySelector('iframe')" : 'null'};
  const limit = Math.min(aq.getBoundingClientRect().bottom, fr ? fr.clientHeight : 1e9);   // ниже — не видно (обрезано тестом или окном)
  const opts = [...d.querySelectorAll('.aq-opt')];
  const shown = opts.filter((b) => getComputedStyle(b).display !== 'none' && b.getBoundingClientRect().height > 4);
  if (!${after} && shown.length !== 4) out.push('видно вариантов: ' + shown.length + ' из ' + opts.length);
  if (${after} && !shown.some((b) => b.classList.contains('is-ok') || b.classList.contains('is-bad'))) out.push('выбранный вариант не виден');
  shown.forEach((b, i) => { if (b.getBoundingClientRect().bottom > limit + 1) out.push('вариант ' + 'ABCD'[+b.dataset.v] + ' обрезан'); });
  if (m.scrollHeight > m.clientHeight + 1) out.push('внутри теста не влезло ' + (m.scrollHeight - m.clientHeight) + 'px');
  const vis = d.querySelector('.aq-vis');
  if (vis) {
    if (getComputedStyle(vis).display === 'none' || vis.clientHeight < 24) out.push('картинка спрятана');
    else if (vis.getBoundingClientRect().bottom > limit + 1) out.push('картинка обрезана');
  }
  const fb = d.querySelector('.aq-fb');
  if (${after}) { if (!fb) out.push('нет плашки'); else if (fb.getBoundingClientRect().bottom > limit + 1) out.push('плашка обрезана'); }
  return { out, h: fr ? fr.clientHeight : aq.clientHeight };
})()`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = await launchChrome();
const page = await openPage(chrome.port);
let bad = 0, runs = 0;
try {
  await page.send('Page.enable');
  for (const file of files) {
    for (const L of langs) {
      for (const [w, h] of SIZES) {
        for (let attempt = 1; attempt <= 2; attempt += 1) {
          try {
            await page.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 720, screenWidth: w, screenHeight: h + 110 });
            await page.send('Page.navigate', { url: `${base}/player.html?file=${encodeURIComponent(file)}&lang=${L}&voice=fast&lms=${mode}` });
            let ok = false;
            for (let i = 0; i < 80 && !ok; i += 1) { await sleep(150); ok = await page.evaluate(`(() => { const d = ${DOC}; return !!(d && d.querySelector('.aq-opt')); })()`).catch(() => false); }
            if (!ok) throw new Error('тест не загрузился');
            await sleep(1300);
            const a = await page.evaluate(MEASURE(false));
            await sleep(900);
            const a2 = await page.evaluate(MEASURE(false));
            if (a.h && a2.h && Math.abs(a.h - a2.h) > 2) (a.out || (a.out = [])).push('высота плывёт ' + a.h + '→' + a2.h);
            await page.evaluate(`(() => { const d = ${DOC}; d.querySelector('.aq-opt[data-v="0"]').click(); })()`);
            await sleep(250);
            await page.evaluate("document.querySelector('.lms-check').click()");
            await sleep(1600);
            const b = await page.evaluate(MEASURE(true));
            const probs = [...(a.out || [a.err]).map((x) => 'до: ' + x), ...(b.out || [b.err]).map((x) => 'после: ' + x)];
            if (shots && probs.length) { const s = await page.send('Page.captureScreenshot', { format: 'jpeg', quality: 70 }); writeFileSync(join(shots, `${file.replace('/', '_')}-${L}-${w}x${h}.jpg`), Buffer.from(s.data, 'base64')); }
            if (probs.length) { console.log(`✗ ${file} ${L} ${w}x${h}: ${probs.join('; ')}`); bad += 1; }
            runs += 1;
            break;
          } catch (e) { if (attempt === 2) { bad += 1; console.log(`✗ ${file} ${L} ${w}x${h}: сбой замера — ${e.message}`); } }
        }
      }
    }
    console.log(`· ${file}`);
  }
} finally { chrome.close(); }
console.log(bad ? `Проблем: ${bad} (замеров ${runs})` : `Всё видно — замеров ${runs}, проблем нет.`);
process.exit(bad ? 1 : 0);
