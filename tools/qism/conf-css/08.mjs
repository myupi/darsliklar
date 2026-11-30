// Урок 8 курса CSS «Красивые карточки» двумя частями (tools/qism/build.mjs <NN> css): сквозные уроки 15 и 16.
// Часть 1 «Скруглённые углы и тени» — s1…s7 (радиус и тень) + вывод E1 (разгадка про border-radius 100px: таблетка, а не круг);
// часть 2 «Границы по сторонам и поломки карточек» — крючок H2 + s8…s15 (border-left/top/…, поломки, w1, своя карточка, q1, итог).
//
// Загадка (Коди даёт широкой карточке border-radius 100px и ждёт круг) — про border-radius и квадратную коробку со 50%
// (ширина и высота — урок 6): материала части 1 хватает, поэтому она разгадывается в E1 (riddleInE1: true). В S15 части 2
// сборщик убирает первую реплику (таблетка), а вторую (riddle2 — круг из квадрата и 50%) — h2Edits: E1 уже показал круг
// целиком, и в S15 она висела бы первой репликой и повторяла E1 (сборщику не хватает поля «убрать реплики S15 части 2»).
// Что в части 1 видел ученик: «Превратить» на s1 (радиус, тень, полоса слева), радиус (s2–s4), тень (s5–s7) — страницы E1 и H2
// показывают именно это; border-left — тема части 2 (в E1 он звучит вопросом, в H2 — один раз как «ещё одно украшение»).

const R16 = "p { border-radius: 16px; }";
const SH = "p { box-shadow: 0px 6px 16px silver; }";

// Общие правки кода, выведенного из S15 (E1 и H2): без «своей карточки» (она собирается только в s14 части 2), чипы — rad и shd.
const COMMON = [
  ["  const store = useStore();\n  const own = [store.get('myRad') || '16px', store.get('myShd') || '0px 6px 16px silver', store.get('myLeft') || '6px solid purple'];\n", ''],
  ["title={riddle ? pick(C.site.title) : pick(UI.mySite)} url={riddle ? 'index.html' : 'mening.html'}", 'title={pick(C.site.title)} url="index.html"'],
  // В окне кода — тусклая основа, как на остальных экранах части 1.
  ["<KzCode lines={rows.map((r, i) => cssL('r' + i, 0, r, { cls: riddle ? 'is-read' : '' }))} cls=\"kz-code-sm\" />",
    "<KzCode lines={baseL().concat(rows.map((r, i) => cssL('r' + i + r, 1, r, { cls: riddle ? 'is-read' : '' })))} cls=\"kz-code-sm\" />"],
  ["{['rad', 'shd', 'side', 'circ'].map((k) => (", "{['rad', 'shd'].map((k) => ("]
];

const ROWS_OLD = "  const rows = curK === 'riddle' ? ['p { border-radius: 100px; }'] : curK === 'riddle2' ? ['p { width: 100px; height: 100px; border-radius: 50%; }'] : OWN.map((o, i) => 'p { ' + o.prop + ': ' + own[i] + '; }');\n";
const STRIPE = "p { border-left: 6px solid orange; }";

export default {
  course: 'css',
  dir: 'tools/css8',
  src: 'c8.src.jsx',
  screens: 'c8-screens.jsx',
  lessonId: 'css-08-kartochki',
  slug: 'kartochki',
  riddleInE1: true,
  lessonTitleParts: [
    { uz: "15-dars. Yumaloq burchaklar va soyalar", ru: 'Урок 15. Скруглённые углы и тени', en: 'Lesson 15. Rounded corners and shadows' },
    { uz: "16-dars. Bir tomondagi chiziq va buzilgan kartochkalar", ru: 'Урок 16. Границы по сторонам и поломки карточек', en: 'Lesson 16. Borders on each side and broken cards' }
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
  // Часть 1 учит радиус и тень; полоса слева, которую ученик видел на s1, — тема следующего урока.
  s1Done: {
    uz: [["Ana shunday kartochkalarni bugun o'zingiz yasaysiz.", "Ana shunday kartochkalarni siz ham yasaysiz: bu darsda burchaklarni yumaloqlashni va soya berishni o'rganamiz."],
      ["Rejamni oxirida sinab ko'ramiz.", "Rejamni oxirida sinab ko'ramiz. Chap tomondagi chiziqni esa keyingi darsda chizamiz."]],
    ru: [['Сегодня ты научишься делать красивые карточки.', 'В этом уроке ты научишься скруглять углы и давать карточке тень.'],
      ['Проверим мой план в конце урока.', 'Проверим мой план в конце урока. А полосу слева мы нарисуем на следующем уроке.']],
    en: [['Today you’ll learn to make beautiful cards.', 'In this lesson you’ll learn to round corners and add a shadow.'],
      ['We’ll test my plan at the end of the lesson.', 'We’ll test my plan at the end of the lesson. And we’ll draw the stripe on the left in the next lesson.']]
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: "Burchak ham, soya ham tayyor", ru: 'Углы и тень готовы', en: 'Corners and shadow are done' },
    next: { uz: "Keyingi dars: bir tomondagi chiziq va buzilgan kartochkalar", ru: 'Следующий урок: границы по сторонам и поломки карточек', en: 'Next lesson: borders on each side and broken cards' },
    roles: true,
    say: [
      { k: 'riddle', text: {
        uz: "Endi ilovadagi doirani ham o'zim takrorlab ko'raman: border-radius yuz piksel. Eh, doira o'rniga tabletka bo'lib qoldi-ku! Esingizdami, ellik pikselda ham shunday edi. Kartochka keng, shuning uchun son qancha katta bo'lmasin, faqat chetlari yumaloqlanadi. Bir qator bilan doira chiqmas ekan.",
        ru: 'Теперь сам повторю круглую карточку из приложения: border-radius сто пикселей. Ой, вместо круга получилась таблетка! Помнишь, при пятидесяти пикселях было так же? Карточка широкая, поэтому скруглились только края, как бы велико ни было число. Одной строчкой круг не получить.',
        en: 'Now I’ll try the round card from the app myself: border-radius one hundred pixels. Oops, I got a pill instead of a circle! Remember, fifty pixels looked the same? The card is wide, so only the ends get round, however big the number. One line isn’t enough for a circle.' } },
      { k: 'riddle2', text: {
        uz: "Xo'sh, doirani qanday yasaymiz? Oldin quti kvadrat bo'lishi kerak: eni bilan bo'yi bir xil, masalan, yuz piksel. Keyin burchakni pikselda emas, foizda beramiz: ellik foiz degani burchak qutining yarmicha yumaloqlanadi, shuning uchun to'rttala burchak to'liq aylanib, doira chiqadi. Mana, endi tangadek dumaloq!",
        ru: 'Как же всё-таки получить круг? Сначала коробка должна быть квадратной: ширина и высота одинаковые, например сто пикселей. Потом задаём угол не в пикселях, а в процентах: пятьдесят процентов — это половина стороны, поэтому углы закругляются полностью и выходит круг. Вот теперь круглая, как монета!',
        en: 'So how do we get a circle? First the box has to be square: the same width and height, say one hundred pixels. Then we set the corner not in pixels but in percent: fifty percent is half the side, so the corners curve all the way around and we get a circle. There, now it’s round like a coin!' } },
      { k: 'rad', text: {
        uz: "Bu darsda ikkita bezakni o'rgandik. Birinchisi border-radius edi: u burchaklarni yumaloqlaydi, son qancha katta bo'lsa, burchak shuncha yumaloq bo'ladi.",
        ru: 'В этом уроке мы освоили две вещи. Первая — border-radius: он скругляет углы, и чем больше число, тем круглее угол.',
        en: 'In this lesson we learned two decorations. The first is border-radius: it rounds the corners, and the bigger the number, the rounder the corner.' } },
      { k: 'shd', text: {
        uz: "Ikkinchisi box-shadow edi. Uning qiymatida to'rtta bo'lak bor: o'ngga qancha, pastga qancha, xiraligi va rangi. Ularni bo'sh joy bilan ajratib yozamiz.",
        ru: 'Вторая — box-shadow. В её значении четыре части: вправо, вниз, размытие и цвет. Они разделяются пробелами.',
        en: 'The second is box-shadow. Its value has four parts: right, down, blur and color. They’re separated by spaces.' } },
      { k: 'stripe', text: {
        uz: "Dars boshidagi kartochka esingizdami? Uning chap tomonida to'q sariq chiziq ham bor edi-ku! Sizningcha, chiziqni faqat bitta tomonga chizsa bo'ladimi, yoki u doim to'rttala tomonga birdan chiqaveradimi?",
        ru: 'А теперь вспомни карточку с первого экрана: слева у неё была оранжевая полоса! Как думаешь, можно ли дать линию только одной стороне, или она всегда появляется со всех четырёх сразу?',
        en: 'Now think back to the card on the first screen: it had an orange stripe on the left! What do you think, can a line go on just one side, or does it always show up on all four at once?' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Davom etamiz', ru: 'Продолжаем', en: 'Let’s continue' },
    ask: { uz: "Kartochkaga chiziq yetishmayapti", ru: 'Карточке не хватает линии', en: 'The card needs a line' },
    roles: true,
    say: [
      { k: 'sharp', text: {
        uz: "Voy, bu kartochkani qo'lga olish uchun qo'lqop kerak bo'ladi! Burchaklari shunchalik o'tkirki, barmoqqa sanchilib ketishi ham mumkin.",
        ru: 'Ой, чтобы взять эту карточку в руки, нужны перчатки! Углы такие острые, что можно уколоть палец.',
        en: 'Whoa, you’d need gloves to pick up this card! The corners are so sharp you could prick a finger.' } },
      { k: 'rad', text: {
        uz: "Yaxshiyamki, o'tgan darsda buning davosini topgandik: border-radius burchaklarni yumaloqladi. Mana, endi qo'rqmay ushlasa bo'ladi.",
        ru: 'К счастью, на прошлом уроке мы нашли лекарство: border-radius скруглил углы. Теперь её можно брать без страха.',
        en: 'Luckily, in the last lesson we found the cure: border-radius rounded the corners. Now you can pick it up without fear.' } },
      { k: 'shd', text: {
        uz: "box-shadow esa kartochkani sahifadan sal ko'tarib qo'ydi: pastida yumshoq soya turibdi, kartochka xuddi havoda suzib yurgandek.",
        ru: 'А box-shadow приподнял карточку над страницей: снизу мягкая тень, и карточка будто парит.',
        en: 'And box-shadow lifted the card above the page: a soft shadow underneath, and the card seems to float.' } },
      { k: 'line', text: {
        uz: "O'tgan dars oxirida men bir savol berib qo'ygandim: chiziqni faqat bitta tomonga chizsa bo'ladimi? Bugun shuning javobini topamiz: kartochkaning chap tomoniga o'sha to'q sariq chiziqni o'zimiz chizamiz. Bezaklar qanday buzilishini ham ko'ramiz.",
        ru: 'Помнишь, в конце прошлого урока я спрашивал: можно ли дать линию только одной стороне? Сегодня это выясним: оранжевую полосу слева нарисуем сами. А заодно посмотрим, как ломаются украшения карточек.',
        en: 'Remember, at the end of the last lesson I asked: can a line go on just one side? Today we’ll find out: we’ll draw that orange stripe on the left ourselves. And we’ll also see how decorations break.' } }
    ]
  },
  // Правки только для частей: итог части 2 вспоминает круг одной фразой (в целом уроке — просто вывод о круге).
  textFixes: [
    ["Doira kerak bo'lsa, kvadrat quti va ellik foizli border-radius yetadi.", "Esingizdami, o'tgan darsda doirani ham yasagandik: kvadrat quti bilan ellik foizli border-radius."],
    ['Для круга хватит квадратной коробки и border-radius пятьдесят процентов.', 'Помнишь, на прошлом уроке мы делали и круг: квадратная коробка и border-radius пятьдесят процентов.'],
    ['For a circle, a square box and border-radius fifty percent are enough.', 'Remember, last lesson we made a circle too: a square box with border-radius fifty percent.'],
    // s8.say: вопрос из h2 получает явное «можно»
    ["Esingizdami, border chegarani to'rttala tomonga birdan chizardi. Faqat bitta tomonga-chi? Buning ham yo'li bor:", "Savolimning javobi shu: bo'ladi! Oddiy border to'rttala tomonga birdan chizardi, bittasiga chizishning esa yo'li bor:"],
    ['Рамку можно дать и только одной стороне.', 'Вот и ответ на мой вопрос: можно! Рамку можно дать и только одной стороне.'],
    ['You can give a border to just one side.', 'There’s the answer to my question: it can! You can give a border to just one side.'],
    // s15: итог возвращается к вопросу из h2
    ["Chiziq faqat bitta tomonda kerak bo'lsa, border-left, border-top va ularning sheriklari uni faqat o'sha tomonga chizadi.", "Bitta tomonga chiziq chizish haqidagi savolimga ham javob topildi: border-left, border-top va ularning sheriklari chiziqni faqat bitta tomonga chizadi."],
    ['Если линия нужна только с одной стороны, border-left, border-top и другие рисуют её именно там.', 'Вот и ответ на мой вопрос про одну сторону: border-left, border-top и другие дают линию одной стороне.'],
    ['If you need a line on just one side, border-left, border-top and the others draw it right there.', 'And there’s the answer to my question about one side: border-left, border-top and the others give a line to one side.']
  ],
  e1Edits: COMMON.concat([
    [ROWS_OLD, `  const rows = curK === 'riddle' ? ['p { border-radius: 100px; }'] : curK === 'riddle2' ? ['p { width: 100px; height: 100px; border-radius: 50%; }'] : curK === 'rad' ? ['${R16}'] : curK === 'shd' ? ['${R16}', '${SH}'] : ['${R16}', '${SH}', '${STRIPE}'];\n`]
  ]),
  // E1 уже разгадал загадку целиком (таблетка и круг): вторая реплика разгадки в S15 части 2 не нужна (первую убирает riddleInE1).
  s15Drop: ['riddle2'],
  h2Edits: [].concat(COMMON, [
    [ROWS_OLD, `  const rows = curK === 'sharp' ? [] : curK === 'rad' ? ['${R16}'] : ['${R16}', '${SH}'];   // «line»: полосы слева ещё нет — её рисуют в этом уроке\n`]
  ])
};
