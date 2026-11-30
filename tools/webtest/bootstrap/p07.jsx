// =============================================================================
// ТЕСТЫ К УРОКУ 7 «d-flex, justify-content и align-items» (часть 1 урока Bootstrap 4 «Flex», 30.11.2026) — 5 вопросов.
// Тема части: в ряд ставит d-flex (это display: flex из CSS, пишется родителю); слева-направо — justify-content-*
// (между краями — between, не space-between); сверху вниз — align-items-*; CSS в class не работает — нужно слово Bootstrap;
// слова — на сайте: Utilities → Justify content, Align items. Gap и flex-wrap — часть 2, здесь их нет.
// Вопросы 1 (d-flex), 2 (justify-content-between), 3 (align-items-center) и 4 (CSS в class) — прежние из l04.jsx
// (t1, t2, t4, t5), 5 (страница сайта) — новый. Верные ответы: C, A, B, C, D. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'flex';
const b4Box = (t) => `<div class="p-3 bg-warning">${t}</div>`;
const b4Boxes = (T) => [b4Box(T('Ali', 'Али', 'Ali')), b4Box(T('Vali', 'Вали', 'Vali')), b4Box(T('Lola', 'Лола', 'Lola'))];
const b4Wrap = (cls, kids) => `<div class="${cls}">\n${kids.map((k) => '  ' + k).join('\n')}\n</div>`;
const b4Head = (T, cls) => b4Wrap(cls, ['<b>RoboKlub</b>', `<span>${T('Menyu', 'Меню', 'Menu')}</span>`]);
const QS = [
  { id: 'bootstrap-04q1t1', target: 'bootstrap-04q1', ptype: 'Bootstrap', tag: 'd-flex', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={b4Wrap('___', b4Boxes(T))} html={b4Wrap('d-flex', b4Boxes(T))} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Uchta quti hozir ustma-ust turibdi. Ular sahifadagidek yonma-yon turishi kerak.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['flex', 'flex-row', 'd-flex', 'display-flex'],
      ok: "To'ppa-to'g'ri! d-flex CSS darslaridagi display: flex degani. U ota tegga yoziladi va bolalarni bir qatorga qo'yadi.", hint: "CSS darslarida yonma-yon qo'yish uchun display: flex yozardik. Bootstrapda display so'zi qanday qisqargan?", alt: "Yonma-yon turgan uchta quti va ota tegning kodi" },
    ru: { ctx: 'Три коробки сейчас стоят друг под другом. Нужно в ряд, как на странице.', q: 'Какое слово пишется на пустое место?', opts: ['flex', 'flex-row', 'd-flex', 'display-flex'],
      ok: 'Верно! d-flex — это display: flex из CSS. Его пишут родителю, и дети встают в ряд.', hint: 'В CSS в ряд ставило display: flex. Как в Bootstrap сокращено слово display?', alt: 'Три коробки в ряд и код родителя' },
    en: { ctx: 'The three boxes are stacked now. They should stand in a row, like on the page.', q: 'Which word goes in the empty spot?', opts: ['flex', 'flex-row', 'd-flex', 'display-flex'],
      ok: 'Right! d-flex is display: flex from CSS. It goes on the parent, and the children line up in a row.', hint: 'In CSS, display: flex put things in a row. How does Bootstrap shorten the word display?', alt: 'Three boxes in a row and the parent’s code' } },
  { id: 'bootstrap-04q1t2', target: 'bootstrap-04q1', ptype: 'Bootstrap', tag: 'justify-content', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={b4Head(T, 'd-flex ___ p-3 border')} html={b4Head(T, 'd-flex justify-content-between p-3 border')} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Saytning shapkasi: nom chap chetda, menyu esa o'ng chetda turishi kerak.", q: "Bo'sh joyga nima yoziladi?", opts: ['justify-content-between', 'justify-content-space-between', 'align-items-between', 'justify-content-center'],
      ok: "Qoyil! between bloklarni ikki chetga suradi, bo'sh joy esa o'rtada qoladi. CSS darsidagi space-between Bootstrapda qisqaroq yoziladi.", hint: "Chapdan o'ngga joylash justify so'zi bilan boshlanadi. Bootstrap CSS qiymatlarini qisqartirib yozishi esingizdami?", alt: "Nom chapda, menyu o'ngda turgan shapka" },
    ru: { ctx: 'Шапка сайта: название у левого края, меню у правого.', q: 'Что пишется на пустое место?', opts: ['justify-content-between', 'justify-content-space-between', 'align-items-between', 'justify-content-center'],
      ok: 'Здорово! between разводит блоки по краям, а свободное место остаётся посередине. CSS-ное space-between в Bootstrap пишется короче.', hint: 'Расстановка слева направо начинается со слова justify. Помнишь, что Bootstrap сокращает значения CSS?', alt: 'Шапка: название слева, меню справа' },
    en: { ctx: 'The site header: the name at the left edge, the menu at the right edge.', q: 'What goes in the empty spot?', opts: ['justify-content-between', 'justify-content-space-between', 'align-items-between', 'justify-content-center'],
      ok: 'Nice work! between pushes the blocks to the edges and leaves the free space in the middle. CSS’s space-between is shorter in Bootstrap.', hint: 'Left-to-right placement starts with the word justify. Remember that Bootstrap shortens CSS values?', alt: 'A header with the name on the left and the menu on the right' } },
  { id: 'bootstrap-04q1t3', target: 'bootstrap-04q1', ptype: 'Bootstrap', tag: 'align-items', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); const kids = ['<img src="logo.png" alt="RoboKlub">', `<span>${T('Menyu', 'Меню', 'Menu')}</span>`]; return <WqVis code={b4Wrap('d-flex justify-content-between ___', kids)} html={b4Wrap('d-flex justify-content-between align-items-center p-3 border', kids)} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Logotip baland, menyu yozuvi past. Menyu logotip bo'yining o'rtasida turishi kerak.", q: "Bo'sh joyga nima yoziladi?", opts: ['justify-content-center', 'align-items-center', 'align-center', 'text-center'],
      ok: "Xuddi shunday! align-items bloklarni tepadan pastga joylaydi, center esa ularni o'rtaga qo'yadi.", hint: "Chap-o'ng joylashni justify qiladi, u allaqachon yozilgan. Tepadan pastga joylash qaysi so'z bilan boshlanadi?", alt: "Menyu logotip bo'yining o'rtasida turibdi" },
    ru: { ctx: 'Логотип высокий, надпись меню низкая. Меню должно стоять посередине высоты логотипа.', q: 'Что пишется на пустое место?', opts: ['justify-content-center', 'align-items-center', 'align-center', 'text-center'],
      ok: 'Именно! align-items расставляет блоки сверху вниз, а center ставит их посередине.', hint: 'Влево-вправо расставляет justify, оно уже написано. С какого слова начинается расстановка сверху вниз?', alt: 'Меню посередине высоты логотипа' },
    en: { ctx: 'The logo is tall and the menu text is short. The menu should sit in the middle of the logo’s height.', q: 'What goes in the empty spot?', opts: ['justify-content-center', 'align-items-center', 'align-center', 'text-center'],
      ok: 'Exactly! align-items places blocks from top to bottom, and center puts them in the middle.', hint: 'justify places left to right, and it’s already written. Which word starts top-to-bottom placement?', alt: 'The menu in the middle of the logo’s height' } },
  { id: 'bootstrap-04q1t4', target: 'bootstrap-04q1', ptype: 'Bootstrap', tag: 'class', correct: 2,
    vis: (L) => { const T = aqL(L); const src = b4Wrap('display: flex;', b4Boxes(T).slice(0, 2)); return <WqVis code={src} html={src} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Qutilarni yonma-yon qo'ymoqchi edik, lekin ular ustma-ust qoldi.", q: 'Nimaga qutilar qatorga turmadi?', opts: ["d-flex faqat body tegida ishlaydi", "Bootstrapda flex yo'q, CSS fayl kerak", "class atributida CSS ishlamaydi", "Qatorga ikkitadan ko'p quti sig'maydi"],
      ok: "Juda zo'r! class ichiga CSS qoidasi emas, Bootstrap so'zi yoziladi: d-flex. display: flex qoidasini Bootstrap o'zi qo'shadi.", hint: "class ichida nima turibdi: Bootstrap so'zimi yoki CSS qoidasimi? Brauzer class ichidagi qoidani o'qiydimi?", alt: "class ichida CSS yozilgan va ustma-ust qolgan qutilar" },
    ru: { ctx: 'Хотели поставить коробки в ряд, но они остались друг под другом.', q: 'Почему коробки не встали в ряд?', opts: ['d-flex работает только у body', 'В Bootstrap нет flex, нужен CSS-файл', 'CSS внутри class не работает', 'В ряд влезают только две коробки'],
      ok: 'Отлично! В class пишут не CSS-правило, а слово Bootstrap: d-flex. Тот самый display: flex Bootstrap добавит сам.', hint: 'Что стоит в class: слово Bootstrap или CSS-правило? Читает ли браузер правила внутри class?', alt: 'CSS в class и коробки друг под другом' },
    en: { ctx: 'We wanted the boxes in a row, but they stayed stacked.', q: 'Why didn’t the boxes line up?', opts: ['d-flex only works on the body tag', 'Bootstrap has no flex, use a CSS file', 'CSS doesn’t work inside class', 'A row only fits two boxes'],
      ok: 'Great! class takes a Bootstrap word, not a CSS rule: d-flex. Bootstrap adds that display: flex itself.', hint: 'What is in class: a Bootstrap word or a CSS rule? Does the browser read rules inside class?', alt: 'CSS written in class and stacked boxes' } },
  { id: 'bootstrap-04q1t5', target: 'bootstrap-04q1', ptype: 'Bootstrap', tag: 'sayt', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis html={b4Head(T, 'd-flex p-3 border')} bs={BS_CSS} />; },
    uz: { ctx: "Shapkada nom bilan menyu chapga yopishib turibdi. Ularni ikki chetga surish kerak.", q: "Kerakli so'z uchun saytning qaysi sahifasini ochasiz?", opts: ['Utilities → Colors', 'Utilities → Align items', 'Content → Images', 'Utilities → Justify content'],
      ok: "Topdingiz! Chapdan o'ngga joylash so'zlari Justify content sahifasida turadi. Align items esa tepadan pastga joylaydi.", hint: "Ikki chetga surish chapdan o'ngga joylash bo'ladi. Darsda bunday so'zlar qaysi so'z bilan boshlanardi?", alt: "Nom va menyu chapda turgan shapka" },
    ru: { ctx: 'В шапке название и меню прижаты влево. Их нужно развести по краям.', q: 'Какую страницу сайта откроешь за словом?', opts: ['Utilities → Colors', 'Utilities → Align items', 'Content → Images', 'Utilities → Justify content'],
      ok: 'В точку! Слова расстановки слева направо — на странице Justify content. А Align items расставляет сверху вниз.', hint: 'Развести по краям — это расстановка слева направо. С какого слова начинались такие слова в уроке?', alt: 'Шапка: название и меню слева' },
    en: { ctx: 'In the header, the name and menu are stuck on the left. They need to go to the edges.', q: 'Which site page do you open for the word?', opts: ['Utilities → Colors', 'Utilities → Align items', 'Content → Images', 'Utilities → Justify content'],
      ok: 'Spot on! Left-to-right placement words are on the Justify content page. Align items places from top to bottom.', hint: 'Moving to the edges is left-to-right placement. Which word did those words start with in the lesson?', alt: 'A header with the name and menu on the left' } }
];
