// Вид движка рисуется настоящим React (react-dom/server): «Память» с массивом, объектом и кадром вызова,
// консоль, «Расчёт», раскраска — без падений и с нужными частями в разметке.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { transformSync } = require('rolldown/experimental');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
export function run() {
  const src = readFileSync(new URL('../jsengine.jsx', import.meta.url), 'utf8');
  const code = transformSync('jsengine.jsx', src, { jsx: { runtime: 'classic' } }).code;
  const pre = 'const { useState, useEffect, useRef } = React; const usePick = () => (x) => (x && typeof x === "object" && x.ru != null ? x.ru : x);'
    + 'const L3 = (uz, ru, en) => ({ uz, ru, en }); const UI = { mem: L3("Xotira", "Память", "Memory"), memEmpty: L3("", "пусто", ""), conEmpty: L3("", "", ""), unchecked: L3("", "не спрашивали", ""), truthy: L3("", "как true", ""), falsy: L3("", "как false", "") };'
    + 'const codeLine = (k, parts) => React.createElement("div", { key: k }, parts); const reduceMotion = () => true; const fillL = (x) => x;';
  // eslint-disable-next-line no-new-func
  const M = new Function('React', pre + code + '\nreturn { JE_UI, jsTrace, traceView, JsMem, JsSide, JsCalc, JsConsole, calcAt, jsL };')(React);
  const checks = [];
  const t = (name, fn) => { let ok = false; try { ok = fn(); } catch (e) { name += ' — ' + e.message; } checks.push({ name, ok }); };
  const code1 = ['function add(list, n) {', '  list.push(n);', '  return list.length;', '}', 'let bag = { items: [1], owner: "Kodi" };', 'add(bag.items, 5);'];
  const tr = M.jsTrace(code1);
  const inCall = tr.steps.findIndex((s) => s.line === 2) + 1;
  t('«Память» в вызове: объект, ячейки массива, кадр «внутри add»', () => {
    const h = renderToStaticMarkup(React.createElement(M.JsMem, { mem: tr.steps[inCall - 1].mem }));
    return h.includes('je-obj') && h.includes('je-cell') && h.includes('внутри add') && h.includes('параметр');
  });
  t('«Память» после push: изменённая ячейка горит', () => renderToStaticMarkup(React.createElement(M.JsMem, { mem: tr.steps[inCall - 1].mem })).includes('je-cell is-ch'));
  t('JsSide с ходом выполнения рисует консоль и «Память»', () => { const h = renderToStaticMarkup(React.createElement(M.JsSide, { anim: M.traceView(tr, 99999) })); return h.includes('j2-mem') && h.includes('j1-con'); });
  t('JsCalc рисует шаги вызова', () => { const st = M.calcAt(code1, tr, tr.steps.findIndex((s) => s.call) + 1); return st.length === 2 && renderToStaticMarkup(React.createElement(M.JsCalc, { steps: st, still: true })).includes('j4-calc-st'); });
  t('JsConsole: вывод массива и ошибка', () => { const r = M.jsTrace(['console.log([1, 2]);', 'x();']); const h = renderToStaticMarkup(React.createElement(M.JsConsole, { items: r.items })); return h.includes('(2) [1, 2]') && h.includes('x is not'); });
  t('массив: подпись типа из JE_UI.arrType, читаемая ячейка и ячейка-призрак', () => {
    const tr2 = M.jsTrace(['let inv = ["a", "b"];']);
    const mem = tr2.steps[0].mem;
    const h0 = renderToStaticMarkup(React.createElement(M.JsMem, { mem }));
    M.JE_UI.arrType = { uz: 'massiv', ru: 'массив', en: 'array' };
    const h1 = renderToStaticMarkup(React.createElement(M.JsMem, { mem, reads: [{ name: 'inv', i: 1 }] }));
    const h2 = renderToStaticMarkup(React.createElement(M.JsMem, { mem, reads: [{ name: 'inv', i: 5 }] }));
    delete M.JE_UI.arrType;
    return h0.includes('object · array') && h1.includes('массив') && h1.includes('je-cell is-rd') && !h1.includes('is-ghost') && h2.includes('is-ghost') && h2.includes('<i>5</i>');
  });
  t('объект: подпись типа из JE_UI.objType, читаемая пара горит, новая пара въезжает, изменённая мигает', () => {
    const tr3 = M.jsTrace(['let hero = { name: "Kodi", coins: 50 };', 'hero.coins += 10;', 'hero.level = 2;']);
    const m0 = tr3.steps[0].mem, m1 = tr3.steps[1].mem, m2 = tr3.steps[2].mem;
    const h0 = renderToStaticMarkup(React.createElement(M.JsMem, { mem: m0 }));
    M.JE_UI.objType = { uz: 'obyekt', ru: 'объект', en: 'object' };
    const h1 = renderToStaticMarkup(React.createElement(M.JsMem, { mem: m0, reads: [{ name: 'hero', i: 'coins' }] }));
    const h2 = renderToStaticMarkup(React.createElement(M.JsMem, { mem: m1 }));
    const h3 = renderToStaticMarkup(React.createElement(M.JsMem, { mem: m2 }));
    delete M.JE_UI.objType;
    return h0.includes('>object<') && h1.includes('объект') && h1.includes('je-kv is-rd') && !h0.includes('is-rd') && h2.includes('je-kv is-ch') && h3.includes('je-kv is-new') && !h3.includes('je-kv is-ch');
  });
  t('массив объектов: ячейки строкой «индекс │ пары», читаемая ячейка и пара горят, изменённая пара мигает', () => {
    const tr4 = M.jsTrace(['let team = [{ name: "Kodi", coins: 50 }, { name: "Lola", coins: 30 }];', 'team[1].coins += 20;']);
    const h1 = renderToStaticMarkup(React.createElement(M.JsMem, { mem: tr4.steps[0].mem, reads: [{ name: 'team', i: 1, k: 'name' }] }));
    const h2 = renderToStaticMarkup(React.createElement(M.JsMem, { mem: tr4.steps[1].mem }));
    const h3 = renderToStaticMarkup(React.createElement(M.JsMem, { mem: tr4.steps[0].mem, reads: [{ name: 'team', i: 2 }] }));
    const simple = renderToStaticMarkup(React.createElement(M.JsMem, { mem: M.jsTrace(['let a = [1, 2];']).steps[0].mem }));
    return h1.includes('je-arr is-objs') && h1.includes('je-cell je-ocell is-rd') && (h1.match(/je-kv is-rd/g) || []).length === 1 && h2.includes('je-kv is-ch') && !h2.includes('je-ocell is-ch') && h3.includes('is-ghost') && !simple.includes('is-objs');
  });
  t('jsL раскрашивает строку цикла', () => renderToStaticMarkup(M.jsL(1, 0, 'for (let i = 0; i < 3; i++) {')).includes('j2-kw'));
  return [{ theme: 'вид (React): «Память», консоль, «Расчёт»', pass: checks.filter((x) => x.ok).length, fails: checks.filter((x) => !x.ok).map((x) => ({ name: x.name, why: 'не прошло' })) }];
}
