// Темы курса JavaScript по плану lessons/javascript/_course.js (10.12.2026): сквозной номер темы 1…42 → файл теста.
// Урок с частями — две темы (<NN>q1, <NN>q2), урок одной темой — <NN>; финальный проект тестов не имеет.
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export async function jsTopics() { return courseTopics('javascript'); }
// Курс «Git и GitHub» (13.12.2026) — те же правила: темы по частям уроков, финальный проект без тестов.
export async function courseTopics(course) {
  const plan = (await import(pathToFileURL(join(root, 'lessons/' + course + '/_course.js')).href)).default;
  const out = [];
  for (const l of plan.lessons) {
    if (l.final) continue;
    const nn = String(l.n).padStart(2, '0');
    if (Array.isArray(l.parts) && l.parts.length) l.parts.forEach((pt, i) => out.push({ base: nn + 'q' + (pt.k || i + 1), slug: l.slug, title: pt.title }));
    else out.push({ base: nn, slug: l.slug, title: l.title });
  }
  return out.map((t, i) => Object.assign(t, { seq: i + 1 }));
}
