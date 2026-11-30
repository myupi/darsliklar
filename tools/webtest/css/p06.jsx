// =============================================================================
// ТЕСТЫ К УРОКУ 6 «rgb, hsl и своя палитра» (часть 2 урока CSS 3 «Цвета», 29.11.2026) — 5 вопросов.
// Тема части: rgb — три луча (красный, зелёный, синий), числа от 0 до 255, красный + зелёный = жёлтый, все 255 — белый;
// поломки цвета: опечатка в названии (gren), одинаковый цвет текста и фона. hsl в уроке только назван — вопросов про него нет.
// Вопросы 2 (rgb(255, 255, 0)), 3 (gren) и 4 (фон страницы — прежний «белый» из l03.jsx переделан в «чёрный»: верный код короче
// остальных) — из l03.jsx (№3, №5 и №4), 1 (три луча) и 5 (цвет текста и фона одинаковый) — новые.
// Верные ответы: C, A, D, B, C. Апостроф — только ASCII «'»; nur — луч; «rgb qavsi», «hex kod» без голых аффиксов.
// =============================================================================
const SLUG = 'cveta';
// Короткая страница: style и теги — один и тот же текст для редактора и для честного браузера.
const c3Mini = (css, body) => `<style>\n${css.split('\n').map((l) => '  ' + l).join('\n')}\n</style>\n${body}`;
const QS = [
  { id: 'css-03q2t1', target: 'css-03q2', ptype: 'CSS', tag: 'rgb-nurlar', correct: 2,
    vis: () => <WqVis code={c3Mini('h1 {\n  color: rgb(255, 0, 0);\n}', '')} mark={[3]} />,
    uz: { ctx: "rgb qavsida uchta son turibdi, har biri bitta nurni boshqaradi.", q: "Bu uchta nur qaysilar?",
      opts: ["Qizil, sariq va ko'k nurlar", "Qizil, yashil va sariq nurlar", "Qizil, yashil va ko'k nurlar", "Qizil, ko'k va oq nurlar"],
      ok: "Qoyil! Ekran har bir rangni qizil, yashil va ko'k nurdan yig'adi. Sariq esa qizil bilan yashilning qo'shilishidan chiqadi.", hint: "Darsda har bir sonning ostida rangli chiziq to'lib borgan edi. U qanday ranglarda edi?", alt: "Ichida uchta son bor rgb qoidasi" },
    ru: { ctx: 'В скобках rgb стоят три числа, и каждое управляет одним лучом.', q: 'Какие это три луча?',
      opts: ['Красный, жёлтый и синий', 'Красный, зелёный и жёлтый', 'Красный, зелёный и синий', 'Красный, синий и белый'],
      ok: 'Здорово! Экран собирает любой цвет из красного, зелёного и синего лучей. А жёлтый получается, если сложить красный и зелёный.', hint: 'Вспомни полоски под кодом: каждая росла вместе со своим числом. Какого они были цвета?', alt: 'Правило с тремя числами в скобках rgb' },
    en: { ctx: 'There are three numbers in the rgb brackets, and each controls one light.', q: 'Which three lights are they?',
      opts: ['Red, yellow and blue', 'Red, green and yellow', 'Red, green and blue', 'Red, blue and white'],
      ok: 'Nice work! A screen builds every color from red, green and blue lights. Yellow comes from adding red and green.', hint: 'Remember the bars under the code: each one grew with its number. What colors were they?', alt: 'A rule with three numbers in the rgb brackets' } },
  { id: 'css-03q2t2', target: 'css-03q2', ptype: 'CSS', tag: 'rgb', correct: 0,
    vis: () => <WqVis code={c3Mini('h1 {\n  color: rgb(255, 255, 0);\n}', '')} mark={[3]} />,
    uz: { ctx: "Qizil nur va yashil nur to'liq yonib turibdi, ko'k nur o'chgan.", q: "Sarlavha qanday rangda bo'ladi?", opts: ['Sariq', 'Qizil', 'Yashil', 'Oq'],
      ok: "Xuddi shunday! Qizil va yashil nur birga sariq rang beradi.", hint: "rgb qavsidagi uchta son qizil, yashil va ko'k nurni boshqaradi. Qaysilari yonib turibdi? Ular qo'shilsa nima chiqadi?", alt: "rgb(255, 255, 0) bilan h1 qoidasi" },
    ru: { ctx: 'Красный и зелёный лучи горят на полную, синий выключен.', q: 'Каким цветом будет заголовок?', opts: ['Жёлтым', 'Красным', 'Зелёным', 'Белым'],
      ok: 'Именно! Красный и зелёный лучи вместе дают жёлтый.', hint: 'Три числа в rgb — красный, зелёный и синий лучи. Какие горят? Что получится, если их сложить?', alt: 'Правило h1 с rgb(255, 255, 0)' },
    en: { ctx: 'The red and green lights are on full, the blue one is off.', q: 'What color will the heading be?', opts: ['Yellow', 'Red', 'Green', 'White'],
      ok: 'Exactly! Red and green lights together make yellow.', hint: 'The three numbers in rgb are the red, green and blue lights. Which are on? What do they make together?', alt: 'An h1 rule with rgb(255, 255, 0)' } },
  { id: 'css-03q2t3', target: 'css-03q2', ptype: 'CSS', tag: 'buzuq', correct: 3,
    vis: (L) => { const T = aqL(L); const src = c3Mini('p { color: gren; }', `<h1>${T('Kodi bog\'i', 'Сад Коди', 'Kodi garden')}</h1>\n<p>${T('Bu yerda daraxtlar ko\'p.', 'Здесь много деревьев.', 'There are many trees here.')}</p>`); return <WqVis code={src} html={src} mark={[2]} />; },
    uz: { ctx: "Abzas yashil bo'lishi kerak edi, lekin qora qoldi.", q: "Qoida nega ishlamayapti?",
      opts: ["Rang nomi qo'shtirnoq ichida yoziladi", 'Rang nomi katta harf bilan yoziladi', "color o'rniga background-color kerak", "gren degan rang yo'q: green kerak"],
      ok: "Ana, tuzoq shu yerda ekan! Brauzer gren degan rangni bilmaydi, shuning uchun qoidani o'tkazib yuboradi.", hint: "Rang nomini harfma-harf o'qib chiqing. Yashil rang inglizcha qanday yoziladi?", alt: "Qora qolgan abzas va uning qoidasi" },
    ru: { ctx: 'Абзац должен был стать зелёным, но остался чёрным.', q: 'Почему правило не работает?',
      opts: ['Название цвета берут в кавычки', 'Название цвета пишут с большой буквы', 'Нужен background-color', 'Цвета gren нет: нужно green'],
      ok: 'Вот где ловушка! Браузер не знает цвета gren, поэтому пропускает правило.', hint: 'Прочитай название цвета по буквам. Как пишется зелёный по-английски?', alt: 'Чёрный абзац и его правило' },
    en: { ctx: 'The paragraph should have turned green, but it stayed black.', q: 'Why doesn’t the rule work?',
      opts: ['Color names have to go in quotes', 'Color names have to start with a capital', 'color should be background-color here', 'There is no color gren: use green'],
      ok: 'That’s the trap! The browser doesn’t know the color gren, so it skips the rule.', hint: 'Read the color name letter by letter. How is green spelled?', alt: 'A black paragraph and its rule' } },
  { id: 'css-03q2t4', target: 'css-03q2', ptype: 'CSS', tag: 'rgb', correct: 1, mono: true,
    vis: () => <WqVis code={c3Mini('body {\n  background-color: ___;\n}', '')} mark={[3]} />,
    uz: { ctx: "Sahifa foni qop-qora bo'lishi kerak.", q: "Bo'sh joyga qaysi kod yoziladi?", opts: ['rgb(255, 255, 255)', 'rgb(0, 0, 0)', 'rgb(255, 0, 0)', 'rgb(0, 0, 255)'],
      ok: "Juda zo'r! Uchala nur ham o'chiq bo'lsa, ekran qorong'i qoladi: rang qora chiqadi.", hint: "0 degani nur o'chgan, 255 degani to'liq yongan. Qora rang uchun nurlar qanday bo'lishi kerak?", alt: "Fon rangi bo'sh qolgan body qoidasi" },
    ru: { ctx: 'Фон страницы должен быть чёрным.', q: 'Какой код пишется на пустое место?', opts: ['rgb(255, 255, 255)', 'rgb(0, 0, 0)', 'rgb(255, 0, 0)', 'rgb(0, 0, 255)'],
      ok: 'Отлично! Все лучи выключены, экран тёмный, и получается чёрный.', hint: '0 — луч выключен, 255 — горит на полную. Какими должны быть лучи для чёрного?', alt: 'Правило body с пустым цветом фона' },
    en: { ctx: 'The page background should be black.', q: 'Which code goes in the empty spot?', opts: ['rgb(255, 255, 255)', 'rgb(0, 0, 0)', 'rgb(255, 0, 0)', 'rgb(0, 0, 255)'],
      ok: 'Great! With every light off the screen stays dark, so the color is black.', hint: '0 means the light is off, 255 means it is on full. What should the lights be for black?', alt: 'A body rule with an empty background color' } },
  { id: 'css-03q2t5', target: 'css-03q2', ptype: 'CSS', tag: 'bir-xil-rang', correct: 2,
    vis: (L) => { const T = aqL(L); return <WqVis code={c3Mini('body { background-color: #1E90FF; }\nh1 { color: #1E90FF; }', '')} mark={[2, 3]}
      html={`<h1>${T('Kodi klubi', 'Клуб Коди', 'Kodi club')}</h1>`} css={`body{background-color:#1E90FF}h1{color:#1E90FF}`} />; },
    uz: { ctx: "Kodi sarlavha yozdi, lekin sahifada u ko'rinmayapti.", q: "Sarlavha nega ko'rinmay qoldi?",
      opts: ["Hex kodda belgilar yetishmayapti", "Brauzer #1E90FF rangini tanimaydi", "Sarlavha bilan fon bir xil rangda", "Sarlavhaning rangi background-color bilan beriladi"],
      ok: "Topdingiz! Sarlavha bilan fon bir xil rangda bo'lsa, harflar fonga qo'shilib ketadi. Ularga boshqa-boshqa rang tanlash kerak.", hint: "Ikkala qoidadagi rang kodlarini yonma-yon qo'yib solishtirib ko'ring.", alt: "Ko'k sahifa va ikkita bir xil rangli qoida" },
    ru: { ctx: 'Коди написал заголовок, но на странице его не видно.', q: 'Почему заголовка не видно?',
      opts: ['В hex-коде не хватает знаков', 'Браузер не знает цвета #1E90FF', 'Заголовок и фон одного цвета', 'Цвет заголовку задаёт background-color'],
      ok: 'Верно! Если цвет заголовка и фона одинаковый, буквы сливаются с фоном. Нужно выбрать им разные цвета.', hint: 'Положи коды цвета из двух правил рядом и сравни их.', alt: 'Синяя страница и два правила с одним цветом' },
    en: { ctx: 'Kodi wrote a heading, but it isn’t visible on the page.', q: 'Why can’t you see the heading?',
      opts: ['The hex code is missing some symbols', 'The browser doesn’t know the color #1E90FF', 'Heading and background are one color', 'A heading gets its color from background-color'],
      ok: 'Right! If the heading and the background are the same color, the letters blend into the background. They need different colors.', hint: 'Put the color codes from the two rules side by side and compare them.', alt: 'A blue page and two rules with the same color' } }
];
