// =============================================================================
// ТЕСТЫ К УРОКУ 21 «justify-content и align-items» (часть 1 урока CSS 11 «Flexbox: выравнивание», 29.11.2026) — 5 вопросов.
// Тема части: justify-content (flex-start, center, flex-end, space-between) и align-items (stretch, flex-start, center, flex-end),
// главная и поперечная оси в ряду. gap, flex-wrap и поломки — во второй части, здесь их нет.
// Прежние из l11.jsx: 1 (center) — №1, 3 (space-between) — №3, 5 (align-items: center сверху вниз) — №2.
// Новые: 2 (без align-items карточки тянутся, как при stretch; начальное значение normal не называем), 4 (два свойства сразу: где окажутся карточки).
// Верные ответы: C, A, D, A, C. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'flexbox-vyravnivanie';
const SHELF11 = 'body{margin:0;padding:10px}.javon{display:flex;background:#FFF1EC;border:2px dashed #FDBA74;padding:6px;min-height:40px}.karta{background:#FA4F28;color:#fff;font:700 18px Arial;padding:8px 14px;border-radius:8px}';
const CARDS11 = (n) => '<div class="javon">' + Array.from({ length: n }, (_, i) => `<div class="karta">${i + 1}</div>`).join('') + '</div>';
const QS = [
  { id: 'css-11q1t1', target: 'css-11q1', ptype: 'CSS', tag: 'justify', correct: 2, mono: true,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  justify-content: ___;\n}`} mark={[3]} html={CARDS11(3)} css={SHELF11 + '.javon{justify-content:center}'} />,
    uz: { ctx: "Kartochkalar javonning o'rtasiga yig'ildi.", q: "Bo'sh joyda qaysi qiymat turibdi?", opts: ['middle', 'space-center', 'center', 'flex-center'],
      ok: "Qoyil! CSS kodida «o'rta» center deb yoziladi, middle kabi boshqa so'zlarni brauzer tanimaydi.", hint: "Matnni o'rtaga qo'yadigan text-align esingizdami? O'sha so'z bu yerda ham ishlaydi.", alt: "O'rtaga yig'ilgan kartochkalar va kod" },
    ru: { ctx: 'Карточки собрались в середине полки.', q: 'Какое значение на пустом месте?', opts: ['middle', 'space-center', 'center', 'flex-center'],
      ok: 'Здорово! В CSS середина пишется center, а middle и другие слова браузер не знает.', hint: 'Помнишь text-align, который ставил текст посередине? То же слово работает и здесь.', alt: 'Карточки в середине и код' },
    en: { ctx: 'The cards gathered in the middle of the shelf.', q: 'Which value is in the empty spot?', opts: ['middle', 'space-center', 'center', 'flex-center'],
      ok: 'Nice work! In CSS the middle is written center, and the browser doesn’t know middle or other words.', hint: 'Remember text-align putting text in the middle? The same word works here too.', alt: 'Cards in the middle and code' } },
  { id: 'css-11q1t2', target: 'css-11q1', ptype: 'CSS', tag: 'stretch', correct: 0, mono: true,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  height: 110px;\n}`} html={CARDS11(3)} css={SHELF11 + '.javon{height:110px}'} />,
    uz: { ctx: "Kartochkalarga balandlik bermadik, lekin ular javonning butun bo'yiga cho'zilib turibdi. Kodda align-items ham yo'q.", q: "align-items uchun qaysi qiymat xuddi shunday qiladi?", opts: ['stretch', 'flex-end', 'center', 'flex-start'],
      ok: "To'ppa-to'g'ri! align-items yozilmasa, kartochkalar stretch qiymatidagidek javonning butun bo'yiga cho'ziladi.", hint: "Balandlikka qarang: kartochkalar tepada ham, pastda ham emas, butun javonni egallab turibdi. Qaysi qiymat shunday qiladi, esingizdami?", alt: "Butun bo'yiga cho'zilgan kartochkalar" },
    ru: { ctx: 'Высоту карточкам не задавали, но они растянуты на всю высоту полки. И align-items в коде нет.', q: 'Какое значение align-items даёт такую же картину?', opts: ['stretch', 'flex-end', 'center', 'flex-start'],
      ok: 'Точно! Без align-items карточки ведут себя как при stretch: растягиваются на всю высоту полки.', hint: 'Посмотри на высоту: карточки не наверху и не внизу, а занимают всю полку. Какое значение так делает?', alt: 'Карточки на всю высоту полки' },
    en: { ctx: 'We gave the cards no height, yet they are stretched to the full height of the shelf. And there’s no align-items in the code.', q: 'Which align-items value gives the same picture?', opts: ['stretch', 'flex-end', 'center', 'flex-start'],
      ok: 'Exactly! Without align-items the cards act just like stretch: they stretch to the full height of the shelf.', hint: 'Look at the height: the cards aren’t at the top or the bottom, they fill the whole shelf. Which value does that?', alt: 'Cards at the full height of the shelf' } },
  { id: 'css-11q1t3', target: 'css-11q1', ptype: 'CSS', tag: 'justify', correct: 3, mono: true,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  justify-content: ___;\n}`} mark={[3]} html={CARDS11(3)} css={SHELF11 + '.javon{justify-content:space-between}'} />,
    uz: { ctx: "Chetdagi kartochkalar javon chetiga tegib turibdi, oralarida esa teng bo'sh joy bor.", q: "Bo'sh joyda qaysi qiymat turibdi?", opts: ['flex-start', 'center', 'flex-end', 'space-between'],
      ok: "Juda zo'r! space-between bo'lsa, kartochkalar chetlarda turadi, ular o'rtasidagi joy esa teng bo'ladi.", hint: "Kartochkalar bir joyga yig'ilganmi yoki javon bo'ylab tarqalganmi? Ular orasidagi joyga qarang-chi.", alt: "Javon bo'ylab tarqalgan kartochkalar" },
    ru: { ctx: 'Крайние карточки у краёв полки, а между ними равные промежутки.', q: 'Какое значение на пустом месте?', opts: ['flex-start', 'center', 'flex-end', 'space-between'],
      ok: 'Отлично! С space-between карточки стоят по краям, а промежутки между ними одинаковые.', hint: 'Карточки собрались в одном месте или разошлись по полке? Посмотри на промежутки между ними.', alt: 'Карточки, разошедшиеся по полке' },
    en: { ctx: 'The end cards touch the shelf edges, with equal gaps between them.', q: 'Which value is in the empty spot?', opts: ['flex-start', 'center', 'flex-end', 'space-between'],
      ok: 'Great! With space-between, the cards stand at the edges and the gaps between them are equal.', hint: 'Did the cards gather in one place or spread along the shelf? Look at the gaps between them.', alt: 'Cards spread along the shelf' } },
  { id: 'css-11q1t4', target: 'css-11q1', ptype: 'CSS', tag: 'axes', correct: 0,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  height: 120px;\n  justify-content: center;\n  align-items: flex-end;\n}`} mark={[4, 5]} />,
    uz: { ctx: "Javon qator shaklida va baland. Kodda ikkita tekislash bor.", q: "Kartochkalar javonning qayerida turadi?", opts: ["Pastda, eniga o'rtada", "O'ng chetda, bo'yiga o'rtada", "Pastda, chap chetda", "Tepada, eniga o'rtada"],
      ok: "Xuddi shunday! justify-content ularni eniga o'rtaga yig'di, align-items esa pastga tushirdi.", hint: "Ikki qatorni alohida o'qing: justify-content qaysi o'q bo'ylab tekislaydi? Ikkinchi xususiyat-chi?", alt: "Ikkita tekislashli javon kodi" },
    ru: { ctx: 'Полка — ряд, и она высокая. В коде два выравнивания.', q: 'Где окажутся карточки на полке?', opts: ['Внизу, по центру по ширине', 'У правого края, по центру по высоте', 'Внизу, у левого края', 'Вверху, по центру по ширине'],
      ok: 'Именно! justify-content собрал карточки по центру по ширине, а align-items опустил их на дно полки.', hint: 'Прочитай две строки по отдельности: по какой оси работает justify-content? А второе свойство?', alt: 'Код полки с двумя выравниваниями' },
    en: { ctx: 'The shelf is a row, and it is tall. The code has two alignments.', q: 'Where will the cards end up on the shelf?', opts: ['At the bottom, in the middle left to right', 'At the right edge, in the middle top to bottom', 'At the bottom, at the left edge', 'At the top, in the middle left to right'],
      ok: 'Right on! justify-content gathered the cards in the middle left to right, and align-items dropped them to the bottom of the shelf.', hint: 'Read the two lines separately: which axis does justify-content work along? And the second property?', alt: 'Shelf code with two alignments' } },
  { id: 'css-11q1t5', target: 'css-11q1', ptype: 'CSS', tag: 'align', correct: 2, mono: true,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  height: 120px;\n  ___\n}`} mark={[4]} />,
    uz: { ctx: "Javon qator shaklida turibdi. Kartochkalar bo'yiga o'rtada tursin.", q: "Bo'sh qatorga nima yoziladi?", opts: ['justify-content: center;', 'flex-direction: center;', 'align-items: center;', 'text-align: center;'],
      ok: "Topdingiz! Qatorda tepadan pastga ko'ndalang o'q ketadi, uni align-items tekislaydi.", hint: "Qatorda asosiy o'q chapdan o'ngga ketadi. Tepadan pastga ketadigan o'q qaysi va uni qaysi xususiyat tekislaydi?", alt: "Bo'sh qatorli javon kodi" },
    ru: { ctx: 'Полка-ряд. Карточки должны стоять по центру по высоте.', q: 'Что написать в пустую строку?', opts: ['justify-content: center;', 'flex-direction: center;', 'align-items: center;', 'text-align: center;'],
      ok: 'Верно! В ряду сверху вниз идёт поперечная ось, её выравнивает align-items.', hint: 'В ряду главная ось идёт слева направо. Какая ось идёт сверху вниз и какое свойство её выравнивает?', alt: 'Код полки с пустой строкой' },
    en: { ctx: 'A row shelf. The cards must sit in the middle from top to bottom.', q: 'What goes on the empty line?', opts: ['justify-content: center;', 'flex-direction: center;', 'align-items: center;', 'text-align: center;'],
      ok: 'You got it! In a row, top to bottom is the cross axis, and align-items aligns it.', hint: 'In a row the main axis runs left to right. Which axis runs top to bottom, and which property aligns it?', alt: 'Shelf code with an empty line' } }
];
