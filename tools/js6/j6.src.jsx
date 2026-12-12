// =============================================================================
// КУРС «JAVASCRIPT» · Урок 11 — «else if: много веток» (урок 6 плана, часть 1; 02.12.2026).
// Облик «Редактор», как уроки 1–10. Дети 11–14, проходят сами. Страницы в браузере нет (до DOM): «Память», консоль,
// «Расчёт», выполнение по шагам; новое — цепочка if / else if / else: вопросы сверху вниз, первый true останавливает,
// вопросы ниже «не проверялись». Короткий урок одной темы (9 экранов) — сразу файл части 06q1.
// Сборка: node tools/js6/build.mjs → lessons/javascript/06q1-usloviya-2.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 11 · «else if: много веток» · модуль js-m1 =====
//
// ЗАМЫСЕЛ (общее решение методиста и редактора узбекского, 02.12.2026). Игра Kodi Run: в конце уровня — медаль по
// очкам. Коди написал два if подряд — одному игроку выпали две медали. Загадка: «и с else if за сто пятьдесят выйдут обе
// медали»; разгадка (итог) — JavaScript останавливается на первом true.
// Дуга (9): крючок «две медали» → показ цепочки (два запуска) → какая медаль (близнецы) → впиши else if → порядок
// сундуков → бронза по правилу → почини код (строка и исправление) → три пути для жизней → вывод.
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'js-06q1-usloviya-2',
  module: 'js-m1',
  lessonTitle: {
    uz: "11-dars. else if: ko'p yo'l",
    ru: 'Урок 11. else if: много веток',
    en: 'Lesson 11. else if: many branches'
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
  runN: L3('Ishga tushirish', 'Запуск', 'Run'),
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  yes: L3("To'g'ri", 'Верно', 'True'),
  no: L3("Noto'g'ri", 'Неверно', 'False'),
  err: L3('Xato', 'Ошибка', 'Error'),
  mem: L3('Xotira', 'Память', 'Memory'),
  memEmpty: L3("Hozircha quti yo'q", 'Пока нет ни одной коробки', 'No boxes yet'),
  conEmpty: L3("Konsol hozircha bo'sh", 'Консоль пока пуста', 'The console is empty for now'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3('&& va ||: VA hamda YOKI', 'И и ИЛИ: && и ||', 'AND and OR: && and ||'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  twinNext: L3("Endi shunga o'xshash savol.", 'Теперь похожий вопрос.', 'Now a similar one.'),
  unchecked: L3("so'ralmadi", 'не проверялось', 'not checked'),
  expected: L3('Kerak', 'Ожидается', 'Expected'),
  got: L3('Chiqdi', 'Вышло', 'Got'),
  colScore: L3('Ochko', 'Очки', 'Score'),
  colCoins: L3('Tanga', 'Монеты', 'Coins'),
  colLives: L3('Jon', 'Жизни', 'Lives'),
  livesBtns: L3('Jon soni', 'Жизней', 'Lives')
};

// Тексты в консоли (подставляются в код каждого языка)
const OUT = {
  gold: L3('Oltin medal!', 'Золотая медаль!', 'Gold medal!'),
  silver: L3('Kumush medal!', 'Серебряная медаль!', 'Silver medal!'),
  bronze: L3('Bronza medal!', 'Бронзовая медаль!', 'Bronze medal!'),
  again: L3("Yana urinib ko'ring", 'Попробуй ещё раз', 'Try again'),
  both: L3('Ikkala medal', 'Обе медали', 'Both medals'),
  diamond: L3('Olmos sandiq', 'Алмазный сундук', 'Diamond chest'),
  goldCh: L3('Oltin sandiq', 'Золотой сундук', 'Gold chest'),
  plainCh: L3('Oddiy sandiq', 'Простой сундук', 'Plain chest'),
  noCh: L3("Sandiq yo'q", 'Сундука нет', 'No chest'),
  go: L3('Oldinga!', 'Вперёд!', 'Go for it!'),
  careful: L3("Ehtiyot bo'ling!", 'Осторожно!', 'Careful!'),
  over: L3('Game over', 'Game over', 'Game over'),
  champ: L3('Chempion!', 'Чемпион!', 'Champion!'),
  good: L3('Yaxshi!', 'Хорошо!', 'Good!'),
  train: L3('Yana mashq qiling', 'Потренируйся ещё', 'Practise more'),
  bothTw: L3('Ikkalasi ham', 'Оба', 'Both')
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, two, riddle, why, no, right, hint1–3, hints, msgs, miss, fixNo, wrong, wrongLine, below,
// hint3Line, r3say, lit, ok …; печатаются: eyebrow, ask, askDone, askFix, askTry, goal, goal3, ph, opts, example, roles.
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  s1: {
    eyebrow: L3('Ikkita medal', 'Две медали', 'Two medals'),
    ask: L3('Kodni ishga tushiring', 'Запусти код', 'Run the code'),
    say: L3("Salom! O'yinimda endi medallar bor: har bir daraja oxirida o'yinchi ochkosiga qarab medal oladi. Mana, kodim. Ishga tushiring-chi, bir yuz ellik ochkoga qanday medal chiqarkin?",
      'Привет! В моей игре теперь есть медали: в конце каждого уровня игрок получает медаль по своим очкам. Вот мой код. Запусти: какая медаль выйдет за сто пятьдесят очков?',
      'Hi! My game has medals now: at the end of every level, the player gets a medal for their score. Here’s my code. Run it: which medal will a hundred and fifty points get?'),
    two: L3("Voy, bitta o'yinchiga ikkita medal chiqdi: oltin ham, kumush ham! Ikkala shart ham true bo'ldi, ikkala if ham o'z blokini bajardi. Lekin o'yinchiga bitta medal kerak.",
      'Ой, одному игроку выпали две медали: и золото, и серебро! Оба условия стали true, и оба if выполнили свои блоки. А игроку нужна одна медаль.',
      'Whoa, one player got two medals: gold and silver! Both conditions came out true, and both ifs ran their blocks. But the player needs just one medal.'),
    riddle: L3("Eshitdim, buning uchun else if degan so'z bor ekan. Lekin menimcha, u yordam bermaydi: bir yuz ellik yuzdan ham katta, ellikdan ham katta. Demak, baribir ikkala medal chiqadi. Nima deysiz, to'g'ri aytyapmanmi? Dars davomida bilib olamiz.",
      'Говорят, для этого есть слово else if. Но по-моему, оно не поможет: сто пятьдесят больше и ста, и пятидесяти. Значит, всё равно выйдут обе медали. Прав ли я? Узнаем по ходу урока.',
      'I’ve heard there’s a word for this: else if. But I think it won’t help: a hundred and fifty is more than a hundred, and more than fifty too. So both medals will still come out. Am I right? We’ll find out during the lesson.'),
    askDone: L3("Topishmoq: else if bilan ham ikkala medal chiqadimi?", 'Загадка: с else if всё равно выйдут обе медали?', 'Riddle: with else if, will both medals still come out?')
  },
  s2: {
    eyebrow: L3("Uch yo'l", 'Три пути', 'Three paths'),
    ask: L3('Qaysi xabar chiqarkin? Kuzatib turing', 'Какое сообщение выйдет? Следи', 'Which message will appear? Keep watching'),
    askDone: L3("Birinchi true javobida to'xtaydi", 'Останавливается на первом true', 'It stops at the first true'),
    say: L3("Men kodni o'zgartirdim: endi unda uchta yo'l bor. Ochko saksonta. Qani, JavaScript qaysi yo'ldan ketarkin? Kuzatib turing.",
      'Я переделал код: теперь в нём три пути. Очков восемьдесят. Посмотрим, каким путём пойдёт JavaScript? Следи.',
      'I changed the code: now it has three paths. The score is eighty. Let’s see which path JavaScript takes. Keep watching.'),
    steps: [
      L3("Birinchi savol: sakson yuzdan kattami? Hisob qatoriga qarang: yo'q, false. Oltin medal bloki o'tkazib yuborildi.",
        'Первый вопрос: восемьдесят больше ста? Смотри на «Расчёт»: нет, false. Блок с золотой медалью пропущен.',
        'First question: is eighty greater than a hundred? Look at the Calculation: no, false. The gold medal block is skipped.'),
      L3("Endi to'rtinchi qatordagi savol: sakson ellikdan kattami? Ha, true! Kumush medal chiqdi.",
        'Теперь вопрос в четвёртой строке: восемьдесят больше пятидесяти? Да, true! Вышла серебряная медаль.',
        'Now the question on line four: is eighty greater than fifty? Yes, true! A silver medal came out.'),
      L3("else bloki esa o'chib qoldi: JavaScript unga kirmadi. To'rtinchi qatordagi so'z else if, ya'ni aks holda agar degani. U o'z savolini faqat tepadagi savolning javobi false bo'lganda beradi.",
        'А блок else погас: JavaScript в него не зашёл. Слово в четвёртой строке — else if, то есть «иначе, если». Он задаёт свой вопрос, только когда ответ на вопрос выше — false.',
        'And the else block went grey: JavaScript didn’t go in. The word on line four is else if, meaning otherwise, if. It asks its question only when the answer to the question above is false.'),
      L3("Endi ochko o'ttizta. O'ttiz yuzdan katta emas, ellikdan ham katta emas: ikkala savolga javob false.",
        'Теперь очков тридцать. Тридцать не больше ста и не больше пятидесяти: на оба вопроса ответ false.',
        'Now the score is thirty. Thirty isn’t greater than a hundred, or than fifty: both answers are false.'),
      L3("Savollar tugadi, shuning uchun else ishladi va «Yana urinib ko'ring» degan xabar chiqdi. Demak, JavaScript savollarni tepadan pastga, bittalab beradi va uchta yo'ldan faqat bittasini tanlaydi.",
        'Вопросы кончились, поэтому сработал else: «Попробуй ещё раз». Значит, JavaScript задаёт вопросы сверху вниз, по одному, и из трёх путей выбирает только один.',
        'No questions left, so else ran: Try again. So JavaScript asks the questions top to bottom, one by one, and picks only one path of the three.')
    ],
    help: [
      L3("Ikkinchi va to'rtinchi qator yonidagi true va false yozuvlariga, keyin Hisob qatoriga qarang.",
        'Смотри на метки true и false у второй и четвёртой строк, потом на «Расчёт».',
        'Look at the true and false labels on lines two and four, then at the Calculation.'),
      L3("Savollar tepadan pastga, bittalab beriladi. Javob birinchi marta true bo'lganda JavaScript to'xtaydi.",
        'Вопросы задаются сверху вниз, по одному. На первом true JavaScript останавливается.',
        'Questions are asked top to bottom, one by one. At the first true, JavaScript stops.'),
      L3("Hayotda ham shunday: yomg'ir yog'sa, soyabon olaman. Aks holda, agar quyosh charaqlasa, kepka kiyaman. Aks holda hech narsa olmayman.",
        'В жизни так же: если идёт дождь, беру зонт. Иначе, если светит солнце, надеваю кепку. Иначе ничего не беру.',
        'Same in life: if it’s raining, I take an umbrella. Otherwise, if it’s sunny, I wear a cap. Otherwise I take nothing.')
    ]
  },
  s3: {
    eyebrow: L3('Qaysi medal?', 'Какая медаль?', 'Which medal?'),
    ask: L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?'),
    say: L3("Endi taxmin qilish navbati sizda. Kod o'sha-o'sha, faqat ochko boshqacha. Birinchi savolda topishmoqni tekshiramiz: bir yuz ellik ochkoga nechta medal chiqarkin?",
      'Теперь угадываешь ты. Код тот же, другие только очки. Первый вопрос проверяет загадку: сколько медалей выйдет за сто пятьдесят очков?',
      'Now it’s your turn to guess. Same code, only the score changes. The first question tests the riddle: how many medals will a hundred and fifty points get?'),
    opts: L3(['Oltin medal!', 'Kumush medal!', 'Ikkala medal', "Yana urinib ko'ring"], ['Золотая медаль!', 'Серебряная медаль!', 'Обе медали', 'Попробуй ещё раз'], ['Gold medal!', 'Silver medal!', 'Both medals', 'Try again']),
    rounds: [
      { v: 150, a: 0,
        why: L3("Bir yuz ellik yuzdan katta: true. JavaScript shu yerda to'xtadi, to'rtinchi qatordagi savol umuman berilmadi.",
          'Сто пятьдесят больше ста: true. Тут JavaScript и остановился, вопрос в четвёртой строке даже не задавался.',
          'A hundred and fifty is greater than a hundred: true. JavaScript stopped right there; the question on line four wasn’t even asked.'),
        no: {
          both: L3("Qarang: to'rtinchi qatordagi savol umuman berilmadi. Javob birinchi marta true bo'lgandan keyin JavaScript qolgan savollarni bermaydi.",
            'Смотри: вопрос в четвёртой строке вообще не задавался. После первого true JavaScript остальные вопросы не задаёт.',
            'Look: the question on line four was never asked. After the first true, JavaScript asks no more questions.'),
          silver: L3("Bir yuz ellik yuzdan katta-ku! Birinchi savolning o'zi true bo'ldi.",
            'Сто пятьдесят же больше ста! Уже первый вопрос дал true.',
            'A hundred and fifty is greater than a hundred! The very first question came out true.')
        },
        twin: { v: 9, a: 0,
          opts: L3(['Chempion!', 'Yaxshi!', 'Ikkalasi ham', 'Yana mashq qiling'], ['Чемпион!', 'Хорошо!', 'Оба', 'Потренируйся ещё'], ['Champion!', 'Good!', 'Both', 'Practise more']),
          why: L3("To'qqiz yettidan katta: true. Keyingi savol berilmadi.", 'Девять больше семи: true. Следующий вопрос не задавался.', 'Nine is greater than seven: true. The next question wasn’t asked.') } },
      { v: 101, a: 0,
        why: L3("Bir yuz bir yuzdan katta, bir ochkoga bo'lsa ham: true. Ellikdan ham katta, lekin bu savol umuman berilmadi, oltin medal chiqdi.", 'Сто один больше ста, пусть всего на одно очко: true. Он больше и пятидесяти, но этот вопрос даже не задавался — вышло золото.', 'A hundred and one is greater than a hundred, even if only by one point: true. It’s greater than fifty too, but that question was never asked, so gold came out.'),
        no: {
          silver: L3("Yo'q, bir yuz bir yuzdan katta-ku! Birinchi savolning o'zi true bo'ldi, kumush haqidagi savolga navbat kelmadi.", 'Нет, сто один же больше ста! Уже первый вопрос дал true, до вопроса про серебро очередь не дошла.', 'No, a hundred and one is greater than a hundred! The very first question came out true, so the silver question never got its turn.'),
          both: L3("Ikkala savol ham true bo'lardi, lekin JavaScript birinchisida to'xtadi: ikkinchi savol berilmadi.", 'Оба вопроса дали бы true, но JavaScript остановился на первом: второй вопрос не задавался.', 'Both questions would be true, but JavaScript stopped at the first: the second was never asked.')
        },
        twin: { v: 8, a: 0,
          why: L3("Sakkiz yettidan katta: true. To'rtdan ham katta, lekin bu savol berilmadi: «Chempion!» xabari chiqdi.", 'Восемь больше семи: true. Больше и четырёх, но этот вопрос не задавался: вышло «Чемпион!».', 'Eight is greater than seven: true. It’s greater than four too, but that question wasn’t asked: Champion! came out.') } },
      { v: 100, a: 1,
        why: L3("Yuz yuzdan katta emas, ular teng: false. Keyingi savol: yuz ellikdan katta, true. Kumush medal chiqdi.", 'Сто не больше ста, они равны: false. Следующий вопрос: сто больше пятидесяти, true. Вышло серебро.', 'A hundred isn’t greater than a hundred, they’re equal: false. Next question: a hundred is greater than fifty, true. Silver came out.'),
        no: {
          gold: L3("Yuz yuzdan kattami? Yo'q, aynan yuz, ular teng. Katta belgisi tenglikda false beradi.", 'Сто больше ста? Нет, ровно сто, они равны. Знак «больше» при равенстве даёт false.', 'Is a hundred greater than a hundred? No, it’s exactly a hundred, they’re equal. Greater-than gives false when they’re equal.')
        },
        twin: { v: 7, a: 1,
          why: L3("Yetti yettidan katta emas, ular teng: false. To'rtdan esa katta: «Yaxshi!» xabari chiqdi.", 'Семь не больше семи, они равны: false. А четырёх больше: вышло «Хорошо!».', 'Seven isn’t greater than seven, they’re equal: false. But it’s greater than four: Good! came out.') } }
    ],
    right: [L3("To'ppa-to'g'ri!", 'В точку!', 'Spot on!'), L3('Xuddi shunday!', 'Точно!', 'Exactly!'), L3('Topdingiz!', 'Верно!', 'You got it!')],
    hint1: L3("Tepadan boshlang: birinchi savolga javob true yoki false?", 'Начни сверху: ответ на первый вопрос — true или false?', 'Start at the top: is the first answer true or false?'),
    hint2: L3("Javob birinchi marta true bo'lganda to'xtang: pastdagi savollar berilmaydi. Hammasi false bo'lsa, else ishlaydi.",
      'Остановись на первом true: вопросы ниже не задаются. Если всё false, работает else.',
      'Stop at the first true: the questions below aren’t asked. If all are false, else runs.'),
    hint3: L3("Hisob qatori ochildi: birinchi savolning javobiga qarang.", 'Открылся «Расчёт»: посмотри ответ на первый вопрос.', 'The Calculation is open: look at the answer to the first question.'),
    ok: L3("Zo'r! Siz tepadan pastga o'qib, javob birinchi marta true bo'lgan joyda to'xtayapsiz.", 'Супер! Ты читаешь сверху вниз и останавливаешься там, где ответ впервые true.', 'Awesome! You read top to bottom and stop where the answer is true for the first time.')
  },
  s4: {
    eyebrow: L3('Ikkinchi savol', 'Второй вопрос', 'The second question'),
    ask: L3("Bo'sh joyga so'z yozing va ishga tushiring", 'Впиши слова в пропуск и запусти', 'Type the words in the gap and run'),
    ph: L3("so'zlar", 'слова', 'words'),
    say: L3("Endi navbat sizga! To'rtinchi qatordan ikki so'z tushib qolibdi. Qaysi ikki so'z yangi savolni faqat tepadagi javob false bo'lganda beradi? Shularni yozing-da, ishga tushiring.",
      'Теперь твоя очередь! Из четвёртой строки пропали два слова. Впиши такие, чтобы новый вопрос задавался, только когда ответ выше — false. Потом запусти.',
      'Your turn! Two words dropped out of line four. Type the ones that ask a new question only when the answer above is false. Then run it.'),
    msgs: {
      empty: L3("Bo'sh joyga so'z yozing.", 'Впиши слова в пропуск.', 'Type the words into the gap.'),
      joined: L3("Oz qoldi! Bu ikki alohida so'z: ularning o'rtasida bo'sh joy bo'ladi.", 'Почти! Это два отдельных слова, между ними пробел.', 'Close! These are two separate words, with a space between them.'),
      elseOnly: L3("else o'zi savol bermaydi. Yana bir savol berish uchun undan keyin savol beradigan so'z kerak.",
        'else сам вопросов не задаёт. Чтобы спросить ещё раз, после него нужно слово, которое задаёт вопрос.',
        'else doesn’t ask questions on its own. To ask again, it needs the question word after it.'),
      ifOnly: L3("Qarang: bir yuz ellik ochkoga yana ikkita medal chiqdi. if savolni qaytadan beradi, oltin berilgan bo'lsa ham. Bu yerga aks holda agar degan so'zlar kerak.",
        'Смотри: за сто пятьдесят снова две медали. if задаёт вопрос заново, даже если золото уже выдано. Здесь нужно «иначе, если».',
        'Look: a hundred and fifty points got two medals again. if asks all over again, even though gold was already given. Here you need otherwise, if.'),
      caps: L3("JavaScript bu so'zlarni faqat kichik harflar bilan taniydi.", 'JavaScript узнаёт эти слова только маленькими буквами.', 'JavaScript only knows these words in lowercase.'),
      withCond: L3("Shart allaqachon turibdi. Bo'sh joyga faqat so'zlarni yozing.", 'Условие уже стоит. Впиши в пропуск только слова.', 'The condition is already there. Type only the words into the gap.'),
      other: L3("JavaScript buni tanimadi. Bu yerga yangi savol beradigan ikki so'z kerak.", 'JavaScript этого не узнал. Здесь нужны два слова, которые задают новый вопрос.', 'JavaScript didn’t recognise that. You need two words here that ask a new question.')
    },
    hints: [
      L3("Aks holda agar degan gapni o'zingiz biladigan so'zlar bilan qanday yozasiz?", 'Как записать «иначе, если» словами, которые ты уже знаешь?', 'How do you write otherwise, if with words you already know?'),
      L3("Birinchi so'zni o'tgan darsda ko'rgansiz: aks holda degani. Ikkinchisi esa savol beradigan so'z.",
        'Первое слово — из прошлого урока, «иначе». Второе — слово, которое задаёт вопрос.',
        'The first word is from last lesson: otherwise. The second is the word that asks a question.'),
      L3("Namunani ko'chirib yozing.", 'Перепиши образец.', 'Copy the example.')
    ],
    example: L3('else if', 'else if', 'else if'),
    ok: L3("Barakalla! Bir yuz ellikka faqat oltin, saksonga kumush, o'ttizga esa «Yana urinib ko'ring» xabari chiqdi. Har safar faqat bitta xabar chiqdi.",
      'Ура! За сто пятьдесят только золото, за восемьдесят серебро, за тридцать «Попробуй ещё раз». Каждый раз одно сообщение.',
      'Hooray! A hundred and fifty gets only gold, eighty gets silver, thirty gets Try again. One message every time.')
  },
  s5: {
    eyebrow: L3('Sandiqlar tartibi', 'Порядок сундуков', 'Chest order'),
    ask: L3("Shartlarni to'g'ri tartibda bosing", 'Нажимай условия в правильном порядке', 'Tap the conditions in the right order'),
    say: L3("Voy, besh yuz tangam bor edi, lekin menga oddiy sandiq chiqdi! Olmos sandiq qayoqqa ketdi? Shartlarni qaytadan, to'g'ri tartibda bosing: birinchi bosganingiz if bo'ladi, keyingilari else if.",
      'Ой, у меня было пятьсот монет, а выпал простой сундук! Куда делся алмазный? Нажми условия заново в правильном порядке: первое станет if, следующие — else if.',
      'Whoa, I had five hundred coins, but I got a plain chest! Where did the diamond chest go? Tap the conditions again in the right order: the first becomes if, the next ones else if.'),
    miss: {
      p1_10: L3("Unday emas: besh yuz o'ndan katta, javob darrov true. Keyingi savollar berilmaydi, olmos sandiq hech qachon chiqmaydi.",
        'Не так: пятьсот больше десяти, ответ сразу true. Остальные вопросы не задаются, алмазный сундук не выпадет никогда.',
        'Not quite: five hundred is greater than ten, so the answer is true straight away. The other questions aren’t asked, and the diamond chest never comes out.'),
      p1_100: L3("Oz qoldi! Besh yuz yuzdan ham katta: oltin sandiq chiqib qoladi. Lekin besh yuz tangaga olmos sandiq kerak.",
        'Почти! Пятьсот больше и ста: выпадет золотой сундук. А за пятьсот монет положен алмазный.',
        'Close! Five hundred is greater than a hundred too, so the gold chest comes out. But five hundred coins should get the diamond one.'),
      p2_10: L3("Hechqisi yo'q! Bir yuz ellik tanga o'ndan katta, shuning uchun oddiy sandiq chiqadi. Oltin sandiqqa navbat kelmaydi.",
        'Ничего страшного! Сто пятьдесят больше десяти, поэтому выпадет простой сундук. До золотого очередь не дойдёт.',
        'No worries! A hundred and fifty is greater than ten, so the plain chest comes out. The gold chest never gets its turn.')
    },
    hints: [
      L3("Besh yuz tanga qaysi shartlarga true beradi? Hammasiga!", 'Пятьсот монет — для каких условий true? Для всех!', 'Which conditions are true for five hundred coins? All of them!'),
      L3("Katta belgisi bo'lsa, katta son tepada turadi: eng katta sonli savol birinchi, eng kichigi oxirida.", 'Со знаком «больше» большое число стоит выше: вопрос с самым большим числом — первым, с самым маленьким — последним.', 'With greater-than, the bigger number goes on top: the question with the biggest number first, the smallest last.'),
      L3("Yonib turgan kartochkani bosing.", 'Нажми подсвеченную карточку.', 'Tap the highlighted card.')
    ],
    ok: L3("Mana, tuzaldi! Besh yuzga olmos, bir yuz ellikka oltin, ellikka oddiy sandiq, beshga esa sandiq yo'q. Katta son tepada turgani uchun har bir sandiq o'z egasini topdi.",
      'Вот, исправлено! Пятьсот — алмазный, сто пятьдесят — золотой, пятьдесят — простой, а за пять сундука нет. Большое число стоит выше, поэтому каждый сундук нашёл своего хозяина.',
      'There, fixed! Five hundred gets diamond, a hundred and fifty gold, fifty plain, and five gets no chest. The biggest number is on top, so every chest found its owner.')
  },
  s6: {
    eyebrow: L3('Bronza medal', 'Бронза', 'Bronze'),
    ask: L3("Qoidaga mos qator yozing", 'Напиши строку под правило', 'Write the line for the rule'),
    goal: L3("Qoida: ochko yigirmadan ko'p bo'lsa, bronza medal", 'Правило: очков больше двадцати — бронза', 'Rule: more than twenty points gets bronze'),
    ph: L3("so'zlar va shart", 'слова и условие', 'words and condition'),
    say: L3("Endi uchinchi medal ham bo'lsin: bronza. Qoidani o'qing-da, bo'sh joyga butun qatorni yozing: yangi savol va uning sharti. Keyin ishga tushiring.",
      'Пусть будет и третья медаль — бронза. Прочитай правило и впиши в пропуск всю строку: новый вопрос и его условие. Потом запусти.',
      'Let’s add a third medal: bronze. Read the rule and type the whole line into the gap: the new question and its condition. Then run it.'),
    msgs: {
      empty: L3("Bo'sh joyga yangi savol qatorini yozing.", 'Впиши в пропуск строку с новым вопросом.', 'Type the line with the new question into the gap.'),
      edge: L3("Oz qoldi! Lekin aynan yigirma ochko ham bronza oldi. Qoida esa yigirmadan ko'p, deydi.",
        'Почти! Но ровно двадцать очков тоже получили бронзу. А правило — больше двадцати.',
        'Close! But exactly twenty points got bronze too. The rule says more than twenty.'),
      dir: L3("Belgi teskari bo'lib qoldi: besh ochko bronza oldi, o'ttiz ochko esa olmadi. Qoida yigirmadan ko'p, deydi.",
        'Знак наоборот: пять очков получили бронзу, а тридцать — нет. Правило — больше двадцати.',
        'The sign is backwards: five points got bronze, and thirty didn’t. The rule says more than twenty.'),
      high: L3("O'ttiz ochkoga bronza chiqmadi, undan ko'proq ochkoga esa chiqdi. Shartdagi son juda katta: qoida yigirmadan ko'p, deydi.", 'За тридцать очков бронзы нет, а за очки побольше — есть. Число в условии великовато: правило — больше двадцати.', 'Thirty points got no bronze, but a higher score did. The number in the condition is too big: the rule says more than twenty.'),
      never: L3("O'ttiz ochko bronza olmadi: bu shart hech qachon true bo'lmaydi, chunki katta ochkoni tepadagi savollar olib qo'yadi. Qoidadagi songa qarang.",
        'Тридцать очков не получили бронзу: это условие никогда не станет true, ведь большие очки забирают вопросы выше. Посмотри на число в правиле.',
        'Thirty points got no bronze: this condition can never be true, because the questions above take the big scores. Check the number in the rule.'),
      always: L3("Besh ochko ham bronza oldi. Shart faqat ochko yigirmadan ko'p bo'lganda true bo'lsin.",
        'И пять очков получили бронзу. Условие должно быть true, только когда очков больше двадцати.',
        'Five points got bronze too. The condition must be true only when the score is over twenty.'),
      two: L3("Qarang: {n} ochkoga ikkita medal chiqdi. if savolni qaytadan berdi. Bu savol faqat tepadagi javoblar false bo'lganda berilsin.", 'Смотри: при счёте {n} вышли две медали. if задал вопрос заново. Пусть этот вопрос звучит, только когда ответы выше — false.', 'Look: a score of {n} got two medals. if asked all over again. This question should be asked only when the answers above are false.'),
      noParen: L3("Shart qavs ichida turadi. Konsoldagi qizil xabar ham shu qatorni ko'rsatyapti.", 'Условие стоит в круглых скобках. Красное сообщение в консоли тоже указывает на эту строку.', 'The condition goes in round brackets. The red message in the console points to this line too.'),
      elseCond: L3("Yolg'iz else so'zidan keyin shart yozilmaydi. Shartli savol uchun else so'zidan keyin yana bir so'z kerak.",
        'После одного else условие не пишут. Для вопроса с условием после else нужно ещё одно слово.',
        'else alone takes no condition. For a question with a condition, else needs one more word after it.'),
      joined: L3("Bu ikki alohida so'z: ularning o'rtasida bo'sh joy bo'ladi.", 'Это два отдельных слова, между ними пробел.', 'These are two separate words, with a space between them.'),
      assign: L3("Bitta tenglik belgisi qutiga soladi, solishtirmaydi. Qoidada «ko'p» degan so'z bor, demak bu yerda katta belgisi kerak.",
        'Один знак равно кладёт в коробку, а не сравнивает. В правиле слово «больше» — нужен знак «больше».',
        'One equals sign puts into a box, it doesn’t compare. The rule says more: use greater-than.'),
      name: L3("Bunday quti yo'q. Quti nomi score, kichik harflar bilan.", 'Такой коробки нет. Имя коробки — score, маленькими буквами.', 'There’s no such box. The box name is score, in lowercase.'),
      syntax: L3("JavaScript buni tushunmadi. Tepadagi to'rtinchi qatorga qarang: xuddi shu shaklda yozing.", 'JavaScript не понял. Посмотри на четвёртую строку выше: напиши в таком же виде.', 'JavaScript didn’t understand. Look at line four above: write it the same way.'),
      edge21: L3("Yigirma bir ochko bronza olmadi, lekin yigirma bir yigirmadan ko'p-ku. Shartdagi sonni tekshiring.",
        'Двадцать одно очко не получило бронзу, а ведь двадцать один больше двадцати. Проверь число в условии.',
        'Twenty-one points got no bronze, but twenty-one is more than twenty. Check the number in the condition.')
    },
    hints: [
      L3("Qoidadagi qaysi so'z belgini aytadi?", 'Какое слово в правиле подсказывает знак?', 'Which word in the rule tells you the sign?'),
      L3("Oldin aks holda agar degan ikki so'z, keyin qavs ichida shart: quti nomi, belgi, son.",
        'Сначала два слова «иначе, если», потом условие в скобках: имя коробки, знак, число.',
        'First the two words for otherwise, if, then the condition in brackets: box name, sign, number.'),
      L3("Namunani ko'chirib yozing.", 'Перепиши образец.', 'Copy the example.')
    ],
    example: L3('else if (score > 20)', 'else if (score > 20)', 'else if (score > 20)'),
    ok: L3("Qoyil! Endi to'rtta yo'l bor: o'ttiz ochko bronza oldi, aynan yigirma esa olmadi. Qoida qanday bo'lsa, shunday ishladi.",
      'Здорово! Теперь путей четыре: тридцать очков получили бронзу, а ровно двадцать — нет. Всё как в правиле.',
      'Nice! Now there are four paths: thirty points got bronze, but exactly twenty didn’t. Just like the rule says.')
  },
  s7: {
    eyebrow: L3('Kodni tuzating', 'Почини код', 'Fix the code'),
    ask: L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix'),
    askFix: L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix'),
    goal3: L3("Qoida: ochko ellikdan ko'p bo'lsa, kumush medal", 'Правило: очков больше пятидесяти — серебро', 'Rule: more than fifty points gets silver'),
    say: L3("Voy, men medallar kodini yana buzib qo'yibman! Har kodda boshqa qator buzilgan. Konsolga qarang yoki medallarni sanang: qaysi qator aybdor? Uni bosing-da, to'g'ri tuzatishni tanlang.", 'Ой, я опять сломал код с медалями! В каждом коде сломана другая строка. Посмотри на консоль или посчитай медали: какая строка виновата? Нажми её и выбери верное исправление.', 'Oops, I broke the medal code again! A different line is broken in each code. Look at the console or count the medals: which line is to blame? Tap it and pick the right fix.'),
    r3say: L3("Oxirgi kodda qoida kartochkasi ham bor: ellikdan ko'p ochkoga kumush. Buzuq qatorni toping-da, qoidaga mos tuzatishni tanlang.",
      'В последнем коде есть и карточка правила: больше пятидесяти очков — серебро. Найди сломанную строку и выбери исправление по правилу.',
      'The last code comes with a rule card too: more than fifty points gets silver. Find the broken line and pick the fix that matches the rule.'),
    rounds: [
      { v: 80, bad: '} elseif (score > 50) {', fixes: [['ok', '} else if (score > 50) {'], ['elseCond', '} else (score > 50) {'], ['noCond', '} else if {']],
        why: L3("else if ikki so'zdan iborat: ularning o'rtasida bo'sh joy turadi.", 'else if — это два слова, между ними пробел.', 'else if is two words, with a space between them.'),
        fixNo: {
          elseCond: L3("Konsol yana qizardi: yolg'iz else so'zidan keyin shart yozilmaydi.", 'Консоль снова покраснела: после одного else условие не пишут.', 'The console turned red again: else alone takes no condition.'),
          noCond: L3("Konsol yana qizardi: else if savoli shartsiz bo'lmaydi, qavs ichida shart kerak.", 'Консоль снова покраснела: у else if без условия нет вопроса, нужно условие в скобках.', 'The console turned red again: else if can’t ask without a condition in brackets.')
        } },
      { v: 60, at: 5, bronze: true, bad: '} if (score > 20) {', fixes: [['ok', '} else if (score > 20) {'], ['ge', '} if (score >= 20) {'], ['twoElse', '} else {']],
        why: L3("Mana, sabab: oltinchi qator yangi if boshlagan edi. Savol qaytadan berildi, shuning uchun oltmish ochkoga kumush ham, bronza ham chiqdi. Endi esa faqat kumush.", 'Вот в чём было дело: шестая строка начинала новый if. Вопрос задавался заново, поэтому за шестьдесят очков вышли и серебро, и бронза. А теперь — только серебро.', 'Here’s what was wrong: line six started a new if. The question was asked again, so sixty points got both silver and bronze. Now it’s only silver.'),
        wrongLine: L3("Bu qator joyida: oltmish ellikdan katta, kumush medal to'g'ri chiqdi.", 'Эта строка в порядке: шестьдесят больше пятидесяти, серебро заслужено.', 'This line is fine: sixty is greater than fifty, the silver is deserved.'),
        fixNo: {
          ge: L3("Yana ikkita medal! Belgi o'zgardi, lekin if baribir savolni qaytadan beryapti.", 'Снова две медали! Знак поменялся, но if всё равно задаёт вопрос заново.', 'Two medals again! The sign changed, but if still asks all over again.'),
          twoElse: L3("Konsol qizardi: endi ketma-ket ikkita else turibdi, ikkinchisini JavaScript tushunmadi.", 'Консоль покраснела: теперь два else подряд, второй JavaScript не понял.', 'The console turned red: now there are two elses in a row, and JavaScript didn’t understand the second.')
        } },
      { v: 30, bad: '} else if {', fixes: [['ok', '} else if (score > 50) {'], ['boxOnly', '} else if (score) {'], ['twoElse', '} else {']],
        why: L3("else if o'z savolini berishi kerak, lekin qavs ichida sharti yo'q.", 'else if должен задать свой вопрос, а условия в скобках у него нет.', 'else if has to ask its own question, but it has no condition in brackets.'),
        fixNo: {
          boxOnly: L3("Qarang: o'ttiz ochko ham kumush oldi. Qavs ichida faqat quti turibdi, ellik bilan solishtirish yo'q.", 'Смотри: тридцать очков тоже получили серебро. В скобках только коробка, сравнения с пятьюдесятью нет.', 'Look: thirty points got silver too. There’s only the box in the brackets, no comparison with fifty.'),
          twoElse: L3("Konsol qizardi: endi ketma-ket ikkita else turibdi, ikkinchisini JavaScript tushunmadi.", 'Консоль покраснела: теперь два else подряд, второй JavaScript не понял.', 'The console turned red: now there are two elses in a row, and JavaScript didn’t understand the second.')
        } }
    ],
    wrong: L3("Bu qator joyida. Konsolga va medallarga yana qarang.", 'Эта строка в порядке. Посмотри ещё раз на консоль и медали.', 'This line is fine. Look at the console and the medals again.'),
    below: L3("Bu qator umuman ishga tushmadi: kodda shunday xato bo'lsa, JavaScript birorta qatorni ham bajarmaydi. Qizil xabar yonidagi raqamga qarang.",
      'Эта строка даже не запустилась: при такой ошибке JavaScript не выполняет ни одной строки. Посмотри на номер у красного сообщения.',
      'This line didn’t even run: with an error like this, JavaScript runs no lines at all. Look at the number next to the red message.'),
    right: [L3("Ana, o'sha qator!", 'Вот она!', 'There it is!'), L3('Qoyil!', 'Здорово!', 'Nice!'), L3("To'g'ri!", 'Верно!', 'Right!')],
    hint1: L3("Konsoldagi qizil xabarni o'qing yoki chiqqan medallarni sanang.", 'Прочитай красное сообщение в консоли или посчитай медали.', 'Read the red message in the console or count the medals.'),
    hint2: L3("else if bu ikki so'z, qavs ichida esa uning o'z sharti turadi.", 'else if — это два слова, а в скобках стоит его собственное условие.', 'else if is two words, and its own condition sits in the brackets.'),
    hint3: L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'),
    hint3Line: L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'),
    ok: L3("Ajoyib! Uchta buzilishni topib, tuzatdingiz: qo'shilib ketgan so'zlar, ortiqcha if va sharti yo'q savol.",
      'Отлично! Три поломки найдены и исправлены: слитные слова, лишний if и вопрос без условия.',
      'Excellent! You found and fixed three bugs: joined words, an extra if and a question with no condition.')
  },
  s8: {
    eyebrow: L3("Jonlar uchun uch yo'l", 'Три пути для жизней', 'Three paths for lives'),
    ask: L3("Ikkala bo'sh joyni to'ldiring, keyin jonlarni sinang", 'Заполни оба пропуска, потом проверь жизни', 'Fill both gaps, then test the lives'),
    askTry: L3("Oldin yo'lni, keyin jon sonini bosing", 'Нажми путь, потом число жизней', 'Tap a path, then a number of lives'),
    // Этап «проверь жизни» — по шагу и со своей помощью (Navruz, 10.12.2026: не понял, что пути — карточки над кодом; подсказка звала писать).
    askTry1: L3("Kod ustidagi kartochkalardan birini bosing: bu yo'l", 'Нажми одну из карточек над кодом: это путь', 'Tap one of the cards above the code: that’s a path'),
    askTry2: L3("Endi pastdan jon sonini bosing: shu yo'l yonsin", 'Теперь нажми внизу число жизней, чтобы этот путь загорелся', 'Now tap a number of lives below so this path lights up'),
    hintsTry: [
      L3("Kod endi tayyor. Yo'llar — kod ustidagi uchta kartochka. Bittasini bosing.", 'Код уже готов. Пути — это три карточки над кодом. Нажми одну.', 'The code is ready now. The paths are the three cards above the code. Tap one.'),
      L3("Kartochkani tanlagach, pastdagi 0, 1, 2 yoki 3 tugmasini bosing. Qaysi jon sonida shu xabar chiqadi?", 'Выбрав карточку, нажми внизу 0, 1, 2 или 3. При каком числе жизней выйдет это сообщение?', 'Once you’ve picked a card, tap 0, 1, 2 or 3 below. Which number of lives prints that message?'),
      L3("Yonib turgan kartochkani, keyin yonib turgan sonni bosing.", 'Нажми подсвеченную карточку, потом подсвеченное число.', 'Tap the highlighted card, then the highlighted number.')
    ],
    goal: L3(["Ikkitadan ko'p jon: Oldinga!", "Kamida bitta jon: Ehtiyot bo'ling!", "Jon yo'q: Game over"],
      ['Больше двух жизней: «Вперёд!»', 'Хоть одна жизнь: «Осторожно!»', 'Жизней нет: Game over'],
      ['More than two lives: Go for it!', 'At least one life: Careful!', 'No lives: Game over']),
    ph: [L3('lives …', 'lives …', 'lives …'), L3("so'zlar va shart", 'слова и условие', 'words and condition')],
    say: L3("Oxirgi topshiriq: jonlar uchun uch yo'lni o'zingiz yozasiz. Kartochkadagi qoidani o'qing, ikkala bo'sh joyni to'ldiring. Keyin yo'lni tanlang-da, o'sha yo'lni yoqadigan jon sonini bosing.", 'Последнее задание: три пути для жизней пишешь ты. Прочитай правило на карточке и заполни оба пропуска. Потом выбери путь и нажми число жизней, которое его зажжёт.', 'Last task: you write the three paths for lives yourself. Read the rule on the card and fill both gaps. Then pick a path and tap the number of lives that lights it up.'),
    msgs: {
      empty1: L3("Birinchi bo'sh joyga shart yozing.", 'Впиши условие в первый пропуск.', 'Type a condition into the first gap.'),
      empty2: L3("Ikkinchi bo'sh joyga yangi savol qatorini yozing.", 'Впиши во второй пропуск строку с новым вопросом.', 'Type the line with the new question into the second gap.'),
      order: L3("Qarang: {n} jonda ham «Oldinga!» xabari chiqdi, «Ehtiyot bo'ling!» xabari esa umuman chiqmadi. Birinchi savol bu jonda ham true beryapti, ikkinchi savolga navbat kelmayapti. Katta belgisi bo'lsa, katta son tepada turadi.", 'Смотри: при числе жизней {n} тоже вышло «Вперёд!», а «Осторожно!» не вышло ни разу. Первый вопрос даёт true и здесь, до второго очередь не доходит. Со знаком «больше» большое число стоит выше.', 'Look: with lives set to {n}, Go for it! came out too, and Careful! never showed. The first question is true here as well, so the second never gets a turn. With greater-than, the bigger number goes on top.'),
      edgeTop: L3("Yo'q, {n} jon ikkitadan ko'p emas-ku! Lekin unga ham «Oldinga!» xabari chiqdi. Qoida ikkitadan ko'p, deydi.", 'Нет, {n} — это не больше двух! А при таком числе жизней тоже вышло «Вперёд!». Правило — больше двух.', 'No, {n} isn’t more than two! But it got Go for it! too. The rule says more than two.'),
      edgeLow: L3("Oz qoldi! Lekin bitta jonda Game over chiqdi. Qoida esa kamida bitta jon bo'lsa, ehtiyot bo'ling, deydi.", 'Почти! Но при одной жизни вышел Game over. А по правилу хоть одна жизнь — это «Осторожно!».', 'Close! But one life got Game over. The rule says at least one life means Careful!'),
      never: L3("Qarang: nol jonda Ehtiyot bo'ling, bir jonda esa Game over chiqdi. Teskari bo'lib qoldi: ikkinchi savol jon bormi, deb so'rasin.",
        'Смотри: при нуле жизней вышло «Осторожно!», а при одной — Game over. Получилось наоборот: пусть второй вопрос спрашивает, есть ли жизни.',
        'Look: zero lives got Careful!, and one life got Game over. It’s backwards: make the second question ask whether there are any lives.'),
      two: L3("Qarang: {n} jonda ikkita xabar chiqdi. Ikkinchi qator if bilan boshlangan, u savolni qaytadan beryapti. Bu savol faqat tepadagi javob false bo'lganda berilsin.", 'Смотри: при числе жизней {n} вышло два сообщения. Вторая строка начинается с if и задаёт вопрос заново. Пусть этот вопрос звучит, только когда ответ выше — false.', 'Look: with lives set to {n}, two messages came out. The second line starts with if and asks all over again. This question should come only when the answer above is false.'),
      joined: L3("Bu ikki alohida so'z: ularning o'rtasida bo'sh joy bo'ladi.", 'Это два отдельных слова, между ними пробел.', 'These are two separate words, with a space between them.'),
      elseCond: L3("Yolg'iz else so'zidan keyin shart yozilmaydi. Shartli savol uchun else so'zidan keyin yana bir so'z kerak.", 'После одного else условие не пишут. Для вопроса с условием после else нужно ещё одно слово.', 'else alone takes no condition. For a question with a condition, else needs one more word after it.'),
      assign: L3("Bitta tenglik belgisi qutiga soladi, solishtirmaydi. Bu yerda solishtiradigan belgi kerak.", 'Один знак равно кладёт в коробку, а не сравнивает. Нужен знак, который сравнивает.', 'One equals sign puts into a box, it doesn’t compare. You need a comparing sign.'),
      name: L3("Bunday quti yo'q. Quti nomi lives, kichik harflar bilan.", 'Такой коробки нет. Имя коробки — lives, маленькими буквами.', 'There’s no such box. The box name is lives, in lowercase.'),
      syntax: L3("JavaScript buni tushunmadi. Birinchi bo'sh joyda shart: quti nomi, belgi, son. Ikkinchisida ikki so'z va qavs ichida shart.",
        'JavaScript не понял. В первом пропуске условие: имя коробки, знак, число. Во втором — два слова и условие в скобках.',
        'JavaScript didn’t understand. First gap: a condition, box name, sign, number. Second gap: two words and a condition in brackets.'),
      rule: L3("Qarang: let qatoridagi jon soniga kartochkadagidan boshqa xabar chiqdi. Shu sonni qoida bilan solishtiring.",
        'Смотри: при числе жизней из строки let вышло не то сообщение, что на карточке. Сверь это число с правилом.',
        'Look: for the number of lives in the let line, the message doesn’t match the card. Check that number against the rule.'),
      otherPath: L3("Unday emas: {n} jonda boshqa yo'l yondi. Kartochkadagi qoidaga qarang-da, tanlagan yo'lingizga mos sonni bosing.", 'Не так: при числе жизней {n} загорелся другой путь. Посмотри на правило на карточке и нажми число для выбранного пути.', 'Not quite: with lives set to {n}, a different path lit up. Check the rule on the card and tap a number for the path you chose.')
    },
    lit: {
      top: L3("«Oldinga!» xabari chiqdi: jon ikkitadan ko'p, birinchi savolning o'zi true bo'ldi.", 'Вышло «Вперёд!»: жизней больше двух, уже первый вопрос дал true.', 'Go for it! came out: more than two lives, so the very first question came out true.'),
      mid: L3("Ehtiyot bo'ling, degan xabar chiqdi: birinchi savol false, ikkinchisi true.", '«Осторожно!» Первый вопрос false, второй true.', 'Careful! The first question is false, the second is true.'),
      low: L3("Game over: ikkala savol false, else ishladi.", 'Game over: оба вопроса false, сработал else.', 'Game over: both questions are false, so else ran.')
    },
    hints: [
      L3("Qaysi savolni birinchi so'rash kerak? Qaysi xabarga eng ko'p jon kerak?", 'Какой вопрос задать первым? Для какого сообщения нужно больше всего жизней?', 'Which question goes first? Which message needs the most lives?'),
      L3("Birinchi bo'sh joyda shart: quti nomi, belgi, son. Ikkinchisida aks holda agar degan ikki so'z, keyin qavs ichida shart.",
        'В первом пропуске — условие: имя коробки, знак, число. Во втором — два слова «иначе, если» и условие в скобках.',
        'First gap: a condition, box name, sign, number. Second gap: the two words for otherwise, if, then a condition in brackets.'),
      L3("Namunani ko'chirib yozing.", 'Перепиши образец.', 'Copy the example.')
    ],
    example: L3('lives > 2   ·   else if (lives > 0)', 'lives > 2   ·   else if (lives > 0)', 'lives > 2   ·   else if (lives > 0)'),
    ok: L3("Bu sizning dasturingiz! Uchala yo'l ham yondi va har safar faqat bitta xabar chiqdi. Katta belgisi bo'lgani uchun katta son tepada, else esa eng pastda turibdi.", 'Это твоя программа! Загорелись все три пути, и каждый раз выходило только одно сообщение. Знак «больше», поэтому большое число наверху, а else — в самом низу.', 'This is your program! All three paths lit up, and only one message came out each time. With greater-than, the bigger number is on top, and else is at the very bottom.')
  },
  e1: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    ask: L3("else if: ko'p yo'l", 'else if: много веток', 'else if: many branches'),
    roles: {
      elseIf: L3("else if: tepasi false bo'lsa, yangi savol", 'else if — новый вопрос, если выше false', 'else if: a new question if the one above is false'),
      first: L3("Birinchi true: pastdagilar so'ralmaydi", 'Первый true — ниже не спрашивают', 'First true: the rest aren’t asked'),
      order: L3('Katta belgisi: katta son tepada', 'Знак «больше»: большое число выше', 'Greater-than: biggest number on top')
    },
    say: [
      { k: 'riddle', text: L3("Esingizdami, men else if bilan ham ikkala medal chiqadi, degandim? Adashibman! JavaScript javob birinchi marta true bo'lganda to'xtaydi: bir yuz ellik yuzdan katta, oltin chiqdi, kumush haqidagi savol esa umuman berilmadi.",
        'Помнишь, я говорил, что и с else if выйдут обе медали? Я ошибся! JavaScript останавливается на первом true: сто пятьдесят больше ста, вышло золото, а вопрос про серебро вообще не задавался.',
        'Remember when I said both medals would come out even with else if? I was wrong! JavaScript stops at the first true: a hundred and fifty is greater than a hundred, gold came out, and the silver question was never asked.') },
      { k: 'elseIf', text: L3("else if, ya'ni aks holda agar degani. U o'z savolini faqat tepadagi javob false bo'lganda beradi.",
        'else if — это «иначе, если». Он задаёт свой вопрос, только когда ответ выше — false.',
        'else if means otherwise, if. It asks its question only when the answer above is false.') },
      { k: 'first', text: L3("Savollar tepadan pastga, bittalab beriladi. Javob birinchi marta true bo'lganda yo'l tanlanadi, pastdagi savollar berilmaydi. Hammasi false bo'lsa, else ishlaydi.",
        'Вопросы задаются сверху вниз, по одному. На первом true путь выбран, вопросы ниже не задаются. Если всё false, работает else.',
        'Questions are asked top to bottom, one by one. At the first true the path is chosen, and the questions below aren’t asked. If all are false, else runs.') },
      { k: 'order', text: L3("Shuning uchun tartib muhim: katta belgisi bo'lsa, katta son bilan savol tepada turadi. Bo'lmasa kichik son hammasini o'ziga olib ketadi: oddiy sandiq bilan ham shunday bo'lgan edi.", 'Поэтому важен порядок: со знаком «больше» вопрос с большим числом стоит выше. Иначе маленькое число заберёт всех себе — так было с простым сундуком.', 'That’s why order matters: with greater-than, the question with the bigger number goes on top. Otherwise the small number grabs everyone, just like with the plain chest.') },
      { k: null, text: L3("Barakalla! Endi dasturingiz ko'p yo'ldan bittasini tanlay oladi. Lekin o'yinda ba'zan ikkita shart birga kerak: kalit ham bo'lsin, uchta jon ham. Buni qanday yozamiz? Keyingi darsda bilib olamiz!",
        'Ура! Теперь твоя программа умеет выбирать один путь из многих. Но в игре иногда нужны два условия сразу: и ключ есть, и три жизни. Как это записать? Узнаем на следующем уроке!',
        'Hooray! Now your program can pick one path out of many. But sometimes a game needs two conditions at once: you have the key, and three lives too. How do we write that? We’ll find out next lesson!') }
    ]
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { steps: 1, help: 1, two: 1, riddle: 1, hint1: 1, hint2: 1, hint3: 1, hint3Line: 1, r3say: 1, hints: 1, why: 1, right: 1, ok: 1, wrong: 1, wrongLine: 1, below: 1, msgs: 1, no: 1, miss: 1, fixNo: 1, lit: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { v: 1, a: 1, bad: 1, fixes: 1, opts: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/
/*@FILE:../js1/jzones.jsx@*/

/*@FILE:j6-engine.jsx@*/

/*@FILE:j6-screens.jsx@*/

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
/*@FILE:j6.css@*/
/*@FILE:../js1/jfix.css@*/
/*@FILE:../js1/jzones.css@*/
`;
