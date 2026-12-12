// Вес уроков модуля «ИИ» (норма IT 400 000 байт gzip, 11.12.2026): из LESSON_CSS собранного урока убираются комментарии,
// пустые строки и отступы — на вид не влияет (как в уроках JS 26–27, tools/js13b/build.mjs).
import { readFileSync, writeFileSync } from 'node:fs';
export function slimCss(out) {
  const s = readFileSync(out, 'utf8');
  const head = s.indexOf('const LESSON_CSS = ');
  const a = head < 0 ? -1 : s.indexOf('`', head) + 1;
  const b = a <= 0 ? -1 : s.indexOf('\n`;', a);
  if (a <= 0 || b < 0) throw new Error('css-slim: не нашёл LESSON_CSS в ' + out);
  const css = s.slice(a, b);
  const css2 = css.replace(/\/\*[\s\S]*?\*\//g, (m) => { if (/\$\{|`/.test(m)) throw new Error('css-slim: комментарий с подстановкой: ' + m.slice(0, 60)); return ''; })
    .replace(/\n[ \t]*\n+/g, '\n').replace(/\n[ \t]+/g, '\n');
  writeFileSync(out, s.slice(0, a) + css2 + s.slice(b));
}
