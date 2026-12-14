// Проверка примеров заданий компилятора JavaScript (14.12.2026): node tools/jskomp/check.mjs [NN,NN|all] [--txt файл]
// Каждая страница (uz, ru, en) запускается в настоящем Chrome с консолью public/kompilyator/js/_konsol.js в режиме «slide»,
// выполняются действия demo.json, собираются вывод консоли, ошибки и текст страницы.
// Ещё проверяется, что в коде только пройденное к теме (FEATURES: с какой темы можно).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launchChrome, openPage } from '../qa/lesson-team/lib/chrome.mjs';
import { TASKS } from './tasks.mjs';
import { pageHtml, demoOf } from './build.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SHIM = fs.readFileSync(path.join(ROOT, 'public/kompilyator/js/_konsol.js'), 'utf8');
const args = process.argv.slice(2);
const pick = args[0] && !args[0].startsWith('--') && args[0] !== 'all' ? new Set(args[0].split(',').map(Number)) : null;
const txtAt = args.indexOf('--txt');
const LANGS = ['uz', 'ru', 'en'];

// С какой темы можно: [регулярное выражение по коду JS, тема]. 99 — в курсе нет.
const FEATURES = [
  [/\bconsole\.log\b/, 1], [/\blet\b/, 3], [/\bconst\b/, 4], [/\btypeof\b/, 5],
  [/===|!==|>=|<=|\s[<>]\s/, 8], [/\bif\s*\(/, 9], [/\belse\b/, 10], [/\belse if\b/, 11], [/&&|\|\|/, 12],
  [/\bfunction\b/, 13], [/function \w+\(\w/, 14], [/\breturn\b/, 15], [/\[/, 16], [/\.length\b/, 17], [/\.(push|pop)\(/, 18],
  [/\bfor\s*\(/, 19], [/\{\s*\w+:/, 21], [/\[\w+\]\.\w/, 22], [/\bnull\b/, 23], [/querySelector\(/, 23], [/querySelectorAll\(/, 24],
  [/\.textContent\b/, 25], [/\.classList\.|\.style\./, 26], [/addEventListener\(/, 27], [/\.value\b|"input"|\bNumber\(/, 28],
  [/"change"|\.checked\b/, 29], [/"submit"|preventDefault/, 30], [/createElement\(|\.append\(/, 32], [/\.remove\(\)/, 33],
  [/\.forEach\(/, 34], [/\.find\(/, 35], [/\.filter\(/, 36], [/\.map\(/, 37], [/`/, 38], [/\bMath\./, 39],
  [/\bsetTimeout\(/, 41], [/\bsetInterval\(|\bclearInterval\(/, 42], [/event\.target/, 43],
  // Как не пишут в уроках (сверка с кодом уроков 14.12.2026): текст и значение через запятую в console.log,
  // цепочки вызовов (результат сначала кладут в коробку), шаг цикла вниз больше одного.
  [/console\.log\("[^"]*",/, 99], [/\)\.(forEach|map|filter|find|addEventListener)\(/, 99], [/i = i - [2-9]|i -= /, 99],
  [/=>|\binnerHTML\b|\binnerText\b|getElementById|\bvar\b|\bwhile\b|%|\bprompt\(|\balert\(|\bswitch\b|\.includes\(|\.toUpperCase\(/, 99],
];

const chrome = await launchChrome();
const page = await openPage(chrome.port);
await page.send('Page.enable');
await page.send('Runtime.enable');
await page.send('Page.addScriptToEvaluateOnNewDocument', { source: "window.__JSK_MODE='slide';\n" + SHIM });
const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'jskomp-'));
const out = [];
let bad = 0;
for (const task of TASKS) {
  if (pick && !pick.has(task.n)) continue;
  const js = task.page((uz) => uz).js;
  const over = FEATURES.filter(([re, k]) => k > task.n && re.test(js)).map(([re, k]) => re.source + ' (тема ' + k + ')');
  if (over.length) { bad++; out.push(`!! ${task.n}: не пройдено: ${over.join('; ')}`); }
  for (const lang of LANGS) {
    const f = path.join(tmp, task.n + '-' + lang + '.html');
    fs.writeFileSync(f, pageHtml(task, lang));
    const loaded = page.once('Page.loadEventFired', 15000);
    await page.send('Page.navigate', { url: pathToFileURL(f).href });
    await loaded;
    const r = await page.evaluate(`(() => {
      window.__demo(${JSON.stringify(demoOf(task, lang))});
      const con = document.getElementById('__con');
      const body = document.body.cloneNode(true);
      body.querySelectorAll('script, #__con').forEach((x) => x.remove());
      return { lines: window.__jskLines.map((l) => (l.err ? 'ERR ' : '') + l.text), page: body.innerText.replace(/\\n{2,}/g, '\\n').trim() };
    })()`);
    const errs = r.lines.filter((l) => l.startsWith('ERR'));
    if (errs.length) bad++;
    if (lang === 'uz' || errs.length) {
      out.push(`── ${task.n} ${lang}${errs.length ? '  !! ОШИБКА' : ''}`);
      if (task.n >= 23) out.push('  [страница] ' + r.page.split('\n').join(' | '));
      r.lines.forEach((l) => out.push('  > ' + l));
    }
  }
}
page.close(); chrome.close();
fs.rmSync(tmp, { recursive: true, force: true });
const text = out.join('\n') + '\n\n' + (bad ? 'ПРОБЛЕМ: ' + bad : 'Чисто: ошибок нет, всё пройдено к своей теме.') + '\n';
if (txtAt >= 0) fs.writeFileSync(args[txtAt + 1], text); else process.stdout.write(text);
process.exit(bad ? 1 : 0);
