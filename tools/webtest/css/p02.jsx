// =============================================================================
// ТЕСТЫ К УРОКУ 2 «Селектор и поломки в CSS» (часть 2 урока 1 «Что такое CSS и как он меняет сайт», 29.11.2026) — 5 вопросов.
// Тема части: селектор решает, что красится (h1, p, body — вся страница); три поломки: нет style вокруг правила,
// нет «;» между свойствами, опечатка в имени свойства. Прежние из l01.jsx: 3 (селектор p для абзацев) → t2,
// 5 (нет «;» между свойствами) → t4; новые: t1 (body красит фон всей страницы), t3 (правило без style — на странице текст),
// t5 (браузер не узнал свойство colr). «=» вместо «:» — разгадка части 1 (p01.jsx, t5).
// Верные ответы: D, A, B, C, B. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'chto-takoe-css';
// Страница урока: style в head и тело — один и тот же текст для редактора и для честного браузера.
const c1Src = (css, body) => `<head>\n  <style>\n${css.split('\n').map((l) => '    ' + l).join('\n')}\n  </style>\n</head>\n<body>\n${body.split('\n').map((l) => '  ' + l).join('\n')}\n</body>`;
// Короткая запись — только style и теги (для вопросов, где код стоит рядом со страницей).
const c1Mini = (css, body) => `<style>\n${css.split('\n').map((l) => '  ' + l).join('\n')}\n</style>\n${body}`;
const QS = [
  { id: 'css-01q2t1', target: 'css-01q2', ptype: 'CSS', tag: 'body-fon', correct: 3,
    vis: (L) => { const T = aqL(L); const src = c1Mini('h1 { color: orange; }\nbody { background-color: lightblue; }', `<h1>${T('Kodi kafesi', 'Кафе Коди', 'Kodi cafe')}</h1>\n<p>${T('Pitsa va sharbat', 'Пицца и сок', 'Pizza and juice')}</p>`); return <WqVis code={src} html={src} mark={[3]} />; },
    uz: { ctx: "Kodda ikkita qoida bor, sahifa esa tayyor.", q: "body qoidasi nimani bo'yadi?", opts: ["Faqat sarlavhani", "Faqat abzasni", "Sarlavha bilan abzas matnini", "Butun sahifaning fonini"],
      ok: "Ana, qarang! body butun sahifani o'rab turadi, shuning uchun uning fon rangi hamma joyni qoplab oldi, matnlar esa o'z rangida qoldi.", hint: "Sarlavha ham, abzas ham o'z rangida turibdi. Nima o'zgardi: matnlarning rangimi yoki ularning orqasimi?", alt: "Ikki qoidali kod va och ko'k fonli sahifa" },
    ru: { ctx: 'В коде два правила, а страница уже готова.', q: 'Что покрасило правило для body?', opts: ['Только заголовок', 'Только абзац', 'Текст заголовка и абзаца', 'Фон всей страницы'],
      ok: 'Вот так! body — это вся страница, поэтому цвет фона залил её целиком, а тексты остались своего цвета.', hint: 'И заголовок, и абзац остались своего цвета. Что изменилось: цвет текстов или то, что позади них?', alt: 'Код с двумя правилами и страница с голубым фоном' },
    en: { ctx: 'The code has two rules, and the page is ready.', q: 'What did the body rule color?', opts: ['Only the heading', 'Only the paragraph', 'The text of the heading and paragraph', 'The background of the whole page'],
      ok: 'There you go! body is the whole page, so the background color filled all of it, while the texts kept their own color.', hint: 'The heading and the paragraph both kept their color. What changed: the color of the texts or what is behind them?', alt: 'Code with two rules and a page with a light blue background' } },
  { id: 'css-01q2t2', target: 'css-01q2', ptype: 'CSS', tag: 'selektor', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={c1Src('___ { color: purple; }', `<h1>${T('Kodi kafesi', 'Кафе Коди', 'Kodi cafe')}</h1>\n<p>${T('Pitsa', 'Пицца', 'Pizza')}</p>\n<p>${T('Sharbat', 'Сок', 'Juice')}</p>`)} mark={[3]} />; },
    uz: { ctx: "Faqat abzaslar binafsha bo'lishi kerak, sarlavha esa yo'q.", q: "Bo'sh joyga qaysi selektor yoziladi?", opts: ['p', 'h1', 'purple', 'body'],
      ok: "Xuddi shunday! p selektori faqat abzaslarni tanlaydi. body yozsak, sarlavha ham, abzaslar ham binafsha bo'lib qolardi.", hint: "Selektor qaysi tegni bo'yashni aytadi. Abzaslar qaysi teg bilan yozilgan?", alt: "Selektori bo'sh qolgan qoida va sahifa kodi" },
    ru: { ctx: 'Фиолетовыми должны стать только абзацы, а заголовок — нет.', q: 'Какой селектор пишется на пустое место?', opts: ['p', 'h1', 'purple', 'body'],
      ok: 'Именно! Селектор p выбирает только абзацы. С body фиолетовыми стали бы и заголовок, и абзацы.', hint: 'Селектор говорит, какой тег красить. Каким тегом написаны абзацы?', alt: 'Правило с пустым селектором и код страницы' },
    en: { ctx: 'Only the paragraphs should turn purple, not the heading.', q: 'Which selector goes in the empty spot?', opts: ['p', 'h1', 'purple', 'body'],
      ok: 'Exactly! The p selector picks only the paragraphs. With body, both the heading and the paragraphs would turn purple.', hint: 'A selector says which tag to colour. Which tag are the paragraphs written with?', alt: 'A rule with an empty selector and the page code' } },
  { id: 'css-01q2t3', target: 'css-01q2', ptype: 'CSS', tag: 'style-yoq', correct: 1,
    vis: (L) => { const T = aqL(L); const src = `<head>\n  <title>Kodi</title>\n</head>\n<body>\n  h1 { color: red; }\n  <h1>${T('Kodi kafesi', 'Кафе Коди', 'Kodi cafe')}</h1>\n</body>`; return <WqVis code={src} html={src} mark={[5]} />; },
    uz: { ctx: "Qoidaning o'zi sahifada matn bo'lib chiqib qolibdi, sarlavha esa qora.", q: "Nimaga shunday bo'ldi?", opts: ["red so'zi qo'shtirnoqda bo'lishi kerak", "Qoida style tegisiz yozilgan", "Selektor h1 emas, body bo'lishi kerak", "Qoidani title tegi ichiga yozish kerak"],
      ok: "Qoyil! Brauzer CSS qoidalarini style tegi ichidan oladi. style tegisiz yozilgan qator esa sahifada oddiy matn bo'lib chiqadi.", hint: "Qoida qaysi teg ichida turibdi? Brauzer CSS kodini qaysi tegdan qidiradi?", alt: "Sahifada matn bo'lib chiqqan qoida" },
    ru: { ctx: 'Само правило оказалось на странице текстом, а заголовок остался чёрным.', q: 'Почему так получилось?', opts: ['red нужно взять в кавычки', 'Правило написано без тега style', 'Селектор должен быть body, а не h1', 'Правило нужно писать внутри title'],
      ok: 'Отлично! Браузер берёт правила CSS из тега style. Строка без тега — это просто текст, и он показывается на странице.', hint: 'Внутри какого тега стоит правило? Где браузер ищет код CSS?', alt: 'Правило, которое показалось на странице как текст' },
    en: { ctx: 'The rule itself showed up on the page as text, and the heading stayed black.', q: 'Why did that happen?', opts: ['The word red must be written in quotes', 'There is no style tag around the rule', 'The selector must be body instead of h1', 'The rule must be written inside title'],
      ok: 'Great! The browser takes CSS rules from the style tag. A line without the tag is just text, so it shows up on the page.', hint: 'Which tag is the rule inside? Where does the browser look for CSS code?', alt: 'A rule that showed up on the page as text' } },
  { id: 'css-01q2t4', target: 'css-01q2', ptype: 'CSS', tag: 'nuqtali-vergul', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); const src = c1Mini('h1 {\n  color: red\n  background-color: yellow;\n}', `<h1>${T('Kodi kafesi', 'Кафе Коди', 'Kodi cafe')}</h1>`); return <WqVis code={src} html={src} mark={[3]} />; },
    uz: { ctx: "Voy, qizil rang ham, sariq fon ham chiqmadi!", q: "3-qatorda qaysi belgi tushib qolibdi?", opts: [':', '}', ';', '"'],
      ok: "To'ppa-to'g'ri! red so'zidan keyin nuqtali vergul yo'q, shuning uchun brauzer ikkala xususiyatni ham tushunmadi.", hint: "Har bir xususiyat qaysi belgi bilan tugaydi? 3-qatorni 4-qator bilan solishtirib ko'ring.", alt: "Ikki xususiyatli qoida va oddiy sarlavha" },
    ru: { ctx: 'Ой, нет ни красного цвета, ни жёлтого фона!', q: 'Какой знак потерялся в строке 3?', opts: [':', '}', ';', '"'],
      ok: 'Верно! После red нет точки с запятой, поэтому браузер не понял ни одно из свойств.', hint: 'Каким знаком кончается каждое свойство? Сравни строку 3 со строкой 4.', alt: 'Правило с двумя свойствами и обычный заголовок' },
    en: { ctx: 'Oops, there is no red colour and no yellow background!', q: 'Which sign is missing on line 3?', opts: [':', '}', ';', '"'],
      ok: 'Right! There is no semicolon after red, so the browser understood neither property.', hint: 'Which sign ends each property? Compare line 3 with line 4.', alt: 'A rule with two properties and a plain heading' } },
  { id: 'css-01q2t5', target: 'css-01q2', ptype: 'CSS', tag: 'xususiyat-nomi', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); const src = c1Mini('p { colr: green; }', `<p>${T('Pitsa', 'Пицца', 'Pizza')}</p>\n<p>${T('Sharbat', 'Сок', 'Juice')}</p>`); return <WqVis code={src} html={src} mark={[2]} />; },
    uz: { ctx: "Abzaslar yashil bo'lishi kerak edi, lekin qora qoldi.", q: "Brauzer qaysi so'zni tanimadi?", opts: ['p', 'colr', 'green', 'style'],
      ok: "Juda zo'r! Brauzer color so'zini biladi, colr esa unga notanish. Notanish xususiyatni u jimgina o'tkazib yuboradi.", hint: "Brauzer qoidadagi so'zlarni o'zi biladigan so'zlar bilan solishtiradi. Qaysi so'z rang berishni aytadi va u harfma-harf yozilganmi?", alt: "Xususiyat nomi adashib yozilgan qoida va qora abzaslar" },
    ru: { ctx: 'Абзацы должны были стать зелёными, но остались чёрными.', q: 'Какое слово не узнал браузер?', opts: ['p', 'colr', 'green', 'style'],
      ok: 'Здорово! Слово color браузер знает, а colr для него незнакомое. Незнакомое свойство он молча пропускает.', hint: 'Браузер сверяет слова правила с теми, которые он знает. Какое слово отвечает за цвет и написано ли оно буква в букву?', alt: 'Правило с опечаткой в свойстве и чёрные абзацы' },
    en: { ctx: 'The paragraphs should have turned green, but they stayed black.', q: 'Which word did the browser not recognize?', opts: ['p', 'colr', 'green', 'style'],
      ok: 'Nice work! The browser knows the word color, but colr is strange to it. It quietly skips a property it doesn’t know.', hint: 'The browser checks the words of the rule against the ones it knows. Which word sets the color, and is it spelled letter for letter?', alt: 'A rule with a typo in the property and black paragraphs' } }
];
