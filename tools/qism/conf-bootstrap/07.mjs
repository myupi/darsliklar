// Урок 7 модуля Bootstrap «Navbar и Pagination» двумя частями (tools/qism/build.mjs 07 bootstrap): сквозные уроки 13 и 14.
// Часть 1 «Navbar: строка меню» — s1…t3 (узкий экран, из чего Navbar, три ширины, ☰ и ящик drawer, Navbar с сайта, цвет и active,
// сборка по порядку) + вывод E1: разгадка «два меню» (одно меню сворачивается само) на материале части 1 (riddleInE1) и вопрос-интрига
// «а новости? как их листать» — страницы покажет часть 2.
// Часть 2 «Pagination: номера страниц» — крючок H2 (меню готово, номера страниц столбиком) + s10…w1 + итог S17 (без разгадки — она в E1).
// Ссылки на номера других уроков («из первого урока», «четвёртого урока») заменены темами через textFixes: после деления номера сквозные.
const commonEdits = [
  ["  const store = useStore();\n  const mine = store.get('myLink');\n", ''],
  ["const nv = mine ? ownNav(mine, 'nav-link') : NAV_FULL;", 'const nv = NAV_FULL;']
];

const textFixes = [
  // Часть 1: в крючке только меню — номеров страниц на странице нет (они в части 2).
  ["const n = on ? NAV_FULL : NAV_PLAIN, pg = on ? PAG_FULL : PAG_PLAIN;", 'const n = on ? NAV_FULL : NAV_PLAIN, pg = null;'],
  ["Bo'limlar havolalari bir-birining ostida turibdi, sahifa raqamlari ham ro'yxat bo'lib ketgan.", "Bo'limlar havolalari bir-birining ostida turibdi."],
  ['Ссылки разделов стоят столбиком, номера страниц тоже превратились в список.', 'Ссылки разделов стоят столбиком.'],
  ['The section links are stacked, and the page numbers turned into a list too.', 'The section links are stacked.'],
  [" Pastda sahifa raqamlari chiroyli bir qatorga tizildi.", " Yangiliklar endi darrov ko'rinib turibdi."],
  [' Внизу номера страниц аккуратно в один ряд.', ' Новости теперь сразу на виду.'],
  [' At the bottom the page numbers sit neatly in one row.', ' The news is right in view now.'],
  ["askDone: L3('Navbar · Pagination', 'Navbar · Pagination', 'Navbar · Pagination')", "askDone: L3('Navbar', 'Navbar', 'Navbar')"],
  // Номера других уроков → темы.
  ["Birinchi darsdagi script qatorini qo'ydim", "Saytdan olingan script qatorini qo'ydim"],
  ['Поставил строку script из первого урока и нажал', 'Поставил строку script, которую мы уже брали с сайта, и нажал'],
  ['I added the script line from lesson one and tapped', 'I added the script line we already took from the site and tapped'],
  ["Ikkinchi darsdagi bg so'zlari bu yerda ham ishlaydi.", "Ranglar darsidagi bg so'zlari bu yerda ham ishlaydi."],
  ['Слова bg из второго урока работают и здесь.', 'Слова bg из урока про цвета работают и здесь.'],
  ['The bg words from lesson two work here too.', 'The bg words from the colors lesson work here too.'],
  ["Bu so'z to'rtinchi darsdan tanish.", "Bu so'z flex darsidan tanish."],
  ['Это слово знакомо по четвёртому уроку.', 'Это слово знакомо по уроку про flex.'],
  ['You know this word from lesson four.', 'You know this word from the flex lesson.'],
  ["To'rtinchi darsdagi o'rtaga qo'yish so'zi esingizdami?", "Flex darsidagi o'rtaga qo'yish so'zi esingizdami?"],
  ['Вспомни слово выравнивания посередине из четвёртого урока.', 'Вспомни слово выравнивания посередине из урока про flex.'],
  ['Remember the centering word from lesson four.', 'Remember the centering word from the flex lesson.'],
  ["buning uchun birinchi darsdagi script qatori kerak.", "buning uchun saytdan olingan script qatori kerak."],
  ['для этого нужна строка script из первого урока.', 'для этого нужна строка script, взятая с сайта.'],
  ['and that needs the script line from lesson one.', 'and that needs the script line taken from the site.'],
  // Часть 2: крючок H2 уже показал номера столбиком — S10 не повторяет его, а сразу зовёт их выстроить.
  ["Endi sahifa raqamlariga o'tamiz. Hozir ular oddiy ro'yxat bo'lib, bir-birining ostida turibdi. Qarang.", "Keling, shu raqamlarni Bootstrap so'zlari bilan bir qatorga tizamiz. Qarang."],
  ['Теперь номера страниц. Сейчас это простой список, они стоят друг под другом. Смотри.', 'Давай выстроим эти номера в ряд словами Bootstrap. Смотри.'],
  ['Now page numbers. Right now they’re a plain list, stacked. Watch.', 'Let’s line these numbers up in a row with Bootstrap words. Watch.'],
  // Итог части 2: без «седьмого урока»; дальше — формы.
  ["Tabriklayman! Siz yettinchi darsni tugatdingiz.", "Tabriklayman! Menyu satri ham, sahifa raqamlari ham tayyor."],
  ['Ура! Ты прошёл седьмой урок.', 'Ура! Строка меню и номера страниц готовы.'],
  ['Hooray! You finished the seventh lesson.', 'Hooray! The menu bar and the page numbers are ready.']
];

export default {
  textFixes,
  course: 'bootstrap',
  dir: 'tools/bsnav',
  src: 'bsnav.src.jsx',
  screens: 'bsnav-screens.jsx',
  lessonId: 'bootstrap-07-navbar-i-pagination',
  slug: 'navbar-i-pagination',
  riddleInE1: true,
  achievement: 'S17',
  lessonTitleParts: [
    { uz: '13-dars. Navbar: menyu satri', ru: 'Урок 13. Navbar: строка меню', en: 'Lesson 13. Navbar: the menu bar' },
    { uz: "14-dars. Pagination: sahifa raqamlari", ru: 'Урок 14. Pagination: номера страниц', en: 'Lesson 14. Pagination: page numbers' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 'x1', code: 'EXPERIMENT', Comp: X1 }, { id: 's4', code: 'SHOW', Comp: S4 },
  { id: 'g1', code: 'SHOW', Comp: G1 }, { id: 't1', code: 'LEVEL-1', Comp: T1 },
  { id: 's7', code: 'SHOW', Comp: S7 }, { id: 't2', code: 'LEVEL-2', Comp: T2 }, { id: 't3', code: 'LEVEL-2', Comp: T3 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's10', code: 'SHOW', Comp: S10 }, { id: 'g2', code: 'SHOW', Comp: G2 }, { id: 'x3', code: 'EXPERIMENT', Comp: X3 }, { id: 't4', code: 'LEVEL-2', Comp: T4 },
  { id: 'q1', code: 'CHECK', Comp: Q1 }, { id: 't6', code: 'CHECK', Comp: T6 },
  { id: 'w1', code: 'LEVEL-3', Comp: W1 },
  { id: 's17', code: 'ACHIEVEMENT', Comp: S17 }` }
  ],
  // Часть 1: в крючке только меню, поэтому в «этом уроке» — одна тема.
  s1Done: {
    uz: [["Bugun menyu satri va sahifa raqamlarini yasaymiz.", "Bugun menyu satrini yasaymiz."]],
    ru: [['Сегодня делаем строку меню и номера страниц.', 'Сегодня делаем строку меню.']],
    en: [['Today we make a menu bar and page numbers.', 'Today we make a menu bar.']]
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Menyu satriga qarang', ru: 'Посмотри на строку меню', en: 'Look at the menu bar' },
    next: { uz: 'Keyingi dars: Pagination, sahifa raqamlari', ru: 'Следующий урок: Pagination, номера страниц', en: 'Next lesson: Pagination, page numbers' },
    roles: true,
    say: [
      { k: 'riddle', text: {
        uz: "Esingizdami, men telefon va noutbuk uchun ikki xil menyu kerak deb o'ylagandim? Mana, telefon: havolalar ☰ tugmasi ortiga yashirinib turibdi. Planshetga o'tsam, xuddi shu menyu qatorga chiqadi. Demak, menyu bitta ekan, adashganimni tan olaman.",
        ru: 'Помнишь, я думал, что для телефона и ноутбука нужны два разных меню? Вот телефон: ссылки спрятались за кнопку ☰. А на планшете это же самое меню выйдет в ряд. Значит, меню одно, и я ошибся.',
        en: 'Remember, I thought a phone and a laptop needed two different menus? Here’s the phone: the links hide behind the ☰ button. On a tablet this same menu comes out in a row. So there’s one menu, and I was wrong.' } },
      { k: 'nav', text: {
        uz: "Mana planshet, qarang: havolalar o'sha-o'sha, lekin endi qatorda turibdi-ku! Buni md:navbar-expand qiladi: keng ekranda havolalar qatorga chiqadi, tor ekranda esa ☰ ortiga yashirinadi.",
        ru: 'Вот планшет, смотри: ссылки те же, но теперь стоят в ряд! Всё делает md:navbar-expand: на широком экране ряд, на узком ☰.',
        en: 'Here’s the tablet, look: the same links, but now they stand in a row! It’s all md:navbar-expand: a row on a wide screen, ☰ on a narrow one.' } },
      { k: 'drw', text: {
        uz: "☰ tugmasi havolalar qutisini ochadi. Bu quti drawer deyiladi, ya'ni yon tomondan chiqadigan tortma degani. U ishlashi uchun kod oxirida script qatori turishi kerak.",
        ru: 'Кнопка ☰ открывает ящик со ссылками. По-английски ящик — drawer, то есть выдвижная панель сбоку. Чтобы он работал, в конце кода должна стоять строка script.',
        en: 'The ☰ button opens the drawer with the links. In English it’s a drawer, a panel that slides in from the side. It works only if the script line is at the end of the code.' } },
      { k: 'site', text: {
        uz: "Menyu satrini ham saytdan nusxalab oldik: Components bo'limida Navbar sahifasi bor. Keyin nom va havolalarni o'zimizniki qildik.",
        ru: 'Строку меню мы тоже скопировали с сайта: в разделе Components есть страница Navbar. А потом сделали название и ссылки своими.',
        en: 'We copied the menu bar from the site too: Components has a Navbar page. Then we made the name and the links our own.' } },
      { k: null, text: {
        uz: "Lekin to'garakda yangiliklar ko'payib ketsa-chi? Hozir ular bitta uzun ro'yxat bo'lib turibdi. Ularni sahifalarga qanday bo'lamiz, sizningcha?",
        ru: 'А что, если новостей в кружке станет много? Сейчас они лежат одним длинным списком. Как думаешь, как разделить их на страницы?',
        en: 'But what if the club gets lots of news? Right now it’s one long list. How do you think we can split it into pages?' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Raqamlar', ru: 'Номера', en: 'Numbers' },
    ask: { uz: 'Raqamlarga qarang', ru: 'Посмотри на номера', en: 'Look at the numbers' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Menyu satri tayyor! Yangiliklar ko'payib ketsa, ularni sahifalarga bo'lamiz. Mana, sahifa raqamlari, lekin ular oddiy ro'yxat bo'lib, bir-birining ostida turibdi. Bunday raqamlarni bosgingiz keladimi?",
        ru: 'Строка меню готова! Когда новостей станет много, мы разделим их на страницы. Вот номера страниц, но они стоят друг под другом, как простой список. Хочется такие номера нажимать?',
        en: 'The menu bar is ready! When there’s lots of news, we’ll split it into pages. Here are the page numbers, but they stand one under another like a plain list. Would you want to tap numbers like that?' } },
      { k: null, text: {
        uz: "Albatta, yo'q! Raqamlar tugmachalardek bir qatorda turishi, ochiq sahifa esa ajralib turishi kerak. Buning uchun Bootstrapda qanaqa so'zlar bor ekan? Birga topamiz.",
        ru: 'Конечно, нет! Они должны стоять в один ряд, как кнопочки, а открытая страница должна выделяться. Какие для этого есть слова в Bootstrap? Найдём вместе.',
        en: 'Of course not! They should sit in one row like little buttons, and the open page should stand out. Which words does Bootstrap have for that? Let’s find them together.' } }
    ]
  },
  e1Edits: commonEdits.concat([
    ['pageH(pick, nv, 1, PAG_FULL)', 'pageH(pick, nv, 1, null)'],
    ['codeLines(pick, nv, PAG_FULL, { hl: hlk', 'codeLines(pick, nv, null, { hl: hlk'],
    ["{['nav', 'drw', 'pag', 'site'].map((k) => (", "{['nav', 'drw', 'site'].map((k) => ("],
    ["curK === 'pag' ? { pul: 'is-hl' } : curK === 'site' ? { script: 'is-hl' } : {}", '{}'],
    ["i === 0 ? 'embarrassed' : 'point'", "i === 0 ? 'smile' : 'point'"]
  ]),
  h2Edits: commonEdits.concat([
    ['pageH(pick, nv, 1, PAG_FULL)', 'pageH(pick, nv, null, PAG_PLAIN)'],
    ['codeLines(pick, nv, PAG_FULL, { hl: hlk', 'codeLines(pick, nv, PAG_PLAIN, { hl: hlk'],
    ["{['nav', 'drw', 'pag', 'site'].map((k) => (", "{['nav', 'drw'].map((k) => ("]
  ])
};
