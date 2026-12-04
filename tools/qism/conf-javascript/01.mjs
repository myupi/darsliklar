// Урок 1 курса JavaScript «Что такое JavaScript» двумя частями (tools/qism/build.mjs 01 javascript, 02.12.2026):
// сквозные темы 1 и 2. Часть 1 «Что такое JavaScript: подключаем к сайту» — s1…s7 + вывод E1 (загадка «console.log
// пишет на страницу» разгадана уже в s7, E1 подводит итог); часть 2 «console.log и ошибки в консоли» — крючок H2 (строка
// без кавычек — консоль красная) + s8…s17.
// Методический разбор 02.12.2026: крючок H2 — «угадай» (h2guess.mjs); в части 2 нет s13 (порядок строк с номерами
// сводился к сортировке цифр; «сверху вниз» и остановка после ошибки — в s12 и в проверке s16); s16 и итог s17 части 2 —
// по её теме (кавычки, ошибки, порядок); в части 1 s1 не обещает «напишешь команду».
// Разбор проверяющих 02.12.2026 (узбекский 80/79, методика 72/82): в части 1 s7 — ученик сам запускает код и сам открывает
// консоль (F12 — на компьютере, в уроке консоль под страницей); новое задание s7b «своё слово» перед E1 (часть 1 — 9 экранов),
// E1 показывает строку ученика из s7b; в части 2 s11 — другая поломка (одна кавычка), s14 требует текст в кавычках, в s9 —
// раунд «что выйдет первым», s8 — разминка (своё сообщение в пустых кавычках), а не «первая команда».
// Общее решение методиста и редактора 02.12.2026: s6 — файл kodi.js среди kodi.css / kodi.png (script.js в списке нет),
// s7 — предсказание «на странице / не на странице» до запуска, консоль s7, s7b и E1 — kodi.js:N; часть 2 без s8 (повтор
// s7b), s10 — console.lg вместо повтора H2, s12 раунд 1 — consol.log. Части: 9 и 9 экранов.
import { h2Guess } from './h2guess.mjs';

export default {
  course: 'javascript',
  dir: 'tools/js1',
  src: 'j1.src.jsx',
  screens: 'j1-screens.jsx',
  achievement: 'S17',
  lessonId: 'js-01-chto-takoe-js',
  slug: 'chto-takoe-js',
  riddleInE1: true,
  lessonTitleParts: [
    { uz: '1-dars. JavaScript nima: saytga ulaymiz', ru: 'Урок 1. Что такое JavaScript: подключаем к сайту', en: 'Lesson 1. What JavaScript is: connecting it to a site' },
    { uz: '2-dars. console.log va konsoldagi xatolar', ru: 'Урок 2. console.log и ошибки в консоли', en: 'Lesson 2. console.log and errors in the console' }
  ],
  parts: [
    { screens: `{ id: 's1', code: 'HOOK', Comp: S1 },
  { id: 's2', code: 'SHOW', Comp: S2 }, { id: 's3', code: 'LEVEL-1', Comp: S3 },
  { id: 's4', code: 'SHOW', Comp: S4 }, { id: 's5', code: 'LEVEL-1', Comp: S5 }, { id: 's6', code: 'LEVEL-2', Comp: S6 },
  { id: 's7', code: 'SHOW', Comp: S7 }, { id: 's7b', code: 'LEVEL-1', Comp: S7b },
  { id: 'e1', code: 'ACHIEVEMENT', Comp: E1 }` },
    { screens: `{ id: 'h2', code: 'HOOK', Comp: H2 },
  { id: 's9', code: 'CHECK', Comp: S9 },
  { id: 's10', code: 'SHOW', Comp: S10 }, { id: 's11', code: 'LEVEL-2', Comp: S11 }, { id: 's12', code: 'LEVEL-2', Comp: S12 },
  { id: 's14', code: 'LEVEL-3', Comp: S14 }, { id: 's15', code: 'LEVEL-3', Comp: S15 },
  { id: 's16', code: 'CHECK', Comp: S16 }, { id: 's17', code: 'ACHIEVEMENT', Comp: S17 }` }
  ],
  e1: {
    eyebrow: { uz: 'Xulosa', ru: 'Итог', en: 'Summary' },
    ask: { uz: 'JavaScript saytga ulandi', ru: 'JavaScript подключён к сайту', en: 'JavaScript is connected to the site' },
    next: { uz: 'Keyingi dars: console.log va konsoldagi xatolar', ru: 'Следующий урок: console.log и ошибки в консоли', en: 'Next lesson: console.log and errors in the console' },
    roles: true,
    say: [
      { k: 'riddle', text: {
        uz: "Dars boshidagi topishmoq esingizdami? Men console.log Salom so'zini sahifaga chiqaradi, degandim. Xato qilibman! Sahifa o'zgarmadi, xabar esa konsolga chiqdi. Konsol dasturchining daftari bo'ladi. Kompyuterda uni F12 tugmasi ochadi, darsda esa u sahifaning tagida ko'rinib turadi.",
        ru: 'Помнишь загадку из начала урока? Я говорил, что console.log выведет слово «Salom» на страницу. Я ошибся! Страница не изменилась, а сообщение появилось в консоли. Консоль — это тетрадь программиста. На компьютере её открывает клавиша F12, а в уроке она видна прямо под страницей.',
        en: 'Remember the riddle from the start of the lesson? I said console.log would put the word “Salom” on the page. I was wrong! The page didn’t change, and the message showed up in the console. The console is a programmer’s notebook. On a computer the F12 key opens it, and in the lesson it’s shown right under the page.' } },
      { k: 'roles', text: {
        uz: "Sayt uchta tildan yasaladi. HTML sahifada nima borligini, CSS qanday ko'rinishini, JavaScript esa sayt nima qilishini aytadi.",
        ru: 'Сайт делают из трёх языков. HTML говорит, что есть на странице, CSS — как она выглядит, а JavaScript — что сайт делает.',
        en: 'A site is made of three languages. HTML says what’s on the page, CSS how it looks, and JavaScript what the site does.' } },
      { k: 'where', text: {
        uz: "JavaScript script tegida yashaydi: body oxirida yoki alohida JavaScript faylida. Faylni src atributi ulaydi.",
        ru: 'JavaScript живёт в теге script: в конце body или в отдельном файле JavaScript. Файл подключает атрибут src.',
        en: 'JavaScript lives in the script tag: at the end of body or in a separate JavaScript file. The src attribute connects the file.' } },
      { k: null, text: {
        uz: "Endi sizga bitta savol: console.log ichiga so'zni qo'shtirnoqsiz yozsak, nima bo'ladi? O'ylab ko'ring-chi, javobini keyingi darsda bilib olasiz.",
        ru: 'А теперь вопрос к тебе: что будет, если написать слово в console.log без кавычек? Подумай, ответ — на следующем уроке.',
        en: 'Now a question for you: what happens if you write a word in console.log without quotes? Think about it, the answer comes next lesson.' } }
    ]
  },
  h2Screen: h2Guess({ trace: false }),
  h2: {
    eyebrow: { uz: "Qo'shtirnoqsiz", ru: 'Без кавычек', en: 'Without quotes' },
    ask: { uz: 'Taxmin qiling: konsolda nima chiqadi?', ru: 'Угадай: что появится в консоли?', en: 'Guess: what will the console show?' },
    say: [
      { k: null, text: {
        uz: "O'tgan darsdagi savol esingizdami? console.log ichiga so'zni qo'shtirnoqsiz yozsak, nima bo'ladi? Taxmin qiling!",
        ru: 'Помнишь вопрос с прошлого урока? Что будет, если написать слово в console.log без кавычек? Угадай!',
        en: 'Remember the question from last lesson? What happens if you write a word in console.log without quotes? Take a guess!' } },
      { k: null, text: {
        uz: "Voy, konsol qizarib ketdi! Xabarni o'qiymiz: Salom is not defined, ya'ni Salom topilmadi degani. Qo'shtirnoqsiz JavaScript Salom so'zini nom deb o'yladi va uni qidirdi. Qizil xabardan qo'rqmang, u yordamchi. Bu darsda console.log buyrug'ini o'zingiz yozasiz va xatolarni o'qishni o'rganasiz.",
        ru: 'Ой, консоль покраснела! Читаем: Salom is not defined — Salom не найден. Без кавычек JavaScript принял Salom за имя и стал его искать. Не бойся красного сообщения, оно помощник. На этом уроке ты сам напишешь console.log и научишься читать ошибки.',
        en: 'Whoa, the console turned red! Let’s read it: Salom is not defined. Without quotes JavaScript took Salom for a name and went looking for it. Don’t fear the red message, it’s a helper. In this lesson you’ll write console.log yourself and learn to read errors.' } }
    ]
  },
  finalKeys: { keys: ['quotes', 'order', 'errors'], colors: { quotes: '#FA4F28', order: '#0FA38E', errors: '#DC2626' } },
  partTexts: [
    // Часть 1: ученик ещё не пишет команд — s1 обещает «увидишь первую команду».
    `C.s1.riddle = L3("Bugun JavaScript bilan tanishasiz: u qayerda yashashini bilib olasiz va birinchi buyrug'ini o'zingiz ishga tushirasiz. Lekin oldin topishmoq. Men console.log degan buyruqni bilaman. Menimcha, uning ichiga Salom deb yozsam, Salom so'zi sahifada katta bo'lib chiqadi. Men haqmanmi? Javobini dars oxirida birga topamiz.",
  'Сегодня ты познакомишься с JavaScript: узнаешь, где он живёт, и сам запустишь его первую команду. Но сначала загадка. Я знаю команду console.log. По-моему, если написать в ней Salom, слово Salom появится на странице крупными буквами. Прав ли я? Ответ найдём вместе в конце урока.',
  'Today you’ll meet JavaScript: you’ll find out where it lives and run its first command yourself. But first, a riddle. I know a command called console.log. I think if I write Salom in it, the word Salom will appear big on the page. Am I right? We’ll find the answer together at the end of the lesson.');`,
    // Часть 2: крючок «угадай»; проверка и итог — по теме части (кавычки, порядок строк, ошибки).
    `Object.assign(C.h2, { code: ['console.log(Salom);'], opts: ['Salom', 'err'], a: 1,
  right: L3('Topdingiz!', 'Угадал!', 'You got it!'), wrong: L3("Buni kutmagandingiz-a?", 'Неожиданно, правда?', 'Didn’t expect that, right?') });
C.s16.rounds[1] = { q: L3("Qizil xabar xato qaysi qatorda ekanini ko'rsatadi.", 'Красное сообщение показывает, в какой строке ошибка.', 'A red message shows which line the mistake is on.'), a: true, why: L3("Ha, qator raqami xabarning o'ng tomonida turadi.", 'Да, номер строки стоит справа от сообщения.', 'Yes, the line number is on the right of the message.') };
C.s16.rounds[2] = { q: L3("Kod pastdan tepaga qarab ishlaydi.", 'Код выполняется снизу вверх.', 'Code runs from bottom to top.'), a: false, why: L3("Yo'q, tepadan pastga, qatorma-qator.", 'Нет, сверху вниз, строка за строкой.', 'No, from top to bottom, line by line.') };
C.s16.hint1 = L3("Shu dars ham, o'tgan dars ham esingizdami?", 'Вспомни и этот урок, и прошлый.', 'Remember this lesson and the last one too.');
C.s16.hint2 = L3("console.log konsolga yozadi, misol hisoblanadi, katta harf muhim, kod tepadan pastga ishlaydi.", 'console.log пишет в консоль, пример считается, большая буква важна, код идёт сверху вниз.', 'console.log writes to the console, sums get worked out, capital letters matter, code runs top to bottom.');
C.s17.say = [
  { k: 'quotes', text: L3("Matnni qo'shtirnoqqa olamiz. Qo'shtirnoqsiz misolni esa JavaScript o'zi hisoblaydi.", 'Текст пишем в кавычках. А пример без кавычек JavaScript считает сам.', 'We put text in quotes. A sum without quotes JavaScript works out by itself.') },
  { k: 'order', text: L3("Kod tepadan pastga, qatorma-qator ishlaydi. Xato chiqsa, JavaScript o'sha joyda to'xtaydi.", 'Код работает сверху вниз, строка за строкой. Встретил ошибку — JavaScript останавливается.', 'Code runs top to bottom, line by line. When it hits a mistake, JavaScript stops.') },
  { k: 'errors', text: C.s17.say.find((x) => x.k === 'errors').text },
  C.s17.say[C.s17.say.length - 1]
];
C.s17.ask = L3("console.log va xatolar", 'console.log и ошибки', 'console.log and errors');
Object.assign(C.s17.roles, { quotes: L3("Matn — qo'shtirnoqda", 'Текст — в кавычках', 'Text goes in quotes'), order: L3('Tepadan pastga', 'Сверху вниз', 'Top to bottom') });`
  ],
  e1Edits: [
    ["store.get('j1Prog') || ['console.log(\"' + pick(C.s15.pre[0])", "[store.get('j1Msg') || S7_CODE] || ['console.log(\"' + pick(C.s15.pre[0])"],
    ["['riddle', 'roles', 'where', 'errors'].map", "['riddle', 'roles', 'where'].map"],
    // Решение 02.12.2026: в части 1 файл JavaScript — kodi.js (s6), консоль подписывает строки kodi.js:N.
    ["useRunAnim(jsRun(prog))", "useRunAnim(jsRun(prog, J1_FILE))"],
    ["cls=\"kz-code-sm j1-js j1-num\" />\n            <JsOut anim={A17} />", "cls=\"kz-code-sm j1-js j1-num j1y-kodi\" />\n            <JsOut anim={A17} />"]
  ],
  textFixes: [
    ["next: L3(\"O'zgaruvchilar\", 'Переменные', 'Variables'),", "next: L3(\"O'zgaruvchilar: let\", 'Переменные: let', 'Variables: let'),"]
  ]
};
