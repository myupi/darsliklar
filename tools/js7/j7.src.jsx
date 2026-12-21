// =============================================================================
// КУРС «JAVASCRIPT» · Урок 13 — «Функции: создание и вызов» (урок 7 плана, одна тема; 04.12.2026).
// На библиотеке экранов tools/jsscreens и общем движке tools/jsengine (функции: создание, вызов, переход в блок и
// возврат, коробка «ƒ» в «Памяти», метки у заголовка). Экраны урока — свои Comp в j7.data.jsx (в библиотеке нет кадра
// вызова, «сколько раз вызвана», сборки функции и своей функции с двумя полями).
// Сборка: node tools/js7/build.mjs → lessons/javascript/07-funkcii-1.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 13 · «Функции: создание и вызов» · модуль js-m1 =====
// ЗАМЫСЕЛ (решение методиста и редактора узбекского: docs/resheniya-js/urok-13/01 → 02 → 03). Kodi Run: после
// каждого уровня — праздник и приз; три копии строк → функция bonus. Загадка (S1): «функция вверху — её сообщения
// выйдут первыми»; разгадка — S5 R1 и итог: блок выполняется там, где функцию вызвали.
// Дуга (10): три копии → показ: создать и вызвать → вызови сам → показ: переход в блок и возврат → что выведет →
// собери функцию → заголовок для сундука → почини → своя функция → итог.
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you». Термины: funksiya (понятие), function so'zi (слово в коде),
// yaratish, chaqirish, blok, sarlavha, nuqtali vergul; регистр — словами («katta B harfi»).
// =============================================================================
const META = {
  lessonId: 'js-07-funkcii-1',
  module: 'js-m1',
  lessonTitle: {
    uz: '13-dars. Funksiyalar: yaratish va chaqirish',
    ru: 'Урок 13. Функции: создание и вызов',
    en: 'Lesson 13. Functions: creating and calling'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });
const fillL = (node, vars) => {
  const out = {};
  LANGS.forEach((l) => {
    let s = node[l] !== undefined ? node[l] : node.ru;
    Object.keys(vars || {}).forEach((k) => {
      const v = vars[k];
      s = s.split('{' + k + '}').join(v && typeof v === 'object' ? (v[l] !== undefined ? v[l] : v.ru) : v);
    });
    out[l] = s;
  });
  return out;
};

// Подписи интерфейса, которые читают экраны библиотеки и движок (оставить все ключи; next — название следующего урока).

const UI = {
  check: L3('Tekshirish', 'Проверить', 'Check'),
  run: L3('Ishga tushirish', 'Запустить', 'Run'),
  runN: L3('Ishga tushirish', 'Запуск', 'Run'),
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  yes: L3("To'g'ri", 'Верно', 'True'),
  no: L3("Noto'g'ri", 'Неверно', 'False'),
  err: L3('Xato', 'Ошибка', 'Error'),
  mem: L3('Xotira', 'Память', 'Memory'),
  memEmpty: L3("Hozircha quti yo'q", 'Пока нет ни одной коробки', 'No boxes yet'),
  conEmpty: L3("Konsol hozircha bo'sh", 'Консоль пока пуста', 'The console is empty for now'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3('Funksiya parametrlari', 'Параметры функции', 'Function parameters'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  twinNext: L3("Endi shunga o'xshash savol.", 'Теперь похожий вопрос.', 'Now a similar one.'),
  unchecked: L3("so'ralmadi", 'не проверялось', 'not checked'),
  truthy: L3('true kabi', 'как true', 'counts as true'),
  falsy: L3('false kabi', 'как false', 'counts as false'),
  player: L3("{n}-o'yinchi", 'Игрок {n}', 'Player {n}'),
  colWho: L3("O'yinchi", 'Игрок', 'Player'),
  colVals: L3('Qiymatlar', 'Значения', 'Values'),
  colLeft: L3('Chap tomon', 'Левая сторона', 'Left side'),
  colRight: L3("O'ng tomon", 'Правая сторона', 'Right side'),
  colRes: L3('Natija', 'Итог', 'Result'),
  colOut: L3('Konsol', 'Консоль', 'Console'),
  passed: L3('Kirdi', 'Прошёл', 'In'),
  stayed: L3('Kirmadi', 'Не прошёл', 'Out'),
  // Порядковые («uchinchi» / «третьего» / "three") и числа — для текстов с {n} у карточек и своего задания.
  ord: [L3('birinchi', 'первого', 'one'), L3('ikkinchi', 'второго', 'two'), L3('uchinchi', 'третьего', 'three'), L3("to'rtinchi", 'четвёртого', 'four')],
  cnt: [L3('bir', 'одного', 'one'), L3('ikki', 'двоих', 'two'), L3('uch', 'троих', 'three')],
  // Урок 13 (plan13/02, раздел 3 «UI и OUT»): метки у заголовка функции; короткая метка — правка E (03), если длинная не помещается.
  notCalled: L3('chaqirilmadi', 'не вызывалась', 'not called'),
  calledN: L3('{n} marta chaqirildi', 'вызовов: {n}', 'calls: {n}'),
  fnType: L3('function', 'function', 'function'),
  jumpIn: L3('blokka', 'в блок', 'into block'),
  backTo: L3('qaytdi', 'возврат', 'back'),
  calledShort: L3('{n} marta', '{n}', '{n}')
};

// Тексты в консоли (plan13/02, «UI и OUT»; правка F — образец S6 «Parvoz!»): ключи для logL и для ожидаемого вывода.
const OUT = {
  lvl1: L3('1-daraja', 'Уровень 1', 'Level 1'),
  lvl2: L3('2-daraja', 'Уровень 2', 'Level 2'),
  lvl3: L3('3-daraja', 'Уровень 3', 'Level 3'),
  done: L3('Daraja tugadi!', 'Уровень пройден!', 'Level complete!'),
  p10: L3('+10 tanga', '+10 монет', '+10 coins'),
  p20: L3('+20 tanga', '+20 монет', '+20 coins'),
  p30: L3('+30 tanga', '+30 монет', '+30 coins'),
  hop: L3('Hop!', 'Хоп!', 'Hop!'),
  hello: L3('Salom!', 'Привет!', 'Hello!'),
  started: L3("O'yin boshlandi", 'Игра началась', 'The game has started'),
  gift: L3("Sovg'a!", 'Подарок!', 'A gift!'),
  start: L3('Start', 'Старт', 'Start'),
  finish: L3('Finish', 'Финиш', 'Finish'),
  hit: L3('Zarba!', 'Удар!', 'Hit!'),
  boss: L3('Boss javob berdi', 'Босс ответил', 'The boss hit back'),
  win: L3("G'alaba!", 'Победа!', 'Victory!'),
  final: L3('Final', 'Финал', 'Final'),
  redErr: L3('Qizil xato', 'Красная ошибка', 'A red error'),
  room1: L3('1-xona', 'Комната 1', 'Room 1'),
  room2: L3('2-xona', 'Комната 2', 'Room 2'),
  chest: L3('Sandiq ochildi!', 'Сундук открыт!', 'Chest opened!'),
  p50: L3('+50 tanga', '+50 монет', '+50 coins'),
  fly: L3('Parvoz!', 'Полёт!', 'Flying!'),
  ev1a: L3('Sandiq topildi!', 'Сундук найден!', 'Chest found!'),
  ev1b: L3('Ichida kalit', 'Внутри ключ', 'A key inside'),
  ev2a: L3('Boss yengildi!', 'Босс побеждён!', 'Boss defeated!'),
  ev2b: L3('+100 tanga', '+100 монет', '+100 coins'),
  ev3a: L3('Yangi rekord!', 'Новый рекорд!', 'New record!'),
  ev3b: L3('Siz birinchisiz', 'Ты на первом месте', 'You\'re number one')
};

// Тексты экранов — дословно plan13/02 (раздел 3) с правками 03; C[id экрана].
const C = {
  s1: {
    eyebrow: L3('Uchta nusxa', 'Три копии', 'Three copies'),
    ask: L3('Kodni ishga tushiring', 'Запусти код', 'Run the code'),
    askDone: L3("Topishmoq: funksiya tepada tursa, uning xabarlari birinchi chiqadimi?", 'Загадка: функция вверху — её сообщения выйдут первыми?', 'Riddle: if the function is at the top, will its messages come out first?'),
    say: L3("Salom! O'tgan dars oxirida so'ragandim-ku: bir xil kodni bir marta yozib, keyin xohlagancha chaqirsa bo'lmaydimi? Mana, o'yinimda aynan shunday kod bor. Har bir daraja oxirida kichik bayram bo'ladi: «Daraja tugadi!» xabari va sovrin tangalar. Ishga tushiring-chi, hammasi joyidami?",
 'Привет! В конце прошлого урока я спрашивал: а можно написать код один раз и потом вызывать сколько хочешь? Вот в моей игре как раз такой код. В конце каждого уровня маленький праздник: «Уровень пройден!» и приз в монетах. Запусти: всё ли в порядке?',
 'Hi! At the end of last lesson I asked: could we write code once and then call it as often as we like? Well, my game has just that kind of code. At the end of every level there\'s a little celebration: Level complete! and a coin prize. Run it: is everything okay?'),
    two: L3("Voy! Uchinchi daraja uchun bor-yo'g'i o'n tanga chiqdi. Sovrinni yigirma tangaga o'zgartirgandim, uchinchi nusxada esa unutib qo'yibman. Bir xil qatorlar uch marta yozilgan, demak tuzatish ham uch joyda kerak.",
 'Ой! За третий уровень всего десять монет. Я поменял приз на двадцать, а в третьей копии забыл. Одни и те же строки написаны три раза, значит, и чинить их нужно в трёх местах.',
 'Oops! Level three only gave ten coins. I changed the prize to twenty, but forgot the third copy. The same lines are written three times, so fixing them takes three places too.'),
    riddle: L3("Eshitdim, buning uchun function bor ekan, ya'ni funksiya degani: takrorlanadigan qatorlar bir marta, tepada yoziladi va ularga nom beriladi. Lekin menimcha, bu o'yinni buzadi. JavaScript kodni tepadan pastga o'qiydi-ku, buni birinchi darsdan bilamiz. Demak, funksiya tepada tursa, uning xabarlari birinchi chiqadi: «Daraja tugadi!» birinchi daraja boshlanmasdan oldin chiqib qoladi. Kulgili-ku! Nima deysiz, to'g'ri aytyapmanmi? Dars davomida bilib olamiz.",
 'Говорят, для этого есть function, то есть функция: повторяющиеся строки пишут один раз, вверху, и дают им имя. Но, по-моему, это сломает игру. JavaScript ведь читает код сверху вниз, это мы знаем с первого урока. Значит, если функция вверху, её сообщения выйдут первыми: «Уровень пройден!» появится ещё до начала первого уровня. Смешно же! Как думаешь, я прав? Узнаем по ходу урока.',
 'I\'ve heard there\'s something called function for this: you write the repeated lines once, at the top, and give them a name. But I think it\'ll break the game. JavaScript reads code top to bottom, we know that from lesson one. So if the function sits at the top, its messages will come out first: Level complete! will show up before level one even starts. Silly, right? What do you think, am I right? We\'ll find out during the lesson.')
  },
  // Общая причина S3 (оба раунда) и S9: лишнее имя без скобок.
  cm: {
    halfParens: L3("Bitta nom qavssiz turibdi: u funksiyani chaqirmaydi. Har bir chaqirishda qavslar bo'lishi kerak.", 'Одно имя стоит без скобок — оно функцию не вызывает. У каждого вызова должны быть скобки.', 'One name has no brackets, so it doesn\'t call the function. Every call needs brackets.')
  },
  s2: {
    eyebrow: L3('Yaratish va chaqirish', 'Создаём и вызываем', 'Create and call'),
    ask: L3('Kuzatib turing: konsolda nima chiqarkin?', 'Следи: что появится в консоли?', 'Keep watching: what will the console show?'),
    askDone: L3("Funksiya faqat chaqirilganda ishlaydi", 'Функция работает только при вызове', 'A function runs only when it\'s called'),
    say: L3("Keling, funksiyani yaqindan ko'ramiz. Bayram qatorlarini bitta funksiyaga yig'dim va unga bonus deb nom berdim. Qani, JavaScript u bilan nima qilarkin? Kuzatib turing.",
 'Давай рассмотрим функцию поближе. Я собрал строки праздника в одну функцию и назвал её bonus. Посмотрим, что JavaScript с ней сделает? Следи.',
 'Let\'s take a closer look at a function. I gathered the celebration lines into one function and named it bonus. So what will JavaScript do with it? Keep watching.'),
    steps: [
      L3("Mana, funksiya shunday yoziladi. Birinchi qator uning sarlavhasi bo'ladi: oldin function so'zi, keyin nomi bonus, keyin qavslar. Jingalak qavslar ichida esa blok turibdi: funksiya bajaradigan qatorlar shu yerda. Endi konsolga qarang: bo'm-bo'sh! JavaScript hech narsa chiqarmadi. U funksiyani Xotirada saqlab qo'ydi, daftarga yozib qo'yilgan retseptdek. Buni funksiyani yaratish deyishadi.",
 'Вот так пишут функцию. Первая строка — её заголовок: сначала слово function, потом имя bonus, потом скобки. А в фигурных скобках стоит блок: здесь строки, которые функция будет выполнять. Теперь посмотри на консоль: пусто! JavaScript ничего не вывел. Он сохранил функцию в «Памяти», как рецепт, записанный в тетрадь. Это называется «создать функцию».',
 'This is how you write a function. The first line is its header: first the word function, then the name bonus, then the brackets. Inside the curly braces is the block: the lines the function will run. Now look at the console: empty! JavaScript printed nothing. It saved the function in Memory, like a recipe written down in a notebook. This is called creating a function.'),
      L3("Endi beshinchi qatorni qo'shdim: nom va qavslar. Bu funksiyani chaqirish bo'ladi, xuddi do'stingizni ismini aytib chaqirgandek. Qavslar «hozir bajar» degani. Qarang: JavaScript shu qatorga yetdi-yu, tepaga, funksiya blokiga o'tdi.",
 'Теперь я дописал пятую строку: имя и скобки. Это вызов функции, как будто зовёшь друга по имени. Скобки значат «выполни сейчас». Смотри: JavaScript дошёл до этой строки и перешёл наверх, в блок функции.',
 'Now I\'ve added line five: the name and the brackets. This is calling the function, like calling a friend by name. The brackets mean do it now. Look: JavaScript reached this line and jumped up into the function\'s block.'),
      L3("Blokdagi ikkala qator tepadan pastga bajarildi, keyin JavaScript yana beshinchi qatorga qaytdi. Xabarlar faqat hozir chiqdi: funksiya chaqirilganda.",
 'Обе строки блока выполнились сверху вниз, и JavaScript вернулся к пятой строке. Сообщения вышли только сейчас, когда функцию вызвали.',
 'Both lines of the block ran top to bottom, and JavaScript went back to line five. The messages came out only now, when the function was called.'),
      L3("Qavslarni unutsak-chi? JavaScript nomni ko'rdi, lekin blokni bajarmadi: konsol bo'sh. Qavssiz funksiya chaqirilmaydi.",
 'А если забыть скобки? JavaScript видит имя, но блок не выполняет: консоль пустая. Без скобок вызова нет.',
 'What if we forget the brackets? JavaScript sees the name but doesn\'t run the block: the console is empty. No brackets, no call.'),
      L3("Demak, ikki qadam bor. Yaratish retseptni daftarga yozib qo'yishga o'xshaydi. Chaqirish esa shu retsept bo'yicha ovqat pishirishga o'xshaydi.",
 'Итак, два шага. Создать функцию — как записать рецепт в тетрадь. Вызвать — как приготовить по этому рецепту.',
 'So there are two steps. Creating a function is like writing a recipe in a notebook. Calling it is like cooking from that recipe.')
    ],
    help: [
      L3("Xotiraga qarang: u yerda bonus qutisi paydo bo'ldi. Birinchi qator yonidagi yozuvga ham qarang: funksiya chaqirildimi yoki yo'qmi?",
 'Смотри на «Память»: там появилась коробка bonus. И на метку у первой строки: вызвали функцию или нет?',
 'Look at Memory: a bonus box has appeared there. And at the label on line one: was the function called or not?'),
      L3("Funksiya aslida nom berilgan blok bo'ladi. Yaratilganda blok faqat saqlanadi. Nom va qavslar uni chaqiradi: shunda blok bajariladi.",
 'Функция — это блок строк с именем. Когда её создают, блок только сохраняется. Имя со скобками её вызывает: тогда блок выполняется.',
 'A function is a block of lines with a name. When you create it, the block is only saved. The name with brackets calls it: that\'s when the block runs.'),
      L3("Hayotda ham shunday: palov retsepti daftarga yozildi, lekin hali palov yo'q-ku. Palov kimdir shu retsept bo'yicha pishirganda paydo bo'ladi.",
 'В жизни так же: рецепт плова записан в тетрадь, но плова ещё нет. Плов появится, когда кто-то приготовит его по рецепту.',
 'Same in life: a pilaf recipe is written in a notebook, but there\'s no pilaf yet. The pilaf appears when someone cooks it from the recipe.')
    ]
  },
  s3: {
    eyebrow: L3('Funksiya ishlasin', 'Пусть функция сработает', 'Make it work'),
    ask: L3("Funksiya ishlasin: bo'sh joyni to'ldiring va ishga tushiring", 'Пусть функция сработает: заполни пропуск и запусти', 'Make the function work: fill the gap and run'),
    ph: L3('kod', 'код', 'code'),
    say: L3("Endi navbat sizga! bonus funksiyasi Xotirada turibdi, lekin konsol hali bo'sh. Pastdagi bo'sh joyga nima yozsangiz, u ishlaydi? Yozing-da, ishga tushiring.",
 'Теперь твоя очередь! Функция bonus лежит в «Памяти», но консоль пока пустая. Что написать в пропуск внизу, чтобы она сработала? Напиши и запусти.',
 'Your turn! The bonus function is in Memory, but the console is still empty. What do you write in the gap below to make it work? Write it and run.'),
    rounds: [
      {
        goal: L3("Kerak: konsolda «Daraja tugadi!» va «+20 tanga»", 'Нужно: в консоли «Уровень пройден!» и «+20 монет»', 'Goal: “Level complete!” and “+20 coins” in the console'),
        right: L3("Topdingiz! Nom va qavslar yozildi, blok darrov bajarildi.", 'Верно! Имя и скобки — и блок сразу выполнился.', 'You got it! The name and brackets, and the block ran right away.'),
        hints: [
          L3("Funksiya Xotirada saqlangan. U ishlashi uchun nima yozish kerak?", 'Функция уже сохранена в «Памяти». Что написать, чтобы она выполнилась?', 'The function is already saved in Memory. What do you write to make it run?'),
          L3("Chaqirish shunday yoziladi: funksiya nomi va qavslar, oxirida nuqtali vergul.", 'Вызов — это имя функции и скобки, в конце точка с запятой.', 'A call is the function\'s name and brackets, with a semicolon at the end.'),
          L3("Namunaga qarang: bu boshqa funksiya. O'zingiznikini xuddi shunday chaqiring.", 'Посмотри на образец: это другая функция. Свою вызови так же.', 'Look at the example: it\'s a different function. Call yours the same way.')
        ],
        example: L3('fly();', 'fly();', 'fly();')
      },
      {
        say: L3("Endi boshqa funksiya: jump, inglizchada «sakra» degani. Men ikki marta sakramoqchiman: konsolda ikkita «Hop!» chiqsin.",
 'Теперь другая функция: jump, по-английски «прыгай». Я хочу прыгнуть два раза: пусть в консоли будет два «Хоп!».',
 'Now a different function: jump. I want to jump twice: the console should show Hop! two times.'),
        goal: L3("Kerak: «Hop!» ikki marta", 'Нужно: «Хоп!» два раза', 'Goal: “Hop!” twice'),
        hints: [
          L3("Necha marta chaqirsangiz, blok shuncha marta bajariladi.", 'Сколько вызовов, столько раз выполнится блок.', 'As many calls as you write, that\'s how many times the block runs.'),
          L3("Ikki marta uchun ikkita chaqirish yozing, ularning o'rtasiga nuqtali vergul qo'ying.", 'Два раза — два вызова подряд, между ними точка с запятой.', 'Twice means two calls in a row, with a semicolon between them.'),
          L3("Namunaga qarang: bu boshqa funksiya, ikki marta chaqirilgan. O'zingiznikini xuddi shunday yozing.", 'Посмотри на образец: другая функция, вызванная два раза. Свою напиши так же.', 'Look at the example: a different function, called twice. Write yours the same way.')
        ],
        example: L3('fly(); fly();', 'fly(); fly();', 'fly(); fly();')
      }
    ],
    ok: L3("Zo'r! Ikkita chaqirish, ikkita «Hop!». Blok bir marta yozilgan, lekin xohlagancha ishlaydi.",
 'Супер! Два вызова — два «Хоп!». Блок написан один раз, а работает сколько хочешь раз.',
 'Awesome! Two calls, two Hops. The block is written once, but it runs as many times as you like.'),
    msgs: {
      empty: L3("Bo'sh joyga kod yozing.", 'Впиши код в пропуск.', 'Type some code into the gap.'),
      decl: L3("function so'zi yangi funksiya yaratadi, lekin funksiya tepada allaqachon turibdi. Endi uni faqat chaqirish kerak: nomi va qavslar.",
 'Слово function создаёт новую функцию, а она уже есть наверху. Её нужно только вызвать: имя и скобки.',
 'The word function creates a new function, but there\'s already one at the top. You only need to call it: the name and brackets.'),
      brace: L3("Jingalak qavslar blokni o'rab turadi, blok esa funksiya ichida allaqachon bor. Chaqirish uchun oddiy qavslar yetadi.",
 'Фигурные скобки обнимают блок, а он уже внутри функции. Для вызова хватит обычных скобок.',
 'Curly braces wrap a block, and the block is already inside the function. Plain brackets are enough for a call.'),
      log: L3("Funksiyani chaqirish uchun console.log kerak emas: nomi va qavslarning o'zi yetadi.",
 'Чтобы вызвать функцию, console.log не нужен: хватит имени и скобок.',
 'You don\'t need console.log to call a function: the name and brackets are enough.'),
      quoted: L3("Qo'shtirnoq ichidagi narsa shunchaki matn bo'ladi, u funksiyani chaqirmaydi. Funksiya nomi va qavslar bilan chaqiriladi.",
 'В кавычках — просто текст, это не вызов. Функцию вызывают её именем со скобками.',
 'Anything in quotes is just text, not a call. You call a function by its name with brackets.'),
      noParens: L3("Qarang: konsol bo'sh. Qavssiz JavaScript nomni ko'rdi-yu, funksiyani chaqirmadi.",
 'Смотри: консоль пустая. Без скобок JavaScript только увидел имя, но функцию не вызвал.',
 'Look: the console is empty. Without brackets, JavaScript only saw the name and didn\'t call the function.'),
      name: L3("Bunday nomli funksiya yo'q. Xotiradagi nomga qarang: katta-kichik harflari ham bir xil bo'lsin.",
 'Функции с таким именем нет. Посмотри на имя в «Памяти»: большие и маленькие буквы тоже должны совпасть.',
 'There\'s no function with that name. Look at the name in Memory: capital and small letters must match too.'),
      sep: L3("Hechqisi yo'q! Ikkala chaqirishning o'rtasiga nuqtali vergul kerak: JavaScript biri qayerda tugab, ikkinchisi qayerda boshlanishini bilsin.",
 'Ничего страшного! Между двумя вызовами нужна точка с запятой: пусть JavaScript видит, где кончается один и начинается другой.',
 'No worries! You need a semicolon between the two calls, so JavaScript can tell where one ends and the next begins.'),
      oldName: L3("Bu kodda bonus funksiyasi yo'q. Birinchi qatorga qarang: endi funksiyaning nomi nima?",
 'В этом коде функции bonus нет. Посмотри на первую строку: как теперь зовут функцию?',
 'There\'s no bonus function in this code. Look at line one: what\'s the function called now?'),
      syntax: L3("JavaScript bu qatorni tushunmadi. Shakl: funksiya nomi, qavslar, nuqtali vergul.",
 'JavaScript не понял строку. Форма: имя функции, скобки, точка с запятой.',
 'JavaScript didn\'t understand the line. The shape: function name, brackets, semicolon.'),
      once: L3("Oz qoldi! «Hop!» bir marta chiqdi: bitta chaqirish blokni bir marta bajaradi. Ikki marta kerak bo'lsa, yana bir marta chaqiring.",
 'Почти! «Хоп!» вышел один раз: один вызов — один раз. Нужно два — вызови ещё раз.',
 'Close! Hop! came out once: one call runs the block once. You need two, so call it again.'),
      many: L3("«Hop!» {n} marta chiqdi, lekin ikki marta kerak. Ortiqcha chaqirishlarni o'chiring.",
 '«Хоп!» вышел столько раз: {n}. А нужно два. Убери лишние вызовы.',
 'Hop! came out {n} times, but you need two. Delete the extra calls.'),
      manyX: L3("«Hop!» juda ko'p marta chiqdi, lekin ikki marta kerak. Ortiqcha chaqirishlarni o'chiring.",
 '«Хоп!» вышел слишком много раз, а нужно два. Убери лишние вызовы.',
 'Hop! came out far too many times, but you need two. Delete the extra calls.'),
      other: L3("Chiqqan xabarlar «Kerak» kartochkasidagidan boshqacha. Bo'sh joyda faqat funksiyani chaqiradigan kod qolsin.",
 'Вышло не то, что на карточке «Нужно». Оставь в пропуске только вызов функции.',
 'What came out doesn\'t match the Goal card. Leave only the function call in the gap.'),
      extra1: L3("Blok bir necha marta bajarildi, «Kerak» kartochkasida esa bir marta. Bitta chaqirish yetadi.", 'Блок выполнился несколько раз, а на карточке «Нужно» — один. Хватит одного вызова.', 'The block ran several times, but the Goal card shows it once. One call is enough.')
    }
  },
  s4: {
    eyebrow: L3('Blokka va orqaga', 'В блок и обратно', 'Into the block and back'),
    ask: L3('Kuzatib turing: JavaScript qayerga boradi?', 'Следи: куда идёт JavaScript?', 'Keep watching: where does JavaScript go?'),
    askDone: L3("Necha marta chaqirilsa, blok shuncha marta bajariladi", 'Сколько вызовов, столько раз выполнится блок', 'As many calls, as many runs of the block'),
    say: L3("Endi bonus funksiyasini ikki marta chaqiramiz. JavaScript kod bo'ylab qanday yurarkin? Strelkalarga e'tibor bering.",
 'Теперь вызовем функцию bonus два раза. Как JavaScript будет ходить по коду? Обрати внимание на стрелки.',
 'Now let\'s call the bonus function twice. How will JavaScript move through the code? Watch the arrows.'),
    steps: [
      L3("Birinchi qatorda funksiya faqat yaratiladi, JavaScript undan o'tib ketadi. Beshinchi qator esa chaqiradi. Qarang: JavaScript tepaga, funksiya blokiga sakrab o'tdi.",
 'В первой строке функция только создаётся, JavaScript проходит мимо. А пятая строка — вызов. Смотри: JavaScript перепрыгнул наверх, в блок функции.',
 'On line one the function is only created, so JavaScript moves past it. Line five is a call. Look: JavaScript jumped up into the function\'s block.'),
      L3("Blok tepadan pastga bajarildi. Endi qayerga? JavaScript chaqirilgan joyga, beshinchi qatorga qaytadi-da, oltinchi qatorga o'tadi.",
 'Блок выполнен сверху вниз. Куда теперь? JavaScript возвращается туда, где был вызов, на пятую строку, и идёт дальше, на шестую.',
 'The block ran top to bottom. Where to now? JavaScript goes back to where it was called, line five, and moves on to line six.'),
      L3("Oltinchi qator ham chaqiradi. Yana sakrash, yana butun blok. Birinchi qator yonidagi yozuvga qarang: funksiya ikki marta chaqirildi.",
 'Шестая строка — снова вызов. Снова прыжок, снова весь блок. Посмотри на метку у первой строки: функцию вызвали два раза.',
 'Line six is a call too. Another jump, the whole block again. Look at the label on line one: the function was called twice.'),
      L3("Mana, chaqirish shunday ishlaydi: blokka o'tish, butun blokni tepadan pastga bajarish va chaqirilgan qatorga qaytish. Necha marta chaqirsangiz, blok shuncha marta bajariladi.",
 'Вот как работает вызов: прыжок в блок, весь блок сверху вниз и возврат к строке вызова. Сколько вызовов, столько раз выполнится блок.',
 'So this is how a call works: jump into the block, run the whole block top to bottom, and go back to the calling line. As many calls as you make, that\'s how many times the block runs.')
    ],
    help: [
      L3("Chaqiradigan qator yonidagi strelkaga va birinchi qator yonidagi yozuvga qarang: funksiya necha marta chaqirildi?",
 'Смотри на стрелку у строки вызова и на метку у первой строки: сколько раз функцию вызвали?',
 'Look at the arrow by the calling line and the label on line one: how many times was the function called?'),
      L3("Chaqirilganda JavaScript funksiya blokiga o'tadi, uni boshidan oxirigacha bajaradi va chaqirilgan qatorga qaytadi.",
 'При вызове JavaScript идёт в блок функции, выполняет его целиком и возвращается к строке вызова.',
 'On a call, JavaScript goes into the function\'s block, runs it from start to end, and returns to the calling line.'),
      L3("Hayotda ham shunday: qo'shiq matnida naqarot bir marta yoziladi. Lekin «naqarot» degan joyga har safar yetganda, uni boshidan oxirigacha kuylaysiz, keyin qo'shiqni davom ettirasiz.",
 'В жизни так же: в тексте песни припев написан один раз. Но каждый раз, дойдя до слова «припев», ты поёшь его целиком и потом продолжаешь песню.',
 'Same in life: a song\'s lyrics have the chorus written once. But every time you reach the word chorus, you sing the whole thing, then carry on with the song.')
    ]
  },
  s5: {
    eyebrow: L3('Taxmin qiling', 'Угадай', 'Guess'),
    ask: L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?'),
    say: L3("Endi siz JavaScript bo'lasiz! Kodni qatorma-qator o'qing-da, konsolda nima chiqishini taxmin qiling. Birinchi kodda funksiya tepada turibdi. Men uning xabari birinchi chiqadi, degandim. Qani, o'zingiz o'ylab ko'ring: to'g'ri aytganmidim?",
 'Теперь JavaScript — это ты! Прочитай код строка за строкой и угадай, что появится в консоли. В первом коде функция стоит вверху. Я говорил, что её сообщение выйдет первым. Подумай сам: прав ли я был?',
 'Now you\'re JavaScript! Read the code line by line and guess what the console will show. In the first code, the function is at the top. I said its message would come out first. Think it through yourself: was I right?'),
    right: [L3("To'ppa-to'g'ri!", 'В точку!', 'Spot on!'), L3('Xuddi shunday!', 'Точно!', 'Exactly!'), L3('Topdingiz!', 'Верно!', 'You got it!')],
    riddle: L3("Mana, qayerda adashgan ekanman! JavaScript haqiqatan tepadan pastga o'qiydi. Lekin funksiya blokini faqat chaqirishga yetib kelganda bajaradi, aynan chaqirilgan joyda. Shuning uchun «Daraja tugadi!» birinchi darajadan keyin chiqdi, kerak bo'lganidek.",
 'Вот где я ошибся! JavaScript правда читает сверху вниз. Но блок функции он выполняет, только когда дойдёт до вызова, и именно там, где стоит вызов. Поэтому «Уровень пройден!» вышел после первого уровня, как и нужно.',
 'So that\'s where I went wrong! JavaScript really does read top to bottom. But it runs the function\'s block only when it reaches the call, right where the call is. That\'s why Level complete! came out after level one, just as it should.'),
    rounds: [
      {
        no: {
          kodi: L3("Men ham shunday o'ylagandim! Lekin birinchi qator funksiyani faqat yaratadi, hech narsa chiqarmaydi.",
 'Так думал и я! Но первая строка только создаёт функцию, она ничего не выводит.',
 'That\'s what I thought too! But the first line only creates the function; it prints nothing.'),
          twice: L3("Yaratish hech narsa chiqarmaydi: blok faqat chaqirilganda bajariladi. Bu kodda esa bitta chaqirish bor.",
 'Создание функции ничего не выводит: блок выполняется только при вызове. А вызов в этом коде один.',
 'Creating a function prints nothing: the block runs only when it\'s called. And this code has just one call.'),
          none: L3("Yo'q, beshinchi qatorda chaqirish bor-ku: nom va qavslar. Demak, blok bajariladi.",
 'Нет, в пятой строке же есть вызов: имя и скобки. Значит, блок выполнится.',
 'No, line five does have a call: the name and brackets. So the block will run.')
        },
        why: L3("Oldin «1-daraja» chiqdi, keyin chaqirish «Daraja tugadi!» xabarini chiqardi, oxirida «2-daraja» chiqdi.",
 'Сначала вышел «Уровень 1», потом вызов вывел «Уровень пройден!», в конце — «Уровень 2».',
 'First Level 1 came out, then the call printed Level complete!, and Level 2 came last.'),
        twin: {
          why: L3("«Start» birinchi chiqdi, chunki funksiya hali faqat yaratilgan edi. Keyin chaqirish «Sovg'a!» xabarini chiqardi, oxirida «Finish».",
 '«Старт» вышел первым: функция пока была только создана. Потом вызов — «Подарок!», и в конце «Финиш».',
 'Start came out first, because the function had only been created. Then the call printed A gift!, and Finish came last.')
        }
      },
      {
        no: {
          grouped: L3("Chaqirishlar bir joyga yig'ilmaydi: har biri o'z joyida, qatorlar tartibida bajariladi.",
 'Вызовы не собираются вместе: каждый выполняется на своём месте, по порядку строк.',
 'Calls don\'t bunch together: each one runs in its own place, in line order.'),
          after: L3("Birinchi chaqirish to'rtinchi qatorda, xabardan oldin turibdi. Demak, «Salom!» birinchi chiqadi.",
 'Первый вызов стоит в четвёртой строке, раньше сообщения. Значит, «Привет!» выйдет первым.',
 'The first call is on line four, before the message. So Hello! comes out first.'),
          once: L3("Funksiya birinchi chaqirishdan keyin tugab qolmaydi: oltinchi qator uni yana chaqiradi.",
 'Функция не кончается после первого вызова: шестая строка вызывает её снова.',
 'A function isn\'t used up after the first call: line six calls it again.')
        },
        why: L3("To'rtinchi qator «Salom!» xabarini chiqardi, beshinchisi o'yin haqidagi xabarni, oltinchisi yana «Salom!» xabarini chiqardi.",
 'Четвёртая строка — «Привет!», пятая — сообщение об игре, шестая — снова «Привет!».',
 'Line four gave Hello!, line five the game message, and line six Hello! again.'),
        twin: {
          why: L3("To'rtinchi qator «Zarba!», beshinchisi bossning javobini, oltinchisi yana «Zarba!» chiqardi.", 'Четвёртая строка — «Удар!», пятая — ответ босса, шестая — снова «Удар!».', 'Line four gave Hit!, line five the boss\'s reply, and line six Hit! again.')
        }
      },
      {
        no: {
          call: L3("Qarang: beshinchi qatorda qavslar yo'q. Qavssiz nom funksiyani chaqirmaydi.",
 'Смотри: в пятой строке нет скобок. Без скобок имя функцию не вызывает.',
 'Look: line five has no brackets. Without brackets, the name doesn\'t call the function.'),
          err: L3("Unday emas: qizil xabar chiqmaydi, bonus funksiyasi bor. Faqat u qavssiz yozilgani uchun chaqirilmadi.",
 'Не так: ошибки нет, функция bonus существует. Просто без скобок её не вызвали.',
 'Not quite: there\'s no red error, the bonus function exists. It just wasn\'t called, because there are no brackets.'),
          top: L3("Yaratish hech narsa chiqarmaydi, bu kodda esa chaqirish umuman yo'q.",
 'Создание функции ничего не выводит, а вызова здесь нет вовсе.',
 'Creating a function prints nothing, and there\'s no call here at all.')
        },
        why: L3("Faqat «1-daraja» xabari chiqdi: qavssiz nom funksiyani chaqirmaydi.",
 'Только «Уровень 1»: имя без скобок — не вызов.',
 'Only Level 1: a name without brackets isn\'t a call.'),
        twin: {
          why: L3("Faqat «Final» chiqdi: win funksiyasi yaratildi, lekin qavssiz yozilgani uchun chaqirilmadi.",
 'Только «Финал»: функция win создана, но без скобок её не вызвали.',
 'Only Final: the win function was created, but without brackets it was never called.')
        }
      }
    ],
    hints: [
      L3("Nom qavslar bilan turgan qatorlarni toping. Blok faqat o'sha qatorlarda bajariladi.",
 'Найди строки, где имя стоит со скобками. Только там выполняется блок.',
 'Find the lines where the name has brackets. That\'s the only place the block runs.'),
      L3("Yaratish hech narsa chiqarmaydi. Har bir chaqirish blokni o'z joyida, qatorlar tartibida bajaradi.",
 'Создание ничего не выводит. Каждый вызов выполняет блок на своём месте, по порядку строк.',
 'Creating prints nothing. Each call runs the block in its own place, in line order.')
    ],
    hint3: L3("Chaqiradigan qatorlar yonib turibdi: blok faqat ularda, har birida bir martadan bajariladi.",
 'Горят строки-вызовы: блок выполнится только на них, по разу на каждой.',
 'The calling lines are lit: the block runs only on them, once on each.'),
    hint3None: L3("Birorta qator ham yonmadi: bu kodda chaqiradigan qator yo'q.",
 'Не горит ни одна строка: в этом коде нет ни одного вызова.',
 'No line is lit: there isn\'t a single call in this code.'),
    ok: L3("Juda zo'r! Endi funksiyali kodni o'qiy olasiz: yaratish hech narsa chiqarmaydi, har bir chaqirish blokni o'z joyida bajaradi.",
 'Отлично! Теперь ты читаешь код с функциями: создание ничего не выводит, а каждый вызов выполняет блок на своём месте.',
 'Brilliant! Now you can read code with functions: creating prints nothing, and each call runs the block in its own place.')
  },
  s6: {
    eyebrow: L3("Funksiyani yig'ing", 'Собери функцию', 'Build the function'),
    ask: L3('Kartochkalarni tartib bilan bosing', 'Нажимай карточки по порядку', 'Tap the cards in order'),
    goal: L3("Kerak: har bir darajadan keyin «Daraja tugadi!», keyin «+20 tanga»", 'Нужно: после каждого уровня «Уровень пройден!», потом «+20 монет»', 'Goal: after every level, “Level complete!”, then “+20 coins”'),
    say: L3("Endi nusxalar o'rniga funksiyaning o'zini yig'amiz! Pastda u ikki marta chaqirilgan, lekin funksiyaning o'zi yo'q. Kartochkalarni to'g'ri tartibda bosing. Faqat ehtiyot bo'ling: uchta kartochka ortiqcha.",
 'Теперь вместо копий соберём саму функцию! Внизу её вызывают два раза, а самой функции нет. Нажимай карточки в правильном порядке. Только осторожно: три карточки лишние.',
 'Now, instead of copies, let\'s build the function itself! Below, it\'s called twice, but the function isn\'t there. Tap the cards in the right order. Careful though: three cards are extra.'),
    miss: {
      p1Body: L3("Shoshilmang! Funksiya sarlavhadan boshlanadi: function so'zi, nom va qavslar.",
 'Не спеши! Функция начинается с заголовка: слово function, имя и скобки.',
 'Not so fast! A function starts with its header: the word function, the name and brackets.'),
      p1Close: L3("Yopuvchi jingalak qavs blokni yopadi, u eng oxirida keladi.",
 'Закрывающая фигурная скобка закрывает блок, она в самом конце.',
 'The closing curly brace closes the block; it comes at the very end.'),
      noKw: L3("Unday emas: function so'zisiz JavaScript bu yerda yangi funksiya yaratilayotganini tushunmaydi.",
 'Не так: без слова function JavaScript не поймёт, что здесь создают новую функцию.',
 'Not quite: without the word function, JavaScript won\'t know a new function is being created here.'),
      noParen: L3("Oz qoldi! Nomdan keyin qavslar kerak, ichi bo'sh bo'lsa ham.",
 'Почти! После имени нужны скобки, даже пустые.',
 'Close! The name needs brackets after it, even empty ones.'),
      call: L3("Bu chaqirish: u funksiyani ishga tushiradi, lekin yaratmaydi. Chaqirishlar pastda allaqachon turibdi.",
 'Это вызов: он запускает функцию, но не создаёт её. Вызовы уже стоят внизу.',
 'That\'s a call: it runs the function but doesn\'t create it. The calls are already down below.'),
      order: L3("«Kerak» kartochkasiga qarang: oldin «Daraja tugadi!» chiqishi kerak.",
 'Посмотри на карточку «Нужно»: сначала должно выйти «Уровень пройден!».',
 'Check the Goal card: Level complete! has to come out first.'),
      early: L3("Hali erta: blokda ikkala qator ham bo'lishi kerak.",
 'Рано: в блоке должны быть обе строки.',
 'Too early: the block needs both lines.'),
      headBody: L3("Sarlavha allaqachon bor. Endi blokning qatorlari kerak.",
 'Заголовок уже есть. Теперь нужны строки блока.',
 'The header\'s already there. Now the block needs its lines.'),
      headClose: L3("Sarlavha allaqachon bor. Endi blokni yopish kerak.",
 'Заголовок уже есть. Теперь блок нужно закрыть.',
 'The header\'s already there. Now the block needs closing.')
    },
    hints: [
      L3("Funksiya sarlavhadan boshlanadi: function so'zi, nom, qavslar va ochuvchi jingalak qavs.",
 'Функция начинается с заголовка: слово function, имя, скобки, открывающая фигурная скобка.',
 'A function starts with its header: the word function, the name, brackets and an opening curly brace.'),
      L3("Tartib shunday: sarlavha, keyin «Kerak» kartochkasidagi tartibda blok qatorlari, oxirida yopuvchi jingalak qavs.",
 'Порядок: заголовок, строки блока как в «Нужно», закрывающая фигурная скобка.',
 'The order: the header, the block lines as on the Goal card, then the closing curly brace.'),
      L3("Namunaga qarang: bu boshqa funksiya, lekin tartib xuddi shunday.",
 'Посмотри на образец: другая функция, но порядок тот же.',
 'Look at the example: a different function, but the same order.')
    ],
    hintLit: L3("Yonib turgan kartochkani bosing.", 'Нажми подсвеченную карточку.', 'Tap the highlighted card.'),
    // Почему подсвеченная карточка на этом месте (места S6_ORDER: 0 — заголовок, 1 — «Daraja tugadi!», 2 — монеты, 3 — «}»).
    litWhy: [
      L3("Funksiya sarlavhadan boshlanadi: function so'zi, nom, qavslar va ochuvchi jingalak qavs.", 'Функция начинается с заголовка: слово function, имя, скобки и открывающая фигурная скобка.', 'A function starts with its header: the word function, the name, brackets and an opening curly brace.'),
      L3("Blokda birinchi bo'lib «Daraja tugadi!» xabari turadi: «Kerak» kartochkasida ham u birinchi.", 'Первым в блоке стоит «Уровень пройден!» — на карточке «Нужно» он тоже первый.', 'Level complete! goes first in the block — it\'s first on the Goal card too.'),
      L3("Keyin sovrin tangalar haqidagi xabar keladi: u blokning ikkinchi qatori bo'ladi.", 'Потом сообщение о призовых монетах — это вторая строка блока.', 'Next comes the message about the prize coins: it\'s the block\'s second line.'),
      L3("Yopuvchi jingalak qavs blokni yopadi, shuning uchun u eng oxirida turadi.", 'Закрывающая фигурная скобка закрывает блок, поэтому она стоит в самом конце.', 'The closing curly brace closes the block, so it goes at the very end.')
    ],
    ok: L3("Mana, funksiya tayyor! Nusxalar o'rniga endi bitta blok bor, pastdagi ikkita chaqirish uni ikki marta ishlatdi.",
 'Вот и функция готова! Вместо копий теперь один блок, и два вызова внизу запустили его два раза.',
 'There, the function is ready! Instead of copies there\'s now one block, and the two calls below ran it twice.'),
    swap: L3("Endi qarang: sovrinni faqat uchinchi qatorda o'ttiz tangaga o'zgartiraman. Ikkala daraja ham o'ttiz tanga oldi! Tuzatish bitta joyda bo'ldi.",
 'А теперь смотри: меняю приз только в третьей строке, на тридцать. Оба уровня получили по тридцать монет! Чинить пришлось в одном месте.',
 'Now watch: I change the prize to thirty, only on line three. Both levels got thirty coins! The fix happened in one place.')
  },
  s7: {
    eyebrow: L3('Sandiq funksiyasi', 'Функция-сундук', 'The chest function'),
    ask: L3('Pastda chaqirilgan funksiyani yarating va ishga tushiring', 'Создай функцию, которую вызывают внизу, и запусти', 'Create the function that\'s called below, then run'),
    goal: L3("Kerak: har bir xonada sandiq ochilsin", 'Нужно: в каждой комнате открывается сундук', 'Goal: a chest opens in every room'),
    ph: L3('sarlavha', 'заголовок', 'header'),
    say: L3("Yangi xonalarda sandiq bor! Pastda chest funksiyasi ikki marta chaqirilgan, chest inglizchada «sandiq» degani. Uning bloki ham tayyor, faqat sarlavhasi tushib qolibdi. Sarlavhani yozing-da, ishga tushiring.",
 'В новых комнатах есть сундук! Внизу дважды вызывают функцию chest, по-английски это «сундук». Её блок тоже готов, пропал только заголовок. Напиши заголовок и запусти.',
 'There\'s a chest in the new rooms! Below, the chest function is called twice. Its block is ready too; only the header has gone missing. Write the header and run it.'),
    msgs: {
      empty: L3("Bo'sh joyga funksiyaning sarlavhasini yozing.", 'Впиши в пропуск заголовок функции.', 'Type the function\'s header into the gap.'),
      semi: L3("Shoshilmang! Sarlavhadagi qavslardan keyin nuqtali vergul qo'yilmaydi: undan keyin darrov blok boshlanadi.",
 'Не спеши! После скобок заголовка точка с запятой не ставится: сразу идёт блок.',
 'Not so fast! No semicolon after the header\'s brackets: the block starts right after them.'),
      brace: L3("Jingalak qavslar kodda allaqachon bor: faqat sarlavhani yozing.",
 'Фигурные скобки уже есть в коде: напиши только заголовок.',
 'The curly braces are already in the code: write just the header.'),
      noKw: L3("function so'zisiz JavaScript bu yerda funksiya yaratilayotganini bilmaydi. Konsoldagi qizil xabar ham shu qatorni ko'rsatyapti.",
 'Без слова function JavaScript не знает, что здесь создают функцию. Красное сообщение в консоли тоже указывает на эту строку.',
 'Without the word function, JavaScript doesn\'t know a function is being created here. The red message in the console points to this line too.'),
      kwTypo: L3("function so'zini harfma-harf tekshiring: uning hamma harflari kichik bo'ladi.",
 'Проверь слово function буква за буквой: в нём только маленькие буквы.',
 'Check the word function letter by letter: it\'s all small letters.'),
      noParen: L3("Oz qoldi! Nomdan keyin qavslar kerak, ichi bo'sh bo'lsa ham. Qavssiz sarlavha chala qoladi.",
 'Почти! После имени нужны скобки, даже пустые. Без них заголовок не закончен.',
 'Close! The name needs brackets after it, even empty ones. Without them the header isn\'t finished.'),
      name: L3("Pastda chest funksiyasi chaqirilyapti, lekin bunday nomli funksiya yo'q. Sarlavhadagi nom chaqirishdagi bilan harfma-harf bir xil bo'lsin.",
 'Внизу вызывают функцию chest, а функции с таким именем нет. Имя в заголовке должно совпасть с вызовом буква в букву.',
 'The chest function is called below, but there\'s no function with that name. The name in the header must match the call letter for letter.'),
      syntax: L3("JavaScript sarlavhani tushunmadi. Shakl: function so'zi, nom, qavslar. Nomda bo'sh joy bo'lmaydi.",
 'JavaScript не понял заголовок. Форма: слово function, имя, скобки. В имени не бывает пробелов.',
 'JavaScript didn\'t understand the header. The shape: the word function, the name, brackets. A name can\'t have spaces.'),
      other: L3("Konsolda kerakli xabarlar chiqmadi. Sarlavhani yana bir bor tekshiring: function so'zi, nom, qavslar.",
 'В консоли не то, что нужно. Проверь заголовок ещё раз: слово function, имя, скобки.',
 'The console doesn\'t show what\'s needed. Check the header again: the word function, the name, brackets.')
    },
    hints: [
      L3("Pastdagi chaqirishlarga qarang: funksiyaning nomi nima?", 'Посмотри на вызовы внизу: как зовут функцию?', 'Look at the calls below: what\'s the function called?'),
      L3("Funksiya sarlavhasi: function so'zi, nom, qavslar.", 'Заголовок функции: слово function, имя, скобки.', 'A function header: the word function, the name, brackets.'),
      L3("Namunaga qarang: bu boshqa funksiya. O'zingiznikini xuddi shunday yozing.", 'Посмотри на образец: другая функция. Свою напиши так же.', 'Look at the example: a different function. Write yours the same way.')
    ],
    example: L3('function dance()', 'function dance()', 'function dance()'),
    ok: L3("Qoyil! Sandiq ikkala xonada ham ochildi. Sarlavhadagi nom chaqirishdagi bilan harfma-harf bir xil, shuning uchun JavaScript funksiyani topdi.",
 'Здорово! Сундук открылся в обеих комнатах. Имя в заголовке и в вызове совпало буква в букву, поэтому JavaScript нашёл функцию.',
 'Nice! The chest opened in both rooms. The name in the header matches the call letter for letter, so JavaScript found the function.')
  },
  s8: {
    eyebrow: L3('Kodni tuzating', 'Почини код', 'Fix the code'),
    ask: L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix'),
    askFix: L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix'),
    say: L3("Voy, ikkinchi darajadan keyin bayram bo'lmadi! Qizil xabar esa yo'q. Buzuq qatorni toping-da, tuzating.",
 'Ой, после второго уровня праздника нет! А красного сообщения тоже нет. Найди сломанную строку и почини.',
 'Oh no, there\'s no celebration after level two! But there\'s no red message either. Find the broken line and fix it.'),
    r2say: L3("Endi konsol qizarib ketdi, lekin birinchi daraja xabari chiqib ulgurdi. Qizil xabarni o'qing-da, buzuq qatorni toping.",
 'Теперь консоль покраснела, но «Уровень 1» успел выйти. Прочитай красное сообщение и найди сломанную строку.',
 'Now the console turned red, but Level 1 made it out. Read the red message and find the broken line.'),
    r3say: L3("Bu yerda esa hech narsa chiqmadi, hatto birinchi daraja ham. Nima buzilgan ekan?",
 'А здесь не вышло вообще ничего, даже «Уровень 1». Что сломалось?',
 'And here nothing came out at all, not even Level 1. What broke?'),
    rounds: [
      {
        why: L3("Qavssiz nom faqat tilga olindi, lekin chaqirilmadi. Endi har bir darajadan keyin bayram bor.",
 'Без скобок имя только упомянули, но не вызвали. Теперь праздник после каждого уровня.',
 'Without brackets the name was only mentioned, not called. Now there\'s a celebration after every level.'),
        fixNo: {
          brace: L3("Konsol qizarib ketdi, hatto birinchi daraja ham chiqmadi. Jingalak qavslar blok uchun, chaqirish uchun oddiy qavslar kerak.",
 'Консоль покраснела, не вышел даже «Уровень 1». Фигурные скобки — для блока, а для вызова нужны обычные.',
 'The console turned red, and not even Level 1 came out. Curly braces are for blocks; a call needs plain brackets.'),
          decl: L3("Konsol qizardi: function so'zi funksiyani yaratadi, chaqirmaydi. Funksiya esa tepada allaqachon bor.",
 'Консоль покраснела: слово function создаёт функцию, а не вызывает. А функция уже есть наверху.',
 'The console turned red: the word function creates a function, it doesn\'t call one. And the function is already at the top.')
        },
        wrongLine5: L3("Bu chaqirish joyida: birinchi bayram chiqdi-ku.", 'Этот вызов в порядке: первый праздник ведь вышел.', 'This call is fine: the first celebration did come out.'),
        wrong: L3("Bu qator joyida. Konsolga qarang: qaysi darajadan keyin bayram yo'q?", 'Эта строка в порядке. Посмотри на консоль: после какого уровня нет праздника?', 'This line is fine. Look at the console: after which level is there no celebration?'),
        hint1: L3("Qaysi darajadan keyin bayram yo'q? Uni qaysi qator chaqirishi kerak edi?", 'После какого уровня нет праздника? Какая строка должна была его вызвать?', 'After which level is there no celebration? Which line should have called it?'),
        hint2: L3("Chaqirishlarga qarang: hammasida qavslar bormi?", 'Посмотри на вызовы: у всех ли есть скобки?', 'Look at the calls: do they all have brackets?')
      },
      {
        why: L3("JavaScript uchun katta va kichik harf har xil. Katta B harfi bilan Bonus va kichik b harfi bilan bonus ikki xil nom bo'ladi.",
 'Для JavaScript большая и маленькая буквы разные. Bonus с большой B и bonus с маленькой b — два разных имени.',
 'To JavaScript, capital and small letters are different. Bonus with a capital B and bonus with a small b are two different names.'),
        fixNo: {
          caps: L3("Konsol yana qizardi: nom hali ham katta harf bilan boshlanyapti. Funksiyaning nomi esa kichik harfdan boshlanadi.",
 'Консоль снова покраснела: имя всё ещё начинается с большой буквы. А имя функции начинается с маленькой.',
 'The console turned red again: the name still starts with a capital letter. But the function\'s name starts with a small one.'),
          noParens: L3("Qizil xabar yo'qoldi, lekin «Daraja tugadi!» ham chiqmadi: qavssiz nom funksiyani chaqirmaydi.",
 'Красное сообщение пропало, но и «Уровень пройден!» не вышел: без скобок имя функцию не вызывает.',
 'The red message is gone, but Level complete! didn\'t come out either: without brackets the name doesn\'t call the function.')
        },
        belowRt: L3("Bu qatorga navbat kelmadi: JavaScript beshinchi qatordagi xatoda to'xtab qoldi. Tepadagi qatorlar esa ishlab ulgurdi.",
 'Эта строка не выполнилась: JavaScript остановился на ошибке в пятой строке. А строки выше успели выполниться.',
 'This line never got its turn: JavaScript stopped at the error on line five. The lines above did get to run.'),
        wrong: L3("Bu qator joyida: birinchi daraja chiqdi-ku. Qizil xabar qaysi qatorni ko'rsatyapti?", 'Эта строка в порядке: «Уровень 1» ведь вышел. Какую строку называет красное сообщение?', 'This line is fine: Level 1 did come out. Which line does the red message point to?'),
        hint1: L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?'),
        hint2: L3("Chaqirishdagi nomni sarlavhadagi nom bilan harfma-harf solishtiring.", 'Сравни имя в вызове с именем в заголовке буква в букву.', 'Compare the name in the call with the name in the header, letter for letter.')
      },
      {
        why: L3("Funksiya nomidan keyin doim qavslar keladi, ichi bo'sh bo'lsa ham. Ularsiz JavaScript kodni tushunmadi va birorta qatorni ham bajarmadi.",
 'После имени функции всегда идут скобки, даже пустые. Без них JavaScript не понял код и не выполнил ни одной строки.',
 'A function name is always followed by brackets, even empty ones. Without them JavaScript didn\'t understand the code and ran no lines at all.'),
        fixNo: {
          noKw: L3("Konsol yana qizardi: function so'zisiz JavaScript bu yerda funksiya yaratilayotganini bilmaydi.",
 'Консоль снова покраснела: без слова function JavaScript не знает, что здесь создают функцию.',
 'The console turned red again: without the word function, JavaScript doesn\'t know a function is being created here.'),
          noName: L3("Konsol yana qizardi: endi funksiyaning nomi tushib qoldi. Nomsiz funksiyani pastda chaqirib bo'lmaydi.",
 'Консоль снова покраснела: теперь пропало имя функции. Функцию без имени внизу не вызовешь.',
 'The console turned red again: now the function\'s name is missing. You can\'t call a nameless function below.')
        },
        hint1: L3("Qizil xabar yonidagi raqamga qarang: bu qaysi qator?", 'Посмотри на номер у красного сообщения: какая это строка?', 'Look at the number by the red message: which line is it?'),
        hint2: L3("Sarlavhaga qarang: function so'zi, nom, qavslar, hammasi joyidami?", 'Посмотри на заголовок: всё ли на месте — function, имя, скобки?', 'Look at the header: is everything there, function, the name, brackets?')
      }
    ],
    // Дословно урока 11 (tools/js6/j6.src.jsx, C.s7): below — 03, S8 R3; hint3 / hint3Line — третья ступень FixLine.
    below: L3("Bu qator umuman ishga tushmadi: kodda shunday xato bo'lsa, JavaScript birorta qatorni ham bajarmaydi. Qizil xabar yonidagi raqamga qarang.",
      'Эта строка даже не запустилась: при такой ошибке JavaScript не выполняет ни одной строки. Посмотри на номер у красного сообщения.',
      'This line didn\'t even run: with an error like this, JavaScript runs no lines at all. Look at the number next to the red message.'),
    hint3Line: L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'),
    hint3: L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'),
    fnOk: L3("Funksiya to'g'ri yozilgan. Muammo uni chaqiradigan joyda ekan.", 'Функция написана верно. Беда там, где её вызывают.', 'The function is written correctly. The trouble is where it\'s called.'),
    right: [L3("Ana, o'sha qator!", 'Вот она!', 'There it is!'), L3('Qoyil!', 'Здорово!', 'Nice!'), L3("To'g'ri!", 'Верно!', 'Right!')],
    ok: L3("Hammasi joyiga tushdi! Uchala kod ham ishladi: qavssiz qolgan nom, katta harfli nom va sarlavhada tushib qolgan qavslar topildi.",
 'Всё встало на места! Все три кода работают: нашлись имя без скобок, имя с большой буквы и пропавшие скобки в заголовке.',
 'Everything\'s back in place! All three codes work: you found the name without brackets, the name with a capital letter and the missing brackets in the header.')
  },
  s9: {
    eyebrow: L3("O'z funksiyangiz", 'Своя функция', 'Your own function'),
    ask: L3("Funksiyaga nom bering, pastda chaqiring va ishga tushiring", 'Дай функции имя, вызови внизу и запусти', 'Name the function, call it below and run'),
    ph1: L3('nom', 'имя', 'name'),
    ph2: L3('chaqirish', 'вызов', 'call'),
    say: L3("Oxirgi topshiriq: o'yinimga o'zingiz yangi voqea qo'shasiz! Tepada voqeani tanlang. Keyin funksiyaga nom o'ylab toping va uni pastda chaqiring. Funksiya sizniki: nomini o'zingiz o'ylab toping!",
 'Последнее задание: ты сам добавишь в мою игру новое событие! Выбери событие сверху. Потом придумай функции имя и вызови её внизу. Функция твоя: имя придумай сам!',
 'Last task: you\'ll add a new event to my game yourself! Pick an event at the top. Then think up a name for the function and call it below. The function is yours: make up its name!'),
    checklist: [
      L3("Funksiya nomi: lotin harflarida, bo'sh joysiz", 'Имя функции: латиницей, без пробелов', 'Function name: Latin letters, no spaces'),
      L3("Pastda kamida ikki marta chaqirilgan", 'Внизу вызвана хотя бы два раза', 'Called below at least twice'),
      L3("Konsolda qizil xabar yo'q", 'В консоли нет красного сообщения', 'No red message in the console')
    ],
    msgs: {
      empty1: L3("Birinchi bo'sh joyga funksiyaning nomini yozing.", 'Впиши в первый пропуск имя функции.', 'Type the function\'s name into the first gap.'),
      empty2: L3("Ikkinchi bo'sh joyga funksiyani chaqiradigan kod yozing.", 'Впиши во второй пропуск вызов функции.', 'Type the function call into the second gap.'),
      badName: L3("Funksiya nomi bitta so'z bo'ladi: lotin harflarida, bo'sh joysiz va raqamdan boshlanmaydi. if, let kabi JavaScript so'zlari ham nom bo'la olmaydi.",
 'Имя функции — одно слово латинскими буквами, без пробелов и не с цифры. Служебные слова JavaScript, вроде if и let, тоже не подходят.',
 'A function name is one word in Latin letters, with no spaces, not starting with a digit. JavaScript words like if and let can\'t be names either.'),
      decl: L3("Pastda function so'zi kerak emas: funksiya tepada yaratildi, bu yerda uni faqat chaqirasiz.",
 'Внизу слово function не нужно: функция создана наверху, здесь её только вызывают.',
 'You don\'t need the word function below: the function was created at the top, and here you only call it.'),
      noParens: L3("Qarang: konsol bo'sh. Pastda nom qavssiz turibdi, qavssiz funksiya chaqirilmaydi.",
 'Смотри: консоль пустая. Внизу имя стоит без скобок, а без скобок функция не вызывается.',
 'Look: the console is empty. The name below has no brackets, and without them the function isn\'t called.'),
      name: L3("Pastdagi nom sarlavhadagi nom bilan bir xil emas. Ikkalasini harfma-harf solishtirib ko'ring.",
 'Имя внизу не совпадает с именем в заголовке. Сравни их буква в букву.',
 'The name below doesn\'t match the name in the header. Compare them letter for letter.'),
      sep: L3("Ikkala chaqirishning o'rtasiga nuqtali vergul kerak.", 'Между двумя вызовами нужна точка с запятой.', 'You need a semicolon between the two calls.'),
      syntax: L3("Konsolda qizil xabar chiqdi: JavaScript kodni tushunmadi. Pastdagi har bir chaqirish: nom, qavslar, nuqtali vergul.",
 'В консоли красное сообщение: JavaScript не понял код. Каждый вызов внизу — имя, скобки, точка с запятой.',
 'There\'s a red message in the console: JavaScript didn\'t understand the code. Each call below is the name, brackets, semicolon.'),
      log: L3("console.log o'zi yozyapti, funksiyangiz esa ishlamayapti. O'z funksiyangizni chaqiring: u kamida ikki marta ishlashi kerak.",
 'console.log пишет сам, а функция тут не работает. Вызови свою функцию — она должна сработать не меньше двух раз.',
 'console.log is writing on its own, and your function isn\'t running. Call your function: it has to run at least twice.'),
      none: L3("Funksiyangiz hali bir marta ham chaqirilmadi: blokdagi xabarlar konsolda yo'q.", 'Функцию ещё ни разу не вызвали: сообщений из блока в консоли нет.', 'Your function hasn\'t been called even once: the block\'s messages aren\'t in the console.'),
      once: L3("Hechqisi yo'q! Blok bir marta ishladi, chunki chaqirish bitta. Kamida ikki marta kerak.",
 'Ничего страшного! Блок сработал один раз, потому что вызов один. А нужно хотя бы два.',
 'No worries! The block ran once, because there\'s one call. You need at least two.'),
    },
    hints: [
      L3("Funksiyangiz nima qiladi? Shunga mos nom o'ylab toping, keyin aynan o'sha nomni pastda ham yozing.",
 'Что делает твоя функция? Придумай имя под это, потом напиши то же имя внизу.',
 'What does your function do? Think up a name that fits, then write that same name below.'),
      L3("Chaqirish: nom, qavslar, nuqtali vergul. Ikki marta uchun ikkita chaqirish.", 'Вызов — имя, скобки, точка с запятой. Два раза — два вызова.', 'A call is the name, brackets, semicolon. Twice means two calls.'),
      L3("Namunaga qarang: wave funksiyasi yaratilgan va ikki marta chaqirilgan. O'zingiznikini boshqa nom bilan yozing.", 'Посмотри на образец: функция wave создана и вызвана два раза. Свою напиши с другим именем.', 'Look at the example: the wave function is created and called twice. Write yours with a different name.')
    ],
    example: L3('function wave() { … }   ·   wave(); wave();', 'function wave() { … }   ·   wave(); wave();', 'function wave() { … }   ·   wave(); wave();'),
    ok: L3("Ajoyib! Funksiyangiz {n} marta chaqirildi va har safar butun blok bajarildi. O'yinimda endi sizning voqeangiz bor!",
 'Отлично! Вызовов было {n}, и каждый раз блок выполнился целиком. Теперь в моей игре есть твоё событие!',
 'Excellent! Your function was called {n} times, and the whole block ran every time. Now my game has your event!'),
    // 15.12.2026: варианты на 2–5 вызовов целыми фразами — на платформе звучит только записанная фраза.
    okN: [
      L3("Ajoyib! Funksiyangiz ikki marta chaqirildi va har safar butun blok bajarildi. O'yinimda endi sizning voqeangiz bor!", 'Отлично! Вызовов было два, и каждый раз блок выполнился целиком. Теперь в моей игре есть твоё событие!', 'Excellent! Your function was called two times, and the whole block ran every time. Now my game has your event!'),
      L3("Ajoyib! Funksiyangiz uch marta chaqirildi va har safar butun blok bajarildi. O'yinimda endi sizning voqeangiz bor!", 'Отлично! Вызовов было три, и каждый раз блок выполнился целиком. Теперь в моей игре есть твоё событие!', 'Excellent! Your function was called three times, and the whole block ran every time. Now my game has your event!'),
      L3("Ajoyib! Funksiyangiz to'rt marta chaqirildi va har safar butun blok bajarildi. O'yinimda endi sizning voqeangiz bor!", 'Отлично! Вызовов было четыре, и каждый раз блок выполнился целиком. Теперь в моей игре есть твоё событие!', 'Excellent! Your function was called four times, and the whole block ran every time. Now my game has your event!'),
      L3("Ajoyib! Funksiyangiz besh marta chaqirildi va har safar butun blok bajarildi. O'yinimda endi sizning voqeangiz bor!", 'Отлично! Вызовов было пять, и каждый раз блок выполнился целиком. Теперь в моей игре есть твоё событие!', 'Excellent! Your function was called five times, and the whole block ran every time. Now my game has your event!')
    ],
    okMany: L3("Ajoyib! Funksiyangiz ko'p marta chaqirildi va har safar butun blok bajarildi. O'yinimda endi sizning voqeangiz bor!",
 'Отлично! Вызовов много, и каждый раз блок выполнился целиком. Теперь в моей игре есть твоё событие!',
 'Excellent! Your function was called many times, and the whole block ran every time. Now my game has your event!')
  },
  e1: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    ask: L3('Funksiyalar: yaratish va chaqirish', 'Функции: создание и вызов', 'Functions: creating and calling'),
    roles: {
      function: L3("function nom() { … }: funksiya yaratildi, blok saqlandi", 'function имя() { … } — функция создана, блок сохранён', 'function name() { … }: function created, block saved'),
      call: L3("nom(); chaqirish: blok shu yerda bajariladi", 'имя(); — вызов: блок выполняется здесь', 'name(); is a call: the block runs here'),
      again: L3("Har bir chaqirish: yana butun blok. Tuzatish bitta joyda", 'Каждый вызов — снова весь блок; чинить — в одном месте', 'Every call runs the whole block; fix it in one place'),
      parens: L3("Qavssiz chaqirish yo'q", 'Без скобок вызова нет', 'No brackets, no call')
    },
    say: [
      { k: 'riddle', text: L3("Men funksiya tepada tursa, xabarlari birinchi chiqadi, degandim. Yana adashibman! Blok funksiya chaqirilgan joyda bajariladi.", "Я думал, раз функция вверху, её сообщения выйдут первыми. Опять ошибся! Блок выполняется там, где функцию вызвали.", "I thought a function at the top would print first. Wrong again! The block runs where the function is called.") },
      { k: 'function', text: L3("function so'zi funksiyani yaratadi, lekin hali hech narsa chiqmaydi.", "Слово function создаёт функцию, но пока ничего не выводится.", "The word function creates a function, but nothing prints yet.") },
      { k: 'call', text: L3("Nom va qavslar uni chaqiradi: blok bajariladi, keyin JavaScript joyiga qaytadi.", "Имя и скобки вызывают её: блок выполняется, и JavaScript возвращается назад.", "The name and brackets call it: the block runs, then JavaScript comes back.") },
      { k: 'again', text: L3("Har bir chaqirish blokni qaytadan bajaradi, nusxa kerak emas.", "Каждый вызов выполняет блок заново, копии не нужны.", "Each call runs the block again, so no copies are needed.") },
      { k: 'parens', text: L3("Esingizda bo'lsin: qavssiz nom funksiyani chaqirmaydi.",
 'Запомни: имя без скобок функцию не вызывает.',
 'Remember: a name without brackets doesn\'t call the function.') },
      { k: 'own', text: L3("Mana, sizning funksiyangiz: bir marta yozildi, ko'p marta ishladi!", "Вот твоя функция: написана один раз, сработала много раз!", "Here’s your function: written once, run many times!") },
      { k: null, text: L3("Zo'r! Lekin bonus doim yigirma tanga beradi. Funksiyaga son berib yuborsa bo'ladimi? Keyingi darsda ko'ramiz!", "Супер! Но bonus всегда даёт двадцать монет. Можно ли передать функции число? Увидим на следующем уроке!", "Great! But bonus always gives twenty coins. Can we pass the function a number? We’ll see next lesson!") }
    ]
  }
};

/*@L2_HELPERS@*/
// Какие поля текстов озвучиваются (как в уроках 11–12; новые поля текста — добавить сюда).
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, msgs: 1, ok: 1, right: 1, no: 1, why: 1, fixNo: 1, wrongLine: 1, below: 1, hint1: 1, hint2: 1, hint3: 1, hint3Line: 1, miss: 1,
  two: 1, riddle: 1, wrong: 1, wrongLine5: 1, belowRt: 1, fnOk: 1, r2say: 1, r3say: 1, hint3None: 1, hintLit: 1, swap: 1, okMany: 1, okN: 1, cm: 1, litWhy: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { goal: 1, example: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/
/*@FILE:gen/p17-skin.jsx@*/
/*@FILE:gen/kollazh-paper-data.jsx@*/
/*@FILE:gen/kollazh-paper.jsx@*/
/*@FILE:gen/kollazh-kit.jsx@*/
/*@FILE:gen/kollazh-trans.jsx@*/
/*@FILE:../js1/jzones.jsx@*/
/*@FILE:../jsengine/jsengine.jsx@*/
/*@FILE:../jsscreens/jss-core.jsx@*/
/*@FILE:../jsscreens/jss-screens.jsx@*/
/*@FILE:j7.data.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css1/c1.css@*/
/*@FILE:../js1/j1.css@*/
/*@FILE:../js2/j2.css@*/
/*@FILE:../js3/j3.css@*/
/*@FILE:../js4/j4.css@*/
/*@FILE:../js5/j5.css@*/
/*@FILE:../jsengine/jsengine.css@*/
/*@FILE:../jsscreens/jss.css@*/
/*@FILE:j7.css@*/
/*@FILE:../js1/jfix.css@*/
/*@FILE:../js1/jzones.css@*/
`;

export default function JsFunkcii1(props) {
  return <JssLesson props={props} screens={SCREENS} meta={META} artifact={lessonArtifact} />;
}
