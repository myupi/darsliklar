// =============================================================================
// ТЕСТЫ К УРОКУ 1 «Подключаем CSS: тег style и правило» (часть 1 урока 1 «Что такое CSS и как он меняет сайт», 29.11.2026) — 5 вопросов.
// Тема части: HTML — что есть на странице, CSS — как это выглядит; CSS живёт в теге style внутри head; части правила
// (селектор, фигурные скобки, свойство, двоеточие, значение, «;»); разгадка урока — «=» вместо «:» не работает.
// Прежние из l01.jsx: 1 (тег style) → t2, 2 (color — свойство) → t4, 4 («=» вместо «:») → t5; новые: t1 (что делает HTML, а что CSS),
// t3 (строка внутри правила: свойство, двоеточие, значение). Селектор-выбор, поломки без «;» и без style — в части 2.
// Верные ответы: B, C, A, D, C. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'chto-takoe-css';
// Страница урока: style в head и тело — один и тот же текст для редактора и для честного браузера.
const c1Src = (css, body) => `<head>\n  <style>\n${css.split('\n').map((l) => '    ' + l).join('\n')}\n  </style>\n</head>\n<body>\n${body.split('\n').map((l) => '  ' + l).join('\n')}\n</body>`;
// Короткая запись — только style и теги (для вопросов, где код стоит рядом со страницей).
const c1Mini = (css, body) => `<style>\n${css.split('\n').map((l) => '  ' + l).join('\n')}\n</style>\n${body}`;
const QS = [
  { id: 'css-01q1t1', target: 'css-01q1', ptype: 'CSS', tag: 'html-yoki-css', correct: 1,
    vis: (L) => <AqMsg who={L === 'ru' ? 'Коди' : 'Kodi'} text={L === 'ru' ? '«Мне на странице нужен новый абзац, а заголовок я хочу сделать синим!»' : L === 'en' ? '“I need a new paragraph on the page, and I want to make the heading blue!”' : "«Menga sahifada yangi abzas kerak, sarlavhani esa ko'k qilmoqchiman!»"} />,
    uz: { ctx: "Kodi o'z sayti ustida ishlayapti va sizga xabar yozdi.", q: "Qaysi ishni qaysi til qiladi?", opts: ["Ikkalasini ham HTML qiladi", "Abzasni HTML, rangni CSS qiladi", "Abzasni CSS, rangni esa HTML qiladi", "Ikkalasini ham CSS qiladi"],
      ok: "Xuddi shunday! Sahifada nima borligini HTML aytadi, shuning uchun yangi abzasni ham HTML qo'shadi. Rang esa sahifaning ko'rinishi, uni CSS beradi.", hint: "Esingizdami: HTML bilan CSS har xil ish qiladi. Yangi abzas qo'shish bilan rang berish bir xil ishmi? O'ylab ko'ring-chi.", alt: "Kodining xabari" },
    ru: { ctx: 'Коди работает над своим сайтом и написал тебе.', q: 'Какой язык делает какое дело?', opts: ['И то и другое делает HTML', 'Абзац делает HTML, цвет — CSS', 'Абзац делает CSS, а цвет — HTML', 'И то и другое делает CSS'],
      ok: 'Именно! Что есть на странице, говорит HTML, поэтому новый абзац добавляет HTML. А цвет — это внешний вид, его даёт CSS.', hint: 'Помнишь: HTML и CSS делают разную работу. Добавить новый абзац и дать цвет — это одно и то же дело? Подумай.', alt: 'Сообщение Коди' },
    en: { ctx: 'Kodi is working on his site and wrote to you.', q: 'Which language does which job?', opts: ['HTML does both', 'HTML does the paragraph, CSS does the color', 'CSS does the paragraph, and HTML does the color', 'CSS does both'],
      ok: 'Exactly! HTML says what is on the page, so HTML adds the new paragraph. The color is how it looks, and that comes from CSS.', hint: 'Remember: HTML and CSS do different jobs. Is adding a new paragraph the same job as giving a color? Think about it.', alt: 'A message from Kodi' } },
  { id: 'css-01q1t2', target: 'css-01q1', ptype: 'CSS', tag: 'style', correct: 2, mono: true,
    vis: () => <WqVis code={`<head>\n  <title>Kodi</title>\n  <___>\n    h1 { color: orange; }\n  </___>\n</head>`} mark={[3, 5]} />,
    uz: { ctx: "CSS qoidasi qaysidir teg ichida turishi kerak.", q: "Bo'sh joyga qaysi teg yoziladi?", opts: ['title', 'body', 'style', 'css'],
      ok: "To'ppa-to'g'ri! CSS qoidalari head ichidagi style tegida yashaydi.", hint: "Darsda qoida head ichida yangi teg bilan paydo bo'lgan edi. Esingizdami? Bu title bo'lmaydi: u sahifaning nomini beradi.", alt: "Teg nomi bo'sh qolgan kod" },
    ru: { ctx: 'Правило CSS должно стоять внутри какого-то тега.', q: 'Какой тег пишется на пустое место?', opts: ['title', 'body', 'style', 'css'],
      ok: 'Верно! Правила CSS живут в теге style внутри head.', hint: 'В уроке правило появилось в head внутри нового тега. Помнишь какого? Не title: он даёт название странице.', alt: 'Код с пустым именем тега' },
    en: { ctx: 'A CSS rule has to sit inside some tag.', q: 'Which tag goes in the empty spot?', opts: ['title', 'body', 'style', 'css'],
      ok: 'Right! CSS rules live in the style tag inside head.', hint: 'In the lesson the rule appeared in head inside a new tag. Remember which? Not title: it gives the page its name.', alt: 'Code with an empty tag name' } },
  { id: 'css-01q1t3', target: 'css-01q1', ptype: 'CSS', tag: 'qoida-tuzilishi', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={c1Mini('p {\n  ___\n}', `<p>${T('Pitsa', 'Пицца', 'Pizza')}</p>\n<p>${T('Sharbat', 'Сок', 'Juice')}</p>`)} mark={[3]} />; },
    uz: { ctx: "Abzaslar yashil bo'lishi kerak, qoidaning ichi esa bo'sh qolibdi.", q: "Bo'sh joyga qaysi qator yoziladi?", opts: ['color: green;', 'green: color;', 'color green;', '{ color: green; }'],
      ok: "Juda zo'r! Oldin xususiyat turadi: u nimani o'zgartirishni aytadi. Keyin ikki nuqta keladi, undan keyin qiymat: u qanday bo'lishini aytadi. Oxirida esa nuqtali vergul qo'yiladi.", hint: "Qoidani qismlarga ajratib o'qing: nimani o'zgartiramiz va qanday qilib? Qaysi biri oldin, qaysi biri keyin turadi?", alt: "Ichi bo'sh p qoidasi" },
    ru: { ctx: 'Абзацы должны стать зелёными, а внутри правила пусто.', q: 'Какая строка пишется на пустое место?', opts: ['color: green;', 'green: color;', 'color green;', '{ color: green; }'],
      ok: 'Отлично! Сначала свойство — что меняем, потом двоеточие, потом значение — как меняем, а в конце точка с запятой.', hint: 'Разбери правило по частям: что меняем и как меняем? Что из этого стоит раньше, а что позже?', alt: 'Правило для p с пустым местом внутри' },
    en: { ctx: 'The paragraphs should turn green, and the rule is empty inside.', q: 'Which line goes in the empty spot?', opts: ['color: green;', 'green: color;', 'color green;', '{ color: green; }'],
      ok: 'Excellent! First the property, what we change, then a colon, then the value, how we change it, and a semicolon at the end.', hint: 'Split the rule into parts: what do we change, and how? Which one comes first, and which one after?', alt: 'A rule for p with an empty spot inside' } },
  { id: 'css-01q1t4', target: 'css-01q1', ptype: 'CSS', tag: 'xususiyat', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis code={c1Mini('p {\n  color: green;\n}', `<p>${T('Pitsa', 'Пицца', 'Pizza')}</p>`)} mark={[3]} />; },
    uz: { ctx: "Qoidadagi yonib turgan qatorga qarang.", q: "Bu qoidada color nima?", opts: ['Selektor', 'Qiymat', 'Jingalak qavs', 'Xususiyat'],
      ok: "Qoyil! color xususiyat bo'ladi: u nimani o'zgartirishni aytadi. green esa uning qiymati bo'ladi.", hint: "Ikki nuqtadan oldin nima turadi va keyin nima? Chapdagisi nimani o'zgartirishni, o'ngdagisi qanday bo'lishini aytadi.", alt: "p uchun yashil rang qoidasi" },
    ru: { ctx: 'Посмотри на выделенную строку правила.', q: 'Что такое color в этом правиле?', opts: ['Селектор', 'Значение', 'Фигурная скобка', 'Свойство'],
      ok: 'Здорово! color — свойство: оно говорит, что меняем. А green — его значение.', hint: 'Что стоит до двоеточия, а что после? Слева — что меняем, справа — каким сделать.', alt: 'Правило зелёного цвета для p' },
    en: { ctx: 'Look at the highlighted line of the rule.', q: 'What is color in this rule?', opts: ['A selector', 'A value', 'A curly bracket', 'A property'],
      ok: 'Nice work! color is the property: it says what to change. And green is its value.', hint: 'What stands before the colon and what after it? Left — what we change, right — what it becomes.', alt: 'A green colour rule for p' } },
  { id: 'css-01q1t5', target: 'css-01q1', ptype: 'CSS', tag: 'ikki-nuqta', correct: 2,
    vis: (L) => { const T = aqL(L); const src = c1Src('h1 { color = orange; }', `<h1>${T('Kodi kafesi', 'Кафе Коди', 'Kodi cafe')}</h1>`); return <WqVis code={src} html={src} mark={[3]} />; },
    uz: { ctx: "Sarlavha to'q sariq bo'lishi kerak edi, lekin qora qoldi.", q: "Qoida nega ishlamayapti?", opts: ["orange qo'shtirnoqda bo'lishi kerak", "Qoida body ichida turishi kerak", "«=» o'rniga ikki nuqta kerak", "Selektor h1 emas, p bo'lishi kerak"],
      ok: "Ana, tuzoq shu yerda ekan! CSS kodida xususiyat va qiymat o'rtasida ikki nuqta turadi. «=» belgisi esa HTML atributlarida turadi.", hint: "color va orange o'rtasidagi belgiga qarang. CSS kodida u yerda qaysi belgi turadi?", alt: "Qora qolgan sarlavha va uning qoidasi" },
    ru: { ctx: 'Заголовок должен был стать оранжевым, но остался чёрным.', q: 'Почему правило не работает?', opts: ['orange нужно взять в кавычки', 'Правило должно стоять в body', 'Вместо «=» нужно двоеточие', 'Селектор должен быть p, а не h1'],
      ok: 'Вот где ловушка! В CSS между свойством и значением стоит двоеточие. «=» — для атрибутов HTML.', hint: 'Посмотри на знак между color и orange. Какой знак стоит там в CSS?', alt: 'Чёрный заголовок и его правило' },
    en: { ctx: 'The heading should have turned orange, but it stayed black.', q: 'Why doesn’t the rule work?', opts: ['orange must be in quotes', 'The rule must be inside body', 'It needs a colon, not “=”', 'The selector must be p, not h1'],
      ok: 'That’s the trap! In CSS a colon goes between the property and the value. “=” is for HTML attributes.', hint: 'Look at the sign between color and orange. Which sign goes there in CSS?', alt: 'A heading that stayed black and its rule' } }
];
