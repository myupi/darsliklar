// Проба «Что происходит внутри React» (19.12.2026) — тестовый урок.
//   node tools/rxprobe/build.mjs   → lessons/test/92-react-pod-kapotom.jsx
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
execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, 'rp.src.jsx'), join(root, 'lessons/test/92-react-pod-kapotom.jsx'), 'react'], { stdio: 'inherit' });
