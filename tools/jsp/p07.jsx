// =============================================================================
// ===== ПРАКТИКА 7 · «Xarid hisobi» · к теме 7 «Арифметика и порядок действий» =====
// ЗАМЫСЕЛ (09.12.2026). Коди покупает снаряжение. Ученик: вписать знак действия (3 меча по 20 → *) →
// выражение со скобками в коробку → почини порядок действий (скобки) → свой расчёт покупки (*, скобки).
// Рядом — «Xotira». 6 слайдов.
// =============================================================================
const META = {
  lessonId: 'javascript-04p1-operatory',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "7-amaliyot. Xarid hisobi", ru: 'Практика 7. Расчёт покупки', en: 'Practice 7. The shopping sum' }
};
const lg = (s) => 'console.log(' + s + ');';
const p7Nums = (R) => jpMemOf(R).filter((b) => !b.fr && typeof b.val === 'number').length;
const p7Ops = (R) => /[A-Za-z_$\d)]\s*[*/]\s*[A-Za-z_$\d(]/.test(R.src);
const p7Paren = (R) => /\([^()]*[A-Za-z_$\d]\s*[-+*/]\s*[A-Za-z_$\d][^()]*\)/.test(R.src.replace(/console\.log\(/g, ' ('));

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Taqqoslash: >, <, ===", 'Сравнения: >, <, ===', 'Comparisons: >, <, ==='),
  tabs: [
    { ico: 'shield', c: '#FA4F28', name: L3("Qilichlar", 'Мечи', 'Swords') },
    { ico: 'cart', c: '#0FA38E', name: L3("To'plam", 'Набор', 'Bundle') },
    { ico: 'coin', c: '#F59E0B', name: L3("Chegirma", 'Скидка', 'Discount') },
    { ico: 'star', c: '#7C5CFA', name: L3("Mening xaridim", 'Моя покупка', 'My purchase') }
  ],
  hook: { code: () => ['let price = 30;', 'let count = 2;', 'let bag = 10;', lg('price + bag * count')] },
  ownDefault: () => ['let ticket = 15;', 'let friends = 3;', 'let total = ticket * (friends + 1);', lg('total')].join('\n'),
  tasks: [
    // З1 · знак действия: три меча по 20.
    () => jpTask(1, {
      kind: 'slot-op', code0: 'let total = 3  20;\n' + lg('total'), answer: 'let total = 3 * 20;\n' + lg('total'), ph: L3("belgi", 'знак', 'sign'),
      want: ['60'], goal: (R) => (jpSame(R, ['60']) ? null : false),
      why: (R) => (R.err ? null : R.out[0] === '23' ? C.t1.plus : R.out[0] === '-17' ? C.t1.minus : R.out[0] === '0.15' ? C.t1.div : C.t1.no),
      sample: ['let cost = 4 * 5;'],
      drill: { code0: 'let each = 60  3;\n' + lg('each'), answer: 'let each = 60 / 3;\n' + lg('each'), want: ['20'], goal: (R) => (jpSame(R, ['20']) ? null : C.t1.drillNo) }
    }),
    // З2 · выражение со скобками: два набора «меч + щит».
    () => jpTask(2, {
      kind: 'paren', code0: ['let sword = 30;', 'let shield = 20;', 'let total = ;', lg('total')].join('\n'), answer: ['let sword = 30;', 'let shield = 20;', 'let total = 2 * (sword + shield);', lg('total')].join('\n'), ph: L3("ifoda", 'выражение', 'expression'),
      want: ['100'], goal: (R) => (jpSame(R, ['100']) && /sword/.test(R.code.split('\n')[2] || '') && /shield/.test(R.code.split('\n')[2] || '') ? null : false),
      why: (R) => (R.err ? null : R.out[0] === '80' ? C.t2.noParen : R.out[0] === '100' ? C.t2.byHand : C.t2.no),
      sample: ['let pair = 2 * (a + b);'],
      drill: { code0: ['let ball = 7;', 'let cap = 5;', 'let total = ;', lg('total')].join('\n'), answer: ['let ball = 7;', 'let cap = 5;', 'let total = 3 * (ball + cap);', lg('total')].join('\n'), want: ['36'],
        goal: (R) => (jpSame(R, ['36']) && /ball/.test(R.code.split('\n')[2] || '') && /cap/.test(R.code.split('\n')[2] || '') ? null : C.t2.drillNo) }
    }),
    // З3 · почини порядок: двое друзей, у каждого скидка — (price - sale) * 2.
    () => jpTask(3, {
      kind: 'fix-order', show0: true, code0: ['let price = 50;', 'let sale = 10;', 'let pay = price - sale * 2;', lg('pay')].join('\n'),
      answer: ['let price = 50;', 'let sale = 10;', 'let pay = (price - sale) * 2;', lg('pay')].join('\n'),
      want: ['80'], goal: (R) => (jpSame(R, ['80']) && /price/.test(R.code.split('\n')[2] || '') ? null : false),
      why: (R) => (R.err ? null : jpSame(R, ['80']) ? C.t3.byHand : C.t3.no),
      sample: ['let x = (a - b) * 2;'],
      drill: { show0: true, code0: ['let avg = 10 + 20 / 2;', lg('avg')].join('\n'), answer: ['let avg = (10 + 20) / 2;', lg('avg')].join('\n'), want: ['15'],
        goal: (R) => (jpSame(R, ['15']) && /\(/.test(R.code) ? null : C.t3.drillNo) }
    }),
    // З4 · свой расчёт: две коробки-числа, умножение или деление, скобки, результат в консоли.
    (pk, store) => jpTask(4, {
      kind: 'own-calc', big: true, code0: '', answer: ['let ticket = 15;', 'let friends = 3;', 'let total = ticket * (friends + 1);', lg('total')].join('\n'),
      list: [
        { t: L3("ikkita sonli quti", 'две коробки с числами', 'two number boxes'), ok: (R) => p7Nums(R) >= 2 && !R.err },
        { t: L3("ko'paytirish yoki bo'lish", 'умножение или деление', 'multiply or divide'), ok: (R) => p7Ops(R) && !R.err },
        { t: L3("qavs ichida amal", 'действие в скобках', 'an operation in brackets'), ok: (R) => p7Paren(R) && !R.err },
        { t: L3("natija konsolda", 'результат в консоли', 'the result in the console'), ok: (R) => R.out.some((o) => /\d/.test(o)) && !R.err }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (p7Nums(R) < 2) return C.t4.nums;
        if (!p7Ops(R)) return C.t4.ops;
        if (!p7Paren(R)) return C.t4.paren;
        if (!R.out.some((o) => /\d/.test(o))) return C.t4.out;
        return null;
      },
      sample: ['let pizza = 40;', 'let people = 4;', 'let each = (pizza + 8) / people;', lg('each')],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Xarid", 'Покупка', 'Purchase'),
    say: L3("Salom! Men ikkita qilich va bitta sumka olmoqchiman. Qilich 30 tanga, sumka 10 tanga. Kodga qarang: ikkita qilich, plyus sumka. Qani, ishga tushiring-chi, qancha to'layman?",
      'Привет! Я хочу купить два меча и одну сумку. Меч — 30 монет, сумка — 10. Посмотри на код: два меча плюс сумка. Запусти: сколько я заплачу?',
      'Hi! I want to buy two swords and one bag. A sword is 30 coins, a bag is 10. Look at the code: two swords plus a bag. Run it: how much do I pay?'),
    broke: L3("50 tanga? Ikkita qilichning o'zi 60-ku!", '50 монет? Два меча — это уже 60!', '50 coins? Two swords alone are 60!'),
    done: L3("Men kodni noto'g'ri yozibman: price plyus bag ko'paytiruv count. JavaScript, matematikadagidek, avval ko'paytiradi: sumkani ikkiga ko'paytirib, keyin qilichni qo'shdi. Qaysi amal birinchi bo'lishini qavslar va to'g'ri yozuv hal qiladi. To'rtta topshiriqda hisobni o'zingiz yozasiz.",
      'Я неправильно написал код: price плюс bag умножить на count. JavaScript, как в математике, сначала умножает: умножил сумку на два и прибавил один меч. Какое действие первое — решают скобки и верная запись. В четырёх заданиях считать будешь ты.',
      'I wrote the code wrong: price plus bag times count. Like in maths, JavaScript multiplies first: it doubled the bag and added one sword. Brackets and the right order decide what comes first. In four tasks you’ll write the sums.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Hisobni to'rtta topshiriqda yozamiz", 'Посчитаем в четырёх заданиях', 'Let’s do the sums in four tasks')
  },
  t1: {
    eyebrow: L3("Qilichlar", 'Мечи', 'Swords'),
    say: L3("Boshlaymiz! Uchta qilich, har biri 20 tanga. 3 bilan 20 orasida qaysi amal belgisi turishi kerak? Ramkaga yozing.",
      'Начнём! Три меча по 20 монет. Какой знак действия нужен между 3 и 20? Впиши в рамку.',
      'Let’s start! Three swords, 20 coins each. Which operation sign goes between 3 and 20? Type it into the box.'),
    ask: L3("3 ta qilich, har biri 20: belgini yozing", 'Три меча по 20: впиши знак', 'Three swords at 20: type the sign'),
    ok: L3("Zo'r! 60 tanga: uch marta yigirma!", 'Отлично! 60 монет: три раза по двадцать!', 'Great! 60 coins: three times twenty!'),
    hints: [
      L3("«Uch marta yigirma» qaysi amal?", '«Три раза по двадцать» — это какое действие?', '“Three times twenty” is which operation?'),
      L3("Ko'paytirish. JavaScript'da ko'paytirish belgisi yulduzcha.", 'Умножение. В JavaScript знак умножения — звёздочка.', 'Multiplication. In JavaScript the multiplication sign is a star.'),
      L3("Namunada ham yulduzcha turibdi. Ramkaga xuddi shu belgini yozing.", 'В образце тоже звёздочка. Впиши в рамку этот знак.', 'The example has a star too. Type that sign into the box.')
    ],
    plus: L3("Bu qo'shish: 3 va 20 qo'shildi. Bizga uch marta yigirma kerak.", 'Это сложение: 3 и 20 сложились. А нужно три раза по двадцать.', 'That’s addition: 3 and 20 were added. We need three times twenty.'),
    minus: L3("Bu ayirish. Bizga uch marta yigirma kerak: ko'paytirish.", 'Это вычитание. Нужно три раза по двадцать: умножение.', 'That’s subtraction. We need three times twenty: multiplication.'),
    div: L3("Bu bo'lish. Bizga uch marta yigirma kerak: ko'paytirish.", 'Это деление. Нужно три раза по двадцать: умножение.', 'That’s division. We need three times twenty: multiplication.'),
    no: L3("Konsolda hali 60 chiqmadi. Ko'paytirish belgisini yozing.", 'В консоли пока не 60. Впиши знак умножения.', 'The console doesn’t show 60 yet. Type the multiplication sign.'),
    drill: L3("60 tangani uch do'stga teng bo'ling", 'раздели 60 монет на трёх друзей', 'share 60 coins equally among three friends'),
    drillNo: L3("Hali 20 emas. Bo'lish belgisi: qiya chiziq.", 'Пока не 20. Знак деления — наклонная черта.', 'Not 20 yet. The division sign is a slash.')
  },
  t2: {
    eyebrow: L3("To'plam", 'Набор', 'Bundle'),
    say: L3("Qilichlar tayyor! Endi ikkita to'plam olamiz: har birida bitta qilich va bitta qalqon. Avval qilich bilan qalqonni qo'shish, keyin ikkiga ko'paytirish kerak. total qutisiga shunday ifoda yozing: quti nomlarini ishlating.",
      'Мечи готовы! Теперь берём два набора: в каждом меч и щит. Сначала сложить меч и щит, потом умножить на два. Напиши такое выражение в коробку total: используй имена коробок.',
      'The swords are done! Now we’re getting two bundles: each has a sword and a shield. First add the sword and the shield, then multiply by two. Write that expression into total: use the box names.'),
    ask: L3("Ikkita to'plam narxini hisoblang", 'Посчитай цену двух наборов', 'Work out the price of two bundles'),
    ok: L3("Ajoyib! 100 tanga: qavs avval qo'shdi, keyin ko'paytirdi!", 'Класс! 100 монет: скобки сначала сложили, потом умножили!', 'Awesome! 100 coins: the brackets added first, then multiplied!'),
    hints: [
      L3("Qaysi amal birinchi bo'lishi kerak? JavaScript'ga buni qanday aytasiz?", 'Какое действие должно быть первым? Как сказать это JavaScript?', 'Which operation must come first? How do you tell JavaScript that?'),
      L3("Qo'shishni qavsga oling: qavs ichida sword plyus shield, qavs oldida 2 va yulduzcha.", 'Возьми сложение в скобки: в скобках sword плюс shield, перед ними 2 и звёздочка.', 'Put the addition in brackets: sword plus shield inside, with 2 and a star before them.'),
      L3("Namunada xuddi shunday ifoda bor, faqat nomlari boshqa.", 'В образце такое же выражение, только имена другие.', 'The example has the same expression, only with other names.')
    ],
    noParen: L3("80 chiqdi: JavaScript avval ko'paytirib yubordi. Qo'shishni qavsga oling.", 'Вышло 80: JavaScript сначала умножил. Возьми сложение в скобки.', 'You got 80: JavaScript multiplied first. Put the addition in brackets.'),
    byHand: L3("100 to'g'ri, lekin quti nomlarisiz. ifodada sword va shield qutilarini ishlating.", '100 верно, но без имён коробок. Используй в выражении sword и shield.', '100 is right, but without the box names. Use sword and shield in the expression.'),
    no: L3("Konsolda hali 100 chiqmadi.", 'В консоли пока не 100.', 'The console doesn’t show 100 yet.'),
    drill: L3("endi uchta to'plam: to'p va kepka", 'теперь три набора: мяч и кепка', 'now three bundles: a ball and a cap'),
    drillNo: L3("Hali 36 emas: 3 ko'paytiruv qavs ichida ball plyus cap.", 'Пока не 36: 3 умножить на скобки с ball плюс cap.', 'Not 36 yet: 3 times brackets with ball plus cap.')
  },
  t3: {
    eyebrow: L3("Chegirma", 'Скидка', 'Discount'),
    say: L3("Ikkita sahifa tayyor! Ikki do'st bittadan narsa oladi: narx 50, har biriga 10 tanga chegirma. Ikkalasi 80 to'lashi kerak, konsol esa 30 deyapti. Tartibni tuzating.",
      'Две страницы готовы! Два друга покупают по вещи: цена 50, каждому скидка 10. Вместе они должны заплатить 80, а консоль пишет 30. Почини порядок.',
      'Two pages done! Two friends each buy one item: the price is 50, and each gets 10 off. Together they should pay 80, but the console says 30. Fix the order.'),
    ask: L3("30 emas, 80 chiqsin", 'Пусть выйдет не 30, а 80', 'Make it 80, not 30'),
    ok: L3("Mana bu ish! Avval chegirma, keyin ikki kishiga: 80!", 'Вот это да! Сначала скидка, потом на двоих: 80!', 'That’s it! Discount first, then for two people: 80!'),
    hints: [
      L3("JavaScript hozir avval nimani hisoblayapti? Bizga avval nima kerak?", 'Что JavaScript считает сейчас первым? А что нужно первым?', 'What does JavaScript work out first right now? What do we need first?'),
      L3("Avval narxdan chegirmani ayirish kerak: price minus sale amalini qavsga oling.", 'Сначала вычесть скидку из цены: возьми price минус sale в скобки.', 'First subtract the discount from the price: put price minus sale in brackets.'),
      L3("Namunada ayirish qavs ichida, keyin ko'paytirish. Xuddi shunday qiling.", 'В образце вычитание в скобках, потом умножение. Сделай так же.', 'In the example the subtraction is in brackets, then the multiplication. Do the same.')
    ],
    byHand: L3("80 chiqdi, lekin ifodada price yo'q. Narx o'zgarsa, hisob buziladi: qavs bilan tuzating.", '80 вышло, но в выражении нет price. Цена поменяется — счёт сломается: исправь скобками.', '80 came out, but price isn’t in the expression. If the price changes, the sum breaks: fix it with brackets.'),
    no: L3("Konsolda hali 80 chiqmadi: qavslarga qarang.", 'В консоли пока не 80: посмотри на скобки.', 'The console doesn’t show 80 yet: look at the brackets.'),
    drill: L3("10 va 20 ning o'rtachasi 15: tuzating", 'среднее 10 и 20 — это 15: почини', 'the average of 10 and 20 is 15: fix it'),
    drillNo: L3("Hali 15 emas: avval qo'shing, keyin bo'ling, qavs bilan.", 'Пока не 15: сначала сложи, потом раздели, со скобками.', 'Not 15 yet: add first, then divide, with brackets.')
  },
  t4: {
    eyebrow: L3("Mening xaridim", 'Моя покупка', 'My purchase'),
    say: L3("Uchta topshiriq bajarildi! Endi o'z xaridingizni hisoblang: kamida ikkita sonli quti, ko'paytirish yoki bo'lish va qavs ichidagi amal. Masalan, kinoga chipta: siz va do'stlaringiz uchun. Natijani konsolga chiqaring.",
      'Три задания позади! Теперь посчитай свою покупку: не меньше двух коробок-чисел, умножение или деление и действие в скобках. Например, билеты в кино на тебя и друзей. Выведи результат.',
      'Three tasks done! Now work out your own purchase: at least two number boxes, a multiply or divide, and an operation in brackets. For example, cinema tickets for you and your friends. Print the result.'),
    ask: L3("O'z xaridingizni hisoblang", 'Посчитай свою покупку', 'Work out your own purchase'),
    ok: L3("Ura! Hisob tayyor, JavaScript to'g'ri tartibda hisobladi!", 'Ура! Расчёт готов, JavaScript посчитал в правильном порядке!', 'Hooray! The sum is ready, and JavaScript worked it out in the right order!'),
    hints: [
      L3("Nima sotib olasiz? Narx va soni — ikkita quti.", 'Что покупаешь? Цена и количество — две коробки.', 'What are you buying? The price and the amount are two boxes.'),
      L3("Uchinchi qutida hisob: narx ko'paytiruv, qavs ichida do'stlar plyus 1.", 'В третьей коробке расчёт: цена умножить на скобки с друзьями плюс 1.', 'In a third box, the sum: price times brackets with friends plus 1.'),
      L3("Namunani o'z narsalaringiz bilan yozing.", 'Напиши образец со своими вещами.', 'Write the example with your own things.')
    ],
    nums: L3("Hali ikkita sonli quti yo'q.", 'Пока нет двух коробок с числами.', 'There aren’t two number boxes yet.'),
    ops: L3("Hisobda ko'paytirish yoki bo'lish bo'lsin: yulduzcha yoki qiya chiziq.", 'Пусть в расчёте будет умножение или деление: звёздочка или черта.', 'The sum needs a multiply or divide: a star or a slash.'),
    paren: L3("Endi bitta amalni qavsga oling, u birinchi hisoblansin.", 'Теперь возьми одно действие в скобки, чтобы оно считалось первым.', 'Now put one operation in brackets so it’s worked out first.'),
    out: L3("Natijani console.log bilan chiqaring.", 'Выведи результат через console.log.', 'Print the result with console.log.'),
    no: L3("Hisob hali tayyor emas: ro'yxatga qarang.", 'Расчёт пока не готов: посмотри на список.', 'The sum isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi har qanday xaridni JavaScript bilan hisoblay olasiz!", 'Теперь ты посчитаешь любую покупку с JavaScript!', 'Now you can work out any purchase with JavaScript!') },
      { k: 'a', text: L3("Plyus, minus, yulduzcha va qiya chiziq: qo'shish, ayirish, ko'paytirish, bo'lish.", 'Плюс, минус, звёздочка и черта: сложить, вычесть, умножить, разделить.', 'Plus, minus, star and slash: add, subtract, multiply, divide.') },
      { k: 'b', text: L3("Ko'paytirish va bo'lish qo'shish va ayirishdan oldin bajariladi.", 'Умножение и деление выполняются раньше сложения и вычитания.', 'Multiply and divide come before add and subtract.') },
      { k: 'c', text: L3("Qavs ichidagi amal birinchi hisoblanadi.", 'Действие в скобках считается первым.', 'The operation in brackets is worked out first.') },
      { k: null, text: L3("Keyingi darsda sonlarni taqqoslaymiz: tangalar yetadimi yoki yo'qmi? Ko'rishguncha!", 'На следующем уроке будем сравнивать: хватит ли монет? До встречи!', 'Next lesson we’ll compare numbers: are there enough coins? See you!') }
    ],
    roles: {
      a: L3("+  -  *  /", '+  -  *  /', '+  -  *  /'),
      b: L3("avval * va /", 'сначала * и /', '* and / first'),
      c: L3("qavs — birinchi", 'скобки — первыми', 'brackets first')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
