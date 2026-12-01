// Урок 7 курса CSS «Box Model» двумя частями (tools/qism/build.mjs <NN> css): сквозные уроки 13 и 14.
// Часть 1 «Padding и border» — s1…s7 + вывод E1 (заметка как коробка: padding 20px и рамка 3px dashed orange; разгадка про
// padding 30px; в конце — тизер про внешний слой);
// часть 2 «Margin и box-sizing» — крючок H2 (Коди измерил ширину: в коде 200, в Инспекторе 250) + s8…s15.
// Загадка «padding: 30px раздвинет заметки?» разгадывается материалом части 1 (padding — внутри, расстояние не меняется),
// поэтому её разгадка — в E1 (riddleInE1: true): первая реплика S15 части 2 убирается, S15 начинается с margin.
// Проверено: в экранах s2–s7 нет margin и box-sizing; margin мелькает только в s1 (превращение показывает все три свойства).

const noOwn = ["  const store = useStore();\n  const own = [store.get('myPad') || '16px', store.get('myBrd') || '3px dashed purple', store.get('myMar') || '20px'];\n", ''];
const BR = ["<Br title={riddle ? pick(C.site.title) : pick(UI.mySite)} url={riddle ? 'index.html' : 'mening.html'}><CssPage els={site(pick, { hl: riddle ? 'p' : null })} rules={withBase(rows)} /></Br>",
  "<Br title={pick(C.site.title)} url=\"index.html\"><CssPage els={site(pick, { hl: 'p' })} rules={withBase(rows)} /></Br>"];
const ROLES = ["{['pad', 'mar', 'brd', 'bs'].map((k) => (", "{['pad', 'brd'].map((k) => ("];
const ROWS_OLD = "const rows = curK === 'riddle' ? ['p { padding: 30px; }'] : curK === 'riddle2' ? ['p { margin: 30px; }'] : OWN.map((o, i) => 'p { ' + o.prop + ': ' + own[i] + '; }');";

// E1: заметка из части 1 (padding 20px из s3, рамка из s6); на загадке — padding 30px, как в разгадке.
const E1_EDITS = [
  noOwn,
  ["i === 0 ? 'embarrassed' : 'point'", "i === 0 ? 'smile' : 'point'"],
  ["  const riddle = curK === 'riddle' || curK === 'riddle2';\n", "  const riddle = curK === 'riddle';\n"],
  [ROWS_OLD, "const rows = riddle ? ['p { padding: 30px; }'] : ['p { padding: 20px; }', 'p { border: 3px dashed orange; }'];"],
  BR,
  ROLES
];

// H2: страница с ширинами из показа части 2 (width 200px, padding 20px, рамка 5px) — Инспектор называет заметку 250 в ширину.
const H2_EDITS = [
  noOwn,
  ["  const riddle = curK === 'riddle' || curK === 'riddle2';\n", "  const riddle = false;\n"],
  [ROWS_OLD, "const rows = ['p { width: 200px; }', 'p { padding: 20px; }', 'p { border: 5px solid orange; }'];"],
  BR,
  ROLES
];

export default {
  course: 'css',
  dir: 'tools/css7',
  src: 'c7.src.jsx',
  screens: 'c7-screens.jsx',
  lessonId: 'css-07-box-model',
  slug: 'box-model',
  riddleInE1: true,
  lessonTitleParts: [
    { uz: "13-dars. Ichki bo'shliq va chegara: padding, border", ru: 'Урок 13. Padding и border', en: 'Lesson 13. Padding and border' },
    { uz: "14-dars. Tashqi bo'shliq va quti kengligi: margin, box-sizing", ru: 'Урок 14. Margin и box-sizing', en: 'Lesson 14. Margin and box-sizing' }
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
  // Часть 1 учит padding и border (margin — в части 2): «каждый элемент как коробку» → «изнутри».
  s1Done: {
    uz: [["bugun ularni bezashni o'rganamiz.", "bu darsda ularni ichkaridan bezashni o'rganamiz: ichki bo'shliq va chegara bilan."]],
    ru: [['Сегодня ты научишься оформлять каждый элемент как коробку.', 'В этом уроке ты научишься оформлять коробку изнутри: отступом и рамкой.']],
    en: [['Today you’ll learn to style every element like a box.', 'In this lesson you’ll learn to style a box from the inside: with inner space and a frame.']]
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Eslatma qutiga aylandi', ru: 'Заметка стала коробкой', en: 'The note became a box' },
    next: { uz: "Keyingi dars: margin va box-sizing", ru: 'Следующий урок: margin и box-sizing', en: 'Next lesson: margin and box-sizing' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Mana, hammasini bir joyga yig'ib ko'raylik! Eslatma haqiqiy qutiga o'xshab qoldi: o'rtada matn turibdi, uni yashil ichki bo'shliq o'rab olgan, eng tashqarida esa chegara devor bo'lib turibdi.",
        ru: 'Соберём всё вместе! Заметка стала настоящей коробкой: в середине текст, вокруг него зелёный внутренний отступ, а снаружи рамка, как стенка.',
        en: 'Let’s put it all together! The note turned into a real box: the text is in the middle, a green inner space wraps around it, and the frame stands outside like a wall.' } },
      { k: 'pad', text: {
        uz: "Matnni telefon desak, padding g'ilofdagi bo'sh joy: u matnni qutining chetidan uzoqlashtiradi. Fon bu joyga ham yoyiladi, shuning uchun eslatma semirib qoladi. Qiymatda sonning yonida px turishini ham unutmang.",
        ru: 'Если текст — телефон, то padding — свободное место в чехле: он отодвигает текст от края коробки. Фон заходит и на это место, поэтому заметка становится толще. И не забывай про px рядом с числом.',
        en: 'If the text is a phone, padding is the free room inside the case: it moves the text away from the edge of the box. The background covers that room too, so the note gets thicker. And don’t forget px next to the number.' } },
      { k: 'brd', text: {
        uz: "G'ilofning devori esa chegara: uni border chizadi. Unga uchta narsa kerak: qalinlik, chiziq turi va rang. Chiziq turini yozmasak, brauzer chegarani umuman chizmaydi.",
        ru: 'А стенка чехла — рамка: её рисует border. Ей нужны три вещи: толщина, вид линии и цвет. Если не написать вид линии, браузер рамку вообще не нарисует.',
        en: 'And the wall of the case is the frame: border draws it. It needs three things: thickness, line type and color. Without a line type the browser won’t draw the frame at all.' } },
      { k: 'riddle', text: {
        uz: "Ukam eslatmalarini qanday ajratishni so'ragan edi, yodingizdami? Men padding o'ttiz piksel degandim, mana, sinab ko'rdim. Qarang, eslatmalar semirdi-yu, oralaridagi masofa o'sha-o'sha qoldi. Maslahatim ish bermadi: padding joyni qutining ichida ochadi. Eslatma kattalashgani uchun pastdagisi biroz surildi, lekin ularning orasiga bo'sh joy qo'shilmadi.",
        ru: 'Помнишь, брат спрашивал, как раздвинуть заметки? Я посоветовал padding тридцать пикселей, вот проверил. Смотри, заметки стали толще, а расстояние между ними не изменилось. Мой совет не сработал: padding даёт место внутри коробки. Заметка выросла, поэтому нижняя чуть сдвинулась, но промежутка между ними не прибавилось.',
        en: 'Remember, my brother asked how to push his notes apart? I told him padding thirty pixels, so I tested it. Look, the notes got thicker, but the gap between them didn’t change. My advice didn’t work: padding makes room inside the box. The note grew, so the one below moved down a bit, but the gap between them didn’t get any bigger.' } },
      { k: null, text: {
        uz: "Xo'sh, eslatmalarni bir-biridan nima ajratadi? Esingizdami, dars boshida uchinchi qoida ham bor edi: margin. Uning qanday ishlashini keyingi darsda ko'ramiz, ukamga ham o'shanda to'g'ri javob beraman.",
        ru: 'Так что же раздвигает заметки? Помнишь, в начале урока было и третье правило: margin. Как оно работает, посмотрим на следующем уроке, и тогда я дам брату верный ответ.',
        en: 'So what does move the notes apart? Remember, at the start there was a third rule too: margin. We’ll see how it works next lesson, and then I’ll give my brother the right answer.' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Davom etamiz', ru: 'Продолжаем', en: 'Let’s continue' },
    ask: { uz: 'Inspektor boshqa son ko\'rsatdi', ru: 'Инспектор показал другое число', en: 'The Inspector shows another number' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Bilasizmi, o'tgan darsdan keyin eslatmaning enini o'lchab ko'rdim-u, hayron qoldim! Kodda width ikki yuz piksel deb yozilgan, Inspektor esa ikki yuz ellikni ko'rsatyapti. Kim adashibdi ekan, men-mi yoki brauzer?",
        ru: 'Знаешь, после прошлого урока я измерил ширину заметки и растерялся! В коде написано width двести пикселей, а Инспектор показывает двести пятьдесят. Кто ошибся: я или браузер?',
        en: 'You know, after the last lesson I measured the width of the note and got confused! The code says width two hundred pixels, but the Inspector shows two hundred fifty. Who got it wrong, me or the browser?' } },
      { k: null, text: {
        uz: "Balki sababi o'tgan darsdagi padding bilan chegaradir? Hozircha bilmayman, shuning uchun bu sirni shu darsda birga tekshiramiz.",
        ru: 'Может, тут как-то замешаны padding и border с прошлого урока? Пока не уверен, так что проверим это на этом уроке.',
        en: 'Maybe padding and border from the last lesson have something to do with it? I’m not sure yet, so we’ll check it in this lesson.' } },
      { k: null, text: {
        uz: "Yana bir ish bor: eslatmalar hali ham bir-biriga yopishib turibdi-ku! Ukam o'tgan darsda ularni qanday ajratishni so'ragan edi, javobi esa hali yo'q. Oldin eslatmalarni ajratamiz, keyin o'lchov sirining tagiga yetamiz.",
        ru: 'Есть и ещё одно дело: заметки по-прежнему прилипли друг к другу, а вопрос брата с прошлого урока, как их раздвинуть, остался без ответа. Сначала разделим заметки, потом разберёмся с загадкой измерений.',
        en: 'There’s one more job: the notes are still stuck to each other, and my brother’s question from the last lesson, how to push them apart, is still unanswered. First we separate the notes, then we sort out the measuring puzzle.' } }
    ]
  },
  // Правки только для частей. Целый урок их не видит: в нём нет загадки про ширину (h2), а разгадка про margin идёт сразу
  // после разгадки про padding.
  textFixes: [
    // s11.say: в части 2 экран возвращает к вопросу из h2 (в целом уроке — «секрет»)
    ["Endi quti kengligining sirini ochamiz.", "Esingizdami, eslatmaning eni nega ikki yuz ellik chiqqanini topolmay turgandim? Hozir shuning tagiga yetamiz."],
    ['А теперь один секрет.', 'Помнишь, я не мог понять, почему ширина заметки получилась двести пятьдесят? Сейчас разберёмся.'],
    ['Now a secret.', 'Remember how I couldn’t work out why the note came out two hundred fifty wide? Let’s find out.'],
    // s11.done: ответ на «Kim adashibdi, men-mi yoki brauzer?»
    ["Demak, odatda padding bilan chegara width qiymatiga qo'shiladi.", "Savolimning javobi topildi: brauzer to'g'ri sanagan ekan, men esa padding bilan chegarani unutibman. Odatda ular width qiymatiga qo'shiladi."],
    ['Значит, обычно padding и рамка прибавляются к width.', 'Вот ответ на мой вопрос: браузер посчитал верно, а я забыл про padding и рамку. Обычно они прибавляются к width.'],
    ['So normally padding and the frame are added to width.', 'There’s the answer to my question: the browser counted right, and I forgot the padding and the frame. Normally they’re added to width.'],
    // s15 (первая реплика части 2): закрывает оба вопроса h2
    ["Ukamga to'g'ri maslahat shu: eslatmalarni margin ajratadi.", "Endi ukamning savoliga javob bera olaman: eslatmalarni margin ajratadi."],
    ['Брату нужно было сказать: заметки раздвигает margin.', 'Теперь я могу ответить на вопрос брата: заметки раздвигает margin.'],
    ['I should have told my brother: margin moves the notes apart.', 'Now I can answer my brother’s question: margin moves the notes apart.']
  ],
  e1Edits: E1_EDITS,
  h2Edits: H2_EDITS
};
