// Уроки 2–14 курса «Git и GitHub» (12.12.2026) — общий сборщик.
//   node tools/gitkit/build.mjs 02          → lessons/git/01q2-zachem-git.jsx
//   node tools/gitkit/build.mjs 02,03 | all
// Урок = тексты решения редактора (docs/resheniya-git/urok-NN/02-redaktor.md → T, tools/gitkit/texts.mjs, дословно)
//      + описание экранов tools/gitkit/lessons/uNN.jsx (META, печатные подписи, экраны на шаблонах gk-screens.jsx).
// Облик — общий набор naborRedaktor (gen/), учебный Git — gk-engine.jsx, части экрана — gk-ui.jsx, стили — gk.css (+ uNN.css, если есть).
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { naborRedaktor } from '../redaktor28/nabor.mjs';
import { textsOf } from './texts.mjs';
import { withHints } from './hints.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const gen = join(here, 'gen');
export const FILES = {
  '02': '01q2-zachem-git', '03': '02q1-pervyj-kommit', '04': '02q2-pervyj-kommit', '05': '03q1-istoriya', '06': '03q2-istoriya',
  '07': '04q1-vetki', '08': '04q2-vetki', '09': '05q1-konflikt-i-github', '10': '05q2-konflikt-i-github', '11': '06q1-pages-i-pull',
  '12': '06q2-pages-i-pull', '13': '07q1-pull-request', '14': '07q2-pull-request', '15': '08-final-proekt'
};
const arg = process.argv[2] || 'all';
const list = arg === 'all' ? Object.keys(FILES).filter((n) => existsSync(join(here, 'lessons/u' + n + '.jsx'))) : arg.split(',').map((x) => x.padStart(2, '0'));
mkdirSync(gen, { recursive: true });
naborRedaktor(gen);

for (const nn of list) {
  const T = withHints(nn, textsOf(nn));
  writeFileSync(join(gen, 't' + nn + '.part.jsx'), '// Тексты урока ' + +nn + ' — дословно из docs/resheniya-git/urok-' + nn + '/02-redaktor.md (tools/gitkit/texts.mjs).\nconst TX = ' + JSON.stringify(T, null, 1) + ';\n');
  const css = existsSync(join(here, 'lessons/u' + nn + '.css')) ? '/*@FILE:../lessons/u' + nn + '.css@*/' : '';
  const src = `// =============================================================================
// УРОК ${+nn} КУРСА «GIT И GITHUB» (собран tools/gitkit/build.mjs ${nn}; решение — docs/resheniya-git/urok-${nn}/).
// =============================================================================
/*@CANON@*/
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });
const fillL = (node, vars) => {
  const out = {};
  LANGS.forEach((l) => {
    let s = node[l] !== undefined ? node[l] : node.ru;
    Object.keys(vars || {}).forEach((k) => { const v = vars[k]; s = s.split('{' + k + '}').join(v && typeof v === 'object' ? (v[l] !== undefined ? v[l] : v.ru) : v); });
    out[l] = s;
  });
  return out;
};
/*@FILE:t${nn}.part.jsx@*/
// Глубокое слияние текстов решения с печатными подписями урока (eyebrow, ask, askDone, переводы ролей…).
const gkC = (a, b) => {
  const isL = (x) => x && typeof x === 'object' && (x.uz !== undefined || x.ru !== undefined);
  if (!b) return a;
  if (!a || isL(b) || typeof b !== 'object' || Array.isArray(b)) return b;
  const o = Object.assign({}, a);
  Object.keys(b).forEach((k) => { o[k] = gkC(a[k], b[k]); });
  return o;
};
const UI = Object.assign({
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson')
}, TX.ui || {});
/*@L2_HELPERS@*/
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, no: 1, right: 1, why: 1, twin: 1, note: 1, tip: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { a: 1, q: 1 } });
/*@FILE:b16-chrome.jsx@*/
/*@FILE:p17-skin.jsx@*/
/*@FILE:kollazh-paper-data.jsx@*/
/*@FILE:kollazh-paper.jsx@*/
/*@FILE:kollazh-kit.jsx@*/
/*@FILE:kollazh-trans.jsx@*/
// Озвучка курса Git (16.12.2026, повторная проверка): флаги команд звучат словами — «-m» → «minus m», «--oneline» → «minus minus
// oneline»; знак «->» (HEAD -> main) — одним словом «strelka / стрелка / arrow»; «cd..» — «cd, nuqta nuqta». На экране текст прежний.
const gkSayBase = spokenHtml;
// eslint-disable-next-line no-func-assign
spokenHtml = (text, lang) => {
  const mn = { uz: 'minus', ru: 'минус', en: 'minus' }[lang] || 'minus';
  const ar = { uz: 'strelka', ru: 'стрелка', en: 'arrow' }[lang] || 'arrow';
  const dd = { uz: 'nuqta nuqta', ru: 'точка точка', en: 'dot dot' }[lang] || 'dot dot';
  let t = String(text || '');
  t = t.replace(/\\s*->\\s*/g, ' ' + ar + ' ');
  t = t.replace(/\\bcd\\s*\\.\\.(?=\\s|$|[,.!?»”])/g, 'cd ' + dd);
  t = t.replace(/(^|[\\s«“"(])--([a-z][a-z-]*)/g, (all, p0, w) => p0 + mn + ' ' + mn + ' ' + w.replace(/-/g, ' '));
  t = t.replace(/(^|[\\s«“"(])-([a-z])(?![\\w-])/g, (all, p0, w) => p0 + mn + ' ' + w);
  const dt = { uz: 'nuqta', ru: 'точка', en: 'dot' }[lang] || 'dot';
  t = t.replace(/(^|[\\s«“"(])\\.git\\b/g, (all, p0) => p0 + dt + ' git');
  const sl = { uz: 'qiya chiziq', ru: 'косая черта', en: 'slash' }[lang] || 'slash';
  t = t.replace(/([A-Za-z0-9])\\/(?=[A-Za-z0-9])/g, '$1 ' + sl + ' ');
  // имена файлов и слово HTML — одинаково во всех репликах: «index nuqta eych-ti-em-el», «style nuqta css»
  const hw = lang === 'uz' ? 'eych-ti-em-el' : 'HTML';
  t = t.replace(/\\b([A-Za-z0-9_-]+)\\.(html|css|png|jpg|txt)\\b/g, (all, n, e) => n + ' ' + dt + ' ' + (e === 'html' ? hw : e));
  if (lang === 'uz') t = t.replace(/\\bhtml\\b/gi, hw);
  return gkSayBase(t, lang);
};
/*@FILE:../gk-engine.jsx@*/
/*@FILE:../gk-ui.jsx@*/
${+nn >= 10 ? '/*@FILE:../gk-hub.jsx@*/' : ''}
/*@FILE:../gk-screens.jsx@*/
// ───────────────────────────── УРОК ${+nn}: экраны ─────────────────────────────
/*@FILE:../lessons/u${nn}.jsx@*/
const SCREEN_RESET = Object.fromEntries(SCREENS.map((s) => [s.id, [s.id]]));
export default function GitLesson({ studentName, lang, ttsApiBase, ttsKey, voiceGender, studentUuid, student_uuid, onFinished, startAt, onExit }) {
  setLmsVoice(voiceGender);
  const R = useLessonRoot({
    meta: META, total: SCREENS.length, studentName, lang, ttsApiBase, ttsKey, studentUuid: studentUuid || student_uuid, onFinished, startAt, onExit,
    extraPayload: () => ({ artifact: null })
  });
  useParallax();
  const cur = SCREENS[R.i];
  const Comp = cur.Comp;
  const nextId = SCREENS[R.i + 1] && SCREENS[R.i + 1].id;
  useEffect(() => {
    if (!R.audio || !R.audio.warm) return undefined;
    const t = setTimeout(() => { R.audio.warm(heroLines(C[cur.id], R.lang).concat(heroLines(C[nextId], R.lang)).map((s) => spokenHtml(s, R.lang))); }, 700);
    return () => clearTimeout(t);
  }, [cur.id, nextId, R.lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = useKzTransition(cur.id + ':' + R.runN);
  const p = { screen: R.i, total: SCREENS.length, next: go(R.next, 1), prev: R.i > 0 ? go(R.prev, -1) : null, finish: R.finish, name: R.displayName };
  return (
    <R.Shell css={LESSON_CSS + CANON_UI_CSS}>
      <SpokenTags>{!R.done ? <Comp key={cur.id + ':' + R.runN} p={p} /> : null}</SpokenTags>
    </R.Shell>
  );
}
const LESSON_CSS = CANON_SCREEN_CSS + \`
/*@L2_CSS@*/
/*@FILE:kollazh.css@*/
/*@FILE:b16.css@*/
/*@FILE:p17.css@*/
/*@FILE:r28.css@*/
/*@FILE:../../git1/g1.css@*/
/*@FILE:../gk.css@*/
${+nn >= 10 ? '/*@FILE:../gk-hub.css@*/' : ''}
${css}
\`;
`;
  const srcPath = join(gen, 'u' + nn + '.src.jsx');
  writeFileSync(srcPath, src);
  execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), srcPath, join(root, 'lessons/git/' + FILES[nn] + '.jsx'), 'git'], { stdio: 'inherit' });
}
