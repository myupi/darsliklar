// Урок 1 курса «Telegram-бот» «Что такое Telegram-бот» (15.12.2026) — две части.
//   node tools/tg1/build.mjs        → lessons/telegram/01q1-chto-takoe-bot.jsx и 01q2-chto-takoe-bot.jsx
//   node tools/tg1/build.mjs 1|2    → только одна часть
// Облик — общий набор naborRedaktor в gen/; свои — tg-kit.jsx (симулятор Telegram), t1a/t1b-screens.jsx, tg1.css.
// Решение — docs/resheniya-tg/urok-01/reshenie.md.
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
const only = process.argv[2];
const parts = [['1', 't1a.src.jsx', '01q1-chto-takoe-bot.jsx'], ['2', 't1b.src.jsx', '01q2-chto-takoe-bot.jsx']].filter((x) => !only || x[0] === only);
for (const [, src, out] of parts) {
  execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, src), join(root, 'lessons/telegram', out), 'telegram'], { stdio: 'inherit' });
}
