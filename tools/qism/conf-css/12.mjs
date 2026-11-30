// Урок 12 курса CSS «Позиционирование» двумя частями (tools/qism/build.mjs <NN> css): сквозные уроки 23 и 24.
// Часть 1 «relative и absolute» — s1…s7 + вывод E1 (разгадка про якорь: без relative у карточки метка улетает в угол страницы);
// часть 2 «fixed, отступы и поломки» — крючок H2 (длинный дневник, «поедем вниз») + s8…s15.
// Разгадка — в E1 (riddleInE1: true): её материал (absolute и якорь) целиком в части 1 (s5–s6). В S15 части 2 убираются обе
// реплики разгадки (riddle и riddle2): сборщик режет одну, вторую убирает правка h2Edits.
const rowsEdit = [
  "  const mine = OWN.map((o, i) => o.sel + ' { ' + o.prop + ': ' + own[i] + '; }');\n  const rows = curK === 'riddle' ? [BADGE] : curK === 'riddle2' ? [REL, BADGE] : mine;   // в коде — свои строки ученика\n  const pageRules = riddle ? rows : OWN_GIVEN.concat(mine);   // на странице — и якорь с absolute\n"
];
const noOwn = ["  const store = useStore();\n  const own = [store.get('myTop') || '8px', store.get('myRight') || '8px', store.get('myBg') || 'gold'];\n", ''];
const brLine = "<Br title={riddle ? pick(C.site.title) : pick(UI.mySite)} url={riddle ? 'index.html' : 'mening.html'}><CssPage els={site(pick, { hl: riddle ? 'belgi' : null })} rules={withBase(pageRules, 'card')} insp={riddle} /></Br>";
const chips = ["{['rel', 'abs', 'anchor', 'fix'].map((k) => (", "{['rel', 'abs', 'anchor'].map((k) => ("];

// H2 уже показал дневник и кнопку внизу: начало показа s8 в части 2 не пересказывает его, а делает «первую попытку» (ответ на вопрос H2).
const textFixes = [
  ["Kundaligimda yozuvlar juda ko'p, eng pastida esa «Yuqoriga» tugmasi turadi. Unga absolute bilan burchak beramiz: sahifaning boshida turganimizda u o'ng pastki burchakda ko'rinadi.", "Birinchi urinib ko'ramiz: «Yuqoriga» tugmasiga absolute bilan burchak beramiz. Sahifaning boshida turganimizda u o'ng pastki burchakda ko'rinadi."],
  ['Это длинная страница, дневник. В самом низу есть кнопка «Наверх». Мы дали ей absolute и угол: пока страница не прокручена, она стоит в правом нижнем углу.', 'Попробуем сначала так: дадим кнопке «Наверх» absolute и угол. Пока страница не прокручена, она стоит в правом нижнем углу.'],
  ['This is a long page, a diary. At the very bottom there’s a To top button. We gave it absolute and a corner: while the page isn’t scrolled, it stands in the bottom right corner.', 'Let’s try this first: give the To top button absolute and a corner. While the page isn’t scrolled, it stands in the bottom right corner.']
];

export default {
  textFixes,
  s15Drop: ['riddle2'],   // вторая половина разгадки — тоже в выводе части 1
  course: 'css',
  dir: 'tools/css12',
  src: 'c12.src.jsx',
  screens: 'c12-screens.jsx',
  lessonId: 'css-12-pozicionirovanie',
  slug: 'pozicionirovanie',
  riddleInE1: true,
  lessonTitleParts: [
    { uz: '23-dars. relative va absolute', ru: 'Урок 23. relative и absolute', en: 'Lesson 23. relative and absolute' },
    { uz: '24-dars. fixed, masofalar va nosozliklar', ru: 'Урок 24. fixed, отступы и поломки', en: 'Lesson 24. fixed, offsets and bugs' }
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
  // В S1 части 1 («Dars oxirida uni sinab ko'ramiz») правок нет: в крючке только relative и absolute, fixed не упоминается.
  s1Done: null,
  e1: {
    eyebrow: { uz: "Joyiga o'tirdi", ru: 'Встала на место', en: 'In its place' },
    ask: { uz: "Belgi kartochka burchagida", ru: 'Метка в углу карточки', en: 'The badge is in the card’s corner' },
    next: { uz: 'Keyingi dars: fixed, masofalar va nosozliklar', ru: 'Следующий урок: fixed, отступы и поломки', en: 'Next lesson: fixed, offsets and bugs' },
    roles: true,
    say: [
      { k: 'riddle2', text: {
        uz: "Ana, belgi joyiga o'tirdi: kartochkaning tepa o'ng burchagida turibdi! Dars boshidagi tuzog'imni esingizdami? «Belgiga absolute yozsam bas, kartochka uchun hech narsa kerak emas», degan edim. Keling, tekshiramiz: kartochkadagi relative qatorini o'chiramiz. Belgi nima qilarkin?",
        ru: 'Смотри, метка встала на место: она в правом верхнем углу карточки! Помнишь мою ловушку в начале урока? «Если написать absolute только метке, карточке ничего не нужно», — говорил я. Давай проверим: уберём у карточки строку с relative. Что сделает метка?',
        en: 'Look, the badge is in its place: the top right corner of the card! Remember my trap from the start of the lesson? “If I write absolute only on the badge, the card needs nothing,” I said. Let’s check: we’ll remove the card’s relative line. What will the badge do?' } },
      { k: 'riddle', text: {
        uz: "Ko'ryapsizmi: belgi butun sahifaning burchagiga uchib ketdi, tuzoq ishladi! Tan olaman, bu gapni ataylab aytgandim: absolute belgini burchakka olib chiqadi, lekin uni ushlab turadigan langar kerak edi, langar yo'q bo'lsa, belgi sahifaga yopishib oladi.",
        ru: 'Видишь: метка улетела в угол всей страницы, ловушка сработала! Признаюсь, я сказал это нарочно: absolute выводит метку в угол, но держать её должен якорь, а без якоря метка цепляется за страницу.',
        en: 'See: the badge flew to the corner of the whole page, the trap worked! I admit I said it on purpose: absolute takes the badge to a corner, but an anchor has to hold it, and without an anchor the badge clings to the page.' } },
      { k: 'rel', text: {
        uz: "Eslaylik: relative bilan element o'z joyidan siljiydi, eski joyi esa bo'sh qoladi. top uni pastga, left esa o'ngga suradi.",
        ru: 'Вспомним: с relative элемент сдвигается от своего места, а прежнее место остаётся пустым. top толкает вниз, left — вправо.',
        en: 'Let’s recall: with relative an element moves from its own place and the old place stays empty. top pushes it down, left pushes it right.' } },
      { k: 'abs', text: {
        uz: "absolute esa elementni oqimdan chiqarib, burchakka qo'yadi, qo'shnilar uning joyini darrov egallab oladi.",
        ru: 'А absolute выводит элемент из потока и ставит в угол, соседи сразу занимают его место.',
        en: 'And absolute takes an element out of the flow and puts it in a corner, and the neighbors take its place right away.' } },
      { k: 'anchor', text: {
        uz: "Qaysi burchakka borishini esa langar hal qiladi: bu position yozilgan ota quti, masalan, relative yozilgan kartochka.",
        ru: 'А в какой именно угол — решает якорь: родитель с position, например карточка с relative.',
        en: 'And which corner it is decided by the anchor: a parent with position, for example the card with relative.' } },
      { k: null, text: {
        uz: "Hozircha hamma narsa sahifa bilan birga turibdi. Endi bitta savol: uzun sahifani pastga aylantirsak, belgi nima qiladi? Kartochka bilan birga ketadimi yoki oynada qolib ketadimi?",
        ru: 'Пока всё стоит вместе со страницей. А теперь вопрос: если прокрутить длинную страницу вниз, что сделает метка? Уедет вместе с карточкой или останется в окне?',
        en: 'So far everything stands together with the page. Now a question: if we scroll a long page down, what will the badge do? Will it go away with the card or stay in the window?' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Pastga tushamiz', ru: 'Едем вниз', en: 'Scrolling down' },
    ask: { uz: "Kundalikning eng oxiridamiz", ru: 'Мы в самом конце дневника', en: 'We’re at the very end of the diary' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Kundaligimni oxirigacha aylantirib keldik: yozuvlar shunchalik ko'p ekan! «Yuqoriga» tugmasi ham mana shu yerda, eng pastda.",
        ru: 'Мы прокрутили дневник до самого конца: записей так много! Кнопка «Наверх» тоже здесь, в самом низу.',
        en: 'We scrolled the diary all the way to the end: there are so many entries! The To top button is here too, at the very bottom.' } },
      { k: 'anchor', text: {
        uz: "Belgi kartochkaga bog'langan edi: kartochka ketsa, belgi ham u bilan birga ketadi. Bu tugmaga esa hozircha hech narsa yozilmagan, u yozuvlarning ostida oddiy qator bo'lib turibdi.",
        ru: 'Метка держалась за карточку: уедет карточка, уедет и метка. А этой кнопке пока ничего не написано, она стоит под записями как обычная строка.',
        en: 'The badge held on to the card: the card goes, the badge goes with it. This button has nothing written for it yet, it stands under the entries like an ordinary line.' } },
      { k: null, text: {
        uz: "Men esa sahifani qancha aylantirsam ham, tugma doim ko'z oldimda turishini xohlayman. Sizningcha, buni qaysi position qilib bera oladi?",
        ru: 'А я хочу, чтобы кнопка была у меня перед глазами, как ни прокручивай страницу. Как думаешь, какой position это сможет?',
        en: 'And I want the button to stay in front of my eyes however far I scroll. What do you think, which position can do that?' } }
    ]
  },
  e1Edits: [noOwn, [rowsEdit[0], "  const rows = curK === 'riddle' ? [BADGE] : [REL, BADGE];   // без якоря — в угол страницы, с якорем — в угол карточки\n  const pageRules = rows;\n"],
    [brLine, "<Br title={pick(C.site.title)} url=\"index.html\"><CssPage els={site(pick, { hl: curK === 'rel' || curK === 'anchor' ? 'karta' : 'belgi' })} rules={withBase(pageRules, 'card')} insp={riddle} /></Br>"],
    chips,
    ["i === 0 ? 'embarrassed' : 'point'", "i === 0 ? 'wonder' : i === 1 ? 'explain' : 'point'"]],
  h2Edits: [noOwn, [rowsEdit[0], '  const rows = BASES.long;   // в коде — основа страницы дневника\n'],
    [brLine, '<Br title={pick(C.long.title)} url="kundalik.html" short><CssPage els={site(pick, { hl: \'tugma\', page: \'long\' })} rules={withBase([], \'long\')} insp={false} scroll={1} /></Br>'],
    chips,
    ["i === 0 ? 'hello' : ", '']]
};
