// =============================================================================
// КУРС «JAVASCRIPT» · Урок 14 — «Параметры функции» (урок 8 плана, часть 1; 04.12.2026).
// На библиотеке экранов tools/jsscreens и общем движке tools/jsengine (параметры: кадр вызова «… ichida», коробки
// kind 'param', «Hisob» шага вызова). Основа экранов — Урок 13 (tools/js7): свои Comp в j8.data.jsx.
// Сборка: node tools/js8/build.mjs → lessons/javascript/08q1-funkcii-2.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 14 · «Параметры функции» · модуль js-m1 =====
// ЗАМЫСЕЛ (решение методиста и редактора узбекского: docs/resheniya-js/urok-14/01 → 02 → 03). Kodi Run: каждому
// уровню свой приз — Коди снова копирует функции (bonus20, bonus50). Загадка (S1): «функция запомнит первое число
// навсегда»; разгадка — S4 R1 и итог: при каждом вызове коробка параметра появляется заново и берёт значение из скобок.
// Дуга (10): две копии → показ: число в скобках, undefined → дай функции число → что выведет → собери функцию с
// параметром → заголовок для сундука (значение-текст) → показ: два параметра, порядок → почини → своя функция → итог.
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you». Термины: parametr, qiymat, chaqirish / chaqiradigan qator,
// sarlavha, blok, «qutiga tushadi»; undefined — «qiymat yo'q».
// =============================================================================
const META = {
  lessonId: 'js-08q1-funkcii-2',
  module: 'js-m1',
  lessonTitle: {
    uz: '14-dars. Funksiya parametrlari',
    ru: 'Урок 14. Параметры функции',
    en: 'Lesson 14. Function parameters'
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
  next: L3('return: funksiya javob qaytaradi', 'return: функция отдаёт ответ', 'return: the function gives an answer back'),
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
  // Урок 13–14: метки у заголовка функции (короткая метка — если длинная не помещается); виды награды S9 (02, раздел 3).
  notCalled: L3('chaqirilmadi', 'не вызывалась', 'not called'),
  calledN: L3('{n} marta chaqirildi', 'вызовов: {n}', 'calls: {n}'),
  fnType: L3('function', 'function', 'function'),
  jumpIn: L3('blokka', 'в блок', 'into block'),
  backTo: L3('qaytdi', 'возврат', 'back'),
  calledShort: L3('{n} marta', '{n}', '{n}'),
  kinds: [L3('Olmos', 'Алмазы', 'Gems'), L3('Medal', 'Медали', 'Medals'), L3('Kalit', 'Ключи', 'Keys')]
};

// Тексты в консоли (02, раздел 3 «UI и OUT»; ключи lvl1 / lvl2, redErr — по 5.3): ключи для logL и для ожидаемого вывода.
const OUT = {
  done: L3('Daraja tugadi!', 'Уровень пройден!', 'Level complete!'),
  p20: L3('+20 tanga', '+20 монет', '+20 coins'),
  p50: L3('+50 tanga', '+50 монет', '+50 coins'),
  coin: L3(' tanga', ' монет', ' coins'),
  star: L3(' yulduz', ' звёзд', ' stars'),
  lvl1: L3('1-daraja', 'Уровень 1', 'Level 1'),
  lvl2: L3('2-daraja', 'Уровень 2', 'Level 2'),
  chest: L3('Sandiqda: ', 'В сундуке: ', 'In the chest: '),
  key: L3('kalit', 'ключ', 'key'),
  sword: L3('qilich', 'меч', 'sword'),
  gems: L3('Olmos: ', 'Алмазы: ', 'Gems: '),
  medals: L3('Medal: ', 'Медали: ', 'Medals: '),
  keys: L3('Kalit: ', 'Ключи: ', 'Keys: '),
  hearts: L3('Yurak: ', 'Сердца: ', 'Hearts: '),
  redErr: L3('Qizil xato', 'Красная ошибка', 'A red error')
};

// Тексты экранов — дословно docs/resheniya-js/urok-14/02 (раздел 3) с заменами 5.2, 5.3 и правками 03 (раздел 4); C[id экрана].
const C = {
  s1: {
    eyebrow: L3('Ikkita nusxa', 'Две копии', 'Two copies'),
    ask: L3('Kodni ishga tushiring', 'Запусти код', 'Run the code'),
    askDone: L3('Topishmoq: funksiya birinchi sonni butunlay eslab qoladimi?',
 'Загадка: функция запомнит первое число навсегда?',
 'Riddle: will the function remember the first number forever?'),
    say: L3("Salom! O'tgan dars oxiridagi savol esingizdami: har bir darajaga o'z sovrini kerak bo'lsa-chi? Men shunday qilib ko'rdim. Qani, ishga tushiring!",
 'Привет! Помнишь вопрос в конце прошлого урока: а если каждому уровню нужен свой приз? Я сделал вот так. Ну-ка, запусти!',
 "Hi! Remember the question at the end of last lesson: what if every level needs its own prize? Here's what I did. Go on, run it!"),
    two: L3("Ishladi! Lekin har bir sovrin uchun alohida funksiya bo'lib qoldi. Uchinchi darajada sovrin o'ttiz tanga, to'rtinchisida yuz tanga bo'lsa-chi? Yana nusxalar! O'tgan darsda ulardan endigina qutulgan edik-ku.",
 'Работает! Но для каждого приза получилась своя функция. А если на третьем уровне приз тридцать монет, а на четвёртом сто? Опять копии! А мы ведь от них только что избавились.',
 'It works! But every prize got its own function. What if level three needs thirty coins and level four a hundred? Copies again! And we only just got rid of them.'),
    riddle: L3("Eshitdim, funksiyaga son berish ham mumkin ekan. Sarlavhaning qavsiga nom yoziladi, masalan amount. Chaqirganda esa qavsga son qo'yiladi. Lekin menimcha, bu yordam bermaydi. O'tgan darsda ko'rdik-ku: funksiya bir marta yaratiladi va Xotirada saqlanadi. Demak, son ham unga bir marta tushadi, birinchi chaqirishda, keyin o'sha yerda qolib ketadi. Oldin yigirma bilan, keyin ellik bilan chaqirsam, ikkala safar ham yigirma tanga chiqadi. Nima deysiz, to'g'ri aytyapmanmi? Dars davomida bilib olamiz.",
 'Говорят, функции можно дать число. В скобках заголовка пишут имя, например amount. А при вызове в скобки ставят число. Но, по-моему, это не поможет. Мы же видели: функция создаётся один раз и хранится в «Памяти». Значит, и число попадёт в неё один раз, при первом вызове, и там останется. Вызову её с двадцатью, потом с пятьюдесятью, и оба раза выйдет двадцать монет. Как думаешь, я прав? Узнаем по ходу урока.',
 "I've heard you can give a function a number. You write a name in the header's brackets, like amount. And when you call it, you put a number in the brackets. But I don't think it'll help. We saw it last time: a function is created once and kept in Memory. So the number gets into it once too, on the first call, and stays there. If I call it with twenty and then with fifty, both times I'll get twenty coins. What do you think, am I right? We'll find out during the lesson.")
  },
  s2: {
    eyebrow: L3('Qavsdagi son', 'Число в скобках', 'A number in brackets'),
    ask: L3('Kuzatib turing: son qayerga tushadi?', 'Следи: куда попадает число?', 'Keep watching: where does the number go?'),
    askDone: L3('Sarlavhada parametr, chaqirishda qiymat', 'В заголовке параметр, в вызове значение', 'Parameter in the header, value in the call'),
    say: L3('Mana, bitta funksiya, lekin sarlavhasida yangi narsa bor. Qani, u qanday ishlarkin? Kuzatib turing.',
 'Вот одна функция, но в её заголовке появилось кое-что новое. Как же это работает? Следи.',
 "Here's a single function, but there's something new in its header. So how does it work? Keep watching."),
    steps: [
      L3("Sarlavhaning qavsiga qarang: u yerda amount turibdi. Bu parametr deyiladi. Parametr, ya'ni funksiyaning qutisi degani: chaqirganda unga qiymat tushadi. Hozircha funksiya faqat yaratildi: quti hali yo'q, konsol bo'm-bo'sh.",
 'Посмотри в скобки заголовка: там стоит amount. Это называется параметр. Параметр — это коробка функции: при вызове в неё попадает значение. Пока функцию только создали: коробки ещё нет, консоль пустая.',
 "Look inside the header's brackets: amount is sitting there. This is called a parameter. A parameter is the function's box: when you call the function, a value lands in it. For now the function has only been created: there's no box yet, and the console is empty."),
      L3("To'rtinchi qator funksiyani chaqiradi, qavs ichida o'ttiz. Xotiraga qarang: amount qutisi paydo bo'ldi va unga o'ttiz tushdi. Bu sonni funksiyaga biz berdik.",
 'Четвёртая строка — вызов, в скобках тридцать. Смотри в «Память»: появилась коробка amount, и в неё попало тридцать. Это число мы дали функции.',
 "Line four is the call, with thirty in the brackets. Look at Memory: the amount box appeared, and thirty landed in it. That's the number we gave the function."),
      L3("Blok ichida amount oddiy quti bo'lib qoladi. JavaScript undan o'ttizni oladi va matnga yopishtiradi: o'ttiz tanga chiqdi.",
 'Внутри блока amount — обычная коробка. JavaScript берёт из неё тридцать и склеивает с текстом: вышло «30 монет».',
 'Inside the block, amount is just an ordinary box. JavaScript takes thirty out of it and glues it to the text: 30 coins.'),
      L3("Blok tugadi va amount qutisi yo'qoldi. U faqat funksiya ishlab turganda kerak.",
 'Блок кончился, и коробка amount исчезла. Она нужна только на время вызова.',
 "The block is over, and the amount box is gone. It's only needed while the call lasts."),
      L3("Chaqiradigan qatordagi qavs bo'sh bo'lsa-chi? amount qutisi baribir paydo bo'ldi, lekin unga soladigan hech narsa yo'q. Uning qiymati undefined, ya'ni qiymat yo'q degani. Shuning uchun undefined tanga chiqdi.",
 'А если скобки вызова пустые? Коробка amount всё равно появилась, но класть в неё нечего. Её значение — undefined, то есть «значения нет». Поэтому вышло «undefined монет».',
 "And if the call's brackets are empty? The amount box still appeared, but there's nothing to put in it. Its value is undefined, which means “no value”. That's why it says undefined coins."),
      L3('Demak, sarlavhaning qavsida parametr turadi: bu qutining nomi. Chaqiradigan qatordagi qavsda esa shu qutiga tushadigan qiymat turadi.',
 'Итак: в скобках заголовка стоит параметр, это имя коробки. А в скобках вызова — значение, которое в неё попадёт.',
 "So: the header's brackets hold the parameter, the box's name. The call's brackets hold the value that lands in that box.")
    ],
    help: [
      L3("Xotiraga qarang: funksiya chaqirilganda «bonus ichida» degan guruh va unda amount qutisi paydo bo'ladi. Chaqiradigan qatordagi Hisob qatoriga ham qarang.",
 'Смотри в «Память»: при вызове появляется группа «внутри bonus» с коробкой amount. И посмотри на «Расчёт» у строки вызова.',
 'Look at Memory: on the call, a group “inside bonus” appears with the amount box in it. Check the Calculation on the call line too.'),
      L3("Parametr sarlavhaning qavsida turadi. Bu quti: u funksiya chaqirilganda paydo bo'ladi va chaqiradigan qatordagi qavsdan qiymat oladi.",
 'Параметр стоит в скобках заголовка. Это коробка: она появляется при вызове и получает значение из скобок вызова.',
 "The parameter sits in the header's brackets. It's a box: it appears on the call and gets the value from the call's brackets."),
      L3("Hayotda ham shunday: palov retsepti daftarga bir marta yozilgan. Necha kishilik pishirishni esa har safar aytishadi: bugun to'rt kishilik, ertaga o'n kishilik.",
 'В жизни так же: рецепт плова записан в тетради один раз. А на сколько человек готовить, говорят каждый раз: сегодня на четверых, завтра на десятерых.',
 "Same in life: a pilaf recipe is written in the notebook once. But how many people to cook for, you're told each time: four today, ten tomorrow.")
    ]
  },
  s3: {
    eyebrow: L3('Funksiyaga son bering', 'Дай функции число', 'Give the function a number'),
    rounds: [
      {
        ask: L3('Ellik tangalik sovrin chiqsin', 'Сделай приз в пятьдесят монет', 'Make the prize fifty coins'),
        goal: L3('Kerak: «50 tanga»', 'Нужно: «50 монет»', 'Goal: “50 coins”'),
        say: L3("Endi navbat sizga! Funksiya tayyor, faqat chaqiradigan qatordagi qavs bo'sh. Sovrin ellik tanga bo'lishi uchun qavsga nima qo'yamiz? Yozing-da, ishga tushiring.",
 'Теперь твоя очередь! Функция готова, только скобки вызова пустые. Что поставить в скобки, чтобы приз был пятьдесят монет? Впиши и запусти.',
 "Your turn! The function is ready, only the call's brackets are empty. What goes in the brackets to make the prize fifty coins? Type it and run."),
        hints: [
          L3("amount qutisida nima bo'lsa, ellik tanga chiqadi?",
 'Что должно оказаться в коробке amount, чтобы вышло «50 монет»?',
 'What has to be in the amount box to get 50 coins?'),
          L3("Sonni chaqiradigan qatordagi qavsga qo'yasiz, JavaScript uni amount qutisiga o'zi soladi.",
 'Число ставят в скобки вызова, JavaScript сам положит его в amount.',
 "You put the number in the call's brackets, and JavaScript drops it into amount by itself."),
          L3('Namunaga qarang: funksiya boshqa, lekin shakli xuddi shunday.',
 'Посмотри на образец: функция другая, а вид тот же.',
 'Look at the example: a different function, but the same shape.')
        ],
        example: 'star(7);',
        right: L3("Zo'r! Qavsda ellik turibdi, amount qutisiga ham ellik tushdi.",
 'Супер! В скобках пятьдесят, и в коробку amount попало пятьдесят.',
 'Awesome! Fifty in the brackets, and fifty landed in the amount box.'),
        ph: L3('son', 'число', 'number')
      },
      {
        ask: L3("Ikkinchi darajaga o'z sovrinini bering", 'Дай второму уровню свой приз', 'Give level two its own prize'),
        goal: L3('Kerak: ikkinchi darajadan keyin «100 tanga»', 'Нужно: после второго уровня «100 монет»', 'Goal: “100 coins” after level two'),
        say: L3("Endi darajalar ikkita. Birinchisi sovrinini oldi, ikkinchisiga yuz tanga kerak. Oxirgi qatorni o'zingiz yozing.",
 'Теперь уровней два. Первый свой приз получил, второму нужно сто монет. Последнюю строку напиши сам.',
 'Now there are two levels. The first got its prize; the second needs a hundred coins. Write the last line yourself.'),
        hints: [
          L3('Ikkinchi darajaga qancha sovrin kerak? Bu son qayerda turishi kerak?',
 'Какой приз нужен второму уровню? Где должно стоять это число?',
 'What prize does level two need? Where should that number go?'),
          L3('Chaqirish: funksiyaning nomi, qavs ichida esa sovrin soni.',
 'Вызов — имя функции, а в скобках — число приза.',
 "A call is the function's name with the prize number in brackets."),
          L3("Namunaga qarang-da, o'zingiznikini xuddi shunday yozing.",
 'Посмотри на образец и напиши своё так же.',
 'Look at the example and write yours the same way.')
        ],
        example: 'xp(40);',
        ph: L3('kod', 'код', 'code')
      }
    ],
    msgs: {
      empty: L3('Qavsga son yozing.', 'Впиши число в скобки.', 'Type a number into the brackets.'),
      empty2: L3("Bo'sh qatorga funksiyani chaqiradigan kod yozing.", 'Впиши вызов в пустую строку.', 'Type a call into the empty line.'),
      whole: L3('Funksiya nomi va qavslar kodda allaqachon turibdi. Qavs ichiga faqat sonni yozing.',
 'Имя и скобки уже есть в коде. Впиши только то, что кладут в скобки.',
 'The name and brackets are already in the code. Type only what goes inside the brackets.'),
      assignArg: L3("Chaqiradigan qatordagi qavsga nom yozilmaydi, faqat son. Uni amount qutisiga JavaScript o'zi soladi.",
 'В скобках вызова имя не пишут, только число. JavaScript сам положит его в amount.',
 "You don't write a name in the call's brackets, just the number. JavaScript puts it into amount by itself."),
      nameOut: L3("Qarang: amount funksiya ichidagi quti, tashqarida u yo'q. Qavsga sonning o'zini qo'ying.",
 'Смотри: amount — коробка внутри функции, снаружи её нет. В скобки вызова кладут само число.',
 "Look: amount is a box inside the function; outside it doesn't exist. Put the number itself in the call's brackets."),
      notNum: L3("Bunday quti yo'q. Bu yerda qavsga son raqamlar bilan yoziladi.",
 'Такой коробки нет. Здесь в скобки кладут число цифрами.',
 "There's no such box. Here the number goes in the brackets as digits."),
      words: L3("Qavsga faqat son kerak. tanga so'zini funksiya o'zi qo'shadi: u blokda allaqachon bor.",
 'В скобках — только число. Слово «монет» функция допишет сама: оно уже есть в блоке.',
 "Only a number goes in the brackets. The function adds the word “coins” itself: it's already in the block."),
      twice: L3("Oz qoldi! Lekin tanga so'zi ikki marta chiqdi: u blokda allaqachon bor. Qavsga faqat son yozing.",
 'Почти! Но слово «монет» вышло два раза: оно уже есть в блоке. В скобки — только число.',
 "Close! But the word “coins” came out twice: it's already in the block. Only the number goes in the brackets."),
      syntax: L3('Konsolda qizil xabar chiqdi: JavaScript qavsdagi narsani tushunmadi. Qavsga faqat son yozing.',
 'В консоли красное сообщение: JavaScript не понял, что в скобках. Впиши туда только число.',
 "There's a red message in the console: JavaScript didn't understand what's in the brackets. Put only a number there."),
      num: L3('Konsolda boshqa sovrin chiqdi. «Kerak» kartochkasiga qarang.',
 'В консоли другой приз. Посмотри на «Нужно».',
 'A different prize came out. Check the Goal card.'),
      decl: L3('Funksiya tepada allaqachon bor. Uni faqat chaqirish kerak: nom va qavs ichida son.',
 'Функция уже есть наверху. Её нужно только вызвать: имя и число в скобках.',
 'The function is already up top. You only need to call it: the name and a number in brackets.'),
      brace: L3("Jingalak qavslar blokni o'rab turadi, blok esa allaqachon funksiya ichida. Chaqirish uchun oddiy qavslar yetadi.",
 'Фигурные скобки обнимают блок, а он уже внутри функции. Для вызова хватит обычных скобок.',
 'Curly brackets wrap the block, and the block is already inside the function. Ordinary brackets are enough for a call.'),
      log: L3("Sovrinni funksiya o'zi chiqaradi. Uni chaqirsangiz bas.",
 'Приз выводит сама функция. Достаточно её вызвать.',
 'The function shows the prize itself. You just need to call it.'),
      noParens: L3("Yangi sovrin chiqmadi: qavssiz JavaScript nomni ko'rdi, lekin funksiyani chaqirmadi.",
 'Нового приза нет: без скобок JavaScript увидел имя, но функцию не вызвал.',
 "No new prize: without brackets, JavaScript saw the name but didn't call the function."),
      noCall: L3("Ikkinchi darajadan keyin sovrin chiqmadi: bu qatorda funksiya chaqirilmagan. Sovrinni funksiya beradi, demak uni chaqirish kerak.", 'После второго уровня приза нет: в этой строке функцию не вызвали. Приз выдаёт функция, значит, её нужно вызвать.', "No prize after level two: nothing on this line calls the function. The function gives the prize, so it has to be called."),
      name: L3("Bunday funksiya yo'q. Xotiradagi nomga qarang: katta-kichik harflari ham bir xil bo'lsin.",
 'Такой функции нет. Посмотри на имя в «Памяти»: большие и маленькие буквы должны совпасть.',
 "There's no such function. Check the name in Memory: capital and small letters must match too."),
      noArg: L3("Qarang: undefined tanga chiqdi. Qavs bo'sh, amount qutisiga hech narsa tushmadi.",
 'Смотри: вышло «undefined монет». Скобки пустые, в коробку amount ничего не попало.',
 'Look: it says undefined coins. The brackets are empty, so nothing landed in the amount box.'),
      same: L3("Yigirma tanga chiqdi, bu birinchi darajaning sovrini-ku. Ikkinchi darajaga o'z sovrini kerak.",
 'Вышло двадцать монет, это же приз первого уровня. Второму нужен свой.',
 "Twenty coins came out, but that's level one's prize. Level two needs its own."),
      many: L3('Ikkinchi darajadan keyin bitta sovrin chiqishi kerak. Bitta chaqirish yetadi.',
 'После второго уровня нужен один приз. Хватит одного вызова.',
 'Level two needs one prize. One call is enough.'),
      syntax2: L3('Konsolda qizil xabar chiqdi: JavaScript bu qatorni tushunmadi. Shaklini tekshiring: funksiya nomi, qavs ichida son.',
 'В консоли красное сообщение: JavaScript не понял эту строку. Проверь вид: имя функции и число в скобках.',
 "There's a red message in the console: JavaScript didn't understand this line. Check its shape: the function's name with a number in brackets.")
    },
    ok: L3("Juda soz! Ikkinchi darajaga yuz tangalik sovrin chiqdi. Bir daqiqa, mening topishmog'im-chi? Uni hozir tekshirib ko'ramiz.", 'Отлично! Второй уровень получил сто монет. Постой, а моя загадка? Сейчас её проверим.', "Nice work! Level two got a hundred coins. Wait, what about my riddle? Let's check it right now.")
  },
  s4: {
    eyebrow: L3('Nima chiqadi?', 'Что выйдет?', 'What comes out?'),
    ask: L3('Konsolda nima chiqishini taxmin qiling', 'Угадай, что появится в консоли', 'Guess what the console will show'),
    say: L3('Endi navbat sizga: taxmin qiling. Birinchi savolda topishmoqni tekshiramiz: bonus funksiyasi oldin yigirma bilan, keyin ellik bilan chaqirildi. Konsolda nima chiqarkin?',
 'Теперь твоя очередь: угадай. Первым вопросом проверим загадку: bonus вызвали сначала с двадцатью, потом с пятьюдесятью. Что же появится в консоли?',
 "Now it's your turn: make a guess. The first question tests the riddle: bonus is called first with twenty, then with fifty. What will the console show?"),
    riddle: L3("Mana, qayerda adashgan ekanman! Funksiya bir marta yaratiladi, bu to'g'ri. Lekin amount qutisi unda saqlanib qolmaydi. Har bir chaqirishda parametr qutisi yangidan paydo bo'ladi va qavsdagi qiymatni oladi. Shuning uchun oldin yigirma, keyin ellik chiqdi.",
 'Вот где я ошибся! Функция создаётся один раз, это правда. Но коробка amount в ней не хранится. При каждом вызове коробка параметра появляется заново и берёт значение из скобок. Поэтому сначала двадцать, потом пятьдесят.',
 "So that's where I went wrong! A function is created once, that's true. But the amount box isn't kept inside it. On every call, the parameter box appears again and takes the value from the brackets. That's why we got twenty, then fifty."),
    rounds: [
      {
        no: {
          kodi: L3("Men ham shunga ishongandim! Lekin Xotiraga qarang: ikkinchi chaqirishda amount qutisi yangidan paydo bo'ldi.",
 'Я в это тоже верил! Но смотри в «Память»: при втором вызове коробка amount появилась заново.',
 'I believed that too! But look at Memory: on the second call, the amount box appeared all over again.'),
          last: L3("Birinchi chaqirish ikkinchisidan oldin bajariladi, o'shanda ellik hali kelmagan. Har bir chaqirishning o'z soni bor.",
 'Первый вызов выполняется раньше второго, пятидесяти тогда ещё нет. У каждого вызова своё число.',
 "The first call runs before the second; fifty hasn't arrived yet. Each call has its own number."),
          word: L3("amount blokda qo'shtirnoqsiz turibdi-ku. Demak, bu quti, konsolga uning ichidagi son chiqadi.",
 'Но amount в блоке стоит без кавычек. Значит, это коробка, и выйдет её число.',
 "But amount sits in the block without quotes. So it's a box, and its number comes out.")
        },
        why: L3('Birinchi chaqirishda qutiga yigirma tushdi, ikkinchisida yangi qutiga ellik tushdi.',
 'В первом вызове в коробку попало двадцать, во втором в новую коробку — пятьдесят.',
 'On the first call, twenty landed in the box; on the second, fifty landed in a new box.'),
        twin: {
          why: L3("Har bir chaqirish qutiga o'z sonini beradi: oldin besh, keyin o'n.",
 'Каждый вызов даёт коробке своё число: сначала пять, потом десять.',
 'Each call gives the box its own number: first five, then ten.')
        },
        hint2: L3("Chaqiradigan qatorlarga navbat bilan qarang: birinchi safar qavsda nima bor, ikkinchi safar-chi?", 'Посмотри на вызовы по очереди: что в скобках в первый раз, а что во второй?', "Look at the calls one at a time: what's in the brackets the first time, and the second?")
      },
      {
        no: {
          remember: L3("O'ttiz birinchi chaqirishda qoldi. Ikkinchi chaqirishda quti yangi, qavs esa bo'sh.",
 'Тридцать осталось в первом вызове. Во втором коробка новая, а скобки пустые.',
 'Thirty stayed with the first call. On the second call the box is new, and the brackets are empty.'),
          err: L3('Qizil xabar chiqmaydi: funksiya bor, chaqirish ham joyida. Faqat son berilmadi.',
 'Красного сообщения не будет: функция есть, вызов правильный. Просто числа нет.',
 "No red message: the function exists and the call is fine. There's just no number."),
          skip: L3('Beshinchi qator ham funksiyani chaqiradi: nom va qavslar bor. Blok ikkinchi marta ham bajariladi.',
 'Пятая строка — тоже вызов: имя и скобки. Блок выполнится и во второй раз.',
 'Line five is a call too: a name and brackets. The block runs a second time.')
        },
        why: L3("Ikkinchi chaqirishda qavs bo'sh edi, qutiga undefined tushdi. Shuning uchun undefined tanga chiqdi.",
 'Во втором вызове скобки были пустые, в коробку попало undefined. Поэтому вышло «undefined монет».',
 "On the second call the brackets were empty, so undefined landed in the box. That's why it says undefined coins."),
        twin: {
          why: L3("Ikkinchi chaqirishda qavs bo'sh, shuning uchun undefined yulduz chiqdi.",
 'Во втором вызове скобки пустые, поэтому вышло «undefined звёзд».',
 'The second call has empty brackets, so it says undefined stars.')
        },
        hint2: L3("Ikkinchi chaqirishga qarang: uning qavsida nima turibdi?", 'Посмотри на второй вызов: что стоит в его скобках?', "Look at the second call: what's in its brackets?")
      },
      {
        no: {
          value: L3("Ikkinchi qatorga qarang: amount qo'shtirnoq ichida. Esingizdami, o'zgaruvchilar darsida qo'shtirnoqdagi coins ham oddiy so'z bo'lib chiqqan edi.",
 'Посмотри на вторую строку: amount в кавычках. Помнишь, на уроке про переменные coins в кавычках тоже вышло просто словом?',
 'Look at line two: amount is in quotes. Remember the variables lesson, when coins in quotes came out as just a word?'),
          und: L3("Qavsda son bor, o'ttiz. Lekin blokda quti emas, qo'shtirnoqdagi so'z olingan.",
 'Число в скобках есть — тридцать. Но в блоке взяли не коробку, а слово в кавычках.',
 'There is a number in the brackets: thirty. But the block took a word in quotes, not the box.'),
          err: L3("Qizil xabar chiqmaydi: qo'shtirnoqdagi matnni JavaScript bemalol chiqaradi.",
 'Красного сообщения не будет: текст в кавычках JavaScript спокойно выводит.',
 'No red message: JavaScript happily prints text in quotes.')
        },
        why: L3("Qo'shtirnoqdagi amount quti emas, oddiy so'z. O'ttiz qutida yotibdi, lekin uni hech kim olmadi.",
 'amount в кавычках — слово, а не коробка. Тридцать лежит в коробке, но его никто не взял.',
 'amount in quotes is a word, not a box. Thirty is sitting in the box, but nobody took it.'),
        twin: {
          why: L3("Blokda qo'shtirnoqdagi harf turibdi, quti emas. Shuning uchun besh chiqmadi.",
 'В блоке стоит буква в кавычках, а не коробка. Поэтому пятёрка не вышла.',
 "The block has a letter in quotes, not the box. That's why five didn't come out.")
        },
        hint2: L3("Blokdagi console.log qatoriga qarang: parametr nomi qo'shtirnoq ichidami, tashqarisidami?", 'Посмотри на строку console.log в блоке: имя параметра в кавычках или без?', 'Look at the console.log line in the block: is the parameter name in quotes or not?')
      }
    ],
    hints: [
      L3('Chaqiradigan har bir qatordagi qavsga qarang: ichida nima bor?',
 'Посмотри в скобки каждого вызова: что в них лежит?',
 "Look inside each call's brackets: what's in them?"),
      L3("Har bir chaqirishda parametr qutisi yangidan paydo bo'ladi va qavsdagi qiymatni oladi. Qavs bo'sh bo'lsa, undefined. Qo'shtirnoqdagi nom esa oddiy matn.",
 'При каждом вызове коробка параметра появляется заново и берёт значение из скобок. Скобки пустые — undefined. Имя в кавычках — просто текст.',
 'On every call, the parameter box appears again and takes the value from the brackets. Empty brackets give undefined. A name in quotes is just text.'),
      L3("Chaqiradigan qatordagi qiymat sarlavhaning qavsiga tushadi. Blokda uni qo'shtirnoqsiz, nomi bilan olishadi.",
 'Значение из вызова попадает в скобки заголовка. В блоке его берут по имени, без кавычек.',
 "The value from the call lands in the header's brackets. The block takes it by name, without quotes.")
    ],
    right: [
      L3("To'ppa-to'g'ri!", 'В точку!', 'Spot on!'),
      L3('Topdingiz!', 'Точно!', 'You got it!'),
      L3('Xuddi shunday!', 'Именно!', 'Exactly!')
    ],
    ok: L3("Qoyil! Endi har bir chaqirishni alohida o'qiyapsiz: qavsda nima bo'lsa, qutiga shu tushadi.",
 'Здорово! Теперь ты читаешь каждый вызов отдельно: что в скобках, то и попадает в коробку.',
 'Nice! Now you read each call on its own: whatever is in the brackets is what lands in the box.')
  },
  s5: {
    eyebrow: L3("Funksiyani yig'ing", 'Собери функцию', 'Build the function'),
    ask: L3('Kartochkalarni tartib bilan bosing', 'Нажимай карточки по порядку', 'Tap the cards in order'),
    goal: L3("Kerak: har bir darajadan keyin «Daraja tugadi!» va o'z sovrini: oldin 20, keyin 50",
 'Нужно: после каждого уровня «Уровень пройден!» и свой приз: сначала 20, потом 50',
 'Goal: after each level, “Level complete!” and its own prize: first 20, then 50'),
    say: L3("Mana, eng qiziq joyi: endi funksiyani o'zingiz yig'asiz! Pastda chaqiradigan qatorlar tayyor, ularda har xil son bor. Tepadagi to'rtta qatorni kartochkalardan yig'ing. Faqat ehtiyot bo'ling: kartochkalardan uchtasi ortiqcha.",
 'А вот самое интересное: теперь функцию собираешь ты! Внизу вызовы уже готовы, в них разные числа. Собери из карточек четыре строки наверху. Только осторожно: три карточки лишние.',
 "Here's the best part: now you build the function yourself! The calls below are ready, with different numbers. Build the four lines at the top from the cards. Just be careful: three cards are extra."),
    msgs: {
      p1Body: L3("Shoshilmang! Oldin sarlavha keladi: function so'zi, nom va parametrli qavslar.",
 'Не спеши! Сначала идёт заголовок: слово function, имя и скобки с параметром.',
 'Not so fast! The header comes first: the word function, the name and brackets with a parameter.'),
      p1Close: L3('Yopuvchi jingalak qavs blokni yopadi, u eng oxirida turadi.',
 'Закрывающая фигурная скобка закрывает блок, она стоит в самом конце.',
 'The closing curly bracket closes the block; it goes at the very end.'),
      noParam: L3("Pastda bonus son bilan chaqirilyapti. Parametr bo'lmasa, bu son qayerga tushadi?",
 'Внизу bonus вызывают с числом. Без параметра куда это число попадёт?',
 'Below, bonus is called with a number. Without a parameter, where would that number go?'),
      valueInHead: L3('Sarlavhaning qavsiga son emas, quti nomi yoziladi. Sonlar pastdagi chaqiradigan qatorlarda turibdi, ular har xil.',
 'В скобки заголовка пишут не число, а имя коробки. Числа стоят в вызовах внизу, и они разные.',
 "The header's brackets get a box name, not a number. The numbers are in the calls below, and they're different."),
      quoted: L3("Qo'shtirnoqdagi amount oddiy so'z bo'lib qoladi: amount tanga chiqadi. Bizga quti kerak, u qo'shtirnoqsiz yoziladi.",
 'amount в кавычках — просто слово, выйдет «amount монет». Нужна коробка, а её пишут без кавычек.',
 "amount in quotes is just a word, so you'd get amount coins. We need the box, and it's written without quotes."),
      order: L3('«Kerak» kartochkasiga qarang: oldin «Daraja tugadi!» chiqadi.',
 'Посмотри на «Нужно»: сначала «Уровень пройден!».',
 'Check the Goal card: “Level complete!” comes first.'),
      early: L3("Hali erta: blokda ikkala qator ham bo'lishi kerak.", 'Рано: в блоке должны быть обе строки.', 'Too early: both lines need to be in the block.'),
      headClose: L3('Sarlavha allaqachon turibdi. Endi blokni yoping.',
 'Заголовок уже есть. Теперь закрой блок.',
 'The header is already there. Now close the block.'),
      headBody: L3('Sarlavha allaqachon turibdi. Endi blokning qatorlari keladi.',
 'Заголовок уже есть. Теперь строки блока.',
 "The header is already there. Now the block's lines.")
    },
    hints: [
      L3("Pastda bonus son bilan chaqirilyapti. Bu son tushishi uchun sarlavhaning qavsida nima bo'lishi kerak?",
 'Внизу bonus вызывают с числом. Что нужно в скобках заголовка, чтобы это число куда-то попало?',
 "Below, bonus is called with a number. What has to be in the header's brackets for that number to land somewhere?"),
      L3("Tartib: parametrli sarlavha, «Kerak» kartochkasidagi kabi blok qatorlari, yopuvchi jingalak qavs. Blokda parametr qo'shtirnoqsiz yoziladi.",
 'Порядок: заголовок с параметром, строки блока как в «Нужно», закрывающая фигурная скобка. В блоке параметр — без кавычек.',
 'The order: the header with a parameter, the block lines as on the Goal card, the closing curly bracket. In the block, the parameter has no quotes.'),
      L3('Namunaga qarang: funksiya boshqa, lekin tartibi xuddi shunday.',
 'Посмотри на образец: функция другая, а порядок тот же.',
 'Look at the example: a different function, but the same order.')
    ],
    hintLit: L3('Yonib turgan kartochkani bosing.', 'Нажми подсвеченную карточку.', 'Tap the highlighted card.'),
    litWhy: [
      L3("Oldin sarlavha keladi: function so'zi, bonus nomi va qavs ichida amount parametri.", 'Сначала заголовок: слово function, имя bonus и параметр amount в скобках.', 'The header comes first: the word function, the name bonus, and the amount parameter in brackets.'),
      L3("Blokda birinchi bo'lib «Daraja tugadi!» xabari chiqadi: «Kerak» kartochkasida ham u birinchi.", 'Первым в блоке выходит «Уровень пройден!» — на карточке «Нужно» он тоже первый.', "Level complete! comes out first in the block — it's first on the Goal card too."),
      L3("Keyin sovrin qatori keladi: amount qo'shtirnoqsiz turibdi, shuning uchun qutidagi son chiqadi.", 'Потом строка приза: amount без кавычек, поэтому выходит число из коробки.', 'Next is the prize line: amount has no quotes, so the number from the box comes out.'),
      L3("Oxirida yopuvchi jingalak qavs keladi: blok shu yerda tugaydi.", 'В конце — закрывающая фигурная скобка: здесь блок кончается.', 'Last comes the closing curly brace: this is where the block ends.')
    ],
    ok: L3("Mana, yig'ildi! Pastdagi ikkita chaqirish bitta funksiyadan ikki xil sovrin oldi: yigirma va ellik.",
 'Готово! Два вызова внизу получили от одной функции два разных приза: двадцать и пятьдесят.',
 'Done! The two calls below got two different prizes from one function: twenty and fifty.'),
    swap: L3("Endi qarang: oxirgi qatordagi sonni yuzga o'zgartiraman, xolos. Sovrin ham yuz tanga bo'ldi! Funksiyaning o'ziga tegmadim.",
 'А теперь смотри: меняю только число в последней строке, на сто. И приз стал сто монет! Саму функцию я не трогал.',
 "Now watch: I only change the number on the last line, to a hundred. And the prize became a hundred coins! I didn't touch the function itself.")
  },
  s6: {
    eyebrow: L3('Sandiqda nima bor?', 'Что в сундуке?', "What's in the chest?"),
    ask: L3('Pastda chaqirilgan funksiyani yarating', 'Создай функцию, которую вызывают внизу', "Create the function that's called below"),
    goal: L3('Kerak: «Sandiqda: kalit», keyin «Sandiqda: qilich»',
 'Нужно: «В сундуке: ключ», потом «В сундуке: меч»',
 'Goal: “In the chest: key”, then “In the chest: sword”'),
    ph: L3('sarlavha', 'заголовок', 'header'),
    say: L3("Funksiyani chaqirganda qavsga faqat son emas, matn ham qo'yish mumkin, lekin u qo'shtirnoq ichida yoziladi. Bu funksiya sandiq ichida nima borligini ko'rsatadi. Lekin birinchi qatordan sarlavha tushib qolibdi: uni yozing.",
 'В скобки вызова можно класть не только число, но и текст, только в кавычках. Эта функция показывает, что лежит в сундуке. Но из первой строки пропал заголовок: напиши его.',
 "You can put not just a number in a call's brackets, but text too, as long as it's in quotes. This function shows what's in the chest. But the header has gone missing from line one: write it."),
    msgs: {
      empty: L3("Bo'sh joyga funksiyaning sarlavhasini yozing.", 'Впиши в пропуск заголовок функции.', "Type the function's header into the gap."),
      semi: L3("Shoshilmang! Sarlavhadagi qavslardan keyin nuqtali vergul qo'yilmaydi: undan keyin darrov blok boshlanadi.",
 'Не спеши! После скобок заголовка точка с запятой не ставится: сразу идёт блок.',
 "Not so fast! No semicolon after the header's brackets: the block starts right after them."),
      brace: L3('Jingalak qavslar kodda allaqachon bor: faqat sarlavhani yozing.',
 'Фигурные скобки уже есть в коде: напиши только заголовок.',
 'The curly brackets are already in the code: write only the header.'),
      noKw: L3("function so'zisiz JavaScript bu yerda funksiya yaratilayotganini bilmaydi. Konsoldagi qizil xabar ham shu qatorni ko'rsatyapti.",
 'Без слова function JavaScript не знает, что здесь создают функцию. Красное сообщение в консоли тоже указывает на эту строку.',
 "Without the word function, JavaScript doesn't know a function is being created here. The red message in the console points to this line too."),
      kwTypo: L3("function so'zini harfma-harf tekshiring: uning hamma harflari kichik bo'ladi.",
 'Проверь слово function буква за буквой: в нём только маленькие буквы.',
 "Check the word function letter by letter: it's all small letters."),
      noParen: L3('Funksiya nomidan keyin qavslar kerak, ichida esa parametr.',
 'После имени функции нужны скобки, а в них параметр.',
 "After the function's name you need brackets, with a parameter inside."),
      noParam: L3("Blokda gift turibdi, sarlavhaning qavsi esa bo'sh. Funksiya gift qutisini qayerdan olsin?",
 'В блоке стоит gift, а скобки заголовка пустые. Откуда функции взять коробку gift?',
 "The block uses gift, but the header's brackets are empty. Where is the function supposed to get the gift box?"),
      valueInHead: L3('Sarlavhaning qavsiga qiymat emas, quti nomi yoziladi. Qiymatlar pastda, chaqiradigan qatorlarda turibdi.',
 'В скобки заголовка пишут имя коробки, а не значение. Значения стоят в вызовах внизу.',
 "The header's brackets get a box name, not a value. The values are in the calls below."),
      paramName: L3("Sarlavhadagi parametr nomi blokdagi nom bilan bir xil bo'lishi kerak. Ikkinchi qatorga qarang.",
 'Имя параметра в заголовке должно совпасть с именем в блоке. Посмотри на вторую строку.',
 'The parameter name in the header must match the name in the block. Look at line two.'),
      name: L3("Pastda chest funksiyasi chaqirilyapti. Sarlavhadagi nom ham harfma-harf shunday bo'lsin.",
 'Внизу вызывают функцию chest. Имя в заголовке должно совпасть буква в букву.',
 'Below, the function chest is called. The name in the header must match letter for letter.'),
      syntax: L3('Konsolda qizil xabar chiqdi: JavaScript sarlavhani tushunmadi. Tartibni tekshiring: function, nom, qavs ichida parametr.',
 'В консоли красное сообщение: JavaScript не понял заголовок. Проверь порядок: function, имя, параметр в скобках.',
 "There's a red message in the console: JavaScript didn't understand the header. Check the order: function, name, parameter in brackets."),
      other: L3('Konsolda boshqa narsa chiqdi. «Kerak» kartochkasi bilan solishtiring.',
 'В консоли вышло другое. Сравни с «Нужно».',
 'Something else came out. Compare it with the Goal card.')
    },
    hints: [
      L3("Blokka qarang: u yerda qo'shtirnoqsiz qaysi nom turibdi? Pastda funksiya qanday nom bilan chaqirilyapti?",
 'Посмотри на блок: какое имя стоит там без кавычек? А как зовут функцию в вызовах?',
 'Look at the block: which name sits there without quotes? And what is the function called in the calls?'),
      L3("Sarlavha: function so'zi, funksiyaning nomi, qavs ichida esa blokdagi parametr nomi.",
 'Заголовок: слово function, имя функции, а в скобках — имя параметра из блока.',
 "The header: the word function, the function's name, and the parameter name from the block in brackets."),
      L3('Namunaga qarang: funksiya boshqa, lekin shakli xuddi shunday.',
 'Посмотри на образец: функция другая, а вид тот же.',
 'Look at the example: a different function, but the same shape.')
    ],
    ok: L3("Ajoyib! Sandiq kalitni ham, qilichni ham ko'rsatdi. Qavsdagi matn gift qutisiga xuddi son kabi tushdi.",
 'Отлично! Сундук показал и ключ, и меч. Текст из скобок попал в коробку gift так же, как число.',
 'Excellent! The chest showed both the key and the sword. The text from the brackets landed in the gift box just like a number.')
  },
  s7: {
    eyebrow: L3('Ikkita parametr', 'Два параметра', 'Two parameters'),
    ask: L3('Kuzatib turing: qaysi son qaysi qutiga tushadi?',
 'Следи: какое число в какую коробку попадёт?',
 'Keep watching: which number goes into which box?'),
    askDone: L3('Qiymatlar tartib bilan tushadi', 'Значения раздаются по порядку', 'Values are handed out in order'),
    say: L3("Sovrin faqat tanga bo'lishi shart emas. Yulduz ham bersak-chi? Buning uchun funksiyaga ikkita son kerak. Kuzatib turing.",
 'Приз не обязательно только монеты. А если дать ещё и звёзды? Для этого функции нужны два числа. Следи.',
 "A prize doesn't have to be just coins. What if we give stars too? For that the function needs two numbers. Keep watching."),
    steps: [
      L3("Parametr ikkita ham bo'lishi mumkin, ular vergul bilan ajratiladi. Chaqiradigan qatorda ham ikkita qiymat bor, ular ham vergul bilan ajratilgan. Ranglarga qarang: birinchi qiymat birinchi qutiga, ikkinchisi ikkinchi qutiga tushdi.",
 'Параметров может быть два, их разделяет запятая. И в вызове два значения, тоже через запятую. Смотри на цвета: первое значение попало в первую коробку, второе — во вторую.',
 'There can be two parameters, separated by a comma. The call has two values too, also with a comma. Look at the colours: the first value went into the first box, the second into the second.'),
      L3("Ellik tanga va besh yulduz chiqdi, xuddi xohlagandek.", 'Вышло пятьдесят монет и пять звёзд, как и хотели.', 'Out came fifty coins and five stars, just as we wanted.'),
      L3("Endi men sonlarning o'rnini almashtirdim. Besh coins qutisiga tushdi, chunki u birinchi turibdi. JavaScript besh soni yulduzlarga ko'proq mos, deb o'ylamaydi.",
 'А теперь я поменял числа местами. Пять ушло в coins, потому что стоит первым. JavaScript не думает, что пять больше похоже на звёзды.',
 "Now I've swapped the numbers. Five went into coins, because it comes first. JavaScript doesn't think five looks more like stars."),
      L3("Besh tanga va ellik yulduz chiqdi. Demak, JavaScript ma'noga qaramaydi, tartibga qaraydi: qiymatlar tartib bilan tushadi.",
 'Вышло пять монет и пятьдесят звёзд. Значит, JavaScript смотрит не на смысл, а на порядок: значения раздаются по порядку.',
 "Five coins and fifty stars came out. So JavaScript doesn't look at meaning, it looks at order: values are handed out in order.")
    ],
    help: [
      L3('Ranglarga qarang: chaqiradigan qatordagi qaysi son qaysi qutiga tushdi?',
 'Смотри на цвета: какое число из вызова в какую коробку попало?',
 'Look at the colours: which number from the call went into which box?'),
      L3('Bir nechta parametr vergul bilan yoziladi. Chaqiradigan qatordagi qiymatlar tartib bilan tushadi: birinchisi birinchi parametrga, ikkinchisi ikkinchisiga.',
 'Несколько параметров пишут через запятую. Значения из вызова раздаются по порядку: первое — первому параметру, второе — второму.',
 "Several parameters are written with commas. The call's values are handed out in order: the first to the first parameter, the second to the second."),
      L3("Hayotda ham shunday: «uchinchi uy, o'ninchi xonadon» va «o'ninchi uy, uchinchi xonadon». Sonlar bir xil, lekin eshik butunlay boshqa.",
 'В жизни так же: «третий дом, квартира десять» и «десятый дом, квартира три». Числа те же, а дверь совсем другая.',
 'Same in life: “house three, flat ten” and “house ten, flat three”. Same numbers, but a completely different door.')
    ]
  },
  s8: {
    eyebrow: L3('Kodni tuzating', 'Почини код', 'Fix the code'),
    ask: L3('Buzuq qatorni bosing, keyin tuzatishni tanlang', 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix'),
    askFix: L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix'),
    say: L3("Voy, ikkinchi darajadan keyin sovrin undefined bo'lib qoldi! Konsolda qizil xabar ham yo'q. Buzuq qatorni toping-da, to'g'ri tuzatishni tanlang.",
 'Ой, после второго уровня приз — undefined! А красного сообщения нет. Найди сломанную строку и выбери верное исправление.',
 "Oops, after level two the prize is undefined! And there's no red message. Find the broken line and pick the right fix."),
    r2say: L3("Endi konsol qizarib ketdi. Qizil xabarni o'qing: u qaysi qatorni ko'rsatyapti?",
 'Теперь консоль покраснела. Прочитай красное сообщение: какую строку оно называет?',
 'Now the console has turned red. Read the red message: which line does it point to?'),
    r3say: L3("Oxirgi kodda men prize funksiyasini chaqirdim, lekin tanga bilan yulduz almashib qolibdi. Funksiyani o'zgartirmaymiz: uni boshqa darajalar ham chaqiradi. Qavsga qiymatlarni o'zingiz yozing: ellik tanga va besh yulduz chiqsin.", 'В последнем коде я вызвал prize, а монеты и звёзды перепутались. Функцию не меняем: её вызывают и другие уровни. Впиши значения в скобки сам, чтобы вышло пятьдесят монет и пять звёзд.', "In the last code I called prize, but the coins and stars got mixed up. We're not changing the function: other levels call it too. Type the values into the brackets yourself so you get fifty coins and five stars."),
    rounds: [
      {
        goal: L3('Kerak: ikkinchi darajadan keyin «50 tanga»', 'Нужно: после второго уровня «50 монет»', 'Goal: “50 coins” after level two'),
        why: L3("Qavs bo'sh edi, shuning uchun amount qutisiga undefined tushdi. Har bir chaqirishda funksiyaga son berish kerak.",
 'Скобки были пустые, поэтому в коробку amount попало undefined. Число нужно давать при каждом вызове.',
 'The brackets were empty, so undefined landed in the amount box. You have to give the function a number on every call.'),
        fixNo: {
          nameOut: L3("Konsol qizardi: amount funksiya ichidagi quti, tashqarida u yo'q. Qavsga sonning o'zi kerak.",
 'Консоль покраснела: amount — коробка внутри функции, снаружи её нет. В вызов нужно само число.',
 "The console turned red: amount is a box inside the function; outside it doesn't exist. The call needs the number itself."),
          decl: L3("Konsol qizardi va hech narsa chiqmadi: function so'zi yangi funksiya yaratadi, uni chaqirmaydi.",
 'Консоль покраснела, и не вышло ничего: слово function создаёт новую функцию, а не вызывает её.',
 "The console turned red and nothing came out: the word function creates a new function; it doesn't call one.")
        },
        wrongLine5: L3("Bu chaqirish joyida: yigirma tanga to'g'ri chiqdi.",
 'Этот вызов в порядке: двадцать монет вышли как надо.',
 'This call is fine: twenty coins came out right.'),
        hint1: L3("Qaysi darajadan keyin sovrin g'alati chiqdi? Uni qaysi qator chaqirdi?",
 'После какого уровня странный приз? Какая строка его вызвала?',
 'After which level is the prize strange? Which line called it?'),
        hint2: L3('Shu qatordagi qavsga qarang: amount qutisi nima oldi?',
 'Посмотри в скобки этого вызова: что получила коробка amount?',
 "Look inside that call's brackets: what did the amount box get?"),
        fnOk: L3("Funksiya joyida: birinchi sovrin to'g'ri chiqdi. Muammo uni chaqiradigan joyda ekan.",
 'Функция в порядке: первый приз вышел верно. Поломка там, где её вызывают.',
 "The function is fine: the first prize came out right. The bug is where it's called."),
        wrong: L3("Bu qator joyida. Konsolga qarang: qaysi darajadan keyin sovrin g'alati chiqdi?",
 'Эта строка в порядке. Посмотри на консоль: после какого уровня странный приз?',
 'This line is fine. Look at the console: after which level is the prize strange?')
      },
      {
        why: L3("Blokdagi nom parametr bilan harfma-harf bir xil bo'lishi kerak. Bu yerda bitta harf tushib qolgan edi.",
 'Имя в блоке должно совпасть с параметром буква в букву. Здесь не хватало одной буквы.',
 'The name in the block must match the parameter letter for letter. One letter was missing here.'),
        fixNo: {
          quote: L3("Konsol endi qizarmadi, lekin tanga o'rniga so'z chiqdi: qo'shtirnoq ichida quti emas, oddiy matn turadi.",
 'Консоль больше не красная, но вместо числа вышло слово: в кавычках не коробка, а просто текст.',
 "The console isn't red anymore, but a word came out instead of a number: in quotes it's plain text, not the box."),
          fixed: L3("Ikkala safar ham yigirma tanga chiqdi: son blokka yozib qo'yildi, parametr endi ishlamayapti.",
 'Оба раза вышло двадцать монет: число вписано прямо в блок, и параметр больше не работает.',
 "Twenty coins came out both times: the number is written into the block, so the parameter doesn't do anything now.")
        },
        callLine: L3("Qizil xabar chaqiradigan qatorni emas, ikkinchi qatorni ko'rsatyapti: buzilish blok ichida. Chaqiradigan qator faqat funksiyani ishga tushirdi.",
 'Красное сообщение называет не вызов, а вторую строку: поломка внутри блока. Вызов только запустил функцию.',
 'The red message points to line two, not the call: the bug is inside the block. The call only started the function.'),
        headOk: L3('Sarlavha joyida: parametr turibdi. Uni blokdagi nom bilan solishtiring.',
 'Заголовок в порядке: параметр на месте. Сравни его с именем в блоке.',
 'The header is fine: the parameter is there. Compare it with the name in the block.'),
        hint1: L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?'),
        hint2: L3('Blokdagi nomni sarlavhadagi parametr bilan harfma-harf solishtiring.',
 'Сравни имя в блоке с параметром в заголовке буква в букву.',
 'Compare the name in the block with the parameter in the header, letter for letter.'),
        belowRt: L3("Bu qatorga navbat kelmadi: JavaScript ikkinchi qatordagi xatoda to'xtab qoldi.",
 'Эта строка не выполнилась: JavaScript остановился на ошибке во второй строке.',
 'This line never got its turn: JavaScript stopped at the error on line two.'),
        wrong: L3("Bu qator faqat blokni yopadi. Qizil xabar qaysi qatorni ko'rsatyapti?",
 'Эта строка только закрывает блок. Какую строку называет красное сообщение?',
 'This line only closes the block. Which line does the red message point to?')
      },
      {
        goal: L3('Kerak: «50 tanga» va «5 yulduz»', 'Нужно: «50 монет» и «5 звёзд»', 'Goal: “50 coins” and “5 stars”'),
        task: L3("Qavsga ikki qiymat yozing: 50 tanga va 5 yulduz", 'Впиши в скобки: 50 монет и 5 звёзд', 'Fill the brackets: 50 coins and 5 stars'),
        why: L3("Endi ellik coins qutisiga, besh esa stars qutisiga tushdi. Qiymatlar parametrlarga tartib bilan tushadi: JavaScript ma'noga emas, o'ringa qaraydi.", 'Теперь пятьдесят попало в coins, а пять — в stars. Значения встают в параметры по порядку: JavaScript смотрит не на смысл, а на место.', "Now fifty went into coins and five into stars. Values fill the parameters in order: JavaScript looks at position, not meaning."),
        msgs: {
          empty: L3("Qavsga ikkita qiymat yozing.", 'Впиши в скобки два значения.', 'Type two values into the brackets.'),
          words: L3("Qavsga faqat sonlar yoziladi. tanga va yulduz so'zlarini funksiya o'zi qo'shadi.", 'Пиши только числа: слова «монет» и «звёзд» функция допишет сама.', 'Only numbers go in the brackets: the function adds the words for coins and stars itself.'),
          cyr: L3("Kodda rus harflari bor. Qavsga raqamlar bilan sonlarni yozing.", 'В коде есть русские буквы. Впиши в скобки числа цифрами.', 'There are Russian letters in the code. Type the numbers as digits.'),
          assign: L3("Chaqiradigan qatordagi qavsda tenglik belgisi bo'lmaydi: u yerga faqat qiymatlar yoziladi.", 'В скобках вызова знака равно не бывает: туда пишут только значения.', "There's no equals sign in a call's brackets: only values go there."),
          nameOut: L3("coins va stars parametrlarning nomi: ular faqat funksiya ichida yashaydi. Chaqirganda qiymatlarning o'zi kerak.", 'coins и stars — имена параметров: они живут только внутри функции. При вызове нужны сами значения.', 'coins and stars are parameter names: they only live inside the function. A call needs the values themselves.'),
          comma: L3("Konsol qizardi: qiymatlar o'rtasida vergul kerak. Vergulsiz JavaScript chaqirishni tushunmaydi.", 'Консоль покраснела: между значениями нужна запятая. Без неё JavaScript не понимает вызов.', "The console turned red: you need a comma between the values. Without it, JavaScript doesn't understand the call."),
          syntax: L3("Konsolda qizil xabar chiqdi: JavaScript qavsdagi narsani tushunmadi. Qavsga ikkita son yozing, o'rtasiga vergul qo'ying.", 'В консоли красное сообщение: JavaScript не понял, что в скобках. Впиши два числа через запятую.', "There's a red message in the console: JavaScript didn't understand what's in the brackets. Type two numbers with a comma between them."),
          swap: L3("Tanga beshta, yulduz ellikta chiqdi: birinchi qiymat coins qutisiga tushdi, u yerga esa ellik kerak. Tartib muhim.", 'Монет пять, звёзд пятьдесят: первое значение попало в coins, а туда нужно пятьдесят. Порядок важен.', 'Five coins and fifty stars: the first value went into coins, but coins needs fifty. Order matters.'),
          one: L3("Yulduz o'rniga undefined chiqdi: ikkinchi qiymat berilmadi, stars qutisiga hech narsa tushmadi.", 'Вместо звёзд undefined: второе значение не дали, в коробку stars ничего не попало.', 'It says undefined instead of stars: no second value was given, so nothing landed in the stars box.'),
          extra: L3("Natija to'g'ri chiqdi, lekin bitta qiymat ortiqcha. Parametr ikkita, demak qiymat ham ikkita bo'ladi: ortiqchasini funksiya hech qayerga qo'ymaydi.", 'Результат верный, но одно значение лишнее. Параметров два, значит, и значений два: лишнее функции некуда положить.', "The result is right, but there's one value too many. Two parameters means two values: the function has nowhere to put the extra one."),
          num: L3("Boshqa sonlar chiqdi. «Kerak» kartochkasiga qarang: ellik tanga va besh yulduz.", 'Вышли другие числа. Посмотри на «Нужно»: пятьдесят монет и пять звёзд.', 'Different numbers came out. Check the Goal card: fifty coins and five stars.')
        },
        hint1: L3("Sarlavhaga qarang: qaysi parametr birinchi turibdi?", 'Посмотри на заголовок: какой параметр стоит первым?', 'Look at the header: which parameter comes first?'),
        hint2: L3("Birinchi qiymat birinchi parametrga, ikkinchisi ikkinchisiga tushadi.", 'Первое значение попадает в первый параметр, второе — во второй.', 'The first value goes into the first parameter, the second into the second.'),
        hint3: L3("Boshqa funksiyadan misol: bag funksiyasining parametrlari o'yinchoq va konfet. Ikki va to'qqiz bilan chaqirsak, ikkita o'yinchoq va to'qqizta konfet chiqadi.", 'Пример с другой функцией: у bag параметры — игрушки и конфеты. Вызов с двумя и девятью даёт две игрушки и девять конфет.', 'An example with another function: bag has the parameters toys and candies. Calling it with two and nine gives two toys and nine candies.'),
        example: 'bag(2, 9);'
      }
    ],
    hint3Line: L3('Yonib turgan qatorni bosing.', 'Нажми подсвеченную строку.', 'Tap the highlighted line.'),
    hint3: L3('Yonib turgan tuzatishni tanlang.', 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'),
    right: [
      L3("Ana, o'sha qator!", 'Вот она!', 'There it is!'),
      L3('Qoyil!', 'Здорово!', 'Nice!'),
      L3("To'g'ri!", 'Верно!', 'Right!')
    ],
    ok: L3("Ofarin! Bo'sh qavs, harfi tushib qolgan nom, o'rni almashgan sonlar: uchalasini ham topdingiz.",
 'Блестяще! Пустые скобки, имя без буквы, переставленные числа: все три поломки найдены.',
 'Sharp eyes! Empty brackets, a name missing a letter, swapped numbers: you found all three.')
  },
  s9: {
    eyebrow: L3("O'z funksiyangiz", 'Своя функция', 'Your own function'),
    ask: L3("Uchta bo'sh joyni to'ldiring va ishga tushiring", 'Заполни три пропуска и запусти', 'Fill the three gaps and run'),
    ph1: L3('parametr', 'параметр', 'parameter'),
    ph2: L3('parametr', 'параметр', 'parameter'),
    ph3: L3('chaqirish', 'вызов', 'call'),
    say: L3("Endi siz o'yin dasturchisisiz! Tepadan sovrin turini tanlang: olmos, medal yoki kalit. Keyin funksiyaga parametr bering va uni har xil qiymat bilan ikki marta chaqiring. Funksiya sizniki: parametr nomini o'zingiz o'ylab toping.",
 'Теперь ты программист игры! Выбери сверху вид награды: алмазы, медали или ключи. Потом дай функции параметр и вызови её два раза с разными значениями. Функция твоя: имя параметра придумай сам.',
 "Now you're the game's programmer! Pick a reward at the top: gems, medals or keys. Then give the function a parameter and call it twice with different values. The function is yours: make up the parameter name."),
    checklist: [
      L3("O'z parametr nomingiz: lotin harflarida, bo'sh joysiz",
 'Своё имя параметра: латиницей, без пробелов',
 'Your own parameter name: Latin letters, no spaces'),
      L3("Blokda xuddi shu nom, qo'shtirnoqsiz", 'В блоке то же имя, без кавычек', 'The same name in the block, without quotes'),
      L3('Ikki marta chaqirilgan, har xil qiymat bilan: konsolda turli qatorlar',
 'Вызвана два раза, с разными значениями: в консоли разные строки',
 'Called twice, with different values: different lines in the console'),
      L3("Konsolda qizil xabar ham, undefined ham yo'q", 'В консоли нет ни красной ошибки, ни undefined', 'No red error and no undefined in the console')
    ],
    msgs: {
      empty1: L3("Birinchi bo'sh joyga parametr nomini yozing.", 'Впиши имя параметра в первый пропуск.', 'Type a parameter name into the first gap.'),
      empty2: L3("Ikkinchi bo'sh joyga blokda o'sha nomni yozing.",
 'Впиши то же имя во второй пропуск, в блоке.',
 'Type the same name into the second gap, in the block.'),
      empty3: L3("Pastki bo'sh joyga funksiyani chaqiradigan kod yozing.", 'Впиши вызовы в нижний пропуск.', 'Type the calls into the bottom gap.'),
      badName: L3("Parametr nomi bitta so'z bo'ladi: lotin harflarida, bo'sh joysiz va raqam bilan boshlanmaydi. let, if, function kabi so'zlar ham to'g'ri kelmaydi.",
 'Имя параметра — одно слово латиницей, без пробелов и не с цифры. Слова вроде let, if, function тоже не подходят.',
 "A parameter name is one word in Latin letters, with no spaces, not starting with a digit. Words like let, if and function won't work either."),
      quoted: L3("Qo'shtirnoq ichida oddiy matn bo'ladi. Bizga parametr qutisi kerak: uni qo'shtirnoqsiz yozing.",
 'В кавычках — просто текст. Нужна коробка параметра: пиши её без кавычек.',
 'Anything in quotes is plain text. We need the parameter box: write it without quotes.'),
      mismatch: L3('Blokdagi nom sarlavhadagi parametr bilan bir xil emas. Ikkalasini harfma-harf solishtiring.',
 'Имя в блоке не совпадает с параметром в заголовке. Сравни их буква в букву.',
 "The name in the block doesn't match the parameter in the header. Compare them letter for letter."),
      decl: L3('Funksiya tepada allaqachon yaratilgan. Pastda uni faqat chaqiring.',
 'Функция уже создана наверху. Внизу её нужно только вызвать.',
 'The function is already created up top. Below, just call it.'),
      noParens: L3("Qarang: konsol bo'sh. Pastda nom qavssiz turibdi: nomdan keyin qavs, ichida esa qiymat bo'lishi kerak.",
 'Смотри: консоль пустая. Внизу имя без скобок: после имени нужны скобки, а в них значение.',
 'Look: the console is empty. The name below has no brackets: after the name you need brackets with a value inside.'),
      fnName: L3('Funksiyani birinchi qatordagi nom bilan chaqiring.',
 'Вызывай функцию тем именем, что в первой строке.',
 'Call the function by the name in line one.'),
      nameOut: L3("Parametr funksiya ichidagi quti, tashqarida u yo'q. Qavsga qiymatning o'zini yozing.",
 'Параметр — коробка внутри функции, снаружи её нет. В скобки вызова пиши само значение.',
 "The parameter is a box inside the function; outside it doesn't exist. Put the value itself in the call's brackets."),
      sep: L3("Ikkala chaqirishning o'rtasiga nuqtali vergul kerak.",
 'Между двумя вызовами нужна точка с запятой.',
 'You need a semicolon between the two calls.'),
      syntax: L3("Konsolda qizil xabar chiqdi: JavaScript kodni tushunmadi. Har bir bo'sh joyni tekshiring.",
 'В консоли красное сообщение: JavaScript не понял код. Проверь каждый пропуск.',
 "There's a red message in the console: JavaScript didn't understand the code. Check each gap."),
      noArg: L3("Qarang: undefined chiqdi. Qaysidir chaqirishda qavs bo'sh qolgan.",
 'Смотри: вышло undefined. В одном из вызовов скобки пустые.',
 'Look: undefined came out. One of the calls has empty brackets.'),
      once: L3('Funksiya bir marta chaqirildi. Uni boshqa qiymat bilan yana bir marta chaqiring.',
 'Функцию вызвали один раз. Вызови её ещё раз, с другим значением.',
 'The function was called once. Call it once more with a different value.'),
      sameVal: L3('Ikkala safar ham bir xil narsa chiqdi. Ikkala chaqirishga har xil qiymat bering.',
 'Оба раза вышло одно и то же. Дай вызовам разные значения.',
 'The same thing came out both times. Give the calls different values.'),
      halfParens: L3('Funksiya bir marta ishladi: pastdagi ikkinchi nom qavssiz turibdi, qavssiz funksiya chaqirilmaydi.',
 'Функция сработала один раз: второе имя внизу стоит без скобок, а без скобок функция не вызывается.',
 "The function ran once: the second name below has no brackets, and without them the function isn't called."),
      noUse: L3("Blokda parametr yo'q, shuning uchun har safar bir xil narsa chiqyapti. Ikkinchi bo'sh joyga parametr nomini yozing.",
 'В блоке нет параметра, поэтому каждый раз выходит одно и то же. Во второй пропуск впиши имя параметра.',
 "The parameter isn't in the block, so the same thing comes out every time. Type the parameter name into the second gap."),
      noBox: L3("Bunday quti yo'q. Qavsga qiymatning o'zini yozing: son yoki qo'shtirnoqdagi matn.",
 'Такой коробки нет. В скобки впиши само значение: число или текст в кавычках.',
 "There's no such box. Put the value itself in the brackets: a number or text in quotes."),
      prefix: L3("Bu yozuv kodda allaqachon bor. Ikkinchi bo'sh joyga faqat parametr nomini yozing.",
 'Эта надпись уже есть в коде. Во второй пропуск впиши только имя параметра.',
 'That label is already in the code. Type only the parameter name into the second gap.'),
      none: L3("Funksiyangiz hali bir marta ham chaqirilmadi: blokdagi xabar konsolda yo'q.",
 'Функцию ещё ни разу не вызвали: сообщения из блока в консоли нет.',
 "Your function hasn't been called even once: the block's message isn't in the console."),
      log: L3("Bu yozuvni console.log o'zi chiqardi, funksiyangiz esa ishga tushmadi. Uni chaqiring, kamida ikki marta.", 'Эту строку вывел сам console.log, а твоя функция не сработала. Вызови её — хотя бы два раза.', "console.log printed that by itself, and your function didn't run. Call it, at least twice."),
      logCall: L3("Funksiyangiz konsolga o'zi yozadi. Uni console.log ichiga qo'ymang, shunchaki nomi va qavs ichidagi qiymat bilan chaqiring. Aks holda konsolda ortiqcha undefined chiqadi.", 'Твоя функция сама пишет в консоль. Не оборачивай её в console.log — вызывай просто: имя и значение в скобках. Иначе в консоли выйдет лишнее undefined.', "Your function writes to the console by itself. Don't wrap it in console.log — just call it: the name and a value in brackets. Otherwise an extra undefined shows up in the console.")
    },
    hints: [
      L3("Sovrin qutisiga nom o'ylab toping. Keyin shu nomni blokka qo'ying, pastda esa funksiyani har xil son bilan chaqiring.",
 'Придумай имя коробки для награды. Потом поставь это же имя в блок, а внизу вызови функцию с разными числами.',
 'Think of a name for the reward box. Then put that same name in the block, and below, call the function with different numbers.'),
      L3("Parametr sarlavhaning qavsida turadi, blokda esa o'sha nom qo'shtirnoqsiz yoziladi. Chaqirishda funksiya nomi va qavs ichida son bo'ladi. Ikkala chaqirishning o'rtasiga nuqtali vergul qo'yiladi.",
 'Параметр стоит в скобках заголовка, а в блоке то же имя пишется без кавычек. В вызове — имя функции и число в скобках. Между двумя вызовами ставится точка с запятой.',
 "The parameter goes in the header's brackets; in the block, the same name is written without quotes. A call has the function's name and a number in brackets. A semicolon goes between the two calls."),
      L3("Namunaga qarang: hearts funksiyasida parametr bor va u ikki marta chaqirilgan. O'zingiznikini tanlagan funksiyangiz bilan yozing.",
 'Посмотри на образец: у функции hearts есть параметр, и её вызвали два раза. Свою напиши для выбранной функции.',
 'Look at the example: the hearts function has a parameter and is called twice. Write yours for the function you picked.')
    ],
    ok: L3("Ana, o'yinda yangi sovrinlar bor! Funksiyangiz har safar boshqa sovrin berdi. Bitta funksiya hamma darajalarga yetadi!",
 'Вот и новые награды в игре! Твоя функция каждый раз давала другую награду. Одной функции хватает на все уровни!',
 'Look, new rewards in the game! Your function gave a different reward each time. One function is enough for every level!')
  },
  e1: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    ask: L3('Funksiya parametrlari', 'Параметры функции', 'Function parameters'),
    say: [
      { k: 'riddle', text: L3("Esingizdami, men funksiya birinchi sonni butunlay eslab qoladi, degandim? Yana adashibman! Har bir chaqirishda parametr qutisi yangidan paydo bo'ladi va qavsdagi qiymatni oladi.",
 'Помнишь, я думал, что функция запомнит первое число навсегда? И снова ошибся! При каждом вызове коробка параметра появляется заново и берёт значение из скобок.',
 'Remember when I thought the function would remember the first number forever? Wrong yet again! On every call, the parameter box appears again and takes the value from the brackets.') },
      { k: 'param', text: L3("Funksiyaning sarlavhasida, qavs ichida parametr turadi. Bu quti, uning nomini o'zimiz tanlaymiz.",
 'В заголовке функции, в скобках, стоит параметр. Это коробка, и имя ей мы выбираем сами.',
 "In the function's header, in brackets, sits the parameter. It's a box, and we choose its name ourselves.") },
      { k: 'value', text: L3("Chaqiradigan qatordagi qavsga qiymat qo'yamiz: son yoki qo'shtirnoqdagi matn. U parametr qutisiga tushadi, blokda esa uni nomi bilan, qo'shtirnoqsiz olamiz.",
 'В скобки вызова ставим значение: число или текст в кавычках. Оно попадает в коробку параметра, а в блоке мы берём его по имени, без кавычек.',
 "In the call's brackets we put a value: a number or text in quotes. It lands in the parameter box, and in the block we take it by name, without quotes.") },
      { k: 'fresh', text: L3("Har bir chaqirishda quti yangidan paydo bo'ladi. Qavs bo'sh bo'lsa, uning qiymati undefined bo'ladi.",
 'При каждом вызове коробка появляется заново. Если скобки пустые, её значение — undefined.',
 'On every call, the box appears again. If the brackets are empty, its value is undefined.') },
      { k: 'order', text: L3("Parametr bir nechta bo'lsa, ular vergul bilan yoziladi. JavaScript ma'noga qaramaydi, tartibga qaraydi: birinchi qiymat birinchi parametrga tushadi.",
 'Если параметров несколько, их пишут через запятую. JavaScript смотрит не на смысл, а на порядок: первое значение попадает в первый параметр.',
 "If there are several parameters, they're written with commas. JavaScript doesn't look at meaning, it looks at order: the first value goes into the first parameter.") },
      { k: 'own', text: L3("Mana, sizning funksiyangiz: har bir chaqirishda qutiga o'z qiymati tushyapti.",
 'Вот твоя функция: при каждом вызове в коробку попадает своё значение.',
 "Here's your function: on every call, its own value lands in the box.") },
      { k: null, text: L3('Hozircha funksiyamiz faqat konsolga yozadi. U, masalan, xarid narxini hisoblab, javobni dasturga qaytarib bersa-chi? Bu haqda keyingi darsda gaplashamiz!',
 'Пока наша функция только пишет в консоль. А если бы она, например, посчитала цену покупки и отдала ответ обратно в программу? Об этом — на следующем уроке!',
 "For now our function only writes to the console. What if it could, say, work out the price of a purchase and hand the answer back to the program? That's coming up next lesson!") }
    ],
    roles: {
      param: L3('function nom(parametr): sarlavhada quti nomi',
 'function имя(параметр): в заголовке имя коробки',
 'function name(parameter): the box name is in the header'),
      value: L3('nom(30): qiymat parametrga tushadi', 'имя(30): значение попадает в параметр', 'name(30): the value lands in the parameter'),
      fresh: L3("Har chaqirishda yangi quti. Qavs bo'sh bo'lsa, undefined",
 'Каждый вызов — новая коробка. Пустые скобки — undefined',
 'Every call, a new box. Empty brackets: undefined'),
      order: L3('Bir nechta parametr: vergul bilan, tartib bilan', 'Несколько параметров: через запятую, по порядку', 'Several parameters: commas, in order')
    }
  }
};

/*@L2_HELPERS@*/
// Какие поля текстов озвучиваются (как в уроках 11–13; новые поля текста — добавить сюда).
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, msgs: 1, ok: 1, right: 1, no: 1, why: 1, fixNo: 1, hint1: 1, hint2: 1, hint3: 1, hint3Line: 1,
  two: 1, riddle: 1, wrong: 1, wrongLine5: 1, belowRt: 1, fnOk: 1, r2say: 1, r3say: 1, hintLit: 1, litWhy: 1, swap: 1, callLine: 1, headOk: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { goal: 1, task: 1, example: 1, ph: 1 } });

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
/*@FILE:j8.data.jsx@*/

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
/*@FILE:j8.css@*/
/*@FILE:../js1/jfix.css@*/
/*@FILE:../js1/jzones.css@*/
`;

export default function JsFunkcii2(props) {
  return <JssLesson props={props} screens={SCREENS} meta={META} artifact={lessonArtifact} />;
}
