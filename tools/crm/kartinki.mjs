// node vse.mjs <модуль> <от> <до> — PNG и тексты заданий подряд в одном Chrome
import fs from 'fs';
import { launchChrome, openPage } from '/Users/mac/Projects/darsliklar/tools/qa/lesson-team/lib/chrome.mjs';
const [mod, a, b] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const c = await launchChrome(); const p = await openPage(c.port);
await p.send('Page.enable'); await p.send('Runtime.enable');
await p.send('Emulation.setDeviceMetricsOverride', { width: 1512, height: 900, deviceScaleFactor: 2, mobile: false });
const ev = async (e) => { const r = await p.send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); return r.result && r.result.value; };
for (let n = +a; n <= +b; n += 1) {
  const nn = String(n).padStart(2, '0');
  const dir = '/private/tmp/claude-501/s/484718414141/scratchpad/crm/' + mod + '-' + nn;
  fs.mkdirSync(dir, { recursive: true });
  await p.send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dir });
  await p.send('Page.navigate', { url: `http://localhost:5173/?view=compiler&cmp=${mod}%3A${n}` });
  await sleep(500);
  for (let i = 0; i < 60; i += 1) { await sleep(300); if (await ev(`document.querySelectorAll('.cmp-slide').length===3`)) break; }
  await sleep(4000);
  await ev(`window.__c=[];Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async(t)=>{window.__c.push(t)}}});1`);
  const F = ['uz', 'ru', 'en'].map((l) => `${dir}/amaliy-vazifa-${mod}-${nn}-${l}.png`);
  for (let i = 0; i < 3; i += 1) {
    if (fs.existsSync(F[i])) continue;
    await ev(`[...document.querySelectorAll('button')].filter(b=>/PNG/.test(b.innerText))[${i}].click()`);
    for (let k = 0; k < 40 && !fs.existsSync(F[i]); k += 1) await sleep(250);
    await sleep(300);
  }
  const t = await ev(`(async()=>{const o={};const get=async(b)=>{const k=window.__c.length;b.click();await new Promise(r=>setTimeout(r,120));return window.__c[k]};const B=[...document.querySelectorAll('button')];const by=(s)=>B.filter(b=>((b.title||'')+(b.getAttribute('aria-label')||'')+b.innerText).includes(s));o.names=[];for(const b of by('Скопировать название'))o.names.push(await get(b));o.texts=[];for(const b of by('Скопировать весь текст'))o.texts.push(await get(b));o.prompt=by('Скопировать промпт')[0]?await get(by('Скопировать промпт')[0]):null;return o})()`);
  fs.writeFileSync(dir + '/t.json', JSON.stringify(t, null, 1));
  console.log(nn, t.names && t.names[0], '|', (t.texts || []).map((x) => (x || '').split('\n').length).join(), '| промпт', (t.prompt || '').length, '|', F.map((f) => (fs.existsSync(f) ? Math.round(fs.statSync(f).size / 1024) : 'НЕТ')).join());
}
c.close(); process.exit(0);
