// Какие постоянные тексты L3('…', '…', '…') урок вообще может произнести.
// Урок-часть собран из целого урока: в файле лежат и экраны второй части. Ищем объявления верхнего уровня,
// достижимые из корня урока (export default) и SCREENS по ссылкам на имена, и берём L3 только из них.
// Объявление C (данные экранов) пропускается — его реплики берутся по ключам экранов урока (probe.mjs).
//   reachableL3(src) → [{ uz, ru, en, decl }]
import { parse } from '@babel/parser';
import traverseMod from '@babel/traverse';
const traverse = traverseMod.default || traverseMod;

export function reachableL3(src, { skip = ['C'] } = {}) {
  const ast = parse(src, { sourceType: 'module', plugins: ['jsx'], errorRecovery: true });
  const decls = new Map();   // имя → узел верхнего уровня
  const nodeName = new Map();
  for (const st of ast.program.body) {
    const node = st.type === 'ExportNamedDeclaration' || st.type === 'ExportDefaultDeclaration' ? st.declaration || st : st;
    if (!node) continue;
    if (node.type === 'FunctionDeclaration' && node.id) { decls.set(node.id.name, st); nodeName.set(st, node.id.name); }
    else if (node.type === 'ClassDeclaration' && node.id) { decls.set(node.id.name, st); nodeName.set(st, node.id.name); }
    else if (node.type === 'VariableDeclaration') for (const d of node.declarations) if (d.id && d.id.type === 'Identifier') { decls.set(d.id.name, st); nodeName.set(st, d.id.name); }
    if (st.type === 'ExportDefaultDeclaration') { decls.set('__default', st); }
  }
  // Ссылки каждого объявления на имена верхнего уровня.
  const refs = new Map();
  for (const st of new Set(decls.values())) {
    const set = new Set();
    traverse({ type: 'File', program: { type: 'Program', body: [st], sourceType: 'module' } }, {
      Identifier(p) { if (decls.has(p.node.name) && p.isReferencedIdentifier()) set.add(p.node.name); },
      JSXIdentifier(p) { if (decls.has(p.node.name)) set.add(p.node.name); }
    }, null, {});
    refs.set(st, set);
  }
  // Обход от корня и SCREENS.
  const seen = new Set();
  const stack = ['__default', 'SCREENS'];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n) || !decls.has(n)) continue;
    seen.add(n);
    for (const r of refs.get(decls.get(n)) || []) stack.push(r);
  }
  const live = new Set([...seen].map((n) => decls.get(n)));
  const out = [];
  const str = (a) => (a && a.type === 'StringLiteral' ? a.value : a && a.type === 'TemplateLiteral' && !a.expressions.length ? a.quasis[0].value.cooked : null);
  for (const st of live) {
    if (skip.includes(nodeName.get(st))) continue;
    traverse({ type: 'File', program: { type: 'Program', body: [st], sourceType: 'module' } }, {
      CallExpression(p) {
        const c = p.node;
        if (c.callee.type !== 'Identifier' || c.callee.name !== 'L3' || c.arguments.length < 3) return;
        const v = c.arguments.slice(0, 3).map(str);
        if (v.every((x) => typeof x === 'string')) out.push({ uz: v[0], ru: v[1], en: v[2], decl: nodeName.get(st) || '?' });
      },
      ObjectExpression(p) {
        // { uz: '…', ru: '…', en: '…' } прямо в коде
        const o = {};
        for (const pr of p.node.properties) if (pr.type === 'ObjectProperty' && pr.key && (pr.key.name || pr.key.value) && ['uz', 'ru', 'en'].includes(pr.key.name || pr.key.value)) o[pr.key.name || pr.key.value] = str(pr.value);
        if (typeof o.uz === 'string' && typeof o.ru === 'string' && typeof o.en === 'string') out.push({ uz: o.uz, ru: o.ru, en: o.en, decl: nodeName.get(st) || '?' });
      }
    }, null, {});
  }
  return { list: out, reachable: [...seen].filter((n) => n !== '__default'), total: decls.size };
}
