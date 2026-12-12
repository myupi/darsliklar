// =============================================================================
// КУРС «JAVASCRIPT» · Урок 4 — «Операторы» (26.11.2026, заказчик: «делай следующий урок js»).
// Облик «Редактор», как уроки 1–3. Дети 11–14, проходят сами. Страницы в браузере нет (до DOM): «Память», консоль
// и новая полоса «Расчёт» — выражение по шагам. Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/js4/build.mjs → lessons/javascript/04-operatory.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 4 · «Операторы» · модуль js-m1 =====
//
// ЗАМЫСЕЛ. В игре Коди открылся магазин: монеты тратятся (+ - * /), нужно сравнивать — хватит ли на покупку (> <),
// проверять равенство (===, а не =). Полоса «Расчёт» показывает, как JavaScript считает выражение шаг за шагом.
// Загадка: Коди уверен, что 2 + 3 * 4 = 20; разгадка — умножение раньше: 14, а 20 — только со скобками.
// Дуга (18): крючок «магазин» → показ + - * / → какой знак → что в консоли → показ > < → true или false →
// сравнение целиком → показ === → = или === → что в консоли → показ порядка действий → поставь скобки →
// что в консоли → найди строку → выражение целиком → бой с боссом → верно или нет → вывод.
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'js-04-operatory',
  module: 'js-m1',
  lessonTitle: {
    uz: '4-dars. Operatorlar',
    ru: 'Урок 4. Операторы',
    en: 'Lesson 4. Operators'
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
  buy: L3('Qilich sotib olish', 'Купить меч', 'Buy a sword'),
  poor: L3('Tanga yetmaydi', 'Монет не хватает', 'Not enough coins'),
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  yes: L3("To'g'ri", 'Верно', 'True'),
  no: L3("Noto'g'ri", 'Неверно', 'False'),
  err: L3('Xato', 'Ошибка', 'Error'),
  mem: L3('Xotira', 'Память', 'Memory'),
  memEmpty: L3("Hozircha quti yo'q", 'Пока нет ни одной коробки', 'No boxes yet'),
  conEmpty: L3("Konsol hozircha bo'sh", 'Консоль пока пуста', 'The console is empty for now'),
  want: L3('Konsolda kerak:', 'В консоли нужно:', 'The console should show:'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3('Shartlar', 'Условия', 'Conditions'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  // Раунд-близнец после промаха (s4, s6, s9, s13): засчитывается, только если ответить и на похожий вопрос (методический разбор 02.12.2026).
  twinMore: L3("Shoshmang: bundan keyin yana bitta shunaqa savol bo'ladi.", 'Не спеши: после этого будет ещё один похожий вопрос.', 'Take your time: after this there will be one more like it.'),
  twinNext: L3("Endi shunga o'xshash savol.", 'Теперь похожий вопрос.', 'Now a similar one.'),
  types: { string: L3('matn', 'текст', 'text'), number: L3('son', 'число', 'number'), boolean: L3("ha / yo'q", 'да / нет', 'yes / no') }
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, ok, msgs, hints, help, why, right, wrong …; печатаются: eyebrow, ask, q, code, opts, v.
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  s1: {
    eyebrow: L3("Do'kon", 'Магазин', 'The shop'),
    say: L3("Salom! O'yinimda do'kon ochildi. Menda yuz tanga bor, qilich o'ttiz tanga turadi. Qilich sotib oling va kodga qarang: JavaScript nima hisoblayapti?",
      'Привет! В моей игре открылся магазин. У меня сто монет, меч стоит тридцать. Купи меч и смотри на код: что считает JavaScript?',
      'Hi! A shop opened in my game. I have a hundred coins, and a sword costs thirty. Buy a sword and watch the code: what is JavaScript calculating?'),
    buy: L3("Yana bitta sotib oling. Pastdagi Hisob qatoriga qarang.", 'Купи ещё один. Смотри на полосу «Расчёт» под кодом.', 'Buy one more. Watch the Calculation strip under the code.'),
    works: L3("Ko'rdingizmi? Minus tangalarni kamaytirdi, katta belgisi esa tanga yetadimi, deb so'radi. Oxirida javob false: o'n tanga o'ttizdan kichik. Bu belgilar operatorlar deyiladi. Operator, ya'ni amal belgisi degani.",
      'Видишь? Минус уменьшил монеты, а знак «больше» спросил, хватит ли монет. В конце ответ false: десять меньше тридцати. Такие знаки называются операторами.',
      'See? The minus reduced the coins, and the greater-than sign asked whether there are enough. At the end the answer is false: ten is less than thirty. These signs are called operators.'),
    riddle: L3("Bugun operatorlarni o'rganamiz. Lekin oldin bitta topishmoq bor. Ikki plyus uch karra to'rt nechchi bo'ladi? Menimcha, javob yigirma. Men haqmanmi? Dars oxirida bilib olamiz.",
      'Сегодня изучаем операторы. Но сначала загадка. Два плюс три, умножить на четыре. По-моему, ответ — двадцать. Прав ли я? Узнаем в конце урока.',
      'Today we learn operators. But first, a riddle. Two plus three times four. I think the answer is twenty. Am I right? We’ll find out at the end of the lesson.'),
    ask: L3("Qilich sotib oling", 'Купи меч', 'Buy a sword'),
    askMore: L3("Yana sotib oling", 'Купи ещё', 'Buy another'),
    askDone: L3("Topishmoq: ikki plyus uch karra to'rt, nechchi?", 'Загадка: два плюс три умножить на четыре — сколько?', 'Riddle: two plus three times four, how much?')
  },
  s2: {
    eyebrow: L3('Hisoblash', 'Считаем', 'Calculating'),
    say: L3("JavaScript kalkulyatordek hisoblaydi. To'rtta belgi bor. Hisob qatoriga bir qarang-chi: u har bir qadamni ko'rsatib boradi.",
      'JavaScript считает как калькулятор. Знаков четыре. Загляни в полосу «Расчёт»: она показывает каждый шаг.',
      'JavaScript calculates like a calculator. There are four signs. Take a look at the Calculation strip: it shows every step.'),
    steps: [
      L3("Plyus qo'shadi. Oldin JavaScript a o'rniga qutidagi o'nni qo'yadi, keyin besh qo'shadi: o'n besh.", 'Плюс складывает. Сначала JavaScript ставит вместо a десять из коробки, потом прибавляет пять: пятнадцать.', 'Plus adds. First JavaScript puts the ten from the box in place of a, then adds five: fifteen.'),
      L3("Minus ayiradi: yetti. Ko'paytirish esa yulduzcha bilan yoziladi, x harfi bilan emas: yigirma.", 'Минус вычитает: семь. А умножение пишут звёздочкой, не буквой x: двадцать.', 'Minus subtracts: seven. And multiplication is written with a star, not the letter x: twenty.'),
      L3("Bo'lish qiya chiziq bilan yoziladi. O'nni to'rtga bo'lsak, ikki butun o'ndan besh.", 'Деление пишут косой чертой. Десять разделить на четыре — два с половиной.', 'Division is written with a slash. Ten divided by four is two point five.')
    ],
    help: [
      L3("Hisob qatoriga qarang: qadam-baqadam javob chiqadi.", 'Смотри на полосу «Расчёт»: ответ получается шаг за шагом.', 'Watch the Calculation strip: the answer comes step by step.'),
      L3("Plyus, minus, yulduzcha ko'paytirish, qiya chiziq bo'lish. Quti nomi o'rniga uning qiymati qo'yiladi.", 'Плюс, минус, звёздочка — умножить, косая черта — разделить. Вместо имени коробки подставляется её значение.', 'Plus, minus, star for multiply, slash for divide. A box’s name is replaced with its value.'),
      L3("Xuddi telefondagi kalkulyator kabi, faqat endi siz unga buyruq yozasiz.", 'Как калькулятор в телефоне, только теперь команды пишешь ты.', 'Like the calculator on your phone, only now you write the commands.')
    ],
    ask: L3("JavaScript qanday hisoblashini kuzating", 'Смотри, как считает JavaScript', 'Watch how JavaScript calculates'),
    askDone: L3("Plyus, minus, yulduzcha, qiya chiziq", 'Плюс, минус, звёздочка, косая черта', 'Plus, minus, star, slash')
  },
  s3: {
    eyebrow: L3('Qaysi belgi?', 'Какой знак?', 'Which sign?'),
    say: L3("O'n ikki va uch o'rtasiga qaysi belgi qo'yilsa, konsolda kerakli son chiqadi? Belgini bosing.",
      'Какой знак поставить между двенадцатью и тремя, чтобы в консоли вышло нужное число? Нажми знак.',
      'Which sign between twelve and three gives the number we need in the console? Tap the sign.'),
    ask: L3("Kerakli son chiqadigan belgini tanlang", 'Выбери знак, чтобы вышло нужное число', 'Pick the sign that gives the number'),
    rounds: [
      { want: 4, a: '/', why: L3("O'n ikkini uchga bo'lsak, to'rt.", 'Двенадцать разделить на три — четыре.', 'Twelve divided by three is four.') },
      { want: 15, a: '+', why: L3("O'n ikki plyus uch, o'n besh.", 'Двенадцать плюс три — пятнадцать.', 'Twelve plus three is fifteen.') },
      { want: 36, a: '*', why: L3("O'n ikki karra uch, o'ttiz olti.", 'Двенадцать умножить на три — тридцать шесть.', 'Twelve times three is thirty-six.') }
    ],
    wrong: L3("Konsolda boshqa son chiqdi: {got}. Bizga {want} kerak.", 'В консоли вышло другое число: {got}. Нам нужно {want}.', 'The console showed a different number: {got}. We need {want}.'),
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Xuddi shunday!", 'Точно!', 'Exactly!'), L3("Topdingiz!", 'В точку!', 'Spot on!')],
    hint1: L3("Kerakli son o'n ikkidan kattami yoki kichikmi?", 'Нужное число больше двенадцати или меньше?', 'Is the number we need bigger or smaller than twelve?'),
    hint2: L3("Kattaroq bo'lsa, plyus yoki ko'paytirish. Kichikroq bo'lsa, minus yoki bo'lish.", 'Больше — плюс или умножение. Меньше — минус или деление.', 'Bigger: plus or multiply. Smaller: minus or divide.'),
    ok: L3("Barakalla! Siz to'rtta belgini bilasiz.", 'Молодец! Ты знаешь все четыре знака.', 'Well done! You know all four signs.')
  },
  s4: {
    eyebrow: L3('Konsolda nima?', 'Что в консоли?', 'What’s in the console?'),
    say: L3("Konsolda nima chiqishini taxmin qiling. Qutilardagi sonlarga qarang.", 'Угадай, что появится в консоли. Смотри на числа в коробках.', 'Guess what the console will show. Look at the numbers in the boxes.'),
    ask: L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will the console show?'),
    rounds: [
      { code: ['let price = 20;', 'let count = 3;', 'console.log(price * count);'], opts: ['23', '60', '203'], a: 1,
        why: L3("Yigirma karra uch, oltmish.", 'Двадцать умножить на три — шестьдесят.', 'Twenty times three is sixty.'),
        twin: { code: ['let cost = 15;', 'let n = 2;', 'console.log(cost * n);'], opts: ['152', '30', '17'], a: 1,
          why: L3("O'n besh karra ikki, o'ttiz.", 'Пятнадцать на два — тридцать.', 'Fifteen times two is thirty.') } },
      { code: ['let total = 100;', 'total = total - 35;', 'console.log(total);'], opts: ['135', '65', '100'], a: 1,
        why: L3("Yuzdan o'ttiz beshni ayirdik: oltmish besh.", 'Из ста вычли тридцать пять: шестьдесят пять.', 'A hundred minus thirty-five: sixty-five.'),
        twin: { code: ['let hp = 50;', 'hp = hp - 20;', 'console.log(hp);'], opts: ['70', '30', '50'], a: 1,
          why: L3("Ellikdan yigirmani ayirdik: o'ttiz.", 'Из пятидесяти вычли двадцать: тридцать.', 'Fifty minus twenty: thirty.') } },
      { code: ['let pizza = 8;', 'console.log(pizza / 2);'], opts: ['4', '16', '82'], a: 0,
        why: L3("Sakkizni ikkiga bo'lsak, to'rt.", 'Восемь разделить на два — четыре.', 'Eight divided by two is four.'),
        twin: { code: ['let cake = 12;', 'console.log(cake / 4);'], opts: ['3', '48', '124'], a: 0,
          why: L3("O'n ikkini to'rtga bo'lsak, uch.", 'Двенадцать на четыре — три.', 'Twelve divided by four is three.') } }
    ],
    right: [L3("Zo'r!", 'Здорово!', 'Nice!'), L3("Topdingiz!", 'В точку!', 'Spot on!'), L3("Xuddi shunday!", 'Точно!', 'Exactly!')],
    hint1: L3("Quti nomi o'rniga uning qiymatini qo'yib ko'ring.", 'Подставь вместо имени коробки её значение.', 'Put the box’s value in place of its name.'),
    hint2: L3("Yulduzcha ko'paytiradi, qiya chiziq bo'lib beradi, minus ayiradi.", 'Звёздочка умножает, косая черта делит, минус вычитает.', 'The star multiplies, the slash divides, minus subtracts.'),
    ok: L3("Ajoyib! Siz qutilar bilan hisoblaysiz.", 'Отлично! Ты считаешь с коробками.', 'Excellent! You calculate with boxes.')
  },
  s5: {
    eyebrow: L3('Katta yoki kichik', 'Больше или меньше', 'Greater or less'),
    say: L3("Endi solishtiramiz. JavaScript ikki sonni solishtirib, ha yoki yo'q deb javob beradi. Qani, konsolga qarab turing: qanaqa javob chiqarkin?",
      'Теперь сравниваем. JavaScript сравнивает два числа и отвечает «да» или «нет». Следи за консолью: какой ответ появится?',
      'Now we compare. JavaScript compares two numbers and answers yes or no. Keep an eye on the console: what answer will appear?'),
    steps: [
      L3("Katta belgisi so'raydi: chapdagisi kattami? Bir yuz yigirma yuzdan katta. Javob true, ya'ni ha degani.", 'Знак «больше» спрашивает: левое больше? Сто двадцать больше ста. Ответ true — «да».', 'The greater-than sign asks: is the left one bigger? A hundred twenty is bigger than a hundred. The answer is true, yes.'),
      L3("Kichik belgisi so'raydi: chapdagisi kichikmi? Bir yuz yigirma ellikdan kichikmi? Yo'q, shuning uchun javob false.", 'Знак «меньше» спрашивает: левое меньше? Сто двадцать меньше пятидесяти? Нет, поэтому ответ false.', 'The less-than sign asks: is the left one smaller? Is a hundred twenty smaller than fifty? No, so the answer is false.'),
      L3("Diqqat qiling: uch uchdan katta emas, ular teng. Shuning uchun javob false.", 'Внимание: три не больше трёх, они равны. Поэтому ответ false.', 'Careful: three isn’t bigger than three, they’re equal. So the answer is false.')
    ],
    help: [
      L3("Konsoldagi ko'k javoblarga qarang: true yoki false.", 'Смотри на синие ответы в консоли: true или false.', 'Look at the blue answers in the console: true or false.'),
      L3("Solishtirish javobi har doim boolean: true yoki false.", 'Ответ сравнения всегда boolean: true или false.', 'A comparison always answers with a boolean: true or false.'),
      L3("Xuddi o'yindagi rekord kabi: ochkongiz rekorddan kattami? Ha yoki yo'q.", 'Как рекорд в игре: твои очки больше рекорда? Да или нет.', 'Like a high score: is your score bigger than the record? Yes or no.')
    ],
    ask: L3("Solishtirishni kuzating", 'Смотри, как сравнивают', 'Watch the comparison'),
    askDone: L3("Solishtirish javobi: true yoki false", 'Ответ сравнения — true или false', 'A comparison answers true or false')
  },
  s6: {
    eyebrow: L3('true yoki false?', 'true или false?', 'true or false?'),
    say: L3("Konsolda true chiqadimi yoki false? Taxmin qiling.", 'В консоли будет true или false? Угадай.', 'Will the console show true or false? Guess.'),
    ask: L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will the console show?'),
    rounds: [
      { code: ['console.log(7 > 3);'], opts: ['true', 'false', 'err'], a: 0, why: L3("Yetti uchdan katta: true.", 'Семь больше трёх: true.', 'Seven is bigger than three: true.'),
        twin: { code: ['console.log(2 > 8);'], opts: ['true', 'false', 'err'], a: 1, why: L3("Ikki sakkizdan katta emas: false.", 'Два не больше восьми: false.', 'Two isn’t bigger than eight: false.') } },
      { code: ['console.log(5 < 2);'], opts: ['true', 'false', 'err'], a: 1, why: L3("Besh ikkidan kichik emas: false.", 'Пять не меньше двух: false.', 'Five isn’t smaller than two: false.'),
        twin: { code: ['console.log(1 < 6);'], opts: ['true', 'false', 'err'], a: 0, why: L3("Bir oltidan kichik: true.", 'Один меньше шести: true.', 'One is smaller than six: true.') } },
      { code: ['let lives = 0;', 'console.log(lives > 0);'], opts: ['true', 'false', 'err'], a: 1, why: L3("Nol noldan katta emas: false. Jon qolmadi.", 'Ноль не больше нуля: false. Жизней не осталось.', 'Zero isn’t bigger than zero: false. No lives left.'),
        twin: { code: ['let coins = 5;', 'console.log(coins > 0);'], opts: ['true', 'false', 'err'], a: 0, why: L3("Qutida besh, besh noldan katta: true. Tanga bor.", 'В коробке пять, пять больше нуля: true. Монеты есть.', 'The box holds five, five is bigger than zero: true. There are coins.') } },
      { code: ['console.log(10 > 10);'], opts: ['true', 'false', 'err'], a: 1, why: L3("Teng sonlar: biri ikkinchisidan katta emas, false.", 'Числа равны: одно не больше другого, false.', 'The numbers are equal: neither is bigger, false.'),
        twin: { code: ['console.log(4 < 4);'], opts: ['true', 'false', 'err'], a: 1, why: L3("To'rt to'rtdan kichik emas, ular teng: false.", 'Четыре не меньше четырёх, они равны: false.', 'Four isn’t smaller than four, they’re equal: false.') } }
    ],
    right: [L3("Topdingiz!", 'В точку!', 'Spot on!'), L3("To'g'ri!", 'Верно!', 'Right!'), L3("Xuddi shunday!", 'Точно!', 'Exactly!'), L3("Zo'r!", 'Здорово!', 'Nice!')],
    hint1: L3("Belgini o'qing: katta yoki kichik?", 'Прочитай знак: больше или меньше?', 'Read the sign: greater or less?'),
    hint2: L3("Teng sonlar uchun katta ham, kichik ham false beradi.", 'Для равных чисел и «больше», и «меньше» дают false.', 'For equal numbers both greater and less give false.'),
    ok: L3("Barakalla! Siz xuddi JavaScript kabi solishtiryapsiz.", 'Молодец! Ты сравниваешь как JavaScript.', 'Well done! You compare like JavaScript.')
  },
  s7: {
    eyebrow: L3('Daraja ochiladimi?', 'Уровень откроется?', 'Will the level unlock?'),
    say: L3("Yangi daraja ochko yuzdan katta bo'lsa ochiladi. Ikkinchi qatorga shuni tekshiradigan solishtirishni yozing.",
      'Новый уровень открывается, если очков больше ста. Напиши во второй строке сравнение, которое это проверяет.',
      'The new level unlocks if the score is bigger than a hundred. Write the comparison that checks it on the second line.'),
    ask: L3("Tekshiring: score yuzdan kattami?", 'Проверь: score больше 100?', 'Check: is score bigger than 100?'),
    msgs: {
      empty: L3("Bo'sh joyga solishtirish yozing.", 'Впиши сравнение в пропуск.', 'Type a comparison into the gap.'),
      notBool: L3("Qutiga son yoki matn tushdi. Solishtirish kerak: u true yoki false beradi.", 'В коробку попало число или текст. Нужно сравнение — оно даёт true или false.', 'A number or text landed in the box. We need a comparison: it gives true or false.'),
      noScore: L3("Solishtirishda score qutisi bo'lsin.", 'В сравнении должна быть коробка score.', 'The comparison must use the score box.'),
      no100: L3("Biz score qutisini yuz bilan solishtiramiz.", 'Сравниваем score со ста.', 'We compare score with a hundred.'),
      dir: L3("Javob false chiqdi. Belgi teskari: kichik belgisi «kichikmi» deb so'raydi.", 'Вышло false. Знак наоборот: «меньше» спрашивает «меньше ли?».', 'It came out false. The sign is backwards: less-than asks “is it smaller?”.'),
      eq: L3("Bu tenglikni tekshiradi. Bizga «kattami» kerak.", 'Это проверка на равенство. Нам нужно «больше ли».', 'That checks equality. We need “is it bigger”.'),
      syntax: L3("JavaScript buni tushunmadi. Shakl: quti nomi, belgi, son.", 'JavaScript не понял. Форма: имя коробки, знак, число.', 'JavaScript didn’t understand. The shape: box name, sign, number.')
    },
    hints: [
      L3("Solishtirishda uch qism bor: score, belgi va yuz.", 'В сравнении три части: score, знак и сто.', 'A comparison has three parts: score, a sign and a hundred.'),
      L3("Katta belgisi kerak: o'tkir uchi kichik songa, yuzga qaraydi.", 'Нужен знак «больше»: острым углом к меньшему числу, к ста.', 'We need greater-than: its sharp tip points at the smaller number, a hundred.'),
      L3("Namunani ko'chirib yozing.", 'Перепиши образец.', 'Copy the example.')
    ],
    ok: L3("Zo'r! Qutida true: yangi daraja ochildi!", 'Супер! В коробке true: новый уровень открыт!', 'Awesome! The box holds true: the new level is unlocked!')
  },
  s8: {
    eyebrow: L3('Tengmi?', 'Равно?', 'Equal?'),
    say: L3("Ikki narsa tengmi? Buning uchun uchta tenglik belgisi bor. Keling, qatorma-qator ko'rib chiqamiz.", 'Равны ли две вещи? Для этого есть три знака равно подряд. Давай разберём строку за строкой.', 'Are two things equal? There are three equals signs in a row for that. Let’s go through it line by line.'),
    steps: [
      L3("Uchta tenglik belgisi so'raydi: ikkalasi bir xilmi? Qutida besh, besh bilan bir xil: true.", 'Три знака равно спрашивают: одинаковы ли? В коробке пять, с пятью одинаково: true.', 'Three equals signs ask: are they the same? The box holds five, same as five: true.'),
      L3("Besh yettiga teng emas: false.", 'Пять не равно семи: false.', 'Five isn’t equal to seven: false.'),
      L3("Qiziq joy: qo'shtirnoqdagi besh va oddiy besh. Biri matn, biri son. Uchta tenglik belgisi turni ham tekshiradi, shuning uchun false.", 'Интересно: пять в кавычках и просто пять. Одно — текст, другое — число. Три знака равно проверяют и тип, поэтому false.', 'Here’s the catch: five in quotes and plain five. One is text, the other a number. Triple equals checks the type too, so false.'),
      L3("Esingizda bo'lsin: bitta tenglik belgisi qutiga soladi, uchta tenglik belgisi solishtiradi.", 'Запомни: один знак равно кладёт в коробку, три знака равно — сравнивают.', 'Remember: one equals sign puts into a box, three equals signs compare.')
    ],
    help: [
      L3("Har bir qatorni konsoldagi javob bilan solishtiring.", 'Сравни каждую строку с ответом в консоли.', 'Compare each line with its answer in the console.'),
      L3("Uchta tenglik belgisi: qiymat ham, tur ham bir xil bo'lsa, true.", 'Три знака равно: true, если совпадает и значение, и тип.', 'Triple equals: true when both the value and the type match.'),
      L3("Xuddi parol kabi: bitta harf yoki belgi farq qilsa, kirolmaysiz.", 'Как пароль: отличается одна буква или знак — не войдёшь.', 'Like a password: one letter or symbol off and you can’t get in.')
    ],
    ask: L3("Tenglik tekshiruvini kuzating", 'Смотри, как проверяют равенство', 'Watch how equality is checked'),
    askDone: L3("Bitta teng — sol, uchta teng — solishtir", 'Один знак равно — положить, три — сравнить', 'One equals: put in. Three: compare')
  },
  s9: {
    eyebrow: L3('Bitta yoki uchta?', 'Один или три?', 'One or three?'),
    say: L3("Har bir vazifaga qaysi belgi kerak: bitta tenglik belgisimi yoki uchtami?", 'Какой знак нужен в каждой задаче: один знак равно или три?', 'Which sign does each job need: one equals sign or three?'),
    ask: L3("Qaysi belgi kerak?", 'Какой знак нужен?', 'Which sign is needed?'),
    rounds: [
      { q: L3("score qutisiga 10 sonini soling", 'Положи в коробку score число 10', 'Put 10 into the score box'), a: '=', why: L3("Qutiga solish uchun bitta tenglik belgisi kerak.", 'Положить в коробку — один знак равно.', 'Putting into a box: one equals sign.'),
        twin: { q: L3("coins qutisiga 50 sonini soling", 'Положи в коробку coins число 50', 'Put 50 into the coins box'), a: '=', why: L3("Bu ham qutiga solish: bitta tenglik belgisi.", 'Это тоже «положить в коробку»: один знак.', 'This is putting into a box too: one sign.') } },
      { q: L3("Tekshiring: score o'nga tengmi?", 'Проверь: score равно 10?', 'Check: is score equal to 10?'), a: '===', why: L3("Tekshirish uchun uchta tenglik belgisi kerak.", 'Проверка — три знака равно.', 'Checking: three equals signs.'),
        twin: { q: L3("Tekshiring: level uchga tengmi?", 'Проверь: level равно 3?', 'Check: is level equal to 3?'), a: '===', why: L3("Yana savol: tengmi? Demak, uchta tenglik belgisi.", 'Снова вопрос «равно ли?»: три знака.', 'Again the question “is it equal?”: three signs.') } },
      { q: L3("Tekshiring: answer qirq ikkiga tengmi?", 'Проверь: answer равно 42?', 'Check: is answer equal to 42?'), a: '===', why: L3("Savol: tengmi? Demak, uchta tenglik belgisi.", 'Вопрос «равно ли?» — значит, три знака.', 'The question is “is it equal?”, so three signs.'),
        twin: { q: L3("Tekshiring: lives nolga tengmi?", 'Проверь: lives равно 0?', 'Check: is lives equal to 0?'), a: '===', why: L3("Bu ham savol: uchta tenglik belgisi.", 'Это тоже вопрос: три знака.', 'This is a question too: three signs.') } },
      { q: L3("lives qutisiga 3 sonini soling", 'Положи в коробку lives число 3', 'Put 3 into the lives box'), a: '=', why: L3("Bu yana qutiga solish: bitta tenglik belgisi.", 'Это снова «положить в коробку»: один знак.', 'This is putting into a box again: one sign.'),
        twin: { q: L3("level qutisiga 2 sonini soling", 'Положи в коробку level число 2', 'Put 2 into the level box'), a: '=', why: L3("Qutiga solish: bitta tenglik belgisi.", 'Положить в коробку: один знак.', 'Putting into a box: one sign.') } }
    ],
    right: [L3("Zo'r!", 'Здорово!', 'Nice!'), L3("Xuddi shunday!", 'Точно!', 'Exactly!'), L3("Topdingiz!", 'В точку!', 'Spot on!'), L3("To'g'ri!", 'Верно!', 'Right!')],
    hint1: L3("Vazifani o'qing: biror narsa solinyaptimi yoki so'ralyaptimi?", 'Прочитай задачу: что-то кладут или спрашивают?', 'Read the job: is something being put in or asked?'),
    hint2: L3("Qutiga solish uchun bitta tenglik belgisi kerak. «Tengmi?» deb so'rash uchun esa uchta.", 'Положить — один знак. Спросить «равно ли?» — три.', 'Putting in: one sign. Asking “is it equal?”: three.'),
    ok: L3("Ajoyib! Endi bitta va uchta tenglik belgisini adashtirmaysiz.", 'Отлично! Теперь один и три знака равно не перепутать.', 'Excellent! Now you won’t mix up one and three equals signs.')
  },
  s10: {
    eyebrow: L3('Konsolda nima?', 'Что в консоли?', 'What’s in the console?'),
    say: L3("Uchta tenglik belgisi nima deydi? Tur va harflarga diqqat qiling.", 'Что скажут три знака равно? Следи за типами и буквами.', 'What will triple equals say? Watch the types and letters.'),
    ask: L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will the console show?'),
    rounds: [
      { code: ['let age = "12";', 'console.log(age === 12);'], opts: ['true', 'false', 'err'], a: 1, why: L3("age qutisida qo'shtirnoqdagi o'n ikki, ya'ni matn. Matn va son: turlari har xil, false.", 'В age двенадцать в кавычках — текст. Текст и число: типы разные, false.', 'age holds twelve in quotes, which is text. Text and a number: different types, false.') },
      { code: ['console.log(3 + 2 === 5);'], opts: ['true', 'false', 'err'], a: 0, why: L3("Oldin uch plyus ikki, besh. Keyin besh beshga teng: true.", 'Сначала три плюс два — пять. Потом пять равно пяти: true.', 'First three plus two is five. Then five equals five: true.') },
      { code: ['console.log("Kodi" === "kodi");'], opts: ['true', 'false', 'err'], a: 1, why: L3("Katta va kichik harf farq qiladi: false.", 'Большая и маленькая буква различаются: false.', 'A capital and a small letter differ: false.') },
      { code: ['let x = 10;', 'console.log(x === 10);'], opts: ['true', 'false', 'err'], a: 0, why: L3("Qutida o'n, o'n bilan bir xil: true.", 'В коробке десять, совпадает с десятью: true.', 'The box holds ten, the same as ten: true.') }
    ],
    right: [L3("Xuddi shunday!", 'Точно!', 'Exactly!'), L3("Topdingiz!", 'В точку!', 'Spot on!'), L3("Zo'r!", 'Здорово!', 'Nice!'), L3("To'g'ri!", 'Верно!', 'Right!')],
    hint1: L3("Turi bir xilmi? Harflar bir xilmi?", 'Типы одинаковые? Буквы одинаковые?', 'Same type? Same letters?'),
    hint2: L3("Uchta tenglik belgisi hamma narsa bir xil bo'lsagina true beradi.", 'Три знака равно дают true, только если всё совпадает.', 'Triple equals gives true only if everything matches.'),
    ok: L3("Barakalla! Tenglikni aniq tekshirasiz.", 'Молодец! Ты точно проверяешь равенство.', 'Well done! You check equality precisely.')
  },
  s11: {
    eyebrow: L3('Qaysi biri oldin?', 'Что сначала?', 'What goes first?'),
    say: L3("Bir qatorda bir nechta belgi bo'lsa, qaysi biri oldin bajariladi? Qani, Hisob qatorida ko'ramiz.",
      'Если в строке несколько знаков, что выполняется первым? Давай проверим в полосе «Расчёт».',
      'If a line has several signs, which runs first? Let’s check in the Calculation strip.'),
    steps: [
      L3("Ko'paytirish va bo'lish oldin bajariladi, keyin qo'shish va ayirish. Uch karra to'rt, o'n ikki. Keyin ikki qo'shiladi: o'n to'rt.", 'Умножение и деление выполняются раньше, потом сложение и вычитание. Три на четыре — двенадцать. Потом прибавляем два: четырнадцать.', 'Multiplication and division go first, then addition and subtraction. Three times four is twelve. Then add two: fourteen.'),
      L3("Qavs tartibni o'zgartiradi: qavs ichi birinchi. Ikki plyus uch, besh. Keyin besh karra to'rt: yigirma.", 'Скобки меняют порядок: сначала то, что в скобках. Два плюс три — пять. Потом пять на четыре — двадцать.', 'Brackets change the order: inside the brackets goes first. Two plus three is five. Then five times four: twenty.'),
      L3("Xuddi matematika darsidagidek. Boshqa tartib kerak bo'lsa, qavs qo'ying.", 'Как на уроке математики. Нужен свой порядок — ставь скобки.', 'Just like in math class. If you need a different order, add brackets.')
    ],
    help: [
      L3("Hisob qatorida qaysi qism birinchi hisoblanganiga qarang.", 'Смотри в полосе «Расчёт», что посчитано первым.', 'See in the Calculation strip what was worked out first.'),
      L3("Oldin qavslar, keyin ko'paytirish va bo'lish, oxirida qo'shish va ayirish.", 'Сначала скобки, потом умножение и деление, в конце сложение и вычитание.', 'First brackets, then multiplication and division, last addition and subtraction.'),
      L3("Xuddi ovqat tayyorlash kabi: tartib boshqa bo'lsa, natija ham boshqa.", 'Как в готовке: другой порядок — другой результат.', 'Like cooking: a different order gives a different result.')
    ],
    ask: L3("Amallar tartibini kuzating", 'Смотри на порядок действий', 'Watch the order of operations'),
    askDone: L3("Oldin qavs, keyin ko'paytirish, oxirida plyus", 'Сначала скобки, потом умножение, в конце плюс', 'Brackets, then multiply, then plus')
  },
  s12: {
    eyebrow: L3("Qavs qo'ying", 'Поставь скобки', 'Add brackets'),
    say: L3("Ikki jamoa bor: birida ikki o'yinchi, birida to'rt. Oltmish tangani hammasiga teng bo'lamiz, har biriga o'ntadan tegishi kerak. Lekin JavaScript o'ttiz to'rt chiqardi! Qavs qo'ying, sonlarni o'zgartirmang.",
      'Есть две команды: в одной два игрока, в другой четыре. Делим шестьдесят монет на всех поровну, каждому должно выйти по десять. А JavaScript выдал тридцать четыре! Поставь скобки, числа не меняй.',
      'There are two teams: two players in one, four in the other. We share sixty coins equally, ten each. But JavaScript got thirty-four! Add brackets, don’t change the numbers.'),
    ask: L3("each qutisida 10 bo'lsin: qavs qo'ying", 'Пусть в each будет 10: поставь скобки', 'Make each 10: add brackets'),
    msgs: {
      still: L3("Yana o'ttiz to'rt: bo'lish birinchi bajarildi, to'rt esa keyin qo'shildi. O'yinchilar sonini qavsga oling.", 'Снова тридцать четыре: деление выполнилось первым, а четыре прибавилось потом. Возьми количество игроков в скобки.', 'Thirty-four again: division went first, and four was added after. Put the number of players in brackets.'),
      same: L3("Bo'lish qavssiz ham birinchi edi: bu qavs hech narsani o'zgartirmadi. Qavs oldin hisoblanishi kerak bo'lgan qismni o'rasin.", 'Деление и без скобок было первым — эти скобки ничего не изменили. Скобки должны обнимать то, что считается раньше.', 'Division went first even without brackets, so these brackets changed nothing. Wrap what must be worked out first.'),
      nums: L3("Sonlarni o'zgartirmang: oltmish, ikki va to'rt qolsin. Faqat qavs qo'ying.", 'Числа не меняй: шестьдесят, два и четыре. Только скобки.', 'Don’t change the numbers: sixty, two and four. Just brackets.'),
      other: L3("O'n chiqmadi. Qavs qaysi qismni o'rab turganini tekshiring: oldin o'yinchilarni sanash kerak.", 'Десять не вышло. Проверь, что взято в скобки: сначала надо сосчитать игроков.', 'Ten didn’t come out. Check what’s in the brackets: count the players first.'),
      syntax: L3("JavaScript buni tushunmadi. Qavslar juft bo'lsin: ochuvchi va yopuvchi.", 'JavaScript не понял. Скобки должны быть парой: открывающая и закрывающая.', 'JavaScript didn’t understand. Brackets come in pairs: opening and closing.')
    },
    hints: [
      L3("Oldin nimani bilishimiz kerak: o'yinchilar nechta?", 'Что нужно узнать сначала: сколько игроков?', 'What do we need first: how many players?'),
      L3("Ikki plyus to'rt birinchi hisoblansin, keyin oltmish shunga bo'linsin.", 'Пусть сначала посчитается два плюс четыре, а потом шестьдесят разделится на это.', 'Let two plus four go first, then divide sixty by that.'),
      L3("Ikki plyus to'rtni qavsga oling.", 'Возьми два плюс четыре в скобки.', 'Put two plus four in brackets.')
    ],
    ok: L3("Ajoyib! Oldin o'yinchilar sanaldi: olti. Oltmishni oltiga bo'lsak, har biriga o'n tanga!", 'Отлично! Сначала сосчитали игроков — шесть. Шестьдесят на шесть — каждому по десять!', 'Excellent! First the players were counted: six. Sixty divided by six is ten each!')
  },
  s13: {
    eyebrow: L3('Tartibni hisoblang', 'Посчитай по порядку', 'Work it out in order'),
    say: L3("Amallar tartibini eslab, konsolda nima chiqishini toping.", 'Вспомни порядок действий и найди, что выйдет в консоли.', 'Remember the order of operations and find what the console shows.'),
    ask: L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will the console show?'),
    rounds: [
      { code: ['console.log(10 - 2 * 3);'], opts: ['24', '4', '14'], a: 1, why: L3("Oldin ikki karra uch, olti. O'ndan oltini ayirsak, to'rt qoladi.", 'Сначала два на три — шесть. Десять минус шесть — четыре.', 'First two times three is six. Ten minus six is four.'),
        twin: { code: ['console.log(12 - 2 * 5);'], opts: ['50', '2', '7'], a: 1, why: L3("Oldin ikki karra besh, o'n. O'n ikkidan o'nni ayirsak, ikki.", 'Сначала два на пять — десять. Двенадцать минус десять — два.', 'First two times five is ten. Twelve minus ten is two.') } },
      { code: ['console.log((10 - 2) * 3);'], opts: ['24', '4', '16'], a: 0, why: L3("Qavs birinchi: sakkiz. Sakkiz karra uch: yigirma to'rt.", 'Скобки первыми: восемь. Восемь на три — двадцать четыре.', 'Brackets first: eight. Eight times three: twenty-four.'),
        twin: { code: ['console.log((12 - 2) * 5);'], opts: ['50', '2', '10'], a: 0, why: L3("Qavs birinchi: o'n. O'n karra besh, ellik.", 'Скобки первыми: десять. Десять на пять — пятьдесят.', 'Brackets first: ten. Ten times five is fifty.') } },
      { code: ['console.log(8 / 2 + 2);'], opts: ['2', '6', '8'], a: 1, why: L3("Oldin bo'lish: to'rt. Keyin ikki qo'shamiz: olti.", 'Сначала деление: четыре. Потом прибавляем два: шесть.', 'Division first: four. Then add two: six.'),
        twin: { code: ['console.log(9 / 3 + 1);'], opts: ['2', '4', '10'], a: 1, why: L3("Oldin bo'lish: uch. Keyin bir qo'shamiz: to'rt.", 'Сначала деление: три. Плюс один — четыре.', 'Division first: three. Plus one: four.') } }
    ],
    right: [L3("Topdingiz!", 'В точку!', 'Spot on!'), L3("Zo'r!", 'Здорово!', 'Nice!'), L3("Xuddi shunday!", 'Точно!', 'Exactly!')],
    hint1: L3("Qavs bormi? Ko'paytirish yoki bo'lish bormi?", 'Есть скобки? Есть умножение или деление?', 'Are there brackets? Any multiply or divide?'),
    hint2: L3("Qavs, keyin ko'paytirish va bo'lish, keyin plyus va minus.", 'Скобки, потом умножение и деление, потом плюс и минус.', 'Brackets, then multiply and divide, then plus and minus.'),
    ok: L3("Barakalla! Amallar tartibi sizga tanish.", 'Молодец! Порядок действий тебе знаком.', 'Well done! You know the order of operations.')
  },
  // Угадайка перед показом порядка действий (часть 1, экран G7 — tools/qism/conf-javascript/h2guess.mjs, name 'G7', key 'g7'; 02.12.2026).
  g7: {
    eyebrow: L3('Topishmoq', 'Загадка', 'The riddle'),
    ask: L3('Taxmin qiling: konsolda nima chiqadi?', 'Угадай: что появится в консоли?', 'Guess: what will the console show?'),
    say: [
      { text: L3("Dars boshidagi topishmoq esingizdami? Men javob yigirma, degandim. Mana o'sha misol kodda. Taxmin qiling: konsolga nima chiqadi?", 'Помнишь загадку из начала урока? Я говорил, что выйдет двадцать. Вот тот самый пример в коде. Угадай: что появится в консоли?', 'Remember the riddle from the start? I said twenty. Here’s that sum in code. Guess: what will the console show?'), k: null },
      { text: L3("O'n to'rt?! Yigirma emas ekan. Nimaga shunday bo'ldi? Hozir Hisob qatorida ko'rib chiqamiz.", 'Четырнадцать?! Не двадцать. Почему так? Сейчас разберём в полосе «Расчёт».', 'Fourteen?! Not twenty. Why? Let’s look at the Calculation strip.'), k: null }
    ],
    code: ['let total = 2 + 3 * 4;', 'console.log(total);'], opts: ['20', '14', '24'], a: 1,
    right: L3("Topdingiz! Men esa yigirma deb o'ylagandim.", 'Угадал! А я думал — двадцать.', 'You got it! I thought twenty.'),
    wrong: L3("Qani, JavaScript nima derkin?", 'Посмотрим, что скажет JavaScript!', 'Let’s see what JavaScript says!')
  },
  s14: {
    eyebrow: L3('Buzilgan qator', 'Сломанная строка', 'The broken line'),
    say: L3("Voy, kodim buzilib qolibdi! Qizil xabarga va o'ng tomondagi raqamga qarang, keyin buzilgan qatorni bosing.", 'Ой, мой код сломался! Посмотри на красное сообщение и номер справа, потом нажми сломанную строку.', 'Oops, my code broke! Look at the red message and the number on the right, then tap the broken line.'),
    ask: L3("Buzilgan qatorni bosing", 'Нажми сломанную строку', 'Tap the broken line'),
    rounds: [
      { lines: ['let price = 20;', 'let total = price x 2;', 'console.log(total);'], bad: 1, why: L3("Ikkinchi qatorda ko'paytirish x harfi bilan yozilgan. JavaScript tilida yulduzcha kerak.", 'Во второй строке умножение написано буквой x. В JavaScript нужна звёздочка.', 'On the second line multiplication is written with the letter x. JavaScript needs a star.') },
      { lines: ['let lives = 3;', 'lives = lives - 1;', 'console.log(lives > );'], bad: 2, why: L3("Uchinchi qatorda katta belgisidan keyin son yo'q.", 'В третьей строке после знака «больше» нет числа.', 'On the third line there’s no number after the greater-than sign.') }
    ],
    wrong: L3("Bu qatorda buzilgan joy yo'q. Qizil xabardagi raqam boshqa qatorni ko'rsatyapti.", 'В этой строке ошибки нет. Номер в красном сообщении указывает на другую строку.', 'This line has no mistake. The number in the red message points to another line.'),
    right: L3("Topildi!", 'Есть!', 'Found it!'),
    hint1: L3("Qizil xabarning o'ng tomonida raqam bor. U qator raqami.", 'Справа у красного сообщения есть число. Это номер строки.', 'There’s a number on the right of the red message. It’s the line number.'),
    hint2: L3("Raqamni toping va koddagi o'sha qatorni bosing.", 'Найди число и нажми эту строку в коде.', 'Find the number and tap that line in the code.'),
    ok: L3("Ajoyib! Operator xatolarini ham topa olasiz.", 'Здорово! Ты находишь и ошибки в операторах.', 'Awesome! You can find operator mistakes too.')
  },
  s15: {
    eyebrow: L3('Jami narx', 'Итоговая цена', 'The total'),
    say: L3("Qilich yigirma besh tanga, qalqon o'n besh. Bizga uchta to'plam kerak: har birida qilich va qalqon. Jami narxni sword, shield va count qutilari bilan hisoblang. Amallar tartibini unutmang!",
      'Меч стоит двадцать пять монет, щит — пятнадцать. Нужно три комплекта: в каждом меч и щит. Посчитай итог через коробки sword, shield и count. Не забудь про порядок действий!',
      'A sword costs twenty-five coins, a shield fifteen. We need three sets, each with a sword and a shield. Work out the total with the sword, shield and count boxes. Don’t forget the order of operations!'),
    ask: L3("Uchta to'plam narxini sword, shield va count bilan hisoblang", 'Посчитай цену трёх комплектов через sword, shield и count', 'Work out the price of three sets with sword, shield and count'),
    msgs: {
      empty: L3("Bo'sh joyga ifoda yozing.", 'Впиши выражение в пропуск.', 'Type an expression into the gap.'),
      names: L3("Javob to'g'ri, lekin sonlarni emas, quti nomlarini yozing: sword, shield va count.", 'Ответ верный, но пиши не числа, а имена коробок: sword, shield и count.', 'The answer is right, but write the box names, not the numbers: sword, shield and count.'),
      order: L3("Hisobga qarang: ko'paytirish plyusdan oldin bajarildi, uchga faqat qalqon ko'paytirildi. Oldin qilich va qalqonni qo'shish kerak. Buning uchun nima ishlatamiz?", 'Посмотри на «Расчёт»: умножение выполнилось раньше плюса, на три умножился только щит. Сначала нужно сложить меч и щит. Что для этого нужно?', 'Look at the calculation: the multiplication ran before the plus, so only the shield was multiplied by three. First the sword and the shield must be added. What do we need for that?'),
      count: L3("Bu bitta to'plamning narxi. Bizga esa uchta to'plam kerak.", 'Это цена одного комплекта. А нужно три.', 'That’s the price of one set. We need three.'),
      value: L3("Qutiga boshqa son tushdi. Har bir to'plamda qilich va qalqon bor, to'plamlar uchta: oldin nima hisoblanadi?", 'В коробку попало другое число. В каждом комплекте меч и щит, комплектов три: что считаем сначала?', 'A different number landed in the box. Each set has a sword and a shield, and there are three sets: what do we work out first?'),
      name: L3("Bunday quti yo'q. Nomlar: sword, shield va count, kichik harflar bilan.", 'Такой коробки нет. Имена: sword, shield и count, маленькими буквами.', 'There’s no such box. The names are sword, shield and count, in lowercase.'),
      syntax: L3("JavaScript buni tushunmadi. Qavslar juft bo'lsin, nomlar o'rtasida belgi tursin.", 'JavaScript не понял. Скобки должны быть парой, между именами — знак.', 'JavaScript didn’t understand. Brackets come in pairs, and there’s a sign between the names.')
    },
    hints: [
      L3("Oldin bitta to'plam narxi: qilich plyus qalqon. Keyin uni uchga ko'paytiramiz.", 'Сначала цена одного комплекта: меч плюс щит. Потом умножаем на три.', 'First the price of one set: sword plus shield. Then multiply by three.'),
      L3("Qo'shish birinchi bajarilishi uchun uni qavsga olamiz.", 'Чтобы сложение выполнилось первым, берём его в скобки.', 'To make the addition go first, put it in brackets.'),
      L3("Namunani ko'chirib yozing.", 'Перепиши образец.', 'Copy the example.')
    ],
    ok: L3("Zo'r! Bir yuz yigirma tanga. Qavs tufayli oldin qo'shildi, keyin JavaScript uchga ko'paytirdi!", 'Супер! Сто двадцать монет. Скобки сделали сложение первым, а потом JavaScript умножил на три!', 'Awesome! One hundred twenty coins. The brackets made the addition go first, then JavaScript multiplied by three!')
  },
  s16: {
    eyebrow: L3('Boss jangi', 'Бой с боссом', 'Boss fight'),
    say: L3("Bossda yuz jon bor. Mening zarbam yigirma besh, men to'rt marta uraman. Boss joni aynan nolga tushgandagina yengiladi. Oxirgi qatorga «joni nolga tengmi?» deb so'raydigan belgini yozing. true chiqsa, g'alaba!",
      'У босса сто жизней. Мой удар — двадцать пять, и я бью четыре раза. Босс побеждён, только когда жизней ровно ноль. Впиши в последнюю строку знак, который спрашивает «жизни равны нулю?». Выйдет true — победа!',
      'The boss has a hundred health. My hit is twenty-five, and I hit four times. The boss is defeated only when its health is exactly zero. In the last line, type the sign that asks “is the health equal to zero?”. If it says true, we win!'),
    ask: L3("Bossni yenging: oxirgi qatorda true chiqsin", 'Победи босса: в последней строке должно выйти true', 'Defeat the boss: make the last line show true'),
    msgs: {
      empty: L3("Bo'sh joyga belgi yozing.", 'Впиши знак в пропуск.', 'Type a sign into the gap.'),
      assign: L3("Bitta tenglik belgisi solishtirmaydi: u bossHp qutisiga nolni soldi, konsolda esa nol chiqdi. Bizga «tengmi?» degan savol kerak.", 'Один знак равно не сравнивает: он положил ноль в коробку bossHp, и в консоли вышел ноль. Нам нужен вопрос «равно ли?».', 'One equals sign doesn’t compare: it put zero into the bossHp box, and the console showed zero. We need the question “is it equal?”.'),
      two: L3("Ikkita tenglik belgisi ham bor, lekin biz uchtasini yozamiz: u turini ham tekshiradi. Yana bitta tenglik belgisini qo'shing.", 'Два знака равно тоже бывают, но мы пишем три: они проверяют ещё и тип. Добавь ещё один знак.', 'Two equals signs exist too, but we write three: they check the type as well. Add one more sign.'),
      cmp: L3("false chiqdi: nol noldan katta ham, kichik ham emas. Bizga «kattami?» emas, «tengmi?» degan savol kerak.", 'Вышло false: ноль не больше и не меньше нуля. Нам нужен не вопрос «больше ли?», а «равно ли?».', 'It came out false: zero is neither bigger nor smaller than zero. We need the question “is it equal?”, not “is it bigger?”.'),
      other: L3("Bu belgi «tengmi?» deb so'ramaydi. Boss joni aynan nol bo'lganda yengiladi: tenglikni qaysi belgi tekshiradi?", 'Этот знак не спрашивает «равно ли?». Босс побеждён, когда жизней ровно ноль: какой знак проверяет равенство?', 'This sign doesn’t ask “is it equal?”. The boss is defeated when its health is exactly zero: which sign checks equality?'),
      syntax: L3("JavaScript buni tushunmadi. Bo'sh joyga faqat belgi yozing: harf ham, son ham kerak emas.", 'JavaScript не понял. Впиши в пропуск только знак: ни букв, ни чисел не нужно.', 'JavaScript didn’t understand. Type only a sign into the gap: no letters or numbers.')
    },
    hints: [
      L3("Oxirgi qator nimani so'rashi kerak? Bossning joni nolga tengmi?", 'Что должна спросить последняя строка? Жизни босса равны нулю?', 'What should the last line ask? Is the boss’s health equal to zero?'),
      L3("Tenglikni uchta tenglik belgisi tekshiradi.", 'Равенство проверяют три знака равно.', 'Equality is checked with three equals signs.'),
      L3("Bo'sh joyga uchta tenglik belgisini yozing.", 'Впиши в пропуск три знака равно.', 'Type three equals signs into the gap.')
    ],
    ok: L3("G'alaba! Bossning joni aynan nol, uchta tenglik belgisi true dedi: boss yengildi!", 'Победа! У босса ровно ноль, три знака равно ответили true — босс побеждён!', 'Victory! The boss has exactly zero, and the three equals signs answered true: the boss is defeated!')
  },
  s17: {
    eyebrow: L3('Tekshiruv', 'Проверка', 'Check'),
    say: L3("Qani, o'zingizni sinab ko'ring! Har bir gapni o'qing-da, «To'g'ri» yoki «Noto'g'ri» tugmasini bosing.", 'А теперь проверь себя! Читай каждое утверждение и жми «Верно» или «Неверно».', 'Now test yourself! Read each statement and tap “True” or “False”.'),
    ask: L3("To'g'rimi yoki noto'g'rimi?", 'Верно или нет?', 'True or false?'),
    rounds: [
      { q: L3("2 + 3 * 4 natijasi 20.", '2 + 3 * 4 даёт 20.', '2 + 3 * 4 gives 20.'), a: false, why: L3("Yo'q, ko'paytirish oldin: o'n to'rt.", 'Нет, умножение первым: четырнадцать.', 'No, multiplication first: fourteen.') },
      { q: L3("Solishtirish javobi true yoki false bo'ladi.", 'Ответ сравнения — true или false.', 'A comparison answers true or false.'), a: true, why: L3("Ha, bu boolean.", 'Да, это boolean.', 'Yes, it’s a boolean.') },
      { q: L3("Bitta tenglik belgisi ikki narsani solishtiradi.", 'Один знак равно сравнивает две вещи.', 'One equals sign compares two things.'), a: false, why: L3("Yo'q, u qutiga soladi. Solishtirish uchun uchta tenglik belgisi kerak.", 'Нет, он кладёт в коробку. Сравнивают три знака равно.', 'No, it puts into a box. Comparing takes three.') },
      { q: L3('"5" === 5 natijasi false.', '"5" === 5 даёт false.', '"5" === 5 gives false.'), a: true, why: L3("Ha, turlari har xil.", 'Да, типы разные.', 'Yes, the types differ.') },
      { q: L3("Ko'paytirish x harfi bilan yoziladi.", 'Умножение пишут буквой x.', 'Multiplication is written with the letter x.'), a: false, why: L3("Yo'q, yulduzcha bilan.", 'Нет, звёздочкой.', 'No, with a star.') }
    ],
    right: [L3("Xuddi shunday!", 'Точно!', 'Exactly!'), L3("Zo'r!", 'Здорово!', 'Nice!'), L3("Topdingiz!", 'В точку!', 'Spot on!'), L3("To'g'ri!", 'Верно!', 'Right!')],
    hint1: L3("Darsda ko'rganlaringiz esingizdami?", 'Вспомни, что было на уроке.', 'Remember what you saw in the lesson.'),
    hint2: L3("Ko'paytirish oldin bajariladi. Solishtirish true yoki false beradi. Bitta tenglik belgisi qiymatni qutiga soladi, uchta tenglik belgisi solishtiradi.", 'Умножение первым, сравнение даёт true или false, один знак равно кладёт, три — сравнивают.', 'Multiply first, comparisons give true or false, one equals puts in, three compare.'),
    ok: L3("Ajoyib! Siz operatorlarni bilasiz.", 'Отлично! Ты знаешь операторы.', 'Excellent! You know the operators.')
  },
  s18: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    say: [
      { k: 'riddle', text: L3("Esingizdami, men ikki plyus uch karra to'rt yigirma bo'ladi, degandim? Xato qilibman! Ko'paytirish oldin bajariladi: o'n to'rt. Yigirma faqat qavs bilan chiqadi.",
        'Помнишь, я говорил, что два плюс три умножить на четыре — двадцать? Я ошибся! Умножение выполняется первым: четырнадцать. Двадцать выйдет только со скобками.',
        'Remember when I said two plus three times four is twenty? I was wrong! Multiplication goes first: fourteen. Twenty only comes with brackets.') },
      { k: 'math', text: L3("Plyus, minus, yulduzcha va qiya chiziq bilan JavaScript hisoblaydi.", 'С плюсом, минусом, звёздочкой и косой чертой JavaScript считает.', 'With plus, minus, star and slash, JavaScript calculates.') },
      { k: 'cmp', text: L3("Katta va kichik belgilari solishtiradi va true yoki false beradi.", 'Знаки «больше» и «меньше» сравнивают и дают true или false.', 'Greater-than and less-than compare and give true or false.') },
      { k: 'eq', text: L3("Uchta tenglik belgisi tenglikni tekshiradi, bitta tenglik belgisi esa qutiga soladi.", 'Три знака равно проверяют равенство, а один — кладёт в коробку.', 'Three equals signs check equality, while one puts into a box.') },
      { k: null, text: L3("Barakalla! Endi JavaScript siz uchun hisoblaydi va solishtiradi. Keyingi darsda shartlarni o'rganamiz: true yoki false javobiga qarab, dastur o'zi qaror qiladi!",
        'Ура! Теперь JavaScript считает и сравнивает для тебя. На следующем уроке — условия: по true или false программа сама принимает решение!',
        'Hooray! Now JavaScript calculates and compares for you. Next lesson: conditions, the program decides by itself based on true or false!') }
    ],
    ask: L3("Operatorlar: hisob va solishtirish", 'Операторы: счёт и сравнение', 'Operators: math and comparison'),
    roles: { riddle: L3("Ko'paytirish plyusdan oldin", 'Умножение раньше плюса', 'Multiply before plus'), math: L3('+ - * /  hisoblaydi', '+ - * /  считают', '+ - * /  do the maths'),
      cmp: L3('> <  →  true / false', '> <  →  true / false', '> <  →  true / false'), eq: L3('===  tengmi?', '===  равно?', '===  equal?') }
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { steps: 1, help: 1, hint1: 1, hint2: 1, hints: 1, why: 1, right: 1, rounds: 1, ok: 1, wrong: 1, msgs: 1, works: 1, riddle: 1, poor: 1, buy: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { q: 1, a: 1, v: 1, code: 1, opts: 1, lines: 1, bad: 1, want: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/
/*@FILE:../js1/jzones.jsx@*/

/*@FILE:j4-engine.jsx@*/

/*@FILE:j4-screens.jsx@*/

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
/*@FILE:j4.css@*/
/*@FILE:../js1/jfix.css@*/
/*@FILE:../js1/jzones.css@*/
`;
