// Урок 9 курса CSS «Как элементы ведут себя на странице» двумя частями (tools/qism/build.mjs <NN> css): сквозные уроки 17 и 18.
// Часть 1 «div и span: block, inline и none» — s1…s7 (div и span, блочные и строчные, display: block / inline / none) + вывод E1;
// часть 2 «inline-block и поломки display» — крючок H2 + s8…s15 (inline-block, поломки, w1, своё меню, q1, итог).
// Граница сдвинута против таблицы брифа: none учится на s5–s7 (часть 1), поэтому в названии части 2 его нет, а в названии части 1 есть.
//
// Загадка (width: 120px у ссылок — ждём равные кнопки) разгадывается тем, что строчный элемент width не принимает, а с
// display: inline-block принимает — это тема s8–s10 части 2 (на s2 ученик видел только то, что узкий div остаётся на своей
// строке). Поэтому riddleInE1: false: S1 части 1 загадку не загадывает (s1Riddle), её загадывает H2, разгадка — в S15 части 2.

const PGE = "site(pick, tease ? { hl: 'a', noP: true } : { page: 'box', hl: curK === 'blk' ? 'div' : curK === 'inl' ? 'span' : null })";

// Общее для E1 и H2: без «своего меню» (оно собирается в s14 части 2), чипы — только пройденное: block, inline, none.
const COMMON = [
  ["  const store = useStore();\n  const own = [store.get('myDisp') || 'inline-block', store.get('myW') || '100px', store.get('myBg') || 'gold'];\n", ''],
  ["{['blk', 'inl', 'ib', 'none'].map((k) => (", "{['blk', 'inl', 'none'].map((k) => ("]
];
const RIDDLE_OLD = "  const riddle = curK === 'riddle' || curK === 'riddle2';\n  const W = 'a { width: 120px; }';\n  const rows = curK === 'riddle' ? [W] : curK === 'riddle2' ? [W, 'a { display: inline-block; }'] : OWN.map((o, i) => 'a { ' + o.prop + ': ' + own[i] + '; }');\n";
const BR_OLD = "<Br title={riddle ? pick(C.site.title) : pick(UI.mySite)} url={riddle ? 'index.html' : 'mening.html'}><CssPage els={site(pick, { hl: riddle ? 'a' : null, noP: true })} rules={riddle ? withBase(rows) : cssParse(rows.join(' '))} insp={riddle} /></Br>";
const CODE_OLD = "<KzCode lines={rows.map((r, i) => cssL('r' + i, 0, r, { cls: riddle ? 'is-read' : '' }))} cls=\"kz-code-sm\" />";
// В окне кода — тусклая основа страницы, как на остальных экранах части 1.
const codeNew = (pg) => `<KzCode lines={baseL(${pg}).concat(rows.map((r, i) => cssL('r' + i + r, 1, r, { cls: riddle ? 'is-read' : '' })))} cls="kz-code-sm" />`;

// Правки только для части 2: ссылки на прошлый урок (в целом уроке эти реплики стоят в одном уроке, «прошлого» нет).
const textFixes = [
  ["Endi sahifadagi narsalarni birma-bir sanab o'tamiz: div, abzas va sarlavha kabi block elementlar butun qatorni band qiladi, shuning uchun biri ostida biri turadi.",
   "Endi hamma qiymatlarni birga eslab chiqamiz. div, abzas va sarlavha block elementlar: ular butun qatorni band qiladi, shuning uchun biri ostida biri turadi."],
  ['Блочные элементы, например div, абзац и заголовок, занимают всю строку.',
   'Теперь вспомним все значения вместе. Блочные элементы, например div, абзац и заголовок, занимают всю строку.'],
  ['Block elements, like div, paragraphs and headings, take the whole line.',
   'Now let’s recall all the values together. Block elements, like div, paragraphs and headings, take the whole line.'],
  ["Esingizdami, olma bilan nok? Hozir span teglariga display block",
   "O'tgan darsdagi olma bilan nok esingizdami? Hozir span teglariga display block"]
];

export default {
  textFixes,
  course: 'css',
  dir: 'tools/css9',
  src: 'c9.src.jsx',
  screens: 'c9-screens.jsx',
  lessonId: 'css-09-display',
  slug: 'display',
  riddleInE1: false,
  lessonTitleParts: [
    { uz: "17-dars. div va span: block, inline va none", ru: 'Урок 17. div и span: block, inline и none', en: 'Lesson 17. div and span: block, inline and none' },
    { uz: "18-dars. inline-block va display buzilganda", ru: 'Урок 18. inline-block и поломки display', en: 'Lesson 18. inline-block and broken display' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 's3', code: 'LEVEL-1', Comp: S3 }, { id: 's4', code: 'CHECK-1', Comp: S4 },
  { id: 's5', code: 'SHOW', Comp: S5 }, { id: 's6', code: 'LEVEL-2', Comp: S6 }, { id: 's7', code: 'CHECK-2', Comp: S7 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's8', code: 'SHOW', Comp: S8 }, { id: 's9', code: 'LEVEL-3', Comp: S9 }, { id: 's10', code: 'CHECK-3', Comp: S10 },
  { id: 's11', code: 'SHOW', Comp: S11 }, { id: 's12', code: 'LEVEL-4', Comp: S12 }, { id: 's13', code: 'CHECK-4', Comp: S13 },
  { id: 'w1', code: 'LEVEL-W', Comp: W1 },
  { id: 's14', code: 'LEVEL-5', Comp: S14 },
  { id: 'q1', code: 'QUIZ', Comp: Q1 },
  { id: 's15', code: 'ACHIEVEMENT', Comp: S15 }` }
  ],
  // Часть 1 не загадывает загадку про width: S1 кончается обещанием этой части (div и span, как они стоят на странице).
  s1Done: null,
  s1Riddle: {
    uz: "Bugun elementlar sahifada o'zini qanday tutishini bilib olasiz. Oldin ikkita yangi teg bilan tanishamiz: div va span. Men esa ikkalasi ham sahifada bir xil turadi, deb o'ylagan edim. Sizningcha-chi, shunday bo'ladimi? Javobi shu darsning o'zida chiqadi. Menyumning sirini esa keyingi darsda ochamiz.",
    ru: 'Сегодня ты узнаешь, как элементы ведут себя на странице. Сначала познакомимся с двумя новыми тегами: div и span. Я думал, что они стоят на странице одинаково. А как думаешь ты? Ответ найдётся в самом этом уроке. А секрет меню раскроем на следующем уроке.',
    en: 'Today you’ll learn how elements behave on a page. First we’ll meet two new tags: div and span. I thought they would stand on the page the same way. What do you think? The answer will come in this very lesson. And we’ll reveal the menu’s secret in the next lesson.'
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Elementlar ikki guruhga bo\'lindi', ru: 'Элементы разделились на две группы', en: 'Elements split into two groups' },
    next: { uz: "Keyingi dars: inline-block va buzilgan display", ru: 'Следующий урок: inline-block и поломки display', en: 'Next lesson: inline-block and broken display' },
    roles: true,
    say: [
      { k: 'blk', text: {
        uz: "Qani, bugun nimalarni bilib olganimizni eslab chiqamiz! Sahifadagi narsalar ikki guruhga bo'linar ekan: qutilarga va so'zlarga. Qutilar guruhida div, abzas va sarlavha bor: har biri butun qatorni o'zi band qiladi, shuning uchun biri ostida biri turadi. Bunday elementlar block deyiladi.",
        ru: 'Давай вспомним, что мы сегодня узнали! Всё на странице делится на две группы: коробки и слова. В группе коробок div, абзац и заголовок: каждый занимает всю строку, поэтому они стоят друг под другом. Такие элементы называются блочными, block.',
        en: 'Let’s recall what we learned today! Everything on a page splits into two groups: boxes and words. The box group has div, paragraphs and headings: each takes the whole line, so they stand one under another. Such elements are called block elements.' } },
      { k: 'inl', text: {
        uz: "So'zlar guruhida esa span bilan havola bor. Ular faqat o'z matnicha joy oladi, shuning uchun gapdagi so'zlardek yonma-yon, bir qatorga tushaveradi. Bular inline elementlar.",
        ru: 'В группе слов — span и ссылка. Они занимают место только по своему тексту, поэтому стоят рядом, как слова в строке. Это строчные элементы, inline.',
        en: 'The word group has span and links. They take only as much room as their text, so they sit side by side, like words in a line. These are inline elements.' } },
      { k: 'none', text: {
        uz: "Dars boshida men div ham, span ham bir xil turadi, deb o'ylagan edim. Siz nima deb o'ylagan edingiz? Adashibman: div quti kabi butun qatorni oladi, span esa so'zdek yonma-yon turadi. Bu odatni display xususiyati o'zgartira oladi: masalan, none elementni butunlay yashirib qo'yadi, sahifada o'rni ham qolmaydi.",
        ru: 'В начале урока я думал, что div и span стоят одинаково. А ты как думал? Я ошибся: div стоит как коробка и занимает всю строку, а span как слово, рядом с другими. Эту привычку можно поменять свойством display: например, none прячет элемент совсем, и места на странице не остаётся.',
        en: 'At the start of the lesson I thought div and span would stand the same way. What did you think? I was wrong: div stands like a box and takes the whole line, while span stands like a word, next to the others. The display property can change that habit: for example, none hides an element completely, and no room is left on the page.' } },
      { k: 'tease', text: {
        uz: "Lekin menyu esingizdami? Birinchi ekranda havolalar bir xil tugmalarga aylangan edi. Buni display qiymati inline-block qilgan. Nomiga qarang-chi: unda inline ham bor, block ham! Bu qanaqa qiymat ekan? Uni keyingi darsda aniqlaymiz.",
        ru: 'Но вспомни меню: в начале урока ссылки стали одинаковыми кнопками. Это сделало значение display inline-block. Посмотри на название: в нём есть и inline, и block! Что это за значение? Выясним на следующем уроке.',
        en: 'But think of the menu: at the start of the lesson the links turned into equal buttons. That was the display value inline-block. Look at the name: it has both inline and block in it! What kind of value is that? We’ll find out in the next lesson.' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Davom etamiz', ru: 'Продолжаем', en: 'Let’s continue' },
    ask: { uz: "Maslahat: faqat width", ru: 'Совет: только width', en: 'The tip: only width' },
    roles: true,
    say: [
      { k: 'what', text: {
        uz: "Oldingi darsning oxirida bitta savol qoldirgan edim: inline-block qanaqa qiymat ekan? Uni topish uchun menyuni noldan yig'amiz. Oldin havolalarni yashirib turaman: display none yozaman.",
        ru: 'В конце прошлого урока я оставил вопрос: что за значение inline-block? Чтобы его найти, соберём меню с нуля. Сначала уберу ссылки: напишу display none.',
        en: 'At the end of the last lesson I left a question: what kind of value is inline-block? To find out, we’ll build the menu from scratch. First I’ll take the links away: I’ll write display none.' } },
      { k: 'hide', text: {
        uz: "Hammasi g'oyib bo'ldi, sahifada faqat sarlavha qoldi. O'tgan darsda none shunday ishlashini ko'rgan edik, esingizdami?",
        ru: 'Всё исчезло, на странице остался только заголовок. Помнишь, на прошлом уроке none так и работал?',
        en: 'Everything disappeared, only the heading is left. Remember, in the last lesson none worked exactly like this?' } },
      { k: 'plan', text: {
        uz: "Endi havolalarni joyiga qaytaraman. Inspektorga qarang-chi: uchalasining kengligi uch xil, men esa ularni teng tugmalarga aylantirmoqchiman. Kecha internetda bir maslahat o'qidim: «Hamma havolaga bir xil width bering, tamom». Juda oddiy ko'rinadi-ku! Har biriga width yuz yigirma piksel yozaman, boshqa hech narsa kerak emas.",
        ru: 'Возвращаю ссылки на место. Смотри в Инспектор: ширина у всех трёх разная, а я хочу сделать из них одинаковые кнопки. Вчера в интернете я прочитал совет: «Дай всем ссылкам одинаковый width — и всё». Выглядит очень просто! Дам каждой ссылке width сто двадцать пикселей, больше ничего не нужно.',
        en: 'I’m putting the links back. Look at the Inspector: all three widths are different, and I want equal buttons. Yesterday I read a tip online: “Give all the links the same width, and that’s it.” It looks very simple! I’ll give each link width one hundred twenty pixels, nothing else is needed.' } },
      { k: 'think', text: {
        uz: "Bu maslahatga ishonsa bo'ladimi, yo'qmi? Havolalar shunda bir xil tugmalarga aylanarmikin? Inspektor hammasini ko'rsatadi, inline-block sirini ham shunda ochamiz.",
        ru: 'Можно ли верить этому совету? Станут ли ссылки одинаковыми кнопками? Инспектор всё покажет, и тогда же раскроем секрет inline-block.',
        en: 'Can this tip be trusted? Will the links turn into equal buttons that way? The Inspector will show everything, and that’s when we’ll reveal the secret of inline-block.' } }
    ]
  },
  e1Edits: COMMON.concat([
    ["i === 0 ? 'embarrassed' : 'point'", "i === 0 ? 'smile' : 'point'"],
    [RIDDLE_OLD, `  const tease = curK === 'tease', riddle = false;
  const rows = curK === 'blk' ? ['div { display: block; }'] : curK === 'inl' ? ['span { display: inline; }'] : curK === 'none' ? ['div { display: none; }'] : [];
`],
    [BR_OLD, `<Br title={pick(C.site.title)} url="index.html"><CssPage els={${PGE}} rules={withBase(rows, tease ? 'site' : 'box')} insp={tease || curK === 'blk' || curK === 'inl'} /></Br>`],
    [CODE_OLD, codeNew("tease ? 'site' : 'box'")]
  ]),
  h2Edits: COMMON.concat([
    [RIDDLE_OLD, `  const tease = curK === 'plan' || curK === 'think', riddle = false;   // tease — «ссылки на месте»: подсвечены, Инспектор меряет
  const rows = curK === 'hide' ? ['a { display: none; }'] : [];
`],
    [BR_OLD, `<Br title={pick(C.site.title)} url="index.html"><CssPage els={site(pick, { hl: tease ? 'a' : null, noP: true })} rules={withBase(rows)} insp={tease} /></Br>`],
    [CODE_OLD, codeNew("'site'")]
  ])
};
