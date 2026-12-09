// Выгрузка курса HTML с понятными именами (заказчик, 28.11.2026: «без q, а сразу название тем… собери в архив»).
// Файлы в проекте не переименовываются (по именам <NN>q<K>…, <NN>p<K>…, <NN>q<K>t<J>… их находят просмотрщик и сборщики);
// здесь они копируются в папки по 17 темам с именами «05 Списки, ul, ol и li / 1 Урок — Списки, ul, ol и li.jsx» и упаковываются в zip.
// Запуск: node tools/eksport-html.mjs [html|css] → eksport/HTML — 17 тем.zip, eksport/CSS — 33 темы.zip
// (CSS — 30.11.2026, «точно так же css собрать»: уроки 1–16 по частям — темы 1–32, финальный урок 17 — тема 33).
// Bootstrap — 30.11.2026: уроки 1–10 по частям — темы 1–20, финальный урок 11 — тема 21.
// ИИ — 09.12.2026: 8 уроков целиком, практик нет, к урокам 1–7 по 5 тестов.
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const COURSE = process.argv[2] || 'html';
const SRC = join(ROOT, 'lessons', COURSE);
const OUT_DIR = join(ROOT, 'eksport');
const FINAL = { html: { n: 9, seq: 17, name: 'HTML — 17 тем' }, css: { n: 17, seq: 33, name: 'CSS — 33 темы' }, bootstrap: { n: 11, seq: 21, name: 'Bootstrap — 21 тема' }, ai: { n: 8, seq: 8, name: 'ИИ — 8 уроков' } }[COURSE];
if (!FINAL) throw new Error('курс: html, css, bootstrap или ai');
const NAME = FINAL.name;
const OUT = join(OUT_DIR, NAME);

const strAt = (s, i) => { const q = s[i]; let j = i + 1, out = ''; while (s[j] !== q) { if (s[j] === '\\') { out += s[j + 1]; j += 2; } else out += s[j++]; } return out; };
const field = (s, key, from = 0) => { const re = new RegExp('\\b' + key + ':\\s*([\'"`])', 'g'); re.lastIndex = from; const m = re.exec(s); return m ? strAt(s, m.index + m[0].length - 1) : null; };
const metaRu = (src) => { const i = src.indexOf('const META = {'); const j = src.indexOf('lessonTitle:', i); return field(src, 'ru', j); };
// имя файла без знаков, которые ломаются в Finder / Windows
const safe = (s) => s.replace(/[«»"]/g, '').replace(/(\S):(?=\S)/g, '$1∶').replace(/(^|\s):(?=[a-z])/g, '$1').replace(/\s*:\s*/g, ', ').replace(/[\\/?*<>|]/g, ' ').replace(/\s+/g, ' ').trim();
const pad = (n) => String(n).padStart(2, '0');

const all = readdirSync(SRC).filter((f) => f.endsWith('.jsx'));
const items = [];
for (const f of all) {
  let m;
  if (COURSE === 'ai') {   // ИИ (09.12.2026): уроки не делятся, практик нет, после урока 1–7 — 5 тестов <NN>t<K>-…
    if ((m = /^(\d\d)-/.exec(f))) items.push({ f, seq: +m[1], kind: 0 });
    else if ((m = /^(\d\d)t(\d)-/.exec(f))) items.push({ f, seq: +m[1], kind: 2, t: +m[2] });
    continue;
  }
  if ((m = /^(\d\d)q(\d)-/.exec(f))) items.push({ f, seq: 2 * (+m[1] - 1) + +m[2], kind: 0 });
  else if ((m = /^(\d\d)p(\d)-/.exec(f))) items.push({ f, seq: 2 * (+m[1] - 1) + +m[2], kind: 1 });
  else if ((m = /^(\d\d)q(\d)t(\d)-/.exec(f))) items.push({ f, seq: 2 * (+m[1] - 1) + +m[2], kind: 2, t: +m[3] });
  else if ((m = /^(\d\d)(p?)-/.exec(f)) && +m[1] === FINAL.n) items.push({ f, seq: FINAL.seq, kind: m[2] ? 1 : 0 });   // финальный урок (и практика) — целиком
}
items.sort((a, b) => a.seq - b.seq || a.kind - b.kind || (a.t || 0) - (b.t || 0));

const topic = {};   // название темы по уроку
for (const it of items) if (it.kind === 0) topic[it.seq] = safe(metaRu(readFileSync(join(SRC, it.f), 'utf8')).replace(/^Урок \d+\.\s*/, ''));

if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });
const list = [`${NAME} — какой файл чем был в проекте`, ''];
let fontsFrom = null;
for (const it of items) {
  const src = readFileSync(join(SRC, it.f), 'utf8');
  const dir = join(OUT, `${pad(it.seq)} ${topic[it.seq]}`);
  mkdirSync(dir, { recursive: true });
  let name;
  if (it.kind === 0) name = `1 Урок — ${topic[it.seq]}.jsx`;
  else if (it.kind === 1) name = `2 Практика — ${safe(metaRu(src).replace(/^Практика \d+\.\s*/, ''))}.jsx`;
  else name = `${COURSE === 'ai' ? 2 : 3} Тест ${it.t} из 5.jsx`;
  copyFileSync(join(SRC, it.f), join(dir, name));
  list.push(`${pad(it.seq)} ${topic[it.seq]} / ${name}   ←   lessons/${COURSE}/${it.f}`);
  const a = join(SRC, 'assets', it.f.replace(/\.jsx$/, ''));
  if (!fontsFrom && existsSync(a)) fontsFrom = a;
}
// шрифты Inter у всех уроков и практик одинаковые — одна папка на весь курс
const fdir = join(OUT, 'Шрифты Inter (WOFF2 для CRM)');
mkdirSync(fdir);
for (const w of readdirSync(fontsFrom)) copyFileSync(join(fontsFrom, w), join(fdir, w));
list.push('', 'Шрифты Inter (inter_latin_400/600, inter_cyrillic_400/600) у всех уроков и практик одинаковые — одна папка на весь курс.');
writeFileSync(join(OUT, 'Список файлов.txt'), list.join('\n') + '\n');

// zip с UTF-8 именами (Python zipfile ставит флаг UTF-8 — русские имена читаются и в Windows)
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
console.log(items.length, 'файлов →', zip);
