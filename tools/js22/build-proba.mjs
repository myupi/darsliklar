// Пробная сборка нового вида урока 37 (11.12.2026): node tools/js22/build-proba.mjs → lessons/test/91-js37-proba.jsx
// Отличие от урока — j22.proba.jsx и j22p.css (исходник j22p.src.jsx = j22.src.jsx + эти два файла + свой lessonId и название).
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLesson } from '../jsscreens/build-lesson.mjs';
const here = dirname(fileURLToPath(import.meta.url));
buildLesson(join(here, 'j22p.src.jsx'), resolve(here, '../../lessons/test/91-js37-proba.jsx'), {});
