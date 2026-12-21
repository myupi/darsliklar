// Урок 2 курса «Telegram-бот» «BotFather» (15.12.2026) — две части.
//   node tools/tg2/build.mjs        → lessons/telegram/02q1-botfather.jsx и 02q2-botfather.jsx
//   node tools/tg2/build.mjs 1|2    → только одна часть
// Облик — общий набор naborRedaktor в gen/; симулятор Telegram — ../tg1/tg-kit.jsx; свои — t2a/t2b-screens.jsx, tg2.css.
// Решение — docs/resheniya-tg/urok-02/reshenie.md.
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
const parts = [['1', 't2a.src.jsx', '02q1-botfather.jsx'], ['2', 't2b.src.jsx', '02q2-botfather.jsx']].filter((x) => (!only || x[0] === only) && existsSync(join(here, x[1])));
for (const [, src, out] of parts) {
  execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), join(here, src), join(root, 'lessons/telegram', out), 'telegram'], { stdio: 'inherit' });
}
