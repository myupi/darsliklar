// Ужатие строки LESSON_CSS в собранном уроке — вес (норма IT 400 000 байт gzip). Канон и код урока не трогаются.
// Убираются комментарии /* … */, отступы, пробелы у скобок, после запятых и вокруг «>», «;» перед «}», переносы после { ; } ,
// (10.12.2026; та же цепочка, что была в сборках уроков 31 и 33).
import { readFileSync, writeFileSync } from 'node:fs';
export function minLessonCss(out) {
  const s = readFileSync(out, 'utf8');
  const head = 'const LESSON_CSS = CANON_SCREEN_CSS + `';
  const a = s.indexOf(head);
  const b = a < 0 ? -1 : s.indexOf('\n`;', a);
  if (a < 0 || b < 0) throw new Error('Не нашёл строку LESSON_CSS в ' + out);
  const css = s.slice(a + head.length, b);
  const css2 = css
    .replace(/\/\*[\s\S]*?\*\//g, (m) => { if (/\$\{|`/.test(m)) throw new Error('Комментарий CSS с подстановкой — не убран: ' + m.slice(0, 60)); return ''; })
    .replace(/\n[ \t]*\n+/g, '\n').replace(/\n[ \t]+/g, '\n')
    .replace(/[ \t]*\{[ \t]*/g, '{').replace(/[ \t]*\}/g, '}').replace(/;\}/g, '}')
    .replace(/:[ \t]+/g, ':').replace(/;[ \t]+/g, ';').replace(/,[ \t]+/g, ',').replace(/[ \t]+>[ \t]+/g, '>')
    .replace(/([{};,])\n/g, '$1');
  writeFileSync(out, s.slice(0, a + head.length) + css2 + s.slice(b));
  console.log('LESSON_CSS ужат: ' + css.length + ' → ' + css2.length + ' знаков.');
}
