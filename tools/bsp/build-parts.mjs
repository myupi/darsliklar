// Практики модуля Bootstrap двумя частями (заказчик, 29.11.2026: «нужно теперь и практики разделить»; копия
// tools/cssp/build-parts.mjs под каркас tools/bsp). Номер практики не меняется: части — NNp1 и NNp2 рядом с целой практикой NNp
// (она остаётся как есть, в списке просмотрщика её заменяют части: practiceParts в строке плана _course.js).
//
//   node tools/bsp/build-parts.mjs <NN>[,<NN>…]|all
//     → lessons/bootstrap/<NN>p1-<slug>.jsx, <NN>p2-<slug>.jsx
//
// В каждой части 4 задания: хук → t1…t4 → вывод (6 слайдов; «ровно 7» — правило целой практики). Задания — прежние
// (по темам частей урока) и новые; всё общее — каркас tools/bsp (bp-base.jsx, bp-kit.jsx, ../cssp/cp.css, bp.css), как у целой
// практики. Данные части (вкладки, хук, задания, тексты, вывод) — файлы tools/bsp/parts/<NN>-p1.part.jsx и
// <NN>-p2.part.jsx: они меняют данные целой практики (tools/bsp/pNN.jsx) мутацией — PR.tabs.splice, PR.tasks.splice,
// Object.assign(C, …) — и вставляются в каркас перед реестром экранов. Сама pNN.jsx и bp-kit.jsx не меняются:
// сборщик правит их КОПИИ в tools/bsp/gen/ (свой lessonId и название, номер своей вкладки, реестр экранов).
//
// Конфиг tools/bsp/parts/<NN>.mjs (default export):
//   {
//     slug: 'vvedenie',                     // как у целой практики: lessons/bootstrap/<NN>p-<slug>.jsx
//     parts: [ {                            // индекс 0 → NNp1, 1 → NNp2
//       title:  { uz, ru, en },             // META.lessonTitle
//       part:   '01-p1.part.jsx',           // код части (в папке parts)
//       ownTab: -1,                         // номер вкладки «своей страницы» (имя из myName); -1 — своей страницы нет
//       screens: "{ id: 's1', code: 'HOOK', Comp: S1 }, …",   // тело массива SCREENS
//       reset:  "s1: ['s1'], t1: ['t1'], …",                  // тело объекта SCREEN_RESET
//       edits:  [[from, to, 'all'?]]        // необязательно: точные замены в каркасе (ровно одно совпадение)
//     }, {…} ]
//   }
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const gen = join(here, 'gen');
const confDir = join(here, 'parts');
mkdirSync(gen, { recursive: true });
// Общая папка gen/ каркаса (набор облика, b16-chrome с английскими словами, BS_CSS) — сборка tools/bsp/build.mjs --gen-only.
// Блокировка: общая папка gen/ — две сборки одновременно (разные практики, помощники) не должны перебивать друг друга.
const lockDir = join(here, '.build-parts.lock');
for (let i = 0; ; i += 1) {
  try { mkdirSync(lockDir); break; } catch (e) {
    if (e.code !== 'EEXIST') throw e;
    if (i > 600) throw new Error('bsp/build-parts.mjs: занят замок ' + lockDir + ' (удалите папку, если сборка не идёт)');
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1000);
  }
}
const unlock = () => { try { rmSync(lockDir, { recursive: true, force: true }); } catch (e) { /* уже снят */ } };
process.on('exit', unlock);
process.on('SIGINT', () => { unlock(); process.exit(130); });
execFileSync('node', [join(here, 'build.mjs'), '--gen-only'], { stdio: 'inherit' });

// Замена с проверкой числа совпадений: по умолчанию ровно одно; 'all' — одно и больше.
const must = (s, from, to, what, count) => {
  const n = s.split(from).length - 1;
  if (count === 'all' ? n < 1 : n !== 1) {
    throw new Error('bsp/build-parts.mjs: ' + (count === 'all' ? 'не найдено ни одного места' : 'не найдено ровно одно место (найдено ' + n + ')')
      + ' — ' + what + ' («' + String(from).slice(0, 80) + '»)');
  }
  return s.split(from).join(to);
};
const applyEdits = (s, edits, what) => (edits || []).reduce((a, [from, to, count], i) => must(a, from, to, what + ' #' + (i + 1), count), s);

const { checkSources } = await import(pathToFileURL(join(root, 'tools/say-hide-guard.mjs')).href);
const arg = process.argv[2] || 'all';
const nums = arg === 'all'
  ? readdirSync(confDir).filter((f) => /^\d\d\.mjs$/.test(f)).map((f) => f.slice(0, 2)).sort()
  : arg.split(',').map((x) => x.padStart(2, '0'));
const q = JSON.stringify;

for (const NN of nums) {
  const conf = (await import(pathToFileURL(join(confDir, NN + '.mjs')).href + '?t=' + Date.now())).default;
  // Защита «ввод ученика не в озвучку» по конфигу и файлам частей — до сборки (плейсхолдер без меток — ошибка).
  const bad = checkSources([join(confDir, NN + '.mjs'), ...conf.parts.map((P) => join(confDir, P.part))]);
  if (bad.length) { console.error(bad.join('\n')); throw new Error('bsp/build-parts.mjs: say-hide-guard — нарушений ' + bad.length); }
  const dataRaw = readFileSync(join(here, 'p' + NN + '.jsx'), 'utf8');
  const kitRaw = readFileSync(join(here, 'bp-kit.jsx'), 'utf8');
  const metaId = /lessonId: '([^']+)'/.exec(dataRaw);
  if (!metaId) throw new Error('bsp/build-parts.mjs: нет lessonId в META p' + NN + '.jsx');

  conf.parts.forEach((P, idx) => {
    const k = idx + 1;
    const out = `lessons/bootstrap/${NN}p${k}-${conf.slug}.jsx`;
    const lessonId = metaId[1].replace(/^(bootstrap-\d\dp)-/, `$1${k}-`);
    if (lessonId === metaId[1]) throw new Error('bsp/build-parts.mjs: lessonId не вида bootstrap-NNp-slug: ' + metaId[1]);

    // Данные: свой lessonId и название на трёх языках.
    let data = must(dataRaw, `lessonId: '${metaId[1]}'`, `lessonId: '${lessonId}'`, 'lessonId');
    const tm = /lessonTitle: \{[\s\S]*?\}(?=\s*\n\};)/.exec(data);
    if (!tm) throw new Error('bsp/build-parts.mjs: нет lessonTitle в META');
    data = data.replace(tm[0], () => `lessonTitle: { uz: ${q(P.title.uz)}, ru: ${q(P.title.ru)}, en: ${q(P.title.en)} }`);
    const dataName = `p${NN}k${k}-data.jsx`;
    writeFileSync(join(gen, dataName), data);

    // Каркас: свой номер вкладки, реестр экранов, код части перед реестром.
    let kit = applyEdits(kitRaw, P.edits, `часть ${k}: edits`);
    const ownTab = P.ownTab == null ? -1 : P.ownTab;
    kit = must(kit, "const name = i === 4 ? (store.get('myName')", `const name = i === ${ownTab} ? (store.get('myName')`, 'вкладка своей страницы');
    if (ownTab >= 0) kit = must(kit, 'cur={4}><BpPage full={own}', `cur={${ownTab}}><BpPage full={own}`, 'вывод: номер вкладки');
    const a = kit.indexOf('const SCREENS = [');
    const b = kit.indexOf('];', a);
    if (a < 0 || b < 0) throw new Error('bsp/build-parts.mjs: нет const SCREENS в cp-kit.jsx');
    kit = kit.slice(0, a) + 'const SCREENS = [\n  ' + P.screens + '\n' + kit.slice(b);
    kit = must(kit, /const SCREEN_RESET = \{[^\n]*\};/.exec(kit)[0], `const SCREEN_RESET = { ${P.reset} };`, 'SCREEN_RESET');
    const code = readFileSync(join(confDir, P.part), 'utf8');
    const mark = '// =============================================================================\n// РЕЕСТР И КОРЕНЬ';
    kit = must(kit, mark, `// ── Практика ${Number(NN)} частями (tools/bsp/build-parts.mjs, 29.11.2026): часть ${k}. ──\n${code.trim()}\n\n${mark}`, 'реестр');
    const kitName = `p${NN}k${k}-kit.jsx`;
    writeFileSync(join(gen, kitName), kit);

    // Исходник: тот же, что у целой практики, но с копиями данных и каркаса.
    const src = `// =============================================================================
// СГЕНЕРИРОВАНО tools/bsp/build-parts.mjs (практика ${Number(NN)} модуля Bootstrap, часть ${k}) — не править руками.
// МОДУЛЬ «Bootstrap» · Практика к уроку ${Number(NN)}, часть ${k} (облик «Редактор»). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + практика.
// =============================================================================
/*@CANON@*/
/*@FILE:../bp-base.jsx@*/

/*@FILE:bs-css.jsx@*/

/*@FILE:${dataName}@*/

/*@L2_HELPERS@*/

// Ключи реплик практики — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { broke: 1, why: 1 });
Object.assign(NOT_SPOKEN_IN, { roles: { a: 1, b: 1, c: 1, d: 1 } });

/*@FILE:b16-chrome.jsx@*/

/*@FILE:p17-skin.jsx@*/

/*@FILE:kollazh-paper-data.jsx@*/

/*@FILE:kollazh-paper.jsx@*/

/*@FILE:kollazh-kit.jsx@*/

/*@FILE:kollazh-trans.jsx@*/

/*@FILE:${kitName}@*/

/*@FILE:../../bs1/bs-max.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + \`
/*@L2_CSS@*/
/*@FILE:kollazh.css@*/
/*@FILE:b16.css@*/
/*@FILE:p17.css@*/
/*@FILE:r28.css@*/
/*@FILE:../../cssp/cp.css@*/
/*@FILE:../bp.css@*/
/*@FILE:../../bs1/bs-max.css@*/
\`;
`;
    const srcPath = join(gen, `p${NN}k${k}.src.jsx`);
    writeFileSync(srcPath, src);
    execFileSync('node', [join(root, '.claude/skills/novyy-urok/scripts/sobrat.mjs'), srcPath, join(root, out), 'bootstrap'], { stdio: 'inherit' });
    console.log('  → ' + relative(root, join(root, out)));
  });
}
