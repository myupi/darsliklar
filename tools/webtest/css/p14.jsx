// =============================================================================
// ТЕСТЫ К УРОКУ 14 «Margin и box-sizing» (часть 2 урока 7 «Box Model», 29.11.2026) — 5 вопросов.
// Тема части: margin (внешний отступ: отодвигает соседей, фон не растёт), padding или margin, ширина коробки
// (width + padding + рамка), box-sizing: border-box (width — вся коробка).
// Вопросы 1 (margin — пустое место), 3 (ширина коробки 250) и 4 (box-sizing — пустое место) — прежние из l07.jsx (t3, t4, t5);
// 2 (padding и margin вместе) и 5 (пробел вместо чёрточки в border-box) — новые.
// Верные ответы: D, A, C, B, D. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'box-model';
const QS = [
  { id: 'css-07q2t1', target: 'css-07q2', ptype: 'CSS', tag: 'margin', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`p {\n  background: gold;\n  ___: 30px;\n}`} mark={[3]}
      html={`<p>${T('Birinchi', 'Первая', 'First')}</p><p>${T('Ikkinchi', 'Вторая', 'Second')}</p>`} css={`body{margin:0;padding:1px 8px}p{background:gold;margin:30px;padding:0;font-weight:700}`} />; },
    uz: { ctx: "Eslatmalar bir-biridan uzoqlashdi, lekin sariq fon kattalashmadi.", q: "Bo'sh joyda qaysi xususiyat turibdi?", opts: ['padding', 'border', 'width', 'margin'],
      ok: "Juda zo'r! margin tashqi bo'shliq degani: u qo'shnilarni itaradi, fon esa o'smaydi.", hint: "Joy fonning ichida paydo bo'ldimi yoki eslatmalar o'rtasida, fondan tashqarida?", alt: "Ikkita sariq eslatma va kod" },
    ru: { ctx: 'Заметки разошлись, но жёлтый фон не вырос.', q: 'Какое свойство на пустом месте?', opts: ['padding', 'border', 'width', 'margin'],
      ok: 'Отлично! margin — внешний отступ: он отодвигает соседей, а фон не растёт.', hint: 'Место появилось внутри фона или между заметками, снаружи фона?', alt: 'Две жёлтые заметки и код' },
    en: { ctx: 'The notes moved apart, but the yellow background didn’t grow.', q: 'Which property is in the empty spot?', opts: ['padding', 'border', 'width', 'margin'],
      ok: 'Great! margin is the outer space: it pushes neighbours away, and the background doesn’t grow.', hint: 'Did the space appear inside the background or between the notes, outside it?', alt: 'Two yellow notes and code' } },
  { id: 'css-07q2t2', target: 'css-07q2', ptype: 'CSS', tag: 'padding-margin', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`p {\n  background: gold;\n  ___\n}`} mark={[3]}
      html={`<p>${T('Birinchi', 'Первая', 'First')}</p><p>${T('Ikkinchi', 'Вторая', 'Second')}</p>`} css={`body{margin:0;padding:1px 8px}p{background:gold;margin:0;padding:0;font-weight:700}`} />; },
    uz: { ctx: "Matn fonning chetidan 16px ichkarida tursin, eslatmalar esa bir-biridan 20px uzoqda bo'lsin.", q: "Bo'sh joyga qaysi qatorlar yoziladi?", opts: ['padding: 16px; margin: 20px;', 'margin: 16px; padding: 20px;', 'padding: 16px; border: 20px;', 'border: 16px; margin: 20px;'],
      ok: "Mana bu boshqa gap! Matn bilan fon o'rtasidagi joyni padding beradi, eslatmalar o'rtasidagi joyni esa margin beradi.", hint: "Qaysi bo'shliq fonning ichida, qaysisi tashqarisida? Ichkarisini ham, tashqarisini ham alohida xususiyat boshqaradi.", alt: "Yopishib qolgan eslatmalar va bo'sh joyli kod" },
    ru: { ctx: 'Текст должен быть в 16px от края фона, а заметки — в 20px друг от друга.', q: 'Какие строки писать на пустое место?', opts: ['padding: 16px; margin: 20px;', 'margin: 16px; padding: 20px;', 'padding: 16px; border: 20px;', 'border: 16px; margin: 20px;'],
      ok: 'Вот так! Место между текстом и фоном даёт padding, а место между заметками — margin.', hint: 'Какое место внутри фона, а какое снаружи? За внутреннее и за внешнее отвечают разные свойства.', alt: 'Слипшиеся заметки и код с пустым местом' },
    en: { ctx: 'The text should sit 16px from the edge of the background, and the notes should be 20px apart.', q: 'Which lines go in the empty spot?', opts: ['padding: 16px; margin: 20px;', 'margin: 16px; padding: 20px;', 'padding: 16px; border: 20px;', 'border: 16px; margin: 20px;'],
      ok: 'There you go! padding makes the space between the text and the background, margin makes the space between the notes.', hint: 'Which space is inside the background and which is outside? Different properties handle the inside and the outside.', alt: 'Notes stuck together and code with an empty spot' } },
  { id: 'css-07q2t3', target: 'css-07q2', ptype: 'CSS', tag: 'box', correct: 2,
    vis: () => <WqVis file="style.css" code={`.quti {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid orange;\n}`} />,
    uz: { ctx: "Kodga qarang.", q: "Butun quti necha piksel keng bo'ladi?", opts: ['200px', '220px', '250px', '240px'],
      ok: "To'ppa-to'g'ri! «200 + 20 + 20 + 5 + 5 = 250»: ichki bo'shliq va chegara ikki tomondan qo'shiladi.", hint: "padding va border chapda ham, o'ngda ham bor. Ularni width qiymatiga ikki marta qo'shib ko'ring.", alt: "Quti kodi" },
    ru: { ctx: 'Посмотри на код.', q: 'Какой будет ширина всей коробки?', opts: ['200px', '220px', '250px', '240px'],
      ok: 'Верно! 200 + 20 + 20 + 5 + 5 = 250: отступ и рамка добавляются с двух сторон.', hint: 'padding и border есть и слева, и справа. Прибавь их к width дважды.', alt: 'Код коробки' },
    en: { ctx: 'Look at the code.', q: 'How wide will the whole box be?', opts: ['200px', '220px', '250px', '240px'],
      ok: 'Right! 200 + 20 + 20 + 5 + 5 = 250: padding and border are added on both sides.', hint: 'padding and border are on the left and on the right. Add them to width twice.', alt: 'Box code' } },
  { id: 'css-07q2t4', target: 'css-07q2', ptype: 'CSS', tag: 'box-sizing', correct: 1, mono: true,
    vis: () => <WqVis file="style.css" code={`.quti {\n  width: 200px;\n  padding: 20px;\n  box-sizing: ___;\n}`} mark={[4]} />,
    uz: { ctx: "Quti ichki bo'shliq bilan ham 200 piksel qolishi kerak.", q: "Bo'sh joyga nima yoziladi?", opts: ['content-box', 'border-box', 'padding-box', '200px'],
      ok: "Topdingiz! border-box bilan width butun qutini o'lchaydi: ichki bo'shliq va chegara ichkariga sig'adi.", hint: "Oddiy rejimda padding kenglikka qo'shiladi. Qaysi qiymat qutini butunligicha, chegarasi bilan birga o'lchaydi?", alt: "Bo'sh joyli quti kodi" },
    ru: { ctx: 'Коробка должна остаться 200 пикселей и с отступом.', q: 'Что написать на пустое место?', opts: ['content-box', 'border-box', 'padding-box', '200px'],
      ok: 'Точно! С border-box width меряет всю коробку: отступ и рамка помещаются внутрь.', hint: 'В обычном режиме padding прибавляется к ширине. Какое значение меряет всю коробку вместе с рамкой?', alt: 'Код коробки с пустым местом' },
    en: { ctx: 'The box must stay 200 pixels wide even with padding.', q: 'What goes in the empty spot?', opts: ['content-box', 'border-box', 'padding-box', '200px'],
      ok: 'Got it! With border-box, width measures the whole box: padding and border fit inside.', hint: 'Normally padding is added to the width. Which value measures the whole box, border included?', alt: 'Box code with an empty spot' } },
  { id: 'css-07q2t5', target: 'css-07q2', ptype: 'CSS', tag: 'box-sizing', correct: 3,
    vis: () => <WqVis file="style.css" code={`.quti {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid orange;\n  box-sizing: border box;\n}`} />,
    uz: { ctx: "Kodi qutini 200 piksel qilmoqchi edi, lekin quti hamon 250 piksel keng.", q: "Kodda nima buzilgan?", opts: ["box-sizing so'zining harflari adashib ketgan", "padding qiymatidan keyin px unutilgan", "Qatorning oxiridagi nuqtali vergul tushib qolgan", "border bilan box o'rtasida bo'sh joy turibdi"],
      ok: "Ana, tuzoq shu yerda ekan! Bo'sh joy tufayli brauzer qatorni o'tkazib yubordi, quti esa 250 piksel bo'lib qoldi. To'g'risi: border-box.", hint: "Quti hamon 250 bo'lsa, brauzer box-sizing qatorini o'qimagan. Uning qiymatini darsdagi border-box bilan solishtirib ko'ring.", alt: "Quti kodi, oxirgi qatorida buzuq qiymat" },
    ru: { ctx: 'Коди хотел 200 пикселей, но коробка всё ещё 250 пикселей в ширину.', q: 'Что сломано в коде?', opts: ['Буквы в слове box-sizing перепутаны', 'После padding забыли px', 'В конце строки пропала точка с запятой', 'Между border и box стоит пробел'],
      ok: 'Вот где ловушка! Из-за пробела браузер пропустил строку, и коробка осталась 250. Правильно — border-box.', hint: 'Если коробка всё ещё 250, браузер не прочитал строку box-sizing. Сравни её значение с border-box из урока.', alt: 'Код коробки с поломкой в последней строке' },
    en: { ctx: 'Kodi wanted 200 pixels, but the box is still 250 pixels wide.', q: 'What is broken in the code?', opts: ['The letters in box-sizing are mixed up', 'The px after padding was forgotten', 'The semicolon at the end of the line is missing', 'There is a space between border and box'],
      ok: 'That’s the trap! Because of the space the browser skipped the line, so the box stayed 250. The right value is border-box.', hint: 'If the box is still 250, the browser didn’t read the box-sizing line. Compare its value with border-box from the lesson.', alt: 'Box code with a broken last line' } }
];
