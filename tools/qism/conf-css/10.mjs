// Урок 10 курса CSS «Flexbox: расположение элементов» двумя частями (tools/qism/build.mjs <NN> css): сквозные уроки 19 и 20.
// Часть 1 «Включаем flex: направление» — s1…s7 (flex родителю, flex-direction) + вывод E1 (разгадка: flex у карточек
// не ставит их в ряд, у родителя — ставит; тизер про вторую стрелку); часть 2 «Главная и поперечная оси» — крючок H2
// (угадать, какая из двух стрелок развернётся при row-reverse) + s8…s15 (оси, поломки, своя полка, итог).
// Загадка (28.11.2026: «мой план — написать display flex каждой карточке, хватит ли?»; кнопка записала правило полке, Коди
// не ждёт, что так надо): разгадка в E1 (riddleInE1) — опыт с планом Коди на материале части 1 (flex у родителя);
// в S15 части 2 убираются обе её реплики (riddle — сборщик, riddle2 — s15Drop), а первая оставшаяся
// реплика итога («own») и реплика про поперечную ось правятся через textFixes (итог возвращает к фиолетовой стрелке из H2).
const rows = (to) => [
  ["const rows = curK === 'riddle' ? ['.karta { display: flex; }'] : curK === 'riddle2' ? [F] : [F].concat(OWN.map((o, i) => o.sel + ' { ' + o.prop + ': ' + own[i] + '; }'));", to]
];
const commonEdits = [
  ["  const store = useStore();\n  const own = [store.get('myDir') || 'row', store.get('myBg') || 'gold', store.get('myPad') || '12px'];\n", ''],
  ["<Br title={riddle ? pick(C.site.title) : pick(UI.mySite)} url={riddle ? 'index.html' : 'mening.html'}>", '<Br title={pick(C.site.title)} url="index.html">'],
  ["rules={riddle ? withBase(rows) : cssParse(rows.join(' '))}", 'rules={withBase(rows)}'],
  ["{['flex', 'dir', 'main', 'cross'].map((k) => (", "{['flex', 'dir'].map((k) => ("]
];

// Разгадка загадки — в выводе части 1: из итога части 2 уходят обе её реплики (riddleInE1 убирает первую, s15Drop — вторую),
// а следующая реплика («own») начинает итог сама: прощается с уроком и показывает полку ученика. В итоге части 2 вторая
// ось — не «ещё одна», а та самая фиолетовая стрелка, которой часть открывалась (h2).
const textFixes = [
  ["Bu esa sizning javoningiz, undagi hamma qiymatni o'zingiz tanlagansiz!", "Esingizdami, javonni o'zingiz sozlagan edingiz? Mana u yana ko'z oldingizda: undagi hamma qiymatni siz tanlagansiz!"],
  ['Смотри, это твоя полка с твоими собственными значениями!', 'Помнишь, ты сам настраивал полку? Вот она снова перед тобой: все значения в ней выбрал ты!'],
  ['Look, this is your shelf with the values you picked yourself!', 'Remember setting up the shelf yourself? Here it is again: you picked every value in it!'],
  // Две реплики итога возвращают к материалу прошлого урока — в части 2 это надо сказать.
  ["Eng muhimi shu: display flex doim ota qutiga yoziladi.", "Eslaylik, o'tgan darsda eng muhimi shu edi: display flex doim ota qutiga yoziladi."],
  ['display flex пишут коробке-родителю.', 'Напомню главное с прошлого урока: display flex пишут коробке-родителю.'],
  ['display flex goes on the parent box.', 'Let me recall the main point of the last lesson: display flex goes on the parent box.'],
  ["Qaysi tomonga tizilishini flex-direction aytadi: row, column va ularning teskarisi.", "Qaysi tomonga tizilishini esa flex-direction aytgan edi: row, column va ularning teskarisi."],
  ['flex-direction задаёт направление: row, column и обратные.', 'А направление задавал flex-direction: row, column и обратные.'],
  ['flex-direction sets the direction: row, column and the reverses.', 'And the direction was set by flex-direction: row, column and the reverses.'],
  ["Ko'ndalang o'q esa uni tik kesib o'tadi, bolalar o'sha o'q bo'ylab cho'zilib oladi.", "Binafsha strelka endi jim emas: u ko'ndalang o'qni ko'rsatadi, u asosiy o'qni tik kesib o'tadi, bolalar esa o'sha o'q bo'ylab cho'zilib oladi."],
  ['А поперечная ось — поперёк неё, по ней дети растягиваются.', 'Фиолетовая стрелка больше не молчит: она показывает поперечную ось, которая идёт поперёк главной, и по ней дети растягиваются.'],
  ['And the cross axis goes across it; the children stretch along it.', 'The purple arrow isn’t quiet anymore: it shows the cross axis, which goes across the main one, and the children stretch along it.']
];

export default {
  s15Drop: ['riddle2'],
  textFixes,
  course: 'css',
  dir: 'tools/css10',
  src: 'c10.src.jsx',
  screens: 'c10-screens.jsx',
  lessonId: 'css-10-flexbox-osi',
  slug: 'flexbox-osi',
  riddleInE1: true,
  lessonTitleParts: [
    { uz: "19-dars. Qutiga flex beramiz: yo'nalish", ru: 'Урок 19. Включаем flex: направление', en: 'Lesson 19. Turning on flex: direction' },
    { uz: "20-dars. Asosiy va ko'ndalang o'qlar", ru: 'Урок 20. Главная и поперечная оси', en: 'Lesson 20. Main and cross axes' }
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
  // s1.done части 1 не правится: в части 1 ученик и правда учится ставить элементы и в ряд, и в столбик.
  s1Done: null,
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Endi ular qatorda turibdi', ru: 'Теперь они стоят в ряд', en: 'Now they stand in a row' },
    next: { uz: "Keyingi dars: Asosiy va ko'ndalang o'qlar", ru: 'Следующий урок: Главная и поперечная оси', en: 'Next lesson: Main and cross axes' },
    roles: true,
    say: [
      { k: 'riddle2', text: {
        uz: "Kartochkalar endi aytganimizga ko'nadi: xohlasak qatorda, xohlasak ustunda turadi. Mana, dars boshidagi rejamni sinab ko'rish vaqti ham keldi. Esingizdami, kartochkalarning har biriga display flex yozmoqchi edim? Hozir aynan shuni qilaman.",
        ru: 'Теперь карточки слушаются: хочешь — в ряд, хочешь — столбиком. Вот и пришло время проверить мой план из начала урока. Помнишь, я хотел написать display flex каждой карточке? Сейчас сделаю именно это.',
        en: 'Now the cards do as we say: in a row or in a column, as we like. Time to test my plan from the start of the lesson. Remember, I wanted to write display flex on every card? I’ll do exactly that now.' } },
      { k: 'riddle', text: {
        uz: "Natijaga qarang: kartochkalar baribir biri ostida biri turibdi! Rejam ish bermadi: kartochkaga yozilgan flex faqat uning ichidagi narsalarni tizadi, kartochkalarning o'zini emas.",
        ru: 'Смотри, что вышло: карточки всё равно стоят друг под другом! План не сработал: flex, написанный карточке, расставляет только то, что внутри неё, а не сами карточки.',
        en: 'Look what happened: the cards still stand one under another! My plan failed: flex written on a card arranges only what’s inside it, not the cards themselves.' } },
      { k: 'flex', text: {
        uz: "Demak, display flex bolalarga emas, ularni o'rab turgan otaga yoziladi, bizda bu javonning o'zi. Shunda bolalar o'zlari yonma-yon turib oladi.",
        ru: 'Значит, display flex пишут не детям, а их родителю, то есть самой полке. Тогда дети сами встают рядом.',
        en: 'So display flex goes not on the children but on their parent, the shelf itself. Then the children line up side by side on their own.' } },
      { k: 'dir', text: {
        uz: "Qaysi tomonga tizilish kerakligini flex-direction hal qiladi: row kartochkalarni qatorga, column ustunga teradi, reverse qo'shilsa ikkalasi ham teskari bo'ladi.",
        ru: 'В какую сторону выстраиваться, решает flex-direction: row ставит в ряд, column — столбиком, а reverse разворачивает оба в обратную сторону.',
        en: 'Which way to line up is decided by flex-direction: row makes a row, column makes a column, and reverse flips either one.' } },
      { k: null, text: {
        uz: "Endi javonim ham qatorda, ham ustunda tura oladi. Lekin javon yonidagi strelkalarni sezdingizmi? Ular ikkita: to'q sariq va binafsha. Hozircha biz faqat to'q sarig'i haqida gaplashdik, binafshasi esa jim turibdi. U nimani ko'rsatarkin? Uni gapirtirishni keyingi darsga qoldiramiz.",
        ru: 'Теперь моя полка умеет стоять и в ряд, и столбиком. Но ты заметил стрелки рядом с ней? Их две: оранжевая и фиолетовая. Пока мы говорили только про оранжевую, а фиолетовая молчит. Что она показывает? Заставим её заговорить на следующем уроке.',
        en: 'Now my shelf can stand both in a row and in a column. But did you notice the arrows next to it? There are two: an orange one and a purple one. So far we’ve talked only about the orange one, and the purple one stays quiet. What does it show? We’ll make it talk in the next lesson.' } }
    ]
  },
  h2: {
    eyebrow: { uz: "Strelkalar o'yini", ru: 'Угадай стрелку', en: 'Guess the arrow' },
    ask: { uz: 'Qaysi strelka buriladi?', ru: 'Какая стрелка повернётся?', en: 'Which arrow will turn?' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "O'tgan darsda javon yonidagi ikkita strelkadan faqat bittasi, to'q sarig'i haqida gaplashgan edik. Binafshasi esa jim turgan edi. Keling, uni gapirtirib ko'ramiz! Hozir kartochkalar qatorda turibdi. Endi flex-direction xususiyatiga row-reverse deb yozaman. Qaysi strelka burilib ketarkin deb o'ylaysiz: to'q sarig'imi yoki binafshasimi?",
        ru: 'В прошлый раз мы говорили только об одной из двух стрелок рядом с полкой, оранжевой. Фиолетовая молчала. Давай заставим её заговорить! Сейчас карточки стоят в ряд. Я напишу в flex-direction значение row-reverse. Как думаешь, какая стрелка развернётся: оранжевая или фиолетовая?',
        en: 'Last time we talked about only one of the two arrows next to the shelf, the orange one. The purple one stayed quiet. Let’s make it talk! Right now the cards stand in a row. I’ll put row-reverse into flex-direction. Which arrow do you think will turn around: the orange one or the purple one?' } },
      { k: 'dir', text: {
        uz: "Javob shu: kartochkalar o'ngdan chapga tizildi, to'q sariq strelka ham shu tomonga burildi. Binafsha strelka-chi? U joyida turibdi!",
        ru: 'Вот ответ: карточки встали справа налево, и оранжевая стрелка развернулась туда же. А фиолетовая стоит на месте!',
        en: 'Here’s the answer: the cards lined up from right to left, and the orange arrow turned the same way. But the purple one stayed put!' } },
      { k: 'dir', text: {
        uz: "Demak, ikki strelka bir xil emas ekan: biri yo'nalish bilan birga o'zgaradi, ikkinchisi esa joyida qoladi. Ular nimani bildiradi? Hozir ikkalasini ham tanib olamiz.",
        ru: 'Выходит, стрелки не одинаковые: одна меняется вместе с направлением, другая остаётся. Что они означают? Сейчас узнаем обе.',
        en: 'So the two arrows are not the same: one changes with the direction, the other stays. What do they mean? Let’s get to know both.' } }
    ]
  },
  e1Edits: commonEdits.concat([
    ...rows("const rows = curK === 'riddle' ? ['.karta { display: flex; }'] : curK === 'dir' ? [F, '.javon { flex-direction: column; }'] : [F];"),
    ["i === 0 ? 'embarrassed' : 'point'", "x.k === 'riddle' ? 'embarrassed' : i === 0 ? 'smile' : 'point'"]
  ]),
  h2Edits: commonEdits.concat([
    ...rows("const rows = curK === 'dir' ? [F, '.javon { flex-direction: row-reverse; }'] : [F];"),
    ["dir: 'column'", "dir: 'row-reverse'"],
    ["pose: i === 0 ? 'hello' :", "pose: i === 0 ? 'curious' :"],
  ])
};
