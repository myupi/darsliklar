// =============================================================================
// ТЕСТЫ К УРОКУ 32 КУРСА CSS «Скрытие на телефоне и порядок правил» (часть 2 урока 16 «Адаптивность», 29.11.2026) — 5 вопросов.
// Тема части: display: none внутри @media (спрятать на телефоне), что пишется в @media, а что — в обычное правило, три поломки
// условия (нет скобок, нет px, min вместо max), порядок правил (@media пишут ниже обычного правила).
// Вопросы 1 (display: none), 4 (min-width вместо max-width) и 5 (порядок правил) — прежние из l16.jsx (t3, t4, t5),
// 2 (что вынести из @media) и 3 (условие целиком) — новые.
// @media честный: ширина страницы vw (360 — телефон, 800 — компьютер). Верные ответы: C, B, A, D, A. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'adaptivnost';
const C16_BASE = '.banner { padding: 12px 14px; box-sizing: border-box; border-radius: 10px; background: #FA4F28; color: #fff; font-weight: bold; } .qator { display: flex; gap: 10px; margin-top: 10px; } .karta { flex: 1; padding: 16px 0; border-radius: 10px; background: #EDE9FE; text-align: center; font-weight: bold; }';
const c16Page = (T) => `<div class="banner">${T("Yangi o'yin chiqdi! Hoziroq yuklab oling va do'stlaringizni chaqiring.", 'Вышла новая игра! Скачай прямо сейчас и позови друзей.', 'A new game is out! Download it now and invite your friends.')}</div><div class="qator"><div class="karta">1</div><div class="karta">2</div><div class="karta">3</div></div>`;
const QS = [
  { id: 'css-16q2t1', target: 'css-16q2', ptype: 'CSS', tag: 'display-none', correct: 2, mono: true,
    vis: () => <WqVis file="style.css" code={`@media (max-width: 600px) {\n  .banner {\n    display: ___;\n  }\n}`} mark={[3]} />,
    uz: { ctx: "Telefonda banner yashirinsin, kompyuterda esa joyida qolsin.", q: "Bo'sh joyga nima yoziladi?", opts: ['block', 'hide', 'none', '0px'],
      ok: "Xuddi shunday! display: none bannerni yashiradi, @media esa buni faqat tor oynalarda qiladi.", hint: "Qaysi display qiymati elementni umuman ko'rsatmaydi? Esingizdami, uni display darsida o'rgangan edik.", alt: "display qiymati bo'sh @media" },
    ru: { ctx: 'На телефоне баннер должен спрятаться, а на компьютере — остаться.', q: 'Что пишется на пустое место?', opts: ['block', 'hide', 'none', '0px'],
      ok: 'Именно! display: none прячет баннер, а @media делает это только в узких окнах.', hint: 'Какое значение display совсем не показывает элемент? Помнишь, мы проходили его на уроке про display?', alt: '@media с пустым значением display' },
    en: { ctx: 'On a phone the banner should hide, but stay on a computer.', q: 'What goes in the empty spot?', opts: ['block', 'hide', 'none', '0px'],
      ok: 'Exactly! display: none hides the banner, and @media does it only in narrow windows.', hint: 'Which display value doesn’t show the element at all? Remember, we learned it in the display lesson?', alt: '@media with an empty display value' } },
  { id: 'css-16q2t2', target: 'css-16q2', ptype: 'CSS', tag: 'media-place', correct: 1,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.banner {\n  padding: 12px;\n}\n@media (max-width: 600px) {\n  .banner { background: #FA4F28; }\n}`} mark={[5]} vw={800}
      html={`<div class="banner">${T("Yangi o'yin chiqdi!", 'Вышла новая игра!', 'A new game is out!')}</div>`}
      css={'.banner { padding: 12px; border: 2px dashed #94A3B8; border-radius: 10px; font-weight: bold; } @media (max-width: 600px) { .banner { background: #FA4F28; } }'} />; },
    uz: { ctx: "Banner hamma ekranda to'q sariq bo'lsin.", q: "Buni qanday tuzatish kerak?", opts: ["@media blokini kod oxiriga ko'chirish", "background qatorini @media ichidan chiqarish", "«600px» o'rniga «100%» yozish", "background o'rniga display: none yozish"],
      ok: "Ana, topdingiz! Hamma ekranga kerak narsa oddiy qoidaga, @media ichiga esa faqat telefon uchun o'zgarish yoziladi.", hint: "background @media ichida yozilgan: faqat tor oynada ishlaydi. Hamma ekranga kerak narsa qayerga yoziladi?", alt: "Rangi faqat @media ichida yozilgan banner" },
    ru: { ctx: 'Баннер должен быть оранжевым везде.', q: 'Как это исправить?', opts: ['Перенести @media в самый конец', 'Вынести background из @media', 'Заменить 600px на 100%', 'Вместо background — display: none'],
      ok: 'Точно! Что нужно на всех экранах — в обычное правило, а в @media — только для телефона.', hint: 'background лежит в @media и работает только в узком окне. Куда пишут то, что нужно везде?', alt: 'Баннер, у которого цвет записан только внутри @media' },
    en: { ctx: 'The banner should be orange everywhere.', q: 'How do we fix it?', opts: ['Move @media to the end of the code', 'Move background out of @media', 'Replace 600px with 100%', 'display: none instead of background'],
      ok: 'That’s it! What every screen needs goes in an ordinary rule; @media holds only phone changes.', hint: 'background is in @media, so it works only in a narrow window. Where does the all-screens style go?', alt: 'A banner whose color is written only inside @media' } },
  { id: 'css-16q2t3', target: 'css-16q2', ptype: 'CSS', tag: 'media-condition', correct: 0, mono: true,
    vis: () => <WqVis file="style.css" code={`___ {\n  .qator {\n    flex-direction: column;\n  }\n}`} mark={[1]} />,
    uz: { ctx: "Kartochkalar telefonda ustma-ust turishi kerak: oyna 600px va undan tor bo'lsa.", q: "Bo'sh joyga qaysi shart yoziladi?", opts: ['@media (max-width: 600px)', '@media max-width: 600px', '@media (max-width: 600)', '@media (min-width: 600px)'],
      ok: "Zo'r! Qavslar, max-width va px: uchalasi joyida bo'lsagina brauzer shartni tushunadi.", hint: "To'rttala variantni bittalab solishtirib ko'ring-chi: qavslar bormi, son yonida px bormi, max yozilganmi yoki min?", alt: "Sharti bo'sh qolgan @media qoidasi" },
    ru: { ctx: 'Карточки должны вставать друг под другом на телефоне, то есть в окнах 600px и уже.', q: 'Какое условие пишется на пустое место?', opts: ['@media (max-width: 600px)', '@media max-width: 600px', '@media (max-width: 600)', '@media (min-width: 600px)'],
      ok: 'Здорово! Условие работает, только когда на месте всё сразу: скобки, max-width и число с px.', hint: 'Сравни все четыре варианта по очереди: есть ли скобки, есть ли px у числа, написано max или min?', alt: 'Правило @media с пустым условием' },
    en: { ctx: 'The cards should stack on a phone, that is, in windows 600px wide and narrower.', q: 'Which condition goes in the empty spot?', opts: ['@media (max-width: 600px)', '@media max-width: 600px', '@media (max-width: 600)', '@media (min-width: 600px)'],
      ok: 'Nice work! The condition only works when everything is in place at once: brackets, max-width and a number with px.', hint: 'Compare all four options one by one: are there brackets, is there px next to the number, is it max or min?', alt: 'An @media rule with an empty condition' } },
  { id: 'css-16q2t4', target: 'css-16q2', ptype: 'CSS', tag: 'min-width', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.qator { display: flex; }\n@media (min-width: 600px) {\n  .qator {\n    flex-direction: column;\n  }\n}`} mark={[2]} vw={800}
      html={c16Page(T)} css={C16_BASE + ' @media (min-width: 600px) { .qator { flex-direction: column; } }'} />; },
    uz: { ctx: "Kartochkalar kompyuterda ustun bo'lib qoldi.", q: "Nima buzilib qolibdi?", opts: ["600px o'rniga 600 yozish kerak", 'Qavslarni olib tashlash kerak', 'flex-direction bu yerda ishlamaydi', "min-width o'rniga max-width kerak"],
      ok: "Juda zo'r! min-width keng oynalarda ishlaydi, tor oyna uchun esa max-width kerak.", hint: "Sahifa 800px, qoida esa ishlab ketdi. Shart qaysi oynalar uchun yozilgan: tor yoki keng?", alt: "Kompyuterda ustun bo'lib qolgan kartochkalar" },
    ru: { ctx: 'Карточки встали столбиком на компьютере.', q: 'Что сломалось?', opts: ['Вместо 600px нужно написать 600', 'Скобки нужно убрать из условия', 'flex-direction здесь не работает', 'Вместо min-width нужен max-width'],
      ok: 'Отлично! min-width работает в широких окнах, а для узких нужен max-width.', hint: 'Страница 800px, а правило сработало. Для каких окон написано условие: узких или широких?', alt: 'Карточки столбиком на компьютере' },
    en: { ctx: 'The cards stacked on a computer.', q: 'What broke?', opts: ['Write 600 instead of 600px', 'The brackets should be removed', 'The flex-direction property is broken', 'Use max-width, not min-width'],
      ok: 'Great! min-width works in wide windows; narrow ones need max-width.', hint: 'The page is 800px, yet the rule kicked in. Which windows is the condition for: narrow or wide?', alt: 'Cards in a column on a computer' } },
  { id: 'css-16q2t5', target: 'css-16q2', ptype: 'CSS', tag: 'order', correct: 0,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`@media (max-width: 600px) {\n  .banner { width: 100%; }\n}\n.banner { width: 700px; }`} mark={[4]} vw={360}
      html={c16Page(T)} css={C16_BASE + ' @media (max-width: 600px) { .banner { width: 100%; } } .banner { width: 700px; }'} />; },
    uz: { ctx: "Telefonda banner 700px, sig'mayapti.", q: "Nimaga shunday bo'ldi?", opts: ["@media tepada turibdi, pastdagi qoida uni bekor qildi", 'Telefonda «100%» qiymati ishlamaydi', "max-width o'rniga min-width kerak", "Shartdagi qavslar ortiqcha ekan"],
      ok: "To'ppa-to'g'ri! Kuchi teng qoidalardan pastdagisi g'olib. @media oddiy qoidadan keyin yoziladi.", hint: "Ikki qoida bir xususiyatni o'zgartiryapti, kuchi teng. Brauzer qaysi birini tanlaydi?", alt: "Telefonda sig'magan banner" },
    ru: { ctx: 'На телефоне баннер 700px и не влезает.', q: 'Почему так вышло?', opts: ['@media выше: его перебило нижнее', '«100%» на телефоне не работает', 'Вместо max-width нужен min-width', 'Скобки в условии нужно убрать'],
      ok: 'Верно! Из равных по силе правил побеждает нижнее. @media пишут после обычного правила.', hint: 'Два правила меняют одно свойство и равны по силе. Какое из них побеждает?', alt: 'Баннер, который не влез на телефоне' },
    en: { ctx: 'On a phone the banner is 700px, too wide.', q: 'Why did it happen?', opts: ['@media is above: the lower rule won', '“100%” doesn’t work on phones', 'min-width is needed, not max-width', 'The brackets are extra, remove them'],
      ok: 'Right! Of two equally strong rules, the lower one wins. @media goes after the normal rule.', hint: 'Two rules change one property and are equally strong. Which one does the browser pick?', alt: 'A banner that doesn’t fit on a phone' } }
];
