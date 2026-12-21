// Сборка файла урока из исходника: канон курса дословно + урок ниже пометки «УРОК».
//
//   node .claude/skills/novyy-urok/scripts/sobrat.mjs <исходник.jsx> <урок.jsx> [курс]
//
//   курс — папка канона canon/<курс>/canon-v1.jsx, по умолчанию html.
//
// Метки в исходнике (каждая — ровно один раз, кроме FILE):
//   /*@CANON@*/       — здесь встаёт канон и сразу за ним пометка «УРОК».
//                       Всё, что выше метки, — шапка файла (3–4 строки комментария,
//                       как в уроке 2). Без метки канон встаёт в начало файла.
//   /*@L2_HELPERS@*/  — общие помощники курса HTML из урока 2: от «ТЕГИ ВСЛУХ»
//                       до «Артефакт урока для payload» (TAG_SAY, spokenHtml, SPOKEN,
//                       heroLines, SpokenTags, TAGC, модель блоков, Tag, Tok, Src,
//                       Page, MiniBrowser, Wire, DemoHand, лесенка, SegToggle,
//                       InlineInput, Work, useRec, useShake, Inspector, набор тега,
//                       WordLine, LevelRow, GoalCard). Части, завязанные на данные
//                       урока 2 (roboDoc, MarkBtns), вырезаются.
//   /*@L2_CSS@*/      — CSS урока 2 (содержимое его LESSON_CSS без CANON_SCREEN_CSS).
//                       Ставить ВНУТРИ шаблонной строки своего LESSON_CSS.
//   /*@FILE:путь@*/   — вставить файл (путь от папки исходника), например свой CSS.
//
// Помощники и CSS берутся из урока 2 по уникальным якорям, а не по номерам строк:
// если якорь не найден или встречается дважды, сборка останавливается.
// Результат — обычный цельный файл урока; дальше его можно править напрямую.

import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { addSayVoice } from '../../../../tools/say-voice.mjs';

const [srcArg, outArg, course = 'html'] = process.argv.slice(2);
if (!srcArg || !outArg) {
  console.log('Использование: node sobrat.mjs <исходник.jsx> <урок.jsx> [курс]');
  process.exit(1);
}
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');
const read = (p) => readFileSync(p, 'utf8');
const MARK = '// ==============================  У Р О К  =====================================';

const once = (hay, needle, label) => {
  const i = hay.indexOf(needle);
  if (i < 0) throw new Error(`Не найден якорь «${label}»`);
  if (hay.indexOf(needle, i + 1) >= 0) throw new Error(`Якорь «${label}» встречается больше одного раза`);
  return i;
};
const cut = (hay, a, b, label) => {
  const i = once(hay, a, label + ': начало');
  const j = hay.indexOf(b, i + a.length);
  if (j < 0) throw new Error(`Не найден конец «${label}»`);
  return hay.slice(i, j);
};

const canon = read(`${root}/canon/${course}/canon-v1.jsx`).replace(/\n+$/, '');
let src = read(resolve(srcArg));
const srcDir = dirname(resolve(srcArg));

const put = (mark, text) => {
  if (src.indexOf(mark) < 0) return false;
  once(src, mark, mark);
  src = src.replace(mark, () => text);
  return true;
};

if (src.indexOf('/*@L2_HELPERS@*/') >= 0 || src.indexOf('/*@L2_CSS@*/') >= 0) {
  // С 22.10.2026 урок 2 переделан в бумажный стиль; помощники берутся из замороженной
  // копии прежнего урока 2 («робофутбол») — tools/l2-helpers/urok2-robofutbol.jsx.
  const l2 = read(`${root}/tools/l2-helpers/urok2-robofutbol.jsx`);
  const helpers = cut(l2, '// ─────────────────────────────────────────────────────────────────────────────\n// ТЕГИ ВСЛУХ',
    '// Артефакт урока для payload', 'помощники урока 2')
    .replace(cut(l2, '// Страница Коди о робофутболе', '// Предложения блока', 'roboDoc'), '')
    .replace(cut(l2, '// Кнопки тегов выделения', '// Кнопки уровня заголовка', 'MarkBtns'), '')
    .trim();
  const cssStart = 'const LESSON_CSS = CANON_SCREEN_CSS + `\n';
  const css = cut(l2, cssStart, '\n`;', 'CSS урока 2').slice(cssStart.length).trim();
  put('/*@L2_HELPERS@*/', helpers);
  put('/*@L2_CSS@*/', css);
}
// Защита (26.11.2026, заказчик: «впредь не хочу, чтобы ввод ученика уходил в озвучку»): в исходниках курсов HTML и CSS (CSS — с 29.11.2026) каждый
// плейсхолдер {имя} озвучиваемой строки либо в метках U+2063…U+2064 (слово ученика), либо записан в реестр безопасных
// tools/say-hide-safe/*.json (правильный ответ, выбор из набора). Иначе сборка падает. См. tools/say-hide-guard.mjs.
if (course === 'html' || course === 'css') {
  const incl = [...src.matchAll(/\/\*@FILE:([^@]+)@\*\//g)].map((m) => resolve(srcDir, m[1].trim()));
  const { checkSources } = await import(new URL('../../../../tools/say-hide-guard.mjs', import.meta.url).href);
  const bad = checkSources([resolve(srcArg), ...incl, join(root, 'tools/l2-helpers/urok2-robofutbol.jsx'), join(root, 'tools/redaktor28/r28-skin.jsx')]);
  if (bad.length) throw new Error('Ввод ученика может попасть в озвучку:\n' + bad.join('\n'));
}
src = src.replace(/\/\*@FILE:([^@]+)@\*\//g, (m, p) => read(resolve(srcDir, p.trim())).trim());

let out;
if (src.indexOf('/*@CANON@*/') >= 0) {
  const at = once(src, '/*@CANON@*/', 'CANON');
  out = src.slice(0, at) + canon + '\n' + MARK + src.slice(at + '/*@CANON@*/'.length);
} else {
  out = canon + '\n' + MARK + '\n' + src;
}

// Проверки результата.
const left = out.match(/\/\*@[A-Z0-9_]+(:[^@]*)?@\*\//g);
if (left) throw new Error('Остались метки: ' + left.join(', '));
const cAt = once(out, canon, 'канон в результате');
if (out.indexOf('==  У Р О К  ==', cAt + canon.length) < 0) throw new Error('Пометка «УРОК» не после канона');
const lesson = out.slice(cAt + canon.length);
// Ниже канона можно только импорт из '@lesson/runtime' (14.11.2026: хуки платформы, которых нет в импорте
// канона, — useLessonPerf, useResources; урок 1 HTML под CRM, tools/redaktor28/r28-lms.jsx).
const imports = (lesson.match(/^\s*import .+$/gm) || []).filter((l) => !/from ['"]@lesson\/runtime['"];?\s*$/.test(l));
if (imports.length) throw new Error('Импорты ниже канона запрещены: ' + imports.join(' | '));
// Кроме react — только '@lesson/runtime' (подготовленная озвучка платформы в каноне, 13.11.2026).
if (/from ['"](?!react['"]|@lesson\/runtime['"])/.test(out.replace(/^import React[^\n]*$/m, ''))) throw new Error('Есть импорт не из react / @lesson/runtime');
if ((out.match(/export default /g) || []).length !== 1) throw new Error('Нужен ровно один export default');

// 10.12.2026 (контракт ZIP v2): разборы со скрытым словом ученика — в том виде, в каком звучат (tools/say-voice.mjs).
writeFileSync(resolve(outArg), addSayVoice(out));
// Шрифт Inter — ресурсы урока для CRM (15.11.2026; канон грузит их по ключу, useLmsPlatform → loadFont):
// lessons/<курс>/assets/<урок>/<ключ>.woff2 — их загружают в CRM вместе с уроком (блок WOFF2).
{
  const m = /lessons\/(html|css|ai|bootstrap|tilda|javascript|git|react|telegram)\/(\d\d(?:p\d?|q\d)?-[^/]+)\.jsx$/.exec(resolve(outArg));   // bootstrap — 19.11.2026; части урока q1/q2, tilda — 25.11.2026; части практики p1/p2 — 27.11.2026
  if (m && out.indexOf('const LMS_FONTS = [') >= 0) {
    const fonts = new URL('../../../../tools/redaktor28/fonts/', import.meta.url);
    const dir = resolve(dirname(resolve(outArg)), 'assets', m[2]);
    mkdirSync(dir, { recursive: true });
    for (const f of ['inter-latin-400', 'inter-latin-600', 'inter-cyrillic-400', 'inter-cyrillic-600']) {
      copyFileSync(new URL(f + '.woff2', fonts), join(dir, f.replace(/-/g, '_') + '.woff2'));
    }
  }
}
console.log(`Собран ${outArg}: ${out.split('\n').length} строк, ${Math.round(out.length / 1024)} КБ; канон ${course} дословно, пометка «УРОК» на месте.`);
// Подготовленная озвучка (13.11.2026): реплики урока на трёх языках — в LESSON_AUDIO в конце файла.
if (out.indexOf('function speechIdsOf(') >= 0 && /lessons\/(html|css|ai)\/\d\d(p)?-[^/]+\.jsx$/.test(resolve(outArg))) {
  const { applyOvoz } = await import(new URL('../../../../tools/ovoz/ovoz.mjs', import.meta.url).href);
  const r = await applyOvoz(resolve(outArg));
  console.log(`Озвучка: ${r.counts} реплик, ${r.chars} знаков (LESSON_AUDIO).`);
}
