// Урок 4 курса «Telegram-бот» «Меню бота» (15.12.2026) — две части.
//   node tools/tg4/build.mjs        → lessons/telegram/04q1-menyu-bota.jsx и 04q2-menyu-bota.jsx
//   node tools/tg4/build.mjs 1|2    → только одна часть
// Облик — общий набор naborRedaktor в gen/; симулятор Telegram — ../tg1/tg-kit.jsx; свои — t4a/t4b-screens.jsx, tg4.css.
// Решение — docs/resheniya-tg/urok-04/reshenie.md.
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
const parts = [['1', 't4a.src.jsx', '04q1-menyu-bota.jsx'], ['2', 't4b.src.jsx', '04q2-menyu-bota.jsx']].filter((x) => (!only || x[0] === only) && existsSync(join(here, x[1])));
for (const [, src, out] of parts) {
  execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, src), join(root, 'lessons/telegram', out), 'telegram'], { stdio: 'inherit' });
}
