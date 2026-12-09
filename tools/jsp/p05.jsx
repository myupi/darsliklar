// =============================================================================
// ===== ПРАКТИКА 5 · «O'yinni saqlash» · к теме 5 «Типы данных: string, number, boolean» =====
// ЗАМЫСЕЛ (09.12.2026). Коди сохраняет игру: имя — текст, монеты — число, ключ — да или нет. Ученик: значение
// нужного типа (true) → третья коробка своего типа и typeof всех трёх → почини "true" и "50" в кавычках →
// своё сохранение (три коробки трёх типов и typeof). «Xotira» красит коробки по типу. 6 слайдов.
// =============================================================================
const META = {
  lessonId: 'javascript-03p1-tipy-dannyh',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "5-amaliyot. O'yinni saqlash", ru: 'Практика 5. Сохранение игры', en: 'Practice 5. Saving the game' }
};
const lg = (s) => 'console.log(' + s + ');';
const p5Types = (R) => { const m = jpMemOf(R).filter((b) => !b.fr); return ['string', 'number', 'boolean'].filter((t) => m.some((b) => typeof b.val === t)); };

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Plyus qo'shadimi yoki yopishtiradimi", 'Плюс складывает или склеивает', 'Does plus add or glue'),
  tabs: [
    { ico: 'key', c: '#2563EB', name: L3("Kalit", 'Ключ', 'Key') },
    { ico: 'save', c: '#0FA38E', name: L3("Saqlash", 'Сохранение', 'Save') },
    { ico: 'shield', c: '#7C5CFA', name: L3("Ta'mirlash", 'Починка', 'Repair') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening saqlashim", 'Моё сохранение', 'My save') }
  ],
  hook: { code: () => ['let name = "Kodi";', 'let coins = "50";', 'let hasKey = "false";', lg('typeof coins'), lg('typeof hasKey')] },
  ownDefault: () => ['let hero = "Kodi";', 'let gems = 12;', 'let isWinner = true;', lg('typeof hero, typeof gems, typeof isWinner')].join('\n'),
  tasks: [
    // З1 · значение типа boolean: ключ есть.
    () => jpTask(1, {
      kind: 'slot-bool', code0: 'let hasKey = ;\n' + lg('typeof hasKey'), answer: 'let hasKey = true;\n' + lg('typeof hasKey'), ph: L3("qiymat", 'значение', 'value'),
      want: ['boolean'], goal: (R) => (jpSame(R, ['boolean']) && R.val('hasKey') === true ? null : false),
      why: (R) => (R.err ? null : R.val('hasKey') === false ? C.t1.falseVal : typeof R.val('hasKey') === 'string' ? C.t1.str : C.t1.no),
      sample: ['let isOpen = false;'],
      drill: { code0: 'let isWinner = ;\n' + lg('typeof isWinner'), answer: 'let isWinner = false;\n' + lg('typeof isWinner'), want: ['boolean'],
        goal: (R) => (jpSame(R, ['boolean']) && R.val('isWinner') === false ? null : C.t1.drillNo) }
    }),
    // З2 · третья коробка — boolean; typeof всех трёх уже в консоли.
    () => jpTask(2, {
      kind: 'three-types', code0: ['let name = "Kodi";', 'let coins = 50;', '', lg('typeof name, typeof coins, typeof hasKey')].join('\n'),
      answer: ['let name = "Kodi";', 'let coins = 50;', 'let hasKey = true;', lg('typeof name, typeof coins, typeof hasKey')].join('\n'), ph: L3("kod", 'код', 'code'),
      want: ['string number boolean'], goal: (R) => (jpSame(R, ['string number boolean']) ? null : false),
      why: (R) => (R.err ? null : /undefined$/.test(R.out[0] || '') ? C.t2.noBox : /string$/.test(R.out[0] || '') ? C.t2.str : C.t2.no),
      sample: ['let isOpen = false;'],
      drill: { code0: ['let level = 3;', 'let isOpen = false;', '', lg('typeof level, typeof isOpen, typeof city')].join('\n'),
        answer: ['let level = 3;', 'let isOpen = false;', 'let city = "Toshkent";', lg('typeof level, typeof isOpen, typeof city')].join('\n'),
        want: ['number boolean string'], goal: (R) => (jpSame(R, ['number boolean string']) ? null : C.t2.drillNo) }
    }),
    // З3 · почини: число и boolean в кавычках стали текстом.
    () => jpTask(3, {
      kind: 'fix-types', show0: true, code0: ['let hasKey = "true";', 'let coins = "50";', lg('typeof hasKey, typeof coins')].join('\n'),
      answer: ['let hasKey = true;', 'let coins = 50;', lg('typeof hasKey, typeof coins')].join('\n'),
      want: ['boolean number'], goal: (R) => (jpSame(R, ['boolean number']) && R.val('hasKey') === true && R.val('coins') === 50 ? null : false),
      why: (R) => (R.err ? null : R.val('hasKey') !== true && typeof R.val('hasKey') !== 'boolean' ? C.t3.key : R.val('coins') !== 50 ? C.t3.coins : null),
      sample: ['let isOpen = false;', 'let gems = 12;'],
      drill: { show0: true, code0: ['let level = "7";', lg('typeof level')].join('\n'), answer: ['let level = 7;', lg('typeof level')].join('\n'), want: ['number'],
        goal: (R) => (jpSame(R, ['number']) && R.val('level') === 7 ? null : C.t3.drillNo) }
    }),
    // З4 · своё сохранение: три коробки трёх типов и typeof в консоли.
    (pk, store) => jpTask(4, {
      kind: 'own-save', big: true, code0: '', answer: ['let hero = "Kodi";', 'let gems = 12;', 'let isWinner = true;', lg('typeof hero, typeof gems, typeof isWinner')].join('\n'),
      list: [
        { t: L3("string — matn", 'string — текст', 'string — text'), ok: (R) => p5Types(R).indexOf('string') >= 0 && !R.err },
        { t: L3("number — son", 'number — число', 'number — a number'), ok: (R) => p5Types(R).indexOf('number') >= 0 && !R.err },
        { t: L3("boolean — true yoki false", 'boolean — true или false', 'boolean — true or false'), ok: (R) => p5Types(R).indexOf('boolean') >= 0 && !R.err },
        { t: L3("konsolda typeof", 'typeof в консоли', 'typeof in the console'), ok: (R) => /\btypeof\b/.test(R.src) && R.out.length > 0 && !R.err }
      ],
      goal: (R) => {
        if (R.err) return false;
        const T = p5Types(R);
        if (T.indexOf('string') < 0) return C.t4.needStr;
        if (T.indexOf('number') < 0) return C.t4.needNum;
        if (T.indexOf('boolean') < 0) return C.t4.needBool;
        if (!/\btypeof\b/.test(R.src) || !R.out.length) return C.t4.needTypeof;
        return null;
      },
      sample: ['let pet = "mushuk";', 'let age = 2;', 'let isHungry = false;', lg('typeof pet, typeof age, typeof isHungry')],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Saqlash", 'Сохранение', 'Save'),
    say: L3("Salom! Men o'yinni saqlayapman: ism, tangalar va kalit bor-yo'qligi. Konsol tangalar va kalitning turini aytadi. Tangalar son, kalit esa ha yoki yo'q bo'lishi kerak. Qani, ishga tushiring-chi!",
      'Привет! Я сохраняю игру: имя, монеты и есть ли ключ. Консоль скажет, какого типа монеты и ключ. Монеты должны быть числом, а ключ — да или нет. Запусти!',
      'Hi! I’m saving the game: the name, the coins and whether there’s a key. The console will say what type the coins and key are. Coins should be a number, and the key a yes or no. Run it!'),
    broke: L3("Hmm, ikkalasi ham string deb chiqdi. Demak, ikkalasi ham matn!", 'Хм, оба вышли string. Значит, оба — текст!', 'Hmm, both came out as string. So both are text!'),
    done: L3("Sababi qo'shtirnoqlarda. Qo'shtirnoq ichidagi hamma narsa matn bo'ladi, hatto 50 va false ham. Son qo'shtirnoqsiz yoziladi, true va false ham. «Xotira»ga qarang: qutilar turi bo'yicha bo'yalgan. Endi to'rtta topshiriqda saqlashni to'g'rilaymiz.",
      'Всё дело в кавычках. Всё в кавычках — текст, даже 50 и false. Числа пишут без кавычек, true и false тоже. Посмотри в «Память»: коробки раскрашены по типу. Исправим сохранение в четырёх заданиях.',
      'It’s the quotes. Everything in quotes is text, even 50 and false. Numbers are written without quotes, and so are true and false. Look at Memory: the boxes are colored by type. Let’s fix the save in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Saqlashni to'rtta topshiriqda to'g'rilaymiz", 'Исправим сохранение в четырёх заданиях', 'Let’s fix the save in four tasks')
  },
  t1: {
    eyebrow: L3("Kalit", 'Ключ', 'Key'),
    say: L3("Boshlaymiz! Kodida kalit bor. Bu ha yoki yo'q degan savol, ya'ni boolean. hasKey qutisiga «ha» qiymatini bering: konsol boolean desin.",
      'Начнём! У Коди есть ключ. Это вопрос «да или нет», то есть boolean. Дай коробке hasKey значение «да»: пусть консоль скажет boolean.',
      'Let’s start! Kodi has the key. That’s a yes-or-no question, a boolean. Give the hasKey box the value “yes”: the console should say boolean.'),
    ask: L3("hasKey qutisiga «ha» qiymatini bering", 'Дай hasKey значение «да»', 'Give hasKey the value “yes”'),
    ok: L3("Zo'r! Kalit bor: qiymat true, turi boolean!", 'Отлично! Ключ есть: значение true, тип boolean!', 'Great! There’s a key: the value is true, the type is boolean!'),
    hints: [
      L3("Boolean faqat ikkita qiymatdan birini oladi. «Ha» qaysi biri?", 'У boolean только два значения. Какое из них «да»?', 'A boolean has only two values. Which one means “yes”?'),
      L3("«Ha» — true, «yo'q» — false. Ular qo'shtirnoqsiz yoziladi.", '«Да» — true, «нет» — false. Их пишут без кавычек.', '“Yes” is true, “no” is false. They’re written without quotes.'),
      L3("Namunada eshik yopiq: false. Sizda kalit bor, demak true yozing.", 'В образце дверь закрыта: false. У тебя ключ есть — пиши true.', 'In the example the door is closed: false. You have the key, so write true.')
    ],
    falseVal: L3("Bu boolean, lekin «yo'q» degani. Kalit bor, demak «ha» kerak: true.", 'Это boolean, но он значит «нет». Ключ есть, значит нужно «да»: true.', 'That’s a boolean, but it means “no”. There is a key, so you need “yes”: true.'),
    str: L3("Qiymat qo'shtirnoq ichida, shuning uchun u matn. true so'zini qo'shtirnoqsiz yozing.", 'Значение в кавычках — значит, это текст. Напиши true без кавычек.', 'The value is in quotes, so it’s text. Write true without quotes.'),
    no: L3("Konsol hali boolean demadi. Qiymat true yoki false bo'lishi kerak.", 'Консоль пока не сказала boolean. Значение должно быть true или false.', 'The console hasn’t said boolean yet. The value must be true or false.'),
    drill: L3("Kodi hali yutmadi: isWinner qutisiga «yo'q» bering", 'Коди ещё не победил: дай isWinner «нет»', 'Kodi hasn’t won yet: give isWinner “no”'),
    drillNo: L3("Hali emas: «yo'q» — false, qo'shtirnoqsiz.", 'Пока нет: «нет» — это false, без кавычек.', 'Not yet: “no” is false, without quotes.')
  },
  t2: {
    eyebrow: L3("Saqlash", 'Сохранение', 'Save'),
    say: L3("Kalit tayyor! Endi to'liq saqlash: name matn, coins son, uchinchi quti esa yo'q. Bo'sh qatorda hasKey qutisini yarating, unga boolean qiymat bering: konsolda uchala tur chiqsin.",
      'Ключ готов! Теперь полное сохранение: name — текст, coins — число, а третьей коробки нет. Создай в пустой строке hasKey с boolean-значением: пусть в консоли будут все три типа.',
      'The key is done! Now the full save: name is text, coins is a number, and the third box is missing. Create hasKey on the empty line with a boolean value: the console should show all three types.'),
    ask: L3("hasKey qutisini yarating: boolean", 'Создай коробку hasKey: boolean', 'Create the hasKey box: boolean'),
    ok: L3("Ajoyib! Uch quti, uch tur: string, number, boolean!", 'Класс! Три коробки — три типа: string, number, boolean!', 'Awesome! Three boxes, three types: string, number, boolean!'),
    hints: [
      L3("Konsolda uchinchi so'z nima? Agar undefined bo'lsa, quti hali yo'q.", 'Какое третье слово в консоли? Если undefined — коробки ещё нет.', 'What’s the third word in the console? If it’s undefined, the box doesn’t exist yet.'),
      L3("let, hasKey, tenglik belgisi va true yoki false: qo'shtirnoqsiz.", 'let, hasKey, «равно» и true или false — без кавычек.', 'let, hasKey, equals and true or false, without quotes.'),
      L3("Namunadagi qatorni nomini hasKey qilib yozing.", 'Напиши строку из образца с именем hasKey.', 'Write the line from the example with the name hasKey.')
    ],
    noBox: L3("Uchinchi tur undefined: hasKey qutisi hali yaratilmagan. Bo'sh qatorga uni yozing.", 'Третий тип undefined: коробки hasKey ещё нет. Создай её в пустой строке.', 'The third type is undefined: the hasKey box doesn’t exist yet. Create it on the empty line.'),
    str: L3("hasKey matn bo'lib qoldi: qiymat qo'shtirnoq ichida. true yoki false so'zini qo'shtirnoqsiz yozing.", 'hasKey получился текстом: значение в кавычках. Напиши true или false без кавычек.', 'hasKey turned out as text: the value is in quotes. Write true or false without quotes.'),
    no: L3("Konsolda hali string, number, boolean chiqmadi. hasKey qutisiga qarang.", 'В консоли пока не string, number, boolean. Проверь коробку hasKey.', 'The console doesn’t show string, number, boolean yet. Check the hasKey box.'),
    drill: L3("endi city qutisini yarating: matn", 'теперь создай коробку city: текст', 'now create the city box: text'),
    drillNo: L3("Hali emas: city matn bo'lishi kerak, ya'ni qo'shtirnoq ichida.", 'Пока нет: city должен быть текстом, то есть в кавычках.', 'Not yet: city must be text, that is, in quotes.')
  },
  t3: {
    eyebrow: L3("Ta'mirlash", 'Починка', 'Repair'),
    say: L3("Ikkita sahifa tayyor! Bu saqlashda esa men ikkita qiymatni qo'shtirnoqqa olib qo'yibman. Konsol ikkalasini ham string deyapti. Kalit boolean, tangalar son bo'lsin: tuzating.",
      'Две страницы готовы! А в этом сохранении я взял два значения в кавычки. Консоль говорит string про оба. Пусть ключ будет boolean, а монеты — числом: почини.',
      'Two pages done! In this save I put two values in quotes. The console says string for both. Make the key a boolean and the coins a number: fix it.'),
    ask: L3("Kalit boolean, tangalar son bo'lsin", 'Ключ — boolean, монеты — число', 'Key — boolean, coins — number'),
    ok: L3("Mana bu ish! Qo'shtirnoqlar ketdi, turlar o'z joyida!", 'Вот это да! Кавычки ушли, типы на месте!', 'That’s it! The quotes are gone and the types are right!'),
    hints: [
      L3("«Xotira»ga qarang: qaysi qutilar matn rangida? Ularning qiymatida nima ortiqcha?", 'Посмотри в «Память»: какие коробки цвета текста? Что лишнее в их значениях?', 'Look at Memory: which boxes are text-colored? What’s extra in their values?'),
      L3("true va 50 atrofidagi qo'shtirnoqlarni olib tashlang.", 'Убери кавычки вокруг true и 50.', 'Remove the quotes around true and 50.'),
      L3("Namunada boolean va son qo'shtirnoqsiz. Xuddi shunday qiling.", 'В образце boolean и число без кавычек. Сделай так же.', 'In the example the boolean and the number have no quotes. Do the same.')
    ],
    key: L3("Kalit hali boolean emas: true atrofidagi qo'shtirnoqlarni olib tashlang.", 'Ключ ещё не boolean: убери кавычки вокруг true.', 'The key isn’t a boolean yet: remove the quotes around true.'),
    coins: L3("Kalit tayyor, endi tangalar: 50 son bo'lsin, qo'shtirnoqsiz.", 'Ключ готов, теперь монеты: 50 — число, без кавычек.', 'The key is done, now the coins: 50 is a number, without quotes.'),
    no: L3("Konsolda hali boolean number chiqmadi.", 'В консоли пока не boolean number.', 'The console doesn’t show boolean number yet.'),
    drill: L3("daraja ham son bo'lsin: tuzating", 'пусть и уровень будет числом: почини', 'make the level a number too: fix it'),
    drillNo: L3("Konsolda hali number chiqmadi: 7 ni qo'shtirnoqsiz yozing.", 'В консоли пока не number: напиши 7 без кавычек.', 'The console doesn’t say number yet: write 7 without quotes.')
  },
  t4: {
    eyebrow: L3("Mening saqlashim", 'Моё сохранение', 'My save'),
    say: L3("Uchta topshiriq bajarildi! Endi o'z o'yiningizni saqlang: uchta quti, uchala tur bo'lsin, matn, son va boolean. Oxirida typeof bilan ularning turini konsolga chiqaring.",
      'Три задания позади! Теперь сохрани свою игру: три коробки трёх типов — текст, число и boolean. В конце выведи их типы через typeof.',
      'Three tasks done! Now save your own game: three boxes of three types, text, a number and a boolean. At the end print their types with typeof.'),
    ask: L3("O'z saqlashingizni yozing: uch tur", 'Напиши своё сохранение: три типа', 'Write your own save: three types'),
    ok: L3("Ura! Saqlash tayyor, har bir quti o'z turida!", 'Ура! Сохранение готово, каждая коробка своего типа!', 'Hooray! The save is ready, every box has its own type!'),
    hints: [
      L3("O'yiningizda nima bor? Nomi — matn, ochkolar — son, yutdimi — boolean.", 'Что есть в твоей игре? Имя — текст, очки — число, победил ли — boolean.', 'What’s in your game? A name is text, points are a number, won or not is a boolean.'),
      L3("Uchta let qatori: matn qo'shtirnoqda, son va true yoki false qo'shtirnoqsiz. Keyin console.log ichida typeof bilan.", 'Три строки let: текст в кавычках, число и true или false без кавычек. Потом console.log с typeof.', 'Three let lines: text in quotes, a number and true or false without quotes. Then console.log with typeof.'),
      L3("Namunani o'z nomlaringiz va qiymatlaringiz bilan yozing.", 'Напиши образец со своими именами и значениями.', 'Write the example with your own names and values.')
    ],
    needStr: L3("Matnli quti hali yo'q: qo'shtirnoq ichidagi qiymat bilan quti yarating.", 'Пока нет коробки с текстом: создай коробку со значением в кавычках.', 'There’s no text box yet: create a box with a value in quotes.'),
    needNum: L3("Sonli quti hali yo'q: qo'shtirnoqsiz son bilan quti yarating.", 'Пока нет коробки с числом: создай коробку с числом без кавычек.', 'There’s no number box yet: create a box with a number without quotes.'),
    needBool: L3("Boolean quti hali yo'q: true yoki false bilan quti yarating.", 'Пока нет коробки boolean: создай коробку с true или false.', 'There’s no boolean box yet: create a box with true or false.'),
    needTypeof: L3("Qutilar tayyor! Endi console.log ichida typeof bilan turlarini chiqaring.", 'Коробки готовы! Теперь выведи их типы через typeof в console.log.', 'The boxes are ready! Now print their types with typeof in console.log.'),
    no: L3("Saqlash hali tayyor emas: ro'yxatga qarang.", 'Сохранение пока не готово: посмотри на список.', 'The save isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("O'yin endi to'g'ri saqlanadi: har bir narsa o'z turida!", 'Игра теперь сохраняется правильно: всё своего типа!', 'The game saves properly now: everything has its own type!') },
      { k: 'a', text: L3("Qo'shtirnoq ichidagi hamma narsa matn, ya'ni string.", 'Всё в кавычках — текст, то есть string.', 'Everything in quotes is text, a string.') },
      { k: 'b', text: L3("Son va true yoki false qo'shtirnoqsiz yoziladi.", 'Числа и true или false пишут без кавычек.', 'Numbers and true or false are written without quotes.') },
      { k: 'c', text: L3("typeof qutidagi narsaning turini aytadi.", 'typeof называет тип того, что в коробке.', 'typeof names the type of what’s in the box.') },
      { k: null, text: L3("Keyingi darsda plyus belgisining sirini ochamiz: u qachon qo'shadi, qachon yopishtiradi? Ko'rishguncha!", 'На следующем уроке — секрет плюса: когда он складывает, а когда склеивает? До встречи!', 'Next lesson: the secret of plus. When does it add and when does it glue? See you!') }
    ],
    roles: {
      a: L3("string — qo'shtirnoqda", 'string — в кавычках', 'string — in quotes'),
      b: L3("number, boolean — qo'shtirnoqsiz", 'number, boolean — без кавычек', 'number, boolean — no quotes'),
      c: L3("typeof", 'typeof', 'typeof')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
