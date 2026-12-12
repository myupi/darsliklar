// =============================================================================
// КУРС «JAVASCRIPT» · Урок 3 — «Типы данных» (26.11.2026, заказчик: «делай следующий урок js»).
// Облик «Редактор», как уроки 1–2. Дети 11–14, проходят сами. Страницы в браузере нет (до DOM): «Память» и консоль.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/js3/build.mjs → lessons/javascript/03-tipy-dannyh.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 3 · «Типы данных» · модуль js-m1 =====
//
// ЗАМЫСЕЛ. Коди сохраняет игру «Kodi Run»: имя героя, монеты, есть ли ключ — три вида данных: string (текст в кавычках),
// number (число, считается), boolean (true / false). В «Памяти» коробки окрашены по типу; typeof называет тип.
// Загадка: Коди уверен, что "10" плюс 5 — пятнадцать; разгадка — текст и число склеиваются: 105.
// Дуга (02.12.2026, по методическому разбору): крючок «какая коробка с числом?» → показы string, number, boolean →
// какой тип → положи в коробки текст, число, «да» → показ typeof → что скажет typeof → строка целиком → показ «плюс» →
// что в консоли → исправь 5010 → сложит или склеит → где склеилось → собери сообщение → своё сохранение → верно или нет → вывод.
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'js-03-tipy-dannyh',
  module: 'js-m1',
  lessonTitle: {
    uz: "3-dars. Ma'lumot turlari",
    ru: 'Урок 3. Типы данных',
    en: 'Lesson 3. Data types'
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

const UI = {
  check: L3('Tekshirish', 'Проверить', 'Check'),
  run: L3('Ishga tushirish', 'Запустить', 'Run'),
  save: L3("O'yinni saqlash", 'Сохранить игру', 'Save the game'),
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  yes: L3("To'g'ri", 'Верно', 'True'),
  no: L3("Noto'g'ri", 'Неверно', 'False'),
  err: L3('Xato', 'Ошибка', 'Error'),
  mem: L3('Xotira', 'Память', 'Memory'),
  memEmpty: L3("Hozircha quti yo'q", 'Пока нет ни одной коробки', 'No boxes yet'),
  conEmpty: L3("Konsol hozircha bo'sh", 'Консоль пока пуста', 'The console is empty for now'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3('Operatorlar', 'Операторы', 'Operators'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  types: { string: L3('matn', 'текст', 'text'), number: L3('son', 'число', 'number'), boolean: L3("ha / yo'q", 'да / нет', 'yes / no') }
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, ok, msgs, hints, help, why, right, wrong …; печатаются: eyebrow, ask, q, code, opts, v.
// ─────────────────────────────────────────────────────────────────────────────
// Похвалы раундов — чередуются (rightOf в экранах).
const RIGHT4 = [L3("To'g'ri!", 'Верно!', 'Right!'), L3('Xuddi shunday!', 'Точно!', 'Exactly!'), L3("Zo'r!", 'Здорово!', 'Nice!'), L3('Qoyil!', 'Отлично!', 'Great!')];
const C = {
  s1: {
    eyebrow: L3("O'yinni saqlash", 'Сохранение игры', 'Saving the game'),
    say: L3("Salom! «Kodi Run» o'yinini saqlashim kerak: qahramonning ismi, tangalar soni va kalit bormi, yo'qmi. Sizningcha, kompyuter bularning hammasini bir xil saqlarmikan? Qani, «O'yinni saqlash»ni bosing!",
      'Привет! Мне нужно сохранить игру «Kodi Run»: имя героя, сколько монет и есть ли ключ. Как думаешь, компьютер хранит всё это одинаково? Нажми «Сохранить игру»!',
      'Hi! I need to save “Kodi Run”: the hero’s name, how many coins, and whether there’s a key. Do you think the computer stores all of it the same way? Tap “Save the game”!'),
    works: L3("Voy, qarang! Xotirada uchta quti paydo bo'ldi, lekin hammasi har xil rangda! Nimaga ekan? Keling, tekshirib ko'ramiz: qaysi qutida son turibdi? Shu qutini bosing.",
      'Ого, смотри! В памяти появились три коробки, и все разного цвета! Почему? Давай проверим: в какой коробке лежит число? Нажми на неё.',
      'Whoa, look! Three boxes appeared in Memory, and they’re all different colors! Why? Let’s check: which box holds a number? Tap it.'),
    pickStr: L3("Bu qutida Kodi turibdi: harflar, yana qo'shtirnoq ichida. Bu son emas-ku! Raqamlarni qidiring.",
      'В этой коробке Kodi: буквы, да ещё в кавычках. Это же не число! Ищи цифры.',
      'This box holds Kodi: letters, and in quotes too. That’s not a number! Look for digits.'),
    pickBool: L3("Bu qutida true turibdi. U ha yoki yo'q degani, son emas. Raqamlar qaysi qutida ekan?",
      'В этой коробке true. Это «да» или «нет», а не число. В какой же коробке цифры?',
      'This box holds true. It means yes or no, not a number. So which box has digits?'),
    picked: L3("Topdingiz! coins qutisi yashil, ichida yuz yigirma turibdi. Har bir ma'lumot turining o'z rangi bor: matn to'q sariq, son yashil, ha yoki yo'q esa ko'k. Bular ma'lumot turlari deyiladi.",
      'Точно! Коробка coins зелёная, в ней сто двадцать. У каждого вида данных свой цвет: текст оранжевый, число зелёное, а «да» или «нет» синее. Это и есть типы данных.',
      'Found it! The coins box is green, with one hundred twenty inside. Each kind of data has its own color: text is orange, a number is green, and yes or no is blue. These are called data types.'),
    riddle: L3("Bugun ma'lumot turlarini o'rganamiz. Lekin oldin topishmoq. Men ishonaman: qo'shtirnoqdagi o'n plyus besh, bu o'n besh. Men haqmanmi? Dars oxirida bilamiz.",
      'Сегодня изучаем типы данных. Но сначала загадка. Я уверен: десять в кавычках плюс пять — это пятнадцать. Прав ли я? Узнаем в конце урока.',
      'Today we learn data types. But first, a riddle. I’m sure that ten in quotes plus five is fifteen. Am I right? We’ll find out at the end of the lesson.'),
    ask: L3("«O'yinni saqlash»ni bosing", 'Нажми «Сохранить игру»', 'Tap “Save the game”'),
    askPick: L3('Son turgan qutini bosing', 'Нажми коробку с числом', 'Tap the box with a number'),
    askDone: L3("Topishmoq: qo'shtirnoqdagi o'n plyus besh, nechchi?", 'Загадка: десять в кавычках плюс пять — сколько?', 'Riddle: ten in quotes plus five, how much?')
  },
  s2: {
    eyebrow: L3('string — matn', 'string — текст', 'string is text'),
    say: L3("Birinchi tur: string, ya'ni matn degani. Qani, kodda matn qanday yozilishini ko'rib chiqamiz.", 'Первый тип — string, то есть текст. Давай посмотрим, как текст пишется в коде.', 'The first type: string, which means text. Let’s see how text is written in code.'),
    steps: [
      L3("Qo'shtirnoq ichidagi hamma narsa matn bo'ladi. hero qutisi to'q sariq, ostida string yozuvi turibdi.", 'Всё, что в кавычках, — текст. Коробка hero оранжевая, под значением написано string.', 'Everything in quotes is text. The hero box is orange, and string is written under the value.'),
      L3("Qo'shtirnoq ikki xil bo'ladi: qo'sh va yakka. Ikkalasi ham matn. Faqat boshida va oxirida bir xil bo'lsin.", 'Кавычки бывают двойные и одинарные. Обе дают текст. Главное — в начале и в конце одинаковые.', 'Quotes can be double or single. Both make text. Just keep the same kind at the start and the end.'),
      L3("Diqqat qiling: raqamlar ham qo'shtirnoq ichida bo'lsa, matn bo'lib qoladi. code qutisi ham to'q sariq. Bu son emas, shunchaki yozuv.", 'Внимание: цифры в кавычках — тоже текст. Коробка code тоже оранжевая. Это не число, а просто надпись.', 'Careful: digits in quotes are text too. The code box is orange as well. It’s not a number, just writing.')
    ],
    help: [
      L3("Qo'shtirnoqlarga va to'q sariq qutilarga qarang.", 'Смотри на кавычки и оранжевые коробки.', 'Look at the quotes and the orange boxes.'),
      L3("string bu qo'shtirnoq ichidagi matn. Ichida harf ham, raqam ham bo'lishi mumkin.", 'string — текст в кавычках. Внутри могут быть и буквы, и цифры.', 'string is text in quotes. It can hold letters and digits.'),
      L3("Xuddi telefondagi xabar kabi: harflar, so'zlar va hatto raqamlar ham bitta matn.", 'Как сообщение в телефоне: буквы, слова и даже цифры — всё один текст.', 'Like a message on your phone: letters, words and even digits are all one text.')
    ],
    ask: L3("string qanday ishlashini kuzating", 'Смотри, как работает string', 'Watch how string works'),
    askDone: L3("string — qo'shtirnoqdagi matn", 'string — текст в кавычках', 'string is text in quotes')
  },
  s3: {
    eyebrow: L3('Qaysi tur?', 'Какой тип?', 'Which type?'),
    say: L3("Endi har bir qiymatning turini toping: matn, son yoki boolean. Qo'shtirnoqlarga diqqat qiling!",
      'Теперь найди тип каждого значения: текст, число или boolean. Следи за кавычками!',
      'Now find the type of each value: text, number, or boolean. Watch the quotes!'),
    ask: L3("Bu qiymat qaysi turda?", 'Какого типа это значение?', 'What type is this value?'),
    rounds: [
      { v: '"Kodi"', a: 'string', why: L3("Qo'shtirnoqda, demak matn.", 'В кавычках — значит текст.', 'It’s in quotes, so it’s text.') },
      { v: '42', a: 'number', why: L3("Qo'shtirnoqsiz raqam, demak son.", 'Цифры без кавычек — значит число.', 'Digits without quotes, so it’s a number.') },
      { v: 'true', a: 'boolean', why: L3("true qo'shtirnoqsiz yozilgan, demak bu boolean: ha yoki yo'q degani.", 'true без кавычек — значит boolean, «да» или «нет».', 'true without quotes, so it’s a boolean: yes or no.') },
      { v: '"42"', a: 'string', why: L3("Raqam, lekin qo'shtirnoqda. Demak bu matn.", 'Цифры, но в кавычках. Значит, это текст.', 'Digits, but in quotes. So it’s text.') },
      { v: '3.5', a: 'number', why: L3("Kasr son ham son. Nuqta bilan yoziladi.", 'Дробь — тоже число. Пишется через точку.', 'A decimal is a number too. It’s written with a dot.') },
      { v: '"false"', a: 'string', why: L3("false, lekin qo'shtirnoqda. Demak bu matn.", 'false, но в кавычках. Значит, это текст.', 'false, but in quotes. So it’s text.') }
    ],
    right: RIGHT4,
    hint1: L3("Oldin qo'shtirnoqqa qarang: ular bormi?", 'Сначала посмотри на кавычки: они есть?', 'First look at the quotes: are they there?'),
    hint2: L3("Qo'shtirnoq bor bo'lsa, matn. Yo'q bo'lsa: raqamlar son bo'ladi, true yoki false esa boolean.", 'Есть кавычки — текст. Нет: цифры — число, а true или false — boolean.', 'Quotes mean text. No quotes: digits are a number, and true or false is a boolean.'),
    ok: L3("Juda zo'r! Endi uchta turni qo'shtirnoqqa qarab ajrata olasiz.", 'Здорово! Теперь ты различаешь три типа по кавычкам.', 'Great job! Now you can tell the three types apart by the quotes.')
  },
  s4: {
    eyebrow: L3('number — son', 'number — число', 'number is a number'),
    say: L3("Ikkinchi tur: number, ya'ni son degani. Sonlar bilan JavaScript hisob-kitob qiladi. Keling, bir hisoblab ko'ramiz!", 'Второй тип — number, то есть число. С числами JavaScript считает. Давай посчитаем!', 'The second type: number. JavaScript does math with numbers. Let’s count something!'),
    steps: [
      L3("Son qo'shtirnoqsiz yoziladi. Qutilar yashil, ostida number yozuvi turibdi.", 'Число пишут без кавычек. Коробки зелёные, под значением number.', 'A number is written without quotes. The boxes are green, with number under the value.'),
      L3("Sonlar bilan hisoblash mumkin: yuz yigirmadan qirq beshni ayiramiz, yetmish besh qoladi. Konsolda son ko'k rangda chiqadi.", 'С числами можно считать: из ста двадцати вычитаем сорок пять, остаётся семьдесят пять. В консоли число синее.', 'You can do math with numbers: one hundred twenty minus forty-five leaves seventy-five. In the console the number is blue.'),
      L3("Kasr son nuqta bilan yoziladi: ikki butun o'ndan besh. Vergul emas, nuqta! Ikkiga ko'paytirsak, besh.", 'Дробное число пишут через точку: два и пять десятых. Не запятая, а точка! Умножим на два — пять.', 'A decimal is written with a dot: two point five. Not a comma, a dot! Times two is five.')
    ],
    help: [
      L3("Yashil qutilarga va konsoldagi ko'k sonlarga qarang.", 'Смотри на зелёные коробки и синие числа в консоли.', 'Look at the green boxes and the blue numbers in the console.'),
      L3("number bu qo'shtirnoqsiz son. U bilan qo'shish, ayirish, ko'paytirish va bo'lish mumkin.", 'number — число без кавычек. Его можно складывать, вычитать, умножать и делить.', 'number is a number without quotes. You can add, subtract, multiply and divide it.'),
      L3("Xuddi do'kondagi kassa kabi: narxlarni qo'shadi va qaytimni hisoblaydi.", 'Как касса в магазине: складывает цены и считает сдачу.', 'Like a shop’s cash register: it adds up prices and works out the change.')
    ],
    ask: L3("number qanday ishlashini kuzating", 'Смотри, как работает number', 'Watch how number works'),
    askDone: L3("number — qo'shtirnoqsiz son, hisoblanadi", 'number — число без кавычек, считается', 'number: no quotes, it gets calculated')
  },
  s5: {
    eyebrow: L3('Konsolda nima?', 'Что в консоли?', 'What’s in the console?'),
    say: L3("Konsolda nima chiqishini taxmin qiling. Koddagi qo'shtirnoqlarga qarang: son yoki matn?", 'Угадай, что появится в консоли. Смотри на кавычки в коде: число или текст?', 'Guess what the console will show. Look at the quotes in the code: a number or text?'),
    ask: L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will the console show?'),
    rounds: [
      { code: ['let a = 7;', 'let b = 3;', 'console.log(a + b);'], opts: ['73', '10', 'a + b'], a: 1,
        why: L3("Ikkalasi ham son, plyus ularni qo'shadi: o'n.", 'Оба — числа, плюс их складывает: десять.', 'Both are numbers, so the plus adds them: ten.') },
      { code: ['let level = "3";', 'console.log(level + 1);'], opts: ['4', '31', 'err'], a: 1,
        why: L3("level qutisida qo'shtirnoqdagi uch, ya'ni matn. Plyus unga birni yopishtirdi: uch va bir, o'ttiz bir.", 'В level тройка в кавычках — текст. Плюс приклеил к ней единицу: тридцать один.', 'level holds three in quotes, which is text. Plus glued a one onto it: thirty-one.') },
      { code: L3(['let level = 3;', 'console.log("Daraja: " + level);'], ['let level = 3;', 'console.log("Уровень: " + level);'], ['let level = 3;', 'console.log("Level: " + level);']),
        opts: L3(['Daraja: level', 'Daraja: 3', '3'], ['Уровень: level', 'Уровень: 3', '3'], ['Level: level', 'Level: 3', '3']), a: 1,
        why: L3("Matnga qutidagi uch yopishdi: Daraja, uch.", 'К тексту приклеилась тройка из коробки.', 'The three from the box got glued to the text.') }
    ],
    right: RIGHT4,
    hint1: L3("Koddagi qo'shtirnoqlarga qarang: ular bormi?", 'Посмотри на кавычки в коде: они есть?', 'Look at the quotes in the code: are they there?'),
    hint2: L3("Faqat sonlar bo'lsa, qo'shadi. Bittasi matn bo'lsa ham, yopishtiradi.", 'Только числа — складывает. Хоть одно текст — склеивает.', 'Only numbers: it adds. Any text: it glues.'),
    ok: L3("Ajoyib! Son hisoblanadi, matn yopishadi.", 'Отлично! Числа считаются, тексты склеиваются.', 'Excellent! Numbers get calculated, texts get glued.')
  },
  s6: {
    eyebrow: L3("boolean — ha yoki yo'q", 'boolean — да или нет', 'boolean is yes or no'),
    say: L3("Uchinchi tur eng oddiysi: boolean. Unda faqat ikki javob bor: ha yoki yo'q. Kalit bormi? O'yin tugadimi? Mana shunaqa savollarga boolean javob beradi.", 'Третий тип самый простой: boolean. В нём всего два ответа: «да» или «нет». Ключ есть? Игра закончилась? Вот на такие вопросы и отвечает boolean.', 'The third type is the simplest: boolean. It has only two answers: yes or no. Is there a key? Is the game over? That’s the kind of question a boolean answers.'),
    steps: [
      L3("true bu ha degani. hasKey qutisi so'raydi: kalit bormi? Ha. Quti ko'k rangda.", 'true — это «да». hasKey: ключ есть? Да. Коробка синяя.', 'true means yes. hasKey: is there a key? Yes. The box is blue.'),
      L3("false bu yo'q degani. isGameOver: o'yin tugadimi? Yo'q. true va false qo'shtirnoqsiz yoziladi.", 'false — это «нет». isGameOver: игра закончилась? Нет. true и false пишут без кавычек.', 'false means no. isGameOver: is the game over? No. true and false are written without quotes.'),
      L3("Diqqat qiling: qo'shtirnoqdagi true endi boolean emas, oddiy matn. Qutining rangiga qarang: to'q sariq.", 'Внимание: true в кавычках — уже не boolean, а обычный текст. Посмотри на цвет коробки: оранжевая.', 'Careful: true in quotes isn’t a boolean anymore, it’s plain text. Look at the box color: orange.')
    ],
    help: [
      L3("Ko'k qutilarga va to'q sariq qutiga qarang.", 'Смотри на синие коробки и на оранжевую.', 'Look at the blue boxes and the orange one.'),
      L3("boolean faqat ikki qiymat: true va false, qo'shtirnoqsiz.", 'boolean — всего два значения: true и false, без кавычек.', 'boolean has only two values: true and false, without quotes.'),
      L3("Xuddi chiroq tugmasi kabi: yoqilgan yoki o'chirilgan, uchinchisi yo'q.", 'Как выключатель света: включён или выключен, третьего нет.', 'Like a light switch: on or off, there’s no third option.')
    ],
    ask: L3("boolean qanday ishlashini kuzating", 'Смотри, как работает boolean', 'Watch how boolean works'),
    askDone: L3("boolean — true yoki false, qo'shtirnoqsiz", 'boolean — true или false, без кавычек', 'boolean: true or false, no quotes')
  },
  s7: {
    eyebrow: L3('Qutiga soling', 'Положи в коробку', 'Fill the boxes'),
    say: L3("Endi navbat sizga! Ikkita quti bor: biriga matn, biriga son solasiz. Natijani Xotiradagi rangdan bilib olasiz. Birinchisi: hero qutisiga qahramonning ismini yozing.", 'Теперь ты! Есть две коробки: в одну положишь текст, в другую число. Результат узнаешь по цвету в «Памяти». Первая: впиши в hero имя героя.', 'Your turn! There are two boxes: text goes in one, a number in the other. You’ll see the result by the color in Memory. First: write the hero’s name into hero.'),
    rounds: [
      { name: 'hero', want: 'string', sample: '"Kodi"', ph: L3('…', '…', '…'),
        ask: L3("hero qutisiga ismni matn qilib soling", 'Положи в hero имя — текстом', 'Put a name into hero as text'),
        ok: L3("Zo'r! Quti to'q sariq bo'ldi, demak matn. Endi coins qutisi: tangalar sonini yozing.", 'Супер! Коробка оранжевая — значит, текст. Теперь коробка coins: впиши, сколько монет.', 'Awesome! The box turned orange, so it’s text. Now the coins box: write how many coins.'),
        hints: [
          L3("Ism bu matn. Matn qanday yozilardi, esingizdami?", 'Имя — это текст. Помнишь, как пишется текст?', 'A name is text. Remember how text is written?'),
          L3("Matn qo'shtirnoq ichida yoziladi: oldin qo'shtirnoq, keyin ism, oxirida yana qo'shtirnoq.", 'Текст пишут в кавычках: кавычка, имя, снова кавычка.', 'Text goes in quotes: a quote, the name, then another quote.'),
          L3("Namunadagidek yozing va ishga tushiring.", 'Напиши как в образце и запусти.', 'Write it like the example and run.')
        ] },
      { name: 'coins', want: 'number', sample: '50', ph: L3('…', '…', '…'),
        ask: L3('coins qutisiga tangalar sonini soling', 'Положи в coins количество монет', 'Put the number of coins into coins'),
        ok: L3("Ajoyib! Quti yashil bo'ldi, demak son. Yana bitta, uchinchi tur ham bor. U bilan hozir tanishamiz.", 'Отлично! Коробка зелёная — значит, число. Есть ещё и третий тип, сейчас познакомимся.', 'Excellent! The box is green, so it’s a number. There’s a third type too, and we’ll meet it now.'),
        hints: [
          L3("Tangalar soni bu son. Son qo'shtirnoq bilan yoziladimi?", 'Количество монет — это число. Число пишут в кавычках?', 'The number of coins is a number. Is a number written in quotes?'),
          L3("Son faqat raqamlar bilan, qo'shtirnoqsiz yoziladi.", 'Число пишут только цифрами, без кавычек.', 'A number is written in digits only, without quotes.'),
          L3("Masalan, ellikni raqamlar bilan yozing.", 'Например, напиши цифрами пятьдесят.', 'For example, write fifty in digits.')
        ] },
      { name: 'isWinner', want: 'boolean', sample: 'true', ph: L3('…', '…', '…'),
        ask: L3("isWinner qutisiga «ha» soling", 'Положи в isWinner «да»', 'Put “yes” into isWinner'),
        ok: L3("Qoyil! Quti ko'k, ichida true turibdi.", 'Здорово! Коробка синяя, внутри true.', 'Great! The box is blue, with true inside.'),
        hints: [
          L3("Ha va yo'q uchun JavaScript ikkita inglizcha so'zni biladi.", 'Для «да» и «нет» в JavaScript есть два английских слова.', 'JavaScript has two English words for yes and no.'),
          L3("Ha bu true, yo'q bu false. Qo'shtirnoqsiz va kichik harflar bilan yoziladi.", '«Да» — true, «нет» — false. Без кавычек и маленькими буквами.', 'Yes is true, no is false. No quotes, lowercase.'),
          L3("true deb yozing va ishga tushiring.", 'Напиши true и запусти.', 'Type true and run.')
        ] }
    ].slice(0, 2),   // тема 5 (02.12.2026): две коробки — текст и число; boolean — следующим показом s6
    msgs: {
      empty: L3("Bo'sh joyga qiymat yozing.", 'Впиши значение в пропуск.', 'Type a value into the gap.'),
      strNoQuote: L3("JavaScript bu so'zni quti nomi deb o'yladi va shunday qutini qidirdi. Matn bo'lishi uchun ismni qo'shtirnoq ichiga oling.", 'JavaScript принял это слово за имя коробки и стал её искать. Чтобы был текст, возьми имя в кавычки.', 'JavaScript took this word for a box name and went looking for it. To make it text, put the name in quotes.'),
      strQuoteEnd: L3("Qo'shtirnoq ochildi, lekin yopilmadi. Matnning boshida ham, oxirida ham bir xil qo'shtirnoq tursin.", 'Кавычка открылась, но не закрылась. В начале и в конце текста — одинаковые кавычки.', 'A quote opened but never closed. Put the same quote at the start and the end of the text.'),
      strOther: L3("JavaScript buni tushunmadi. Ismni qo'shtirnoq ichiga yozing, boshqa hech narsa qo'shmang.", 'JavaScript этого не понял. Напиши имя в кавычках и больше ничего не добавляй.', 'JavaScript didn’t understand that. Write the name in quotes and add nothing else.'),
      strIsNum: L3("Quti yashil bo'lib qoldi, demak ichida son. Ism esa matn bo'ladi: uni qo'shtirnoq ichiga yozing.", 'Коробка стала зелёной — значит, внутри число. А имя — это текст: напиши его в кавычках.', 'The box turned green, so there’s a number inside. A name is text: write it in quotes.'),
      strIsBool: L3("Quti ko'k bo'lib qoldi: bu alohida tur, u bilan hozir tanishamiz. Ism esa matn: uni qo'shtirnoq ichiga yozing.", 'Коробка стала синей: это отдельный тип, с ним познакомимся сейчас. А имя — текст: напиши его в кавычках.', 'The box turned blue: that’s a separate type, we’ll meet it soon. A name is text: write it in quotes.'),
      strEmpty: L3("Qo'shtirnoq bor, lekin ichi bo'm-bo'sh. Ichiga ism yozing.", 'Кавычки есть, но внутри пусто. Впиши туда имя.', 'The quotes are there, but they’re empty. Write a name inside.'),
      numWord: L3("JavaScript bu so'zni tanimadi. Son so'z bilan emas, raqamlar bilan yoziladi: masalan, ellik.", 'JavaScript не знает такого слова. Число пишут не словами, а цифрами: например, пятьдесят.', 'JavaScript doesn’t know that word. A number is written in digits, not words: for example, fifty.'),
      numComma: L3("Son ichida vergul turibdi. Butun sonni vergulsiz yozing, kasr bo'lsa, nuqta qo'ying.", 'В числе стоит запятая. Целое число пиши без запятой, а дробь — через точку.', 'There’s a comma in the number. Write a whole number without a comma, and use a dot for a decimal.'),
      numQuoted: L3("Quti to'q sariq bo'ldi: qo'shtirnoq ichidagi raqam matn bo'ladi. Qo'shtirnoqlarni olib tashlang.", 'Коробка стала оранжевой: цифры в кавычках — это текст. Убери кавычки.', 'The box turned orange: digits in quotes are text. Remove the quotes.'),
      numOther: L3("Bu son emas. Tangalar sonini faqat raqamlar bilan yozing.", 'Это не число. Напиши количество монет только цифрами.', 'That’s not a number. Write the number of coins in digits only.'),
      boolQuoted: L3("Qutiga qarang: u to'q sariq, demak matn. Qo'shtirnoqsiz yozing, shunda boolean bo'ladi.", 'Посмотри на коробку: она оранжевая, значит, текст. Напиши без кавычек — тогда будет boolean.', 'Look at the box: it’s orange, so it’s text. Write it without quotes so it becomes a boolean.'),
      boolCap: L3("JavaScript katta harfni boshqa so'z deb o'ylaydi. true kichik harflar bilan yoziladi.", 'JavaScript считает большую букву другим словом. true пишут маленькими буквами.', 'JavaScript sees a capital letter as a different word. true is written in lowercase.'),
      boolWord: L3("JavaScript bu so'zni tanimaydi. U ha va yo'q uchun faqat ikki inglizcha so'zni biladi: true va false.", 'JavaScript не знает это слово. Для «да» и «нет» он знает только два английских слова: true и false.', 'JavaScript doesn’t know this word. For yes and no it only knows two English words: true and false.'),
      boolNo: L3("false bu yo'q degani. Qahramon yutdi, demak ha kerak.", 'false — это «нет». Герой выиграл, значит, нужно «да».', 'false means no. The hero won, so we need yes.'),
      boolOther: L3("Bu boolean emas. Ha uchun bitta so'z bor, u qo'shtirnoqsiz yoziladi.", 'Это не boolean. Для «да» есть одно слово, без кавычек.', 'That’s not a boolean. There’s one word for yes, without quotes.')
    },
    ok: L3("Ikkala quti tayyor: to'q sariq matn va yashil son. Ikkalasini o'zingiz soldingiz!", 'Обе коробки готовы: оранжевый текст и зелёное число. Обе — твоими руками!', 'Both boxes are ready: orange text and a green number. You filled both yourself!')
  },
  s8: {
    eyebrow: L3('typeof — tur qanday?', 'typeof — какой тип?', 'typeof: which type?'),
    say: L3("Qutidagi qiymatning turini JavaScript tilining o'zidan ham so'rasa bo'ladi. Buning uchun typeof so'zi bor. Qani, u nima javob berarkin?", 'Тип значения в коробке можно спросить у самого JavaScript. Для этого есть слово typeof. Интересно, что он ответит?', 'You can ask JavaScript itself what type a value is. There’s a word for that: typeof. Let’s see what it answers!'),
    steps: [
      L3("typeof hero, ya'ni hero qutisining turi qanaqa degani. Konsol javob beradi: string.", 'typeof hero — «какого типа hero?». Консоль отвечает: string.', 'typeof hero means “what type is hero?”. The console answers: string.'),
      L3("typeof coins number deb javob beradi: qutining rangi ham shuni aytadi.", 'typeof coins — number. Тот же ответ, что и цвет коробки.', 'typeof coins: number. The same answer as the box color.'),
      L3("typeof hasKey: boolean. typeof dasturchining lupasi bo'ladi: tur noma'lum bo'lsa, tekshirib ko'ramiz.", 'typeof hasKey — boolean. typeof — лупа программиста: не знаешь тип — проверь.', 'typeof hasKey: boolean. typeof is the programmer’s magnifying glass: if you don’t know the type, check it.')
    ],
    help: [
      L3("Konsoldagi har bir javobni xotiradagi qutining rangi bilan solishtiring.", 'Сравни каждый ответ в консоли с цветом коробки в памяти.', 'Compare each answer in the console with the box color in memory.'),
      L3("typeof qiymatning turini so'z bilan aytadi: string, number yoki boolean.", 'typeof называет тип словом: string, number или boolean.', 'typeof names the type in a word: string, number or boolean.'),
      L3("Xuddi do'kondagi narx yorlig'i kabi: qaysi bo'limdan ekanini darrov aytadi.", 'Как ярлык в магазине: сразу говорит, из какого отдела вещь.', 'Like a shop label: it tells you straight away which department the item is from.')
    ],
    ask: L3("typeof qanday ishlashini kuzating", 'Смотри, как работает typeof', 'Watch how typeof works'),
    askDone: L3("typeof qiymatning turini aytadi", 'typeof называет тип значения', 'typeof names the value’s type')
  },
  s9: {
    eyebrow: L3('typeof nima deydi?', 'Что скажет typeof?', 'What will typeof say?'),
    say: L3("typeof nima deyishini taxmin qiling. Qo'shtirnoqlarni unutmang!", 'Угадай, что скажет typeof. Не забывай про кавычки!', 'Guess what typeof will say. Don’t forget the quotes!'),
    ask: L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will the console show?'),
    rounds: [
      { code: ['console.log(typeof 42);'], opts: ['number', 'string', '42'], a: 0, why: L3("Qo'shtirnoqsiz qirq ikki son: number.", 'Сорок два без кавычек — число: number.', 'Forty-two without quotes is a number: number.') },
      { code: ['console.log(typeof "42");'], opts: ['number', 'string', 'boolean'], a: 1, why: L3("Qo'shtirnoqda, demak matn: string.", 'В кавычках — значит текст: string.', 'In quotes, so it’s text: string.') },
      { code: ['let ok = false;', 'console.log(typeof ok);'], opts: ['false', 'boolean', 'string'], a: 1, why: L3("typeof qiymatni emas, uning turini aytadi: boolean.", 'typeof называет не значение, а его тип: boolean.', 'typeof doesn’t give the value, it gives its type: boolean.') },
      { code: ['console.log(typeof "false");'], opts: ['boolean', 'string', 'false'], a: 1, why: L3("false qo'shtirnoqda, demak bu matn: string.", 'false в кавычках — значит текст: string.', 'false in quotes is text: string.') }
    ],
    right: RIGHT4,
    hint1: L3("typeof qiymatni emas, uning turini aytadi.", 'typeof называет не значение, а тип.', 'typeof gives the type, not the value.'),
    hint2: L3("Javob har doim uch so'zdan biri: string, number yoki boolean. Qo'shtirnoq bor bo'lsa, string.", 'Ответ всегда одно из трёх слов: string, number или boolean. Есть кавычки — string.', 'The answer is always one of three words: string, number or boolean. Quotes mean string.'),
    ok: L3("Zo'r! Endi typeof bilan har qanday turni tekshira olasiz.", 'Супер! Теперь с typeof ты проверишь любой тип.', 'Awesome! Now you can check any type with typeof.')
  },
  s10: {
    eyebrow: L3('Plyus sirlari', 'Секрет плюса', 'The secret of plus'),
    say: L3("Endi eng qiziq joy: plyus belgisi turga qarab har xil ishlaydi. Konsoldagi ranglarni kuzatib turing-chi!", 'А теперь самое интересное: плюс работает по-разному в зависимости от типа. Следи за цветами в консоли!', 'Now the most interesting part: plus works differently depending on the type. Keep an eye on the colors in the console!'),
    steps: [
      L3("Son plyus son: yigirma plyus to'rt, yigirma to'rt. Konsolda ko'k, ya'ni son degani.", 'Число плюс число: двадцать плюс четыре — двадцать четыре. В консоли синее — значит число.', 'Number plus number: twenty plus four is twenty-four. Blue in the console, so it’s a number.'),
      L3("Endi yigirma qo'shtirnoq ichida. Matn plyus son: plyus endi qo'shmaydi, yopishtiradi! Ikki, nol va to'rt: ikki yuz to'rt. Konsolda qora, demak matn.", 'Теперь двадцать в кавычках. Текст плюс число: плюс уже не складывает, а склеивает! Два, ноль и четыре — двести четыре. В консоли чёрное — значит текст.', 'Now twenty is in quotes. Text plus number: plus glues instead of adding! Two, zero and four: two hundred four. Black in the console, so it’s text.'),
      L3("Yopishtirishning foydasi ham bor: matn va sonni birlashtirsak, tushunarli xabar chiqadi: Ochko, yigirma to'rt.", 'Склейка бывает полезной: соединяем текст и число — и выходит понятное сообщение: «Очки: 24».', 'Gluing is useful too: join text and a number and you get a clear message: Score, twenty-four.')
    ],
    help: [
      L3("Uchta qatorni va konsoldagi ranglarni solishtiring.", 'Сравни три строки и цвета в консоли.', 'Compare the three lines and the colors in the console.'),
      L3("Ikki son qo'shiladi. Agar bittasi matn bo'lsa, plyus yopishtiradi.", 'Два числа складываются. Если хоть одно — текст, плюс склеивает.', 'Two numbers add up. If either one is text, plus glues.'),
      L3("Xuddi lego kabi: sonlarni qo'shsangiz, ko'p bo'ladi. Yozuvlarni yopishtirsangiz, uzun yozuv bo'ladi.", 'Как с конструктором: числа сложишь — станет больше; надписи склеишь — получится длинная надпись.', 'Like building blocks: add numbers and you get more; glue words and you get a longer word.')
    ],
    ask: L3("Plyus qanday ishlashini kuzating", 'Смотри, как работает плюс', 'Watch how plus works'),
    askDone: L3("Son plyus son qo'shiladi, matn bilan yopishadi", 'Число плюс число складываются, с текстом — склеиваются', 'Numbers add up; with text, they glue')
  },
  s11: {
    eyebrow: L3('Tuzating', 'Исправь', 'Fix it'),
    say: L3("Men tangalarga o'nta qo'shdim, lekin konsolda besh ming o'n! Tangalar soni qo'shtirnoqda qolib ketgan. Birinchi qatorni tuzating va ishga tushiring.",
      'Коди добавил к монетам десять, а в консоли пять тысяч десять! Количество монет осталось в кавычках. Исправь первую строку и запусти.',
      'Kodi added ten to the coins, but the console shows five thousand ten! The coin count was left in quotes. Fix the first line and run.'),
    ask: L3("coins qutisiga son soling", 'Положи в coins число', 'Put a number into coins'),
    msgs: {
      still: L3("Konsolda yana yopishgan javob: quti to'q sariq, demak matn. Qo'shtirnoqlarni olib tashlang.", 'В консоли снова склейка: коробка оранжевая, значит текст. Убери кавычки.', 'The console glued it again: the box is orange, so it’s text. Remove the quotes.'),
      value: L3("Endi son, lekin tangalar ellikta edi. Ellikni qoldiring.", 'Теперь это число, но монет было пятьдесят. Оставь пятьдесят.', 'Now it’s a number, but there were fifty coins. Keep fifty.'),
      empty: L3("Qiymat o'chib qoldi. Ellik yozing.", 'Значение стёрто. Впиши пятьдесят.', 'The value is gone. Type fifty.'),
      other: L3("JavaScript buni tushunmadi. Faqat ellik raqamini qoldiring.", 'JavaScript этого не понял. Оставь только цифры пятьдесят.', 'JavaScript didn’t understand that. Leave just the digits fifty.')
    },
    hints: [
      L3("Xotiradagi coins qutisiga qarang: uning rangi qanday?", 'Посмотри на коробку coins в памяти: какого она цвета?', 'Look at the coins box in memory: what color is it?'),
      L3("To'q sariq bu matn. Son bo'lishi uchun qo'shtirnoq kerak emas.", 'Оранжевый — это текст. Чтобы было число, кавычки не нужны.', 'Orange is text. To be a number, it needs no quotes.'),
      L3("Qo'shtirnoqlarni o'chiring: faqat ellik qolsin.", 'Сотри кавычки: пусть останется только пятьдесят.', 'Erase the quotes: leave only fifty.')
    ],
    ok: L3("Tuzatildi! Quti yashil, ellik plyus o'n, oltmish. Endi hisob to'g'ri.", 'Исправлено! Коробка зелёная, пятьдесят плюс десять — шестьдесят. Теперь счёт верный.', 'Fixed! The box is green, fifty plus ten is sixty. Now the count is right.')
  },
  s12: {
    eyebrow: L3('Qo\'shadimi, yopishtiradimi?', 'Сложит или склеит?', 'Add or glue?'),
    say: L3("Xo'sh, bu safar plyus qo'shadimi yoki yopishtiradimi? Taxmin qilib ko'ring-chi!", 'Ну что, на этот раз плюс сложит или склеит? Попробуй угадать!', 'So, this time will the plus add or glue? Take a guess!'),
    ask: L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will the console show?'),
    rounds: [
      { code: ['console.log("2" + "2");'], opts: ['4', '22', 'err'], a: 1, why: L3("Ikkalasi ham matn: yopishib, ikki-ikki bo'ldi.", 'Оба — текст: склеились, вышло «22».', 'Both are text: they glued into twenty-two.') },
      { code: ['console.log(2 + 2);'], opts: ['4', '22', '2 + 2'], a: 0, why: L3("Ikkalasi ham son: to'rt.", 'Оба — числа: четыре.', 'Both are numbers: four.') },
      { code: L3(['let level = 3;', 'console.log("Daraja: " + level);'], ['let level = 3;', 'console.log("Уровень: " + level);'], ['let level = 3;', 'console.log("Level: " + level);']),
        opts: L3(['Daraja: level', 'Daraja: 3', '3'], ['Уровень: level', 'Уровень: 3', '3'], ['Level: level', 'Level: 3', '3']), a: 1,
        why: L3("Matnga qutidagi uch yopishdi.", 'К тексту приклеилась тройка из коробки.', 'The three from the box got glued to the text.') }
    ],
    right: RIGHT4,
    hint1: L3("Qo'shtirnoqlarni sanang: matn bormi?", 'Посчитай кавычки: есть ли текст?', 'Count the quotes: is there any text?'),
    hint2: L3("Faqat sonlar bo'lsa, qo'shadi. Matn bo'lsa, yopishtiradi.", 'Только числа — складывает. Есть текст — склеивает.', 'Only numbers: it adds. Any text: it glues.'),
    ok: L3("Qoyil! Endi plyus sizni aldolmaydi.", 'Отлично! Теперь плюс тебя не обманет.', 'Excellent! Now plus can’t fool you.')
  },
  s13: {
    eyebrow: L3('Qayerda yopishdi?', 'Где склеилось?', 'Where did it glue?'),
    say: L3("Men tangalarni hisoblayapman, lekin konsolda bitta javob g'alati chiqdi: plyus qo'shish o'rniga yopishtirib qo'yibdi. Konsoldagi ranglarga qarang-da, o'sha javobni bergan qatorni bosing.",
      'Коди считает монеты, но один ответ в консоли странный: плюс не сложил, а склеил. Посмотри на цвета в консоли и нажми строку, которая дала этот ответ.',
      'Kodi is counting coins, but one answer in the console looks odd: the plus glued instead of adding. Look at the colors in the console and tap the line that gave that answer.'),
    ask: L3('Yopishgan javobni bergan qatorni bosing', 'Нажми строку, где плюс склеил', 'Tap the line where the plus glued'),
    rounds: [
      { lines: ['let a = 10;', 'let b = 5;', 'console.log(a + b);', 'console.log("10" + b);', 'console.log(a + 2);'], bad: 3,
        why: L3("To'rtinchi qatorda o'n qo'shtirnoq ichida, demak matn. Shuning uchun besh unga yopishdi va yuz besh chiqdi.", 'В четвёртой строке десять в кавычках — значит, текст. Поэтому пятёрка приклеилась, и вышло сто пять.', 'On the fourth line ten is in quotes, so it’s text. That’s why the five got glued on, making one hundred five.') },
      { lines: ['let coins = 50;', 'let gift = "20";', 'let lives = 3;', 'console.log(coins + lives);', 'console.log(coins + gift);'], bad: 4, cause: 1,
        why: L3("Beshinchi qatorda coins plyus gift. gift qutisi to'q sariq, ichida matn turibdi. Shuning uchun ellikka yigirma yopishib qoldi.", 'В пятой строке coins плюс gift. Коробка gift оранжевая, внутри текст. Поэтому к пятидесяти приклеилось двадцать.', 'On the fifth line it’s coins plus gift. The gift box is orange, with text inside. That’s why twenty got glued onto fifty.') }
    ],
    noOut: L3("Bu qator konsolga hech narsa chiqarmadi: u faqat qutiga qiymat soldi. Konsoldagi javob yonidagi raqamga qarang.", 'Эта строка ничего не вывела в консоль: она только положила значение в коробку. Посмотри на номер рядом с ответом в консоли.', 'This line printed nothing: it only put a value into a box. Look at the number next to the answer in the console.'),
    added: L3("Bu qator halol qo'shdi: javob ko'k, demak son. Qora rangli javobni qidiring.", 'Эта строка честно сложила: ответ синий, значит, число. Ищи чёрный ответ.', 'This line added properly: the answer is blue, so it’s a number. Look for the black answer.'),
    cause: L3("Sabab aynan shu qatorda: gift qutisiga matn solingan! Lekin yopishgan javobni boshqa qator chiqardi. Konsoldagi raqamga qarang.", 'Причина как раз здесь: в коробку gift положили текст! Но склеенный ответ вывела другая строка. Посмотри на номер в консоли.', 'The cause is right here: text went into the gift box! But a different line printed the glued answer. Look at the number in the console.'),
    right: RIGHT4,
    hint1: L3("Konsolda son ko'k, matn esa qora. Qora javobni toping.", 'В консоли числа синие, а текст чёрный. Найди чёрный ответ.', 'In the console numbers are blue and text is black. Find the black answer.'),
    hint2: L3("Qora javobning o'ng tomonida qator raqami turibdi. Koddagi o'sha qatorni bosing.", 'Справа от чёрного ответа стоит номер строки. Нажми эту строку в коде.', 'To the right of the black answer is the line number. Tap that line in the code.'),
    ok: L3("Mana bu zo'r! Endi yopishgan javobni konsoldagi rangidan darrov topasiz.", 'Отлично! Теперь ты сразу находишь склейку по цвету в консоли.', 'Excellent! Now you spot gluing straight away by its color in the console.')
  },
  s14: {
    eyebrow: L3('Butun qator', 'Целая строка', 'A whole line'),
    say: L3("Qahramon kalitni topdi! Butun qatorni o'zingiz yozing: hasKey nomli quti oching va unga «ha» soling. Pastdagi qator turini tekshiradi.",
      'Герой нашёл ключ! Напиши всю строку целиком: открой коробку hasKey и положи в неё «да». Строка ниже проверит тип.',
      'The hero found the key! Write the whole line yourself: open a box named hasKey and put “yes” in it. The line below checks the type.'),
    ask: L3("hasKey qutisini oching va unga «ha» soling", 'Открой коробку hasKey и положи в неё «да»', 'Open the hasKey box and put “yes” in it'),
    msgs: {
      empty: L3("Qator bo'sh. let so'zidan boshlang.", 'Строка пустая. Начни с let.', 'The line is empty. Start with let.'),
      noKw: L3("Kod ishladi, lekin qutini let bilan oching.", 'Код сработал, но открой коробку через let.', 'The code ran, but open the box with let.'),
      name: L3("Pastdagi qator hasKey qutisini qidiradi, lekin bunday quti yo'q. Nom aynan hasKey bo'lsin: K bosh harf bilan yoziladi.", 'Строка ниже ищет коробку hasKey, а её нет. Имя должно быть точно hasKey — с большой K.', 'The line below looks for the hasKey box, but there isn’t one. The name must be exactly hasKey, with a capital K.'),
      quoted: L3("typeof string dedi: qiymat qo'shtirnoqda. Ha qo'shtirnoqsiz yoziladi.", 'typeof сказал string: значение в кавычках. «Да» пишут без кавычек.', 'typeof said string: the value is in quotes. Yes is written without quotes.'),
      no: L3("false bu yo'q degani. Kalit bor, demak ha.", 'false — это «нет». Ключ есть, значит «да».', 'false means no. There is a key, so yes.'),
      cap: L3("true kichik harflar bilan yoziladi.", 'true пишут маленькими буквами.', 'true is written in lowercase.'),
      notBool: L3("Qutida boolean emas. Ha uchun true yozing.", 'В коробке не boolean. Для «да» напиши true.', 'The box doesn’t hold a boolean. Write true for yes.'),
      syntax: L3("JavaScript bu qatorni tushunmadi. Shakl: let, nom, tenglik belgisi, qiymat, nuqtali vergul.", 'JavaScript не понял строку. Форма: let, имя, знак равно, значение, точка с запятой.', 'JavaScript didn’t understand the line. The shape: let, name, equals sign, value, semicolon.')
    },
    hints: [
      L3("Qator let bilan boshlanadi, keyin nom hasKey.", 'Строка начинается с let, потом имя hasKey.', 'The line starts with let, then the name hasKey.'),
      L3("Teng belgisidan keyin ha turadi: qo'shtirnoqsiz true.", 'После знака равно — «да», то есть true, без кавычек.', 'After the equals sign comes yes, that is true, without quotes.'),
      L3("Namunani ko'chirib yozing va ishga tushiring.", 'Перепиши образец и запусти.', 'Copy the example and run it.')
    ],
    ok: L3("Ajoyib! Quti ko'k, typeof boolean dedi. Butun qatorni o'zingiz yozdingiz!", 'Отлично! Коробка синяя, typeof сказал boolean. Вся строка написана тобой!', 'Excellent! The box is blue, typeof said boolean. You wrote the whole line!')
  },
  s15: {
    eyebrow: L3("Sizning saqlashingiz", 'Твоё сохранение', 'Your save'),
    say: L3("Endi o'z o'yiningizni saqlang. Uchta bo'sh joy: qahramon ismi, tangalar soni va kalit bormi. Har biriga o'z turini yozing!",
      'Теперь сохрани свою игру. Три пропуска: имя героя, количество монет и есть ли ключ. В каждый — свой тип!',
      'Now save your own game. Three gaps: the hero’s name, the number of coins, and whether there’s a key. Each gets its own type!'),
    ask: L3("Uchta bo'sh joyni to'ldiring va ishga tushiring", 'Заполни три пропуска и запусти', 'Fill in the three gaps and run'),
    ph: [L3('ism', 'имя', 'name'), L3('son', 'число', 'number'), L3("true / false", 'true / false', 'true / false')],
    pre: L3('Ism: ', 'Имя: ', 'Name: '),
    msgs: {
      empty: L3("Hamma bo'sh joylarni to'ldiring.", 'Заполни все пропуски.', 'Fill in all the gaps.'),
      quote: L3("Qo'shtirnoqlar allaqachon bor. Birinchi joyga faqat ism yozing.", 'Кавычки уже есть. В первый пропуск пиши только имя.', 'The quotes are already there. Just type a name in the first gap.'),
      num: L3("Tangalar soni: faqat raqamlar, qo'shtirnoqsiz.", 'Количество монет — только цифры, без кавычек.', 'The number of coins: digits only, no quotes.'),
      bool: L3("Oxirgi joyga true yoki false yozing, kichik harflar bilan va qo'shtirnoqsiz.", 'В последний пропуск напиши true или false — маленькими буквами и без кавычек.', 'In the last gap write true or false, lowercase and without quotes.')
    },
    hints: [
      L3("Birinchi joyga matn, ikkinchisiga son, uchinchisiga true yoki false.", 'В первый — текст, во второй — число, в третий — true или false.', 'Text in the first, a number in the second, true or false in the third.'),
      L3("Son va boolean qo'shtirnoqsiz yoziladi.", 'Число и boolean пишут без кавычек.', 'Numbers and booleans are written without quotes.'),
      L3("Masalan: Robo, keyin yuz, keyin true.", 'Например: Robo, потом сто, потом true.', 'For example: Robo, then a hundred, then true.')
    ],
    ok: L3("Zo'r! O'yin saqlandi: uchta quti, uchta rang, uchta tur!", 'Супер! Игра сохранена: три коробки, три цвета, три типа!', 'Awesome! The game is saved: three boxes, three colors, three types!')
  },
  s16: {
    eyebrow: L3('Tekshiruv', 'Проверка', 'Check'),
    say: L3("Endi o'zingizni sinab ko'ring! Har bir gapni o'qing-da, to'g'rimi yoki yo'qmi, tanlang.", 'А теперь проверь себя! Читай каждое утверждение и выбирай: верно или нет.', 'Now test yourself! Read each statement and choose: true or false.'),
    ask: L3("To'g'rimi yoki noto'g'rimi?", 'Верно или нет?', 'True or false?'),
    rounds: [
      { q: L3('"25" bu son, ya\'ni number.', '"25" — это число, number.', '"25" is a number.'), a: false, why: L3("Yo'q, qo'shtirnoqda, demak matn.", 'Нет, в кавычках — значит текст.', 'No, it’s in quotes, so it’s text.') },
      { q: L3("Qo'shtirnoqsiz true bu boolean.", 'true без кавычек — это boolean.', 'true without quotes is a boolean.'), a: true, why: L3("Ha, true va false bu boolean.", 'Да, true и false — boolean.', 'Yes, true and false are booleans.') },
      { q: L3('"10" + 5 konsolda 15 chiqaradi.', '"10" + 5 выведет в консоль 15.', '"10" + 5 shows 15 in the console.'), a: false, why: L3("Yo'q, matn va son yopishadi: yuz besh.", 'Нет, текст и число склеятся: сто пять.', 'No, text and a number glue: one hundred five.') },
      { q: L3("typeof qiymatning turini aytadi.", 'typeof называет тип значения.', 'typeof names the value’s type.'), a: true, why: L3("Ha, string, number yoki boolean.", 'Да: string, number или boolean.', 'Yes: string, number or boolean.') },
      { q: L3("Kasr son vergul bilan yoziladi: 2,5.", 'Дробное число пишут через запятую: 2,5.', 'A decimal is written with a comma: 2,5.'), a: false, why: L3("Yo'q, nuqta bilan: ikki nuqta besh.", 'Нет, через точку: 2.5.', 'No, with a dot: 2.5.') }
    ],
    right: RIGHT4,
    hint1: L3("Darsda ko'rganlaringiz esingizdami?", 'Вспомни, что было на уроке.', 'Remember what you saw in the lesson.'),
    hint2: L3("Qo'shtirnoq bu matn, true va false bu boolean, matn bilan plyus yopishtiradi.", 'Кавычки — текст, true и false — boolean, с текстом плюс склеивает.', 'Quotes mean text, true and false are booleans, plus glues with text.'),
    ok: L3("Xuddi shunday! Siz ma'lumot turlarini bilasiz.", 'Отлично! Ты знаешь типы данных.', 'Excellent! You know the data types.')
  },
  s17: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    say: [
      { k: 'riddle', text: L3("Esingizdami, men qo'shtirnoqdagi o'n plyus besh o'n besh bo'ladi, degandim? Xato qilibman! Qo'shtirnoqdagi o'n matn bo'ladi, matn va son esa yopishadi: yuz besh.",
        'Помнишь, я говорил, что десять в кавычках плюс пять — пятнадцать? Я ошибся! Десять в кавычках — это текст, а текст и число склеиваются: сто пять.',
        'Remember when I said ten in quotes plus five is fifteen? I was wrong! Ten in quotes is text, and text and a number glue together: one hundred five.') },
      { k: 'string', text: L3("string bu qo'shtirnoqdagi matn.", 'string — текст в кавычках.', 'string is text in quotes.') },
      { k: 'number', text: L3("number bu qo'shtirnoqsiz son, u hisoblanadi.", 'number — число без кавычек, оно считается.', 'number is a number without quotes, and it gets calculated.') },
      { k: 'boolean', text: L3("boolean bu true yoki false, ha yoki yo'q. typeof esa istalgan turni aytadi.", 'boolean — true или false, «да» или «нет». А typeof называет любой тип.', 'boolean is true or false, yes or no. And typeof names any type.') },
      { k: null, text: L3("Barakalla! Endi JavaScript'ning uchta asosiy turini bilasiz. Keyingi darsda operatorlar: hisoblaymiz va solishtiramiz!",
        'Ура! Теперь ты знаешь три главных типа JavaScript. На следующем уроке — операторы: будем считать и сравнивать!',
        'Hooray! Now you know JavaScript’s three main types. Next lesson: operators, we’ll calculate and compare!') }
    ],
    ask: L3("Uchta tur: string, number, boolean", 'Три типа: string, number, boolean', 'Three types: string, number, boolean'),
    roles: { riddle: L3('Matn va son yopishadi', 'Текст и число склеиваются', 'Text and a number glue'), string: L3("string: qo'shtirnoqda", 'string: в кавычках', 'string: in quotes'),
      number: L3('number: hisoblanadi', 'number: считается', 'number: gets calculated'), boolean: L3('boolean: true yoki false', 'boolean: true или false', 'boolean: true or false') }
  },
  s18: {
    eyebrow: L3("Xabarni yig'ing", 'Собери сообщение', 'Build the message'),
    say: L3("Endi plyusni o'zingiz ishlatasiz! Men konsolga tushunarli xabar chiqarmoqchiman. Qavs ichiga matn, plyus va quti nomini yozing: konsolda tepadagi yozuv chiqsin.",
      'Теперь плюс в твоих руках! Коди хочет вывести в консоль понятное сообщение. Впиши в скобки текст, плюс и имя коробки: пусть в консоли выйдет надпись сверху.',
      'Now you use the plus! Kodi wants a clear message in the console. Write text, a plus and a box name in the brackets so the console shows the line above.'),
    goal: L3('Konsolda chiqsin:', 'В консоли должно быть:', 'The console should show:'),
    rounds: [
      { pre: ['let coins = 50;'], want: L3('Tangalar: 50', 'Монеты: 50', 'Coins: 50'), uses: ['coins'], ph: L3('…', '…', '…'),
        sample: L3('"Tangalar: " + coins', '"Монеты: " + coins', '"Coins: " + coins'),
        ask: L3('Matnga coins qutisini yopishtiring', 'Приклей к тексту коробку coins', 'Glue the coins box to the text'),
        byHand: L3("Konsolda to'g'ri chiqdi, lekin ellikni qo'lda yozdingiz. Sonni coins qutisidan oling: tangalar o'zgarsa, xabar ham o'zi o'zgaradi.", 'В консоли верно, но пятьдесят вписано руками. Возьми число из коробки coins: монеты изменятся — и сообщение изменится само.', 'The console looks right, but you typed fifty by hand. Take the number from the coins box: if the coins change, the message changes too.'),
        ok: L3("Zo'r! Matn va son yopishdi. Endi ikkinchi xabar: tangalar va bonusni qo'shamiz.", 'Супер! Текст и число склеились. Теперь второе: сложим монеты и бонус.', 'Awesome! Text and a number glued together. Now the second one: let’s add the coins and the bonus.'),
        hints: [
          L3("Xabarning boshi matn, u qo'shtirnoq ichida bo'ladi. Keyin plyus va quti nomi keladi.", 'Начало сообщения — текст, он в кавычках. Потом идут плюс и имя коробки.', 'The start of the message is text, in quotes. Then come a plus and the box name.'),
          L3("Ikki nuqtadan keyingi bo'sh joy ham qo'shtirnoq ichida tursin, aks holda so'z va son yopishib qoladi.", 'Пробел после двоеточия тоже должен стоять внутри кавычек, иначе слово и число слипнутся.', 'The space after the colon goes inside the quotes too, otherwise the word and the number stick together.'),
          L3("Namunani ko'chirib yozing va ishga tushiring.", 'Перепиши образец и запусти.', 'Copy the example and run it.')
        ] },
      { pre: ['let coins = 50;', 'let bonus = 10;'], want: L3('60', '60', '60'), num: true, uses: ['coins', 'bonus'], ph: L3('…', '…', '…'),
        sample: L3('coins + bonus', 'coins + bonus', 'coins + bonus'),
        ask: L3("Tangalar va bonusni qo'shing", 'Сложи монеты и бонус', 'Add the coins and the bonus'),
        byHand: L3("Javob to'g'ri, lekin sonni qo'lda yozdingiz. Ikkala qutini ham nomi bilan oling: coins va bonus.", 'Ответ верный, но число вписано руками. Возьми обе коробки по имени: coins и bonus.', 'The answer is right, but you typed the number by hand. Take both boxes by name: coins and bonus.'),
        ok: L3("Qoyil! Son plyus son qo'shildi: oltmish.", 'Здорово! Число плюс число сложились: шестьдесят.', 'Great! Number plus number added up: sixty.'),
        hints: [
          L3("Bu safar matn kerak emas: ikkala qutida ham son turibdi.", 'Текст в этот раз не нужен: в обеих коробках числа.', 'No text this time: both boxes hold numbers.'),
          L3("Quti nomlarini qo'shtirnoqsiz yozing, o'rtasiga plyus qo'ying.", 'Имена коробок пиши без кавычек, а между ними поставь плюс.', 'Write the box names without quotes and put a plus between them.'),
          L3("Namunani ko'chirib yozing va ishga tushiring.", 'Перепиши образец и запусти.', 'Copy the example and run it.')
        ] }
    ],
    msgs: {
      empty: L3("Qavs ichi bo'm-bo'sh. Xabarni yozing.", 'Скобки пустые. Впиши сообщение.', 'The brackets are empty. Write the message.'),
      textNoQuote: L3("JavaScript matnni quti nomi deb o'yladi. Matn qo'shtirnoq ichida bo'lishi kerak.", 'JavaScript принял текст за имя коробки. Текст должен быть в кавычках.', 'JavaScript took the text for a box name. Text has to be in quotes.'),
      nameTypo: L3("Bunday quti yo'q. Quti nomini koddagidek, harfma-harf yozing.", 'Такой коробки нет. Напиши имя коробки как в коде, буква в букву.', 'There’s no such box. Write the box name exactly as in the code, letter by letter.'),
      noPlus: L3("Ikki qism o'rtasida plyus bo'lishi kerak: aynan u ularni birlashtiradi.", 'Между частями нужен плюс: именно он их соединяет.', 'There needs to be a plus between the parts: that’s what joins them.'),
      syntax: L3("JavaScript bu yozuvni tushunmadi. Oldin qo'shtirnoq ichida matn, keyin plyus, keyin quti nomi bo'lsin.", 'JavaScript не понял запись. Сначала текст в кавычках, потом плюс, потом имя коробки.', 'JavaScript didn’t understand that. First text in quotes, then a plus, then the box name.'),
      needBox: L3("Xabarda coins qutisi yo'q. Matndan keyin plyus qo'yib, coins qutisining nomini yozing.", 'В сообщении нет коробки coins. После текста поставь плюс и напиши имя коробки coins.', 'The message has no coins box. After the text, put a plus and write the box name coins.'),
      comma: L3("Vergul ham ishlaydi, lekin bugun plyusni mashq qilamiz. Vergul o'rniga plyus qo'ying.", 'Запятая тоже сработает, но сегодня тренируем плюс. Поставь плюс вместо запятой.', 'A comma works too, but today we’re practising the plus. Put a plus instead of the comma.'),
      nameQuoted: L3("coins so'zi qo'shtirnoq ichida qolib ketdi, shuning uchun u oddiy matn bo'lib chiqdi. Quti nomini qo'shtirnoqdan tashqarida yozing.", 'Слово coins осталось в кавычках, поэтому вышло обычным текстом. Имя коробки пиши вне кавычек.', 'The word coins ended up inside the quotes, so it came out as plain text. Write the box name outside the quotes.'),
      space: L3("Oz qoldi! Yopishtirganda bo'sh joy o'zi qo'yilmaydi. Ikki nuqtadan keyin, qo'shtirnoq ichiga bo'sh joy qo'ying.", 'Почти! При склейке пробел сам не ставится. Поставь пробел после двоеточия, внутри кавычек.', 'Almost! Gluing doesn’t add a space by itself. Put a space after the colon, inside the quotes.'),
      text: L3("Konsoldagi yozuv tepadagi namunaga o'xshamayapti. Matnni xuddi tepadagidek yozing.", 'Надпись в консоли не совпадает с образцом сверху. Напиши текст точно как там.', 'The console line doesn’t match the sample above. Write the text exactly like it.'),
      glued: L3("Javob yopishib qoldi! Qo'shtirnoq ichidagi son matn bo'ladi. Ikkala qutini qo'shtirnoqsiz qo'shing.", 'Ответ склеился! Число в кавычках — это текст. Сложи обе коробки без кавычек.', 'The answer got glued! A number in quotes is text. Add both boxes without quotes.'),
      namesQuoted: L3("Quti nomlari qo'shtirnoq ichida qolibdi, shuning uchun ular oddiy matn bo'lib yopishdi. Nomlarni qo'shtirnoqsiz yozing.", 'Имена коробок остались в кавычках, поэтому склеились как обычный текст. Пиши имена без кавычек.', 'The box names stayed inside quotes, so they glued like plain text. Write the names without quotes.'),
      numOther: L3("Bu oltmish emas. coins va bonus qutilarini qo'shing.", 'Это не шестьдесят. Сложи коробки coins и bonus.', 'That’s not sixty. Add the coins and bonus boxes.')
    },
    ok: L3("Mana, endi plyus siz uchun ikki xil ishlaydi: sonlarni qo'shadi, matnga esa yopishtiradi.", 'Вот теперь плюс работает на тебя двумя способами: складывает числа и приклеивает к тексту.', 'Now the plus works for you in two ways: it adds numbers and glues onto text.')
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { steps: 1, help: 1, hint1: 1, hint2: 1, hints: 1, why: 1, right: 1, rounds: 1, ok: 1, wrong: 1, below: 1, msgs: 1, works: 1, riddle: 1, picked: 1, pickStr: 1, pickBool: 1, noOut: 1, added: 1, cause: 1, byHand: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { q: 1, a: 1, v: 1, code: 1, opts: 1, lines: 1, bad: 1, name: 1, want: 1, sample: 1, ph: 1, ask: 1, pre: 1, uses: 1, num: 1, cause: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/
/*@FILE:../js1/jzones.jsx@*/

/*@FILE:j3-engine.jsx@*/

/*@FILE:j3-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css1/c1.css@*/
/*@FILE:../js1/j1.css@*/
/*@FILE:../js2/j2.css@*/
/*@FILE:j3.css@*/
/*@FILE:../js1/jfix.css@*/
/*@FILE:../js1/jzones.css@*/
`;
