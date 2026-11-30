// =============================================================================
// ТЕСТЫ К УРОКУ 3 «Кнопки: btn-solid, btn-outline и theme-*» (часть 1 урока Bootstrap 2 «Цвета и кнопки», 30.11.2026) — 5 вопросов.
// Тема части: у кнопки два слова — стиль (btn-solid залитая, btn-outline с рамкой) и цвет (theme-*, имя по смыслу: danger —
// красный, success — зелёный…); кнопку берут на сайте в Components → Button → Variants одной строкой; btn-primary,
// btn-success — имена версии 5, кнопка голая. Цвет текста и фона (fg-*, bg-*) — часть 2, здесь их нет.
// Вопросы 1 (btn-solid), 2 (btn-primary) и 3 (btn-outline theme-primary) — прежние из l02.jsx (t1, t2, t5),
// 4 (цвет по смыслу: theme-danger) и 5 (какую строку Variants копировать) — новые.
// Верные ответы: D, A, B, C, D. Страница — честная (bs={BS_CSS}). Апостроф — ASCII «'».
// =============================================================================
const SLUG = 'cveta-i-knopki';
const b2Btn = (T) => T('Yozilish', 'Записаться', 'Sign up');
const b2More = (T) => T('Batafsil', 'Подробнее', 'More');
const b2H1 = (T, cls) => `<h1${cls ? ` class="${cls}"` : ''}>${T("Robot to'garagi", 'Кружок роботов', 'Robot club')}</h1>`;
const b2Line = (shape, t) => `<button class="${shape} theme-${t}">${t.charAt(0).toUpperCase() + t.slice(1)}</button>`;
const B2_VARIANTS = [['btn-solid', 'primary'], ['btn-solid', 'success'], ['btn-outline', 'primary'], ['btn-outline', 'success']].map(([s, t]) => b2Line(s, t));
const QS = [
  { id: 'bootstrap-02q1t1', target: 'bootstrap-02q1', ptype: 'Bootstrap', tag: 'btn-solid', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<button class="___ theme-success">\n  ${b2Btn(T)}\n</button>`} html={`<button class="btn-solid theme-success">${b2Btn(T)}</button>`} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Tugma sahifadagidek bo'lishi kerak: ichi to'la, yashil.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['btn-success', 'theme-solid', 'btn-outline', 'btn-solid'],
      ok: "To'ppa-to'g'ri! Birinchi so'z — uslub: btn-solid ichi to'la tugma beradi. Rangni esa ikkinchi so'z theme-success beradi.", hint: "Tugmaning class qismida ikkita so'z bo'ladi: uslub va rang. Rang yozilgan. Ichi to'la uslub qaysi so'z edi?", alt: "Uslub so'zi bo'sh qolgan tugma kodi va kerakli yashil tugma" },
    ru: { ctx: 'Кнопка должна стать как на странице: залитая, зелёная.', q: 'Какое слово пишется на пустое место?', opts: ['btn-success', 'theme-solid', 'btn-outline', 'btn-solid'],
      ok: 'Верно! Первое слово — стиль: btn-solid даёт залитую кнопку. А цвет даёт второе слово, theme-success.', hint: 'В class кнопки два слова: стиль и цвет. Цвет уже написан. Каким словом задаётся залитый стиль?', alt: 'Код кнопки с пустым словом стиля и нужная зелёная кнопка' },
    en: { ctx: 'The button should look like the one on the page: filled and green.', q: 'Which word goes in the empty spot?', opts: ['btn-success', 'theme-solid', 'btn-outline', 'btn-solid'],
      ok: 'Right! The first word is the style: btn-solid makes a filled button. The color comes from the second word, theme-success.', hint: 'A button class has two words: style and color. The color is already there. Which word makes the filled style?', alt: 'Button code with an empty style word and the green button needed' } },
  { id: 'bootstrap-02q1t2', target: 'bootstrap-02q1', ptype: 'Bootstrap', tag: 'btn-primary', correct: 0,
    vis: (L) => { const T = aqL(L); const src = `${b2H1(T)}\n<button class="btn-primary">${b2Btn(T)}</button>`; return <WqVis code={src} html={src} bs={BS_CSS} mark={[2]} />; },
    uz: { ctx: "Bootstrap ulangan, lekin tugma oddiy brauzer tugmasi bo'lib qoldi.", q: 'Nimaga?', opts: ['btn-primary — 5-versiya nomi', "primary faqat e'lonlar uchun", 'button tegiga class yozilmaydi', 'Tugma matni juda uzun'],
      ok: "Qoyil! Bu nom eski misollarda uchraydi. Oltinchi versiyada tugma ikki so'z bilan yoziladi: btn-solid theme-primary.", hint: "Sarlavha chiroyli-ku, demak, Bootstrap ulangan. Sabab class ichidagi so'zda. U qaysi versiyaniki?", alt: 'btn-primary yozilgan oddiy tugma' },
    ru: { ctx: 'Bootstrap подключён, но кнопка осталась обычной кнопкой браузера.', q: 'Почему?', opts: ['btn-primary — имя 5-й версии', 'primary — только для объявлений', 'у button не бывает class', 'Слишком длинный текст кнопки'],
      ok: 'Здорово! Это имя из старых примеров. В шестой версии кнопка пишется двумя словами: btn-solid theme-primary.', hint: 'Раз заголовок красивый, Bootstrap подключён. Значит, дело в слове в class. Из какой оно версии?', alt: 'Обычная кнопка с btn-primary' },
    en: { ctx: 'Bootstrap is connected, but the button stayed a plain browser button.', q: 'Why?', opts: ['btn-primary is a version 5 name', 'primary is only for alerts', 'a button can’t have a class', 'The button text is too long'],
      ok: 'Nice work! That name comes from old examples. In version 6 a button takes two words: btn-solid theme-primary.', hint: 'The heading looks nice, so Bootstrap is connected. The problem is the class word. Which version is it from?', alt: 'A plain button with btn-primary' } },
  { id: 'bootstrap-02q1t3', target: 'bootstrap-02q1', ptype: 'Bootstrap', tag: 'btn-outline', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<button class="btn-solid theme-primary">${b2Btn(T)}</button>\n<button class="___">${b2More(T)}</button>`} html={`<button class="btn-solid theme-primary">${b2Btn(T)}</button> <button class="btn-outline theme-primary">${b2More(T)}</button>`} bs={BS_CSS} mark={[2]} />; },
    uz: { ctx: "Ikkinchi tugma sahifadagidek bo'lishi kerak: faqat ko'k chegara, ichi oq.", q: "Bo'sh joyga nima yoziladi?", opts: ['btn-outline-primary', 'btn-outline theme-primary', 'btn-solid theme-outline', 'btn-solid theme-light'],
      ok: "Xuddi shunday! Uslubni btn-outline beradi, rangni theme-primary. Rang o'sha-o'sha, faqat uslub almashdi.", hint: "Birinchi tugmaga qarang: ikkita so'z — uslub va rang. Rang o'sha ko'k. Qaysi so'zni almashtirish kerak?", alt: "Ichi to'la va chegarali ikkita tugma" },
    ru: { ctx: 'Вторая кнопка должна быть как на странице: только синяя рамка, внутри белая.', q: 'Что пишется на пустое место?', opts: ['btn-outline-primary', 'btn-outline theme-primary', 'btn-solid theme-outline', 'btn-solid theme-light'],
      ok: 'Именно! Стиль даёт btn-outline, цвет — theme-primary. Цвет тот же, поменялся только стиль.', hint: 'Посмотри на первую кнопку: два слова — стиль и цвет. Цвет тот же синий. Какое слово надо заменить?', alt: 'Залитая кнопка и кнопка с рамкой' },
    en: { ctx: 'The second button should look like the one on the page: only a blue border, white inside.', q: 'What goes in the empty spot?', opts: ['btn-outline-primary', 'btn-outline theme-primary', 'btn-solid theme-outline', 'btn-solid theme-light'],
      ok: 'Exactly! btn-outline gives the style, theme-primary gives the color. Same color, only the style changed.', hint: 'Look at the first button: two words, style and color. The color is the same blue. Which word must change?', alt: 'A filled button and an outlined button' } },
  { id: 'bootstrap-02q1t4', target: 'bootstrap-02q1', ptype: 'Bootstrap', tag: 'theme', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); const del = T("O'chirish", 'Удалить', 'Delete'); return <WqVis code={`<button class="btn-solid ___">\n  ${del}\n</button>`} html={`<button class="btn-solid theme-danger">${del}</button>`} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "«O'chirish» tugmasi xavf haqida ogohlantiradi. U sahifadagidek qizil bo'lsin.", q: "Bo'sh joyga qaysi rang so'zi yoziladi?", opts: ['theme-red', 'btn-danger', 'theme-danger', 'theme-warning'],
      ok: "Juda zo'r! danger — «xavf», shuning uchun qizil. Bootstrap rangni «qizil» demaydi, ma'nosiga qarab ataydi.", hint: "Bootstrapda rang nomi ma'nosiga qarab qo'yiladi. Xavfli ish uchun qaysi so'z edi?", alt: "Rang so'zi bo'sh tugma kodi va qizil tugma" },
    ru: { ctx: 'Кнопка «Удалить» предупреждает об опасности. Пусть будет красной, как на странице.', q: 'Какое слово цвета пишется на пустое место?', opts: ['theme-red', 'btn-danger', 'theme-danger', 'theme-warning'],
      ok: 'Отлично! danger — «опасность», поэтому красный. Bootstrap называет цвет не «красный», а по смыслу.', hint: 'В Bootstrap имя цвета дают по смыслу. Какое слово было для опасного?', alt: 'Код кнопки с пустым словом цвета и красная кнопка' },
    en: { ctx: 'The Delete button warns about danger. Make it red, like on the page.', q: 'Which color word goes in the empty spot?', opts: ['theme-red', 'btn-danger', 'theme-danger', 'theme-warning'],
      ok: 'Great! danger means danger, so it’s red. Bootstrap names colors by meaning, not as plain “red”.', hint: 'In Bootstrap a color is named by its meaning. Which word was for something dangerous?', alt: 'Button code with an empty color word and a red button' } },
  { id: 'bootstrap-02q1t5', target: 'bootstrap-02q1', ptype: 'Bootstrap', tag: 'docs', correct: 3,
    vis: () => <WqVis code={B2_VARIANTS.join('\n')} html={`<div style="display:flex;flex-wrap:wrap;gap:6px">${B2_VARIANTS.join('')}</div>`} bs={BS_CSS} />,
    uz: { ctx: "Bu — saytdagi Variants bo'limidan olingan kod. Har bir qator bitta tugmani chizadi.", q: 'Chegarali yashil tugma uchun qaysi qatorni olasiz?', opts: ['1-qatorni', '2-qatorni', '3-qatorni', '4-qatorni'],
      ok: "Ajoyib! btn-outline — chegara, theme-success — yashil. Saytdan butun blokni emas, kerakli bitta qatorni olamiz.", hint: "Oldin uslubni qidiring: chegarali tugma qaysi so'z bilan boshlanadi? Keyin o'sha qatorlardan yashilini toping.", alt: "Saytdagi to'rtta tugma va ularning kodi" },
    ru: { ctx: 'Это код из раздела Variants на сайте. Каждая строка рисует одну кнопку.', q: 'Какую строку взять для зелёной кнопки с рамкой?', opts: ['1-ю строку', '2-ю строку', '3-ю строку', '4-ю строку'],
      ok: 'Огонь! btn-outline — рамка, theme-success — зелёный. С сайта берём не весь блок, а одну нужную строку.', hint: 'Сначала найди стиль: с какого слова начинается кнопка с рамкой? Потом среди таких строк — зелёную.', alt: 'Четыре кнопки с сайта и их код' },
    en: { ctx: 'This is code from the Variants section of the site. Each line draws one button.', q: 'Which line do you take for a green outlined button?', opts: ['Line 1', 'Line 2', 'Line 3', 'Line 4'],
      ok: 'Awesome! btn-outline means a border, theme-success means green. We take one line, not the whole block.', hint: 'First find the style: which word starts an outlined button? Then pick the green one among those lines.', alt: 'Four buttons from the site and their code' } }
];
