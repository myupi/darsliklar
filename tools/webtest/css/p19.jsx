// =============================================================================
// ТЕСТЫ К УРОКУ 19 «Включаем flex: направление» (часть 1 урока 10 курса CSS «Flexbox: расположение элементов», 29.11.2026) — 5 вопросов.
// Тема части: display: flex пишут родителю (полке), а не детям; flex-direction — row (по умолчанию), column и обратные (оси и поломки — часть 2).
// Вопросы 1 (кому писать flex) и 3 (flex-direction: column-reverse на пустом месте) — прежние из l10.jsx (№ 1 и № 2); 2 (направление по умолчанию),
// 4 (flex, записанный карточкам) и 5 (строка для столбика на телефоне) — новые. Верные ответы: B, A, D, C, C.
// Апостроф — только ASCII «'». Картинка — WqVis (код и/или честная страница).
// =============================================================================
const SLUG = 'flexbox-osi';
const SHELF19 = 'body{margin:0;padding:10px}.javon{background:#FFF1EC;border:2px dashed #FDBA74;padding:6px;gap:6px}.karta{background:#FA4F28;color:#fff;font:700 18px Arial;padding:8px 14px;border-radius:8px;margin:3px}';
const CARDS19 = '<div class="javon"><div class="karta">1</div><div class="karta">2</div><div class="karta">3</div></div>';
const QS = [
  { id: 'css-10q1t1', target: 'css-10q1', ptype: 'CSS', tag: 'parent', correct: 1, mono: true,
    vis: () => <WqVis code={`<div class="javon">\n  <div class="karta">1</div>\n  <div class="karta">2</div>\n  <div class="karta">3</div>\n</div>`} />,
    uz: { ctx: "Kartochkalar qatorga tizilishi kerak.", q: "display: flex qaysi selektorga yoziladi?", opts: ['.karta', '.javon', 'body', 'html'],
      ok: "Qoyil! flex ota qutiga yoziladi: kartochkalarni o'rab turgan javon aynan o'sha quti bo'ladi.", hint: "Kodda kartochkalarni qaysi quti o'rab turibdi? Shu qutining class nomini o'qing.", alt: "Javon va uchta kartochka kodi" },
    ru: { ctx: 'Карточки должны встать в ряд.', q: 'Какому селектору пишут display: flex?', opts: ['.karta', '.javon', 'body', 'html'],
      ok: 'Здорово! flex пишут коробке-родителю — полке, которая обнимает детей.', hint: 'Какая коробка в коде обнимает карточки? Прочитай её class.', alt: 'Код полки с тремя карточками' },
    en: { ctx: 'The cards must line up in a row.', q: 'Which selector gets display: flex?', opts: ['.karta', '.javon', 'body', 'html'],
      ok: 'Nice work! flex goes on the parent box, the shelf that wraps the children.', hint: 'Which box in the code wraps the cards? Read its class.', alt: 'Code of a shelf with three cards' } },
  { id: 'css-10q1t2', target: 'css-10q1', ptype: 'CSS', tag: 'default', correct: 0,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n}`} mark={[2]} />,
    uz: { ctx: "Javon qoidasida display: flex bor, flex-direction esa yozilmagan.", q: "Kartochkalar qaysi tomonga qarab tiziladi?",
      opts: ["Chapdan o'ngga, qatorda", "Tepadan pastga, ustunda", "O'ngdan chapga, qatorda", "Pastdan tepaga, ustunda"],
      ok: "Mana, shunday! flex-direction yozilmasa, row ishlaydi: kartochkalar chapdan o'ngga tiziladi.", hint: "Dars boshidagi javon esingizdami? «Aylantirish» tugmasi flex-direction yozmagan edi-ku. To'q sariq strelka o'shanda qayoqqa qarab turgan edi?", alt: "Faqat display: flex yozilgan javon" },
    ru: { ctx: 'В правиле полки есть display: flex, а flex-direction не написан.', q: 'В какую сторону выстроятся карточки?',
      opts: ['Слева направо, в ряд', 'Сверху вниз, столбиком', 'Справа налево, в ряд', 'Снизу вверх, столбиком'],
      ok: 'Вот так! Если flex-direction не написан, работает row: карточки идут слева направо.', hint: 'Вспомни полку в начале урока: кнопка «Превратить» не писала flex-direction. Куда тогда смотрела оранжевая стрелка?', alt: 'Полка, где написан только display: flex' },
    en: { ctx: 'The shelf rule has display: flex, but no flex-direction.', q: 'Which way will the cards line up?',
      opts: ['Left to right, in a row', 'Top to bottom, in a column', 'Right to left, in a row', 'Bottom to top, in a column'],
      ok: 'There you go! With no flex-direction written, row applies: the cards go left to right.', hint: 'Remember the shelf at the start of the lesson: the “Transform” button didn’t write flex-direction. Which way did the orange arrow point then?', alt: 'A shelf with only display: flex' } },
  { id: 'css-10q1t3', target: 'css-10q1', ptype: 'CSS', tag: 'direction', correct: 3, mono: true,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  flex-direction: ___;\n}`} mark={[3]}
      html={CARDS19} css={SHELF19 + '.javon{display:flex;flex-direction:column-reverse}'} />,
    uz: { ctx: "Javonga qarang: kartochkalar tepadan pastga 3, 2, 1 bo'lib turibdi.", q: "Bo'sh joyda qaysi qiymat turibdi?", opts: ['row', 'column', 'row-reverse', 'column-reverse'],
      ok: "To'ppa-to'g'ri! column ustun bo'ladi, reverse esa uni teskari qiladi: birinchi kartochka eng pastda turibdi.", hint: "Kartochkalar qatordami yoki ustunda? Birinchisi qayerda: tepadami yoki pastda?", alt: "Kartochkalari teskari ustunda turgan javon" },
    ru: { ctx: 'Посмотри на полку: сверху вниз карточки идут 3, 2, 1.', q: 'Какое значение на пустом месте?', opts: ['row', 'column', 'row-reverse', 'column-reverse'],
      ok: 'Верно! column — столбик, reverse — наоборот: первая карточка в самом низу.', hint: 'Карточки в ряд или столбиком? Где первая: сверху или снизу?', alt: 'Полка с карточками в обратном столбике' },
    en: { ctx: 'Look at the shelf: from top to bottom the cards go 3, 2, 1.', q: 'Which value is in the empty spot?', opts: ['row', 'column', 'row-reverse', 'column-reverse'],
      ok: 'Right! column is a stack, reverse flips it: the first card is at the very bottom.', hint: 'Are the cards in a row or a column? Where is the first one: top or bottom?', alt: 'A shelf with cards in a reversed column' } },
  { id: 'css-10q1t4', target: 'css-10q1', ptype: 'CSS', tag: 'plan', correct: 2,
    vis: () => <WqVis file="style.css" code={`.karta {\n  display: flex;\n}`} mark={[2]} />,
    uz: { ctx: "Kodi javonga emas, har bir kartochkaning o'ziga display: flex yozdi.", q: "Kartochkalar nima qiladi?",
      opts: ["Bir qatorga tizilib oladi", "Teskari tartibda tizilib oladi", "Biri ostida biri turaveradi", "Sahifadan yo'qolib qoladi"],
      ok: "Juda zo'r! flex kartochkaning o'ziga emas, ularni o'rab turgan javonga yoziladi.", hint: "Kim kartochkalarni qatorga tizadi: ularning o'zlarimi yoki o'rab turgan quti? Kodda display: flex kimga yozilgan?", alt: "Kartochkaga yozilgan display: flex" },
    ru: { ctx: 'Коди написал display: flex не полке, а каждой карточке.', q: 'Что сделают карточки?',
      opts: ['Выстроятся в ряд', 'Выстроятся в ряд, но наоборот', 'Останутся друг под другом', 'Пропадут со страницы'],
      ok: 'Отлично! flex пишут не самой карточке, а полке, которая их обнимает.', hint: 'Кто ставит карточки в ряд: они сами или коробка вокруг них? А кому в коде написан display: flex?', alt: 'display: flex у карточки' },
    en: { ctx: 'Kodi wrote display: flex not on the shelf but on each card.', q: 'What will the cards do?',
      opts: ['Line up in a row', 'Line up in a row, but reversed', 'Stay one under another', 'Disappear from the page'],
      ok: 'Great! flex goes not on a card itself but on the shelf that wraps the cards.', hint: 'Who puts the cards in a row: the cards themselves or the box around them? And who has display: flex in the code?', alt: 'display: flex on a card' } },
  { id: 'css-10q1t5', target: 'css-10q1', ptype: 'CSS', tag: 'property', correct: 2, mono: true,
    vis: () => <WqVis file="style.css" code={`.javon {\n  display: flex;\n  ___\n}`} mark={[3]} />,
    uz: { ctx: "Telefonda javon tor bo'lib qoladi. Kartochkalar ustun bo'lsin, flex esa joyida qolsin.", q: "Bo'sh qatorga nima yoziladi?",
      opts: ['direction: column;', 'display: column;', 'flex-direction: column;', 'flex-column: direction;'],
      ok: "Topdingiz! Yo'nalishni flex-direction belgilaydi, ustunni esa column beradi.", hint: "Tizilish yo'nalishini qaysi xususiyat belgilaydi? Darsda uning nomi ikkita so'zdan iborat edi.", alt: "Bo'sh qatorli javon kodi" },
    ru: { ctx: 'На телефоне полка узкая. Пусть карточки стоят столбиком, а flex остаётся.', q: 'Что написать в пустую строку?',
      opts: ['direction: column;', 'display: column;', 'flex-direction: column;', 'flex-column: direction;'],
      ok: 'Точно! Направление задаёт flex-direction, а столбик даёт column.', hint: 'Какое свойство задаёт направление? На уроке его название состояло из двух слов.', alt: 'Код полки с пустой строкой' },
    en: { ctx: 'On a phone the shelf is narrow. Let the cards stand in a column while flex stays.', q: 'What goes on the empty line?',
      opts: ['direction: column;', 'display: column;', 'flex-direction: column;', 'flex-column: direction;'],
      ok: 'Exactly! flex-direction sets the direction, and column gives the stack.', hint: 'Which property sets the direction? In the lesson its name was made of two words.', alt: 'Shelf code with an empty line' } }
];
