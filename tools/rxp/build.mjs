// Сборка практик курса React (21.12.2026, каркас tools/rxp/rp-kit.jsx):
//   node tools/rxp/build.mjs 03        → практика к теме 3 (lessons/react/02p-jsx.jsx)
//   node tools/rxp/build.mjs all       → все практики, у которых есть pNN.jsx
// NN — сквозной номер темы (1–29; тема 30 — финальный проект, практики нет). Урок 1 с двумя частями даёт файлы
// 01p1-<slug> и 01p2-<slug>, остальные уроки — <LL>p-<slug> (LL — номер урока в lessons/react/_course.js).
// Практика = канон курса + общее (rp-base.jsx: UI, FB) + данные практики (pNN.jsx: META, PR, C) + помощники урока 2 +
// облик эталона «Редактор» (naborRedaktor → gen/) + движок курса tools/rxengine + каркас (rp-kit.jsx) + облик.
// Пометки в первой строке pNN.jsx: «@rxp-api» — учебный сервер JSONPlaceholder (темы 26–28), «@rxp-icons» — react-icons (тема 9).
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

const course = (await import(pathToFileURL(join(root, 'lessons/react/_course.js')).href + '?t=' + Date.now())).default;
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
  if (!th) throw new Error('Нет темы ' + nn + ' в lessons/react/_course.js');
  const pf = join(here, 'p' + nn + '.jsx');
  if (!existsSync(pf)) throw new Error('Нет tools/rxp/p' + nn + '.jsx');
  const head = readFileSync(pf, 'utf8').split('\n')[0];
  const api = /@rxp-api/.test(head), icons = /@rxp-icons/.test(head);
  const ll = String(th.n).padStart(2, '0');
  const out = join(root, 'lessons/react/' + ll + 'p' + (th.k || '') + '-' + th.slug + '.jsx');
  const src = `// =============================================================================
// КУРС «React» · Практика ${Number(nn)} к теме «${th.title}» (облик «Редактор»). Дети 11–14, проходят сами, курс — под ноутбук.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + практика.
// Сборка: node tools/rxp/build.mjs ${nn} → lessons/react/${ll}p${th.k || ''}-${th.slug}.jsx (данные — tools/rxp/p${nn}.jsx)
// =============================================================================
/*@CANON@*/
/*@FILE:../rp-base.jsx@*/

/*@FILE:../p${nn}.jsx@*/

/*@L2_HELPERS@*/

// Ключи реплик практики — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { broke: 1, why: 1, ok: 1, no: 1, drillNo: 1 });
Object.assign(NOT_SPOKEN_IN, { roles: { a: 1, b: 1, c: 1, d: 1 } });

/*@FILE:b16-chrome.jsx@*/

/*@FILE:p17-skin.jsx@*/

/*@FILE:kollazh-paper-data.jsx@*/

/*@FILE:kollazh-paper.jsx@*/

/*@FILE:kollazh-kit.jsx@*/

/*@FILE:kollazh-trans.jsx@*/

/*@FILE:../../jsengine/jsengine-core.jsx@*/

/*@FILE:../../rxengine/rx-engine.jsx@*/
${api ? '/*@FILE:../../rxengine/rx-api-data.part.jsx@*/\n/*@FILE:../../rxengine/rx-api.jsx@*/\n' : ''}${icons ? `/*@FILE:../../react9/r9-icons.part.jsx@*/
rxAddPkg('react-icons', { subs: { fa: { FaStar: R9_ICONS.FaStar, FaCoins: R9_ICONS.FaCoins, FaRegStar: R9_ICONS.FaRegStar }, gi: { GiBroadsword: R9_ICONS.GiBroadsword, GiCheckedShield: R9_ICONS.GiCheckedShield } }, root: ['IconContext', 'IconBase', 'GenIcon', 'DefaultContext', 'IconsManifest'] });
` : ''}
/*@FILE:../rp-kit.jsx@*/
/*@FILE:../../jsp/jp-max.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + \`
/*@L2_CSS@*/
/*@FILE:kollazh.css@*/
/*@FILE:b16.css@*/
/*@FILE:p17.css@*/
/*@FILE:r28.css@*/
/*@FILE:../../cssp/cp.css@*/
/*@FILE:../../jsp/jp.css@*/
/*@FILE:../../rxengine/rx.css@*/
${api ? '/*@FILE:../../rxengine/rx-api.css@*/\n' : ''}/*@FILE:../rp.css@*/
\`;
`;
  const srcPath = join(gen, 'p' + nn + '.src.jsx');
  writeFileSync(srcPath, src);
  execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), srcPath, out, 'react'], { stdio: 'inherit' });
  minLessonCss(out); purgeLessonCss(out);
}
