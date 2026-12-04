// Урок 3 курса JavaScript «Типы данных» двумя частями (tools/qism/build.mjs 03 javascript, 02.12.2026): сквозные темы 5 и 6.
// Часть 1 «Типы данных: string, number, boolean» — s1…s9 (string, number, boolean, typeof) + вывод E1; загадку
// «"10" + 5 — пятнадцать» часть 1 не загадывает (материал — в части 2): в S1 своя реплика, загадку задаёт конец E1.
// Часть 2 «Плюс складывает или склеивает» — крючок H2 (в консоли 105, Коди удивлён) + s10…s17; разгадка — в S17.
// Правки 02.12.2026 (независимая оценка): крючок S1 — «какая коробка с числом?» (нажать коробку); S7 — три раунда
// «положи в коробку текст, число, да» (проверка по типу коробки); в S2 нет плюса (материал части 2); часть 2: S13 —
// «где плюс склеил вместо сложил», S18 — «собери сообщение» (текст + коробка, коробка + коробка) вместо S15; s16 раунд 3 —
// 5 + 5 + "5". Части: 10 и 9 экранов.
// Методический разбор 02.12.2026: «какой тип?» s3 — после показа boolean (в нём есть true); своя строка s14 (hasKey) —
// в части 1; «угадай» s5 (плюс склеивает тексты) — в части 2; крючок H2 — «угадай» (h2guess.mjs); проверка s16 и итог s17
// части 2 — по плюсу.
// Общее решение методиста и редактора 02.12.2026: часть 1 — s1 s2 s4 s7 s6 s3 s8 s9 s15 e1 (s14 убран, s7 — две коробки
// после показа number, своё сохранение s15 — последним, E1 показывает его); часть 2 — h2 s10 s5 s11 s13 s18 s16 s17
// (s12 убран: его раунды — в s5; s10 — числа 20 и 4; s16: раунды 1 и 4 — «одного текста хватает» и "7" + "3" → 73).
import { h2Guess } from './h2guess.mjs';

export default {
  course: 'javascript',
  dir: 'tools/js3',
  src: 'j3.src.jsx',
  screens: 'j3-screens.jsx',
  achievement: 'S17',
  lessonId: 'js-03-tipy-dannyh',
  slug: 'tipy-dannyh',
  riddleInE1: false,
  lessonTitleParts: [
    { uz: "5-dars. Ma'lumot turlari: string, number, boolean", ru: 'Урок 5. Типы данных: string, number, boolean', en: 'Lesson 5. Data types: string, number, boolean' },
    { uz: '6-dars. Plyus qo\'shadimi yoki yopishtiradimi: "10" + 5', ru: 'Урок 6. Плюс складывает или склеивает: "10" + 5', en: 'Lesson 6. Does plus add or glue: "10" + 5' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 's4', code: 'SHOW', Comp: S4 }, { id: 's7', code: 'LEVEL-2', Comp: S7 },
  { id: 's6', code: 'SHOW', Comp: S6 }, { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's8', code: 'SHOW', Comp: S8 }, { id: 's9', code: 'CHECK', Comp: S9 }, { id: 's15', code: 'LEVEL-3', Comp: S15 },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's10', code: 'SHOW', Comp: S10 }, { id: 's5', code: 'CHECK', Comp: S5 },
  { id: 's11', code: 'LEVEL-2', Comp: S11 }, { id: 's13', code: 'LEVEL-2', Comp: S13 },
  { id: 's18', code: 'LEVEL-3', Comp: S18 }, { id: 's16', code: 'CHECK', Comp: S16 },
  { id: 's17', code: 'ACHIEVEMENT', Comp: S17 }` }
  ],
  partTexts: [
    `C.s1.riddle = L3("Bugun shu uchta tur bilan tanishamiz, har birini o'zingiz qutiga solasiz. Qani, boshladik!", 'Сегодня знакомимся с этими тремя типами, и каждый ты сам положишь в коробку. Поехали!', 'Today we meet these three types, and you’ll put each one into a box yourself. Let’s go!');
C.s1.askDone = L3("Uchta tur: matn, son, ha yoki yo'q", 'Три типа: текст, число, «да» или «нет»', 'Three types: text, a number, yes or no');`,
    `Object.assign(C.h2, { code: ['let coins = "10";', 'console.log(coins + 5);'], opts: ['15', '105', 'err'], a: 1,
  right: L3('Topdingiz!', 'Угадал!', 'You got it!'), wrong: L3("Men ham o'n besh deb o'ylagandim!", 'Я тоже думал, что пятнадцать!', 'I thought fifteen too!') });
C.s16.rounds[0] = { q: L3("Plyusning bir tomonida matn bo'lsa, plyus yopishtiradi.", 'Если с одной стороны плюса текст, плюс склеивает.', 'If there’s text on one side of the plus, it glues.'), a: true,
  why: L3("Ha, bitta matn ham yetarli: plyus endi qo'shmaydi, yopishtiradi.", 'Да, хватит и одного текста: плюс уже не складывает, а склеивает.', 'Yes, one text is enough: plus stops adding and glues instead.') };
C.s16.rounds[1] = { q: L3("\\"Kodi\\" + \\"Run\\" konsolda Kodi Run chiqaradi, o'rtasida bo'sh joy bilan.", '"Kodi" + "Run" выведет Kodi Run — с пробелом.', '"Kodi" + "Run" shows Kodi Run, with a space.'), a: false, why: L3("Yo'q, bo'sh joyni JavaScript o'zi qo'ymaydi: KodiRun.", 'Нет, пробел JavaScript сам не ставит: KodiRun.', 'No, JavaScript doesn’t add a space by itself: KodiRun.') };
C.s16.rounds[2] = { q: L3('5 + 5 + "5" konsolda 15 chiqaradi.', '5 + 5 + "5" выведет 15.', '5 + 5 + "5" shows 15.'), a: false, why: L3("Yo'q! Plyuslar chapdan o'ngga ishlaydi: oldin besh plyus besh, o'n bo'ladi. Keyin o'nga matndagi besh yopishadi: yuz besh.", 'Нет! Плюсы работают слева направо: сначала пять плюс пять — десять. Потом к десяти приклеивается пятёрка-текст: сто пять.', 'No! Pluses work left to right: first five plus five makes ten. Then the text five glues onto ten: one hundred five.') };
C.s16.rounds[3] = { q: L3('"7" + "3" konsolda 73 chiqaradi.', '"7" + "3" выведет 73.', '"7" + "3" shows 73.'), a: true,
  why: L3("Ha, ikkalasi ham qo'shtirnoqda, ya'ni matn. Plyus ularni yopishtirdi: yetti va uch, yetmish uch.", 'Да, оба в кавычках — это текст. Плюс их склеил: семь и три — семьдесят три.', 'Yes, both are in quotes, so they’re text. Plus glued them: seven and three make seventy-three.') };
C.s16.rounds[4] = { q: L3("Bosh harf bilan True ham boolean.", 'True с большой буквы — тоже boolean.', 'True with a capital letter is a boolean too.'), a: false, why: L3("Yo'q, JavaScript True degan qutini qidiradi va xato beradi.", 'Нет, JavaScript ищет коробку True и выдаёт ошибку.', 'No, JavaScript looks for a box called True and gives an error.') };
C.s16.hint1 = L3("Qo'shtirnoqlarga qarang: plyus qo'shadimi yoki yopishtiradimi?", 'Смотри на кавычки: плюс сложит или склеит?', 'Look at the quotes: will plus add or glue?');
C.s16.hint2 = L3("Son plyus son qo'shiladi. Matn bor bo'lsa, yopishadi, bo'sh joysiz. Plyuslar chapdan o'ngga ishlaydi. true esa kichik harf bilan yoziladi.", 'Число плюс число складываются. Есть текст — склеиваются, без пробела. Плюсы работают слева направо. А true пишется с маленькой буквы.', 'Number plus number adds up. If there’s text, they glue, with no space. Pluses work left to right. And true is written in lowercase.');
C.s17.say = [
  C.s17.say[0],
  { k: 'add', text: L3("Son plyus son qo'shiladi: yetti plyus uch, o'n.", 'Число плюс число складываются: семь плюс три — десять.', 'Number plus number adds up: seven plus three is ten.') },
  { k: 'glue', text: L3("Plyusning bir tomonida matn bo'lsa, u yopishtiradi, bo'sh joysiz. Hisoblash kerak bo'lsa, qiymatni qo'shtirnoqsiz yozamiz.", 'Если с одной стороны плюса текст, он склеивает — без пробела. Чтобы считать, значение пишем без кавычек.', 'If there’s text on one side of the plus, it glues, with no space. To calculate, write the value without quotes.') },
  C.s17.say[C.s17.say.length - 1]
];
C.s17.ask = L3("Plyus qo'shadi yoki yopishtiradi", 'Плюс складывает или склеивает', 'Plus adds or glues');
Object.assign(C.s17.roles, { riddle: L3('"10" + 5  →  105', '"10" + 5  →  105', '"10" + 5  →  105'), add: L3("Son + son: qo'shadi", 'Число + число: складывает', 'Number + number: adds'), glue: L3("Matn bor: yopishtiradi", 'Есть текст: склеивает', 'Text involved: glues') });`
  ],
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'Uchta tur: string, number, boolean', ru: 'Три типа: string, number, boolean', en: 'Three types: string, number, boolean' },
    next: { uz: "Keyingi dars: plyus qo'shadimi yoki yopishtiradimi", ru: 'Следующий урок: плюс складывает или склеивает', en: 'Next lesson: does plus add or glue' },
    roles: true,
    say: [
      { k: 'string', text: {
        uz: "string, ya'ni matn degani. Qo'shtirnoq ichidagi hamma narsa matn bo'ladi. Uning qutisi to'q sariq.",
        ru: 'string — это текст. Всё, что в кавычках, становится текстом. Его коробка оранжевая.',
        en: 'string means text. Everything inside quotes becomes text. Its box is orange.' } },
      { k: 'number', text: {
        uz: "number, ya'ni son degani. U qo'shtirnoqsiz yoziladi va hisoblanadi. Qutisi yashil.",
        ru: 'number — это число. Его пишут без кавычек, и оно считается. Коробка зелёная.',
        en: 'number means a number. It’s written without quotes, and it gets calculated. Its box is green.' } },
      { k: 'boolean', text: {
        uz: "boolean faqat ikki xil bo'ladi: true yoki false, ya'ni ha yoki yo'q degani. Qutisi ko'k. typeof esa istalgan qiymatning turini aytadi.",
        ru: 'boolean бывает только двух видов: true или false, «да» или «нет». Коробка синяя. А typeof называет тип любого значения.',
        en: 'boolean comes in only two kinds: true or false, yes or no. Its box is blue. And typeof names the type of any value.' } },
      { k: null, text: {
        uz: "Endi topishmoq: qo'shtirnoqdagi o'n plyus besh nechchi bo'ladi? Menimcha, o'n besh. Men haqmanmi? Javobini keyingi darsda bilib olasiz!",
        ru: 'А теперь загадка: десять в кавычках плюс пять — сколько будет? По-моему, пятнадцать. Прав ли я? Ответ — на следующем уроке!',
        en: 'Now a riddle: ten in quotes plus five, how much is it? I think it’s fifteen. Am I right? The answer comes next lesson!' } }
    ]
  },
  h2Screen: h2Guess(),
  h2: {
    eyebrow: { uz: 'Topishmoq', ru: 'Загадка', en: 'The riddle' },
    ask: { uz: 'Taxmin qiling: konsolda nima chiqadi?', ru: 'Угадай: что появится в консоли?', en: 'Guess: what will the console show?' },
    say: [
      { k: null, text: {
        uz: "O'tgan darsdagi topishmoq esingizdami? Men qo'shtirnoqdagi o'n plyus besh o'n besh bo'ladi, degandim. Mana kod. Siz nima deb o'ylaysiz?",
        ru: 'Помнишь загадку с прошлого урока? Я говорил, что десять в кавычках плюс пять — пятнадцать. Вот код. А ты как думаешь?',
        en: 'Remember the riddle from last lesson? I said ten in quotes plus five makes fifteen. Here’s the code. What do you think?' } },
      { k: null, text: {
        uz: "Voy, konsolda yuz besh chiqdi! Xotiraga qarang: coins qutisi to'q sariq, demak ichida matn. Bu darsda plyus qachon qo'shishini, qachon yopishtirishini bilib olamiz.",
        ru: 'В консоли сто пять! Посмотри на «Память»: коробка coins оранжевая, значит, внутри текст. На этом уроке узнаем, когда плюс складывает, а когда склеивает.',
        en: 'The console says one hundred five! Look at the Memory: the coins box is orange, so there’s text inside. In this lesson we’ll find out when plus adds and when it glues.' } }
    ]
  },
  finalKeys: { keys: ['riddle', 'add', 'glue'], colors: { riddle: '#9CA3AF', add: '#16A34A', glue: '#EA7A2B' } },
  e1Edits: [
    // вывод части 1 — своё сохранение ученика из s15 (store j3Prog), без него — образец
    ["store.get('j3Prog') || store.get('j3Msg') || s18Prog(pick)", "store.get('j3Prog') || ['let hero = \"Kodi\";', 'let coins = 50;', 'let hasKey = true;', 'console.log(typeof coins);']"],
    ["['riddle', 'string', 'number', 'boolean'].map", "['string', 'number', 'boolean'].map"],
    // сохранение из s15 — шесть строк: на маленьком телефоне вкладки консоли прячутся (j3.css, j3y-e1)
    ['<div className="kz-scene j1-scene j1-end">', '<div className="kz-scene j1-scene j1-end j3y-e1">']
  ],
  textFixes: [
    ["next: L3('Operatorlar', 'Операторы', 'Operators'),", "next: L3('Arifmetika va amallar tartibi', 'Арифметика и порядок действий', 'Arithmetic and order of operations'),"],
    ["Keyingi darsda operatorlar: hisoblaymiz va solishtiramiz!", "Keyingi darsda operatorlar bilan hisoblaymiz va amallar tartibini bilib olamiz!"],
    ['На следующем уроке — операторы: будем считать и сравнивать!', 'На следующем уроке будем считать с операторами и узнаем порядок действий!'],
    ['Next lesson: operators, we’ll calculate and compare!', 'Next lesson we’ll calculate with operators and learn the order of operations!']
  ]
};
