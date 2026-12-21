// Выгрузка всех тестов одним архивом (заказчик, 01.12.2026: «собрать все тесты по темам по модулям в 1 архив»).
// Файлы в проекте не переименовываются — копируются в папки «1 HTML / 05 Списки, ul, ol и li / Тест 1 из 5.jsx».
// HTML, CSS, Bootstrap — тесты по частям уроков (<NN>q<K>t<J>-…), тема = сквозной номер части; «ИИ» — по урокам (<NN>t<J>-…).
// Запуск: node tools/eksport-testy.mjs → eksport/Тесты — все модули.zip
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'eksport');
const NAME = 'Тесты — все модули';
const OUT = join(OUT_DIR, NAME);
const MODULES = [
  { course: 'html', dir: '1 HTML', parts: true },
  { course: 'css', dir: '2 CSS', parts: true },
  { course: 'ai', dir: '3 ИИ', parts: false },
  { course: 'bootstrap', dir: '4 Bootstrap', parts: true },
];

const strAt = (s, i) => { const q = s[i]; let j = i + 1, out = ''; while (s[j] !== q) { if (s[j] === '\\') { out += s[j + 1]; j += 2; } else out += s[j++]; } return out; };
const field = (s, key, from = 0) => { const re = new RegExp('\\b' + key + ':\\s*([\'"`])', 'g'); re.lastIndex = from; const m = re.exec(s); return m ? strAt(s, m.index + m[0].length - 1) : null; };
const metaRu = (src) => { const i = src.indexOf('const META = {'); const j = src.indexOf('lessonTitle:', i); return field(src, 'ru', j); };
const safe = (s) => s.replace(/[«»"]/g, '').replace(/(\S):(?=\S)/g, '$1∶').replace(/(^|\s):(?=[a-z])/g, '$1').replace(/\s*:\s*/g, ', ').replace(/[\\/?*<>|]/g, ' ').replace(/\s+/g, ' ').trim();
const pad = (n) => String(n).padStart(2, '0');

if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });
const list = [`${NAME} — какой файл чем был в проекте`, ''];
let total = 0;
for (const M of MODULES) {
  const SRC = join(ROOT, 'lessons', M.course);
  const files = readdirSync(SRC).filter((f) => f.endsWith('.jsx'));
  const tests = [], topic = {};
  for (const f of files) {
    let m;
    if (M.parts) {
      if ((m = /^(\d\d)q(\d)t(\d)-/.exec(f))) tests.push({ f, seq: 2 * (+m[1] - 1) + +m[2], t: +m[3] });
      else if ((m = /^(\d\d)q(\d)-/.exec(f))) topic[2 * (+m[1] - 1) + +m[2]] = f;
    } else {
      if ((m = /^(\d\d)t(\d)-/.exec(f))) tests.push({ f, seq: +m[1], t: +m[2] });
      else if ((m = /^(\d\d)-/.exec(f))) topic[+m[1]] = f;
    }
  }
  tests.sort((a, b) => a.seq - b.seq || a.t - b.t);
  const title = (seq) => safe(metaRu(readFileSync(join(SRC, topic[seq]), 'utf8')).replace(/^(Урок|Dars)\s*\d+\.\s*/i, '').replace(/^\d+-dars\.\s*/, ''));
  list.push(`== ${M.dir} — ${tests.length} тестов ==`);
  for (const it of tests) {
    const tdir = `${pad(it.seq)} ${title(it.seq)}`;
    const dir = join(OUT, M.dir, tdir);
    mkdirSync(dir, { recursive: true });
    const name = `Тест ${it.t} из 5.jsx`;
    copyFileSync(join(SRC, it.f), join(dir, name));
    list.push(`${M.dir} / ${tdir} / ${name}   ←   lessons/${M.course}/${it.f}`);
  }
  list.push('');
  total += tests.length;
}
writeFileSync(join(OUT, 'Список файлов.txt'), list.join('\n'));

const zip = join(OUT_DIR, NAME + '.zip');
if (existsSync(zip)) rmSync(zip);
execFileSync('python3', ['-I', '-c', `
import os, sys, zipfile
root, base, out = sys.argv[1], sys.argv[2], sys.argv[3]
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for d, ds, fs in os.walk(os.path.join(root, base)):
        ds.sort()
        for f in sorted(fs):
            p = os.path.join(d, f)
            z.write(p, os.path.relpath(p, root))
`, OUT_DIR, NAME, zip]);
console.log(total, 'тестов →', zip);
