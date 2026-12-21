#!/usr/bin/env node
// Все ли реплики, которые урок произнёс на прогоне QA, есть среди фраз архива.
//   node tools/zip/coverage.mjs <events.jsonl прогона> <*.phrases.json сборки>
// Реплика из прогона = текст, ушедший сервису озвучки (маркер, тег подачи, текст, U+200B). Есть фраза с тем же
// текстом — покрыта; иначе реплику режем на известные куски (как движок архива); не вышло — «нет фразы».
import { readFileSync } from 'node:fs';
const [evFile, phFile] = process.argv.slice(2);
const ev = readFileSync(evFile, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((e) => e.type === 'tts' && e.data && e.data.kind === 'service');
const ph = JSON.parse(readFileSync(phFile, 'utf8'));
const apos = (s) => s.replace(/[‘’ʻʼ]/g, "'");
const body = (t) => t.replace(/​$/, '').replace(/^\[[^\]]*\]\s*(\[[^\]]*\]\s*)?/, '');
const res = {};
for (const L of ['uz', 'ru', 'en']) {
  const texts = new Set(ph.map((p) => p[L].text));
  const keys = ph.map((p) => apos(p[L].clean));
  const seen = new Set();
  const miss = [], split = [];
  let ok = 0;
  for (const e of ev.filter((x) => x.lang === L || x.data.lang === L)) {
    const t = e.data.text;
    if (seen.has(t)) continue;
    seen.add(t);
    if (texts.has(t)) { ok += 1; continue; }
    let rest = apos(body(t)); const ids = [];
    while (rest) {
      let best = null;
      for (const k of keys) if (rest.indexOf(k) === 0 && (rest.length === k.length || rest[k.length] === ' ') && (!best || k.length > best.length)) best = k;
      if (!best) break;
      ids.push(best); rest = rest.slice(best.length).trim();
    }
    if (!rest && ids.length) split.push(t); else miss.push(t);
  }
  res[L] = { unique: seen.size, exact: ok, split: split.length, missing: miss.length };
  console.log(L, JSON.stringify(res[L]));
  for (const m of miss) console.log('   нет: ' + m.slice(0, 200));
}
