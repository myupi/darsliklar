// =============================================================================
// КУРС «JAVASCRIPT» · Урок 12 — «И и ИЛИ: && и ||» (урок 6 плана, часть 2; 04.12.2026).
// Облик «Редактор», как уроки 1–11. Дети 11–14, проходят сами. Страницы в браузере нет (до DOM): «Память», консоль,
// «Расчёт», выполнение по шагам; новое — два условия в одном if: знак «va» (&&) и знак «yoki» (||), ленивое вычисление
// (вопрос справа «so'ralmadi»), таблица прогонов по сторонам. Короткий урок одной темы (10 экранов) — сразу файл части 06q2.
// Сборка: node tools/js6b/build.mjs → lessons/javascript/06q2-usloviya-2.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 12 · «И и ИЛИ: && и ||» · модуль js-m1 =====
//
// ЗАМЫСЕЛ (общее решение методиста и редактора узбекского, 04.12.2026: plan12/01 → 02 → 03). Игра Kodi Run: комната
// босса, магазин, бонусный сундук, конец игры. Загадка (H2): «yoki — значит что-то одно; у меня есть и монеты, и ключ —
// дверь не откроется»; разгадка — S3 (третий прогон) и итог: «yoki» — хотя бы одно true, оба — тоже да.
// Дуга (10): угадай → показ && → кто войдёт → показ || и разгадка → && или || → промежуток → конец игры →
// почини код → своё правило → итог.
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you». В речи знаки — «va» belgisi / «yoki» belgisi; >= — «kamida»,
// <= — «ko'pi bilan» (не «katta yoki teng»: «yoki» в уроке — термин).
// =============================================================================
const META = {
  lessonId: 'js-06q2-usloviya-2',
  module: 'js-m1',
  lessonTitle: {
    uz: '12-dars. VA hamda YOKI: && va ||',
    ru: 'Урок 12. И и ИЛИ: && и ||',
    en: 'Lesson 12. AND and OR: && and ||'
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
  next: L3('Funksiyalar: yaratish va chaqirish', 'Функции: создание и вызов', 'Functions: creating and calling'),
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
  // Порядковые для S2 (plan12/07: uz «uchinchi», ru родительный «третьего», en "three") и числа для s8.ok.
  ord: [L3('birinchi', 'первого', 'one'), L3('ikkinchi', 'второго', 'two'), L3('uchinchi', 'третьего', 'three'), L3("to'rtinchi", 'четвёртого', 'four')],
  cnt: [L3('bir', 'одного', 'one'), L3('ikki', 'двоих', 'two'), L3('uch', 'троих', 'three')]
};

// Тексты в консоли (подставляются в код каждого языка). opened … check — решение редактора; medal … noSword — строки
// консоли близнецов S4 (новые, коротко: что вышло по правилу близнеца).
const OUT = {
  opened: L3('Eshik ochildi', 'Дверь открылась', 'The door opened'),
  closed: L3('Eshik yopiq', 'Дверь закрыта', 'The door is closed'),
  boss: L3('Boss xonasiga kirdi', 'Вошёл в комнату босса', 'Entered the boss room'),
  disc: L3('Chegirma bor!', 'Есть скидка!', 'Discount!'),
  noDisc: L3("Chegirma yo'q", 'Скидки нет', 'No discount'),
  bonus: L3('Bonus sandiq!', 'Бонусный сундук!', 'Bonus chest!'),
  noBonus: L3("Bonus yo'q", 'Бонуса нет', 'No bonus'),
  night: L3('Tungi bonus!', 'Ночной бонус!', 'Night bonus!'),
  over: L3("O'yin tugadi", 'Игра окончена', 'Game over'),
  cont: L3('Davom etamiz', 'Играем дальше', 'Keep playing'),
  check: L3('Tekshiramiz', 'Проверяем', 'Checking'),
  shop: L3("Do'konga kirdi", 'Вошёл в магазин', 'Entered the shop'),
  medal: L3('Medal!', 'Медаль!', 'Medal!'),
  noMedal: L3("Medal yo'q", 'Медали нет', 'No medal'),
  crossed: L3("Daryodan o'tdi", 'Перешёл реку', 'Crossed the river'),
  bank: L3("Qirg'oqda qoldi", 'Остался на берегу', 'Stayed on the bank'),
  gift: L3("Sovg'a bor!", 'Есть подарок!', 'Gift!'),
  noGift: L3("Sovg'a yo'q", 'Подарка нет', 'No gift'),
  sword: L3('Maxfiy qilich!', 'Тайный меч!', 'Secret sword!'),
  noSword: L3("Qilich yo'q", 'Меча нет', 'No sword')
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ (дословно: plan12/02-redaktor.md, раздел 3; правки — plan12/03). Звучат: say, steps, help, hints, msgs, ok,
// right, no, why, fixNo, wrongLine, below, hint1–3, hint3Line, r2say; печатаются: eyebrow, ask, askDone, askFix, goal,
// ph, opts, example, checklist, roles.
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  h2: {
    eyebrow: L3('Ikkita tik chiziq', 'Две черты', 'Two bars'),
    ask: L3('Taxmin qiling: konsolda nima chiqadi?', 'Угадай: что появится в консоли?', 'Guess: what will the console show?'),
    opts: L3(['Eshik ochildi', 'Eshik yopiq', 'Qizil xato'], ['Дверь открылась', 'Дверь закрыта', 'Красная ошибка'], ['The door opened', 'The door is closed', 'A red error']),
    say: [
      L3("Salom! Mana, sehrli eshikning kodi. Uchinchi qatorda ikki shart o'rtasida ikkita tik chiziq turibdi. Bu «yoki» degani. «Choy yoki kofe?» deyishsa, bittasini tanlaysiz-ku. Menda esa ikkalasi bor: sakson tanga ham, kalit ham. Demak, eshik yopiq qoladi! Siz nima deysiz? Taxmin qiling.",
        'Привет! Вот код волшебной двери. В третьей строке между двумя условиями стоят две вертикальные черты. Это значит «или». Когда спрашивают «чай или кофе?», выбирают что-то одно. А у меня есть и то и другое: восемьдесят монет и ключ. Значит, дверь не откроется! А ты как думаешь? Угадай.',
        'Hi! Here\'s the code for a magic door. On line three there are two vertical bars between the two conditions. They mean or. When someone asks tea or coffee?, you pick one. But I\'ve got both: eighty coins and the key. So the door will stay shut! What do you think? Make a guess.'),
      L3("Eshik ochildi?! Hisob qatoriga qarang: tanga kamida ellikta bormi? Sakson, ha, chap tomon true. O'ng tomondagi savol esa umuman berilmadi. Ishonchim komil edi-ku! Bu darsda ikkita shartni birga tekshirishni o'rganamiz va qayerda adashganimni topamiz.",
        'Открылась?! Смотри на «Расчёт»: монет не меньше пятидесяти? Восемьдесят, да, левая сторона true. А вопрос справа вообще не задавался. Я же был уверен! На этом уроке научимся проверять два условия сразу и найдём, где я ошибся.',
        'It opened?! Look at the Calculation: at least fifty coins? Eighty, yes, so the left side is true. And the question on the right was never asked. I was so sure! In this lesson we\'ll learn to check two conditions together and find where I went wrong.')
    ]
  },
  s1: {
    eyebrow: L3('Boss xonasi', 'Комната босса', 'The boss room'),
    ask: L3('Kuzatib turing: kim kiradi?', 'Следи: кто войдёт?', 'Keep watching: who gets in?'),
    askDone: L3("&&: ikkalasi ham true bo'lsin", '&&: нужны оба true', '&&: both must be true'),
    say: L3("Boss xonasiga hamma ham kiravermaydi. Uchinchi qatorga qarang: ikki shart o'rtasida ikkita belgi turibdi. Bu «va» belgisi. Qani, u qanday ishlarkin? Kuzatib turing.",
      'В комнату босса пускают не всех. Посмотри на третью строку: между двумя условиями стоят два значка. Это знак «и». Как же он работает? Следи.',
      'Not everyone gets into the boss room. Look at line three: there are two signs between the two conditions. This is the AND sign. So how does it work? Keep watching.'),
    steps: [
      L3("Birinchi o'yinchida kalit bor, joni uchta. Chap tomon: kalit bormi? Ha, true. O'ng tomon: jon noldan ko'pmi? Uch, ha, true. Ikkalasi ham true: o'yinchi boss xonasiga kirdi.",
        'У первого игрока есть ключ и три жизни. Левая сторона: ключ есть? Да, true. Правая: жизней больше нуля? Три, да, true. Обе true: игрок вошёл в комнату босса.',
        'Player one has the key and three lives. Left side: is there a key? Yes, true. Right side: more than zero lives? Three, yes, true. Both are true: the player entered the boss room.'),
      L3("Ikkinchi o'yinchida kalit bor, lekin joni qolmagan. Chap tomon true, o'ng tomon false. Bitta false bo'lsa ham, natija false: eshik yopiq.",
        'У второго игрока ключ есть, а жизней не осталось. Левая сторона true, правая false. Хватило одного false: итог false, дверь закрыта.',
        'Player two has the key, but no lives left. Left side true, right side false. One false is enough: the result is false, the door stays closed.'),
      L3("Uchinchi o'yinchida kalit yo'q, joni uchta. Chap tomon darrov false. Qarang: o'ng tomondagi savol umuman berilmadi. Chap tomon false bo'lsa, natija baribir false, JavaScript ikkinchi savolga vaqt sarflamaydi.",
        'У третьего игрока ключа нет, жизней три. Левая сторона сразу false. Смотри: вопрос справа вообще не задавался. Если слева false, итог всё равно false, и JavaScript второй вопрос не задаёт.',
        'Player three has no key and three lives. The left side is false right away. Look: the question on the right was never asked. If the left side is false, the result is false anyway, so JavaScript doesn\'t bother with the second question.'),
      L3("Endi jadvalga qarang. «va» belgisi ikki savolni bir-biriga ulaydi. Natija faqat ikkalasi ham true bo'lganda true bo'ladi. Bittasi false bo'lsa ham, natija false.",
        'Теперь посмотри на таблицу. Знак «и» соединяет два вопроса. Итог true, только когда оба true. Хоть один false — итог false.',
        'Now look at the table. The AND sign joins two questions. The result is true only when both are true. If even one is false, the result is false.')
    ],
    help: [
      L3("Hisob qatoriga qarang: oldin chap tomon, keyin o'ng tomon hisoblanadi. Kulrang katakda o'ng tomonning javobi yozilgan, lekin JavaScript uni so'ramadi.",
        'Смотри на «Расчёт»: сначала левая сторона, потом правая. В серой клетке записан ответ правой стороны, но JavaScript её не спрашивал.',
        'Look at the Calculation: left side first, then right. The grey cell shows the right side\'s answer, but JavaScript didn\'t ask it.'),
      L3("«va» belgisi faqat ikkala tomon ham true bo'lganda true beradi. Bitta tomon false bo'lsa, hammasi false.",
        'Знак «и» даёт true, только когда обе стороны true. Одна сторона false — всё false.',
        'The AND sign gives true only when both sides are true. If one side is false, the whole thing is false.'),
      L3("Hayotda ham shunday: kinoga kirish uchun chipta ham, ota-onaning ruxsati ham kerak. Bittasi bo'lmasa, kirgizishmaydi.",
        'В жизни так же: в кино нужен и билет, и разрешение родителей. Нет одного — не пустят.',
        'Same in life: to get into the cinema you need a ticket and your parents\' permission. Without one of them, you\'re not getting in.')
    ]
  },
  s2: {
    eyebrow: L3('Kim kiradi?', 'Кто войдёт?', 'Who gets in?'),
    ask: L3('Kiradiganlarni belgilang, keyin tekshiring', 'Отметь, кто войдёт, потом проверь', 'Mark who gets in, then check'),
    say: L3("Endi navbat sizga! Boss xonasining eshigi oldida to'rtta o'yinchi turibdi. Kod o'sha-o'sha. Qaysilari ichkariga kiradi? Hammasini belgilang-da, tekshiring.",
      'Теперь твоя очередь! У двери комнаты босса стоят четыре игрока. Код тот же. Кто из них войдёт? Отметь всех и проверь.',
      'Your turn! Four players are standing at the boss room door. Same code. Which of them get in? Mark them all, then check.'),
    rounds: [
      {},
      { say: L3("Endi kod boshqa: chap tomonda tanga, o'ng tomonda daraja. Tanga kamida yuzta, daraja esa ikkidan katta bo'lishi kerak. Kim kiradi?",
        'Теперь код другой: слева монеты, справа уровень. Монет нужно не меньше ста, а уровень — больше двух. Кто войдёт?',
        'Now the code is different: coins on the left, level on the right. You need at least a hundred coins and a level above two. Who gets in?') }
    ],
    twin: {
      say: L3("Yangi to'rtta o'yinchi keldi. Kod o'sha-o'sha: kim kiradi?", 'Пришли четыре новых игрока. Код тот же: кто войдёт?', 'Four new players have arrived. Same code: who gets in?'),
      ok: L3("Topdingiz! Kalit ham, jon ham faqat ikkinchi o'yinchida bor.", 'Верно! И ключ, и жизни есть только у второго игрока.', 'You got it! Only player two has both the key and lives.')
    },
    msgs: {
      noKey: L3("Qarang: {n} o'yinchida kalit yo'q, chap tomon false. «va» belgisi uchun ikkala tomon ham true bo'lishi kerak.", 'Смотри: у {n} игрока нет ключа, левая сторона false. Знаку «и» нужны обе стороны true.', 'Look: player {n} has no key, so the left side is false. The AND sign needs both sides true.'),
      noLives: L3("Qarang: {n} o'yinchining joni qolmagan, o'ng tomon false. Bitta false bo'lsa ham, eshik yopiq.", 'Смотри: у {n} игрока не осталось жизней, правая сторона false. Хватит одного false — дверь закрыта.', 'Look: player {n} has no lives left, so the right side is false. Even one false keeps the door shut.'),
      fewCoins: L3("{n} o'yinchining tangasi yuztaga yetmaydi: chap tomon false. Ikkala tomon ham true bo'lishi kerak.", 'У {n} игрока меньше ста монет: левая сторона false. А нужны обе true.', 'Player {n} has under a hundred coins: the left side is false. Both sides must be true.'),
      lowLevel: L3("{n} o'yinchining darajasi ikkidan katta emas: o'ng tomon false. Shuning uchun u kirmaydi.", 'У {n} игрока уровень не больше двух: правая сторона false. Поэтому он не войдёт.', 'Player {n}\'s level isn\'t above two: the right side is false. So they don\'t get in.'),
      edge: L3("Oz qoldi! {n} o'yinchida aynan yuz tanga bor. Kamida yuzta kerak edi, yuz esa yetadi: chap tomon true.", 'Почти! У {n} игрока ровно сто монет. Нужно не меньше ста — ста хватает: левая сторона true.', 'Close! Player {n} has exactly a hundred coins. At least a hundred is needed, so a hundred is enough: the left side is true.'),
      missed: L3("{n} o'yinchini unutdingiz: uning ikkala tomoni ham true. U ham kiradi.", 'У {n} игрока обе стороны true — он тоже войдёт.', 'Player {n} has both sides true — they get in too.'),
      none: L3("Hech kimni belgilamadingiz. Kamida bitta o'yinchi kiradi: har birini alohida tekshirib chiqing.",
        'Никто не отмечен. Хотя бы один игрок войдёт: проверь каждого по отдельности.',
        'Nobody is marked. At least one player gets in: check each one separately.')
    },
    hints: [
      L3("Har bir o'yinchiga ikkita savol bering: oldin chap tomon, keyin o'ng tomon.", 'Задай каждому игроку два вопроса: сначала левая сторона, потом правая.', 'Ask each player two questions: the left side first, then the right.'),
      L3("Ikkala javob ham true bo'lsa, o'yinchi kiradi. Bittasi false bo'lsa, kirmaydi.", 'Оба ответа true — игрок входит. Хоть один false — нет.', 'If both answers are true, the player gets in. If one is false, they don\'t.'),
      // Третья ступень — пример вне карточек раундов (plan12/03: «ключ есть, жизней 0» совпадал с карточкой 3).
      L3("Masalan: kalit yo'q, joni yettita. Chap tomon false, natija false. Bunday o'yinchi kirmaydi.", 'Например: ключа нет, жизней семь. Слева false, итог false. Такой игрок не войдёт.', 'For example: no key, seven lives. Left false, result false. That player doesn\'t get in.')
    ],
    ok: [
      L3("To'ppa-to'g'ri! Kalit ham, jon ham faqat birinchi o'yinchida bor. Qolganlarida bittadan false bor, ular tashqarida qoldi.",
        'В точку! И ключ, и жизни есть только у первого игрока. У остальных хоть одно false, они остались снаружи.',
        'Spot on! Only player one has both the key and lives. The others each have a false, so they stayed outside.'),
      L3("Barakalla! Birinchi va to'rtinchi o'yinchi kirdi. Aynan yuz tanga ham yetdi: kamida yuzta kerak edi.",
        'Ура! Вошли первый и четвёртый игроки. Ровно ста монет тоже хватило: нужно было не меньше ста.',
        'Hooray! Players one and four got in. Exactly a hundred coins was enough too: you needed at least a hundred.')
    ]
  },
  s3: {
    eyebrow: L3("Do'kondagi chegirma", 'Скидка в магазине', 'Shop discount'),
    ask: L3('Kuzatib turing: kimga chegirma bor?', 'Следи: кому скидка?', 'Keep watching: who gets a discount?'),
    askDone: L3("||: kamida bittasi true bo'lsin", '||: хотя бы одно true', '||: at least one true'),
    say: L3("Endi o'yindagi do'konga kiramiz. Uchinchi qatorda yana ikkita tik chiziq, ya'ni «yoki» belgisi turibdi. Esingizdami, men eshik yopiq qoladi, degandim? Qani, bu yerda nima bo'larkin? Kuzatib turing.",
      'Теперь заглянем в магазин игры. В третьей строке снова две черты — знак «или». Помнишь, я говорил, что дверь не откроется? Посмотрим, что будет здесь. Следи.',
      'Now let\'s step into the game shop. Line three has the two bars again: the OR sign. Remember when I said the door would stay shut? Let\'s see what happens here. Keep watching.'),
    steps: [
      L3("Birinchi o'yinchi VIP emas: chap tomon false. Lekin tangasi bir yuz ellikta, kamida yuzta bor: o'ng tomon true. Bitta true yetdi: chegirma bor!",
        'Первый игрок не VIP: левая сторона false. Но у него сто пятьдесят монет, не меньше ста: правая сторона true. Одного true хватило: скидка есть!',
        'Player one isn\'t VIP: the left side is false. But they have a hundred and fifty coins, at least a hundred: the right side is true. One true was enough: discount!'),
      L3("Ikkinchi o'yinchi VIP: chap tomon darrov true. O'ng tomondagi savol berilmadi, yigirma tangasi endi muhim emas. Chegirma bor.",
        'Второй игрок VIP: левая сторона сразу true. Вопрос справа не задавался, двадцать монет уже не важны. Скидка есть.',
        'Player two is VIP: the left side is true right away. The question on the right wasn\'t asked; twenty coins don\'t matter now. Discount.'),
      L3("Uchinchi o'yinchi VIP ham, tangasi bir yuz ellikta ham. Jadvaldagi kulrang katakka qarang: o'ng tomon ham true, faqat u so'ralmadi. Chegirma bor! Mana, qayerda adashgan ekanman. Kodda «yoki» bittasini tanlash degani emas. U kamida bittasi true bo'lsin, degani. Ikkalasi ham bo'lsa, javob baribir ha.",
        'Третий игрок и VIP, и монет у него сто пятьдесят. Посмотри на серую клетку: правая сторона тоже true, просто её не спрашивали. Скидка есть! Вот где я ошибся. В коде «или» — не выбор одного. Это «хотя бы одно true». Есть оба — ответ всё равно да.',
        'Player three is VIP and has a hundred and fifty coins. Look at the grey cell: the right side is true too, it just wasn\'t asked. Discount! So that\'s where I went wrong. In code, or doesn\'t mean pick one. It means at least one is true. With both, the answer is still yes.'),
      L3("To'rtinchi o'yinchi VIP emas, tangasi yigirmata. Ikkala tomon ham false: chegirma yo'q. «yoki» belgisi faqat shunda false beradi.",
        'Четвёртый игрок не VIP, у него двадцать монет. Обе стороны false: скидки нет. Знак «или» даёт false только в таком случае.',
        'Player four isn\'t VIP and has twenty coins. Both sides are false: no discount. That\'s the only case where the OR sign gives false.')
    ],
    help: [
      L3("Jadvaldagi uchinchi qatorga qarang: o'sha o'yinchida hammasi bor. Kulrang katakda true turibdi: JavaScript uni so'ramadi, lekin javob shunday bo'lardi.", 'Посмотри на третью строку таблицы: у этого игрока есть всё. В серой клетке true: JavaScript её не спрашивал, но ответ был бы таким.', 'Look at row three: that player has everything. The grey cell says true: JavaScript didn\'t ask, but that would be the answer.'),
      L3("«yoki» belgisi kamida bitta tomon true bo'lsa, true beradi. Faqat ikkala tomon ham false bo'lsagina, false bo'ladi.",
        'Знак «или» даёт true, если хоть одна сторона true. False — только если обе стороны false.',
        'The OR sign gives true if at least one side is true. It\'s false only when both sides are false.'),
      L3("Hayotda ham shunday: avtobusda yo'l haqini karta bilan ham, naqd pul bilan ham to'lasa bo'ladi. Ikkalasi ham cho'ntagingizda bo'lsa, baribir ketaverasiz.",
        'В жизни так же: в автобусе можно платить картой или наличными. Есть и то и другое — всё равно поедешь.',
        'Same in life: on the bus you can pay by card or with cash. If you have both, you still get to ride.')
    ]
  },
  s4: {
    eyebrow: L3('Qaysi belgi?', 'Какой знак?', 'Which sign?'),
    ask: L3("Qoidani o'qing, keyin belgini tanlang", 'Прочитай правило и выбери знак', 'Read the rule, then pick the sign'),
    say: L3("Endi qoidalarni siz yozasiz! Har safar tepada qoida turadi. Uni o'qing-da, o'zingizdan so'rang: ikkala shart ham kerakmi, bittasi yetadimi? Shunga qarab belgini tanlang. Keyin JavaScript to'rtta o'yinchida tekshirib ko'radi.",
      'Теперь правила пишешь ты! Каждый раз сверху стоит правило. Прочитай и спроси себя: нужны оба условия или хватит одного? По этому и выбери знак. Потом JavaScript проверит его на четырёх игроках.',
      'Now you write the rules! Each time there\'s a rule at the top. Read it and ask yourself: are both conditions needed, or is one enough? Pick the sign based on that. Then JavaScript tests it on four players.'),
    // Правила без слов-ключей (plan12/06, п. 2): знак ученик выводит из смысла; в r2 и birthday житейское «va» — ловушка.
    rounds: [
      { goal: L3("Boss oldiga kalit bilan boriladi. Joni tugagan o'yinchi esa o'yindan chiqqan.", 'К боссу идут с ключом. Игрок, у которого кончились жизни, уже выбыл.', 'You face the boss with a key. A player who\'s out of lives is already out of the game.'),
        no: L3("Qarang: joni qolmagan o'yinchi ham kirib ketdi! «yoki» belgisiga bitta true yetadi. Qoidada esa ikkala shart ham kerak.", 'Смотри: игрок без жизней тоже вошёл! Знаку «или» хватает одного true. А в правиле нужны оба условия.', 'Look: a player with no lives got in too! The OR sign is happy with one true. But the rule needs both conditions.') },
      { goal: L3("Eshik kalit bilan ochiladi. Sehrli tosh bilan ham.", 'Дверь открывается ключом. Волшебным камнем — тоже.', 'The door opens with a key. With a magic stone, too.'),
        no: L3("Qarang: sehrli toshi bor o'yinchi eshik oldida qoldi, kaliti yo'q ekan. «va» belgisiga ikkalasi ham kerak, bu yerda esa bittasi yetadi.", 'Смотри: игрок с волшебным камнем остался у двери, потому что у него нет ключа. Знак «и» требует оба, а здесь хватит одного.', 'Look: the player with the magic stone was left at the door because they had no key. The AND sign demands both, but here one is enough.') },
      { goal: L3("Chegirma VIP o'yinchilarga va kamida yuz tanga yig'ganlarga sovg'a.", 'Скидка — подарок VIP-игрокам и тем, кто накопил не меньше ста монет.', 'The discount is a gift for VIP players and anyone who has saved at least a hundred coins.'),
        no: L3("Qarang: VIP o'yinchi chegirmasiz qoldi, chunki tangasi kam. Qoidada esa VIP bo'lishning o'zi yetadi.", 'Смотри: VIP-игрок остался без скидки, потому что у него мало монет. А по правилу хватает того, что он VIP.', 'Look: a VIP player got no discount because they had few coins. But by the rule, being VIP is enough.') },
      { goal: L3("Tungi bonus kechasi beriladi. Oltinchi darajaga yetmagan yangi o'yinchilarga berilmaydi.", 'Ночной бонус дают ночью. Новичкам ниже шестого уровня его не дают.', 'The night bonus is given at night. Newcomers below level six don\'t get it.'),
        no: L3("Qarang: kunduzi o'ynagan o'yinchi ham bonus oldi, darajasi baland ekan, xolos. Qoidada esa ikkala shart ham kerak.", 'Смотри: игрок, который играл днём, тоже получил бонус — просто уровень высокий. А в правиле нужны оба условия.', 'Look: a player who played in the daytime got the bonus too, just because their level is high. But the rule needs both conditions.') }
    ],
    // Общий набор близнецов (plan12/06, п. 2): после промаха — случайный из ещё не использованных; no — по своему правилу.
    twins: {
      medal: { goal: L3("Medal darajani tugatganga beriladi. Ochko ellikdan kam bo'lsa, medal yo'q.", 'Медаль — за пройденный уровень. Меньше пятидесяти очков — медали нет.', 'A medal is for finishing the level. Under fifty points, no medal.'),
        no: L3("Qarang: ochkosi kam o'yinchi ham medal oldi. Qoidada esa ikkala shart ham kerak.", 'Смотри: игрок с малым числом очков тоже получил медаль. А в правиле нужны оба условия.', 'Look: a player with a low score got a medal too. But the rule needs both conditions.') },
      boat: { goal: L3("Daryodan qayiqda o'tiladi. Ko'prik ham bor.", 'Реку переплывают на лодке. Есть и мост.', 'You cross the river by boat. There\'s a bridge too.'),
        no: L3("Qarang: qayig'i bor o'yinchi qirg'oqda qoldi. Bu yerda bittasi yetadi.", 'Смотри: игрок с лодкой остался на берегу. А здесь хватит одного.', 'Look: the player with a boat was left on the bank. Here one is enough.') },
      birthday: { goal: L3("Sovg'a tug'ilgan kuni borlarga va kamida o'nta do'sti borlarga.", 'Подарок — именинникам и всем, у кого не меньше десяти друзей.', 'Gifts go to birthday players and anyone with at least ten friends.'),
        no: L3("Qarang: tug'ilgan kuni bo'lgan o'yinchi sovg'asiz qoldi, do'stlari kam ekan. Qoidada esa tug'ilgan kunning o'zi yetadi.", 'Смотри: именинник остался без подарка, потому что у него мало друзей. А по правилу хватает дня рождения.', 'Look: the birthday player got no gift because they have few friends. But by the rule, the birthday alone is enough.') },
      sword: { goal: L3("Maxfiy qilich qahramonlar uchun. Uning narxi ming tanga.", 'Тайный меч — для героев. Стоит он тысячу монет.', 'The secret sword is for heroes. It costs a thousand coins.'),
        no: L3("Qarang: qahramon bo'lmagan o'yinchi ham qilich oldi, tangasi ko'p ekan, xolos. Qoidada esa ikkala shart ham kerak.", 'Смотри: игрок, который не герой, тоже получил меч — просто монет много. А в правиле нужны оба условия.', 'Look: a player who isn\'t a hero got the sword too, just because they have lots of coins. But the rule needs both conditions.') }
    },
    hints: [
      L3("Qoidani yana o'qing: ikkala shart ham kerakmi, bittasi yetadimi?", 'Прочитай правило ещё раз: нужны оба условия или хватит одного?', 'Read the rule again: are both conditions needed, or is one enough?'),
      L3("Ikkalasi ham kerak bo'lsa, «va» belgisi. Bittasi yetsa, «yoki» belgisi.", 'Нужны оба — знак «и». Хватит одного — знак «или».', 'If both are needed, the AND sign. If one is enough, the OR sign.'),
      L3("Masalan: yomg'ir yog'sa ham, qor yog'sa ham soyabon olaman. Bittasi yetadi, demak «yoki» belgisi. Endi qoidangizni xuddi shunday o'qing.", 'Например: зонт беру и в дождь, и в снег. Хватит одного — значит, знак «или». Теперь так же прочитай своё правило.', 'For example: I take an umbrella when it rains, and when it snows. One is enough, so it\'s the OR sign. Now read your rule the same way.')
    ],
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3('Topdingiz!', 'Точно!', 'You got it!'), L3('Xuddi shunday!', 'Именно!', 'Exactly!'), L3("Zo'r!", 'Супер!', 'Awesome!')],
    ok: L3("Qoyil! Har bir qoidada o'zingizga bitta savol berdingiz: ikkalasi ham kerakmi, bittasi yetadimi? Belgi shunga qarab tanlanadi.",
      'Здорово! В каждом правиле один вопрос: нужны оба или хватит одного? По нему и выбирается знак.',
      'Nice! For every rule you asked yourself one question: are both needed, or is one enough? That\'s how you choose the sign.')
  },
  // Общие сообщения ввода S5, S6, S8 (слово ученика в них не звучит).
  cm: {
    empty: L3("Bo'sh joyga shart yozing.", 'Впиши условие в пропуск.', 'Type the condition into the gap.'),
    cyr: L3("Kodda rus harflari bor. Kod faqat lotin harflari bilan yoziladi.", 'В коде есть русские буквы. Код пишется только латиницей.', 'There are Russian letters in the code. Code is written in Latin letters only.'),
    assign: L3("Bitta tenglik belgisi qutiga soladi, solishtirmaydi. Bu yerda solishtirish kerak.", 'Один знак равно кладёт в коробку, а не сравнивает. Здесь нужно сравнение.', 'One equals sign puts into a box; it doesn\'t compare. Here you need a comparison.'),
    gtEq: L3("Bunday belgida tenglik belgisi doim ikkinchi turadi, oldida bo'sh joy bo'lmaydi. Tugmalar qatoridan oling.", 'В таком знаке знак равно всегда стоит вторым, без пробела перед ним. Возьми его из ряда клавиш.', 'In this sign, the equals sign always comes second, with no space before it. Take it from the key row.'),
    amp: L3("Bitta belgi yetmaydi: ikkita bir xil belgi ketma-ket kerak. Tugmalar qatoridan oling.", 'Одного значка мало: нужны два одинаковых подряд. Возьми из ряда клавиш.', 'One sign isn\'t enough: you need two of the same in a row. Take it from the key row.'),
    word: L3("JavaScript so'zni tushunmaydi, inglizchasini ham. Unga belgi kerak: tugmalar qatoridan oling.", 'JavaScript не понимает слово, даже английское. Ему нужен знак: возьми из ряда клавиш.', 'JavaScript doesn\'t understand words here, not even English ones. It needs a sign: take it from the key row.'),
    halfL: L3("Chap tomonda quti nomi yo'q. Har bir tomon to'liq savol bo'ladi: quti nomi, belgi, son. Quti nomini yana bir marta yozing.", 'Слева нет имени коробки. Каждая сторона — полный вопрос: имя коробки, знак, число. Напиши имя коробки ещё раз.', 'There\'s no box name on the left. Each side is a full question: box name, sign, number. Write the box name again.'),
    half: L3("O'ng tomonda quti nomi yo'q. Har bir tomon to'liq savol bo'ladi: quti nomi, belgi, son. Quti nomini yana bir marta yozing.", 'Справа нет имени коробки. Каждая сторона — полный вопрос: имя коробки, знак, число. Напиши имя коробки ещё раз.', 'There\'s no box name on the right. Each side is a full question: box name, sign, number. Write the box name again.'),
    name: L3("Bunday quti yo'q. Xotiradagi quti nomlariga qarang: harflari xuddi shunday bo'lsin.", 'Такой коробки нет. Посмотри на имена в «Памяти»: буквы должны совпадать.', 'There\'s no such box. Look at the names in Memory: the letters must match exactly.'),
    syntax: L3("Konsolda qizil xabar chiqdi: JavaScript shartni tushunmadi. Har bir tomonni tekshiring: quti nomi, belgi, son.", 'В консоли красное сообщение: JavaScript не понял условие. Проверь каждую сторону: имя коробки, знак, число.', 'There\'s a red message in the console: JavaScript didn\'t understand the condition. Check each side: box name, sign, number.')
  },
  s5: {
    eyebrow: L3('Bonus sandiq', 'Бонусный сундук', 'Bonus chest'),
    ask: L3('Shartni yozing va ishga tushiring', 'Впиши условие и запусти', 'Type the condition and run it'),
    goal: L3("Qoida: bonus sandiq faqat 10-darajadan 20-darajagacha. 10 ham, 20 ham kiradi.", 'Правило: бонусный сундук — только с 10-го по 20-й уровень. 10 и 20 тоже считаются.', 'Rule: the bonus chest is only for levels 10 to 20. 10 and 20 count too.'),
    ph: L3('shart', 'условие', 'condition'),
    example: L3('x >= 1 && x <= 5', 'x >= 1 && x <= 5', 'x >= 1 && x <= 5'),
    say: L3("Endi qiyinroq! Bonus sandiq faqat o'ninchi darajadan yigirmanchi darajagacha chiqsin. O'n ham, yigirma ham kiradi. Qavs ichiga shartni o'zingiz yozing. Tugmalar qatoridagi belgilar yordam beradi.",
      'Теперь посложнее! Бонусный сундук должен выпадать только с десятого по двадцатый уровень. Десять и двадцать тоже считаются. Впиши условие в скобки сам. Значки в ряду клавиш помогут.',
      'Now something harder! The bonus chest should drop only from level ten to level twenty. Ten and twenty count too. Write the condition in the brackets yourself. The signs in the key row will help.'),
    msgs: {
      // chain: число — из прогона ({n}, первым падает 9), plan12/03.
      chain: L3("Daraja {n} bo'lganda ham sandiq chiqdi! Ikkita belgini bitta savolda ketma-ket yozib bo'lmaydi. Ikkita alohida savol kerak.", 'На уровне {n} сундук тоже выпал! Два знака в один вопрос не выстроишь. Нужны два отдельных вопроса.', 'At level {n} the chest dropped too! You can\'t chain two signs into one question. You need two separate questions.'),
      or: L3("Daraja {n} bo'lganda ham sandiq chiqdi. «yoki» belgisiga bitta tomon true bo'lsa yetadi. Bu yerda esa ikkala chegara ham bajarilishi kerak.", 'На уровне {n} сундук тоже выпал. Знаку «или» хватает одной стороны true. А здесь должны выполняться обе границы.', 'At level {n} the chest dropped too. The OR sign is happy with one true side. Here both limits must hold.'),
      one: L3("Daraja {n} bo'lganda ham sandiq chiqdi. Bitta savol yetmaydi: ikkinchi chegara ham kerak.", 'На уровне {n} сундук тоже выпал. Одного вопроса мало: нужна вторая граница.', 'At level {n} the chest dropped too. One question isn\'t enough: you need the second limit.'),
      edge: L3("Oz qoldi! Daraja aynan {n} bo'lganda natija boshqacha chiqdi. Qoidaga ko'ra o'n ham, yigirma ham kiradi.", 'Почти! Ровно на уровне {n} вышло не то. По правилу десять и двадцать тоже считаются.', 'Close! At exactly level {n} the result came out wrong. By the rule, ten and twenty count too.'),
      never: L3("Bonus sandiq hech qaysi darajada chiqmadi: bu shart hech qachon true bo'lmaydi. Chegaralardagi belgilar qaysi tomonga qaraganini tekshiring.", 'Бонусный сундук не выпал ни на одном уровне: это условие никогда не станет true. Проверь, куда смотрят знаки у границ.', 'The bonus chest didn\'t drop at any level: this condition can never be true. Check which way the signs at the limits point.'),
      wrong: L3("Daraja {n} bo'lganda «{need}» degan xabar kerak edi, lekin «{got}» degan xabar chiqdi.", 'На уровне {n} нужно было «{need}», а вышло «{got}».', 'At level {n} it should say {need}, but it said {got}.')
    },
    hints: [
      L3("Ikkita chegara kerak: biri pastda, biri tepada.", 'Нужны две границы: снизу и сверху.', 'You need two limits: one at the bottom, one at the top.'),
      L3("Ikki savolni «va» belgisi ulaydi. Har bir savolda quti nomi, belgi va son turadi.", 'Два вопроса соединяет знак «и». В каждом вопросе — имя коробки, знак и число.', 'The AND sign joins the two questions. Each question has a box name, a sign and a number.'),
      L3("Namunaga qarang: x birdan beshgacha bo'lgan shart. Xuddi shunday, o'z quti nomingiz va sonlaringiz bilan yozing.", 'Посмотри на образец: условие «x от одного до пяти». Напиши так же, со своей коробкой и своими числами.', 'Look at the example: a condition for x from one to five. Write yours the same way, with your box and your numbers.')
    ],
    ok: L3("Juda zo'r! Daraja to'qqiz va yigirma bir bo'lganda sandiq yo'q, o'ndan yigirmagacha esa bor. O'n ham, yigirma ham kirdi.", 'Супер! На девятом и двадцать первом уровне сундука нет, а с десятого по двадцатый — есть. Десять и двадцать тоже вошли.', 'Brilliant! No chest at levels nine and twenty-one, but there is one from ten to twenty. Ten and twenty made it in too.')
  },
  s6: {
    eyebrow: L3("O'yin tugashi", 'Конец игры', 'End of the game'),
    ask: L3('Shartni yozing va ishga tushiring', 'Впиши условие и запусти', 'Type the condition and run it'),
    goal: L3("Qoida: jon nolga tushsa, o'yin tugaydi. Vaqt nolga tushsa ham, o'yin tugaydi.", 'Правило: когда жизней 0, игра окончена. Когда времени 0 — тоже.', 'Rule: when lives hit 0, the game is over. When time hits 0, it\'s over too.'),
    ph: L3('shart', 'условие', 'condition'),
    example: L3('coins === 0 || gems === 0', 'coins === 0 || gems === 0', 'coins === 0 || gems === 0'),
    say: L3("Har qanday o'yin qachondir tugaydi. Qoidani o'qing: mening o'yinim qachon tugaydi? Shartni o'zingiz yozing-da, ishga tushiring.", 'Любая игра когда-нибудь кончается. Прочитай правило: когда кончается моя игра? Напиши условие сам и запусти.', 'Every game ends someday. Read the rule: when does my game end? Write the condition yourself and run it.'),
    msgs: {
      bare: L3("Qarang: jon ham, vaqt ham bor, lekin «O'yin tugadi» degan xabar chiqdi! Bir tomonda faqat quti nomi turibdi, bu savol emas. Uni to'liq so'rang: quti nomi, belgi, son.", 'Смотри: и жизни, и время есть, а вышло «Игра окончена»! С одной стороны стоит только имя коробки — это не вопрос. Спроси полностью: имя коробки, знак, число.', 'Look: there are lives and time left, but it said Game over! One side has only a box name, and that isn\'t a question. Ask it in full: box name, sign, number.'),
      and: L3("Jon nolga tushdi, lekin «Davom etamiz» degan xabar chiqdi. «va» belgisi ikkala holatni ham kutadi. Qoidada esa bittasi yetadi.", 'Жизней ноль, а вышло «Играем дальше». Знак «и» ждёт оба случая. А по правилу хватает одного.', 'Lives are at zero, but it said Keep playing. The AND sign waits for both cases. But by the rule, one is enough.'),
      flip: L3("Teskarisi chiqdi: jon ham, vaqt ham bor, lekin o'yin tugadi. Bu shart «o'yin davom etadi» degan qoidaga mos keladi.", 'Вышло наоборот: и жизни, и время есть, а игра окончена. Это условие подходит для правила «игра продолжается».', 'It came out backwards: there are lives and time left, but the game ended. This condition fits the rule the game goes on.'),
      one: L3("Jon {l}, vaqt {t} bo'lganda ham o'yin tugashi kerak edi. Faqat bitta holat tekshirilyapti: ikkinchisini ham qo'shing.", 'При жизнях {l} и времени {t} игра тоже должна кончиться. Проверяется только один случай: добавь второй.', 'With lives at {l} and time at {t}, the game should end too. Only one case is checked: add the second.'),
      wrong: L3("Jon {l}, vaqt {t} bo'lganda «{need}» degan xabar kerak edi, lekin «{got}» degan xabar chiqdi.", 'При жизнях {l} и времени {t} нужно было «{need}», а вышло «{got}».', 'With lives at {l} and time at {t}, it should say {need}, but it said {got}.')
    },
    hints: [
      L3("O'yin ikki holatda tugaydi. Ikkalasi birga bo'lishi shartmi, bittasi yetadimi?", 'Игра кончается в двух случаях. Нужны оба сразу или хватит одного?', 'The game ends in two cases. Do both have to happen, or is one enough?'),
      L3("Bittasi yetsa, «yoki» belgisi kerak. Har bir tomon to'liq savol bo'ladi: quti nomi, belgi, son.", 'Хватит одного — нужен знак «или». Каждая сторона — полный вопрос: имя коробки, знак, число.', 'If one is enough, you need the OR sign. Each side is a full question: box name, sign, number.'),
      L3("Namunada ham ikki holat bor: tanga tugasa, olmos tugasa. Bittasi yetadi. Xuddi shunday, o'z qutilaringiz bilan yozing.", 'В образце тоже два случая: кончились монеты, кончились кристаллы. Хватит одного. Напиши так же, со своими коробками.', 'The example has two cases too: coins run out, gems run out. One is enough. Write yours the same way, with your boxes.')
    ],
    ok: L3("Ajoyib! Jon tugasa ham, vaqt tugasa ham o'yin tugadi. Ikkalasi ham qolgan bo'lsa, o'yin davom etadi.", 'Отлично! Кончились жизни или время — игра окончена. Есть и то и другое — играем дальше.', 'Great! When lives or time run out, the game is over. With both left, the game goes on.')
  },
  s7: {
    eyebrow: L3('Buzuq qoida', 'Сломанное правило', 'Broken rule'),
    ask: L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix'),
    askFix: L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix'),
    say: L3("Men boss xonasining qoidasini yozgandim: kalit ham, jon ham kerak. Lekin kaliti yo'q o'yinchi ham kirib ketyapti! Buzuq qatorni toping-da, tuzating.", 'Я написал правило для комнаты босса: нужны и ключ, и жизни. А игрок без ключа всё равно проходит! Найди сломанную строку и почини.', 'I wrote the rule for the boss room: you need the key and lives. But a player with no key still gets in! Find the broken line and fix it.'),
    r2say: L3("Endi sandiq kodi buzildi. Konsol qizarib ketdi, «Tekshiramiz» degan xabar ham chiqmadi. Qizil xabarni o'qing-da, buzuq qatorni toping.", 'Теперь сломался код сундука. Консоль покраснела, и даже «Проверяем» не появилось. Прочитай красное сообщение и найди сломанную строку.', 'Now the chest code is broken. The console turned red, and even Checking didn\'t appear. Read the red message and find the broken line.'),
    rounds: [
      { why: L3("Mana, sabab: «yoki» belgisi bitta shart bilan ham o'tkazib yuboradi. Bu yerda esa ikkalasi ham kerak edi. Endi kaliti yo'q o'yinchi eshik oldida qoldi.", 'Вот в чём дело: знак «или» пропускает и с одним условием. А здесь нужны были оба. Теперь игрок без ключа остался у двери.', 'Here\'s the reason: the OR sign lets you through with just one condition. But here both were needed. Now the player with no key stays at the door.'),
        fixNo: {
          lives3: L3("Kaliti yo'q o'yinchi yana kirib ketdi. Son o'zgardi, lekin belgi o'sha-o'sha: bitta true hali ham yetadi.", 'Игрок без ключа снова прошёл. Число поменялось, а знак тот же: одного true всё ещё хватает.', 'The player with no key got in again. The number changed, but the sign is the same: one true is still enough.'),
          same: L3("Yana kirib ketdi! hasKey yoniga uchta teng belgisi qo'shildi, lekin ikki shart o'rtasidagi belgi o'zgarmadi.", 'Снова прошёл! К hasKey добавились три знака равно, а знак между условиями остался прежним.', 'They got in again! Three equals signs were added next to hasKey, but the sign between the conditions didn\'t change.')
        },
        wrongLine: L3("Bu qator joyida. Kim kirib ketganiga, keyin shart qatoriga qarang.", 'Эта строка в порядке. Посмотри, кто прошёл, потом на строку с условием.', 'This line is fine. See who got in, then look at the condition line.'),
        hint1: L3("Kim behuda kirib ketdi? Uning nimasi yo'q?", 'Кто прошёл зря? Чего у него нет?', 'Who got in when they shouldn\'t have? What are they missing?'),
        shopLine: L3("Do'kon to'g'ri ishlayapti. Kim boss xonasiga behuda kirdi?", 'Магазин работает правильно. Кто зря прошёл в комнату босса?', 'The shop works fine. Who got into the boss room when they shouldn\'t have?'),
        hint2: L3("Bu qoidada ikkala shart ham kerak. Belgi shunga mosmi?", 'В этом правиле нужны оба условия. Подходит ли знак?', 'This rule needs both conditions. Does the sign fit?') },
      { why: L3("O'ng tomonda quti nomi yo'q edi, shuning uchun JavaScript kodni tushunmadi. Bunday xatoda birorta qator ham ishlamaydi, hatto «Tekshiramiz» degan xabar ham chiqmadi. Endi har ikki tomonda to'liq savol bor.", 'Справа не было имени коробки, поэтому JavaScript не понял код. При такой ошибке не работает ни одна строка, даже «Проверяем» не появилось. Теперь с обеих сторон полный вопрос.', 'There was no box name on the right, so JavaScript didn\'t understand the code. With an error like this, no line runs, not even Checking appeared. Now both sides are full questions.'),
        fixNo: {
          chain: L3("Konsol endi qizarmadi, lekin sandiq har qanday darajada chiqyapti. Ikkita belgini bitta savolda ketma-ket yozib bo'lmaydi: ikkita alohida savol kerak.", 'Консоль больше не красная, но сундук выпадает на любом уровне. Два знака в один вопрос не выстроишь: нужны два отдельных вопроса.', 'The console isn\'t red anymore, but the chest drops at any level. You can\'t chain two signs into one question: you need two separate questions.'),
          or: L3("Endi sandiq har qanday darajada chiqyapti: «yoki» belgisiga bitta chegara yetadi. Bu yerda esa ikkalasi ham kerak.", 'Теперь сундук выпадает на любом уровне: знаку «или» хватает одной границы. А здесь нужны обе.', 'Now the chest drops at any level: the OR sign is happy with one limit. Here both are needed.')
        },
        wrongLine: L3("Bu qator joyida. Konsoldagi qizil xabarga qarang: u qaysi qatorni ko'rsatyapti?", 'Эта строка в порядке. Посмотри на красное сообщение в консоли: какую строку оно называет?', 'This line is fine. Look at the red message in the console: which line does it point to?'),
        hint1: L3("Konsoldagi qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение в консоли?', 'Which line does the red message in the console point to?'),
        hint2: L3("O'ng tomonga qarang: unda to'liq savol bormi? Quti nomi, belgi, son.", 'Посмотри на правую сторону: там полный вопрос? Имя коробки, знак, число.', 'Look at the right side: is it a full question? Box name, sign, number.') }
    ],
    // Дословно C.s7.below урока 11 (нажатие на строку «Tekshiramiz» в раунде 2).
    below: L3("Bu qator umuman ishga tushmadi: kodda shunday xato bo'lsa, JavaScript birorta qatorni ham bajarmaydi. Qizil xabar yonidagi raqamga qarang.",
      'Эта строка даже не запустилась: при такой ошибке JavaScript не выполняет ни одной строки. Посмотри на номер у красного сообщения.',
      'This line didn\'t even run: with an error like this, JavaScript runs no lines at all. Look at the number next to the red message.'),
    hint3Line: L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'),
    hint3: L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'),
    right: [L3("Ana, o'sha qator!", 'Вот она!', 'There it is!'), L3('Qoyil!', 'Здорово!', 'Nice!')],
    ok: L3("Mana, tuzaldi! Boss xonasiga endi kalitsiz kirib bo'lmaydi, bonus sandiq esa faqat o'ninchidan yigirmanchi darajagacha chiqadi.", 'Вот, исправлено! В комнату босса теперь без ключа не войти, а бонусный сундук выпадает только с десятого по двадцатый уровень.', 'There, fixed! Now no one gets into the boss room without a key, and the bonus chest drops only from level ten to twenty.')
  },
  s8: {
    eyebrow: L3("O'z qoidangiz", 'Своё правило', 'Your own rule'),
    ask: L3("Boss xonasi uchun o'z shartingizni yozing", 'Напиши своё условие для комнаты босса', 'Write your own condition for the boss room'),
    ph: L3('shart', 'условие', 'condition'),
    example: L3('coins >= 50 && lives > 1', 'coins >= 50 && lives > 1', 'coins >= 50 && lives > 1'),
    checklist: [
      L3("Ikki xil quti, o'rtasida belgi: && ham, || ham bo'ladi", 'Две разные коробки, между ними && или ||', 'Two different boxes joined by && or ||'),
      L3("Har bir tomon to'liq savol: lives > 1 kabi. hasKey o'zi ham bo'ladi", 'Каждая сторона — полный вопрос, как lives > 1. hasKey можно и само по себе', 'Each side is a full question, like lives > 1. hasKey works on its own'),
      L3("To'rt o'yinchidan kimdir kiradi, kimdir kirmaydi", 'Из четырёх кто-то проходит, а кто-то нет', 'Of the four, someone gets in and someone doesn\'t')
    ],
    say: L3("Endi siz o'yin ustasisiz! Boss xonasiga kimni kiritasiz? Kalit, jon, tanga: qaysi ikkitasi muhim, o'zingiz hal qiling. Ikki shartni belgilardan biri bilan ulang-da, ishga tushiring. Qoida sizniki: o'zingiz o'ylab toping.",
      'Теперь ты мастер игры! Кого пустишь в комнату босса? Ключ, жизни, монеты: какие два важнее, решай сам. Соедини два условия одним из знаков и запусти. Правило твоё: придумай сам.',
      'Now you\'re the game master! Who do you let into the boss room? Key, lives, coins: you decide which two matter. Join two conditions with one of the signs and run it. The rule is yours: make it up yourself.'),
    msgs: {
      bare: L3("Bir tomonda faqat quti nomi turibdi, bu savol emas. Unga belgi va son qo'shing. Faqat hasKey o'zi savol bo'la oladi.", 'С одной стороны только имя коробки — это не вопрос. Добавь знак и число. Сам по себе вопросом может быть только hasKey.', 'One side has only a box name, and that isn\'t a question. Add a sign and a number. Only hasKey can be a question on its own.'),
      always: L3("Hamma kirib ketdi: bu qoida hech kimni to'xtatmadi. Shartni qattiqroq qiling.", 'Прошли все: правило никого не остановило. Сделай условие строже.', 'Everyone got in: the rule stopped no one. Make the condition stricter.'),
      never: L3("Hech kim kirmadi: bu qoida hammani to'xtatdi. Shartni yumshoqroq qiling.", 'Не прошёл никто: правило остановило всех. Сделай условие мягче.', 'No one got in: the rule stopped everyone. Make the condition gentler.'),
      same: L3("Ikkala tomonda ham bitta quti so'ralyapti. Kalit, jon, tangadan ikki xilini tanlang.", 'С обеих сторон спрашивается одна и та же коробка. Выбери две разные: ключ, жизни, монеты.', 'Both sides ask about the same box. Pick two different ones: key, lives, coins.'),
      single: L3("Bu bitta savol. Unga ikkinchi tomonni belgilardan biri bilan qo'shing.", 'Это один вопрос. Добавь вторую сторону через один из знаков.', 'That\'s one question. Add a second side with one of the signs.')
    },
    hints: [
      L3("Boss uchun nima muhim? Kalit, jon, tangadan ikkitasini tanlang.", 'Что важно для босса? Выбери два: ключ, жизни, монеты.', 'What matters for the boss? Pick two of key, lives and coins.'),
      L3("Ikkalasi ham kerak bo'lsa, «va» belgisi. Bittasi yetsa, «yoki» belgisi.", 'Нужны оба — знак «и». Хватит одного — знак «или».', 'If both are needed, the AND sign. If one is enough, the OR sign.'),
      L3("Namunaga qarang: tanga kamida ellikta, jon esa bittadan ko'p. Uni o'zgartirib, o'zingiznikini yozing.", 'Посмотри на образец: монет не меньше пятидесяти, а жизней больше одной. Измени его и напиши своё.', 'Look at the example: at least fifty coins, and more than one life. Change it and write your own.')
    ],
    ok: L3("Zo'r! Qoidangiz to'rt o'yinchidan {n} nafarini boss xonasiga kiritdi. Jadvalga qarang: har bir o'yinchiga qaysi tomon qanday javob berdi?", 'Супер! Твоё правило пропустило к боссу {n} из четырёх игроков. Посмотри на таблицу: как ответила каждая сторона?', 'Awesome! Your rule let {n} of the four players into the boss room. Look at the table: how did each side answer?'),
    // 15.12.2026: на платформе звучит только фраза, записанная целиком, — число не подставляется, а записано в каждом варианте.
    okN: [
      L3("Zo'r! Qoidangiz to'rt o'yinchidan bir nafarini boss xonasiga kiritdi. Jadvalga qarang: har bir o'yinchiga qaysi tomon qanday javob berdi?", 'Супер! Твоё правило пропустило к боссу одного из четырёх игроков. Посмотри на таблицу: как ответила каждая сторона?', 'Awesome! Your rule let one of the four players into the boss room. Look at the table: how did each side answer?'),
      L3("Zo'r! Qoidangiz to'rt o'yinchidan ikki nafarini boss xonasiga kiritdi. Jadvalga qarang: har bir o'yinchiga qaysi tomon qanday javob berdi?", 'Супер! Твоё правило пропустило к боссу двоих из четырёх игроков. Посмотри на таблицу: как ответила каждая сторона?', 'Awesome! Your rule let two of the four players into the boss room. Look at the table: how did each side answer?'),
      L3("Zo'r! Qoidangiz to'rt o'yinchidan uch nafarini boss xonasiga kiritdi. Jadvalga qarang: har bir o'yinchiga qaysi tomon qanday javob berdi?", 'Супер! Твоё правило пропустило к боссу троих из четырёх игроков. Посмотри на таблицу: как ответила каждая сторона?', 'Awesome! Your rule let three of the four players into the boss room. Look at the table: how did each side answer?')
    ]
  },
  e2: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    ask: L3('&& va ||: VA hamda YOKI', 'И и ИЛИ: && и ||', 'AND and OR: && and ||'),
    roles: {
      and: L3("&&: ikkalasi ham true bo'lsa, true", '&&: true, только если обе true', '&&: true only if both are true'),
      or: L3("||: kamida bittasi true bo'lsa, true", '||: true, если хоть одна true', '||: true if at least one is true'),
      full: L3("Har bir tomon to'liq savol", 'Каждая сторона — полный вопрос', 'Each side is a full question'),
      range: L3('Oraliq: level >= 10 && level <= 20', 'Промежуток: level >= 10 && level <= 20', 'Range: level >= 10 && level <= 20')
    },
    say: [
      { k: 'riddle', text: L3("Men ikkalasi bor bo'lsa, eshik yopiq qoladi, degandim. Adashibman! «yoki» kamida bittasi true bo'lsin, degani: ikkalasi bo'lsa ham, eshik ochiladi.", "Я говорил: если есть оба, дверь останется закрытой. Ошибся! «Или» значит «хотя бы одно true»: и с обоими дверь откроется.", "I said the door stays shut if both are there. I was wrong! “Or” means at least one is true: with both, the door still opens.") },
      { k: 'and', text: L3("«va» belgisiga ikkalasi ham true bo'lishi kerak. Chap tomon false bo'lsa, o'ng tomon so'ralmaydi.", "Знаку «и» нужно, чтобы оба были true. Если слева false, правое не спрашивают.", "The “and” sign needs both to be true. If the left is false, the right isn’t asked.") },
      { k: 'or', text: L3("«yoki» belgisiga bitta true yetadi.", "Знаку «или» хватает одного true.", "The “or” sign needs just one true.") },
      { k: 'full', text: L3("Har bir tomon to'liq savol: quti nomi, belgi, son.", "Каждая сторона — полный вопрос: имя коробки, знак, число.", "Each side is a full question: box name, sign, number.") },
      { k: 'own', text: L3("Mana, sizning qoidangiz va uning jadvali!", "Вот твоё правило и его таблица!", "Here’s your rule and its table!") },
      { k: null, text: L3("Qoyil! Endi bitta if bir nechta shartni tekshiradi. Kodni bir marta yozib, ko'p marta chaqirsa-chi? Keyingi darsda bilamiz!", "Здорово! Теперь один if проверяет несколько условий. А если написать код один раз и вызывать много раз? Узнаем на следующем уроке!", "Great! Now one if checks several conditions. What if we write code once and call it many times? We’ll find out next lesson!") }
    ]
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { steps: 1, help: 1, hints: 1, msgs: 1, ok: 1, okN: 1, right: 1, no: 1, why: 1, fixNo: 1, wrongLine: 1, below: 1, hint1: 1, hint2: 1, hint3: 1, hint3Line: 1, r2say: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { goal: 1 }, twin: { goal: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/
/*@FILE:../js1/jzones.jsx@*/

/*@FILE:j6b-engine.jsx@*/

/*@FILE:j6b-screens.jsx@*/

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
/*@FILE:../js6/j6.css@*/
/*@FILE:j6b.css@*/
/*@FILE:../js1/jfix.css@*/
/*@FILE:../js1/jzones.css@*/
`;
