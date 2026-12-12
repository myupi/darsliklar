// Вес (норма IT 400 000 байт gzip): убрать из LESSON_CSS собранного урока правила с классами уроков JS (j<N>-…, je-…), которых
// нет в коде урока. Цепочка CSS прошлых уроков тянет правила их экранов; здесь их нет — они только весят (11.12.2026).
// Класс считается нужным, если он есть строкой в коде, или в коде есть его начало («j27-r» + номер, «j29-s» + …).
// Чистятся только правила с такими классами; облик «Редактор», канон, jz-* и прочее не трогаются.
import { readFileSync, writeFileSync } from 'node:fs';
export function purgeLessonCss(out) {
  const s = readFileSync(out, 'utf8');
  const head = 'const LESSON_CSS = CANON_SCREEN_CSS + `';
  const a = s.indexOf(head), b = a < 0 ? -1 : s.indexOf('\n`;', a);
  if (a < 0 || b < 0) throw new Error('Не нашёл строку LESSON_CSS в ' + out);
  const css = s.slice(a + head.length, b);
  const code = s.slice(0, a) + s.slice(b);
  const lits = new Set();
  for (const m of code.matchAll(/[A-Za-z][\w-]*/g)) if (m[0].length >= 3) lits.add(m[0]);   // все слова кода: поиск по кавычкам сбивался на апострофах (o'zgaradi, комментарии)
  const pre = [...lits].filter((p) => p.length >= 4);
  const memo = new Map();
  const used = (t) => {
    if (memo.has(t)) return memo.get(t);
    let ok = lits.has(t);
    if (!ok) for (const p of pre) if (t.startsWith(p) && (p.endsWith('-') || /^[-_]?[a-z0-9]{1,3}$/.test(t.slice(p.length)))) { ok = true; break; }
    memo.set(t, ok); return ok;
  };
  const isLesson = (c) => /^j\d+[a-z]?-|^je\d*-|^c\d+-/.test(c);   // c1- — правила урока 1 CSS, на которых стоят уроки JS
  const walk = (txt) => {
    let res = '', k = 0;
    while (k < txt.length) {
      const ob = txt.indexOf('{', k); if (ob < 0) { res += txt.slice(k); break; }
      const sel = txt.slice(k, ob);
      let d = 1, j = ob + 1; while (j < txt.length && d) { if (txt[j] === '{') d++; else if (txt[j] === '}') d--; j++; }
      const body = txt.slice(ob + 1, j - 1);
      if (/^\s*@(media|supports|container)/.test(sel)) { const inner = walk(body); if (inner.trim()) res += sel + '{' + inner + '}'; }
      else if (/^\s*@/.test(sel) || sel.indexOf('$') >= 0) res += sel + '{' + body + '}';   // подстановки ${…} — только в значениях; в селекторе — правило как есть
      else {
        const keep = sel.split(',').filter((p) => [...p.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]).filter(isLesson).every(used));
        if (keep.length) res += keep.join(',') + '{' + body + '}';
      }
      k = j;
    }
    return res;
  };
  const css2 = walk(css);
  writeFileSync(out, s.slice(0, a + head.length) + css2 + s.slice(b));
  console.log('LESSON_CSS почищен: ' + css.length + ' → ' + css2.length + ' знаков.');
}
