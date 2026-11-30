// Автопроверки практик модуля Bootstrap по частям (29.11.2026; копия tools/cssp/mkqa-parts.mjs): форма — как у целой практики (tools/bsp/mkqa.mjs), но 6 слайдов
// и 4 задания в каждой части, четыре вкладки (горят три — текущая не в счёт). Ответы заданий страница отдаёт в data-qa у
// .cp-work (a — ответ, s — ответ рамки в строке, d — ответ дополнительной задачи), поэтому основной путь одинаков на трёх языках.
//   node tools/bsp/mkqa-parts.mjs 01 | all   → tools/qa/lesson-team/scenarios/bootstrap-NNp1-<slug>.qa.mjs, bootstrap-NNp2-<slug>.qa.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const confDir = join(here, 'parts');
const arg = process.argv[2] || 'all';
const list = arg === 'all' ? readdirSync(confDir).filter((f) => /^\d\d\.mjs$/.test(f)).map((f) => f.slice(0, 2)).sort() : [String(arg).padStart(2, '0')];

const H = `const qd = (qa) => JSON.parse((qa.q('.cp-work') || {}).dataset ? qa.q('.cp-work').dataset.qa : '{}'); const cyr = (s) => { const t = s.replace(/[pxceaoy]/g, (m) => ({ p: 'р', x: 'х', c: 'с', e: 'е', a: 'а', o: 'о', y: 'у' })[m]); return t === s ? s + 'а' : t; }; const ED = () => (qa.q('.cp-gap textarea') ? '.cp-gap textarea' : '.cp-ta');`;

for (const nn of list) {
  const n = Number(nn);
  const conf = (await import(new URL('file://' + join(confDir, nn + '.mjs')).href + '?t=' + Date.now())).default;
  conf.parts.forEach((P, idx) => {
    const k0 = idx + 1;
    const file = `bootstrap/${nn}p${k0}-${conf.slug}`;
    const last = 4;
    const task = (k) => `  { name: 't${k}: задание ${k}', shot: 't${k}-done', run: async (qa) => {
    ${H}
    await qa.platform.next();
    await qa.platform.ready();
    await qa.waitFor(() => qa.q('.cp-ta') || qa.q('.cp-gap textarea'), 5000, 'редактор');
    qa.expect(qa.qa('.cp-tab.is-ok').length === ${k - 1}, 'горят вкладки решённых заданий');
    const d = qd(qa);
    qa.expect(!!d.s === !!qa.q('.cp-gap textarea'), 'рамка в строке — только у заданий с рамкой');
    qa.type(ED(), d.s || d.a, 'ответ');
    await qa.sleep(400);
    ${k === last && k0 === 2 ? `qa.expect(!qa.q('.cp-li') || qa.qa('.cp-li.is-ok').length === qa.qa('.cp-li').length, 'условия «готово» загорелись');` : ''}
    await qa.click('.key-go', 'Проверить');
    await qa.waitFor(() => qa.platform.nextEnabled(), 25000, 'засчитано');
    qa.expect(!!qa.q('.b-sheet.is-ok'), 'панель «Молодец!»');
  } },`;
    const flow = (k) => `    { name: 't${k}: русские буквы, пусто, три ступени, образец, дополнительная задача', start: ${k}, langs: ['ru'], steps: [{ name: 't${k}: ветки', run: async (qa) => {
      ${H}
      await qa.platform.ready();
      await qa.waitFor(() => qa.q('.cp-ta') || qa.q('.cp-gap textarea'), 5000, 'редактор');
      const d = qd(qa);
      const A = d.s || d.a;
      qa.type(ED(), cyr(A), 'русские буквы'); await qa.click('.key-go', 'Проверить');
      await qa.waitFor(() => qa.q('.b-sheet.is-err') && /EN/.test(qa.text('.b-sheet')), 3000, 'причина: русские буквы');
      qa.expect(!qa.platform.nextEnabled(), '«Дальше» закрыта');
      qa.type(ED(), '', 'пусто'); await qa.click('.key-go', 'Проверить');
      await qa.waitFor(() => /пусто/i.test(qa.text('.b-sheet')), 3000, 'причина: пусто (вторая неудача — со ступенью подсказки)');
      for (let i = 0; i < 3; i += 1) { qa.platform.hint(); await qa.sleep(350); }
      await qa.waitFor(() => qa.q('.cp-sample'), 3000, 'образец третьей ступени');
      qa.type(ED(), A, 'ответ'); await qa.click('.key-go', 'Проверить');
      if (d.d) {
        await qa.waitFor(() => /Ещё разок/.test(qa.text('.kz-ask')), 4000, 'дополнительная задача');
        qa.expect(!qa.platform.nextEnabled(), '«Дальше» ждёт дополнительную задачу');
        await qa.sleep(300);
        qa.type(ED(), d.ds || d.d, 'ответ дополнительной'); await qa.click('.key-go', 'Проверить');
      }
      await qa.waitFor(() => qa.platform.nextEnabled(), 25000, 'засчитано');
    } }] },`;
    const outro = k0 === 1 ? 'e1' : 'fin';
    const src = `// Автопроверка практики к уроку ${n}, ЧАСТЬ ${k0} lessons/${file}.jsx (каркас bsp, части: tools/bsp/build-parts.mjs, 29.11.2026;
// собрано tools/bsp/mkqa-parts.mjs). Основной путь: 6 слайдов действиями ученика — сбой, четыре задания (ответы — из
// data-qa страницы; в заданиях с рамкой — в рамку строки), вывод; onFinished один раз${k0 === 1 ? ', артефакт — страница заданий (t4)' : ', артефакт — своя страница'}.
// Ветки на каждом задании: русские буквы → причина, пусто → причина и ступень подсказки, лампочка до образца,
// дополнительная задача; «Назад» хранит код.

const STEPS = [
  { name: 's1: сбой — стили пропали, вкладки гаснут', shot: 's1-done', run: async (qa) => {
    await qa.platform.ready();
    qa.expect(qa.qa('.cp-tab.is-ok').length === 3, 'до сбоя вкладки горят');
    await qa.click('.cp-refresh', 'Обновить');
    await qa.waitFor(() => qa.qa('.cp-tab.is-off').length === 3, 5000, 'вкладки погасли');
    await qa.waitFor(() => qa.platform.nextEnabled(), 60000, 'рассказано');
  } },
${[1, 2, 3, 4].map(task).join('\n')}
  { name: '${outro}: вывод', shot: '${outro}-done', run: async (qa) => {
    await qa.platform.next();
    await qa.waitFor(() => qa.platform.nextEnabled(), 90000, '«Завершить практику»');
    qa.expect(qa.qa('.cp-tab.is-ok').length === 3 && !qa.q('.cp-fav.is-off'), 'все четыре вкладки горят');
  } },
  { name: '${outro}: завершение один раз', run: async (qa) => {
    await qa.platform.next();
    await qa.waitFor(() => qa.finished().length >= 1, 10000, 'onFinished');
    await qa.sleep(1200);
    qa.expect(qa.finished().length === 1, 'onFinished ровно один раз');
    const a = (qa.payload() || {}).artifact;
    qa.expect(!!a && a.type === 'bootstrap-page' && /bootstrap\.min\.css/.test(a.html) && /<body>[\\s\\S]*class="/.test(a.html), 'артефакт — своя страница ученика на Bootstrap', { a });
  } }
];
export default {
  title: 'Практика к уроку ${n} модуля Bootstrap, часть ${k0} (каркас bsp)',
  file: '${file}',
  adapter: 'canon-html',
  langs: ['ru'],
  size: process.env.QA_SIZE || '1280x720',
  voice: 'fast',
  screens: 6,
  inputScreens: [2, 3, 4, 5],
  expectFinish: true,
  data: { ru: {}, uz: {}, en: {} },
  steps: STEPS,
  flows: [
${[1, 2, 3, 4].map(flow).join('\n')}
    { name: '«Назад» хранит код и карту', start: 1, langs: ['ru'], steps: [{ name: 'назад', run: async (qa) => {
      ${H}
      await qa.platform.ready();
      const d1 = qd(qa);
      qa.type(ED(), d1.s || d1.a, 'ответ т1'); await qa.click('.key-go', 'Проверить');
      await qa.waitFor(() => qa.platform.nextEnabled(), 25000, 'т1 засчитано');
      await qa.platform.next(); await qa.platform.ready();
      await qa.waitFor(() => qa.q('.cp-ta') || qa.q('.cp-gap textarea'), 5000, 'редактор т2');
      qa.type(ED(), 'alert the', 'начало записи'); await qa.sleep(300);
      qa.platform.back(); await qa.sleep(1500); await qa.platform.ready();
      await qa.platform.next(); await qa.platform.ready();
      await qa.waitFor(() => qa.q('.cp-ta') || qa.q('.cp-gap textarea'), 5000, 'редактор т2 снова');
      qa.expect(/alert the/.test(qa.q(ED()).value), 'запись на месте после «Назад»');
      qa.expect(qa.qa('.cp-tab.is-ok').length === 1, 'первая вкладка по-прежнему горит');
    } }] }
  ]
};
`;
    writeFileSync(join(root, 'tools/qa/lesson-team/scenarios/bootstrap-' + nn + 'p' + k0 + '-' + conf.slug + '.qa.mjs'), src);
    console.log('bootstrap-' + nn + 'p' + k0 + '-' + conf.slug + '.qa.mjs');
  });
}
