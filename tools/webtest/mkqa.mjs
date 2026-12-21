// Автопроверки тестов курсов HTML и CSS (16.11.2026): node tools/webtest/mkqa.mjs <html|css|bootstrap|javascript|all> [NN|all]
// JavaScript (10.12.2026): вопросы tools/webtest/javascript/tNN.jsx, NN — сквозной номер темы; файл теста — <база темы>t<K>-<slug>.
// На каждый файл lessons/<курс>/NNtK-<slug>.jsx — сценарий tools/qa/lesson-team/scenarios/<курс>-NNtK-<slug>.qa.mjs
// (адаптер basic), как у тестов «ИИ» (tools/aitest/mkqa.mjs). Нечётный K — верный ответ, чётный — неверный.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { jsTopics, courseTopics } from './js-topics.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const NAME = { html: 'HTML', css: 'CSS', bootstrap: 'Bootstrap', javascript: 'JavaScript', git: 'Git', telegram: 'Telegram', react: 'React' };
const JS_TOPICS = await jsTopics();
const GIT_TOPICS = await courseTopics('git');
const TG_TOPICS = await courseTopics('telegram');
const RX_TOPICS = await courseTopics('react');   // React (19.12.2026) — как Git   // «Telegram-бот» (16.12.2026) — как Git   // «Git и GitHub» (13.12.2026) — как JavaScript: tNN.jsx по сквозному номеру темы
const wantCourse = process.argv[2] || 'all';
const want = process.argv[3] || 'all';
for (const course of ['html', 'css', 'bootstrap', 'javascript', 'git', 'telegram', 'react'].filter((c) => wantCourse === 'all' || wantCourse === c)) {
  const dir = join(here, course);
  if (!existsSync(dir)) continue;
  const byPart = course === 'html' || course === 'css' || course === 'bootstrap';   // HTML и CSS: тесты по частям урока, pNN.jsx (см. build.mjs)
  const isJs = course === 'javascript' || course === 'git' || course === 'telegram' || course === 'react';
  const TOP = course === 'git' ? GIT_TOPICS : course === 'telegram' ? TG_TOPICS : course === 'react' ? RX_TOPICS : JS_TOPICS;
  const files = readdirSync(dir).filter((f) => (isJs ? /^t\d\d\.jsx$/ : byPart ? /^p\d\d\.jsx$/ : /^l\d\d\.jsx$/).test(f)).filter((f) => want === 'all' || f === (isJs ? 't' : byPart ? 'p' : 'l') + want.padStart(2, '0') + '.jsx');
  for (const f of files) {
    const seqNo = +f.slice(1, 3);
    const nn = isJs ? TOP.find((t) => t.seq === seqNo).base : byPart ? String(Math.ceil(seqNo / 2)).padStart(2, '0') + 'q' + (seqNo % 2 ? 1 : 2) : f.slice(1, 3);
    const src = readFileSync(join(dir, f), 'utf8');
    const slug = /const SLUG = '([^']+)'/.exec(src)[1];
    const tgt = (/target: '([^']+)'/.exec(src) || [])[1];
    const qs = [...src.matchAll(/^\s*\{ id: '([^']+)'.*?correct: (\d)/gm)].map((m) => ({ id: m[1], correct: +m[2] }));
    qs.forEach((q, i) => {
      const k = i + 1, good = k % 2 === 1, pick = good ? q.correct : (q.correct + 1) % 4;
      const out = `// Сценарий проверки теста ${k}/${qs.length} к ${isJs ? "теме " + seqNo : "уроку " + (byPart ? seqNo : +nn)} курса ${NAME[course]} lessons/${course}/${nn}t${k}-${slug}.jsx.
// Собрано: node tools/webtest/mkqa.mjs ${course} ${byPart || isJs ? String(seqNo).padStart(2, '0') : nn} — вручную не править. ${good ? 'Верный ответ.' : 'Неверный ответ (одна попытка).'}
const AF = Object.getPrototypeOf(async function () {}).constructor;
const step = (name, body, shot) => ({ name, shot: shot === undefined ? name.split(':')[0] + '-done' : shot, run: new AF('qa', body) });
const STEPS = [
  step('вопрос: выбор и «Tekshirish»', \`
    await qa.waitFor(() => qa.q('.aq-opt[data-v="${pick}"]'), 30000, 'варианты');
    qa.expect(!!qa.q('.quiz-shell-check:disabled'), '«Tekshirish» платформы закрыта до выбора');
    await qa.click('.aq-opt[data-v="${pick}"]', 'вариант ${'ABCD'[pick]}');
    await qa.waitFor(() => qa.q('.quiz-shell-check:not(:disabled)'), 5000, '«Tekshirish» открылась (onReady)');
    qa.expect(!qa.qa('.aq button').some((b) => !b.matches('.aq-opt, .wq-maxbtn') && !b.closest('.aq-doc')), 'своей кнопки у теста нет');
    await qa.click('.quiz-shell-check', 'Tekshirish');
    await qa.waitFor(() => qa.q('.aq-fb'), 5000, 'ответ засчитан');
    ${good
      ? `qa.expect(!!qa.q('.aq-fb.is-ok') && !!qa.q('.aq-opt[data-v="${pick}"].is-ok'), '«Barakalla!», вариант зелёный');`
      : `qa.expect(!!qa.q('.aq-fb.is-bad') && !!qa.q('.aq-opt[data-v="${pick}"].is-bad'), '«Maslahat», выбранный — красный');
    qa.expect(!qa.q('.aq-opt.is-ok'), 'верный вариант не раскрыт');`}
    qa.expect(qa.qa('.aq-opt:not(:disabled)').length === 0, 'вторая попытка невозможна');\`),
  step('завершение один раз', \`
    await qa.waitFor(() => qa.q('.quiz-shell-next'), 5000, '«Keyingisi» платформы'); await qa.click('.quiz-shell-next', 'Keyingisi');
    await qa.waitFor(() => qa.finished().length >= 1, 10000, 'onFinished'); await qa.sleep(800);
    qa.expect(qa.finished().length === 1, 'onFinished ровно один раз');
    const pl = qa.payload();
    qa.expect(pl && pl.meta && pl.meta.target === '${byPart || isJs ? tgt : course + '-' + nn}' && pl.meta.ptype === '${NAME[course]}' && pl.correct === ${good} && pl.test && pl.test.score === ${good ? 1 : 0} && pl.test.max === 1, 'оценка в payload', { pl });\`, null)
];
export default {
  title: 'Тест ${k}/${qs.length} к ${isJs ? "теме " + seqNo : "уроку " + (byPart ? seqNo : +nn)} курса ${NAME[course]}', file: '${course}/${nn}t${k}-${slug}', adapter: 'basic', langs: ['uz'],
  size: process.env.QA_SIZE || '375x740', voice: 'fast', expectFinish: true,
  data: { ru: {}, uz: {}, en: {} }, steps: STEPS, flows: []
};
`;
      const path = join(root, 'tools/qa/lesson-team/scenarios', `${course}-${nn}t${k}-${slug}.qa.mjs`);
      writeFileSync(path, out);
      console.log('Записан', path.replace(root + '/', ''));
    });
  }
}
