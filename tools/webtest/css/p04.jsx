// =============================================================================
// ТЕСТЫ К УРОКУ 4 «Класс или id: поломки и своя страница» (часть 2 урока 2 «Как выбрать элемент для стилизации», 29.11.2026) — 5 вопросов.
// Тема части: как выбрать один абзац из двух одинаковых (class), когда class, а когда id, поломки селекторов (решётка вместо точки,
// не та буква в имени), правило по id целиком. Прежние из l02.jsx: 5 (class или id для трёх новостей) → t2, 4 (Sport и sport) → t4;
// новые: t1 (как покрасить только один абзац), t3 (решётка вместо точки), t5 (какое правило для id записано верно).
// Лишняя точка в HTML — тоже поломка части, но в вопрос не вошла (см. отчёт).
// Верные ответы: C, B, D, A, C. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'selektory';
// Короткая запись — только style и теги (для вопросов с длинными вариантами: на маленьком телефоне место нужно странице).
const c2Mini = (css, body) => `<style>\n${css.split('\n').map((l) => '  ' + l).join('\n')}\n</style>\n${body}`;
const QS = [
  { id: 'css-02q2t1', target: 'css-02q2', ptype: 'CSS', tag: 'bitta-abzas', correct: 2,
    vis: (L) => { const T = aqL(L); const src = c2Mini('p { color: red; }', `<p>${T('Matematika', 'Математика', 'Maths')}</p>\n<p>${T('Futbol', 'Футбол', 'Football')}</p>`); return <WqVis code={src} html={src} mark={[2]} />; },
    uz: { ctx: "Ikkalasi qizil. Faqat ikkinchisi ko'k bo'lsin.", q: "Buning uchun nima qilamiz?", opts: ["p qoidasida qizilni ko'k qilamiz", "Ikkinchi abzasni h1 qilamiz", "Ikkinchi abzasga class beramiz", "Qoidani p emas, body uchun yozamiz"],
      ok: "Xuddi shunday! Class bilan ikkinchi abzasni ajratib, unga alohida qoida yozamiz. Birinchisi qizil qoladi.", hint: "p qoidasi ikkalasini tanlaydi. Bitta abzasni ajratish uchun unga nima beramiz?", alt: "Ikkita bir xil qizil abzas" },
    ru: { ctx: 'Оба красные. Только второй должен стать синим.', q: 'Что для этого сделать?', opts: ['В правиле p меняем цвет на синий', 'У второго абзаца меняем p на h1', 'Второму абзацу даём свой class', 'Пишем правило не для p, а для body'],
      ok: 'Верно! С class второй абзац можно отделить и написать для него своё правило. Первый останется красным.', hint: 'Правило p выбирает оба сразу. Что дать одному абзацу, чтобы отличить его от другого?', alt: 'Два одинаковых красных абзаца' },
    en: { ctx: 'Both are red. Only the second should turn blue.', q: 'What do we do for that?', opts: ['In the p rule, change red to blue', 'Change the second p into an h1', 'Give the second paragraph a class', 'Write the rule for body, not p'],
      ok: 'Exactly! With a class we can tell the second paragraph apart and write its own rule. The first stays red.', hint: 'The p rule picks both at once. What can we give one paragraph to tell it apart?', alt: 'Two identical red paragraphs' } },
  { id: 'css-02q2t2', target: 'css-02q2', ptype: 'CSS', tag: 'class-yoki-id', correct: 1,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<p ___>${T('Futbol', 'Футбол', 'Football')}</p>\n<p ___>${T('Basketbol', 'Баскетбол', 'Basketball')}</p>\n<p ___>${T('Tennis', 'Теннис', 'Tennis')}</p>`} mark={[1, 2, 3]} />; },
    uz: { ctx: "Uchta sport yangiligi bitta qoida bilan bir xil ko'k bo'lishi kerak.", q: "Ularga nima beramiz?", opts: ["Hammasiga bir xil id", "Hammasiga bir xil class", "Har biriga alohida boshqa class", "Faqat birinchisiga id"],
      ok: "Juda zo'r! Bitta class ko'p elementda bo'lishi mumkin, xuddi navbatchi nishoni kabi. id esa sahifada bitta bo'ladi.", hint: "id pasport raqamiga o'xshaydi: sahifada bittagina bo'ladi. Bir nechta elementga bir xil narsa kerak bo'lsa-chi?", alt: "Uchta abzas, atributi bo'sh" },
    ru: { ctx: 'Три спортивные новости должны стать синими одним общим правилом.', q: 'Что мы им дадим?', opts: ['Всем один и тот же id', 'Всем один и тот же class', 'Каждой отдельный другой class', 'id только первой'],
      ok: 'Отлично! Один класс может стоять на многих элементах, как бейджик дежурного. А id на странице один.', hint: 'id — как номер паспорта: на странице только один. А если одно и то же нужно нескольким?', alt: 'Три абзаца с пустым атрибутом' },
    en: { ctx: 'Three sport news items should all turn the same blue with one rule.', q: 'What do we give them?', opts: ['The same id to all', 'The same class to all', 'A different class to each one', 'An id to the first only'],
      ok: 'Great! One class can sit on many elements, like a duty badge. An id is only one per page.', hint: 'An id is like a passport number: only one per page. What if several things need the same?', alt: 'Three paragraphs with an empty attribute' } },
  { id: 'css-02q2t3', target: 'css-02q2', ptype: 'CSS', tag: 'panjara-nuqta', correct: 3,
    vis: (L) => { const T = aqL(L); const src = c2Mini('#logo { color: orange; }', `<h1 class="logo">${T('Kodi kinoteatri', 'Кинотеатр Коди', 'Kodi cinema')}</h1>`); return <WqVis code={src} html={src} mark={[2, 4]} />; },
    uz: { ctx: "Sarlavha to'q sariq bo'lmadi, qora qoldi.", q: "Qoidada nima buzilgan?", opts: ["Nom HTML va CSS kodida har xil yozilgan", "Rang color emas, background bilan", "Sarlavha style ichida turishi kerak", "Panjara emas, nuqta qo'yish kerak"],
      ok: "Qoyil! Panjara bilan brauzer logo nomli id qidirdi, sarlavhada esa class bor. Class oldiga nuqta qo'yamiz.", hint: "HTML kodida sarlavhada class atributi turibdi, id emas. CSS kodida class nomi oldidan qaysi belgi qo'yiladi?", alt: "Qora sarlavha va panjarali qoida" },
    ru: { ctx: 'Заголовок не стал оранжевым, остался чёрным.', q: 'Что сломано в правиле?', opts: ['Имена в HTML и CSS не совпадают', 'Цвет задаёт не color, а background', 'Заголовок надо перенести в style', 'Нужна точка вместо решётки в CSS'],
      ok: 'Здорово! Решёткой браузер искал id logo, а у заголовка стоит class. Перед именем класса ставим точку.', hint: 'В HTML у заголовка стоит атрибут class, а не id. Какой знак ставят в CSS перед именем класса?', alt: 'Чёрный заголовок и правило с решёткой' },
    en: { ctx: 'The heading stayed black instead of orange.', q: 'What is broken in the rule?', opts: ['The names differ in HTML and CSS', 'It needs background, not color', 'The heading belongs inside style', 'A class needs a dot, not a hash'],
      ok: 'Nice work! A hash made the browser look for an id logo, but the heading has a class. A class gets a dot.', hint: 'In HTML the heading has a class attribute, not an id. Which sign goes before a class name in CSS?', alt: 'A black heading and a rule with a hash' } },
  { id: 'css-02q2t4', target: 'css-02q2', ptype: 'CSS', tag: 'buzuq', correct: 0,
    vis: (L) => { const T = aqL(L); const src = c2Mini('.Sport { color: blue; }', `<p class="sport">${T('Futbol', 'Футбол', 'Football')}</p>\n<p class="sport">${T('Tennis', 'Теннис', 'Tennis')}</p>`); return <WqVis code={src} html={src} mark={[2, 4, 5]} />; },
    uz: { ctx: "Ikkala abzas ko'k bo'lishi kerak edi, lekin qora qoldi.", q: "Qoida nega ishlamayapti?", opts: ['Nomlar bir xil emas: Sport va sport', "Nuqta o'rniga panjara belgisi kerak", 'Bitta class ikki abzasda ishlamaydi', "color o'rniga background-color kerak"],
      ok: "Ana, tuzoq shu yerda ekan! Class nomi harfi-harfiga mos kelishi kerak: katta S bilan yozilgan Sport boshqa nom bo'ladi.", hint: "CSS kodidagi nomni HTML kodidagi nom bilan solishtiring. Birinchi harflariga qarang.", alt: "Qora qolgan ikki abzas va ularning qoidasi" },
    ru: { ctx: 'Оба абзаца должны были стать синими, но остались чёрными.', q: 'Почему правило не работает?', opts: ['Разные имена: Sport и sport', 'Нужна решётка вместо точки', 'Класс не бывает на двух абзацах', 'Нужен background-color'],
      ok: 'Вот где ловушка! Имя класса должно совпадать буква в букву: Sport с большой S — другое имя.', hint: 'Сравни имя в CSS с именем в HTML. Посмотри на первые буквы.', alt: 'Два чёрных абзаца и их правило' },
    en: { ctx: 'Both paragraphs should have turned blue, but they stayed black.', q: 'Why doesn’t the rule work?', opts: ['The names differ: Sport, sport', 'It needs # instead of a dot', 'A class can’t be on two paragraphs', 'It needs background-color'],
      ok: 'That’s the trap! A class name must match letter for letter: Sport with a capital S is a different name.', hint: 'Compare the name in CSS with the name in HTML. Look at the first letters.', alt: 'Two black paragraphs and their rule' } },
  { id: 'css-02q2t5', target: 'css-02q2', ptype: 'CSS', tag: 'butun-qoida', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<h1 id="bosh">${T('Mening sahifam', 'Моя страница', 'My page')}</h1>\n<p>${T('Salom!', 'Привет!', 'Hello!')}</p>`} mark={[1]} />; },
    uz: { ctx: "Sarlavhada id atributi bor. Uni binafsha qilmoqchimiz.", q: "Qaysi qoida to'g'ri yozilgan?", opts: ['bosh { color: purple; }', '#bosh { color purple; }', '#bosh { color: purple; }', '# bosh { color: purple; }'],
      ok: "Aynan shu! id selektori panjara belgisi bilan boshlanadi, nom unga yopishib turadi, xususiyat bilan qiymat o'rtasida esa ikki nuqta bo'ladi.", hint: "Qoidani boshidan oxirigacha tekshirib chiqing: selektor ham, nom ham, xususiyat bilan qiymat o'rtasidagi belgi ham joyidami?", alt: "id atributli sarlavha" },
    ru: { ctx: 'У заголовка есть атрибут id. Хотим сделать его фиолетовым.', q: 'Какое правило написано верно?', opts: ['bosh { color: purple; }', '#bosh { color purple; }', '#bosh { color: purple; }', '# bosh { color: purple; }'],
      ok: 'Точно так! Селектор id начинается с решётки, имя пишется слитно с ней, а между свойством и значением стоит двоеточие.', hint: 'Проверь правило от начала до конца: селектор, имя и место между свойством и значением — всё ли на месте?', alt: 'Заголовок с атрибутом id' },
    en: { ctx: 'The heading has an id attribute. We want to make it purple.', q: 'Which rule is written correctly?', opts: ['bosh { color: purple; }', '#bosh { color purple; }', '#bosh { color: purple; }', '# bosh { color: purple; }'],
      ok: 'That’s the one! An id selector starts with a hash, the name is written right after it, and a colon goes between the property and the value.', hint: 'Check the rule from start to end: the selector, the name and the spot between the property and the value. Is everything in place?', alt: 'A heading with an id attribute' } }
];
