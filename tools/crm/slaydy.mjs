// node tools/crm/slaydy.mjs <модуль> <от> <до> — замер широких слайдов на трёх языках: помещается ли текст и сайт
import { launchChrome, openPage } from '../qa/lesson-team/lib/chrome.mjs';
const [mod, a, b] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const c = await launchChrome(); const p = await openPage(c.port);
await p.send('Page.enable'); await p.send('Runtime.enable');
await p.send('Emulation.setDeviceMetricsOverride', { width: 1512, height: 900, deviceScaleFactor: 1, mobile: false });
const ev = async (e) => { const r = await p.send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); return r.result && r.result.value; };
for (let n = +a; n <= +b; n += 1) {
  await p.send('Page.navigate', { url: `http://localhost:5173/?view=compiler&cmp=${mod}%3A${n}` });
  await sleep(500);
  for (let i = 0; i < 60; i += 1) { await sleep(250); if (await ev(`document.querySelectorAll('.cmp-slide').length===3`)) break; }
  await sleep(3000);
  const m = await ev(`[...document.querySelectorAll('.cmp-slide')].map(s=>{const R=s.getBoundingClientRect(),q=R.width/100,r=e=>{const x=e.getBoundingClientRect();return x};const K=r(s.querySelector('.cmp-slide-card')),T=s.querySelector('.cmp-slide-text'),t=r(T),v=r(s.querySelector('.cmp-slide-res')),f=s.querySelector('iframe');return {z:getComputedStyle(T).getPropertyValue('--z'),bad:[t.top<K.top+q*.8&&'текст выше',t.bottom>K.bottom-q*.8&&'текст ниже',T.scrollWidth>T.clientWidth+1&&'текст вбок',v.right>K.right-q&&'сайт вправо',v.bottom>K.bottom-q*.8&&'сайт ниже',v.left<t.right&&'наезд'].filter(Boolean),res:(v.width/q).toFixed(0)+'x'+(v.height/q).toFixed(0),page:f.offsetWidth+'x'+f.offsetHeight}})`);
  console.log(n, m.map((x) => [x.z, x.res, x.bad.join('+') || 'ок'].join(' ')).join(' | '), m[0].page);
}
c.close(); process.exit(0);
