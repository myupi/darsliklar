// Сборка практик курса JavaScript (09.12.2026, каркас tools/jsp/jp-kit.jsx):
//   node tools/jsp/build.mjs 01        → практика к теме 1 (lessons/javascript/01p1-chto-takoe-js.jsx)
//   node tools/jsp/build.mjs all       → все практики, у которых есть pNN.jsx
// NN — сквозной номер темы (1–42). Урок с двумя темами даёт файлы <LL>p1-<slug> и <LL>p2-<slug>,
// урок с одной темой — <LL>p-<slug> (LL — номер урока в lessons/javascript/_course.js).
// Практика = канон курса + общее (jp-base.jsx: UI, FB) + данные практики (pNN.jsx: META, PR, C) + помощники
// урока 2 + облик эталона «Редактор» (naborRedaktor → gen/) + движок tools/jsengine + каркас (jp-kit.jsx) + облик.
import { mkdirSync, writeFileSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { naborRedaktor } from '../redaktor28/nabor.mjs';
import { minLessonCss } from '../jsscreens/min-css.mjs';
import { purgeLessonCss } from '../jsscreens/purge-css.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const gen = join(here, 'gen');
mkdirSync(gen, { recursive: true });
naborRedaktor(gen);
execFileSync('node', [join(root, 'tools/jsengine/build.mjs')], { stdio: 'ignore' });

const course = (await import(pathToFileURL(join(root, 'lessons/javascript/_course.js')).href + '?t=' + Date.now())).default;
// Темы по порядку: { seq, n, k|null, slug, title }.
const themes = [];
course.lessons.filter((l) => !l.final).forEach((l) => {
  if (Array.isArray(l.parts) && l.parts.length) l.parts.forEach((pt) => themes.push({ seq: themes.length + 1, n: l.n, k: pt.k, slug: l.slug, title: pt.title }));
  else themes.push({ seq: themes.length + 1, n: l.n, k: null, slug: l.slug, title: l.title });
});
export const themeOf = (seq) => themes[seq - 1];

const arg = process.argv[2] || 'all';
const list = arg === 'all'
  ? readdirSync(here).filter((f) => /^p\d\d\.jsx$/.test(f)).map((f) => f.slice(1, 3))
  : arg.split(',').map((x) => String(x).padStart(2, '0'));

for (const nn of list) {
  const th = themeOf(Number(nn));
  if (!th) throw new Error('Нет темы ' + nn + ' в lessons/javascript/_course.js');
  if (!existsSync(join(here, 'p' + nn + '.jsx'))) throw new Error('Нет tools/jsp/p' + nn + '.jsx');
  const ll = String(th.n).padStart(2, '0');
  // Практики про страницу (темы 23+): слои DOM движка и страница каркаса — только у них (вес остальных не растёт).
  const dom = /@jsp-dom/.test(readFileSync(join(here, 'p' + nn + '.jsx'), 'utf8'));
  const DOMN = ['', '2', '3', '4', '5', '6', '7', '8'].concat(/@jsp-dom9/.test(readFileSync(join(here, 'p' + nn + '.jsx'), 'utf8')) ? ['9', '10'] : []);
  const domJs = dom ? DOMN.map((x) => '/*@FILE:../../jsengine/dom' + x + '.part.jsx@*/').join('\n') + '\n' : '';
  const domCss = dom ? DOMN.filter((x) => x !== '9' && x !== '10').map((x) => '/*@FILE:../../jsengine/dom' + x + '.css@*/').join('\n') + '\n' : '';
  const out = join(root, 'lessons/javascript/' + ll + 'p' + (th.k || '') + '-' + th.slug + '.jsx');
  const src = `// =============================================================================
// КУРС «JavaScript» · Практика ${Number(nn)} к теме «${th.title}» (облик «Редактор»). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + практика.
// Сборка: node tools/jsp/build.mjs ${nn} → lessons/javascript/${ll}p${th.k || ''}-${th.slug}.jsx (данные — tools/jsp/p${nn}.jsx)
// =============================================================================
/*@CANON@*/
/*@FILE:../jp-base.jsx@*/

/*@FILE:../p${nn}.jsx@*/

/*@L2_HELPERS@*/

// Ключи реплик практики — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { broke: 1, why: 1, ok: 1, no: 1, drillNo: 1, msgs: 1 });
Object.assign(NOT_SPOKEN_IN, { roles: { a: 1, b: 1, c: 1, d: 1 } });

/*@FILE:b16-chrome.jsx@*/

/*@FILE:p17-skin.jsx@*/

/*@FILE:kollazh-paper-data.jsx@*/

/*@FILE:kollazh-paper.jsx@*/

/*@FILE:kollazh-kit.jsx@*/

/*@FILE:kollazh-trans.jsx@*/

/*@FILE:../../jsengine/jsengine.jsx@*/
${domJs}
/*@FILE:../jp-kit.jsx@*/
/*@FILE:../jp-max.jsx@*/
${dom ? '/*@FILE:../jp-dom.jsx@*/' : ''}

const LESSON_CSS = CANON_SCREEN_CSS + \`
/*@L2_CSS@*/
/*@FILE:kollazh.css@*/
/*@FILE:b16.css@*/
/*@FILE:p17.css@*/
/*@FILE:r28.css@*/
/*@FILE:../../cssp/cp.css@*/
/*@FILE:../../js1/j1.css@*/
/*@FILE:../../js2/j2.css@*/
/*@FILE:../../js3/j3.css@*/
/*@FILE:../../jsengine/jsengine.css@*/
${domCss}/*@FILE:../jp.css@*/
\`;
`;
  const srcPath = join(gen, 'p' + nn + '.src.jsx');
  writeFileSync(srcPath, src);
  execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), srcPath, out, 'javascript'], { stdio: 'inherit' });
  minLessonCss(out); purgeLessonCss(out);   // вес (норма 400 000 Б gzip): ужатие CSS и чистка правил чужих уроков, как в сборках уроков (11.12.2026)
}
