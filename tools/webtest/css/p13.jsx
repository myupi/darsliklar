// =============================================================================
// ТЕСТЫ К УРОКУ 13 «Padding и border» (часть 1 урока 7 «Box Model», 29.11.2026) — 5 вопросов.
// Тема части: padding (внутренний отступ, фон растёт, значение — число и px), border (толщина, вид линии, цвет; без вида
// линии рамки нет), разгадка «padding растит коробку изнутри, промежуток между фонами прежний». Margin и box-sizing — в части 2, здесь их нет.
// Вопросы 1 (padding — пустое место) и 4 (border без вида линии) — прежние из l07.jsx (t1 и t2), 2 (вид рамки по картинке),
// 3 (с каких сторон растёт фон при padding: 20px) и 5 (что стало с промежутком между фонами при padding) — новые.
// Верные ответы: B, A, D, C, B. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'box-model';
const QS = [
  { id: 'css-07q1t1', target: 'css-07q1', ptype: 'CSS', tag: 'padding', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`p {\n  background: gold;\n  ___: 24px;\n}`} mark={[3]}
      html={`<p>${T('Eslatma', 'Заметка', 'Note')}</p>`} css={`body{margin:0;padding:8px}p{background:gold;padding:24px;margin:0;font-weight:700}`} />; },
    uz: { ctx: "Matn sariq fon chetidan uzoqlashdi, fon esa kattalashdi.", q: "Bo'sh joyda qaysi xususiyat turibdi?", opts: ['margin', 'padding', 'border', 'width'],
      ok: "Qoyil! padding ichki bo'shliq degani: matn bilan fonning cheti o'rtasidagi joy. Fon u bilan birga o'sadi.", hint: "Joy fonning ichida paydo bo'ldimi yoki tashqarisida? Ichkaridagi bo'shliqning nomi nima edi?", alt: "Sariq eslatma va kod" },
    ru: { ctx: 'Текст отошёл от края жёлтого фона, а фон стал больше.', q: 'Какое свойство на пустом месте?', opts: ['margin', 'padding', 'border', 'width'],
      ok: 'Здорово! padding — внутренний отступ: место между текстом и краем фона. Фон растёт вместе с ним.', hint: 'Место появилось внутри фона или снаружи? Как называется отступ внутри?', alt: 'Жёлтая заметка и код' },
    en: { ctx: 'The text moved away from the edge of the yellow background, and the background grew.', q: 'Which property is in the empty spot?', opts: ['margin', 'padding', 'border', 'width'],
      ok: 'Nice work! padding is the inner space between the text and the edge of the background. The background grows with it.', hint: 'Did the space appear inside the background or outside? What’s the inner space called?', alt: 'A yellow note and code' } },
  { id: 'css-07q1t2', target: 'css-07q1', ptype: 'CSS', tag: 'border', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis html={`<p>${T('Eslatma', 'Заметка', 'Note')}</p>`}
      css={`body{margin:0;padding:10px}p{background:#FEF9C3;padding:14px;margin:0;font-weight:700;border:4px dashed purple}`} />; },
    uz: { ctx: "Eslatmaning atrofida binafsha chegara bor, uning kodi esa yashirilgan.", q: "Bu chegarani qaysi qator chizgan?", opts: ['border: 4px dashed purple;', 'border: 4px solid purple;', 'border: 4px dotted purple;', 'border: 4px dashed orange;'],
      ok: "Topdingiz! Chegara uzuq-uzuq chiziqchalardan terilgan, demak, chiziq turi dashed, rangi esa binafsha.", hint: "Chegaraga sinchiklab qarang: u yaxlitmi, chiziqchalardanmi yoki nuqtalardanmi? Rangi-chi?", alt: "Binafsha chegarali eslatma" },
    ru: { ctx: 'Вокруг заметки фиолетовая рамка. Её код спрятан.', q: 'Какая строка нарисовала эту рамку?', opts: ['border: 4px dashed purple;', 'border: 4px solid purple;', 'border: 4px dotted purple;', 'border: 4px dashed orange;'],
      ok: 'Точно! Рамка собрана из чёрточек, значит, вид линии — dashed, а цвет — фиолетовый.', hint: 'Присмотрись к рамке: она сплошная, из чёрточек или из точек? А какого она цвета?', alt: 'Заметка с фиолетовой рамкой' },
    en: { ctx: 'The note has a purple border. Its code is hidden.', q: 'Which line drew this border?', opts: ['border: 4px dashed purple;', 'border: 4px solid purple;', 'border: 4px dotted purple;', 'border: 4px dashed orange;'],
      ok: 'Got it! The border is made of dashes, so the line style is dashed and the colour is purple.', hint: 'Look closer at the border: is it solid, made of dashes, or made of dots? And what colour is it?', alt: 'A note with a purple border' } },
  { id: 'css-07q1t3', target: 'css-07q1', ptype: 'CSS', tag: 'padding', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`p {\n  background: gold;\n  padding: 20px;\n}`} mark={[3]}
      html={`<p>${T('Eslatma', 'Заметка', 'Note')}</p>`} css={`body{margin:0;padding:8px}p{background:gold;padding:20px;margin:0;font-weight:700}`} />; },
    uz: { ctx: "Kodi padding: 20px yozdi.", q: "Sariq fon qaysi tomonlarga kattalashadi?", opts: ["Faqat o'ngga", 'Faqat pastga', 'Faqat tepaga va pastga', "To'rttala tomonga"],
      ok: "To'ppa-to'g'ri! Bitta son to'rttala tomonga ishlaydi: matnning tepasida ham, pastida ham, chap va o'ng tomonida ham 20px joy paydo bo'ladi.", hint: "Sariq fonda matn qayerda turibdi: chetga yaqinmi yoki o'rtadami? Har bir tomonni alohida qarab chiqing.", alt: "Padding berilgan sariq eslatma" },
    ru: { ctx: 'Коди написал padding: 20px.', q: 'С каких сторон вырастет жёлтый фон?', opts: ['Только вправо', 'Только вниз', 'Только вверх и вниз', 'Со всех четырёх сторон'],
      ok: 'Верно! Одно число работает со всех сторон: и сверху, и снизу, и слева, и справа появляется по 20px места.', hint: 'Где в жёлтом фоне стоит текст: у края или посередине? Посмотри на каждую сторону по отдельности.', alt: 'Жёлтая заметка с отступом' },
    en: { ctx: 'Kodi wrote padding: 20px.', q: 'On which sides does the yellow background grow?', opts: ['Only to the right', 'Only downward', 'Only up and down', 'On all four sides'],
      ok: 'Right! One number works on all sides: 20px of room appears above, below, to the left and to the right.', hint: 'Where does the text sit in the yellow background: near an edge or in the middle? Check each side separately.', alt: 'A yellow note with padding' } },
  { id: 'css-07q1t4', target: 'css-07q1', ptype: 'CSS', tag: 'border', correct: 2,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`p {\n  border: 3px red;\n}`} mark={[2]}
      html={`<p>${T('Eslatma', 'Заметка', 'Note')}</p>`} css={`body{margin:0;padding:8px}p{background:#FEF9C3;padding:12px;margin:0;font-weight:700;border:3px red}`} />; },
    uz: { ctx: "Voy, qizil chegara chiqmabdi!", q: "border qiymatida nima tushib qolibdi?", opts: ['Chegaraning rangi', 'Chegaraning qalinligi', 'Chiziq turi', "px o'lchov birligi"],
      ok: "Mana, shunday! Chiziq turi bo'lmasa, chegara chizilmaydi: solid, dashed yoki dotted kerak.", hint: "border qiymati uch qismdan iborat edi: qalinlik, chiziq turi va rang. Kodda qaysi biri yo'q?", alt: "Chegarasiz eslatma" },
    ru: { ctx: 'Ой, красная рамка не появилась!', q: 'Чего не хватает в значении border?', opts: ['Цвета рамки', 'Толщины рамки', 'Вида линии', 'Единицы измерения px'],
      ok: 'Вот так! Без вида линии рамка не рисуется: нужен solid, dashed или dotted.', hint: 'В значении border три части: толщина, вид линии и цвет. Какой нет в коде?', alt: 'Заметка без рамки' },
    en: { ctx: 'Oops, the red border didn’t show up!', q: 'What is missing from the border value?', opts: ['The border colour', 'The border thickness', 'The line style', 'The px unit of measure'],
      ok: 'There you go! Without a line style there’s no border: you need solid, dashed or dotted.', hint: 'The border value has three parts: thickness, line style and colour. Which one is missing?', alt: 'A note with no border' } },
  { id: 'css-07q1t5', target: 'css-07q1', ptype: 'CSS', tag: 'padding', correct: 1,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`p {\n  padding: 30px;\n}`} mark={[2]}
      html={`<p>${T('Birinchi', 'Первая', 'First')}</p><p>${T('Ikkinchi', 'Вторая', 'Second')}</p>`} css={`body{margin:0;padding:10px}p{background:gold;padding:30px;margin:10px 0;font-weight:700}`} />; },
    uz: { ctx: "Kodi eslatmalarni bir-biridan uzoqlashtirmoqchi edi va padding: 30px yozdi.", q: "Sariq fonlar orasidagi oraliq nima bo'ldi?", opts: ['Roppa-rosa 30 pikselga kattalashdi', "Avvalgidek qoldi, o'zgarmadi", 'Ikki hissa: 60 pikselga kattalashdi', "Yo'qoldi: fonlar yopishib qoldi"],
      ok: "Juda zo'r! padding qutini ichkaridan kattalashtiradi: eslatma balandroq bo'lib, qo'shnisini pastga surdi, lekin fonlar orasidagi oraliq o'zgarmadi.", hint: "Sariq fonlarga va ularning orasidagi oq chiziqqa qarang. Nima kattalashdi: fonmi yoki oq oraliqmi?", alt: "Ikkita semiz eslatma va kod" },
    ru: { ctx: 'Коди хотел раздвинуть заметки и написал padding: 30px.', q: 'Что стало с промежутком между жёлтыми фонами?', opts: ['Вырос ровно на 30 пикселей', 'Остался таким же, как был', 'Вырос вдвое: на 60 пикселей', 'Исчез: фоны слиплись вместе'],
      ok: 'Отлично! padding растит коробку изнутри: заметка стала выше и подвинула соседку вниз, но промежуток между фонами остался прежним.', hint: 'Сравни жёлтые фоны и белую полоску между ними. Что выросло: фон или полоска?', alt: 'Две толстые заметки и код' },
    en: { ctx: 'Kodi wanted to push the notes apart and wrote padding: 30px.', q: 'What happened to the gap between the yellow backgrounds?', opts: ['It grew by exactly 30 pixels', 'It stayed the same as before', 'It doubled: grew by 60 pixels', 'It vanished: they stuck together'],
      ok: 'Great! padding grows the box from inside: the note got taller and pushed its neighbour down, but the gap between the backgrounds stayed the same.', hint: 'Compare the yellow backgrounds and the white strip between them. Which grew: the background or the strip?', alt: 'Two thick notes and code' } }
];
