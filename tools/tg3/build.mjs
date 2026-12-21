// Урок 3 курса «Telegram-бот» «Конструктор ботов» (15.12.2026) — две части.
//   node tools/tg3/build.mjs        → lessons/telegram/03q1-konstruktor.jsx и 03q2-konstruktor.jsx
//   node tools/tg3/build.mjs 1|2    → только одна часть
// Облик — общий набор naborRedaktor в gen/; симулятор Telegram — ../tg1/tg-kit.jsx; свои — t3a/t3b-screens.jsx, tg3.css.
// Решение — docs/resheniya-tg/urok-03/reshenie.md.
import { mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { naborRedaktor } from '../redaktor28/nabor.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const gen = join(here, 'gen');
mkdirSync(gen, { recursive: true });
naborRedaktor(gen);
const only = process.argv[2];
const parts = [['1', 't3a.src.jsx', '03q1-konstruktor.jsx'], ['2', 't3b.src.jsx', '03q2-konstruktor.jsx']].filter((x) => (!only || x[0] === only) && existsSync(join(here, x[1])));
for (const [, src, out] of parts) {
  execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, src), join(root, 'lessons/telegram', out), 'telegram'], { stdio: 'inherit' });
}
