// Все тесты движка: node tools/jsengine/test/run.mjs [--v] — сначала собирает jsengine.jsx.
import { execFileSync } from 'node:child_process';
execFileSync(process.execPath, [new URL('../build.mjs', import.meta.url).pathname], { stdio: 'ignore' });
const verbose = process.argv.includes('--v');
const groups = [];
groups.push(...(await import('./vs-node.mjs')).run());
{ const R = await import('./regress.mjs'); groups.push(R.run()); groups.push(R.runB()); }
groups.push(...(await import('./steps.mjs')).run());
groups.push(...(await import('./ui.mjs')).run());
let ok = 0, bad = 0;
for (const g of groups) {
  ok += g.pass; bad += g.fails.length;
  console.log((g.fails.length ? '✗ ' : '✓ ') + g.theme + ': ' + g.pass + ' из ' + (g.pass + g.fails.length));
  g.fails.slice(0, verbose ? 99 : 3).forEach((f) => console.log('   · ' + f.name + '\n     ' + f.why.replace(/\n/g, '\n     ')));
}
console.log('\nИтого: ' + ok + ' прошло, ' + bad + ' не прошло.');
process.exit(bad ? 1 : 0);
