// =============================================================================
// ===== ПРАКТИКА 3 · «Kodi Run hisobi» · к теме 3 «Переменные: let» =====
// ЗАМЫСЕЛ (09.12.2026). Игра Kodi Run должна помнить монеты, жизни и уровень. Ученик: значение в коробку let →
// новая коробка и её вывод → почини повторный let (SyntaxError) → свой счёт игры (две коробки, одну поменять).
// Рядом с консолью — «Xotira»: коробки после запуска. 6 слайдов.
// =============================================================================
const META = {
  lessonId: 'javascript-02p1-peremennye',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "3-amaliyot. Kodi Run hisobi", ru: 'Практика 3. Счёт Kodi Run', en: 'Practice 3. Kodi Run’s score' }
};
const lg = (s) => 'console.log(' + s + ');';
// Своя программа: две коробки let, одна получает новое значение без let.
const p3Changed = (R) => {
  const lets = Array.from(jpQuotes(R.code).matchAll(/\blet\s+([A-Za-z_$][\w$]*)/g)).map((m) => m[1]);
  return lets.some((n) => new RegExp('^\\s*' + n.replace(/\$/g, '\\$') + '\\s*(=(?!=)|\\+=|-=|\\*=|\\+\\+|--)', 'm').test(jpQuotes(R.code)));
};
const p3Lets = (R) => (jpQuotes(R.code).match(/\blet\s+[A-Za-z_$]/g) || []).length;

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Konstantalar: const", 'Константы: const', 'Constants: const'),
  tabs: [
    { ico: 'coin', c: '#F59E0B', name: L3("Tangalar", 'Монеты', 'Coins') },
    { ico: 'heart', c: '#E44D8A', name: L3("Jonlar", 'Жизни', 'Lives') },
    { ico: 'star', c: '#7C5CFA', name: L3("Daraja", 'Уровень', 'Level') },
    { ico: 'game', c: '#FA4F28', name: L3("Mening o'yinim", 'Моя игра', 'My game') }
  ],
  hook: { code: () => ['console.log(coins);', 'let coins = 5;'] },
  ownDefault: () => ['let score = 0;', 'let lives = 3;', 'score = score + 10;', lg('score'), lg('lives')].join('\n'),
  tasks: [
    // З1 · значение в коробку: монет 5.
    () => jpTask(1, {
      kind: 'slot-value', code0: 'let coins = ;\n' + lg('coins'), answer: 'let coins = 5;\n' + lg('coins'), ph: L3("son", 'число', 'number'),
      want: ['5'], goal: (R) => (jpSame(R, ['5']) ? null : C.t1.no),
      why: (R) => (!R.err && R.box('coins') && typeof R.val('coins') === 'string' ? C.t1.str : null),
      sample: ['let lives = 3;', lg('lives')],
      drill: { code0: 'let level = ;\n' + lg('level'), answer: 'let level = 2;\n' + lg('level'), want: ['2'], goal: (R) => (jpSame(R, ['2']) ? null : C.t1.drillNo) }
    }),
    // З2 · новая коробка: lives = 3, вывод уже написан.
    () => jpTask(2, {
      kind: 'new-box', code0: 'let coins = 5;\n\n' + lg('coins') + '\n' + lg('lives'), answer: 'let coins = 5;\nlet lives = 3;\n' + lg('coins') + '\n' + lg('lives'), ph: L3("kod", 'код', 'code'),
      want: ['5', '3'], goal: (R) => (jpSame(R, ['5', '3']) ? null : C.t2.no),
      why: (R) => (R.err && /lives is not defined/.test(R.err.text) && /\blives\b/.test(R.code.split('\n')[1] || '') ? C.t2.order : null),
      sample: ['let level = 1;', lg('level')],
      drill: { code0: 'let name = "Kodi";\n\n' + lg('name') + '\n' + lg('level'), answer: 'let name = "Kodi";\nlet level = 1;\n' + lg('name') + '\n' + lg('level'), want: ['Kodi', '1'],
        goal: (R) => (jpSame(R, ['Kodi', '1']) ? null : C.t2.drillNo) }
    }),
    // З3 · почини: let второй раз — вся программа не запускается.
    () => jpTask(3, {
      kind: 'fix-let', show0: true, code0: ['let coins = 5;', lg('coins'), 'let coins = 15;', lg('coins')].join('\n'), answer: ['let coins = 5;', lg('coins'), 'coins = 15;', lg('coins')].join('\n'),
      want: ['5', '15'], goal: (R) => (jpSame(R, ['5', '15']) ? null : C.t3.no),
      sample: ['let lives = 3;', lg('lives'), 'lives = 2;', lg('lives')],
      drill: { show0: true, code0: ['let level = 1;', 'let level = 2;', lg('level')].join('\n'), answer: ['let level = 1;', 'level = 2;', lg('level')].join('\n'), want: ['2'],
        goal: (R) => (jpSame(R, ['2']) ? null : C.t3.drillNo) }
    }),
    // З4 · свой счёт игры: две коробки let, одну поменять, обе вывести.
    (pk, store) => jpTask(4, {
      kind: 'own-score', big: true, code0: '', answer: ['let score = 0;', 'let lives = 3;', 'score = score + 10;', lg('score'), lg('lives')].join('\n'),
      list: [
        { t: L3("ikkita let qutisi", 'две коробки let', 'two let boxes'), ok: (R) => p3Lets(R) >= 2 && !R.err },
        { t: L3("bittasining qiymati o'zgaradi", 'одна получает новое значение', 'one gets a new value'), ok: (R) => p3Changed(R) && !R.err },
        { t: L3("konsolda ikki qator", 'в консоли две строки', 'two lines in the console'), ok: (R) => R.out.length >= 2 },
        { t: L3("qizil xato yo'q", 'нет красных ошибок', 'no red errors'), ok: (R) => !!R.out.length && !R.err }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (p3Lets(R) < 2) return C.t4.two;
        if (!p3Changed(R)) return C.t4.change;
        if (R.out.length < 2) return C.t4.out;
        return null;
      },
      sample: ['let gems = 0;', 'let speed = 2;', 'gems = gems + 5;', lg('gems'), lg('speed')],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Kodi Run", 'Kodi Run', 'Kodi Run'),
    say: L3("Salom! Kodi Run o'yinim tangalarni sanashi kerak. Men tanga sonini konsolga chiqarib, keyin coins qutisini yaratdim. Qani, ishga tushiring-chi, nechta tanga chiqarkin?",
      'Привет! Моя игра Kodi Run должна считать монеты. Я вывел монеты в консоль, а потом создал коробку coins. Запусти: сколько монет выйдет?',
      'Hi! My game Kodi Run has to count coins. I printed the coins to the console, then created the coins box. Run it: how many coins will come out?'),
    broke: L3("Qizil yozuv! Tangalar o'rniga xato chiqdi.", 'Красная строка! Вместо монет — ошибка.', 'A red line! An error instead of coins.'),
    done: L3("Tushunarli: men qutini yaratishdan oldin uni ochmoqchi bo'ldim. JavaScript yuqoridan pastga yuradi, birinchi qatorda coins qutisi hali yo'q edi. Avval let bilan quti yaratiladi, keyin u ishlatiladi. Endi to'rtta topshiriqda o'yin hisobini yig'amiz, pastda esa «Xotira» qutilarni ko'rsatib turadi.",
      'Понятно: я открыл коробку раньше, чем создал. JavaScript идёт сверху вниз, а на первой строке коробки coins ещё не было. Сначала коробку создают через let, потом ею пользуются. Соберём счёт игры в четырёх заданиях, а «Память» внизу покажет коробки.',
      'I see: I opened the box before creating it. JavaScript goes from top to bottom, and on the first line there was no coins box yet. First you create a box with let, then you use it. Let’s build the game score in four tasks, and the Memory panel below will show the boxes.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("O'yin hisobini to'rtta topshiriqda yig'amiz", 'Соберём счёт игры в четырёх заданиях', 'Let’s build the game score in four tasks')
  },
  t1: {
    eyebrow: L3("Tangalar", 'Монеты', 'Coins'),
    say: L3("Boshlaymiz! coins qutisi bor, lekin ichi bo'sh: tenglik belgisidan keyin hech narsa yo'q. Kodida 5 ta tanga bor. Qutiga 5 sonini soling-da, ishga tushiring: konsol va «Xotira» nima deyishini ko'ring.",
      'Начнём! Коробка coins есть, но пустая: после знака «равно» ничего нет. У Коди 5 монет. Положи в коробку число 5 и запусти: посмотри, что скажут консоль и «Память».',
      'Let’s start! The coins box exists, but it’s empty: nothing after the equals sign. Kodi has 5 coins. Put the number 5 in the box and run it: see what the console and Memory say.'),
    ask: L3("coins qutisiga 5 ni soling", 'Положи в coins число 5', 'Put 5 into coins'),
    ok: L3("Zo'r! Qutida 5 ta tanga, konsol ham buni aytdi!", 'Отлично! В коробке 5 монет, и консоль это подтвердила!', 'Great! There are 5 coins in the box, and the console says so!'),
    hints: [
      L3("Quti nomi chapda, qiymat esa tenglik belgisidan keyin, o'ng tomonda turadi.", 'Имя коробки слева, а значение — справа, после знака «равно».', 'The box name is on the left, the value goes on the right, after the equals sign.'),
      L3("Tenglik belgisi va nuqtali vergul orasiga 5 raqamini yozing. Son qo'shtirnoqsiz yoziladi.", 'Между «равно» и точкой с запятой напиши 5. Число пишут без кавычек.', 'Write 5 between the equals sign and the semicolon. Numbers are written without quotes.'),
      L3("Namunada boshqa quti 3 ni olyapti. Siz ham shunday yozing, faqat coins qutisiga 5 bering.", 'В образце другая коробка получает 3. Сделай так же, только coins — 5.', 'In the example another box gets 3. Do the same, only give coins 5.')
    ],
    str: L3("Qutida 5 bor, lekin matn sifatida: qo'shtirnoq ichida. Tangalarni sanaymiz, demak bu son bo'lishi kerak: qo'shtirnoqlarni olib tashlang.", 'В коробке 5, но текстом, в кавычках. Монеты считают, значит нужно число: убери кавычки.', 'The box has 5, but as text, in quotes. Coins are counted, so it needs to be a number: remove the quotes.'),
    no: L3("Konsolda hali 5 chiqmadi. coins qutisida aynan 5 soni turishi kerak.", 'В консоли пока не 5. В коробке coins должно быть число 5.', 'The console doesn’t show 5 yet. The coins box must hold the number 5.'),
    drill: L3("endi level qutisiga 2 ni soling", 'теперь положи в level число 2', 'now put 2 into level'),
    drillNo: L3("Konsolda hali 2 chiqmadi. level qutisiga 2 sonini bering.", 'В консоли пока не 2. Дай коробке level число 2.', 'The console doesn’t show 2 yet. Give the level box the number 2.')
  },
  t2: {
    eyebrow: L3("Jonlar", 'Жизни', 'Lives'),
    say: L3("Tangalar tayyor! Endi jonlar: pastdagi qator lives qutisini konsolga chiqarmoqchi, lekin bunday quti hali yo'q. Bo'sh qatorga lives qutisini yarating va unga 3 bering.",
      'Монеты готовы! Теперь жизни: нижняя строка хочет вывести коробку lives, а её ещё нет. Создай в пустой строке коробку lives и положи в неё 3.',
      'Coins are done! Now lives: the bottom line wants to print the lives box, but it doesn’t exist yet. Create the lives box on the empty line and give it 3.'),
    ask: L3("Bo'sh qatorda lives qutisini yarating: 3", 'Создай в пустой строке коробку lives: 3', 'Create the lives box on the empty line: 3'),
    ok: L3("Ajoyib! «Xotira»da endi ikkita quti, konsolda esa ikkala son!", 'Класс! В «Памяти» две коробки, а в консоли оба числа!', 'Awesome! Memory has two boxes now, and the console shows both numbers!'),
    hints: [
      L3("Tepadagi coins qatoriga qarang: quti qanday yaratilgan? Sizga xuddi shunday qator kerak.", 'Посмотри на строку с coins: как создана коробка? Нужна такая же строка.', 'Look at the coins line: how was the box created? You need the same kind of line.'),
      L3("let so'zi, quti nomi lives, tenglik belgisi, 3 va nuqtali vergul.", 'Слово let, имя lives, знак «равно», 3 и точка с запятой.', 'The word let, the name lives, an equals sign, 3 and a semicolon.'),
      L3("Namunada boshqa quti yaratilgan. Shunday yozing, faqat nom lives, qiymat 3 bo'lsin.", 'В образце создана другая коробка. Напиши так же, только имя lives и значение 3.', 'The example creates another box. Write the same, only with the name lives and the value 3.')
    ],
    order: L3("lives qutisi chiqarilgandan keyin yaratilyapti. Quti uni ishlatadigan qatorlardan tepada yaratiladi.", 'Коробку lives создают выше строк, которые ею пользуются.', 'The lives box must be created above the lines that use it.'),
    no: L3("Konsolda hali 5 va 3 chiqmadi. lives qutisi bormi va unda 3 turibdimi?", 'В консоли пока не 5 и 3. Есть ли коробка lives и лежит ли в ней 3?', 'The console doesn’t show 5 and 3 yet. Is there a lives box, and does it hold 3?'),
    drill: L3("endi level qutisini yarating: 1", 'теперь создай коробку level: 1', 'now create the level box: 1'),
    drillNo: L3("Konsolda hali Kodi va 1 chiqmadi. Bo'sh qatorda level qutisini yarating.", 'Пока нет Kodi и 1. Создай коробку level в пустой строке.', 'There’s no Kodi and 1 yet. Create the level box on the empty line.')
  },
  t3: {
    eyebrow: L3("Ta'mirlash", 'Починка', 'Repair'),
    say: L3("Ikkita quti tayyor! Bu kodda esa men tangalarni 15 ga ko'paytirmoqchi bo'ldim, lekin dastur umuman ishlamayapti, konsolda faqat qizil yozuv. Uni o'qing: JavaScript nimadan norozi? Tuzating.",
      'Две коробки готовы! А тут я хотел сделать монет 15, но программа вообще не запускается, в консоли только красная строка. Прочитай её: чем недоволен JavaScript? Почини.',
      'Two boxes done! Here I wanted to make the coins 15, but the program doesn’t run at all, there’s only a red line in the console. Read it: what is JavaScript unhappy about? Fix it.'),
    ask: L3("Qizil xatoni tuzating: 5, keyin 15 chiqsin", 'Почини: пусть выйдет 5, потом 15', 'Fix it: 5, then 15 should come out'),
    ok: L3("Mana bu ish! Quti bitta, qiymati esa yangilandi: 5, keyin 15!", 'Вот это да! Коробка одна, а значение обновилось: 5, потом 15!', 'That’s it! One box, and its value was updated: 5, then 15!'),
    hints: [
      L3("Qizil yozuvda already been declared degan so'zlar bor: bu quti allaqachon yaratilgan degani. Qaysi qatorda u ikkinchi marta yaratilyapti?", 'В красной строке есть already been declared: коробка уже создана. На какой строке её создают второй раз?', 'The red line says already been declared: the box already exists. Which line creates it a second time?'),
      L3("Uchinchi qatorda yana let turibdi. Qiymatni almashtirish uchun let kerak emas: faqat nom, tenglik belgisi va yangi son.", 'На третьей строке снова let. Чтобы поменять значение, let не нужен: только имя, «равно» и новое число.', 'The third line has let again. To change a value you don’t need let: just the name, equals and the new number.'),
      L3("Namunada quti bir marta yaratilib, keyin let siz o'zgartirilgan. Xuddi shunday qiling.", 'В образце коробку создают один раз, потом меняют без let. Сделай так же.', 'In the example the box is created once, then changed without let. Do the same.')
    ],
    no: L3("Qizil yozuv yo'q, lekin konsolda 5 va 15 chiqmadi. Ikkala console.log joyida qoldimi?", 'Красного нет, но в консоли не 5 и 15. Обе строки console.log на месте?', 'No red line, but the console doesn’t show 5 and 15. Are both console.log lines still there?'),
    drill: L3("bu kodda ham let ikki marta yozilgan, tuzating", 'и здесь let написан дважды, почини', 'let is written twice here too, fix it'),
    drillNo: L3("Konsolda hali 2 chiqmadi. Ikkinchi let so'zini olib tashlang.", 'В консоли пока не 2. Убери второй let.', 'The console doesn’t show 2 yet. Remove the second let.')
  },
  t4: {
    eyebrow: L3("Mening o'yinim", 'Моя игра', 'My game'),
    say: L3("Uchta topshiriq bajarildi! Endi o'z o'yiningizning hisobini yozing: kamida ikkita let qutisi kerak. Bittasining qiymatini keyinroq o'zgartiring, masalan, ochkolarga 10 qo'shing. Ikkalasini ham konsolga chiqaring. Nimasi tayyorligini ro'yxat ko'rsatadi.",
      'Три задания позади! Теперь счёт своей игры: нужно не меньше двух коробок let. Одной потом поменяй значение, например прибавь к очкам 10. Выведи обе в консоль. Что готово — видно в списке.',
      'Three tasks done! Now the score for your own game: you need at least two let boxes. Later change the value of one, for example add 10 to the points. Print both to the console. The list shows what’s done.'),
    ask: L3("O'z o'yiningiz hisobini yozing", 'Напиши счёт своей игры', 'Write your own game’s score'),
    ok: L3("Ura! O'yiningiz hisobni eslab qoladi va yangilaydi!", 'Ура! Твоя игра помнит счёт и обновляет его!', 'Hooray! Your game remembers the score and updates it!'),
    hints: [
      L3("Avval ikkita quti yarating, har biri let bilan, o'z nomi va qiymati bilan.", 'Сначала создай две коробки, каждую через let, со своим именем и значением.', 'First create two boxes, each with let, its own name and value.'),
      L3("Keyin let siz yangi qiymat bering, masalan: score teng score qo'shuv 10. Oxirida ikkita console.log.", 'Потом без let дай новое значение, например score равно score плюс 10. В конце — два console.log.', 'Then give a new value without let, for example score equals score plus 10. At the end, two console.log lines.'),
      L3("Namunada ikkita quti, bittasi o'zgaradi, ikkalasi chiqariladi. Shunday yozing, faqat o'z nomlaringiz bilan.", 'В образце две коробки, одна меняется, обе выводятся. Напиши так же, но со своими именами.', 'The example has two boxes, one changes, both are printed. Write it the same way, but with your own names.')
    ],
    two: L3("Hozircha let bilan yaratilgan qutilar ikkitadan kam. Yana bitta quti qo'shing.", 'Коробок с let пока меньше двух. Добавь ещё одну.', 'There are fewer than two let boxes. Add another one.'),
    change: L3("Qutilar bor, lekin birortasining qiymati o'zgarmadi. Pastroqda bitta qutiga let siz yangi qiymat bering.", 'Коробки есть, но ни одна не меняется. Ниже дай одной из них новое значение без let.', 'The boxes are there, but none of them changes. Further down, give one a new value without let.'),
    out: L3("Qutilarni konsolga chiqarish qoldi: har biriga console.log yozing.", 'Осталось вывести коробки в консоль: console.log для каждой.', 'Now print the boxes to the console: a console.log for each.'),
    no: L3("Hisob hali tayyor emas: ro'yxatdagi bandlarga qarang.", 'Счёт пока не готов: посмотри на список.', 'The score isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("O'yin endi hamma narsani eslab qoladi: tangalarni ham, jonlarni ham, darajani ham!", 'Игра теперь всё помнит: и монеты, и жизни, и уровень!', 'The game remembers everything now: coins, lives and the level!') },
      { k: 'a', text: L3("let quti yaratadi: chapda nom, o'ngda qiymat.", 'let создаёт коробку: слева имя, справа значение.', 'let creates a box: the name on the left, the value on the right.') },
      { k: 'b', text: L3("Quti avval yaratiladi, keyin ishlatiladi: JavaScript yuqoridan pastga yuradi.", 'Коробку сначала создают, потом используют: JavaScript идёт сверху вниз.', 'A box is created first, then used: JavaScript goes from top to bottom.') },
      { k: 'c', text: L3("Qiymatni almashtirish uchun let ikkinchi marta yozilmaydi.", 'Чтобы поменять значение, let второй раз не пишут.', 'To change a value, you don’t write let a second time.') },
      { k: null, text: L3("Keyingi darsda hech qachon o'zgarmaydigan qutilar bilan tanishamiz: const. Ko'rishguncha!", 'На следующем уроке — коробки, которые не меняются: const. До встречи!', 'Next lesson: boxes that never change, const. See you!') }
    ],
    roles: {
      a: L3("let nom = qiymat", 'let имя = значение', 'let name = value'),
      b: L3("avval yaratish, keyin ishlatish", 'сначала создать, потом использовать', 'create first, then use'),
      c: L3("almashtirish — let siz", 'поменять — без let', 'change it — without let')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
