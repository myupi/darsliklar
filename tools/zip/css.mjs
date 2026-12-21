// Стили урока для ZIP v2 (контракт Junior, раздел 3.4): каждый селектор начинается с [data-lesson-root].
// Атрибут стоит на корневом элементе урока (div.lesson-root). Что было у html / body / :root — теперь у него;
// классы, которые урок ставит на корень (lesson-root, is-paused, is-kbd — его урок раньше ставил на <html>),
// пишутся вплотную: [data-lesson-root].is-kbd .x. Кадры @keyframes не трогаются.
//   scopeCss(css, { rootClasses }) → { css, siblings: [селекторы с + или ~], rules }
import postcss from 'postcss';

const ROOT = '[data-lesson-root]';

// Разбор верхнего уровня селектора: первый «составной» кусок и остаток (с учётом скобок, кавычек и [ ]).
function firstCompound(sel) {
  let depth = 0, q = null;
  for (let i = 0; i < sel.length; i += 1) {
    const c = sel[i];
    if (q) { if (c === '\\') i += 1; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'") { q = c; continue; }
    if (c === '(' || c === '[') depth += 1;
    else if (c === ')' || c === ']') depth -= 1;
    else if (depth === 0 && (c === ' ' || c === '>' || c === '+' || c === '~' || c === '\n' || c === '\t')) return [sel.slice(0, i), sel.slice(i)];
  }
  return [sel, ''];
}
// Есть ли + или ~ как комбинатор (вне кавычек и [ ]; внутри :is()/:has() — тоже считаем).
function hasSibling(sel) {
  let q = null, br = 0;
  for (let i = 0; i < sel.length; i += 1) {
    const c = sel[i];
    if (q) { if (c === '\\') i += 1; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'") { q = c; continue; }
    if (c === '[') br += 1; else if (c === ']') br -= 1;
    else if (br === 0 && (c === '+' || c === '~')) {
      // «+» внутри :nth-child(2n+1) — не комбинатор
      const before = sel.slice(0, i);
      const open = before.lastIndexOf('(');
      if (open >= 0 && before.indexOf(')', open) < 0 && /:nth-[a-z-]+\($/.test(before.slice(0, open + 1))) continue;
      return true;
    }
  }
  return false;
}

export function scopeSelector(sel, rootClasses) {
  let s = sel.trim();
  if (!s) return s;
  if (s.startsWith(ROOT)) return s;
  let [head, rest] = firstCompound(s);
  // html / body / :root (и их сочетания с классами) — сам корень урока.
  const m = /^(html|body|:root)((?:[.:#[][\s\S]*)?)$/i.exec(head);
  if (m) {
    const extra = m[2] || '';
    if (!rest && /^\s*$/.test(extra)) return ROOT;
    if (/^(html|body)$/i.test(head) && /^\s+(body)\b/i.test(rest)) { rest = rest.replace(/^\s+body\b/i, ''); }
    return ROOT + extra + rest;
  }
  if (head === '*' || head.startsWith('*:') || head.startsWith('*::')) return ROOT + ' ' + s;
  const cls = (head.match(/\.[A-Za-z0-9_-]+/g) || []).map((x) => x.slice(1));
  const onlyClasses = /^(\.[A-Za-z0-9_-]+|:[a-z-]+(\([^)]*\))?)+$/.test(head);
  if (onlyClasses && cls.length && cls.some((c) => rootClasses.includes(c))) {
    // Корневой класс в начале: .lesson-root.is-paused .x → [data-lesson-root].lesson-root.is-paused .x
    if (cls.every((c) => rootClasses.includes(c))) return ROOT + s;
  }
  return ROOT + ' ' + s;
}

// Соседние селекторы (+ и ~) контракт запрещает. Замены по разметке урока (тот же смысл через :has и позицию):
//   кнопка «Назад» без экрана позади — пустой <span /> перед «Дальше» (BackBtn); строки .tr-r идут подряд и т. п.
export const SIB_FIX = [
  ['.navrow > span:empty + .btn-accent', '.navrow:has(> span:empty) > .btn-accent'],
  ['.navrow .hint-b + .btn-accent', '.navrow:has(.hint-b) .btn-accent'],
  ['.mb-label + .mb-new + .mb-win', ':has(> .mb-label):has(> .mb-new) > .mb-win'],
  ['.tr-r + .tr-r', '.tr-r:not(:first-child)'],
  ['.kz-write .tk-input:focus ~ .kz-caret', '.kz-write:has(.tk-input:focus) .kz-caret'],
  ['.kz-scene.is-tight + .kz-tray', ':has(> .kz-scene.is-tight) > .kz-tray'],
  [':has(> .kz-br + .kz-code)', ':has(> .kz-br):has(> .kz-code)'],
  [':has(> .kz-br + [class*="codecol"])', ':has(> .kz-br):has(> [class*="codecol"])']
];
export function scopeCss(css, { rootClasses = [] } = {}) {
  for (const [a, b] of SIB_FIX) css = css.split(a).join(b);
  const root = postcss.parse(css);
  const siblings = [];
  let rules = 0;
  root.walkRules((rule) => {
    const p = rule.parent;
    if (p && p.type === 'atrule' && /keyframes$/i.test(p.name)) return;
    rules += 1;
    rule.selectors = rule.selectors.map((sel) => {
      const out = scopeSelector(sel, rootClasses);
      if (hasSibling(out)) siblings.push(out);
      return out;
    });
  });
  return { css: root.toString(), siblings, rules };
}

// Проверка готового файла: каждый селектор (кроме кадров) начинается с [data-lesson-root], нет :global,
// @import и url() — только свои файлы.
export function checkCss(css) {
  const bad = [];
  const root = postcss.parse(css);
  root.walkRules((rule) => {
    const p = rule.parent;
    if (p && p.type === 'atrule' && /keyframes$/i.test(p.name)) return;
    rule.selectors.forEach((s) => {
      if (!s.trim().startsWith(ROOT)) bad.push('селектор без [data-lesson-root]: ' + s);
      if (/:global/.test(s)) bad.push(':global: ' + s);
      const after = s.trim().slice(ROOT.length);
      if (hasSibling(after)) bad.push('соседний селектор + или ~: ' + s);
    });
  });
  root.walkAtRules('import', (a) => { if (/https?:|\/\//.test(a.params)) bad.push('@import не своего файла: ' + a.params); });
  root.walkDecls((d) => {
    const m = d.value.match(/url\(([^)]*)\)/g) || [];
    m.forEach((u) => { if (/https?:|\/\/|data:/.test(u)) bad.push('url() не своего файла: ' + u.slice(0, 80)); });
  });
  return bad;
}
