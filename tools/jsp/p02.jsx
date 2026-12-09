// =============================================================================
// ===== ПРАКТИКА 2 · «Konsol nima deyapti?» · к теме 2 «console.log и ошибки в консоли» =====
//
// ЗАМЫСЕЛ (09.12.2026). Игра Коди пишет в консоль, что с ней происходит, но строки пропали или сломались.
// Ученик: текст в кавычках в console.log → строка выше готовой, чтобы порядок совпал → почини две красные ошибки
// (console.lg, текст без кавычек; вторая видна только после первой) → своя визитка в консоли (три строки и расчёт).
// 6 слайдов: крючок · четыре задания · вывод.
// =============================================================================
const META = {
  lessonId: 'javascript-01p2-chto-takoe-js',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "2-amaliyot. Konsol nima deyapti?", ru: 'Практика 2. Что говорит консоль?', en: 'Practice 2. What is the console saying?' }
};

// Слова строк (на языке урока): то, что печатает программа.
const P2 = {
  hello: L3("Salom!", 'Привет!', 'Hello!'),
  hi2: L3("Xush kelibsiz!", 'Добро пожаловать!', 'Welcome!'),
  load: L3("Yuklanmoqda...", 'Загрузка...', 'Loading...'),
  start: L3("O'yin boshlandi!", 'Игра началась!', 'The game has started!'),
  ready: L3("Tayyor", 'Готов', 'Ready'),
  go: L3("Olg'a!", 'Вперёд!', 'Go!'),
  title: L3("Kodi Run", 'Kodi Run', 'Kodi Run'),
  level: L3("Daraja: 1", 'Уровень: 1', 'Level: 1'),
  win: L3("G'alaba!", 'Победа!', 'Victory!'),
  coins: L3("Tangalar: 5", 'Монеты: 5', 'Coins: 5'),
  me: L3("Ismim: Kodi", 'Меня зовут Коди', 'My name is Kodi'),
  age: L3("Yoshim:", 'Мне лет:', 'My age:'),
  like: L3("Sevimli o'yinim: Kodi Run", 'Любимая игра: Kodi Run', 'Favorite game: Kodi Run')
};
const lg = (s) => 'console.log("' + s + '");';

const PR = {
  file: 'script.js',
  next: L3("O'zgaruvchilar: let", 'Переменные: let', 'Variables: let'),
  tabs: [
    { ico: 'doc', c: '#FA4F28', name: L3("Salomlashish", 'Приветствие', 'Greeting') },
    { ico: 'game', c: '#7C5CFA', name: L3("Ishga tushish", 'Запуск', 'Start-up') },
    { ico: 'star', c: '#0FA38E', name: L3("Ta'mirlash", 'Починка', 'Repair') },
    { ico: 'heart', c: '#F59E0B', name: L3("Vizitkam", 'Моя визитка', 'My card') }
  ],
  hook: {
    file: 'script.js',
    code: (pk) => [lg(pk(P2.title)), 'console.log(' + pk(P2.ready).replace(/\s/g, '') + ');', lg(pk(P2.go))]
  },
  ownDefault: (pk) => [lg(pk(P2.me)), 'console.log("' + pk(P2.age) + '", 2026 - 2014);', lg(pk(P2.like))].join('\n'),
  tasks: [
    // З1 · текст в кавычках: пустые скобки console.log, рамка между ними.
    (pk) => jpTask(1, {
      kind: 'slot-text', code0: 'console.log();', answer: 'console.log("' + pk(P2.hello) + '");', ph: L3("matn", 'текст', 'text'),
      want: [pk(P2.hello)],
      goal: (R) => (jpSame(R, [pk(P2.hello)]) ? null : C.t1.no),
      why: (R) => (!R.err && R.out.length && !/["'`]/.test(R.code.replace(/console\.log/, '')) ? C.w.noQuotes : null),
      sample: ['console.log("Kodi Run");'],
      drill: { code0: 'console.log();', answer: 'console.log("' + pk(P2.hi2) + '");', want: [pk(P2.hi2)],
        goal: (R) => (jpSame(R, [pk(P2.hi2)]) ? null : C.t1.drillNo) }
    }),
    // З2 · строка выше готовой: сначала «Загрузка...», потом «Игра началась!».
    (pk) => jpTask(2, {
      kind: 'line-order', code0: '\n' + lg(pk(P2.start)), answer: lg(pk(P2.load)) + '\n' + lg(pk(P2.start)), ph: L3("kod", 'код', 'code'),
      want: [pk(P2.load), pk(P2.start)],
      goal: (R) => (jpSame(R, [pk(P2.load), pk(P2.start)]) ? null : C.t2.no),
      why: (R) => (jpSwapped(R, [pk(P2.load), pk(P2.start)]) ? C.w.order : null),
      sample: [lg(pk(P2.ready)), lg(pk(P2.go))],
      drill: { code0: lg(pk(P2.title)) + '\n', answer: lg(pk(P2.title)) + '\n' + lg(pk(P2.level)), want: [pk(P2.title), pk(P2.level)],
        goal: (R) => (jpSame(R, [pk(P2.title), pk(P2.level)]) ? null : C.t2.drillNo), why: (R) => (jpSwapped(R, [pk(P2.title), pk(P2.level)]) ? C.w.order : null) }
    }),
    // З3 · почини: console.lg на второй строке, а когда её починят — текст без кавычек на третьей.
    (pk) => jpTask(3, {
      kind: 'fix-errors', show0: true,
      code0: [lg(pk(P2.title)), 'console.lg("' + pk(P2.level) + '");', 'console.log(' + pk(P2.ready).replace(/\s/g, '') + ');'].join('\n'),
      answer: [lg(pk(P2.title)), lg(pk(P2.level)), lg(pk(P2.ready))].join('\n'),
      want: [pk(P2.title), pk(P2.level), pk(P2.ready)],
      goal: (R) => (jpSame(R, [pk(P2.title), pk(P2.level), pk(P2.ready)]) ? null : C.t3.no),
      sample: [lg(pk(P2.title)), lg(pk(P2.level)), lg(pk(P2.ready))],
      drill: { show0: true, code0: [lg(pk(P2.win)), 'Console.log("' + pk(P2.coins) + '");'].join('\n'), answer: [lg(pk(P2.win)), lg(pk(P2.coins))].join('\n'),
        want: [pk(P2.win), pk(P2.coins)], goal: (R) => (jpSame(R, [pk(P2.win), pk(P2.coins)]) ? null : C.t3.drillNo) }
    }),
    // З4 · своя визитка: три строки в консоли, текст в кавычках, один расчёт, без красного.
    (pk, store) => jpTask(4, {
      kind: 'own-card', big: true, code0: '',
      answer: [lg(pk(P2.me)), 'console.log("' + pk(P2.age) + '", 2026 - 2014);', lg(pk(P2.like))].join('\n'),
      list: [
        { t: L3("kamida 3 ta qator", 'не меньше 3 строк', 'at least 3 lines'), ok: (R) => R.out.length >= 3 },
        { t: L3("matn qo'shtirnoqda", 'текст в кавычках', 'text in quotes'), ok: (R) => /console\.log\(\s*["'`]/.test(jpQuotes(R.code)) },
        { t: L3("bitta hisob: 2026 - 2014", 'один расчёт: 2026 - 2014', 'one sum: 2026 - 2014'), ok: (R) => /\d\s*[-+*/]\s*\d/.test(R.src) && !R.err },
        { t: L3("qizil xato yo'q", 'нет красных ошибок', 'no red errors'), ok: (R) => !!R.out.length && !R.err }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (R.out.length < 3) return C.t4.few;
        if (!/console\.log\(\s*["'`]/.test(jpQuotes(R.code))) return C.t4.noText;
        if (!/\d\s*[-+*/]\s*\d/.test(R.src)) return C.t4.noCalc;
        return null;
      },
      sample: [lg('Ismim: Kodi'), 'console.log("Yoshim:", 2026 - 2014);', lg('Sevimli rangim: yashil')],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Kodining konsoli", 'Консоль Коди', 'Kodi’s console'),
    say: L3("Salom! O'yinim ishga tushganda konsolga uchta qator yozadi: o'yin nomi, «Tayyor» va «Olg'a!». Hozir tekshirib ko'ramiz: kodni ishga tushiring-chi!",
      'Привет! Моя игра при запуске пишет в консоль три строки: название, «Готов» и «Вперёд!». Проверим: запусти код!',
      'Hi! When my game starts, it writes three lines to the console: the name, “Ready” and “Go!”. Let’s check: run the code!'),
    broke: L3("Voy, qizil yozuv! Konsol nimadandir norozi.", 'Ой, красная строка! Консоль чем-то недовольна.', 'Oops, a red line! The console isn’t happy about something.'),
    done: L3("Birinchi qator chiqdi, ikkinchisida esa kod to'xtadi. Qizil yozuv qaysi qatorda nima yoqmaganini aytadi: Tayyor so'zi qo'shtirnoqsiz yozilgan, JavaScript uni matn emas, noma'lum nom deb o'yladi. Xatodan keyingi qatorlar umuman ishlamadi. Endi to'rtta topshiriqda konsol bilan do'stlashamiz.",
      'Первая строка вышла, а на второй код остановился. Красная строка говорит, что и где не так: «Готов» написано без кавычек, и JavaScript принял его не за текст, а за незнакомое имя. Строки после ошибки не выполнились. Подружимся с консолью в четырёх заданиях.',
      'The first line came out, but the code stopped on the second. The red line says what’s wrong and where: “Ready” has no quotes, so JavaScript took it for an unknown name, not text. The lines after the error didn’t run. Let’s make friends with the console in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Konsol bilan to'rtta topshiriq", 'Четыре задания с консолью', 'Four tasks with the console')
  },
  t1: {
    eyebrow: L3("Salomlashish", 'Приветствие', 'Greeting'),
    say: L3("Boshlaymiz! Bu qatorda console.log bor, lekin qavslar ichi bo'sh, shuning uchun konsol hech narsa yozmaydi. Konsolda «Salom!» chiqsin: matnni qavslar ichiga yozing. Matn qanday yozilishi esingizdami?",
      'Начнём! Здесь есть console.log, но в скобках пусто, и консоль ничего не пишет. Пусть в консоли появится «Привет!»: впиши текст в скобки. Помнишь, как пишут текст?',
      'Let’s start! There’s a console.log here, but the brackets are empty, so the console writes nothing. Let’s make it say “Hello!”: type the text into the brackets. Remember how text is written?'),
    ask: L3("Konsolga «Salom!» deb yozdiring", 'Пусть консоль напишет «Привет!»', 'Make the console say “Hello!”'),
    ok: L3("Zo'r! Konsol salom berdi, chunki matn qo'shtirnoq ichida!", 'Отлично! Консоль поздоровалась: текст в кавычках!', 'Great! The console said hello: the text is in quotes!'),
    hints: [
      L3("Matn JavaScript'da qanday belgilar orasida turadi? Darsdagi console.log qatorlarini eslang.", 'Между какими знаками стоит текст в JavaScript? Вспомни строки console.log из урока.', 'What signs go around text in JavaScript? Remember the console.log lines from the lesson.'),
      L3("Matn qo'shtirnoqlar ichida turadi: boshida bitta, oxirida bitta. Qavslar ichiga qo'shtirnoq, Salom! va yana qo'shtirnoq yozing.", 'Текст стоит в кавычках: одна в начале, одна в конце. Впиши в скобки кавычку, Привет! и ещё кавычку.', 'Text goes in quotes: one at the start and one at the end. Type a quote, Hello! and another quote into the brackets.'),
      L3("Namunaga qarang: u boshqa matnni yozyapti. Xuddi shunday yozing, faqat qo'shtirnoq ichida Salom! tursin.", 'Посмотри на образец: он пишет другой текст. Сделай так же, только в кавычках — Привет!', 'Look at the example: it writes different text. Do the same, only with Hello! in the quotes.')
    ],
    no: L3("Konsolda hali Salom! chiqmadi. Qavslar ichida aynan shu matn qo'shtirnoqlar orasida turishi kerak.", 'В консоли пока нет «Привет!». В скобках должен быть именно этот текст, в кавычках.', 'The console doesn’t say Hello! yet. Exactly that text must be in the brackets, in quotes.'),
    drill: L3("endi konsolga «Xush kelibsiz!» deb yozdiring", 'теперь пусть консоль напишет «Добро пожаловать!»', 'now make the console say “Welcome!”'),
    drillNo: L3("Konsolda hali Xush kelibsiz! chiqmadi. Matnni qo'shtirnoqlar ichiga yozing.", 'Пока нет «Добро пожаловать!». Напиши текст в кавычках.', 'The console doesn’t say Welcome! yet. Write the text in quotes.')
  },
  t2: {
    eyebrow: L3("Ishga tushish", 'Запуск', 'Start-up'),
    say: L3("Salomlashish tayyor! Endi o'yinning ishga tushishi. Konsolda avval «Yuklanmoqda...», keyin «O'yin boshlandi!» chiqishi kerak. Ikkinchi qator bor, birinchisi esa yo'q. Uni bo'sh qatorga o'zingiz yozing. Esingizdami, JavaScript qatorlarni yuqoridan pastga bajaradi.",
      'Приветствие готово! Теперь запуск игры. В консоли сначала должно быть «Загрузка...», потом «Игра началась!». Вторая строка есть, первой нет. Напиши её сам в пустую строку. Помнишь, JavaScript выполняет строки сверху вниз.',
      'The greeting is done! Now the game start-up. The console should show “Loading...” first, then “The game has started!”. The second line is there, the first is missing. Write it yourself on the empty line. Remember, JavaScript runs lines from top to bottom.'),
    ask: L3("Bo'sh qatorga console.log yozing", 'Напиши console.log в пустую строку', 'Write a console.log on the empty line'),
    ok: L3("Ajoyib! Qatorlar to'g'ri tartibda: avval yuklanish, keyin o'yin!", 'Класс! Строки по порядку: сначала загрузка, потом игра!', 'Awesome! The lines are in order: loading first, then the game!'),
    hints: [
      L3("Pastdagi tayyor qatorga qarang: u qanday yozilgan? Sizga xuddi shunday qator kerak, faqat matni boshqa.", 'Посмотри на готовую строку ниже: как она написана? Нужна такая же, только с другим текстом.', 'Look at the ready line below: how is it written? You need the same kind of line, only with different text.'),
      L3("console, nuqta, log, qavs ochiladi, qo'shtirnoqda Yuklanmoqda..., qavs yopiladi va nuqtali vergul.", 'console, точка, log, скобка, в кавычках «Загрузка...», скобка закрывается и точка с запятой.', 'console, dot, log, open bracket, “Loading...” in quotes, close bracket and a semicolon.'),
      L3("Namunada ikkita qator ketma-ket turibdi. Siz ham bo'sh qatorga shunday yozing, faqat matni Yuklanmoqda... bo'lsin.", 'В образце две строки подряд. Напиши в пустую строку так же, только с текстом «Загрузка...».', 'The example has two lines in a row. Write the same on the empty line, only with “Loading...”.')
    ],
    no: L3("Konsolda hali kerakli ikki qator chiqmadi. «Kerak» degan joyga qarang: qaysi matn yetishmayapti?", 'В консоли пока не те две строки. Посмотри на «Нужно»: какого текста не хватает?', 'The console doesn’t show the two lines yet. Look at “Expected”: which text is missing?'),
    drill: L3("endi o'yin nomidan keyin «Daraja: 1» chiqsin", 'теперь после названия пусть выйдет «Уровень: 1»', 'now let “Level: 1” come after the name'),
    drillNo: L3("Konsolda hali Daraja: 1 chiqmadi. Uni bo'sh qatorga, console.log bilan yozing.", 'Пока нет «Уровень: 1». Напиши его в пустую строку через console.log.', 'There’s no “Level: 1” yet. Write it on the empty line with console.log.')
  },
  t3: {
    eyebrow: L3("Ta'mirlash", 'Починка', 'Repair'),
    say: L3("Ikkita sahifa tayyor! Bu kodni esa men shoshib yozgandim, konsolda qizil yozuv turibdi. Qizil yozuvni o'qing: u qaysi qatorda nima yoqmaganini aytadi. Tuzating-da, yana ishga tushiring. Ehtiyot bo'ling: xato bitta emas bo'lishi mumkin.",
      'Две страницы готовы! А этот код я писал в спешке, в консоли красная строка. Прочитай её: она говорит, что и на какой строке не так. Почини и запусти снова. Осторожно: ошибка может быть не одна.',
      'Two pages done! I wrote this code in a hurry, and there’s a red line in the console. Read it: it says what’s wrong and on which line. Fix it and run again. Careful: there may be more than one error.'),
    ask: L3("Qizil xatolarni tuzating", 'Почини красные ошибки', 'Fix the red errors'),
    ok: L3("Mana bu ish! Ikkala xato ham topildi, konsol uchala qatorni yozdi!", 'Вот это да! Обе ошибки найдены, консоль написала все три строки!', 'That’s it! Both errors are found, and the console wrote all three lines!'),
    hints: [
      L3("Qizil yozuv oxiridagi raqamga qarang: bu qator raqami. Shu qatorni boshqalari bilan solishtiring.", 'Посмотри на номер в конце красной строки: это номер строки кода. Сравни её с остальными.', 'Look at the number at the end of the red line: it’s the code line number. Compare that line with the others.'),
      L3("Ikkinchi qatorda log o'rniga lg yozilgan. Uni tuzatsangiz, uchinchi qatorda yangi xato chiqadi: Tayyor so'zi qo'shtirnoqsiz.", 'На второй строке вместо log написано lg. Когда починишь, на третьей строке будет новая ошибка: «Готов» без кавычек.', 'The second line says lg instead of log. When you fix it, the third line gives a new error: “Ready” has no quotes.'),
      L3("Namunada uchala qator to'g'ri yozilgan. Kodingizni u bilan qatorma-qator solishtiring.", 'В образце все три строки верные. Сравни свой код с ним строка за строкой.', 'In the example, all three lines are correct. Compare your code with it line by line.')
    ],
    no: L3("Qizil yozuv yo'qoldi, lekin konsolda hali kerakli uch qator chiqmadi. «Kerak» degan joy bilan solishtiring.", 'Красной строки нет, но в консоли пока не те три строки. Сравни с «Нужно».', 'The red line is gone, but the console doesn’t show the three lines yet. Compare with “Expected”.'),
    drill: L3("bu kodda ham bitta xato bor, tuzating", 'и в этом коде одна ошибка, почини', 'this code has one error too, fix it'),
    drillNo: L3("Konsol hali ikkala qatorni yozmadi. Qizil yozuvdagi nomga qarang: katta harf bilan boshlanibdi.", 'Консоль пока не написала обе строки. Посмотри на имя в красной строке: оно с большой буквы.', 'The console hasn’t written both lines yet. Look at the name in the red line: it starts with a capital letter.')
  },
  t4: {
    eyebrow: L3("Vizitkam", 'Моя визитка', 'My card'),
    say: L3("Uchta topshiriq bajarildi! Endi o'zingiz haqingizda konsol vizitkasi. Kamida uchta qator yozing: ismingiz, yoshingiz va sevimli narsangiz. Yoshni qo'lda yozmang, JavaScript hisoblasin: joriy yildan tug'ilgan yilingizni ayiring. Nimasi tayyor bo'lganini oyna ostidagi ro'yxat ko'rsatadi.",
      'Три задания позади! Теперь твоя визитка в консоли. Напиши не меньше трёх строк: имя, возраст и что ты любишь. Возраст не пиши руками, пусть JavaScript посчитает: из этого года вычти год рождения. Что готово, видно под окном.',
      'Three tasks done! Now your own card in the console. Write at least three lines: your name, your age and something you love. Don’t type the age, let JavaScript work it out: this year minus your birth year. The list under the window shows what’s done.'),
    ask: L3("Konsolda o'z vizitkangizni yozing", 'Напиши свою визитку в консоли', 'Write your own card in the console'),
    ok: L3("Ura! Konsol sizni tanishtirdi, yoshingizni esa o'zi hisobladi!", 'Ура! Консоль представила тебя, а возраст посчитала сама!', 'Hooray! The console introduced you and worked out your age by itself!'),
    hints: [
      L3("Har bir qator alohida console.log bo'ladi. Avval ismingizdan boshlang.", 'Каждая строка — отдельный console.log. Начни с имени.', 'Each line is a separate console.log. Start with your name.'),
      L3("Hisob uchun qavs ichiga matn, vergul va son amalini yozing: qo'shtirnoqda Yoshim, keyin vergul va 2026 ayirish tug'ilgan yil.", 'Для расчёта в скобках: текст в кавычках, запятая и действие с числами: «Мне лет», запятая и 2026 минус год рождения.', 'For the sum, write in the brackets: text in quotes, a comma and a number action: “My age”, a comma and 2026 minus your birth year.'),
      L3("Namunada uchta qator bor, o'rtadagisi yoshni hisoblaydi. Shunday yozing, faqat o'zingiz haqingizda.", 'В образце три строки, средняя считает возраст. Напиши так же, только о себе.', 'The example has three lines, the middle one works out the age. Write the same, only about yourself.')
    ],
    few: L3("Konsolda hali uch qatordan kam. Yana console.log qatorlarini qo'shing.", 'В консоли пока меньше трёх строк. Добавь ещё console.log.', 'There are fewer than three lines in the console. Add more console.log lines.'),
    noText: L3("Vizitkada matn bo'lishi kerak: kamida bitta qatorda qo'shtirnoq ichida so'zlar yozing.", 'В визитке нужен текст: хотя бы в одной строке напиши слова в кавычках.', 'The card needs text: write words in quotes on at least one line.'),
    noCalc: L3("Yosh hali hisoblanmadi: qatorlardan birida JavaScript sonlar bilan amal bajarsin, masalan, 2026 ayirish tug'ilgan yil.", 'Возраст пока не считается: пусть в одной строке JavaScript посчитает, например 2026 минус год рождения.', 'The age isn’t calculated yet: let JavaScript do a number action on one line, like 2026 minus your birth year.'),
    no: L3("Vizitka hali tayyor emas: ro'yxatdagi bandlarga qarang.", 'Визитка пока не готова: посмотри на пункты под окном.', 'The card isn’t ready yet: check the list under the window.')
  },
  w: {
    noQuotes: L3("Konsol nimadir yozdi, lekin matn qo'shtirnoq ichida emas. Matnni qo'shtirnoqlar orasiga oling.", 'Консоль что-то написала, но текст не в кавычках. Возьми текст в кавычки.', 'The console wrote something, but the text isn’t in quotes. Put the text in quotes.'),
    order: L3("Qatorlar teskari chiqdi. JavaScript yuqoridan pastga yuradi: birinchi chiqishi kerak bo'lgan qator tepada turadi.", 'Строки вышли наоборот. JavaScript идёт сверху вниз: то, что должно выйти первым, стоит выше.', 'The lines came out backwards. JavaScript goes from top to bottom: what should come out first goes higher.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Konsol endi sizning do'stingiz: u nima desangiz yozadi, nima yoqmasa aytadi!", 'Консоль теперь твой друг: пишет, что скажешь, и говорит, что не так!', 'The console is your friend now: it writes what you say and tells you what’s wrong!') },
      { k: 'a', text: L3("console.log qavs ichidagini konsolga yozadi, matn esa qo'shtirnoqda turadi.", 'console.log пишет в консоль то, что в скобках, а текст стоит в кавычках.', 'console.log writes what’s in the brackets to the console, and text goes in quotes.') },
      { k: 'b', text: L3("Qatorlar yuqoridan pastga bajariladi: tartibni siz belgilaysiz.", 'Строки выполняются сверху вниз: порядок задаёшь ты.', 'Lines run from top to bottom: you set the order.') },
      { k: 'c', text: L3("Qizil yozuv qator raqamini va sababini aytadi, xatodan keyingi qatorlar esa ishlamaydi.", 'Красная строка называет номер строки и причину, а строки после ошибки не выполняются.', 'A red line gives the line number and the reason, and lines after the error don’t run.') },
      { k: null, text: L3("Keyingi darsda JavaScript narsalarni eslab qolishni o'rganadi: o'zgaruvchilar bilan tanishamiz. Ko'rishguncha!", 'На следующем уроке JavaScript научится запоминать: познакомимся с переменными. До встречи!', 'Next lesson JavaScript learns to remember things: we’ll meet variables. See you!') }
    ],
    roles: {
      a: L3("console.log va qo'shtirnoq", 'console.log и кавычки', 'console.log and quotes'),
      b: L3("tepadan pastga", 'сверху вниз', 'top to bottom'),
      c: L3("qizil xato: qator va sabab", 'красная ошибка: строка и причина', 'red error: line and reason')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
