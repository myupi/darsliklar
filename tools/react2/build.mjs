// Урок 2 курса React «Первый проект React» (14.12.2026).
//   node tools/react2/build.mjs   → lessons/react/01q2-chto-takoe-react.jsx
// Облик — общий набор naborRedaktor (gen/); учебный терминал, дерево папок и шаблоны экранов — набор курса Git (tools/gitkit);
// свои — r2-kit.jsx (node и npm, create-vite, установщик Node.js, VS Code, страница Vite), r2-screens.jsx, r2.css.
// Решение методиста, редактора узбекского и программиста — docs/resheniya-react/urok-02.md (раунд — urok-02/).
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'r2.src.jsx'), join(root, 'lessons/react/01q2-chto-takoe-react.jsx'), 'react'], { stdio: 'inherit' });
