// =============================================================================
// ТЕСТЫ К УРОКУ 1 «Что такое Bootstrap и как его подключить» (часть 1 урока Bootstrap 1 «Введение», 30.11.2026) — 5 вопросов.
// Тема части: Bootstrap — готовый CSS, написанный другими (мы ставим имена классов); опыт «link приносит правила, class их
// включает»; сайт getbootstrap.com → Read the docs → Getting started → Install, блок CDN; link — в head, script — в конце body.
// Alert своими словами и поломки — часть 2, здесь их нет.
// Вопросы 2 (нет строки link) и 3 (строка script в конце body) — прежние из l01.jsx (t1 и t2), 1 (что такое Bootstrap),
// 4 (link есть, class нет) и 5 (страница Install на сайте) — новые.
// Верные ответы: B, C, A, D, B. Страница — честная: CSS Bootstrap 6 (bs={BS_CSS}) или голая без строки link. Апостроф — ASCII «'».
// =============================================================================
const SLUG = 'vvedenie';
const b1Doc = (head, body) => `<head>\n${head.map((l) => '  ' + l).join('\n')}\n</head>\n<body>\n${body.map((l) => '  ' + l).join('\n')}\n</body>`;
const B1_LINK = '<link href="…/bootstrap.min.css" rel="stylesheet">';
const b1Text = (T) => T("Robot to'garagiga yozilish ochiq!", 'Запись в кружок роботов открыта!', 'Robot club sign-up is open!');
const b1Alert = (T, cls) => `<div class="${cls}" role="alert">${b1Text(T)}</div>`;
const b1H1 = (T) => `<h1>${T("Robot to'garagi", 'Кружок роботов', 'Robot club')}</h1>`;
const QS = [
  { id: 'bootstrap-01q1t1', target: 'bootstrap-01q1', ptype: 'Bootstrap', tag: 'bootstrap', correct: 1,
    vis: (L) => { const T = aqL(L); const body = [b1Alert(T, 'alert theme-info')]; return <WqVis code={b1Doc([B1_LINK], body)} html={body.join('\n')} bs={BS_CSS} mark={[2, 5]} />; },
    uz: { ctx: "Kodi bitta ham CSS qoidasi yozmadi, lekin e'lon chiroyli bo'lib qoldi.", q: "Bootstrap o'zi nima?", opts: ["Kompyuterga o'rnatiladigan dastur", "Boshqalar yozib qo'ygan tayyor CSS", "HTML o'rniga keladigan yangi til", 'Chiroyli saytlar uchun brauzer'],
      ok: "Ana shunday! Qoidalarni Bootstrap allaqachon yozib qo'ygan. Biz class ichiga faqat uning so'zlarini qo'yamiz.", hint: "Kodda link qatori va class so'zlari bor. Qoidalar qayerdan keldi: Kodi yozdimi yoki tayyor fayldanmi?", alt: "Bootstrap ulangan kod va chiroyli e'lon" },
    ru: { ctx: 'Коди не написал ни одного правила CSS, а объявление стало красивым.', q: 'Что такое Bootstrap?', opts: ['программа, которую устанавливают', 'готовый CSS, написанный другими', 'новый язык вместо HTML', 'браузер для красивых сайтов'],
      ok: 'Так и есть! Правила уже написал Bootstrap. Мы только ставим в class его слова.', hint: 'В коде есть строка link и слова в class. Откуда взялись правила: их написал Коди или они из готового файла?', alt: 'Код с подключённым Bootstrap и красивое объявление' },
    en: { ctx: 'Kodi didn’t write a single CSS rule, yet the alert looks nice.', q: 'What is Bootstrap?', opts: ['a program you install on a computer', 'ready-made CSS written by others', 'a new language instead of HTML', 'a browser for pretty websites'],
      ok: 'That’s it! Bootstrap has already written the rules. We only put its words in class.', hint: 'The code has a link line and class words. Where did the rules come from: did Kodi write them, or a ready-made file?', alt: 'Code with Bootstrap connected and a nice alert' } },
  { id: 'bootstrap-01q1t2', target: 'bootstrap-01q1', ptype: 'Bootstrap', tag: 'link', correct: 2,
    vis: (L) => { const T = aqL(L); const body = [b1H1(T), b1Alert(T, 'alert theme-info')]; return <WqVis code={b1Doc([`<title>${T("To'garak", 'Кружок', 'Club')}</title>`], body)} html={body.join('\n')} mark={[1, 2, 3]} />; },
    uz: { ctx: "Kodda Bootstrap class so'zlari bor, lekin sahifa oddiy ko'rinyapti.", q: 'Nima yetishmayapti?', opts: ['body oxirida script qatori', "div ichida yana bitta class so'zi", 'head ichida link qatori', "title ichida Bootstrap so'zi"],
      ok: "To'ppa-to'g'ri! Bootstrap qoidalari link qatori orqali ulanadi. Usiz brauzer bu class so'zlarini tanimaydi.", hint: "Bootstrapning chiroyli ko'rinishi qayerdan keladi? Darsda saytdan qaysi qatorni nusxalab, head ichiga qo'ygan edik?", alt: 'link qatorisiz kod va oddiy sahifa' },
    ru: { ctx: 'В коде есть классы Bootstrap, но страница выглядит обычной.', q: 'Чего не хватает?', opts: ['строки script в конце body', 'ещё одного слова в class у div', 'строки link внутри head', 'слова Bootstrap внутри title'],
      ok: 'Верно! Правила Bootstrap подключает строка link. Без неё браузер не знает этих слов в class.', hint: 'Откуда берётся красивый вид Bootstrap? Какую строку в уроке копировали с сайта и вставляли в head?', alt: 'Код без строки link и обычная страница' },
    en: { ctx: 'The code has Bootstrap classes, but the page looks plain.', q: 'What is missing?', opts: ['a script line at the end of body', 'one more word in the div class', 'a link line inside head', 'the word Bootstrap inside title'],
      ok: 'Right! Bootstrap’s rules come in through the link line. Without it the browser doesn’t know these class words.', hint: 'Where does Bootstrap’s nice look come from? Which line did we copy from the site and paste into head?', alt: 'Code without a link line and a plain page' } },
  { id: 'bootstrap-01q1t3', target: 'bootstrap-01q1', ptype: 'Bootstrap', tag: 'script', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={b1Doc([B1_LINK], [b1Alert(T, 'alert theme-info'), '___'])} mark={[6]} />; },
    uz: { ctx: 'Saytdan ikkita qator olinadi. Birinchisi allaqachon head ichida turibdi.', q: "body oxiridagi bo'sh joyga qaysi qator qo'yiladi?", opts: ['<script type="module" src="…/bootstrap.bundle.min.js">', '<link href="…/bootstrap.min.css" rel="stylesheet">', '<style> .alert { color: blue; } </style>', '<meta name="viewport" content="width=device-width">'],
      ok: "Qoyil! Ikkinchi qator — script: u tugma va e'lonlarni jonlantiradi. U yopuvchi body tegidan oldin turadi.", hint: 'head ichida CSS qatori bor. Saytdagi CDN blokida yana qaysi fayl bor edi: css yoki js?', alt: "body oxirida bo'sh joy qolgan kod" },
    ru: { ctx: 'С сайта берут две строки. Первая уже стоит в head.', q: 'Какая строка ставится на пустое место в конце body?', opts: ['<script type="module" src="…/bootstrap.bundle.min.js">', '<link href="…/bootstrap.min.css" rel="stylesheet">', '<style> .alert { color: blue; } </style>', '<meta name="viewport" content="width=device-width">'],
      ok: 'Здорово! Вторая строка — script: она оживляет кнопки и объявления. Её место — в конце body.', hint: 'В head уже есть строка CSS. Какой ещё файл был в блоке CDN на сайте: css или js?', alt: 'Код с пустым местом в конце body' },
    en: { ctx: 'Two lines are taken from the site. The first one is already in head.', q: 'Which line goes in the empty spot at the end of body?', opts: ['<script type="module" src="…/bootstrap.bundle.min.js">', '<link href="…/bootstrap.min.css" rel="stylesheet">', '<style> .alert { color: blue; } </style>', '<meta name="viewport" content="width=device-width">'],
      ok: 'Nice work! The second line is the script: it brings buttons and alerts to life. It goes right before the closing body tag.', hint: 'head already has the CSS line. Which other file was in the CDN block on the site: css or js?', alt: 'Code with an empty spot at the end of body' } },
  { id: 'bootstrap-01q1t4', target: 'bootstrap-01q1', ptype: 'Bootstrap', tag: 'class', correct: 3,
    vis: (L) => { const T = aqL(L); const body = [`<div role="alert">${b1Text(T)}</div>`]; return <WqVis code={b1Doc([B1_LINK], body)} html={body.join('\n')} bs={BS_CSS} mark={[5]} />; },
    uz: { ctx: "link qatori head ichida turibdi, lekin e'lon oddiy matn bo'lib qoldi.", q: "E'longa nima yetishmayapti?", opts: ['body oxirida script qatori', 'head ichida yana bitta link', "Inglizcha e'lon matni", 'class ichida alert theme-info'],
      ok: "Topdingiz! link qoidalarni olib keladi, class esa ularni yoqadi. class bo'lmasa, alert qoidasi ishlamaydi.", hint: "Darsdagi tajriba esingizdami? Unda ikkita o'chirgich bor edi: link va class. Bu kodda qaysi biri yo'q?", alt: "class yozilmagan e'lon va uning kodi" },
    ru: { ctx: 'Строка link стоит в head, а объявление осталось простым текстом.', q: 'Чего не хватает объявлению?', opts: ['строки script в конце body', 'второй строки link в head', 'английского текста объявления', 'слов alert theme-info в class'],
      ok: 'Точно! link приносит правила, а class их включает. Без class правило alert не работает.', hint: 'Помнишь опыт с переключателями link и class? Чего из них нет в этом коде?', alt: 'Объявление без class и его код' },
    en: { ctx: 'The link line is in head, but the alert stayed plain text.', q: 'What is the alert missing?', opts: ['a script line at the end of body', 'a second link line in head', 'English text in the alert', 'the words alert theme-info in class'],
      ok: 'Got it! link brings the rules, and class switches them on. Without class the alert rule does nothing.', hint: 'Remember the experiment with the link and class switches? Which one is missing in this code?', alt: 'An alert without class and its code' } },
  { id: 'bootstrap-01q1t5', target: 'bootstrap-01q1', ptype: 'Bootstrap', tag: 'docs', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={b1Doc(['___'], [b1Alert(T, 'alert theme-info')])} mark={[2]} />; },
    uz: { ctx: "head ichi bo'm-bo'sh. link va script qatorlarini getbootstrap.com saytidan olamiz.", q: 'Ular saytning qaysi sahifasida turibdi?', opts: ['Components → Alert', 'Getting started → Install', 'Utilities → Colors', 'Content → Typography'],
      ok: "Juda zo'r! Getting started ichidagi Install sahifasida CDN bo'limi bor. link va script o'sha yerda turadi.", hint: "Read the docs bosilganda qaysi sahifa birinchi ochilgan edi? Darsdagi ko'rsatuv esingizdami?", alt: "head ichi bo'sh kod" },
    ru: { ctx: 'В head пусто. Строки link и script берём с getbootstrap.com.', q: 'На какой странице сайта они лежат?', opts: ['Components → Alert', 'Getting started → Install', 'Utilities → Colors', 'Content → Typography'],
      ok: 'Отлично! В Getting started на странице Install есть раздел CDN. Строки link и script — там.', hint: 'Какая страница открылась первой после Read the docs? Вспомни показ в уроке.', alt: 'Код с пустым head' },
    en: { ctx: 'head is empty. We take the link and script lines from getbootstrap.com.', q: 'On which page of the site are they?', opts: ['Components → Alert', 'Getting started → Install', 'Utilities → Colors', 'Content → Typography'],
      ok: 'Great! The Install page in Getting started has a CDN section. The link and script lines are there.', hint: 'Which page opened first after Read the docs? Think back to the demo in the lesson.', alt: 'Code with an empty head' } }
];
