// Вставляет рисунки (ikonkalar.mjs) в практики CSS: блок CP_ICONS в tools/cssp/cp-base.jsx между метками
// «// @IKONKALAR@» и «// @/IKONKALAR@». Запуск: node tools/ikonkalar/build.mjs (затем сборка практик).
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ICONS, iconUri } from './ikonkalar.mjs';
const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
// Только рисунки страниц практик CSS (остальные — для тренажёра и компилятора): лишние утяжелили бы каждую практику.
const CP_NAMES = ['raketa', 'yer', 'oy', 'yulduz', 'sayyora', 'antenna', 'yoldosh', 'nlo', 'kometa', 'kosmonavt', 'gitara', 'pianino', 'baraban', 'quloqchin', 'mikrofon', 'truba', 'popkorn', 'yurak'];
const p = join(root, 'tools/cssp/cp-base.jsx');
const s = readFileSync(p, 'utf8');
const block = '// @IKONKALAR@ — рисунки вместо эмодзи (01.12.2026); вставляет node tools/ikonkalar/build.mjs, руками не править.\n' +
  'const CP_ICONS = ' + JSON.stringify(Object.fromEntries(CP_NAMES.map((k) => [k + '.svg', iconUri(k)])), null, 0).replace(/","/g, '",\n  "') + ';\n// @/IKONKALAR@';
const re = /\/\/ @IKONKALAR@[\s\S]*?\/\/ @\/IKONKALAR@/;
writeFileSync(p, re.test(s) ? s.replace(re, () => block) : block + '\n\n' + s);
console.log('CP_ICONS:', CP_NAMES.length, 'рисунков →', p);

// Тренажёр (tools/trenajor/trenajor.jsx): тела рисунков для картинок страниц (sher.png …) — блок TR_ICONS между метками
// «// @IKONKALAR-T@» и «// @/IKONKALAR-T@».
const tp = join(root, 'tools/trenajor/trenajor.jsx');
const ts = readFileSync(tp, 'utf8');
const body = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
const tb = '// @IKONKALAR-T@ — рисунки картинок страниц вместо эмодзи (01.12.2026); вставляет node tools/ikonkalar/build.mjs.\n' +
  'const TR_ICONS = ' + JSON.stringify(Object.fromEntries(['sher', 'mushuk', 'it', 'pingvin', 'robot', 'pitsa', 'tort', 'top', 'chodir', 'tog', 'stadion', 'raketa'].map((k) => [k, body(ICONS[k])]))) + ';\n// @/IKONKALAR-T@';
const tre = /\/\/ @IKONKALAR-T@[\s\S]*?\/\/ @\/IKONKALAR-T@/;
if (!tre.test(ts)) throw new Error('trenajor.jsx: нет меток @IKONKALAR-T@');
writeFileSync(tp, ts.replace(tre, () => tb));
console.log('TR_ICONS → tools/trenajor/trenajor.jsx');

// Тесты HTML / CSS / Bootstrap (tools/webtest/web-kit.jsx): тела рисунков для картинок страниц (WQ_FILES) — блок WQ_ICONS.
const wp = join(root, 'tools/webtest/web-kit.jsx');
const ws = readFileSync(wp, 'utf8');
const wb = '// @IKONKALAR-W@ — рисунки картинок страниц вместо эмодзи (01.12.2026); вставляет node tools/ikonkalar/build.mjs.\n' +
  'const WQ_ICONS = ' + JSON.stringify(Object.fromEntries(['sher', 'mushuk', 'it', 'pingvin', 'robot', 'pitsa', 'tort', 'top', 'chodir', 'barg', 'yulduz', 'tog', 'qol', 'asbob', 'kubok', 'raketa', 'murabbiy'].map((k) => [k, body(ICONS[k])]))) + ';\n// @/IKONKALAR-W@';
const wre = /\/\/ @IKONKALAR-W@[\s\S]*?\/\/ @\/IKONKALAR-W@/;
if (!wre.test(ws)) throw new Error('web-kit.jsx: нет меток @IKONKALAR-W@');
writeFileSync(wp, ws.replace(wre, () => wb));
console.log('WQ_ICONS → tools/webtest/web-kit.jsx');


// Сайты модуля «ИИ» (09.12.2026): эмодзи → рисунки. Блок EMO_SVG / EMO_MAP между метками «// @IKONKALAR-E@» и
// «// @/IKONKALAR-E@» — в движке уроков «ИИ», наборе тестов и тренажёре (там же помощники emoSplit / emoR / emoHtml).
import { EMO_MAP } from './ikonkalar.mjs';
import { readdirSync, statSync } from 'node:fs';
// В каждый файл — только рисунки тех эмодзи, что встречаются в его исходниках (вес уроков «ИИ» близок к 400 КБ).
const EMO_RX = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}]\uFE0F?(?:\u200D[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]\uFE0F?)*/gu;
const filesOf = (d) => readdirSync(join(root, d)).map((f) => join(d, f)).filter((f) => /\.(jsx|mjs|js)$/.test(f) && statSync(join(root, f)).isFile());
const namesIn = (files) => {
  const used = new Set();
  for (const f of files) {
    const src = readFileSync(join(root, f), 'utf8').replace(/\/\/ @IKONKALAR-E@[\s\S]*?\/\/ @\/IKONKALAR-E@/, '');
    for (const m of src.match(EMO_RX) || []) { const k = m.replace(/\uFE0F/g, ''); const n = EMO_MAP[k] || EMO_MAP[k.split('\u200D')[0]]; if (n) used.add(n); }
  }
  return [...used].sort();
};
const TARGETS = {
  'tools/ai1/ai1-engine.jsx': ['tools/ai1', 'tools/ai2', 'tools/ai3', 'tools/ai4', 'tools/ai5', 'tools/ai6', 'tools/ai7', 'tools/ai8', 'tools/aiprobe', 'tools/kirish', 'tools/kirish2'].flatMap(filesOf),
  'tools/aitest/kit.jsx': filesOf('tools/aitest'),
  'tools/trenajor/trenajor.jsx': ['tools/trenajor/trenajor.jsx', ...filesOf('tools/trenajor/ai')]
};
const ere = /\/\/ @IKONKALAR-E@[\s\S]*?\/\/ @\/IKONKALAR-E@/;
for (const [f, srcs] of Object.entries(TARGETS)) {
  const names = namesIn(srcs);
  const map = Object.fromEntries(Object.entries(EMO_MAP).filter(([, n]) => !n || names.includes(n)));
  const eb = '// @IKONKALAR-E@ — рисунки вместо эмодзи сайтов «ИИ» (09.12.2026); вставляет node tools/ikonkalar/build.mjs.\n' +
    'const EMO_SVG = ' + JSON.stringify(Object.fromEntries(names.map((k) => [k, body(ICONS[k])]))) + ';\n' +
    'const EMO_MAP = ' + JSON.stringify(map) + ';\n// @/IKONKALAR-E@';
  const fp = join(root, f); const fs0 = readFileSync(fp, 'utf8');
  if (!ere.test(fs0)) throw new Error(f + ': нет меток @IKONKALAR-E@');
  writeFileSync(fp, fs0.replace(ere, () => eb));
  console.log('EMO →', f, names.length, 'рисунков');
}
