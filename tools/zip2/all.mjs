// Архивы ZIP v2 всех уроков курса (заказчик, 10.12.2026: «собери все уроки html css bootstrap ai»).
// Берутся уроки и практики, которые стоят в списке курса: тесты (NNtK, NNqKtJ) — не lesson-runner, а целые уроки и
// практики, разделённые на части, в списке заменены частями — их нет.
//   node tools/zip2/all.mjs html css bootstrap ai [--par 3]
//   → zip/.work/<курс>/<урок>.zip, итог — zip/.work/itog.json и itog.txt; затем names.mjs раскладывает их с понятными именами
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const argv = process.argv.slice(2);
const pi = argv.indexOf('--par');
const par = pi >= 0 ? +argv.splice(pi, 2)[1] : 3;
const courses = argv.length ? argv : ['html', 'css', 'bootstrap', 'ai'];

function lessonsOf(course) {
  const dir = join(root, 'lessons', course);
  const plan = readFileSync(join(dir, '_course.js'), 'utf8');
  const hidden = new Set();
  for (const row of plan.split(/\{\s*n:/).slice(1)) {
    const n = +(row.match(/^\s*(\d+)/) || [])[1];
    const slug = (row.match(/slug:\s*'([^']+)'/) || [])[1];
    if (!n || !slug) continue;
    const nn = String(n).padStart(2, '0');
    if (/\bparts:\s*\[/.test(row)) hidden.add(nn + '-' + slug + '.jsx');
    if (/practiceParts:\s*\[/.test(row)) hidden.add(nn + 'p-' + slug + '.jsx');
  }
  return readdirSync(dir).filter((f) => /^\d+.*\.jsx$/.test(f) && !/^\d+(q\d)?t\d/.test(f) && !hidden.has(f)).sort()
    .map((f) => course + '/' + f.replace(/\.jsx$/, ''));
}

const jobs = courses.flatMap(lessonsOf);
console.log('уроков: ' + jobs.length + ' (' + courses.map((c) => c + ' ' + lessonsOf(c).length).join(', ') + ')');
const res = [];
let k = 0;
const run = (job) => new Promise((done) => {
  const p = spawn('node', [join(here, 'build.mjs'), job], { cwd: root });
  let out = '';
  p.stdout.on('data', (d) => { out += d; });
  p.stderr.on('data', (d) => { out += d; });
  p.on('close', (code) => {
    k += 1;
    const m = out.match(/экранов (\d+), фраз (\d+) × 3 языка \((\d+) знаков\), код (\d+) КБ/);
    const row = { job, ok: code === 0, screens: m ? +m[1] : null, phrases: m ? +m[2] : null, chars: m ? +m[3] : null, kb: m ? +m[4] : null,
      error: code === 0 ? null : out.trim().split('\n').filter((l) => /✗|Error|Не найден/.test(l)).slice(0, 6).join(' | ') || out.trim().slice(-300) };
    res.push(row);
    console.log(`[${k}/${jobs.length}] ${row.ok ? '✓' : '✗'} ${job}${row.ok ? ` · фраз ${row.phrases}` : ' · ' + row.error}`);
    done();
  });
});
const queue = jobs.slice();
await Promise.all(Array.from({ length: par }, async () => { while (queue.length) await run(queue.shift()); }));
res.sort((a, b) => a.job.localeCompare(b.job));
mkdirSync(join(root, 'zip'), { recursive: true });
writeFileSync(join(root, 'zip/.work/itog.json'), JSON.stringify(res, null, 1));
const okN = res.filter((r) => r.ok).length;
const sum = (f) => res.filter((r) => r.ok).reduce((n, r) => n + (r[f] || 0), 0);
const txt = `Архивов: ${okN} из ${res.length}; фраз всего ${sum('phrases')} × 3 языка, знаков ${sum('chars')}.\n` +
  res.filter((r) => !r.ok).map((r) => '✗ ' + r.job + ': ' + r.error).join('\n');
writeFileSync(join(root, 'zip/.work/itog.txt'), txt + '\n');
console.log(txt);
await import('./names.mjs');
