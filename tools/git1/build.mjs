// Урок 1 курса «Git и GitHub» «Зачем Git: машина времени для сайта» (11.12.2026).
//   node tools/git1/build.mjs   → lessons/git/01q1-zachem-git.jsx
// Облик — общий набор naborRedaktor (шапка и низ CoddyCamp, Коди, панели, окно Chrome) в gen/; свои — g1-screens.jsx, g1.css.
// Решение методиста и редактора — docs/resheniya-git/urok-01/.
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { naborRedaktor } from '../redaktor28/nabor.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const gen = join(here, 'gen');
mkdirSync(gen, { recursive: true });
naborRedaktor(gen);
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'g1.src.jsx'), join(root, 'lessons/git/01q1-zachem-git.jsx'), 'git'], { stdio: 'inherit' });
