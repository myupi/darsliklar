// Обновлено 11.12.2026 под 11 экранов (крючок → показы и задания → быстрая проверка → детектив → свой сайт → вывод).
// Сценарий проверки урока 1 модуля «ИИ» lessons/ai/01-chto-i-zachem.jsx («Что создаём и зачем?», 11.11.2026).
// Основной путь: все 11 экранов действиями ученика (промпт в строках редактора → «Yuborish» → сайт от ИИ-симулятора),
// снимок готового состояния каждого экрана; onFinished один раз, артефакт — свой промпт. Шаги выполняются в странице:
// общие помощники — строкой H, шаги собираются через AsyncFunction (исходник «async function anonymous(qa) {…}»).
const AF = Object.getPrototypeOf(async function () {}).constructor;
const H = `
const site = () => qa.qa('.kz-br-page .title, .kz-br-page .cta, .kz-br-page .gh').map((e) => e.textContent).join(' | ');
const fill = async (i, v) => { await qa.waitFor(() => qa.qa('.a1-slot textarea')[i], 30000, 'поле ' + i); qa.type(qa.qa('.a1-slot textarea')[i], v, 'строка промпта'); };
const send = async () => { await qa.waitFor(() => qa.q('.a1-send:not(:disabled)'), 60000, '«Yuborish» нажимается'); await qa.click('.a1-send', 'Yuborish'); await qa.sleep(1800); };
const opt = async (v) => { await qa.waitFor(() => qa.q('.a1-opt[data-v="' + v + '"]:not(:disabled)'), 60000, 'вариант ' + v); await qa.click('.a1-opt[data-v="' + v + '"]', v); await qa.waitFor(() => qa.q('.a1-opt.is-ok'), 5000, 'ответ принят'); await qa.sleep(400); };
`;
const step = (name, body, shot) => ({ name, shot: shot === undefined ? name.split(':')[0] + '-done' : shot, run: new AF('qa', H + body) });
const task = (name, lines, check) => step(name, `
  await qa.platform.next(); await qa.platform.ready(30000);
  ${lines.map((v, i) => `await fill(${i}, ${JSON.stringify(v)});`).join(' ')}
  await send();
  await qa.waitFor(() => qa.platform.nextEnabled(), 60000, 'засчитано');
  ${check || ''}`);
const show = (name, check) => Object.assign(step(name, `
  await qa.platform.next(); await qa.platform.ready(30000);
  await qa.waitFor(() => qa.platform.nextEnabled(), 180000, 'показ закончен');
  await qa.sleep(1500);
  ${check || ''}`), { timeout: 300000 });   // показы в 11 экранах длиннее (два показа склеены)
// Раунды (быстрая проверка, детектив, задания-выбор) — ответ находится перебором: вариант за вариантом, пока не «верно»
// (11.12.2026: тексты раундов сменились при переделке в 11 экранов; проверяется, что каждый раунд проходится и урок доходит до конца).
const rounds = (name) => step(name, `
  await qa.platform.next(); await qa.platform.ready(30000);
  for (let n = 0; n < 60 && !qa.platform.nextEnabled(); n++) {
    await qa.waitFor(() => qa.platform.nextEnabled() || qa.q('.a1-opt:not(:disabled), .a1-pickcard:not(:disabled)'), 60000, 'варианты нажимаются');
    if (qa.platform.nextEnabled()) break;
    const b = qa.q('.a1-opt:not(:disabled), .a1-pickcard:not(:disabled)');
    const v = b.getAttribute('data-v') || b.textContent.trim().slice(0, 20);
    b.click();
    await qa.waitFor(() => qa.q('.a1-opt.is-ok, .a1-pickcard.is-ok') || b.disabled, 8000, 'ответ ' + v).catch(() => {});
    if (qa.q('.a1-opt.is-ok, .a1-pickcard.is-ok')) await qa.waitFor(() => !qa.q('.a1-opt.is-ok, .a1-pickcard.is-ok') || qa.platform.nextEnabled(), 30000, 'следующий раунд');
    await qa.sleep(300);
  }
  await qa.waitFor(() => qa.platform.nextEnabled(), 60000, 'засчитано');`);

const STEPS = [
  step('s1: промпт Коди → сайт «не о том»', `
    await qa.platform.ready();
    await qa.waitFor(() => qa.q('.a1-send:not(:disabled)'), 60000, '«Yuborish» нажимается');
    await qa.click('.a1-send', 'Yuborish');
    await qa.waitFor(() => /olami/.test(site()), 10000, 'сайт готов');
    qa.expect(/Futbol olami/.test(site()) && !qa.q('.kz-br-page .gh'), 'красивый, но общий сайт без цели', { site: site() });
    await qa.waitFor(() => qa.platform.nextEnabled(), 90000, 'рассказано');`),
  show('s2: показ «Nima?»', "qa.expect(/do'koni/.test(site()), 'в конце — сайт магазина', { site: site() });"),
  task('s3: строка «Nima?»', ["Shaxmat to'garagi sayti"], "qa.expect(/Shaxmat to'garagi/.test(site()), 'сайт кружка', { site: site() });"),
  show('s5: показ «Nega?»', "qa.expect(/Qo'ng'iroq/.test(site()), 'в конце — кнопка звонка', { site: site() });"),
  task('s6: строка «Nega?»', ["bolalar to'garakka yozilsin"], "qa.expect(/Ro'yxatdan o'tish/.test(site()), 'кнопка и форма записи', { site: site() });"),
  rounds('qz: быстрая проверка'),
  show('s9: показ «каждая строка — след»'),
  task('g1: ИИ угадал не то', ['bolalar jamoaga yozilsin'], "qa.expect(!/Buyurtma/.test(site()) && /Ro'yxatdan/.test(site()), 'догадка сменилась записью', { site: site() });"),
  rounds('det: детектив'),
  task('s14: свой сайт', ['Roblox klubimiz sayti', "o'yinchilar klubga yozilsin"]),
  step('fin: вывод', `
    await qa.platform.next();
    await qa.waitFor(() => qa.platform.nextEnabled(), 180000, '«Завершить урок»');
    qa.expect(qa.qa('.a1-pin').length >= 2, 'метки «откуда что» на своём сайте');`),
  step('fin: завершение один раз', `
    await qa.platform.next();
    await qa.waitFor(() => qa.finished().length >= 1, 10000, 'onFinished');
    await qa.sleep(1200);
    qa.expect(qa.finished().length === 1, 'onFinished ровно один раз');
    const pl = qa.payload();
    qa.expect(pl && pl.artifact && /Roblox/.test(pl.artifact.what), 'артефакт — свой промпт', { pl });`, null)
];

export default {
  title: 'Урок 1 модуля «ИИ» «Что создаём и зачем?»',
  file: 'ai/01-chto-i-zachem',
  adapter: 'canon-html',
  langs: ['uz'],
  size: process.env.QA_SIZE || '1280x720',
  voice: 'fast',
  screens: 11,
  inputScreens: [3, 5, 8, 10],
  expectFinish: true,
  data: { ru: {}, uz: {}, en: {} },
  steps: STEPS,
  flows: []
};
