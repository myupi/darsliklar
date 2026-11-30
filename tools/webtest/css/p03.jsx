// =============================================================================
// ТЕСТЫ К УРОКУ 3 «Класс и id: как выбрать нужное» (часть 1 урока 2 «Как выбрать элемент для стилизации», 29.11.2026) — 5 вопросов.
// Тема части: селектор тега красит все такие теги; class — имя в HTML и точка перед ним в CSS; один класс — нескольким элементам;
// id — решётка и один элемент; разгадка урока — без точки браузер ищет тег. Прежние из l02.jsx: 3 (селектор p красит все абзацы) → t1,
// 1 (селектор класса) → t2, 2 (селектор id) → t4; новые: t3 (какие абзацы покрасит .sport), t5 (правило без точки: браузер ищет тег).
// Поломки с буквами и знаками, выбор «class или id» — в части 2 (p04.jsx).
// Верные ответы: B, A, D, C, A. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'selektory';
// Страница урока: style в head и тело — один и тот же текст для редактора и для честного браузера.
const c2Src = (css, body) => `<head>\n  <style>\n${css.split('\n').map((l) => '    ' + l).join('\n')}\n  </style>\n</head>\n<body>\n${body.split('\n').map((l) => '  ' + l).join('\n')}\n</body>`;
// Короткая запись — только style и теги (для вопросов с длинными вариантами: на маленьком телефоне место нужно странице).
const c2Mini = (css, body) => `<style>\n${css.split('\n').map((l) => '  ' + l).join('\n')}\n</style>\n${body}`;
const QS = [
  { id: 'css-02q1t1', target: 'css-02q1', ptype: 'CSS', tag: 'teg', correct: 1,
    vis: (L) => { const T = aqL(L); return <WqVis code={c2Src('p { color: blue; }', `<h1>${T('Sport', 'Спорт', 'Sport')}</h1>\n<p>${T('Futbol', 'Футбол', 'Football')}</p>\n<p>${T('Basketbol', 'Баскетбол', 'Basketball')}</p>\n<p>${T('Tennis', 'Теннис', 'Tennis')}</p>`)} mark={[3]} />; },
    uz: { ctx: "Sahifada bitta sarlavha va uchta abzas bor.", q: "Bu qoida nechta elementni ko'k qiladi?", opts: ['Faqat birinchi abzasni', 'Uchala abzasni', 'Hech birini', 'Sarlavhani ham, abzaslarni ham'],
      ok: "To'ppa-to'g'ri! Teg selektori p sahifadagi hamma abzaslarni tanlaydi, sarlavha esa h1 tegi bilan yoziladi.", hint: "p selektori nechta p tegini topadi: bittasini yoki hammasini? Sarlavha qaysi teg bilan yozilgan?", alt: "p uchun ko'k qoida va sahifa kodi" },
    ru: { ctx: 'На странице один заголовок и три абзаца.', q: 'Сколько элементов это правило сделает синими?', opts: ['Только первый абзац', 'Все три абзаца', 'Ни одного', 'И заголовок, и абзацы'],
      ok: 'Верно! Селектор тега p выбирает все абзацы на странице, а заголовок — это h1.', hint: 'Сколько тегов p найдёт селектор p: один или все? Каким тегом написан заголовок?', alt: 'Синее правило для p и код страницы' },
    en: { ctx: 'The page has one heading and three paragraphs.', q: 'How many elements will this rule turn blue?', opts: ['Only the first paragraph', 'All three paragraphs', 'None of them', 'The heading and the paragraphs'],
      ok: 'Right! The tag selector p picks every paragraph on the page, and the heading is an h1.', hint: 'How many p tags will the p selector find: one or all? Which tag is the heading written with?', alt: 'A blue rule for p and the page code' } },
  { id: 'css-02q1t2', target: 'css-02q1', ptype: 'CSS', tag: 'class', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={c2Src('___ { color: red; }', `<p>${T('Bugun dars bor', 'Сегодня есть урок', 'There is a lesson today')}</p>\n<p class="muhim">${T('Ertaga imtihon!', 'Завтра экзамен!', 'Exam tomorrow!')}</p>`)} mark={[3]} />; },
    uz: { ctx: "Faqat class atributi «muhim» bo'lgan abzas qizil bo'lishi kerak.", q: "Bo'sh joyga qaysi selektor yoziladi?", opts: ['.muhim', 'muhim', '#muhim', 'p'],
      ok: "Xuddi shunday! Class selektori nuqta bilan boshlanadi: .muhim faqat shu class berilgan abzasni tanlaydi.", hint: "p hamma abzaslarni bo'yaydi. Class nomi oldidan qaysi belgi turadi: nuqtami yoki panjara belgisimi?", alt: "Selektori bo'sh qolgan qoida va ikki abzas" },
    ru: { ctx: 'Красным должен стать только абзац с классом «muhim».', q: 'Какой селектор пишется на пустое место?', opts: ['.muhim', 'muhim', '#muhim', 'p'],
      ok: 'Именно! Селектор класса начинается с точки: .muhim выбирает только абзац с этим классом.', hint: 'p покрасит все абзацы. Какой знак ставится перед именем класса: точка или решётка?', alt: 'Правило с пустым селектором и два абзаца' },
    en: { ctx: 'Only the paragraph with the class “muhim” should turn red.', q: 'Which selector goes in the empty spot?', opts: ['.muhim', 'muhim', '#muhim', 'p'],
      ok: 'Exactly! A class selector starts with a dot: .muhim picks only the paragraph with that class.', hint: 'p would colour every paragraph. Which sign goes before a class name: a dot or a hash?', alt: 'A rule with an empty selector and two paragraphs' } },
  { id: 'css-02q1t3', target: 'css-02q1', ptype: 'CSS', tag: 'class-bir-nechta', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis code={c2Mini('.sport { color: blue; }', `<p class="sport">${T('Futbol', 'Футбол', 'Football')}</p>\n<p class="maktab">${T('Maktab', 'Школа', 'School')}</p>\n<p class="sport">${T('Tennis', 'Теннис', 'Tennis')}</p>\n<p>${T('Shaxmat', 'Шахматы', 'Chess')}</p>`)} mark={[2]} />; },
    uz: { ctx: "Sahifada to'rtta abzas bor: ba'zilariga class berilgan, ba'zilariga yo'q.", q: "Qaysi abzaslar ko'k bo'ladi?", opts: ['Faqat birinchi abzas', 'Birinchi, ikkinchi va uchinchi abzas', "To'rtala abzas ham", 'Birinchi va uchinchi abzas'],
      ok: "Qoyil! Qoida class atributi sport bo'lgan hamma abzasni tanlaydi. Bitta class bir nechta elementga berilsa bo'ladi, hammasi birdan bo'yaladi.", hint: "Qoida qaysi class nomini qidiryapti? Endi har bir abzasning class atributiga navbatma-navbat qarab chiqing.", alt: "Class berilgan va berilmagan to'rtta abzas" },
    ru: { ctx: 'На странице четыре абзаца: у одних есть class, у других нет.', q: 'Какие абзацы станут синими?', opts: ['Только первый абзац', 'Первый, второй и третий абзацы', 'Все четыре абзаца', 'Первый и третий абзацы'],
      ok: 'Здорово! Правило выбирает все абзацы с классом sport. Один класс можно дать нескольким элементам, и покрасятся все сразу.', hint: 'Какое имя класса ищет правило? Теперь по очереди посмотри на атрибут class у каждого абзаца.', alt: 'Четыре абзаца: с классами и без' },
    en: { ctx: 'The page has four paragraphs: some have a class, some don’t.', q: 'Which paragraphs will turn blue?', opts: ['Only the first paragraph', 'The first, second and third paragraphs', 'All four paragraphs', 'The first and third paragraphs'],
      ok: 'Nice work! The rule picks every paragraph with the class sport. One class can be given to several elements, and they all get colored at once.', hint: 'Which class name is the rule looking for? Now check the class attribute of each paragraph one by one.', alt: 'Four paragraphs, some with a class' } },
  { id: 'css-02q1t4', target: 'css-02q1', ptype: 'CSS', tag: 'id', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<h1 id="logo">${T('Kodi kinoteatri', 'Кинотеатр Коди', 'Kodi cinema')}</h1>\n<p>${T('Bugungi kinolar', 'Фильмы сегодня', 'Today’s films')}</p>`} mark={[1]} />; },
    uz: { ctx: "Sarlavhada id atributi bor. Uni CSS kodida tanlaymiz.", q: "Qaysi selektor shu sarlavhani tanlaydi?", opts: ['.logo', 'logo', '#logo', 'id logo'],
      ok: "Aynan shu! id selektori panjara belgisi bilan yoziladi: #logo. Nuqta esa class uchun ishlatiladi.", hint: "HTML kodida id turibdi, class emas. CSS kodida id nomi oldidan qaysi belgi qo'yiladi?", alt: "id atributi logo bo'lgan sarlavha kodi" },
    ru: { ctx: 'У заголовка есть id. Выберем его в CSS.', q: 'Какой селектор выберет этот заголовок?', opts: ['.logo', 'logo', '#logo', 'id logo'],
      ok: 'Точно так! Селектор id пишется с решёткой: #logo. А точка — для класса.', hint: 'В HTML стоит id, а не class. Какой знак ставится в CSS перед именем id?', alt: 'Код заголовка с id logo' },
    en: { ctx: 'The heading has an id. Let’s select it in CSS.', q: 'Which selector picks this heading?', opts: ['.logo', 'logo', '#logo', 'id logo'],
      ok: 'That’s it! An id selector is written with a hash: #logo. The dot is for classes.', hint: 'The HTML has an id, not a class. Which sign goes before an id name in CSS?', alt: 'Code of a heading with the id logo' } },
  { id: 'css-02q1t5', target: 'css-02q1', ptype: 'CSS', tag: 'nuqta-yoq', correct: 0,
    vis: (L) => { const T = aqL(L); const src = c2Mini('muhim { color: red; }', `<p class="muhim">${T('Ertaga imtihon!', 'Завтра экзамен!', 'Exam tomorrow!')}</p>`); return <WqVis code={src} html={src} mark={[2]} />; },
    uz: { ctx: "Abzas qizil bo'lishi kerak edi, lekin qora qoldi.", q: "Abzas nega qizil bo'lmadi?", opts: ["Nuqta yo'q, brauzer teg qidiryapti", "Abzasga class emas, id berish kerak", "Qoida p bilan boshlanishi kerak", "red qo'shtirnoqda bo'lishi kerak"],
      ok: "Ana, tuzoq shu yerda! Nuqtasiz brauzer «muhim» degan tegni qidiradi. Class nomi oldiga doim nuqta qo'yamiz.", hint: "«muhim» oldida belgi yo'q. Brauzer uni nima deb biladi: teg, class yoki id?", alt: "Qora qolgan abzas va nuqtasiz qoida" },
    ru: { ctx: 'Абзац должен был стать красным, но остался чёрным.', q: 'Почему абзац не покраснел?', opts: ['Нет точки, браузер ищет тег', 'Абзацу нужен id, а не class', 'Правило должно начинаться с p', 'red нужно взять в кавычки'],
      ok: 'Вот где ловушка! Без точки браузер ищет тег «muhim». Перед именем класса всегда ставим точку.', hint: 'Перед «muhim» нет знака. Что браузер о нём подумает: тег, class или id?', alt: 'Чёрный абзац и правило без точки' },
    en: { ctx: 'The paragraph should have turned red, but it stayed black.', q: 'Why didn’t the paragraph turn red?', opts: ['No dot: the browser looks for a tag', 'It needs an id, not a class', 'The rule has to start with p', 'The word red needs quotes'],
      ok: 'That’s the trap! Without the dot the browser looks for a tag “muhim”. A class name always gets a dot.', hint: 'There is no sign before “muhim”. What will the browser take it for: a tag, a class or an id?', alt: 'A black paragraph and a rule with no dot' } }
];
