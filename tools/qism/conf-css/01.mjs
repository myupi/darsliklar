// Урок 1 курса CSS «Что такое CSS и как он меняет сайт» двумя частями (tools/qism/build.mjs 01 css): сквозные уроки 1 и 2.
// Часть 1 «Подключаем CSS: тег style и правило» — s1…s7 + вывод E1 (разгадка про «=» вместо «:» — материала части 1 хватает:
// правило из селектора, свойства, двоеточия и значения ученик уже собрал сам в s5–s7);
// часть 2 «Селектор и поломки в CSS» — крючок H2 + s8…s15 (селектор, поломки, правило целиком, своя страница).
const common = [
  // Своих цветов (store) в части 1 ещё нет: страница Коди и правила, которые ученик уже видел (h1 — orange, p — green).
  ["  const store = useStore();\n  const mc = store.get('myColor') || 'purple', mb = store.get('myBg') || 'lavender';\n", ''],
  ["title={riddle ? pick(C.site.title) : pick(UI.mySite)} url={riddle ? 'index.html' : 'mening.html'}", 'title={pick(C.site.title)} url="index.html"']
];
const e1Edits = common.concat([
  ["const blocks = riddle ? siteBlocks(pick, 'h1').slice(0, 2) : [{ t: 'h1', text: pick(UI.mySite), k: 'h', hl: curK === 'sel' }, { t: 'p', text: pick(C.site.hello), k: 'p' }];",
    "const blocks = riddle ? siteBlocks(pick, 'h1').slice(0, 2) : siteBlocks(pick, '');"],
  ["const css = riddle ? 'h1 { color = orange; }' : 'h1 { color: ' + mc + '; } body { background-color: ' + mb + '; }';",
    "const css = riddle ? 'h1 { color = orange; }' : 'h1 { color: orange; } p { color: green; }';"],
  ["'h1 { color: ' + mc + '; }', { cls: riddle ? 'is-read' : '' }", "'h1 { color: orange; }', { cls: riddle ? 'is-read' : '' }"],
  ["[cssL('r2', 0, 'body { background-color: ' + mb + '; }')]", "[cssL('r2', 0, 'p { color: green; }', null, curK === 'sel' ? 'sel' : curK === 'prop' ? ['prop', 'val'] : null)]"]
]);
const h2Edits = common.concat([
  ["const blocks = riddle ? siteBlocks(pick, 'h1').slice(0, 2) : [{ t: 'h1', text: pick(UI.mySite), k: 'h', hl: curK === 'sel' }, { t: 'p', text: pick(C.site.hello), k: 'p' }];",
    "const blocks = riddle ? siteBlocks(pick, 'h1').slice(0, 2) : siteBlocks(pick, curK === 'sel' ? 'p' : '');"],
  // Ошибка Коди: абзацы хотел зелёными, а в селекторе написал h1 — позеленел заголовок.
  ["const css = riddle ? 'h1 { color = orange; }' : 'h1 { color: ' + mc + '; } body { background-color: ' + mb + '; }';",
    "const css = riddle ? 'h1 { color = orange; }' : 'h1 { color: green; }';"],
  ["'h1 { color: ' + mc + '; }', { cls: riddle ? 'is-read' : '' }", "'h1 { color: green; }', { cls: riddle ? 'is-read' : '' }"],
  [".concat(riddle ? [] : [cssL('r2', 0, 'body { background-color: ' + mb + '; }')])", ''],
  // Загадка про «=» теперь разгадана в выводе части 1: в s11 «в начале урока» → «в прошлом уроке» (только узбекский текст).
  // Крючок начинается без приветствия — с промаха Коди: смущённая поза вместо «привет».
  ["i === 0 ? 'hello' : i === c.say.length - 1", "i === 0 ? 'embarrassed' : i === c.say.length - 1"],
  ['function H2(', "{ const f = 'dars boshida yozgan qatorim'; if (!C.s11.sayEq.uz.includes(f)) throw new Error('qism: нет фрагмента в s11.sayEq'); C.s11.sayEq.uz = C.s11.sayEq.uz.replace(f, \"o'tgan darsda yozgan qatorim\"); }\nfunction H2("]
]);

export default {
  course: 'css',
  dir: 'tools/css1',
  src: 'c1.src.jsx',
  screens: 'c1-screens.jsx',
  lessonId: 'css-01-chto-takoe-css',
  slug: 'chto-takoe-css',
  riddleInE1: true,
  lessonTitleParts: [
    { uz: "1-dars. Sahifaga CSS ulaymiz: style tegi va qoida", ru: 'Урок 1. Подключаем CSS: тег style и правило', en: 'Lesson 1. Connecting CSS: the style tag and a rule' },
    { uz: "2-dars. Selektor va buzilgan CSS qoidalari", ru: 'Урок 2. Селектор и поломки в CSS', en: 'Lesson 2. The selector and broken CSS' }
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
  // Часть 1: своей страницы ученика (цвета заголовка и фона) здесь ещё нет — она в части 2.
  s1Done: {
    uz: [["Bugun CSS nima ekanini bilib olasiz, o'z sahifangizni ham ranglarga bo'yaysiz.", "Bu darsda CSS nima ekanini bilib olasiz va o'zingizning birinchi qoidangizni yozasiz."]],
    ru: [['Сегодня ты узнаешь, что такое CSS, и раскрасишь свою страницу.', 'В этом уроке ты узнаешь, что такое CSS, и напишешь своё первое правило.']],
    en: [['Today you’ll find out what CSS is and color your own page.', 'In this lesson you’ll find out what CSS is and write your first rule.']]
  },
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Birinchi qoidangiz tayyor', ru: 'Твоё первое правило готово', en: 'Your first rule is ready' },
    next: { uz: 'Keyingi dars: selektor va buzilgan CSS qoidalari', ru: 'Следующий урок: селектор и поломки в CSS', en: 'Next lesson: the selector and broken CSS' },
    roles: true,
    say: [
      { k: 'riddle', text: {
        uz: "Endi har bir belgi nima ish qilishini bilasiz, demak, mening qatorimni ham o'qiy olasiz. Dars boshidagi sirga qaytaylik: brauzer meni o'zi tushundimi? Mana, mening qatorim: sarlavhaga color teng orange yozgandim, sarlavha esa hamon qop-qora. Brauzer fikr o'qiy olmas ekan, u faqat yozilganini o'qiydi. CSS kodida xususiyat bilan qiymat o'rtasida ikki nuqta turadi, tenglik belgisi esa faqat HTML atributlariga to'g'ri keladi. Brauzer odam emas ekan, shuni unutibman!",
        ru: 'Теперь ты знаешь, что делает каждый знак, а значит, и мою строку прочтёшь. Вернёмся к загадке: понял ли меня браузер? Вот моя строка: для h1 я написал color равно orange, а заголовок всё равно чёрный. Браузер не умеет читать мысли, он читает только написанное. В CSS между свойством и значением стоит двоеточие, а «равно» — только для атрибутов HTML. Я забыл, что браузер не человек!',
        en: 'Now you know what every sign does, so you can read my line too. Let’s go back to the riddle: did the browser understand me? Here’s my line: I wrote color equals orange for h1, and the heading is still black. The browser can’t read minds, it reads only what’s written. In CSS a colon goes between the property and the value, and the equals sign is only for HTML attributes. I forgot that a browser isn’t a person!' } },
      { k: 'style', text: {
        uz: "Sahifada nima borligini HTML aytadi, uning qanday ko'rinishini esa CSS. Shuning uchun CSS kodi alohida joyda, head ichidagi style tegida yashaydi, xuddi title kabi.",
        ru: 'Что есть на странице, говорит HTML, а как это выглядит — CSS. Поэтому код CSS живёт отдельно, в теге style внутри head, как и title.',
        en: 'HTML says what’s on the page, and CSS says how it looks. That’s why CSS code lives apart, in the style tag inside head, just like title.' } },
      { k: 'sel', text: {
        uz: "Esingizdami, qoidaning boshida selektor turardi? U qaysi tegni bezashni tanlaydi. Biz h1 tegini ham, p tegini ham tanladik, shuning uchun sarlavha ham, abzaslar ham rangga kirdi.",
        ru: 'Помнишь, в начале правила стоит селектор? Он выбирает, какой тег оформить. Мы выбрали и h1, и p, поэтому раскрасились и заголовок, и абзацы.',
        en: 'Remember, a rule starts with the selector? It picks which tag to style. We picked both h1 and p, so the heading and the paragraphs got colored.' } },
      { k: 'prop', text: {
        uz: "Jingalak qavs ichida-chi? U yerda xususiyat bilan qiymat turadi. Ular o'rtasida ikki nuqta bo'ladi, oxirida esa nuqtali vergul. Brauzer qoidani aynan shu belgilarga qarab o'qiydi.",
        ru: 'А внутри фигурных скобок? Там свойство и значение. Между ними двоеточие, а в конце точка с запятой. Браузер читает правило именно по этим знакам.',
        en: 'And inside the curly braces? That’s where the property and the value sit. A colon goes between them, and a semicolon at the end. The browser reads the rule by exactly these signs.' } },
      { k: null, text: {
        uz: "Endi sizga bitta savol: hozir p qoidasi abzaslarni bo'yadi. O'ylab ko'ring, u sarlavhani ham bo'yaydimi? Javobi keyingi darsda ochiladi.",
        ru: 'Теперь вопрос к тебе: сейчас правило для p покрасило абзацы. Подумай, покрасит ли оно и заголовок? Ответ откроется на следующем уроке.',
        en: 'Now a question for you: the rule for p just colored the paragraphs. Think about it: will it color the heading too? The answer comes next lesson.' } }
    ]
  },
  h2: {
    eyebrow: { uz: 'Qoida adashdi', ru: 'Правило промахнулось', en: 'The rule missed' },
    ask: { uz: "Abzaslar nega bo'yalmadi", ru: 'Почему абзацы не покрасились', en: 'Why the paragraphs stayed black' },
    roles: true,
    say: [
      { k: null, text: {
        uz: "Oxirgi savolim yodingizdami: p qoidasi sarlavhani ham bo'yaydimi? Javobini topish uchun bir sinov o'ylab topdim. Abzaslarimni yashil qilmoqchi bo'ldim va bitta qoida yozdim. Qarang-chi, sarlavha yashil bo'lib ketdi, abzaslar esa hamon qop-qora!",
        ru: 'Помнишь мой последний вопрос: покрасит ли правило для p и заголовок? Чтобы найти ответ, я придумал пробу. Хотел покрасить абзацы в зелёный и написал одно правило. Смотри: заголовок позеленел, а абзацы как были чёрными, так и остались!',
        en: 'Remember my last question: will the rule for p color the heading too? To find the answer I came up with a test. I wanted to color the paragraphs green and wrote one rule. Look: the heading turned green, and the paragraphs are still black!' } },
      { k: 'prop', text: {
        uz: "Qoidani qayta-qayta o'qib chiqdim, lekin qayerda adashganimni topolmadim: xususiyat ham, qiymat ham, ikki nuqta ham, nuqtali vergul ham joyida turibdi. Adashgan joyim qayerda yashiringan ekan?",
        ru: 'Я перечитал правило несколько раз и ошибки не нашёл: свойство, значение, двоеточие и точка с запятой на месте. Где же она прячется?',
        en: 'I read the rule again and again and found no mistake: the property, the value, the colon and the semicolon are all in place. So where is the mistake hiding?' } },
      { k: 'sel', text: {
        uz: "Qoidaning eng boshida qaysi bo'lak turardi, esingizdami? Uning nomi inglizchada «tanlovchi» degani edi-ku! Balki aybi shu bo'lakdadir? Keling, birga qarab chiqamiz.",
        ru: 'Помнишь, какая часть стоит в самом начале правила? Её название по-английски значит «выбирающий»! Может, дело в ней? Давай посмотрим вместе.',
        en: 'Remember which part sits at the very start of a rule? Its name means “the one that picks” in English! Maybe the trouble is in it? Let’s take a look together.' } }
    ]
  },
  // Правки текстов только для частей (uz, ru, en — своя пара на каждый язык):
  // — ответ части 1 на вопрос e1 звучит в s8.sayP части 2, там же Коди признаёт, что в h2 написал h1 вместо p;
  // — в s12.hints.0 сборка правила была в прошлом уроке (части 1).
  textFixes: [
    ["Ko'rdingizmi, p qoidasi sarlavhaga tegmadi.", "Mana, adashgan joyim shu ekan: abzaslar uchun menga h1 emas, p kerak edi! Savolimga ham javob chiqdi: p qoidasi sarlavhaga tegmaydi."],
    ['Правило для p заголовок не тронуло.', 'Вот где я промахнулся: для абзацев мне нужен был p, а не h1! Так что и на мой вопрос есть ответ: правило для p заголовок не трогает.'],
    ['The p rule didn’t touch the heading.', 'That’s where I slipped: for paragraphs I needed p, not h1! So my question has an answer too: the p rule doesn’t touch the heading.'],
    ["Yashil abzaslar qoidasini yig'ganingiz yodingizdami?", "O'tgan darsda yashil abzaslar qoidasini yig'gan edingiz, yodingizdami?"],
    ['Вспомни правильное правило из урока:', 'Вспомни правильное правило из прошлого урока:'],
    ['Remember the correct rule:', 'Remember the correct rule from the last lesson:'],
    // Итог части 2: возврат к промаху из крючка (в целом уроке этой строки нет).
    ["h1 sarlavhani, p esa abzaslarni bo'yaydi.", "h1 sarlavhani, p esa abzaslarni bo'yaydi. Abzaslarga h1 yozib yuborgan ham men edim, endi adashmayman!"],
    ['h1 — заголовок, p — абзацы.', 'h1 — заголовок, p — абзацы. Для абзацев h1 написал я сам, больше не ошибусь!'],
    ['h1 is the heading, p is the paragraphs.', 'h1 is the heading, p is the paragraphs. I was the one who wrote h1 for the paragraphs, I won’t slip again!']
  ],
  e1Edits,
  h2Edits
};
