// Запреты платформы для кода урока (src/Lesson.jsx в архиве ZIP v2) — общие для всех курсов.
// Письмо платформы 16.12.2026: архив с Function(...), eval(...), fetch(...), XMLHttpRequest или WebSocket
// не загружается (HTTP 400). Сборщик tools/zip2/build.mjs не выпускает такой архив;
// этот скрипт проверяет уже собранные: node tools/zip2/zapret.mjs [папка или .zip …] (по умолчанию zip/.work).
import { readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export const ZIP_BANNED = [
  [/(^|[^\w$.])(new\s+)?Function\s*\(/, 'Function(...)'],
  [/(^|[^\w$.])eval\s*\(/, 'eval(...)'],
  [/(^|[^\w$.])fetch\s*\(/, 'fetch(...)'],
  [/XMLHttpRequest/, 'XMLHttpRequest'],
  [/WebSocket/, 'WebSocket'],
  [/\b(window|globalThis|self)\s*\.\s*(Function|eval|fetch)\b/, 'window.Function / eval / fetch'],
];

// Что из запретов есть в коде: [{ what, line, text }].
export function zapretOf(code) {
  const out = [];
  code.split('\n').forEach((ln, i) => {
    for (const [re, what] of ZIP_BANNED) if (re.test(ln)) out.push({ what, line: i + 1, text: ln.trim().slice(0, 120) });
  });
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const zips = [];
  const walk = (p) => {
    if (statSync(p).isDirectory()) readdirSync(p).sort().forEach((n) => walk(join(p, n)));
    else if (p.endsWith('.zip')) zips.push(p);
  };
  (args.length ? args : ['zip/.work']).forEach(walk);
  let bad = 0;
  for (const z of zips) {
    let code;
    try { code = execFileSync('unzip', ['-p', z, 'src/Lesson.jsx'], { maxBuffer: 1 << 28 }).toString(); } catch (e) { continue; }
    const hits = zapretOf(code);
    if (hits.length) { bad++; console.log('✗ ' + z); hits.slice(0, 5).forEach((h) => console.log(`    ${h.what} · строка ${h.line}: ${h.text}`)); }
  }
  console.log(`Архивов проверено: ${zips.length}, с запретами: ${bad}`);
  process.exit(bad ? 1 : 0);
}
