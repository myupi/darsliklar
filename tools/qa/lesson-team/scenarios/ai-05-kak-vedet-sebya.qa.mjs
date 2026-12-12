// Обновлено 11.12.2026 под 11 экранов (крючок → показы и задания → быстрая проверка → детектив → свой сайт → вывод).
// Сценарий проверки урока 5 модуля «ИИ» lessons/ai/05-kak-vedet-sebya.jsx («Как сайт должен вести себя?», 12.11.2026).
// Основной путь: все 11 экранов действиями ученика (промпт в строках редактора → «Yuborish» → сайт от ИИ-симулятора),
// снимок готового состояния каждого экрана; onFinished один раз, артефакт — свой промпт. Шаги выполняются в странице:
// общие помощники — строкой H, шаги собираются через AsyncFunction (исходник «async function anonymous(qa) {…}»).
const AF = Object.getPrototypeOf(async function () {}).constructor;
const H = `
const site = () => qa.qa('.kz-br-page .title, .kz-br-page .ch, .kz-br-page .bh, .kz-br-page .pr, .kz-br-page .gp').map((e) => e.textContent).join(' | ');
const bh = () => qa.qa('.kz-br-page .bh').map((e) => e.textContent).join(',');
const heroBg = () => { const h = qa.q('.kz-br-page .hero'); return h ? getComputedStyle(h).backgroundColor + ' ' + getComputedStyle(h).backgroundImage : ''; };
const pinTxt = () => qa.qa('.a1-pin').map((e) => e.textContent).join(',');
const anim = (sel) => { const e = qa.q('.kz-br-page ' + sel); return e ? getComputedStyle(e).animationName : ''; };
const tf = (sel) => { const e = qa.q('.kz-br-page ' + sel); return e ? getComputedStyle(e).transform : ''; };
const toast = () => { const e = qa.q('.kz-br-page .toast'); return e ? e.textContent : ''; };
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
  step('s1: «jonli va qiziqarli» → всё прыгает', `
    await qa.platform.ready();
    await qa.waitFor(() => qa.q('.a1-send:not(:disabled)'), 60000, '«Yuborish» нажимается');
    await qa.click('.a1-send', 'Yuborish');
    await qa.waitFor(() => /kafe/i.test(site()), 10000, 'сайт готов');
    await qa.sleep(1500);
    qa.expect(/Taxmin/.test(pinTxt()), 'метки «Taxmin»', { pins: pinTxt() });
    qa.expect(/ai5run/.test(anim('.cta')) && /ai5wob/.test(anim('.title')), 'кнопка убегает, заголовок качается', { cta: anim('.cta'), t: anim('.title') });
    await qa.waitFor(() => qa.platform.nextEnabled(), 90000, 'рассказано');`),
  show('s2: показ наведения', "qa.expect(/Qanday ishlaydi/.test(pinTxt()), 'метки «Qanday ishlaydi?»', { pins: pinTxt() }); await qa.waitFor(() => qa.q('.kz-br-page [data-hover=\"1\"]'), 15000, 'курсор навёлся');"),
  task('s3: карточки пиццерии растут', ['menyu kartochkasi ustiga sichqoncha kelganda kattalashsin'], "await qa.waitFor(() => qa.q('.kz-br-page .h0[data-hover=\"1\"]') && /matrix/.test(tf('.h0')), 15000, 'карточка выросла под мышью');"),
  show('s5: показ нажатия', "await qa.waitFor(() => qa.q('.kz-br-page .ans') || /Rahmat/.test(toast()), 20000, 'ответ после нажатия');"),
  task('s6: «Savatga qo\'shildi»', ["tugma bosilganda «Savatga qo'shildi» xabari chiqsin"], "await qa.waitFor(() => /Savatga/.test(toast()), 15000, 'сообщение после нажатия');"),
  show('s8: показ открытия страницы и телефона', "await qa.waitFor(() => qa.q('.kz-br-page .mnav') || qa.q('.kz-br-page .callbar'), 20000, 'в конце — телефонная версия');"),
  rounds('qz: быстрая проверка'),
  task('s13: два поведения', ["tugma ustiga kelganda kattalashsin, telefonda menyu ☰ tugmasiga yig'ilsin"], "await qa.waitFor(() => qa.q('.kz-br-page .mnav') || qa.q('.kz-br-page .burger, .kz-br-page .menu-btn'), 20000, 'телефонное меню');"),
  rounds('det: детектив'),
  task('s14: свой сайт', ['Roblox klubimiz sayti', "o'yinchilar klubga yozilsin", "12–14 yoshli o'quvchilar", 'rasmlar, qoidalar, aloqa', "qorong'i, neon, binafsha", "tugma ustiga kelganda kattalashsin, bosilganda «Rahmat!» xabari chiqsin"]),
  step('fin: вывод', `
    await qa.platform.next();
    await qa.waitFor(() => qa.platform.nextEnabled(), 180000, '«Завершить урок»');
    qa.expect(qa.qa('.a1-pin').length >= 1, 'метки на своём сайте');`),
  step('fin: завершение один раз', `
    await qa.platform.next();
    await qa.waitFor(() => qa.finished().length >= 1, 10000, 'onFinished');
    await qa.sleep(1200);
    qa.expect(qa.finished().length === 1, 'onFinished ровно один раз');
    const pl = qa.payload();
    qa.expect(pl && pl.artifact && /Roblox/.test(pl.artifact.what) && /kattalash/.test(pl.artifact.beh), 'артефакт — свой промпт из шести строк', { pl });`, null)
];

export default {
  title: 'Урок 5 модуля «ИИ» «Как сайт должен вести себя?»',
  file: 'ai/05-kak-vedet-sebya',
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
