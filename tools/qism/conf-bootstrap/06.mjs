// Урок 6 курса Bootstrap «Контейнер и сетка» двумя частями (tools/qism/build.mjs 06 bootstrap): сквозные уроки 11 и 12.
// Часть 1 «Контейнер, ряд и колонки: container, row, col» — s1, s2, s3, x1, g1, t1, s7, t2 + вывод E1 (итог: страница
// на ноутбуке, которую ученик уже собрал; вопрос-интрига «а как она будет выглядеть на телефоне»). Загадка в части 1
// не загадывается (s1Riddle): её загадывает крючок H2 части 2 — «для телефона и ноутбука два разных сайта».
// Часть 2 «Адаптивные колонки: md:col-4» — H2 (та же страница на ноутбуке и на телефоне, загадка) + s9…s18.
// Разгадка загадки остаётся в итоге части 2 (S18): ей нужен md:col-4 из части 2.
// Экраны части 2 от части 1 не зависят: store.get в W1 и S18 — с запасными значениями.
const PAGE = ["const o = { cont: 'container', row: 'row', cols: COLS3(curK === 'riddle' ? 'md:col-4' : col) };",
  "const o = { cont: 'container', row: 'row', cols: ['col', 'col-6', 'col'] };"];
const CHIPS = ["{['cont', 'grid', 'resp', 'site'].map((k) => (", "{['cont', 'grid'].map((k) => ("];
const VW = 'const vw = [PHONE, TABLET, LAPTOP][vi];';

// Ссылки на старые номера уроков: после деления номера сквозные — говорим по теме, без номера.
const textFixes = [
  // s3 (часть 1): flex — урок про flex
  ["Ichida flex ishlayapti, xuddi to'rtinchi darsdagidek.", "Ichida flex ishlayapti, xuddi flex darsidagidek."],
  ['Внутри flex, как на четвёртом уроке.', 'Внутри flex, как на уроке про flex.'],
  ['There’s flex inside, just like lesson four.', 'There’s flex inside, just like in the flex lesson.'],
  // s9 (часть 2): начало показа не повторяет крючок — телефон уже показан в H2
  ["Telefonda qarang: uchta ustun juda tor bo'lib, matn siqilib qolibdi.", "Keling, telefondagi shu muammoni hal qilamiz."],
  ['Посмотри на телефоне: три колонки очень узкие, текст зажат.', 'Давай решим эту проблему на телефоне.'],
  ['Look on a phone: three columns are very narrow, the text is squeezed.', 'Let’s fix this problem on the phone.'],
  // s12 (часть 2): откуда куски страницы
  ["Shapkani to'rtinchi darsda, kartochkalarni beshinchi darsda yasagan edik", "Shapkani flex darsida, kartochkalarni kartochkalar darsida yasagan edik"],
  ['Шапка — с четвёртого урока, карточки — с пятого, сетка — сегодняшний урок.', 'Шапка — с урока про flex, карточки — с урока про карточки, сетка — сегодняшний урок.'],
  ['The header is from lesson four, the cards from lesson five, the grid from today.', 'The header is from the flex lesson, the cards from the cards lesson, the grid from today.'],
  // s18 (часть 2): поздравление — без номера урока
  ["Siz oltinchi darsni tugatdingiz.", "Siz to'r darsini tugatdingiz."],
  ['Ты прошёл шестой урок.', 'Ты прошёл урок про сетку.'],
  ['You finished the sixth lesson.', 'You finished the grid lesson.']
];

export default {
  textFixes,
  course: 'bootstrap',
  dir: 'tools/bs6',
  src: 'bs6.src.jsx',
  screens: 'bs6-screens.jsx',
  lessonId: 'bootstrap-06-kontejner-i-setka',
  slug: 'kontejner-i-setka',
  riddleInE1: false,
  achievement: 'S18',
  lessonTitleParts: [
    { uz: '11-dars. Konteyner, qator va ustunlar: container, row, col', ru: 'Урок 11. Контейнер, ряд и колонки: container, row, col', en: 'Lesson 11. Container, row and columns: container, row, col' },
    { uz: '12-dars. Moslashuvchan ustunlar: md:col-4', ru: 'Урок 12. Адаптивные колонки: md:col-4', en: 'Lesson 12. Responsive columns: md:col-4' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 's3', code: 'SHOW', Comp: S3 }, { id: 'x1', code: 'EXPERIMENT', Comp: X1 }, { id: 'g1', code: 'SHOW', Comp: G1 },
  { id: 't1', code: 'LEVEL-1', Comp: T1 }, { id: 's7', code: 'SHOW', Comp: S7 }, { id: 't2', code: 'LEVEL-2', Comp: T2 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's9', code: 'SHOW', Comp: S9 }, { id: 'g2', code: 'SHOW', Comp: G2 }, { id: 't3', code: 'LEVEL-2', Comp: T3 },
  { id: 's12', code: 'SHOW', Comp: S12 }, { id: 't4', code: 'LEVEL-2', Comp: T4 },
  { id: 'q1', code: 'CHECK', Comp: Q1 }, { id: 't6', code: 'CHECK', Comp: T6 },
  { id: 'w1', code: 'LEVEL-3', Comp: W1 },
  { id: 's18', code: 'ACHIEVEMENT', Comp: S18 }` }
  ],
  // Часть 1: загадка про телефон и ноутбук задаётся в крючке части 2 — здесь крючок только про container, row и col.
  s1Riddle: {
    uz: "Bugun sahifani o'rtaga yig'amiz va ustunlarga bo'lamiz: container, row va col bilan. Ularni saytdan ham olamiz, o'zimiz ham yig'amiz.",
    ru: 'Сегодня собираем страницу посередине и делим на колонки: с container, row и col. Берём их с сайта и собираем сами.',
    en: 'Today we gather the page in the middle and split it into columns with container, row and col. We take them from the site and build them ourselves.'
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Noutbukdagi sahifaga qarang', ru: 'Посмотри на страницу на ноутбуке', en: 'Look at the laptop page' },
    next: { uz: 'Keyingi dars: moslashuvchan ustunlar md:col-4', ru: 'Следующий урок: адаптивные колонки md:col-4', en: 'Next lesson: responsive columns md:col-4' },
    roles: true,
    say: [
      { k: 'cont', text: {
        uz: "Mana, noutbukda sahifamiz chiroyli turibdi. container uni o'rtaga yig'di va kengligini cheklab qo'ydi.",
        ru: 'Вот и наша страница на ноутбуке выглядит красиво. container собрал её посередине и ограничил ширину.',
        en: 'There, our page looks nice on a laptop. container gathered it in the middle and limited its width.' } },
      { k: 'grid', text: {
        uz: "Ichkarida row qator yasadi, col so'zlari esa ustunga aylandi. col so'zidan keyingi raqam ustun o'n ikki bo'lakdan nechtasini olishini aytadi.",
        ru: 'Внутри row сделал ряд, а col стали колонками. Число говорит, сколько частей из 12 занимает колонка.',
        en: 'Inside, row made a row and col became the columns. The number says how many of the 12 parts a column takes.' } },
      { k: null, text: {
        uz: "Lekin sayt faqat noutbukda ochilmaydi-ku. Telefonda bu uchta ustun qanaqa ko'rinarkin? Sizningcha, ular sig'adimi? Keyingi darsda shuni bilib olamiz.",
        ru: 'Но ведь сайт открывают не только на ноутбуке. Как думаешь, как эти три колонки будут выглядеть на телефоне? Поместятся ли? Узнаем в следующий раз.',
        en: 'But a site isn’t only opened on a laptop. How do you think these three columns will look on a phone? Will they fit? We’ll find out next time.' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Boshqa ekran', ru: 'Другой экран', en: 'Another screen' },
    ask: { uz: "Telefonda qanaqa bo'larkin?", ru: 'Как будет на телефоне?', en: 'What will it look like on a phone?' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Yana sahifamizga qarang: noutbukda hammasi joyida. Endi shu sahifani telefonda ochib ko'ramiz.",
        ru: 'Смотри на нашу страницу ещё раз: на ноутбуке всё на месте. Теперь откроем её на телефоне.',
        en: 'Look at our page once more: on a laptop everything is in place. Now let’s open it on a phone.' } },
      { k: 'phone', text: {
        uz: "Voy, ustunlar juda torayib ketibdi! Menimcha, telefon uchun bitta, noutbuk uchun boshqa sayt yasash kerak. Ikki barobar ish! Siz nima deb o'ylaysiz, men haqmanmi? Javobni dars oxirida topamiz.",
        ru: 'Ой, колонки стали совсем узкими! По-моему, придётся делать два сайта: один для телефона, другой для ноутбука. Вдвое больше работы! Как думаешь, я прав? Ответ найдём в конце урока.',
        en: 'Oops, the columns got really narrow! I think we’ll need two sites: one for phones and one for laptops. Twice the work! What do you think, am I right? We’ll find the answer at the end of the lesson.' } }
    ]
  },
  e1Edits: [PAGE, CHIPS, [VW, 'const vw = LAPTOP;'], ["i === 0 ? 'embarrassed' : 'point'", "i === 0 ? 'smile' : 'point'"]],
  h2Edits: [PAGE, CHIPS, [VW, "const vw = curK === 'phone' ? PHONE : LAPTOP;"]]
};
