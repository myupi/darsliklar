// =============================================================================
// ТЕСТЫ К УРОКУ 10 «Цвет карточки и ряд карточек» (часть 2 урока 5 модуля Bootstrap «Карточки», 30.11.2026) — 5 вопросов.
// Тема части: цвет рамки карточки — card theme-* (фон остаётся белым; card-success — такого слова нет); пример с сайта
// (Card → Theme variants) копируют и меняют слово цвета; ряд карточек — d-flex у родителя, промежуток — gap-*;
// порядок кода карточки: фото в card до card-body (сборка t4).
// Вопрос 1 (card ___ → theme-success) — прежний из l05.jsx (t4; «зелёная карточка» уточнено до «зелёная рамка», вариант
// bg-card-success заменён на text-success — имя версии 5); 3 (d-flex у родителя) — по прежнему t5 (варианты
// card-row и card-group убраны: в CSS 6.0 такие классы есть и тоже ставят карточки в ряд); 2 (копия с сайта: theme-success →
// theme-danger), 4 (gap-5 между карточками) и 5 (где в коде img) — новые.
// Верные ответы: C, D, A, B, A. Страница — честная (bs={BS_CSS}). Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'kartochki';
const b10Card = (T, o) => [
  `<section class="${o.card || 'card'}" style="max-width: 240px">`,
  ...(o.img ? [`  <img src="robot2.jpg" class="card-img-top" alt="${T('Robot', 'Робот', 'Robot')}">`] : []),
  '  <div class="card-body">', `    <h4>${T('Robo-futbol', 'Робофутбол', 'Robo-football')}</h4>`, `    <p>${T('Shanba, 10:00', 'Суббота, 10:00', 'Saturday, 10:00')}</p>`, '  </div>',
  '</section>'].join('\n');
const b10Row = (T, cls, short) => {
  const c = (t) => `<section class="card"><div class="card-body">${t}</div></section>`;
  const kids = [c(T('Robo-futbol', 'Робофутбол', 'Robo-football')), c(T('Sumo', 'Сумо', 'Sumo')), c(T('Labirint', 'Лабиринт', 'Maze'))];
  return `<div class="${cls}">\n${(short ? kids.map(() => '<section class="card">…</section>') : kids).map((k) => '  ' + k).join('\n')}\n</div>`;
};
const QS = [
  { id: 'bootstrap-05q2t1', target: 'bootstrap-05q2', ptype: 'Bootstrap', tag: 'card-theme', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={b10Card(T, { card: 'card ___' })} html={b10Card(T, { card: 'card theme-success' })} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Kartochkaning ramkasi sahifadagidek yashil bo'lishi kerak.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['card-success', 'text-success', 'theme-success', 'btn-success'],
      ok: "Qoyil! Kartochkaning rangini ham, xuddi tugma va e'londagidek, theme so'zi beradi: card theme-success.", hint: "Tugma va e'lon rangini qaysi so'zlar oilasi bergan edi? Kartochkada ham o'sha oila ishlaydi.", alt: "Ramkasi yashil kartochka" },
    ru: { ctx: 'Рамка карточки должна стать зелёной, как на странице.', q: 'Какое слово пишется на пустое место?', opts: ['card-success', 'text-success', 'theme-success', 'btn-success'],
      ok: 'Здорово! Цвет карточки задаётся, как у кнопки и объявления, словом theme: card theme-success.', hint: 'Какая семья слов давала цвет кнопке и объявлению? У карточки работает та же.', alt: 'Карточка с зелёной рамкой' },
    en: { ctx: 'The card’s border should be green, like on the page.', q: 'Which word goes in the empty spot?', opts: ['card-success', 'text-success', 'theme-success', 'btn-success'],
      ok: 'Nice work! A card’s color is set like a button’s or an alert’s, with a theme word: card theme-success.', hint: 'Which word family colored buttons and alerts? The same one works for cards.', alt: 'A card with a green border' } },
  { id: 'bootstrap-05q2t2', target: 'bootstrap-05q2', ptype: 'Bootstrap', tag: 'docs', correct: 3, mono: true,
    vis: () => { const src = '<div class="card theme-success">\n  <div class="card-body">\n    Success card\n  </div>\n</div>'; return <WqVis code={src} html={src} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Saytdagi Theme variants bo'limidan shu kartochka nusxalandi. Sizga esa qizil ramka kerak.", q: "class ichida nimani almashtirasiz?", opts: ['theme-success → theme-red', 'theme-success → card-danger', 'card → card-danger', 'theme-success → theme-danger'],
      ok: "To'ppa-to'g'ri! Nusxadagi rang so'zini almashtirasiz: qizil rangning nomi danger. card esa joyida qoladi.", hint: "Rang so'zlari rangning nomi bilan emas, ma'nosiga qarab ataladi: success, warning... Qizil qaysi so'z edi?", alt: "Saytdan olingan yashil kartochka" },
    ru: { ctx: 'Эту карточку скопировали с сайта, из Theme variants. А тебе нужна красная рамка.', q: 'Что ты заменишь в class?', opts: ['theme-success → theme-red', 'theme-success → card-danger', 'card → card-danger', 'theme-success → theme-danger'],
      ok: 'Верно! Меняем в копии слово цвета: красный называется danger. А card остаётся на месте.', hint: 'Слова цвета названы не по цвету, а по смыслу: success, warning... Каким словом был красный?', alt: 'Зелёная карточка с сайта' },
    en: { ctx: 'This card was copied from the site’s Theme variants. But you need a red border.', q: 'What will you replace in class?', opts: ['theme-success → theme-red', 'theme-success → card-danger', 'card → card-danger', 'theme-success → theme-danger'],
      ok: 'Right! You swap the color word in the copy: red is called danger. And card stays where it is.', hint: 'Color words are named by meaning, not by color: success, warning... Which word was red?', alt: 'A green card from the site' } },
  { id: 'bootstrap-05q2t3', target: 'bootstrap-05q2', ptype: 'Bootstrap', tag: 'd-flex', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={b10Row(T, '___ gap-5', true)} html={b10Row(T, 'd-flex gap-5')} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Uchta kartochka sahifadagidek yonma-yon turishi kerak.", q: "Ota div tegining class atributiga yana qaysi so'z yoziladi?", opts: ['d-flex', 'd-block', 'flex-wrap', 'd-row'],
      ok: "Xuddi shunday! d-flex bolalarini qatorga teradi, gap-5 esa ular orasini ochadi. Ikkalasi ham flex darsidan tanish.", hint: "Flex darsi esingizdami? Elementlarni yonma-yon qaysi so'z qo'yar edi?", alt: "Yonma-yon turgan uchta kartochka" },
    ru: { ctx: 'Три карточки должны стоять в ряд, как на странице.', q: 'Какое ещё слово пишется в class родителя?', opts: ['d-flex', 'd-block', 'flex-wrap', 'd-row'],
      ok: 'Именно! d-flex ставит детей в ряд, а gap-5 раздвигает их. Оба слова знакомы с урока про flex.', hint: 'Вспомни урок про flex: какое слово ставило элементы рядом?', alt: 'Три карточки в ряд' },
    en: { ctx: 'Three cards should stand in a row, like on the page.', q: 'Which other word goes in the parent div’s class?', opts: ['d-flex', 'd-block', 'flex-wrap', 'd-row'],
      ok: 'Exactly! d-flex puts the children in a row, and gap-5 spaces them out. Both are from the flex lesson.', hint: 'Remember the flex lesson: which word put items side by side?', alt: 'Three cards in a row' } },
  { id: 'bootstrap-05q2t4', target: 'bootstrap-05q2', ptype: 'Bootstrap', tag: 'gap', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={b10Row(T, 'd-flex ___', true)} html={b10Row(T, 'd-flex')} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Kartochkalar qatorga turdi, lekin bir-biriga tegib turibdi.", q: "Orasini ochish uchun bo'sh joyga nima yoziladi?", opts: ['p-5', 'gap-5', 'card-gap-5', 'gap: 16px'],
      ok: "Juda zo'r! gap-5 qatordagi kartochkalar o'rtasiga bir xil bo'sh joy qo'yadi. p-5 esa faqat ota div ichida joy ochardi.", hint: "Flex darsida elementlar orasidagi bo'sh joy qaysi so'z bilan berilgan edi? class ichiga CSS yozilmaydi.", alt: "Bir-biriga tegib turgan uchta kartochka" },
    ru: { ctx: 'Карточки встали в ряд, но касаются друг друга.', q: 'Что написать на пустое место, чтобы их раздвинуть?', opts: ['p-5', 'gap-5', 'card-gap-5', 'gap: 16px'],
      ok: 'Отлично! gap-5 ставит одинаковый промежуток между карточками в ряду. А p-5 дал бы место только внутри родителя.', hint: 'Каким словом на уроке про flex задавали промежуток между элементами? CSS в class не пишут.', alt: 'Три карточки вплотную друг к другу' },
    en: { ctx: 'The cards are in a row, but they touch each other.', q: 'What goes in the empty spot to space them out?', opts: ['p-5', 'gap-5', 'card-gap-5', 'gap: 16px'],
      ok: 'Great! gap-5 puts an equal space between the cards in the row. p-5 would only add space inside the parent.', hint: 'Which word gave space between items in the flex lesson? CSS isn’t written in class.', alt: 'Three cards touching each other' } },
  { id: 'bootstrap-05q2t5', target: 'bootstrap-05q2', ptype: 'Bootstrap', tag: 'card-order', correct: 0,
    vis: (L) => { const T = aqL(L); return <WqVis html={b10Card(T, { img: true })} bs={BS_CSS} />; },
    uz: { ctx: "Rasm kartochkaning eng tepasida, bir chetidan ikkinchi chetigacha turibdi.", q: "Kodda img qatori qayerda turadi?", opts: ["card ichida, card-body tepasida", "card-body ichida, nom tepasida", "card ramkasidan tashqarida", "card-body ichida, eng oxirida"],
      ok: "Topdingiz! Rasm card ichida, card-body qismidan oldin turadi. card-body ichida bo'lsa, atrofida bo'sh joy qolardi.", hint: "card-body ichidagi narsalar chetdan uzoqda turadi. Rasm-chi, u chetga tegib turibdimi?", alt: "Tepasida rasmi bor kartochka" },
    ru: { ctx: 'Фото стоит в самом верху карточки, от края до края.', q: 'Где в коде стоит строка img?', opts: ['В card, над card-body', 'В card-body, над названием', 'Снаружи card, над рамкой', 'В card-body, в самом конце'],
      ok: 'Точно! Фото стоит в card перед card-body. Внутри card-body вокруг него остались бы отступы.', hint: 'Всё, что внутри card-body, отходит от края. А фото касается краёв?', alt: 'Карточка с фото сверху' },
    en: { ctx: 'The photo sits at the very top of the card, from edge to edge.', q: 'Where is the img line in the code?', opts: ['Inside card, above card-body', 'Inside card-body, above the title', 'Outside card, above the border', 'Inside card-body, at the very end'],
      ok: 'Got it! The photo sits in card before card-body. Inside card-body it would have space around it.', hint: 'Everything inside card-body keeps away from the edge. Does the photo touch the edges?', alt: 'A card with a photo on top' } }
];
