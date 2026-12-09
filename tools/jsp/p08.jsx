// =============================================================================
// ===== ПРАКТИКА 8 · «Tanga yetadimi?» · к теме 8 «Сравнения: >, <, ===» =====
// ЗАМЫСЕЛ (09.12.2026). Коди проверяет, хватит ли монет и подходит ли пароль. Ученик: вписать знак сравнения →
// сравнение в коробку true / false (скрытый запуск с другими монетами) → почини «=» вместо «===» → своё сравнение.
// Рядом — «Xotira». 6 слайдов.
// =============================================================================
const META = {
  lessonId: 'javascript-04p2-operatory',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "8-amaliyot. Tanga yetadimi?", ru: 'Практика 8. Хватит ли монет?', en: 'Practice 8. Are there enough coins?' }
};
const lg = (s) => 'console.log(' + s + ');';
const p8Cmp = (R) => /[A-Za-z_$\d)"'\]]\s*(===|!==|>=|<=|>|<)\s*[A-Za-z_$\d("']/.test(R.src);
const p8Bool = (R) => jpMemOf(R).some((b) => !b.fr && typeof b.val === 'boolean' && new RegExp('\\b' + b.name + '\\s*=\\s*[^;]*(===|!==|>=|<=|>|<)').test(jpQuotes(R.code)));

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Shart: if", 'Условие if', 'The if condition'),
  tabs: [
    { ico: 'cart', c: '#0FA38E', name: L3("Qilich", 'Меч', 'Sword') },
    { ico: 'coin', c: '#F59E0B', name: L3("Hamyon", 'Кошелёк', 'Wallet') },
    { ico: 'key', c: '#7C5CFA', name: L3("Daraja", 'Уровень', 'Level') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening savolim", 'Мой вопрос', 'My question') }
  ],
  hook: { code: () => ['let level = 3;', lg('level = 5'), lg('level')] },
  ownDefault: () => ['let age = 12;', 'let minAge = 10;', 'let canPlay = age >= minAge;', lg('canPlay')].join('\n'),
  tasks: [
    // З1 · знак сравнения: 120 монет больше, чем цена 100.
    () => jpTask(1, {
      kind: 'slot-cmp', code0: ['let coins = 120;', 'let price = 100;', lg('coins  price')].join('\n'), answer: ['let coins = 120;', 'let price = 100;', lg('coins > price')].join('\n'), ph: L3("belgi", 'знак', 'sign'),
      want: ['true'], goal: (R) => (jpSame(R, ['true']) && /coins\s*(>|>=)\s*price/.test(R.code) ? null : false),
      why: (R) => (R.err ? null : /coins\s*=\s*price/.test(R.code) ? C.t1.assign : /coins\s*(===?|!==?)\s*price/.test(R.code) ? C.t1.eq : R.out[0] === 'false' ? C.t1.wrongWay : C.t1.no),
      sample: [lg('a > b')],
      drill: { code0: ['let lives = 1;', 'let need = 3;', lg('lives  need')].join('\n'), answer: ['let lives = 1;', 'let need = 3;', lg('lives < need')].join('\n'), want: ['true'],
        goal: (R) => (jpSame(R, ['true']) && /lives\s*(<|<=)\s*need/.test(R.code) ? null : C.t1.drillNo) }
    }),
    // З2 · сравнение в коробку: canBuy = coins >= price; проверка и на других монетах.
    () => jpTask(2, {
      kind: 'cmp-box', code0: ['let coins = 80;', 'let price = 100;', '', lg('canBuy')].join('\n'), answer: ['let coins = 80;', 'let price = 100;', 'let canBuy = coins >= price;', lg('canBuy')].join('\n'), ph: L3("kod", 'код', 'code'),
      want: ['false'],
      goal: (R) => (jpSame(R, ['false']) && jpSame(R.with([['let coins = 80;', 'let coins = 150;']]), ['true']) && jpSame(R.with([['let coins = 80;', 'let coins = 100;']]), ['true']) ? null : false),
      why: (R) => {
        if (R.err) return null;
        if (/canBuy\s*=\s*coins\s*=[^=]/.test(R.code)) return C.t2.assign;
        if (!jpSame(R, ['false'])) return C.t2.no;
        const hi = R.with([['let coins = 80;', 'let coins = 150;']]);
        if (!jpSame(hi, ['true'])) return C.t2.byHand;
        return C.t2.edge;
      },
      sample: ['let canPlay = age >= 10;'],
      drill: { code0: ['let lives = 0;', '', lg('isOver')].join('\n'), answer: ['let lives = 0;', 'let isOver = lives === 0;', lg('isOver')].join('\n'), want: ['true'],
        goal: (R) => (jpSame(R, ['true']) && jpSame(R.with([['let lives = 0;', 'let lives = 2;']]), ['false']) ? null : C.t2.drillNo) }
    }),
    // З3 · почини: «=» кладёт, а не спрашивает.
    () => jpTask(3, {
      kind: 'fix-assign', show0: true, code0: ['let level = 3;', lg('level = 5'), lg('level')].join('\n'), answer: ['let level = 3;', lg('level === 5'), lg('level')].join('\n'),
      want: ['false', '3'], goal: (R) => (jpSame(R, ['false', '3']) ? null : false),
      why: (R) => (R.err ? null : R.out[0] === '5' ? C.t3.still : R.out[1] === '5' ? C.t3.still : C.t3.no),
      sample: [lg('level === 3')],
      drill: { show0: true, code0: ['let pass = "1234";', lg('pass = "0000"')].join('\n'), answer: ['let pass = "1234";', lg('pass === "0000"')].join('\n'), want: ['false'],
        goal: (R) => (jpSame(R, ['false']) ? null : C.t3.drillNo) }
    }),
    // З4 · своё сравнение: две коробки, результат сравнения в коробку-boolean, вывод.
    (pk, store) => jpTask(4, {
      kind: 'own-compare', big: true, code0: '', answer: ['let age = 12;', 'let minAge = 10;', 'let canPlay = age >= minAge;', lg('canPlay')].join('\n'),
      list: [
        { t: L3("ikkita quti", 'две коробки', 'two boxes'), ok: (R) => jpMemOf(R).filter((b) => !b.fr && typeof b.val !== 'boolean').length >= 2 && !R.err },
        { t: L3("taqqoslash belgisi", 'знак сравнения', 'a comparison sign'), ok: (R) => p8Cmp(R) && !R.err },
        { t: L3("javob qutida: true yoki false", 'ответ в коробке: true или false', 'the answer in a box: true or false'), ok: (R) => p8Bool(R) && !R.err },
        { t: L3("javob konsolda", 'ответ в консоли', 'the answer in the console'), ok: (R) => R.out.some((o) => /^(true|false)$/.test(o)) && !R.err }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (jpMemOf(R).filter((b) => !b.fr && typeof b.val !== 'boolean').length < 2) return C.t4.two;
        if (!p8Cmp(R)) return C.t4.cmp;
        if (!p8Bool(R)) return C.t4.box;
        if (!R.out.some((o) => /^(true|false)$/.test(o))) return C.t4.out;
        return null;
      },
      sample: ['let score = 70;', 'let best = 90;', 'let isRecord = score > best;', lg('isRecord')],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Taqqoslash", 'Сравнение', 'Comparison'),
    say: L3("Salom! Men daraja 5 ga tengmi, deb so'ramoqchi edim. Konsol true yoki false deyishi kerak. Qani, ishga tushiring-chi!",
      'Привет! Я хотел спросить, равен ли уровень 5. Консоль должна сказать true или false. Запусти!',
      'Hi! I wanted to ask whether the level equals 5. The console should say true or false. Run it!'),
    broke: L3("5 va yana 5? Men so'ragan edim, daraja esa o'zgarib qoldi!", '5 и снова 5? Я спрашивал, а уровень взял и поменялся!', '5 and 5 again? I was asking, but the level just changed!'),
    done: L3("Bitta tenglik belgisi so'ramaydi, qutiga qo'yadi: daraja 5 bo'lib qoldi. So'rash uchun uchta tenglik belgisi kerak, u true yoki false qaytaradi. Katta, kichik ham shunday so'raydi. To'rtta topshiriqda taqqoslashni mashq qilamiz.",
      'Один знак «равно» не спрашивает, а кладёт в коробку: уровень стал 5. Чтобы спросить, нужно три знака «равно», он отвечает true или false. «Больше» и «меньше» тоже спрашивают. Потренируемся в четырёх заданиях.',
      'One equals sign doesn’t ask, it puts into the box: the level became 5. To ask, you need three equals signs, and it answers true or false. Greater and less ask too. Let’s practise in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Taqqoslashni to'rtta topshiriqda mashq qilamiz", 'Потренируемся сравнивать в четырёх заданиях', 'Let’s practise comparing in four tasks')
  },
  t1: {
    eyebrow: L3("Qilich", 'Меч', 'Sword'),
    say: L3("Boshlaymiz! Kodida 120 tanga, qilich esa 100 turadi. Tanga narxdan ko'pmi? Ramkaga taqqoslash belgisini yozing: konsol true desin.",
      'Начнём! У Коди 120 монет, а меч стоит 100. Монет больше, чем цена? Впиши в рамку знак сравнения: пусть консоль скажет true.',
      'Let’s start! Kodi has 120 coins, and the sword costs 100. Are there more coins than the price? Type a comparison sign in the box: the console should say true.'),
    ask: L3("Tanga narxdan ko'pmi? Belgini yozing", 'Монет больше цены? Впиши знак', 'More coins than the price? Type the sign'),
    ok: L3("Zo'r! true: tanga yetadi, qilich sizniki!", 'Отлично! true: монет хватает, меч твой!', 'Great! true: there are enough coins, the sword is yours!'),
    hints: [
      L3("«Ko'p» degani qaysi belgi? Uning keng tomoni katta songa qaraydi.", '«Больше» — какой знак? Его широкая сторона смотрит на большее.', 'Which sign means “more”? Its wide side faces the bigger one.'),
      L3("Katta belgisi: coins katta price.", 'Знак «больше»: coins больше price.', 'The greater-than sign: coins greater than price.'),
      L3("Namunada a katta b deb so'ralgan. Siz coins va price bilan yozing.", 'В образце спрашивают: a больше b. Напиши так для coins и price.', 'The example asks: a greater than b. Write it for coins and price.')
    ],
    assign: L3("Bitta tenglik belgisi so'ramaydi, qiymatni qo'yadi. Bizga katta belgisi kerak.", 'Один знак «равно» не спрашивает, а кладёт. Нужен знак «больше».', 'One equals sign doesn’t ask, it puts in. We need greater-than.'),
    eq: L3("Bu belgi «tengmi?» deb so'raydi. Bizga «ko'pmi?» kerak: katta belgisi.", 'Этот знак спрашивает «равно?». А нам нужно «больше?»: знак «больше».', 'This sign asks “equal?”. We need “more?”: the greater-than sign.'),
    wrongWay: L3("false chiqdi: belgi teskari qarab qolgan. Uning keng tomoni coins qutisiga qarasin.", 'Вышло false: знак смотрит не в ту сторону. Пусть широкая сторона смотрит на coins.', 'You got false: the sign faces the wrong way. Its wide side should face coins.'),
    no: L3("Konsolda hali true chiqmadi. coins va price o'rtasiga katta belgisini yozing.", 'В консоли пока не true. Между coins и price нужен знак «больше».', 'The console doesn’t say true yet. Put greater-than between coins and price.'),
    drill: L3("jonlar kerakli sondan kammi? Belgini yozing", 'жизней меньше, чем нужно? Впиши знак', 'are there fewer lives than needed? Type the sign'),
    drillNo: L3("Hali true emas: kichik belgisi kerak.", 'Пока не true: нужен знак «меньше».', 'Not true yet: you need less-than.')
  },
  t2: {
    eyebrow: L3("Hamyon", 'Кошелёк', 'Wallet'),
    say: L3("Qilich olindi! Endi javobni qutiga saqlaymiz. canBuy qutisini yarating: tangalar narxga yetadimi? Yetsa ham, aynan teng bo'lsa ham true bo'lsin. Men kodni boshqa tangalar bilan ham tekshiraman.",
      'Меч куплен! Теперь сохраним ответ в коробку. Создай коробку canBuy: хватает ли монет на цену? Пусть будет true, и когда больше, и когда ровно. Я проверю код и с другим числом монет.',
      'The sword is bought! Now let’s save the answer in a box. Create a canBuy box: are there enough coins for the price? It should be true when there are more, and when it’s exactly equal. I’ll test the code with other coin amounts too.'),
    ask: L3("canBuy qutisini yarating: tanga yetadimi?", 'Создай коробку canBuy: хватает ли монет?', 'Create the canBuy box: are there enough coins?'),
    ok: L3("Ajoyib! 80 tanga yetmaydi: false. 150 bilan esa true chiqdi!", 'Класс! 80 монет не хватает: false. А со 150 вышло true!', 'Awesome! 80 coins aren’t enough: false. With 150 it’s true!'),
    hints: [
      L3("Qutiga son emas, savolning javobi solinadi: tangalar narxdan katta yoki tengmi?", 'В коробку кладём не число, а ответ на вопрос: монет больше или столько же, сколько цена?', 'The box holds the answer to a question, not a number: are the coins greater than or equal to the price?'),
      L3("let canBuy teng coins, katta yoki teng belgisi, price.", 'let canBuy равно coins, знак «больше или равно», price.', 'let canBuy equals coins, greater-than-or-equal, price.'),
      L3("Namunada savol javobi qutiga solingan. Shunday yozing.", 'В образце ответ на вопрос лежит в коробке. Напиши так же.', 'In the example the answer goes in a box. Write it the same way.')
    ],
    byHand: L3("80 bilan false chiqdi, lekin 150 bilan ham true chiqmadi. false so'zini qo'lda yozmang: coins va price qutilarini taqqoslang.", 'С 80 вышло false, но и со 150 не true. Не пиши false руками: сравни coins и price.', 'With 80 you got false, but with 150 it’s not true either. Don’t type false by hand: compare coins and price.'),
    assign: L3("Bitta tenglik belgisi coins qutisiga price qiymatini qo'yib yubordi. Taqqoslash uchun katta yoki teng belgisi kerak.", 'Один знак «равно» положил price в коробку coins. Для сравнения нужен знак «больше или равно».', 'A single equals put price into the coins box. To compare, you need greater-than-or-equal.'),
    edge: L3("Deyarli! Tanga roppa-rosa 100 bo'lsa ham yetadi, lekin kod false deydi. Katta yoki teng belgisini ishlating.", 'Почти! Если монет ровно 100, тоже хватает, а код говорит false. Используй «больше или равно».', 'Almost! Exactly 100 coins is enough too, but the code says false. Use greater-than-or-equal.'),
    no: L3("Konsolda hali false chiqmadi. canBuy qutisiga taqqoslashning javobini soling.", 'В консоли пока не false. Положи в canBuy ответ сравнения.', 'The console doesn’t say false yet. Put the answer of a comparison into canBuy.'),
    drill: L3("jonlar nolga tengmi? isOver qutisiga soling", 'равны ли жизни нулю? Положи ответ в isOver', 'are the lives equal to zero? Put it in isOver'),
    drillNo: L3("Hali emas: lives uchta tenglik belgisi bilan 0 ga taqqoslanadi.", 'Пока нет: lives сравнивают с 0 тремя знаками «равно».', 'Not yet: compare lives to 0 with three equals signs.')
  },
  t3: {
    eyebrow: L3("Daraja", 'Уровень', 'Level'),
    say: L3("Ikkita sahifa tayyor! Mana mening boshidagi kodim: daraja 5 ga tengmi, deb so'rayman, lekin u o'zgarib qoladi. Tuzating: konsol avval false, keyin 3 desin.",
      'Две страницы готовы! Вот мой код из начала: спрашиваю, равен ли уровень 5, а он меняется. Почини: пусть консоль скажет false, потом 3.',
      'Two pages done! Here’s my code from the start: I ask whether the level equals 5, and it changes. Fix it: the console should say false, then 3.'),
    ask: L3("So'rang, o'zgartirmang: false, keyin 3", 'Спроси, не меняя: false, потом 3', 'Ask, don’t change: false, then 3'),
    ok: L3("Mana bu ish! Endi kod so'raydi, daraja esa joyida: 3!", 'Вот это да! Теперь код спрашивает, а уровень на месте: 3!', 'That’s it! Now the code asks, and the level stays: 3!'),
    hints: [
      L3("Ikkinchi qatorda nechta tenglik belgisi bor? So'rash uchun nechta kerak?", 'Сколько знаков «равно» во второй строке? А сколько нужно, чтобы спросить?', 'How many equals signs are on the second line? How many do you need to ask?'),
      L3("Bitta tenglik belgisini uchta qiling.", 'Сделай из одного знака «равно» три.', 'Turn the one equals sign into three.'),
      L3("Namunada uchta tenglik belgisi bilan so'ralgan.", 'В образце спрашивают тремя знаками «равно».', 'In the example it asks with three equals signs.')
    ],
    still: L3("Daraja hali ham 5 ga aylanyapti: bitta tenglik belgisi qolgan.", 'Уровень всё ещё становится 5: остался один знак «равно».', 'The level still turns into 5: there’s still one equals sign.'),
    no: L3("Konsolda hali false va 3 chiqmadi.", 'В консоли пока не false и 3.', 'The console doesn’t show false and 3 yet.'),
    drill: L3("parol ham so'ralishi kerak, o'zgarmasligi kerak", 'пароль тоже надо спросить, а не поменять', 'the password should be asked about too, not changed'),
    drillNo: L3("Hali false emas: so'rash uchun uchta tenglik belgisi.", 'Пока не false: спрашивают тремя знаками «равно».', 'Not false yet: ask with three equals signs.')
  },
  t4: {
    eyebrow: L3("Mening savolim", 'Мой вопрос', 'My question'),
    say: L3("Uchta topshiriq bajarildi! Endi o'z savolingiz: ikkita quti yarating va ularni taqqoslang. Javobni boolean qutisiga soling va konsolga chiqaring. Masalan: yoshingiz o'yin uchun yetadimi?",
      'Три задания позади! Теперь твой вопрос: создай две коробки и сравни их. Ответ положи в коробку-boolean и выведи. Например: хватает ли тебе лет для игры?',
      'Three tasks done! Now your own question: create two boxes and compare them. Put the answer in a boolean box and print it. For example: are you old enough for the game?'),
    ask: L3("O'z savolingizni yozing: taqqoslash", 'Напиши свой вопрос: сравнение', 'Write your own question: a comparison'),
    ok: L3("Ura! JavaScript savolingizga javob berdi!", 'Ура! JavaScript ответил на твой вопрос!', 'Hooray! JavaScript answered your question!'),
    hints: [
      L3("Nimani taqqoslaysiz? Ikki narsani qutilarga soling.", 'Что будешь сравнивать? Положи две вещи в коробки.', 'What will you compare? Put two things in boxes.'),
      L3("Uchinchi quti: let javob teng birinchi, belgi, ikkinchi. Keyin console.log.", 'Третья коробка: let ответ равно первая, знак, вторая. Потом console.log.', 'A third box: let answer equals first, sign, second. Then console.log.'),
      L3("Namunani o'z qutilaringiz bilan yozing.", 'Напиши образец со своими коробками.', 'Write the example with your own boxes.')
    ],
    two: L3("Hali ikkita quti yo'q: taqqoslanadigan narsalarni qutilarga soling.", 'Пока нет двух коробок: положи то, что сравниваешь, в коробки.', 'There aren’t two boxes yet: put the things you’re comparing in boxes.'),
    cmp: L3("Taqqoslash belgisi hali yo'q: katta, kichik yoki uchta tenglik.", 'Пока нет знака сравнения: больше, меньше или три «равно».', 'There’s no comparison sign yet: greater, less or triple equals.'),
    box: L3("Javobni qutiga soling: let, nom, tenglik belgisi va taqqoslash.", 'Положи ответ в коробку: let, имя, «равно» и сравнение.', 'Put the answer in a box: let, a name, equals and the comparison.'),
    out: L3("Javob qutisini konsolga chiqaring.", 'Выведи коробку с ответом в консоль.', 'Print the answer box to the console.'),
    no: L3("Savol hali tayyor emas: ro'yxatga qarang.", 'Вопрос пока не готов: посмотри на список.', 'The question isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi JavaScript sizning savollaringizga true yoki false deb javob beradi!", 'Теперь JavaScript отвечает на твои вопросы: true или false!', 'Now JavaScript answers your questions with true or false!') },
      { k: 'a', text: L3("Katta va kichik belgilari sonlarni taqqoslaydi.", 'Знаки «больше» и «меньше» сравнивают числа.', 'Greater-than and less-than compare numbers.') },
      { k: 'b', text: L3("Uchta tenglik belgisi so'raydi, bitta tenglik esa qutiga qo'yadi.", 'Три знака «равно» спрашивают, а один — кладёт в коробку.', 'Triple equals asks, while a single equals puts into a box.') },
      { k: 'c', text: L3("Javob true yoki false, uni ham qutiga solsa bo'ladi.", 'Ответ — true или false, его тоже можно положить в коробку.', 'The answer is true or false, and it can go in a box too.') },
      { k: null, text: L3("Keyingi darsda shu javob bilan qaror qabul qilamiz: if bilan eshik ochiladi yoki yo'q. Ko'rishguncha!", 'На следующем уроке по этому ответу будем принимать решения: с if дверь откроется или нет. До встречи!', 'Next lesson we’ll make decisions with that answer: with if, the door opens or not. See you!') }
    ],
    roles: {
      a: L3(">  <  >=  <=", '>  <  >=  <=', '>  <  >=  <='),
      b: L3("=== so'raydi, = qo'yadi", '=== спрашивает, = кладёт', '=== asks, = puts'),
      c: L3("true / false", 'true / false', 'true / false')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
