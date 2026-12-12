// =============================================================================
// КУРС «JAVASCRIPT» · Урок 2 — «Переменные» (26.11.2026, заказчик: «делаем следующий урок js»).
// Облик «Редактор», как урок 1. Дети 11–14, проходят сами. Страницы в браузере нет (до DOM) — своя картинка: «Память».
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/js2/build.mjs → lessons/javascript/02-peremennye.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 2 · «Переменные» · модуль js-m1 =====
//
// ЗАМЫСЕЛ. Коди делает игру «Kodi Run»: игре надо помнить монеты, жизни, уровень. Переменная — коробка в «Памяти»:
// let открывает коробку, имя — ярлык, знак равно кладёт значение; новое значение вытесняет старое; у const — замок.
// Загадка: Коди уверен, что console.log("coins") покажет число из коробки coins; разгадка — в кавычках просто текст
// (ученик разгадывает сам — раунд в s4; 02.12.2026).
// Дуга (18): крючок → показ «коробка» → собери строку → что в консоли (и загадка) → свой герой и console.log →
// показ «изменение» → новый уровень и coins = coins + 10 → что будет в коробке → показ const → let или const →
// исправь const → показ «ошибки» → найди строку → строка const целиком → строка let целиком → карточка героя →
// верно или нет → вывод. Методический разбор 02.12.2026 — правки по отчётам проверяющих (02.mjs).
// Честный JavaScript: j2-engine.jsx выполняет let, const, присваивание и выдаёт ошибки как Chrome.
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'js-02-peremennye',
  module: 'js-m1',
  lessonTitle: {
    uz: "2-dars. O'zgaruvchilar",
    ru: 'Урок 2. Переменные',
    en: 'Lesson 2. Variables'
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
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  coin: L3('Tanga olish', 'Взять монету', 'Grab a coin'),
  yes: L3("To'g'ri", 'Верно', 'True'),
  no: L3("Noto'g'ri", 'Неверно', 'False'),
  err: L3('Xato', 'Ошибка', 'Error'),
  mem: L3('Xotira', 'Память', 'Memory'),
  memEmpty: L3("Hozircha quti yo'q", 'Пока нет ни одной коробки', 'No boxes yet'),
  conEmpty: L3("Konsol hozircha bo'sh", 'Консоль пока пуста', 'The console is empty for now'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3("Ma'lumot turlari", 'Типы данных', 'Data types'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  undo: L3('Orqaga', 'Назад', 'Back'),
  // Близнецы (s10): после промаха — похожий раунд (как в уроке 4, tools/js4/j4.src.jsx; решение 02.12.2026).
  twinMore: L3("Shoshmang: bundan keyin yana bitta shunaqa savol bo'ladi.", 'Не спеши: после этого будет ещё один похожий вопрос.', 'Take your time: after this there will be one more like it.'),
  twinNext: L3("Endi shunga o'xshash savol.", 'Теперь похожий вопрос.', 'Now a similar one.')
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, ok, msgs, hints, help, why, right, wrong, piece …; печатаются: eyebrow, ask, q, code, opts.
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  s1: {
    eyebrow: L3("Kodi o'yini", 'Игра Коди', 'Kodi’s game'),
    say: L3("Salom! Men o'yin yasayapman: «Kodi Run». Qahramon yuguradi va tanga yig'adi. O'yin nechta tanga yig'ilganini eslab qolishi kerak. Tanga tugmasini bosing!",
      'Привет! Я делаю игру «Kodi Run». Герой бежит и собирает монеты. Игра должна помнить, сколько монет собрано. Нажми на монету!',
      'Hi! I’m making a game: “Kodi Run”. The hero runs and collects coins. The game has to remember how many coins were collected. Tap the coin!'),
    more: L3("Yana bosing. Kodga va xotiraga qarang.", 'Нажми ещё. Смотри на код и на память.', 'Tap again. Watch the code and the memory.'),
    works: L3("Ko'rdingizmi? coins qutisidagi son har safar oshdi: bir, ikki, uch. JavaScript sonni eslab qoldi. Bunday quti o'zgaruvchi deyiladi.",
      'Видишь? Коробка coins каждый раз росла: один, два, три. JavaScript запомнил число. Такая коробка называется переменной.',
      'See? The coins box grew each time: one, two, three. JavaScript remembered the number. A box like this is called a variable.'),
    riddle: L3("Bugun o'zgaruvchilar bilan ishlaymiz. Lekin oldin topishmoq. coins qutisida uch bor. Men console.log ichiga qo'shtirnoq bilan coins deb yozsam, konsolda uch chiqadi, deb o'ylayman. Men haqmanmi? Javobini dars davomida birga topamiz.",
      'Сегодня работаем с переменными. Но сначала загадка. В коробке coins лежит три. Я думаю, если написать в console.log слово coins в кавычках, в консоли выйдет три. Прав ли я? Ответ найдём вместе по ходу урока.',
      'Today we work with variables. But first, a riddle. The coins box holds three. I think if I write coins in quotes inside console.log, the console will show three. Am I right? We’ll find the answer together during the lesson.'),
    ask: L3("Tangani bosing", 'Нажми на монету', 'Tap the coin'),
    askMore: L3("Yana bosing", 'Нажми ещё', 'Tap again'),
    askDone: L3('Topishmoq: console.log("coins") nima chiqaradi?', 'Загадка: что выведет console.log("coins")?', 'Riddle: what will console.log("coins") show?')
  },
  s2: {
    eyebrow: L3("O'zgaruvchi — quti", 'Переменная — коробка', 'A variable is a box'),
    say: L3("O'zgaruvchi qanday yasaladi? Keling, bitta qatorni bo'laklarga ajratamiz: har bir bo'lak o'z ishini qiladi. Qani, ko'ramiz!",
      'Как делают переменную? Давай разберём одну строку по кусочкам: у каждого кусочка своя работа. Смотри!',
      'How is a variable made? Let’s take one line apart: each piece has its own job. Watch!'),
    steps: [
      L3("let so'zi bilan JavaScript xotirada yangi quti ochadi.", 'Слово let говорит JavaScript: открой в памяти новую коробку.', 'The word let tells JavaScript: open a new box in memory.'),
      L3("hero bu qutining nomi, ya'ni yorlig'i degani. Keyin qutini shu nom bilan topamiz.", 'hero — имя коробки, её ярлык. Потом мы найдём коробку по этому имени.', 'hero is the box’s name, its label. Later we find the box by this name.'),
      L3("Tenglik belgisi bu yerda «teng» degani emas. U «qutiga sol» degani. Qo'shtirnoqdagi Kodi qutiga tushadi.", 'Знак равно здесь не значит «равно». Он значит «положи в коробку». Kodi в кавычках падает в коробку.', 'The equals sign here doesn’t mean “equals”. It means “put into the box”. Kodi in quotes drops into the box.'),
      L3("Endi console.log ichida qutining nomini qo'shtirnoqsiz yozamiz. JavaScript qutini topadi va ichidagi qiymatni konsolga chiqaradi: Kodi.", 'Теперь пишем в console.log имя коробки без кавычек. JavaScript находит коробку и выводит в консоль то, что внутри: Kodi.', 'Now we write the box’s name in console.log without quotes. JavaScript finds the box and shows what’s inside in the console: Kodi.')
    ],
    help: [
      L3("Qatorning qismlariga qarang: let, nom, tenglik belgisi, qiymat.", 'Смотри на части строки: let, имя, знак равно, значение.', 'Look at the parts of the line: let, name, equals sign, value.'),
      L3("let qutini ochadi, nom unga yorliq beradi, tenglik belgisi qiymatni qutiga soladi.", 'let открывает коробку, имя даёт ей ярлык, знак равно кладёт значение в коробку.', 'let opens the box, the name labels it, the equals sign puts the value in.'),
      L3("Xuddi maktabdagi shkafcha kabi: eshigida ismingiz, ichida narsangiz. Ismga qarab ochasiz.", 'Как шкафчик в школе: на дверце имя, внутри вещи. Открываешь по имени.', 'Like a school locker: your name on the door, your things inside. You open it by the name.')
    ],
    ask: L3("O'zgaruvchi qanday yasalishini kuzating", 'Смотри, как делают переменную', 'Watch how a variable is made'),
    askDone: L3("let — quti, nom — yorliq, tenglik belgisi — qutiga sol", 'let — коробка, имя — ярлык, знак равно — «положи»', 'let is the box, the name is the label, equals means “put in”')
  },
  s3: {
    eyebrow: L3("Qatorni yig'ing", 'Собери строку', 'Build the line'),
    say: L3("Endi navbat sizga! score nomli quti oching va unga nol soling. Bo'laklarni to'g'ri tartibda bosing.",
      'Теперь ты. Открой коробку с именем score и положи в неё ноль. Нажимай кусочки по порядку.',
      'Now you. Open a box named score and put zero in it. Tap the pieces in the right order.'),
    ask: L3("score qutisini oching va unga 0 soling", 'Открой коробку score и положи в неё 0', 'Open the score box and put 0 in it'),
    piece: [
      L3("Oldin let keladi: shu so'z bilan JavaScript yangi quti ochadi.", 'Сначала let: он говорит JavaScript открыть новую коробку.', 'First let: it tells JavaScript to open a new box.'),
      L3("let so'zidan keyin qutining nomi keladi.", 'После let идёт имя коробки.', 'After let comes the box’s name.'),
      L3("Nomdan keyin tenglik belgisi keladi: u qiymatni qutiga soladi.", 'После имени — знак равно: он кладёт значение в коробку.', 'After the name comes the equals sign: it puts the value in the box.'),
      L3("Endi qutiga solinadigan qiymat keladi.", 'Теперь значение, которое кладём в коробку.', 'Now the value that goes into the box.'),
      L3("Oxirida nuqtali vergul: buyruq tugadi.", 'В конце точка с запятой: команда закончилась.', 'At the end, a semicolon: the command is over.')
    ],
    hints: [
      L3("Qator har doim let bilan boshlanadi.", 'Строка всегда начинается с let.', 'The line always starts with let.'),
      L3("Tartib: let, nom, tenglik belgisi, qiymat, nuqtali vergul.", 'Порядок: let, имя, знак равно, значение, точка с запятой.', 'The order: let, name, equals sign, value, semicolon.'),
      L3("Yonib turgan bo'lakni bosing.", 'Нажми кусочек, который светится.', 'Tap the glowing piece.')
    ],
    ok: L3("Zo'r! Xotirada score qutisi paydo bo'ldi, ichida nol. Konsol ham nolni ko'rsatdi.", 'Супер! В памяти появилась коробка score, в ней ноль. И консоль показала ноль.', 'Awesome! The score box appeared in memory with zero inside. And the console showed zero.')
  },
  s4: {
    eyebrow: L3('Konsolda nima?', 'Что в консоли?', 'What’s in the console?'),
    say: L3("Konsolda nima chiqishini taxmin qiling. Keyin kod ishlaydi, xotira va konsolda tekshiramiz.",
      'Угадай, что появится в консоли. Потом код сработает, и проверим по памяти и консоли.',
      'Guess what the console will show. Then the code runs and we check the memory and the console.'),
    ask: L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will the console show?'),
    rounds: [
      { code: L3(['let pet = "mushuk";', 'console.log(pet);'], ['let pet = "кот";', 'console.log(pet);'], ['let pet = "cat";', 'console.log(pet);']),
        opts: L3(['pet', 'mushuk', 'err'], ['pet', 'кот', 'err'], ['pet', 'cat', 'err']), a: 1,
        why: L3("pet qutining nomi. Konsolga uning ichidagi qiymat chiqadi.", 'pet — имя коробки. В консоль выходит то, что лежит внутри.', 'pet is the box’s name. The console shows what’s inside it.') },
      // Загадка урока (s1): ученик разгадывает её сам (методический разбор 02.12.2026).
      { code: ['let coins = 3;', 'console.log("coins");'], opts: ['3', 'coins', 'err'], a: 1,
        why: L3("Qo'shtirnoq ichida bu oddiy matn, shuning uchun konsolga coins so'zining o'zi chiqdi. Dars boshidagi topishmoqning javobini o'zingiz topdingiz!",
          'В кавычках это просто текст, поэтому в консоль вышло само слово coins. Ты сам разгадал загадку из начала урока!',
          'In quotes it’s just text, so the word coins itself came out. You solved the riddle from the start of the lesson yourself!') },
      { code: L3(['let a = 2 + 3;', 'console.log(a);'], ['let a = 2 + 3;', 'console.log(a);'], ['let a = 2 + 3;', 'console.log(a);']),
        opts: L3(['2 + 3', 'a', '5'], ['2 + 3', 'a', '5'], ['2 + 3', 'a', '5']), a: 2,
        why: L3("JavaScript oldin misolni hisoblaydi, keyin javobni qutiga soladi: qutida besh.", 'JavaScript сначала считает пример, потом кладёт ответ в коробку: в ней пять.', 'JavaScript works out the sum first, then puts the answer in the box: it holds five.') },
      { code: ['let level = 4;', 'console.log(level + 2);'],
        opts: ['level + 2', '6', '4'], a: 1,
        why: L3("JavaScript qutidan to'rtni oladi va ikkini qo'shadi: olti.", 'JavaScript берёт из коробки четыре и прибавляет два: шесть.', 'JavaScript takes four from the box and adds two: six.') }
    ],
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3('Topdingiz!', 'Угадал!', 'You got it!'), L3('Xuddi shunday!', 'Точно!', 'Exactly!')],
    hint1: L3("Ikkala qatorga qarang: qutiga nima solinyapti va console.log ichida nima turibdi?", 'Посмотри на обе строки: что кладут в коробку и что стоит внутри console.log?', 'Look at both lines: what goes into the box, and what’s inside console.log?'),
    hint2: L3("Nom qo'shtirnoqsiz yozilgan bo'lsa, konsolga qutining ichidagi qiymat chiqadi. Qo'shtirnoq ichida esa oddiy matn.", 'Если имя написано без кавычек, в консоль выходит то, что лежит в коробке. А в кавычках — просто текст.', 'If the name is written without quotes, the console shows what’s in the box. In quotes, it’s just text.'),
    ok: L3("Barakalla! Siz qutining nomini, uning ichidagi qiymatni va oddiy matnni ajrata olasiz.", 'Молодец! Ты различаешь имя коробки, то, что в ней лежит, и просто текст.', 'Well done! You can tell a box’s name from what’s inside it and from plain text.')
  },
  s5: {
    eyebrow: L3('Sizning qahramoningiz', 'Твой герой', 'Your hero'),
    say: L3("Endi navbat sizga! O'yinga qahramon kerak. Qo'shtirnoq ichiga qahramonning ismini yozing. Ikkinchi qatorni esa o'zingiz yozing: console.log hero qutisidagi ismni konsolga chiqarsin.",
      'Теперь твоя очередь! Игре нужен герой. Напиши в кавычках имя героя. А вторую строку напиши сам: пусть console.log выведет в консоль имя из коробки hero.',
      'Your turn! The game needs a hero. Type the hero’s name inside the quotes. Then write the second line yourself: let console.log show the name from the hero box.'),
    ask: L3("Qahramonga ism bering va uni hero qutisidan konsolga chiqaring", 'Дай герою имя и выведи его из коробки hero в консоль', 'Name the hero and show the name from the hero box in the console'),
    msgs: {
      empty: L3("Qo'shtirnoq ichi bo'sh. Qahramonga ism bering.", 'В кавычках пусто. Дай герою имя.', 'The quotes are empty. Give the hero a name.'),
      quote: L3("Qo'shtirnoqlar allaqachon bor. Ichiga faqat ism yozing.", 'Кавычки уже есть. Внутри напиши только имя.', 'The quotes are already there. Just type a name inside.'),
      line: L3("Ikkinchi qator bo'sh. Unga console.log yozing, qavs ichiga esa qutining nomini qo'ying.", 'Вторая строка пустая. Напиши в ней console.log, а в скобки поставь имя коробки.', 'The second line is empty. Write console.log there and put the box’s name in the brackets.'),
      cap: L3("Konsol qizil: console so'zi kichik harf bilan yoziladi.", 'Консоль красная: слово console пишут маленькими буквами.', 'The console is red: the word console is written in lowercase.'),
      name: L3("Konsol qizil: JavaScript bunday nomli qutini topmadi. Qutining nomi aynan hero, kichik harflar bilan.", 'Консоль красная: JavaScript не нашёл коробку с таким именем. Имя коробки — точно hero, маленькими буквами.', 'The console is red: JavaScript found no box with that name. The box’s name is exactly hero, in lowercase.'),
      value: L3("Konsol qizil: qavs ichida ism turibdi, JavaScript esa uni quti nomi deb qidirdi. Ismni emas, qutining nomini yozing.", 'Консоль красная: в скобках стоит имя героя, и JavaScript искал коробку с таким именем. Пиши не имя героя, а имя коробки.', 'The console is red: the hero’s name is in the brackets, and JavaScript looked for a box with that name. Write the box’s name, not the hero’s.'),
      text: L3("Konsolga hero so'zining o'zi chiqdi: qo'shtirnoq ichida bu oddiy matn. Qutining nomini qo'shtirnoqsiz yozing.", 'В консоль вышло само слово hero: в кавычках это просто текст. Напиши имя коробки без кавычек.', 'The word hero itself came out: in quotes it’s just text. Write the box’s name without quotes.'),
      retype: L3("Ism konsolga chiqdi, lekin qutidan emas: siz uni qo'shtirnoq ichida qaytadan yozdingiz. Qutining nomini qo'shtirnoqsiz yozing.", 'Имя вышло в консоль, но не из коробки: ты написал его заново в кавычках. Напиши имя коробки без кавычек.', 'The name came out, but not from the box: you typed it again in quotes. Write the box’s name without quotes.'),
      noLog: L3("Konsol bo'sh qoldi: qatorda console.log yo'q. Ismni konsolga faqat console.log chiqara oladi.", 'Консоль осталась пустой: в строке нет console.log. Вывести имя в консоль может только console.log.', 'The console stayed empty: there’s no console.log in the line. Only console.log can show the name in the console.'),
      only: L3("Qavs ichida faqat qutining nomi tursin, boshqa hech narsa kerak emas.", 'В скобках пусть будет только имя коробки, больше ничего.', 'Put only the box’s name in the brackets, nothing else.'),
      shape: L3("JavaScript bu qatorni tushunmadi. Shakl: console, nuqta, log, qavs ichida qutining nomi, nuqtali vergul.", 'JavaScript не понял строку. Форма: console, точка, log, в скобках имя коробки, точка с запятой.', 'JavaScript didn’t understand the line. The shape: console, dot, log, the box’s name in brackets, a semicolon.')
    },
    hints: [
      L3("Birinchi joyga ism yozing, ikkinchi qatorga esa console.log.", 'В первое место впиши имя, а во вторую строку — console.log.', 'Type a name in the first spot, and console.log on the second line.'),
      L3("console.log qavsi ichiga qutining nomini qo'shtirnoqsiz yozing: hero.", 'В скобки console.log впиши имя коробки без кавычек: hero.', 'Inside the console.log brackets, write the box’s name without quotes: hero.'),
      L3("Masalan, birinchi joyga Robo deb yozing. Ikkinchi qatorga namunani ko'chirib yozing.", 'Например, в первое место впиши Robo. Во вторую строку перепиши образец.', 'For example, type Robo in the first spot. Copy the example onto the second line.')
    ],
    ok: L3("Zo'r! Qahramon ismi hero qutisida. Siz yozgan console.log uni nom bo'yicha topib, konsolga chiqardi.", 'Супер! Имя героя лежит в коробке hero. Твой console.log нашёл его по имени и вывел в консоль.', 'Awesome! The hero’s name is in the hero box. Your console.log found it by name and showed it in the console.')
  },
  s6: {
    eyebrow: L3("Qiymat o'zgaradi", 'Значение меняется', 'The value changes'),
    say: L3("O'yinda hayotlar bor. Qahramon to'siqqa urilsa, bitta hayot kamayadi. Qutidagi qiymat qanday o'zgaradi? Qani, kuzatib turing!",
      'В игре есть жизни. Если герой врезается в преграду, жизней становится на одну меньше. Как меняется значение в коробке? Следи внимательно!',
      'The game has lives. When the hero hits an obstacle, one life is lost. How does the value in the box change? Keep your eyes on it!'),
    steps: [
      L3("Hayotlar qutisi ochildi, uning nomi lives. Ichida uch turibdi. Konsol ham uchni ko'rsatdi.", 'Открылась коробка lives — жизни, в ней три. Консоль показала три.', 'The lives box opened with three inside. The console showed three.'),
      L3("Qahramon urildi. lives tenglik belgisi ikki: eski qiymat chiqib ketdi, ikki tushdi. Diqqat qiling: let yana yozilmadi, chunki quti allaqachon bor.", 'Герой врезался. lives знак равно два: старое значение ушло, упало два. Заметь: let второй раз не пишут — коробка уже есть.', 'The hero crashed. lives equals sign two: the old value left, two dropped in. Note: we don’t write let again, the box already exists.'),
      L3("Yana urildi. Endi qator lives tenglik belgisi lives minus bir. JavaScript oldin o'ng tomonni hisoblaydi: qutidan ikkini oladi, birni ayiradi, keyin javobni qutiga qaytaradi. Qutida bir.", 'Снова удар. Теперь строка: lives знак равно lives минус один. JavaScript сначала считает правую часть: берёт из коробки два, вычитает один и кладёт ответ обратно. В коробке один.', 'Another crash. Now the line is lives equals sign lives minus one. JavaScript works out the right side first: takes two from the box, subtracts one, and puts the answer back. The box holds one.')
    ],
    help: [
      L3("Xotiradagi lives qutisiga qarang: qiymat har safar almashadi.", 'Смотри на коробку lives в памяти: значение каждый раз меняется.', 'Watch the lives box in memory: the value changes each time.'),
      L3("let qutini bir marta ochadi. Keyin faqat nom, tenglik belgisi va yangi qiymat yoziladi.", 'let открывает коробку один раз. Дальше пишут только имя, знак равно и новое значение.', 'let opens the box once. After that you write only the name, the equals sign and the new value.'),
      L3("Xuddi o'yindagi hayot belgisi kabi: belgi bitta, ichidagi son kamayib boradi.", 'Как счётчик жизней в игре: значок один, а число в нём уменьшается.', 'Like the lives counter in a game: one icon, but the number in it goes down.')
    ],
    ask: L3("Qiymat qanday o'zgarishini kuzating", 'Смотри, как меняется значение', 'Watch how the value changes'),
    askDone: L3("Yangi qiymat eskisini almashtiradi, let qayta yozilmaydi", 'Новое значение вытесняет старое, let второй раз не пишут', 'A new value replaces the old one; let isn’t written again')
  },
  s7: {
    eyebrow: L3('Yangi daraja', 'Новый уровень', 'A new level'),
    say: L3("Qahramon beshinchi darajaga chiqdi! level qutisidagi qiymatni o'zgartiring: uchinchi qatorni o'zingiz yozing, shunda konsolda besh chiqsin.",
      'Герой вышел на пятый уровень! Поменяй значение в коробке level: напиши третью строку целиком, чтобы в консоли вышло пять.',
      'The hero reached level five! Change the value in the level box: write the third line yourself so the console shows five.'),
    ask: L3("level qiymatini 5 ga o'zgartiring", 'Поменяй значение level на 5', 'Change level to 5'),
    msgs: {
      empty: L3("Qator bo'sh. Qutining nomidan boshlang.", 'Строка пустая. Начни с имени коробки.', 'The line is empty. Start with the box’s name.'),
      redeclare: L3("Konsol qizil: level qutisi allaqachon bor. let faqat yangi quti ochish uchun kerak. let so'zini olib tashlang.", 'Консоль красная: коробка level уже есть. let — только для новой коробки. Убери слово let.', 'The console is red: the level box already exists. let is only for a new box. Remove the word let.'),
      otherBox: L3("Kod ishladi, lekin xotirada yangi quti paydo bo'ldi va level o'zgarmadi. Nom aynan level bo'lsin: kichik harflar bilan.", 'Код сработал, но в памяти появилась новая коробка, а level не изменился. Имя должно быть точно level — маленькими буквами.', 'The code ran, but a new box appeared in memory and level didn’t change. The name must be exactly level, in lowercase.'),
      notFive: L3("Konsolda besh emas. Tenglik belgisidan keyin besh yozing.", 'В консоли не пять. После знака равно напиши пять.', 'The console doesn’t show five. Write five after the equals sign.'),
      quoted: L3("Konsolda besh, lekin qutida qo'shtirnoqli matn. Son qo'shtirnoqsiz yoziladi.", 'В консоли пять, но в коробке текст в кавычках. Число пишут без кавычек.', 'The console shows five, but the box holds text in quotes. A number is written without quotes.'),
      syntax: L3("JavaScript bu qatorni tushunmadi. Shakl: nom, tenglik belgisi, qiymat, nuqtali vergul.", 'JavaScript не понял строку. Форма: имя, знак равно, значение, точка с запятой.', 'JavaScript didn’t understand the line. The shape: name, equals sign, value, semicolon.')
    },
    hints: [
      L3("Quti allaqachon bor, shuning uchun let kerak emas.", 'Коробка уже есть, поэтому let не нужен.', 'The box already exists, so let isn’t needed.'),
      L3("Qator qutining nomi bilan boshlanadi, keyin tenglik belgisi va yangi qiymat.", 'Строка начинается с имени коробки, потом знак равно и новое значение.', 'The line starts with the box’s name, then the equals sign and the new value.'),
      L3("Namunani ko'chirib yozing.", 'Перепиши образец.', 'Copy the example.')
    ],
    ok: L3("Ajoyib! level qutisida endi besh. Eski bir chiqib ketdi.", 'Отлично! В коробке level теперь пять. Старая единица ушла.', 'Excellent! The level box now holds five. The old one left.'),
    // Второй раунд (методический разбор 02.12.2026): ученик сам пишет форму «x = x + n».
    say2: L3("Endi qiyinrog'i! Qahramon yana o'nta tanga topdi. coins qutisida yigirma bor. Uchinchi qatorni yozing: tangalarga o'nni qo'shing, yangi qiymatni esa qutining o'zidan hisoblang.",
      'А теперь посложнее! Герой нашёл ещё десять монет. В коробке coins двадцать. Напиши третью строку: прибавь к монетам десять, а новое значение посчитай из самой коробки.',
      'Now a harder one! The hero found ten more coins. The coins box holds twenty. Write the third line: add ten to the coins, and work out the new value from the box itself.'),
    ask2: L3("coins qutisidagi songa 10 ni qo'shing", 'Прибавь 10 к числу в коробке coins', 'Add 10 to the number in the coins box'),
    msgs2: {
      empty: L3("Qator bo'sh. Qutining nomidan boshlang: coins.", 'Строка пустая. Начни с имени коробки: coins.', 'The line is empty. Start with the box’s name: coins.'),
      redeclare: L3("Konsol qizil: coins qutisi allaqachon bor, let esa faqat yangi quti uchun. let so'zini olib tashlang.", 'Консоль красная: коробка coins уже есть, а let — только для новой коробки. Убери слово let.', 'The console is red: the coins box already exists, and let is only for a new box. Remove the word let.'),
      otherBox: L3("Kod ishladi, lekin xotirada yangi quti paydo bo'ldi va coins o'zgarmadi. Nom aynan coins bo'lsin: kichik harflar bilan.", 'Код сработал, но в памяти появилась новая коробка, а coins не изменился. Имя должно быть точно coins — маленькими буквами.', 'The code ran, but a new box appeared in memory and coins didn’t change. The name must be exactly coins, in lowercase.'),
      name: L3("Konsol qizil: JavaScript bunday nomli qutini topmadi. Nom aynan coins bo'lsin, ikkala joyda ham kichik harflar bilan.", 'Консоль красная: JavaScript не нашёл коробку с таким именем. Имя должно быть точно coins, в обоих местах маленькими буквами.', 'The console is red: JavaScript found no box with that name. The name must be exactly coins, in lowercase in both places.'),
      ten: L3("Qarang: qutida endi faqat o'n, eski yigirma tanga yo'qolib qoldi. Tangalarni yo'qotmaslik uchun o'nni qutidagi songa qo'shamiz.", 'Смотри: в коробке теперь только десять, старые двадцать монет пропали. Чтобы не потерять монеты, десять прибавляют к числу из коробки.', 'Look: the box now holds just ten, the old twenty coins are gone. To keep the coins, we add ten to the number in the box.'),
      fixed: L3("Konsolda o'ttiz chiqdi, lekin sonni o'zingiz hisobladingiz. Qutida boshqa son bo'lsa-chi? Tenglik belgisining o'ng tomonida qutining o'zini yozing: coins plyus o'n.", 'В консоли тридцать, но число ты посчитал сам. А если в коробке будет другое число? Справа от знака равно напиши саму коробку: coins плюс десять.', 'The console shows thirty, but you worked out the number yourself. What if the box held a different number? On the right of the equals sign, write the box itself: coins plus ten.'),
      notThirty: L3("Qutida o'ttiz emas. Qutidagi yigirmaga aynan o'nni qo'shing.", 'В коробке не тридцать. Прибавь к двадцати из коробки ровно десять.', 'The box doesn’t hold thirty. Add exactly ten to the twenty in the box.'),
      quoted: L3("Qutida qo'shtirnoqli matn paydo bo'ldi: son matnga yopishib qoldi. Son qo'shtirnoqsiz yoziladi.", 'В коробке появился текст в кавычках: число приклеилось к тексту. Число пишут без кавычек.', 'Text in quotes appeared in the box: the number got glued on as text. A number is written without quotes.'),
      syntax: L3("JavaScript bu qatorni tushunmadi. Shakl: coins, tenglik belgisi, coins, plyus, o'n va nuqtali vergul.", 'JavaScript не понял строку. Форма: coins, знак равно, coins, плюс, десять и точка с запятой.', 'JavaScript didn’t understand the line. The shape: coins, equals sign, coins, plus, ten and a semicolon.')
    },
    hints2: [
      L3("Qutida yigirma bor. Unga o'nni qo'shish kerak, eskisini yo'qotmasdan.", 'В коробке двадцать. Нужно прибавить десять, не потеряв старое.', 'The box holds twenty. You need to add ten without losing the old value.'),
      L3("Tenglik belgisining chap tomonida coins, o'ng tomonida esa yana coins, plyus va o'n turadi.", 'Слева от знака равно — coins, а справа — снова coins, плюс и десять.', 'On the left of the equals sign goes coins, and on the right, coins again, plus and ten.'),
      L3("Namunani ko'chirib yozing.", 'Перепиши образец.', 'Copy the example.')
    ],
    ok2: L3("Qoyil! JavaScript qutidan yigirmani oldi, o'nni qo'shdi va o'ttizni qaytarib soldi. Endi qiymatni ham almashtira olasiz, ham ko'paytira olasiz.", 'Здорово! JavaScript взял из коробки двадцать, прибавил десять и положил обратно тридцать. Теперь ты умеешь и заменять значение, и увеличивать его.', 'Brilliant! JavaScript took twenty from the box, added ten and put thirty back. Now you can both replace a value and increase it.')
  },
  s8: {
    eyebrow: L3('Qutida nima?', 'Что в коробке?', 'What’s in the box?'),
    say: L3("Kodni qatorma-qator o'qing va oxirida qutida nima qolishini toping. Javobdan keyin kod ishlaydi va tekshiramiz.",
      'Прочитай код строка за строкой и найди, что останется в коробке в конце. После ответа код сработает, и проверим.',
      'Read the code line by line and find what’s left in the box at the end. After you answer, the code runs and we check.'),
    ask: L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will the console show?'),
    rounds: [
      { code: ['let score = 0;', 'score = 10;', 'console.log(score);'], opts: ['0', '10', 'score'], a: 1,
        why: L3("Ikkinchi qator nolni chiqarib, o'nni soldi.", 'Вторая строка выкинула ноль и положила десять.', 'The second line threw out zero and put in ten.') },
      { code: ['let score = 10;', 'score = score + 5;', 'console.log(score);'], opts: ['10', '15', 'score + 5'], a: 1,
        why: L3("Qutidan o'nni oldi, beshni qo'shdi va o'n beshni qaytardi.", 'Взяли из коробки десять, прибавили пять и положили обратно пятнадцать.', 'It took ten from the box, added five, and put fifteen back.') },
      { code: ['let coins = 3;', 'coins = coins + 2;', 'coins = coins - 1;', 'console.log(coins);'], opts: ['5', '3', '4'], a: 2,
        why: L3("Oldin uchga ikkini qo'shdi: besh. Keyin birni ayirdi: to'rt.", 'Сначала к трём прибавили два: пять. Потом вычли один: четыре.', 'First three plus two: five. Then minus one: four.') }
    ],
    right: [L3('Ajoyib!', 'Отлично!', 'Excellent!'), L3("To'ppa-to'g'ri!", 'В точку!', 'Spot on!')],
    hint1: L3("Har bir qatordan keyin qutida nima borligini yozib boring.", 'Записывай для себя, что лежит в коробке после каждой строки.', 'Keep track of what’s in the box after each line.'),
    hint2: L3("Yangi qiymat eskisini almashtiradi. O'ng tomonni oldin hisoblang.", 'Новое значение вытесняет старое. Правую часть считай первой.', 'A new value replaces the old one. Work out the right side first.'),
    ok: L3("Barakalla! Siz kodni xuddi JavaScript kabi o'qiysiz: qatorma-qator.", 'Молодец! Ты читаешь код как JavaScript — строка за строкой.', 'Well done! You read code like JavaScript does: line by line.')
  },
  s9: {
    eyebrow: L3('Qulfli quti', 'Коробка с замком', 'A locked box'),
    say: L3("Ba'zi narsalar hech qachon o'zgarmaydi. Masalan, o'yin nomi. Ular uchun boshqa so'z bor: const. Bu qutida bitta sir bor, qani, ko'rib olamiz!",
      'Некоторые вещи никогда не меняются. Например, название игры. Для них есть другое слово — const. У этой коробки есть секрет, давай посмотрим!',
      'Some things never change. For example, the game’s name. There’s another word for them: const. This box has a secret, let’s see!'),
    steps: [
      L3("const ham quti ochadi, lekin qulf bilan. Qiymat bir marta solinadi.", 'const тоже открывает коробку, но с замком. Значение кладут один раз.', 'const also opens a box, but with a lock. The value goes in once.'),
      L3("console.log qulfli qutidan ham bemalol o'qiydi: Kodi Run.", 'Читать из коробки с замком console.log может спокойно: Kodi Run.', 'console.log can read from a locked box just fine: Kodi Run.'),
      L3("Endi yangi nom yozishga urinamiz. Konsol qizil: Assignment to constant variable, ya'ni o'zgarmas qutiga yozib bo'lmaydi degani.", 'А теперь пробуем записать новое название. Консоль красная: Assignment to constant variable — в коробку с замком писать нельзя.', 'Now we try to write a new name. The console is red: Assignment to constant variable, you can’t write into a locked box.'),
      L3("Qoida oddiy. O'zgaradigan narsalar, masalan ochko, hayot va daraja qutilari let bilan ochiladi. O'zgarmaydiganlari, masalan o'yin nomi yoki tug'ilgan yil, const bilan ochiladi.", 'Правило простое. То, что меняется — очки, жизни, уровень, — через let. То, что не меняется — название игры или год рождения, — через const.', 'The rule is simple. Things that change, like score, lives or level, use let. Things that don’t, like the game’s name or a birth year, use const.')
    ],
    help: [
      L3("Xotiradagi qutiga qarang: const qutisida qulf bor.", 'Смотри на коробку в памяти: у const есть замок.', 'Look at the box in memory: the const box has a lock.'),
      L3("const qutisini o'qisa bo'ladi, lekin yangi qiymat yozib bo'lmaydi.", 'Коробку const можно читать, но записать новое значение нельзя.', 'You can read a const box, but you can’t write a new value.'),
      L3("Xuddi tug'ilganlik guvohnomasi kabi: o'qiysiz, lekin undagi sanani o'zgartirmaysiz.", 'Как свидетельство о рождении: читать можно, а дату в нём не поменяешь.', 'Like a birth certificate: you can read it, but you can’t change the date in it.')
    ],
    ask: L3("const qanday ishlashini kuzating", 'Смотри, как работает const', 'Watch how const works'),
    askDone: L3("O'zgaradi — let, o'zgarmaydi — const", 'Меняется — let, не меняется — const', 'Changes: let. Never changes: const')
  },
  s10: {
    eyebrow: L3('let yoki const?', 'let или const?', 'let or const?'),
    say: L3("O'yindagi har bir narsa uchun so'z tanlang: o'zgaradimi, demak let, o'zgarmaydimi, demak const.",
      'Выбери слово для каждой вещи в игре: меняется — значит let, не меняется — значит const.',
      'Pick a word for each thing in the game: if it changes, let; if it never changes, const.'),
    ask: L3("Qaysi so'z mos?", 'Какое слово подходит?', 'Which word fits?'),
    rounds: [
      // Три раунда с близнецами (решение 02.12.2026): промах — похожий раунд того же слова (useTwins). Близнец let один на оба
      // раунда let — вставляется один раз.
      { q: L3("O'yindagi ochkolar", 'Очки в игре', 'The game score'), a: 'let', why: L3("Ochko o'yin davomida o'sadi, demak let.", 'Очки растут по ходу игры — значит let.', 'The score grows during the game, so let.'),
        twin: { q: L3("Jangdagi taymer", 'Таймер боя', 'The battle timer'), a: 'let', why: L3("Taymer har soniyada kamayadi, demak let.", 'Таймер уменьшается каждую секунду — значит let.', 'The timer goes down every second, so let.') } },
      { q: L3("Sizning tug'ilgan yilingiz", 'Твой год рождения', 'Your birth year'), a: 'const', why: L3("Tug'ilgan yil hech qachon o'zgarmaydi.", 'Год рождения никогда не меняется.', 'A birth year never changes.'),
        twin: { q: L3("O'yinni yaratgan odamning ismi", 'Имя создателя игры', 'The game creator’s name'), a: 'const', why: L3("Yaratuvchining ismi o'zgarmaydi, demak const.", 'Имя создателя не меняется — значит const.', 'The creator’s name doesn’t change, so const.') } },
      { q: L3("Hozirgi daraja", 'Текущий уровень', 'The current level'), a: 'let', why: L3("Daraja oshib boradi, demak let.", 'Уровень растёт — значит let.', 'The level goes up, so let.'),
        twin: { q: L3("Jangdagi taymer", 'Таймер боя', 'The battle timer'), a: 'let', why: L3("Taymer har soniyada kamayadi, demak let.", 'Таймер уменьшается каждую секунду — значит let.', 'The timer goes down every second, so let.') } }
    ],
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3('Xuddi shunday!', 'Точно!', 'Exactly!'), L3('Topdingiz!', 'Угадал!', 'You got it!'), L3("Zo'r!", 'Супер!', 'Great!')],
    hint1: L3("O'ylang: o'yin davomida bu narsa o'zgaradimi?", 'Подумай: эта вещь меняется по ходу игры?', 'Think: does this thing change during the game?'),
    hint2: L3("O'zgarsa, let kerak. Hech qachon o'zgarmasa, const kerak.", 'Меняется — let. Никогда не меняется — const.', 'If it changes, let. If it never changes, const.'),
    ok: L3("Ajoyib! Siz let bilan const so'zlarini to'g'ri tanlaysiz.", 'Отлично! Ты правильно выбираешь между let и const.', 'Excellent! You pick let and const correctly.')
  },
  s11: {
    eyebrow: L3('Tuzating', 'Исправь', 'Fix it'),
    say: L3("Men tangalar uchun const yozib qo'yibman, konsol qizarib ketdi! Birinchi qatordagi so'zni almashtiring va ishga tushiring.",
      'Коди написал для монет const, и консоль стала красной. Поменяй слово в первой строке и запусти.',
      'Kodi used const for the coins, and the console turned red. Change the word on the first line and run.'),
    ask: L3("Birinchi qatordagi so'zni almashtiring", 'Поменяй слово в первой строке', 'Change the word on the first line'),
    msgs: {
      still: L3("Konsol yana qizil: qulfli qutiga yozib bo'lmaydi. Tangalar o'zgaradi, demak qaysi so'z kerak?", 'Консоль снова красная: в коробку с замком писать нельзя. Монеты меняются — какое слово нужно?', 'The console is red again: you can’t write into a locked box. The coins change, so which word is needed?'),
      empty: L3("So'z o'chib qoldi. Quti ochadigan so'zni yozing.", 'Слово стёрто. Напиши слово, которое открывает коробку.', 'The word is gone. Type the word that opens a box.'),
      old: L3("Kod ishladi, lekin var eski usul. Bugun let yozamiz.", 'Код сработал, но var — старый способ. Сегодня пишем let.', 'The code ran, but var is the old way. Today we write let.'),
      other: L3("JavaScript bu so'zni tanimadi. Quti ochadigan ikki so'z esingizdami?", 'JavaScript не узнал это слово. Вспомни два слова, которые открывают коробку.', 'JavaScript didn’t recognize this word. Remember the two words that open a box.')
    },
    hints: [
      L3("Qizil xabarni o'qing: Assignment to constant variable.", 'Прочитай красное сообщение: Assignment to constant variable.', 'Read the red message: Assignment to constant variable.'),
      L3("Tangalar o'zgaradi. O'zgaradigan quti qaysi so'z bilan ochiladi?", 'Монеты меняются. Каким словом открывают коробку, которая меняется?', 'The coins change. Which word opens a box that changes?'),
      L3("const o'rniga let yozing.", 'Напиши let вместо const.', 'Write let instead of const.')
    ],
    ok: L3("Tuzatildi! let qutisiga yangi qiymat bemalol yoziladi: endi bitta tanga.", 'Исправлено! В коробку let новое значение пишется спокойно: теперь одна монета.', 'Fixed! A let box takes a new value just fine: now there’s one coin.')
  },
  s12: {
    eyebrow: L3("O'zgaruvchi xatolari", 'Ошибки переменных', 'Variable mistakes'),
    say: L3("O'zgaruvchilar bilan ham konsol qizil bo'lishi mumkin. Uchta ko'p uchraydigan xatoni ko'ramiz.",
      'И с переменными консоль может стать красной. Посмотрим три частые ошибки.',
      'The console can turn red with variables too. Let’s look at three common mistakes.'),
    steps: [
      L3("Quti nomi score, lekin keyingi qatorda Score bosh harf bilan yozilgan. JavaScript uchun bular ikki xil nom, shuning uchun konsolda Score is not defined chiqdi.", 'Коробка называется score, а зовут её Score — с большой буквы. Для JavaScript это два разных имени, поэтому Score is not defined.', 'The box is called score, but it’s called as Score, with a capital letter. To JavaScript those are two different names, so Score is not defined.'),
      L3("Bu yerda qutini ochmasdan turib ishlatib yubordik. Kod tepadan pastga ishlaydi: birinchi qatorda lives qutisi hali ochilmagan. Xabar: Cannot access before initialization, ya'ni hali tayyor emas degani.", 'Здесь коробкой воспользовались раньше, чем её открыли. Код идёт сверху вниз: в первой строке коробки lives ещё нет. Сообщение: Cannot access before initialization — ещё не готова.', 'Here the box is used before it’s opened. Code runs top to bottom: on the first line the lives box isn’t open yet. The message: Cannot access before initialization, it isn’t ready yet.'),
      L3("Bu yerda const qutisi bo'sh ochilgan. Qulfli qutiga keyin hech narsa solib bo'lmaydi, shuning uchun qiymat shu qatorning o'zida solinadi. Xabar: Missing initializer, ya'ni qiymat berilmagan degani.", 'Здесь коробку const открыли пустой. В коробку с замком потом ничего не положишь, поэтому значение кладут в этой же строке. Сообщение: Missing initializer — значение не дали.', 'Here the const box is opened empty. You can’t put anything into a locked box later, so the value goes in on the same line. The message: Missing initializer.')
    ],
    help: [
      L3("Har bir misolda kodga va qizil xabarga qarang.", 'В каждом примере смотри на код и красное сообщение.', 'In each example, look at the code and the red message.'),
      L3("Nom aynan bir xil bo'lsin, quti oldin ochilsin, const qutisiga esa qiymat darrov solinsin.", 'Имя совпадает точь-в-точь, коробку открывают раньше, а в const значение кладут сразу.', 'The name must match exactly, the box opens first, and a const gets its value right away.'),
      L3("Xuddi telefondagi kontakt kabi: bitta harf xato bo'lsa, qo'ng'iroq boshqa odamga ketadi yoki hech kimga.", 'Как контакт в телефоне: ошибёшься в одной букве — звонок уйдёт не туда или никуда.', 'Like a contact on your phone: one wrong letter and the call goes to someone else, or nowhere.')
    ],
    ask: L3("Qizil xabarlarni kuzating", 'Смотри на красные сообщения', 'Watch the red messages'),
    askDone: L3("Nom aynan bir xil · quti oldin · const darrov qiymat bilan", 'Имя точь-в-точь · коробка раньше · const сразу со значением', 'Exact name · box first · const with a value at once')
  },
  s13: {
    eyebrow: L3('Buzilgan qator', 'Сломанная строка', 'The broken line'),
    say: L3("Qizil xabarga va o'ng tomondagi raqamga qarang, keyin buzilgan qatorni bosing.",
      'Посмотри на красное сообщение и номер справа, потом нажми сломанную строку.',
      'Look at the red message and the number on the right, then tap the broken line.'),
    ask: L3("Buzilgan qatorni bosing", 'Нажми сломанную строку', 'Tap the broken line'),
    rounds: [
      // Буква другого регистра в имени (решение 02.12.2026): на слух имена одинаковы — причина называет саму букву.
      { lines: ['const gameName = "Kodi Run";', 'console.log(gamename);'], bad: 1, why: L3("Ikkinchi qatorda N harfi kichik yozilgan, quti nomida esa u katta. JavaScript uchun bu ikki xil nom.", 'Во второй строке буква N маленькая, а в имени коробки — большая. Для JavaScript это два разных имени.', 'On line two the N is lowercase, but in the box name it’s a capital. To JavaScript those are two different names.') },
      // Коробка до своей строки let (методический разбор 02.12.2026: ошибку из показа s12 ученик находит сам).
      { lines: ['let coins = 5;', 'console.log(lives);', 'let lives = 3;'], bad: 1, why: L3("Ikkinchi qatorda lives qutisi hali ochilmagan: u faqat uchinchi qatorda ochiladi. Oldin qutini oching, keyin ishlating.", 'Во второй строке коробки lives ещё нет: её открывают только в третьей строке. Сначала открой коробку, потом пользуйся.', 'On the second line the lives box isn’t open yet: it only opens on the third line. Open the box first, then use it.') },
      { lines: ['const lives = 3;', 'lives = 2;', 'console.log(lives);'], bad: 1, why: L3("Ikkinchi qatorda qulfli qutiga yangi qiymat yozilyapti. Uchinchi qator esa ishlamadi.", 'Во второй строке в коробку с замком пишут новое значение. А третья строка уже не выполнилась.', 'On the second line a new value is written into a locked box. And the third line never ran.') }
    ],
    wrong: L3("Bu qator xatosiz ishladi. Qizil xabar yonidagi raqamga qarang.", 'Эта строка сработала без ошибки. Посмотри на номер у красного сообщения.', 'This line ran without a mistake. Look at the number next to the red message.'),
    below: L3("Bu qator umuman ishlamadi: xatodan keyin JavaScript to'xtaydi. Qizil xabar yonidagi raqamga qarang.", 'Эта строка даже не запустилась: после ошибки JavaScript останавливается. Посмотри на номер у красного сообщения.', 'This line didn’t even run: after a mistake JavaScript stops. Look at the number next to the red message.'),
    right: [L3('Topildi!', 'Есть!', 'Found it!'), L3('Ana, shu yerda!', 'Вот она!', 'There it is!')],
    hint1: L3("Qizil xabarning o'ng tomonida raqam bor. U qator raqami.", 'Справа у красного сообщения есть число. Это номер строки.', 'There’s a number on the right of the red message. It’s the line number.'),
    hint2: L3("Raqamni toping va koddagi o'sha qatorni bosing.", 'Найди число и нажми эту строку в коде.', 'Find the number and tap that line in the code.'),
    ok: L3("Ajoyib! Endi o'zgaruvchi xatolarini ham topa olasiz.", 'Здорово! Теперь ты находишь и ошибки переменных.', 'Awesome! Now you can find variable mistakes too.')
  },
  s14: {
    // Методический разбор 02.12.2026: вместо «кавычки или имя» (разгадано в теме 3) — целая строка const, по образцу s15.
    eyebrow: L3("Qulfli nom", 'Под замком', 'Under lock'),
    say: L3("Endi butun qatorni o'zingiz yozing! O'yiningizga nom o'ylab toping va uni qulfli qutiga soling. Qutining nomi gameName bo'lsin. Pastdagi qator nomni konsolga chiqaradi.",
      'Теперь напиши всю строку сам! Придумай название своей игры и положи его в коробку с замком. Пусть коробка называется gameName. Строка ниже выведет название в консоль.',
      'Now write the whole line yourself! Think of a name for your game and put it into a locked box. Call the box gameName. The line below will show the name in the console.'),
    ask: L3("gameName qutisini const bilan oching va o'yin nomini soling", 'Открой коробку gameName через const и положи название игры', 'Open the gameName box with const and put the game’s name in it'),
    msgs: {
      empty: L3("Qator bo'sh. Qulfli quti qaysi so'z bilan ochiladi? Shundan boshlang.", 'Строка пустая. Каким словом открывают коробку с замком? С него и начни.', 'The line is empty. Which word opens a locked box? Start with it.'),
      letKw: L3("Kod ishladi, lekin quti qulfsiz qoldi: let qutisiga istalgan payt yangi qiymat solsa bo'ladi. O'yin nomi o'zgarmaydi, demak const kerak.", 'Код сработал, но коробка осталась без замка: в коробку let можно положить новое значение в любой момент. Название игры не меняется — значит, нужен const.', 'The code ran, but the box has no lock: a let box can take a new value at any moment. The game’s name never changes, so you need const.'),
      noKw: L3("Kod ishladi, lekin qutini hech qaysi so'z bilan ochmadingiz. Qator const so'zi bilan boshlansin.", 'Код сработал, но коробку ты не открыл никаким словом. Пусть строка начинается со слова const.', 'The code ran, but you didn’t open the box with any word. Start the line with the word const.'),
      old: L3("var eski usul, u qutini qulflamaydi. const yozing.", 'var — старый способ, он не запирает коробку. Напиши const.', 'var is the old way, and it doesn’t lock the box. Write const.'),
      name: L3("Konsol qizil: pastdagi qator gameName qutisini qidiradi, lekin bunday quti yo'q. Nom aynan gameName bo'lsin, o'rtasida katta N harfi bilan.", 'Консоль красная: строка ниже ищет коробку gameName, а такой нет. Имя должно быть точно gameName, с большой N в середине.', 'The console is red: the line below looks for the gameName box, but there isn’t one. The name must be exactly gameName, with a capital N in the middle.'),
      noQuotes: L3("Konsol qizil: o'yin nomi qo'shtirnoqsiz yozilgan, JavaScript esa uni quti nomi deb qidirdi. Matnni qo'shtirnoq ichiga oling.", 'Консоль красная: название игры написано без кавычек, и JavaScript искал коробку с таким именем. Возьми текст в кавычки.', 'The console is red: the game’s name has no quotes, so JavaScript looked for a box with that name. Put the text in quotes.'),
      notText: L3("Qutida son turibdi. O'yin nomi matn bo'ladi: uni qo'shtirnoq ichida yozing.", 'В коробке число. Название игры — это текст: напиши его в кавычках.', 'The box holds a number. A game’s name is text: write it in quotes.'),
      blank: L3("Qo'shtirnoq ichi bo'sh. O'yiningizga nom bering.", 'В кавычках пусто. Дай своей игре название.', 'The quotes are empty. Give your game a name.'),
      init: L3("Konsol qizil: const qutisi bo'sh ochilmaydi. Tenglik belgisidan keyin qiymatni shu qatorning o'zida soling.", 'Консоль красная: коробку const не открывают пустой. Положи значение после знака равно в этой же строке.', 'The console is red: a const box can’t be opened empty. Put the value after the equals sign on this same line.'),
      space: L3("Nomda bo'sh joy bo'lmaydi. Qutining nomini bitta so'z qilib yozing: gameName.", 'В имени не бывает пробелов. Напиши имя коробки одним словом: gameName.', 'A name can’t have spaces. Write the box’s name as one word: gameName.'),
      syntax: L3("JavaScript bu qatorni tushunmadi. Shakl: const, nom, tenglik belgisi, qo'shtirnoq ichida matn, nuqtali vergul.", 'JavaScript не понял строку. Форма: const, имя, знак равно, текст в кавычках, точка с запятой.', 'JavaScript didn’t understand the line. The shape: const, name, equals sign, text in quotes, semicolon.')
    },
    hints: [
      L3("O'yin nomi o'zgarmaydi, shuning uchun qator const bilan boshlanadi.", 'Название игры не меняется, поэтому строка начинается с const.', 'The game’s name never changes, so the line starts with const.'),
      L3("Keyin nom gameName, tenglik belgisi va qo'shtirnoq ichida o'yiningiz nomi.", 'Потом имя gameName, знак равно и название твоей игры в кавычках.', 'Then the name gameName, the equals sign and your game’s name in quotes.'),
      L3("Namunani ko'chirib yozing, o'yin nomini o'zingiznikiga almashtirsangiz ham bo'ladi.", 'Перепиши образец, название игры можно поменять на своё.', 'Copy the example; you can swap in your own game’s name.')
    ],
    sample: 'const gameName = "Kodi Run";',
    ok: L3("Zo'r! O'yin nomi qulfli qutida. Endi uni hech kim tasodifan almashtira olmaydi.", 'Супер! Название игры в коробке с замком. Теперь никто не заменит его случайно.', 'Awesome! The game’s name is in a locked box. Now nobody can replace it by accident.')
  },
  s15: {
    eyebrow: L3("Butun qator", 'Целая строка', 'A whole line'),
    say: L3("Endi butun qatorni o'zingiz yozing: coins nomli quti oching va unga ellik soling. Pastdagi qator uni konsolga chiqaradi.",
      'Теперь напиши всю строку целиком: открой коробку coins и положи в неё пятьдесят. Строка ниже выведет её в консоль.',
      'Now write the whole line yourself: open a box named coins and put fifty in it. The line below will show it in the console.'),
    ask: L3("coins qutisini oching va unga 50 soling", 'Открой коробку coins и положи в неё 50', 'Open the coins box and put 50 in it'),
    msgs: {
      empty: L3("Qator bo'sh. let so'zidan boshlang.", 'Строка пустая. Начни с let.', 'The line is empty. Start with let.'),
      noKw: L3("Kod ishladi, lekin qutini let bilan oching: qator let so'zi bilan boshlansin.", 'Код сработал, но открой коробку через let: пусть строка начинается со слова let.', 'The code ran, but open the box with let: start the line with the word let.'),
      name: L3("Konsol qizil: pastdagi qator coins qutisini qidiradi, lekin bunday quti yo'q. Nom aynan coins bo'lsin.", 'Консоль красная: строка ниже ищет коробку coins, а такой нет. Имя должно быть точно coins.', 'The console is red: the line below looks for the coins box, but there isn’t one. The name must be exactly coins.'),
      value: L3("Quti bor, lekin ichida ellik emas. Tenglik belgisidan keyin ellik yozing.", 'Коробка есть, но в ней не пятьдесят. После знака равно напиши пятьдесят.', 'The box is there, but it doesn’t hold fifty. Write fifty after the equals sign.'),
      quoted: L3("Qutida qo'shtirnoqli matn. Son qo'shtirnoqsiz yoziladi.", 'В коробке текст в кавычках. Число пишут без кавычек.', 'The box holds text in quotes. A number is written without quotes.'),
      space: L3("Nomda bo'sh joy bo'lmaydi. Nomni bitta so'z qilib yozing.", 'В имени не бывает пробелов. Напиши имя одним словом.', 'A name can’t have spaces. Write the name as one word.'),
      syntax: L3("JavaScript bu qatorni tushunmadi. Shakl: let, nom, tenglik belgisi, qiymat, nuqtali vergul.", 'JavaScript не понял строку. Форма: let, имя, знак равно, значение, точка с запятой.', 'JavaScript didn’t understand the line. The shape: let, name, equals sign, value, semicolon.')
    },
    hints: [
      L3("Qator let bilan boshlanadi.", 'Строка начинается с let.', 'The line starts with let.'),
      L3("Keyin nom coins, tenglik belgisi, ellik va nuqtali vergul.", 'Потом имя coins, знак равно, пятьдесят и точка с запятой.', 'Then the name coins, the equals sign, fifty and a semicolon.'),
      L3("Namunani ko'chirib yozing va ishga tushiring.", 'Перепиши образец и запусти.', 'Copy the example and run it.')
    ],
    ok: L3("Ajoyib! Butun qatorni o'zingiz yozdingiz: xotirada coins qutisi, ichida ellik.", 'Отлично! Вся строка написана тобой: в памяти коробка coins, в ней пятьдесят.', 'Excellent! You wrote the whole line: the coins box is in memory with fifty inside.')
  },
  s16: {
    eyebrow: L3('Qahramon kartasi', 'Карточка героя', 'Hero card'),
    say: L3("Endi o'z qahramoningizning kartasini yasaymiz. To'rtta bo'sh joyni to'ldiring: qahramon qutisi uchun so'z, uning ismi, boshlang'ich ochko va bonus. Qahramon ismi o'zgarmaydi, demak qutisi qulfli bo'lsin. JavaScript yangi ochkoni o'zi hisoblaydi!",
      'Теперь карточка твоего героя. Заполни четыре пропуска: слово для коробки героя, его имя, начальные очки и бонус. Имя героя не меняется — значит, коробка с замком. JavaScript сам посчитает новые очки!',
      'Now your own hero’s card. Fill in four gaps: the word for the hero’s box, the name, the starting score and a bonus. The hero’s name never changes, so its box should be locked. JavaScript will work out the new score by itself!'),
    ask: L3("To'rtta bo'sh joyni to'ldiring va ishga tushiring", 'Заполни четыре пропуска и запусти', 'Fill in the four gaps and run'),
    ph: [L3('ism', 'имя', 'name'), L3('son', 'число', 'number'), L3('son', 'число', 'number')],
    ph0: L3("so'z", 'слово', 'word'),
    msgs: {
      empty: L3("Hamma bo'sh joylarni to'ldiring.", 'Заполни все пропуски.', 'Fill in all the gaps.'),
      quote: L3("Qo'shtirnoqlar allaqachon bor. Birinchi joyga faqat ism yozing.", 'Кавычки уже есть. В первый пропуск пиши только имя.', 'The quotes are already there. Just type a name in the first gap.'),
      num: L3("Ochko va bonusga faqat son yozing, qo'shtirnoqsiz.", 'В очки и бонус пиши только цифры, без кавычек.', 'Type only digits for the score and the bonus, without quotes.'),
      kwLet: L3("Qahramon ismi o'zgarmaydi. Qulfli quti qaysi so'z bilan ochiladi?", 'Имя героя не меняется. Каким словом открывают коробку с замком?', 'The hero’s name never changes. Which word opens a locked box?'),
      kw: L3("Birinchi joyga quti ochadigan so'zni yozing: qulfli quti uchun.", 'В первый пропуск — слово, которое открывает коробку с замком.', 'In the first gap, type the word that opens a locked box.')
    },
    hints: [
      L3("Oldin qulfli quti so'zi, keyin ism, keyin ikkita son.", 'Сначала слово коробки с замком, потом имя, потом два числа.', 'First the locked-box word, then the name, then two numbers.'),
      L3("Raqamni qo'shtirnoqsiz yozamiz, shunda JavaScript uni hisoblaydi.", 'Число пишем без кавычек — тогда JavaScript его считает.', 'We write numbers without quotes, so JavaScript can calculate them.'),
      L3("Masalan: const, Robo, 100 va 50.", 'Например: const, Robo, 100 и 50.', 'For example: const, Robo, 100 and 50.')
    ],
    ok: L3("Qoyil! Qahramoningiz tayyor. Xotirada ikkita quti: ism qulf bilan, ochko esa o'sdi!", 'Супер! Твой герой готов. В памяти две коробки: имя под замком, а очки выросли!', 'Awesome! Your hero is ready. Memory has two boxes: the name under a lock, and the score went up!')
  },
  s17: {
    eyebrow: L3('Tekshiruv', 'Проверка', 'Check'),
    say: L3("Endi o'zingizni sinab ko'ring! Men bitta gap aytaman, siz esa topasiz: bu gap to'g'rimi yoki yo'qmi?",
      'А теперь проверь себя! Я говорю утверждение, а ты решаешь: верно оно или нет?',
      'Now test yourself! I say a statement, and you decide: is it true or not?'),
    ask: L3("To'g'rimi yoki noto'g'rimi?", 'Верно или нет?', 'True or false?'),
    rounds: [
      { q: L3("let bilan ochilgan qutining qiymatini o'zgartirsa bo'ladi.", 'Значение в коробке, открытой через let, можно поменять.', 'You can change the value in a box opened with let.'), a: true, why: L3("Ha, let qutisi o'zgaradi.", 'Да, коробка let меняется.', 'Yes, a let box can change.') },
      { q: L3("const qutisiga keyin yangi qiymat yozsa bo'ladi.", 'В коробку const потом можно записать новое значение.', 'You can later write a new value into a const box.'), a: false, why: L3("Yo'q, const qulfli: konsol qizil bo'ladi.", 'Нет, const под замком: консоль станет красной.', 'No, const is locked: the console turns red.') },
      { q: L3('console.log("score") score qutisidagi qiymatni chiqaradi.', 'console.log("score") выводит значение из коробки score.', 'console.log("score") shows the value from the score box.'), a: false, why: L3("Yo'q, qo'shtirnoqda bu matn: score so'zi chiqadi.", 'Нет, в кавычках это текст: выйдет слово score.', 'No, in quotes it’s text: the word score comes out.') },
      { q: L3("Qiymatni o'zgartirganda let so'zini yana yozish kerak.", 'Чтобы поменять значение, let нужно написать ещё раз.', 'To change the value you must write let again.'), a: false, why: L3("Yo'q, let faqat yangi quti ochish uchun kerak.", 'Нет, let — только для новой коробки.', 'No, let is only for a new box.') },
      { q: L3("score va Score ikki xil nom.", 'score и Score — два разных имени.', 'score and Score are two different names.'), a: true, why: L3("Ha, JavaScript katta va kichik harfni farqlaydi.", 'Да, JavaScript различает большие и маленькие буквы.', 'Yes, JavaScript tells capital and small letters apart.') }
    ],
    right: [L3("To'ppa-to'g'ri!", 'В точку!', 'Spot on!'), L3('Xuddi shunday!', 'Точно!', 'Exactly!'), L3('Ha, topdingiz!', 'Да, угадал!', 'Yes, you got it!'), L3("Zo'r!", 'Супер!', 'Great!')],
    hint1: L3("Darsda ko'rganlaringiz esingizdami?", 'Вспомни, что было на уроке.', 'Remember what you saw in the lesson.'),
    hint2: L3("let o'zgaradi, const qulfli, qo'shtirnoqda matn, harflar muhim.", 'let меняется, const под замком, в кавычках текст, буквы важны.', 'let changes, const is locked, quotes mean text, letters matter.'),
    ok: L3("Ajoyib! Siz o'zgaruvchilar qoidalarini bilasiz.", 'Отлично! Ты знаешь правила переменных.', 'Excellent! You know the rules of variables.')
  },
  s18: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    say: [
      { k: 'riddle', text: L3("Esingizdami, men console.log ichida qo'shtirnoqdagi coins uchni chiqaradi degandim? Xato qilibman! Qo'shtirnoqda bu oddiy matn, konsolga coins so'zi chiqadi. Qutidagi qiymat uchun nom qo'shtirnoqsiz yoziladi.",
        'Помнишь, я говорил, что console.log с coins в кавычках покажет три? Я ошибся! В кавычках это просто текст — в консоль выйдет слово coins. Чтобы достать значение из коробки, имя пишут без кавычек.',
        'Remember when I said console.log with coins in quotes would show three? I was wrong! In quotes it’s just text, so the word coins comes out. To get the value from a box, write its name without quotes.') },
      { k: 'box', text: L3("O'zgaruvchi xotiradagi quti: let uni ochadi, nom yorliq bo'ladi, tenglik belgisi qiymatni soladi.", 'Переменная — коробка в памяти: let её открывает, имя становится ярлыком, знак равно кладёт значение.', 'A variable is a box in memory: let opens it, the name becomes its label, the equals sign puts the value in.') },
      { k: 'change', text: L3("Qiymatni o'zgartirish uchun let yozilmaydi: nom, tenglik belgisi va yangi qiymat yetadi.", 'Чтобы поменять значение, let не пишут: имя, знак равно и новое значение.', 'To change a value you don’t write let: the name, the equals sign and the new value.') },
      { k: 'const', text: L3("O'zgarmaydigan narsalar uchun const: qutisi qulfli.", 'Для того, что не меняется, — const: коробка под замком.', 'For things that never change, const: the box is locked.') },
      { k: null, text: L3("Barakalla! Endi JavaScript siz uchun ma'lumotni eslab qoladi. Keyingi darsda ma'lumot turlari bilan tanishamiz: qutiga matn, son yoki ha va yo'q qanday solinadi!",
        'Ура! Теперь JavaScript запоминает данные для тебя. На следующем уроке — типы данных: как в коробку кладут текст, число или «да» и «нет»!',
        'Hooray! Now JavaScript remembers data for you. Next lesson: data types, how text, numbers, or yes and no go into a box!') }
    ],
    ask: L3("O'zgaruvchilar — xotiradagi qutilar", 'Переменные — коробки в памяти', 'Variables are boxes in memory'),
    roles: { riddle: L3("Nom — qo'shtirnoqsiz", 'Имя — без кавычек', 'A name has no quotes'), box: L3("let — yangi quti", 'let — новая коробка', 'let is a new box'),
      change: L3("Yangi qiymat: let so'zisiz", 'Новое значение — без let', 'A new value: no let'), const: L3("const — qulfli quti", 'const — коробка с замком', 'const is a locked box') }
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { ok2: 1, msgs2: 1, steps: 1, help: 1, hint1: 1, hint2: 1, hints: 1, why: 1, right: 1, rounds: 1, ok: 1, wrong: 1, below: 1, msgs: 1, more: 1, works: 1, riddle: 1, piece: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { q: 1, a: 1, code: 1, opts: 1, lines: 1, bad: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/
/*@FILE:../js1/jzones.jsx@*/

/*@FILE:j2-engine.jsx@*/

/*@FILE:j2-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css1/c1.css@*/
/*@FILE:../js1/j1.css@*/
/*@FILE:j2.css@*/
/*@FILE:../js1/jfix.css@*/
/*@FILE:../js1/jzones.css@*/
`;
