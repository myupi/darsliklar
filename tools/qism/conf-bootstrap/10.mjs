// Урок 10 Bootstrap «Menu и Dialog» двумя частями (tools/qism/build.mjs 10 bootstrap): сквозные уроки 19 и 20.
// Часть 1 «Menu: выпадающее меню» — s1, s2, x1, g1, t1, s6, t2 (menu и menu-item, data-bs-toggle="menu" и строка script, меню с сайта,
// menu-header и menu-divider) + вывод E1: меню — без длинного кода (вопрос из s1), интрига — кнопка «Правила» из начала.
// Часть 2 «Dialog: окно на странице» — крючок H2 (кнопка «Правила» и загадка «для окна нужна отдельная страница») + s8…s18.
// Загадка про окно целиком относится к части 2: в S1 части 1 её нет (s1Riddle — вопрос про меню), задаёт её H2,
// а разгадка остаётся в итоге части 2 (riddleInE1 нет). Номера старых уроков в текстах — через textFixes.
const commonEdits = [
  ["  const store = useStore();\n  const mine = store.get('myItem');\n", ''],
  ["  const m = menuO({ items: MENU_FULL.items.concat(mine ? [{ kind: 'item', cls: 'menu-item', text: mine, k: 'own' }] : []) });\n", '  const m = MENU_FULL;\n']
];
const HLK = "const hlk = curK === 'riddle' ? { menu: 'is-hl', dlg: 'is-hl' } : curK === 'menu' ? { mbtn: 'is-hl', menu: 'is-hl' } : curK === 'dlg' ? { tbtn: 'is-hl', dlg: 'is-hl' } : curK === 'site' ? { script: 'is-hl' } : {};";

const textFixes = [
  // «Строка script с первого урока»: после деления номер урока не называем.
  ["Pastda birinchi darsdagi script qatori bor, shuning uchun ishlaydi.", "Pastda Bootstrapni ulaganimizdagi script qatori bor, shuning uchun ishlaydi."],
  ['Внизу есть строка script с первого урока, поэтому работает.', 'Внизу стоит строка script, которую мы добавили при подключении Bootstrap, поэтому работает.'],
  ['The script line from lesson one is at the bottom, so it works.', 'The script line we added when connecting Bootstrap is at the bottom, so it works.'],
  ["Ularni birinchi darsdagi script qatori ishlatadi.", "Ularni Bootstrapni ulaganimizdagi script qatori ishlatadi."],
  ['Работает всё благодаря строке script с первого урока.', 'Работает всё благодаря строке script, которую мы добавили при подключении Bootstrap.'],
  ['The script line from lesson one makes it all work.', 'The script line we added when connecting Bootstrap makes it all work.'],
  // Итог части 2: не «десятый урок», а что готово; следующий урок — финальный проект.
  ["Siz o'ninchi darsni tugatdingiz. Keyingi darsda yakuniy loyiha bor:", "Menyu ham, oyna ham tayyor, hammasini o'zingiz yasadingiz. Keyingi darsda yakuniy loyiha bor:"],
  ['Ты прошёл десятый урок. Следующий урок — финальный проект:', 'Меню и окно готовы, ты собрал всё сам. Следующий урок — финальный проект:'],
  ['You finished the tenth lesson. Next comes the final project:', 'The menu and the window are ready, and you built it all yourself. Next comes the final project:']
];

export default {
  course: 'bootstrap',
  dir: 'tools/bs9',
  src: 'bs9.src.jsx',
  screens: 'bs9-screens.jsx',
  lessonId: 'bootstrap-10-menu-i-dialog',
  slug: 'menu-i-dialog',
  riddleInE1: false,
  achievement: 'S18',
  textFixes,
  lessonTitleParts: [
    { uz: '19-dars. Menu: ochiladigan menyu', ru: 'Урок 19. Menu: выпадающее меню', en: 'Lesson 19. Menu: a dropdown menu' },
    { uz: '20-dars. Dialog: sahifadagi oyna', ru: 'Урок 20. Dialog: окно на странице', en: 'Lesson 20. Dialog: a window on the page' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 'x1', code: 'EXPERIMENT', Comp: X1 }, { id: 'g1', code: 'SHOW', Comp: G1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 }, { id: 's6', code: 'SHOW', Comp: S6 }, { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's8', code: 'SHOW', Comp: S8 }, { id: 'g2', code: 'SHOW', Comp: G2 }, { id: 't3', code: 'LEVEL-2', Comp: T3 },
  { id: 's11', code: 'SHOW', Comp: S11 }, { id: 'x2', code: 'EXPERIMENT', Comp: X2 }, { id: 't4', code: 'LEVEL-2', Comp: T4 },
  { id: 'q1', code: 'CHECK', Comp: Q1 }, { id: 't6', code: 'CHECK', Comp: T6 },
  { id: 'w1', code: 'LEVEL-3', Comp: W1 },
  { id: 's18', code: 'ACHIEVEMENT', Comp: S18 }` }
  ],
  // Часть 1: загадка про окно здесь не загадывается (окно — в части 2); вместо неё вопрос про меню, ответ — в E1.
  s1Riddle: {
    uz: "Bugun menyu yasaymiz: ro'yxat yashirinib turadi, tugmani bossangiz ochiladi. Oynani esa keyingi darsda yasaymiz. Lekin oldin bir savol: ro'yxatni yashirib, kerak bo'lganda ochish uchun uzun kod yozish kerakmikin? Javobini birga topamiz.",
    ru: 'Сегодня делаем меню: список спрятан и открывается по нажатию кнопки. А окно сделаем в следующем уроке. Но сначала вопрос: нужен ли длинный код, чтобы спрятать список и открывать его, когда нужно? Давай выясним вместе.',
    en: 'Today we build the menu: the list stays hidden and opens when you tap a button. We’ll make the window in the next lesson. But first a question: do we need a long program to hide the list and open it when needed? Let’s find out together.'
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Menyuga qarang', ru: 'Посмотри на меню', en: 'Look at the menu' },
    next: { uz: 'Keyingi dars: Dialog, sahifadagi oyna', ru: 'Следующий урок: Dialog, окно на странице', en: 'Next lesson: Dialog, a window on the page' },
    roles: true,
    say: [
      { k: 'menu', text: {
        uz: "Esingizdami, ro'yxatni yashirish uchun uzun kod kerakmi deb so'ragan edim? Mana javobi: kerak emas! Ro'yxatga menu, bandlarga menu-item yozdik, tugmaga esa data-bs-toggle menu qo'shdik. Bitta ham JavaScript qatori yozmadik.",
        ru: 'Помнишь, я спрашивал: нужен ли длинный код, чтобы спрятать список? Вот ответ: не нужен! Списку мы написали menu, пунктам — menu-item, а кнопке добавили data-bs-toggle menu. Ни одной строки JavaScript мы не написали.',
        en: 'Remember, I asked whether we need a long program to hide the list? Here’s the answer: no! We gave the list menu, the items menu-item, and added data-bs-toggle menu to the button. We didn’t write a single line of JavaScript.' } },
      { k: 'site', text: {
        uz: "Ochilishi va yopilishini pastdagi script qatori ishga tushiradi. Uni Bootstrapni ulaganimizda qo'ygan edik. Menyuning hamma so'zlari saytda bor: Components bo'limidagi Menu sahifasida.",
        ru: 'Открывает и закрывает меню строка script внизу. Мы добавили её при подключении Bootstrap. Все слова меню лежат на сайте: раздел Components, страница Menu.',
        en: 'The script line at the bottom opens and closes the menu. We added it when we connected Bootstrap. All the menu words are on the site: Components, the Menu page.' } },
      { k: null, text: {
        uz: "Eng boshida sahifada «Qoidalar» tugmasi ham turgan edi, esingizdami? Uni bossak, nima chiqarkin? Keyingi darsda ko'ramiz!",
        ru: 'А в самом начале на странице была ещё кнопка «Правила». Помнишь? Что будет, если её нажать? Увидим в следующем уроке!',
        en: 'At the very start the page also had a Rules button, remember? What happens if you tap it? We’ll see next lesson!' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Qoidalar', ru: 'Правила', en: 'Rules' },
    ask: { uz: '«Qoidalar» tugmasi nima qiladi?', ru: 'Что делает кнопка «Правила»?', en: 'What does the Rules button do?' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Esingizdami, sahifada «Qoidalar» tugmasi ham bor edi? U to'garak qoidalari yozilgan oynani ochadi. Menimcha, bunday oyna uchun alohida yangi sahifa yasash kerak, xuddi boshqa saytga o'tgandek. Siz nima deb o'ylaysiz?",
        ru: 'Помнишь, на странице была кнопка «Правила»? Она открывает окно с правилами кружка. По-моему, для такого окна нужно делать отдельную новую страницу, будто переходишь на другой сайт. Как думаешь?',
        en: 'Remember the Rules button on the page? It opens a window with the club rules. I think such a window needs a separate new page, as if going to another site. What do you think?' } },
      { k: 'dlg', text: {
        uz: "Javobini dars oxirida topamiz. Oldin oynaning o'zini ko'rib chiqamiz: u sahifada qayerda yashiringan ekan va tugma uni qanday ochadi?",
        ru: 'Ответ найдём в конце урока. А сначала посмотрим на само окно: где оно прячется на странице и как кнопка его открывает?',
        en: 'We’ll find the answer at the end of the lesson. First let’s look at the window itself: where does it hide on the page, and how does the button open it?' } }
    ]
  },
  e1Edits: commonEdits.concat([
    [HLK, "const hlk = curK === 'menu' ? { mbtn: 'is-hl', menu: 'is-hl' } : curK === 'site' ? { script: 'is-hl' } : {};"],
    ['body={uiH(pick, m, DLG_FULL)}', 'body={uiH(pick, m, null)}'],
    ['lines={uiLines(pick, m, DLG_FULL, { hl: hlk, fold: FOLD_HF, script: true })}', 'lines={uiLines(pick, m, null, { hl: hlk, fold: FOLD_HF, script: true })}'],
    ["{['menu', 'dlg', 'tgl', 'site'].map((k) => (", "{['menu', 'site'].map((k) => ("]
  ]),
  // Крючок части 2: страница с кнопкой «Правила», как в s1 (меню и окно); подсветка окна — на второй реплике.
  h2Edits: commonEdits.concat([
    [HLK, "const hlk = curK === 'dlg' ? { tbtn: 'is-hl', dlg: 'is-hl' } : {};"],
    ["{['menu', 'dlg', 'tgl', 'site'].map((k) => (", "{['menu'].map((k) => ("]
  ])
};
