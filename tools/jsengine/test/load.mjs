// Загрузка движка в node: JSX → JS (rolldown), React и помощники урока — заглушки. Возвращает функции движка.
//   loadEngine(путь) — любой движок курса (для сверки с прежним, tools/js7/j7-engine.jsx).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const EXPORTS = ['jsTrace', 'jsRun', 'jsErr', 'jsLogs', 'memVal', 'ranLines', 'jsCalc', 'calcAt', 'lastCalc', 'condCalc', 'runSet', 'runSet2', 'sidesOf', 'withVals', 'jsParseLine', 'traceView', 'jsLex', 'jsParts', 'valShow', 'memShow'];
const stub = 'const React = { createElement: (t, p, ...c) => ({ t, p, c }), Fragment: "F" };'
  + 'const useState = (v) => [v, () => {}], useEffect = () => {}, useRef = () => ({ current: null });'
  + 'const usePick = () => (x) => (x && x.ru) || x; const L3 = (uz, ru, en) => ({ uz, ru, en });'
  + 'const UI = {}; const codeLine = () => null; const reduceMotion = () => true; const fillL = (x) => x;';
export function loadEngine(path) {
  const src = readFileSync(path, 'utf8');
  const code = transformSync('engine.jsx', src, { jsx: { runtime: 'classic' } }).code;
  const names = EXPORTS.filter((n) => new RegExp('(function|const) ' + n + '\\b').test(code));
  // eslint-disable-next-line no-new-func
  return new Function(stub + code + '\nreturn {' + names.join(',') + '};')();
}
export const E = loadEngine(new URL('../jsengine.jsx', import.meta.url));
