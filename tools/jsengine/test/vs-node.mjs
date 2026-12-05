// Сверка с настоящим node по темам (cases.mjs): вывод (тип, текст) и ошибка (текст, номер строки).
import { E } from './load.mjs';
import { nodeRun } from './node-ref.mjs';
import { THEMES as T1 } from './cases.mjs';
import { THEMES as T2 } from './cases-strict.mjs';
const THEMES = Object.assign({}, T1, T2);
const norm = (items) => items.map((x) => x.type + '|' + x.text + (x.type === 'err' ? '|:' + x.line : '')).join('\n');
export function run() {
  return Object.keys(THEMES).map((theme) => {
    let pass = 0; const fails = [];
    THEMES[theme].forEach((cs) => {
      const cse = Array.isArray(cs) ? { code: cs } : cs;
      const tr = E.jsTrace(cse.code, 'script.js', cse.opts);
      const got = norm(tr.items);
      if (cse.inf) {
        const e = tr.items.find((x) => x.type === 'err');
        if (e && e.inf && e.why === 'loop' && tr.steps.length <= 10001) pass += 1; else fails.push({ name: cse.code.join(' ⏎ '), why: 'ждали остановку бесконечного цикла, вышло:\n' + got });
        return;
      }
      // want — нарочное отличие от Chrome (записано в README): сверяем с ним, а не с node.
      const want = cse.want ? cse.want.join('\n') : norm(nodeRun(cse.code, cse.opts));
      if (want === got) pass += 1; else fails.push({ name: cse.code.join(' ⏎ '), why: 'node:\n' + want + '\nдвижок:\n' + got });
    });
    return { theme, pass, fails };
  });
}
