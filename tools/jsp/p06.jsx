// =============================================================================
// ===== ПРАКТИКА 6 · «Do'kon hisobi» · к теме 6 «Плюс складывает или склеивает: "10" + 5» =====
// ЗАМЫСЕЛ (09.12.2026). Магазин Коди считает цены, но иногда склеивает их. Ученик: сложить две коробки-числа →
// строка «Tangalar: » + число → почини "10" + 5 (105 вместо 15) → своя строка чека (сумма двух чисел с текстом).
// 6 слайдов.
// =============================================================================
const META = {
  lessonId: 'javascript-03p2-tipy-dannyh',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "6-amaliyot. Do'kon hisobi", ru: 'Практика 6. Счёт в магазине', en: 'Practice 6. The shop bill' }
};
const lg = (s) => 'console.log(' + s + ');';
const P6 = {
  coins: L3("Tangalar: ", 'Монеты: ', 'Coins: '),
  total: L3("Jami: ", 'Итого: ', 'Total: '),
  level: L3("Daraja: ", 'Уровень: ', 'Level: ')
};
// Своя строка чека: две коробки-числа, в выводе есть их сумма и текст, склейка плюсом.
const p6Nums = (R) => jpMemOf(R).filter((b) => !b.fr && typeof b.val === 'number').map((b) => b.val);
const p6Sum = (R) => { const n = p6Nums(R); if (n.length < 2) return null; for (let i = 0; i < n.length; i++) for (let j = i + 1; j < n.length; j++) { const s = n[i] + n[j]; if (R.out.some((o) => new RegExp('(^|\\D)' + s + '(\\D|$)').test(o))) return s; } return null; };
const p6Glued = (R) => R.out.some((o) => /\d/.test(o) && /[A-Za-zЀ-ӿ']/.test(o)) && /["'`][^"'`]*["'`]\s*\+|\+\s*["'`]/.test(jpQuotes(R.code));

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Arifmetika va amallar tartibi", 'Арифметика и порядок действий', 'Arithmetic and order of operations'),
  tabs: [
    { ico: 'cart', c: '#0FA38E', name: L3("Savat", 'Корзина', 'Cart') },
    { ico: 'coin', c: '#F59E0B', name: L3("Hamyon", 'Кошелёк', 'Wallet') },
    { ico: 'shield', c: '#7C5CFA', name: L3("Ta'mirlash", 'Починка', 'Repair') },
    { ico: 'doc', c: '#FA4F28', name: L3("Mening chekim", 'Мой чек', 'My receipt') }
  ],
  hook: { code: () => ['let sword = "10";', 'let shield = 5;', lg('sword + shield')] },
  ownDefault: (pk) => ['let apple = 3;', 'let bread = 4;', lg('"' + pk(P6.total) + '" + (apple + bread)')].join('\n'),
  tasks: [
    // З1 · сложить две коробки-числа.
    () => jpTask(1, {
      kind: 'slot-sum', code0: ['let sword = 10;', 'let shield = 5;', 'console.log();'].join('\n'), answer: ['let sword = 10;', 'let shield = 5;', lg('sword + shield')].join('\n'), ph: L3("kod", 'код', 'code'),
      want: ['15'], goal: (R) => (jpSame(R, ['15']) && /sword/.test(R.code.split('\n')[2] || '') && /shield/.test(R.code.split('\n')[2] || '') ? null : false),
      why: (R) => (R.err ? null : R.out[0] === '10 5' ? C.t1.comma : R.out[0] === '15' ? C.t1.byHand : C.t1.no),
      sample: [lg('a + b')],
      drill: { code0: ['let bow = 7;', 'let arrow = 2;', 'console.log();'].join('\n'), answer: ['let bow = 7;', 'let arrow = 2;', lg('bow + arrow')].join('\n'), want: ['9'],
        goal: (R) => (jpSame(R, ['9']) && /bow/.test(R.code.split('\n')[2] || '') && /arrow/.test(R.code.split('\n')[2] || '') ? null : C.t1.drillNo) }
    }),
    // З2 · склеить текст с числом плюсом.
    (pk) => jpTask(2, {
      kind: 'glue', code0: 'let coins = 15;\n', answer: 'let coins = 15;\n' + lg('"' + pk(P6.coins) + '" + coins'), ph: L3("kod", 'код', 'code'),
      want: [pk(P6.coins) + '15'], goal: (R) => (jpSame(R, [pk(P6.coins) + '15']) && /\+/.test(R.code) && /coins\s*\)/.test(R.code) ? null : false),
      why: (R) => (R.err ? null : !/coins/.test(R.code.split('\n')[1] || '') && /15/.test(R.code.split('\n')[1] || '') ? C.t2.byHand : !/\+/.test(R.code) && /,/.test(R.code.split('\n')[1] || '') ? C.t2.comma : R.out[0] === pk(P6.coins).trim() + '15' ? C.t2.space : /\+/.test(R.code) && R.out[0] === pk(P6.coins) + 'coins' ? C.t2.quoted : C.t2.no),
      sample: [lg('"' + pk(P6.level) + '" + level')],
      drill: { code0: 'let level = 4;\n', answer: 'let level = 4;\n' + lg('"' + pk(P6.level) + '" + level'), want: [pk(P6.level) + '4'],
        goal: (R) => (jpSame(R, [pk(P6.level) + '4']) && /level\s*\)/.test(R.code) ? null : C.t2.drillNo) }
    }),
    // З3 · почини: цена в кавычках — 105 вместо 15.
    () => jpTask(3, {
      kind: 'fix-glue', show0: true, code0: ['let price = "10";', 'let tax = 5;', lg('price + tax')].join('\n'), answer: ['let price = 10;', 'let tax = 5;', lg('price + tax')].join('\n'),
      want: ['15'], goal: (R) => (jpSame(R, ['15']) && R.val('price') === 10 ? null : false),
      why: (R) => (R.err ? null : jpSame(R, ['15']) ? C.t3.byHand : R.out[0] === '105' ? C.t3.still : C.t3.no),
      sample: ['let cost = 20;'],
      drill: { show0: true, code0: ['let a = "2";', 'let b = "3";', lg('a + b')].join('\n'), answer: ['let a = 2;', 'let b = 3;', lg('a + b')].join('\n'), want: ['5'],
        goal: (R) => (jpSame(R, ['5']) && R.val('a') === 2 && R.val('b') === 3 ? null : C.t3.drillNo) }
    }),
    // З4 · своя строка чека: две цены, их сумма и текст плюсом.
    (pk, store) => jpTask(4, {
      kind: 'own-bill', big: true, code0: '', answer: ['let apple = 3;', 'let bread = 4;', lg('"' + pk(P6.total) + '" + (apple + bread)')].join('\n'),
      list: [
        { t: L3("ikkita sonli quti", 'две коробки с числами', 'two number boxes'), ok: (R) => p6Nums(R).length >= 2 && !R.err },
        { t: L3("konsolda ularning yig'indisi", 'в консоли их сумма', 'their sum in the console'), ok: (R) => p6Sum(R) != null && !R.err },
        { t: L3("matn plyus bilan yopishgan", 'текст приклеен плюсом', 'text glued with plus'), ok: (R) => p6Glued(R) && !R.err },
        { t: L3("qizil xato yo'q", 'нет красных ошибок', 'no red errors'), ok: (R) => !!R.out.length && !R.err }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (p6Nums(R).length < 2) return C.t4.nums;
        if (p6Sum(R) == null) return R.out.some((o) => /\d{2,}/.test(o)) ? C.t4.glued : C.t4.sum;
        if (!p6Glued(R)) return C.t4.text;
        return null;
      },
      sample: ['let juice = 6;', 'let cake = 9;', lg('"' + pk(P6.total) + '" + (juice + cake)')],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Do'kon", 'Магазин', 'Shop'),
    say: L3("Salom! Do'konimda qilich 10 tanga, qalqon 5 tanga. Ikkalasi birga qancha bo'lishini JavaScript hisoblasin. Qani, ishga tushiring-chi!",
      'Привет! В моём магазине меч стоит 10 монет, щит — 5. Пусть JavaScript посчитает, сколько вместе. Запусти!',
      'Hi! In my shop a sword costs 10 coins and a shield costs 5. Let JavaScript work out the total. Run it!'),
    broke: L3("105?! Qilich bilan qalqon 105 tanga emas-ku!", '105?! Меч со щитом никак не 105 монет!', '105?! A sword and a shield can’t be 105 coins!'),
    done: L3("Sababi: qilichning narxi qo'shtirnoq ichida, ya'ni matn. Plyus matnga duch kelsa, qo'shmaydi, yopishtiradi: 10 va 5 yonma-yon turib qoldi. Ikkalasi son bo'lsa, plyus qo'shadi. To'rtta topshiriqda plyusni o'z joyida ishlatamiz.",
      'Всё дело в цене меча: она в кавычках, то есть текст. Плюс с текстом не складывает, а склеивает: 10 и 5 встали рядом. Если оба числа — плюс складывает. В четырёх заданиях научимся этим пользоваться.',
      'It’s the sword’s price: it’s in quotes, so it’s text. With text, plus doesn’t add, it glues: 10 and 5 just stood side by side. When both are numbers, plus adds. In four tasks we’ll put plus to work.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Plyus: qo'shish va yopishtirish", 'Плюс: сложить и склеить', 'Plus: add and glue')
  },
  t1: {
    eyebrow: L3("Savat", 'Корзина', 'Cart'),
    say: L3("Boshlaymiz! Bu yerda narxlar son, qo'shtirnoqsiz. console.log ichida qilich bilan qalqonni qo'shing: sonlarni o'zingiz yozmang, quti nomlarini ishlating.",
      'Начнём! Здесь цены — числа, без кавычек. В console.log сложи меч и щит: числа сам не пиши, используй имена коробок.',
      'Let’s start! Here the prices are numbers, without quotes. In console.log add the sword and the shield: don’t type the numbers, use the box names.'),
    ask: L3("sword va shield qutilarini qo'shing", 'Сложи sword и shield', 'Add sword and shield'),
    ok: L3("Zo'r! 15 tanga: ikkalasi son, plyus qo'shdi!", 'Отлично! 15 монет: оба числа, и плюс сложил!', 'Great! 15 coins: both are numbers, so plus added them!'),
    hints: [
      L3("Qutilarning nomlari nima? Ularni qavs ichida plyus bilan bog'lang.", 'Как называются коробки? Соедини их плюсом в скобках.', 'What are the boxes called? Join them with plus inside the brackets.'),
      L3("Qavs ichiga: sword, plyus, shield.", 'В скобки: sword, плюс, shield.', 'In the brackets: sword, plus, shield.'),
      L3("Namunada ikkita quti qo'shilyapti. Shunday yozing, faqat sword va shield bilan.", 'В образце складываются две коробки. Напиши так же, только с sword и shield.', 'In the example two boxes are added. Write the same, only with sword and shield.')
    ],
    comma: L3("Vergul ikkita qiymatni yonma-yon yozadi, lekin qo'shmaydi. Qo'shish uchun plyus kerak.", 'Запятая пишет два значения рядом, но не складывает. Чтобы сложить, нужен плюс.', 'A comma writes two values side by side, but doesn’t add them. To add, you need plus.'),
    byHand: L3("Javob to'g'ri, lekin son qo'lda yozilgan. Narxlar o'zgarsa, u eskirib qoladi: quti nomlarini qo'shing.", 'Ответ верный, но число написано руками. Если цены поменяются, оно устареет: складывай имена коробок.', 'The answer is right, but the number is typed by hand. If the prices change, it’ll be out of date: add the box names.'),
    no: L3("Konsolda hali 15 chiqmadi. Qavs ichida sword plyus shield turishi kerak.", 'В консоли пока не 15. В скобках должно быть sword плюс shield.', 'The console doesn’t show 15 yet. The brackets need sword plus shield.'),
    drill: L3("endi kamon bilan o'qni qo'shing", 'теперь сложи лук и стрелу', 'now add the bow and the arrow'),
    drillNo: L3("Hali 9 chiqmadi: bow plyus arrow.", 'Пока не 9: bow плюс arrow.', 'Not 9 yet: bow plus arrow.')
  },
  t2: {
    eyebrow: L3("Hamyon", 'Кошелёк', 'Wallet'),
    say: L3("Savat tayyor! Endi hamyon: konsolda «Tangalar: 15» chiqsin. Matn va son plyus bilan yopishadi. Bo'sh qatorga console.log yozing: qo'shtirnoqdagi matn, plyus va coins qutisi.",
      'Корзина готова! Теперь кошелёк: пусть в консоли будет «Монеты: 15». Текст и число склеивает плюс. Напиши в пустой строке console.log: текст в кавычках, плюс и коробка coins.',
      'The cart is done! Now the wallet: the console should say “Coins: 15”. Plus glues text and a number. Write a console.log on the empty line: text in quotes, plus and the coins box.'),
    ask: L3("«Tangalar: 15» chiqsin: matn + coins", 'Пусть выйдет «Монеты: 15»: текст + coins', 'Make it say “Coins: 15”: text + coins'),
    ok: L3("Ajoyib! Matn bilan son bir qatorga yopishdi!", 'Класс! Текст и число склеились в одну строку!', 'Awesome! The text and the number glued into one line!'),
    hints: [
      L3("«Kerak» degan joyga qarang: matn qismi qaysi, son qismi qaysi?", 'Посмотри на «Нужно»: где часть-текст, а где часть-число?', 'Look at “Expected”: which part is text and which part is the number?'),
      L3("Qo'shtirnoqda Tangalar, ikki nuqta va bitta bo'sh joy, keyin plyus va coins.", 'В кавычках «Монеты», двоеточие и пробел, потом плюс и coins.', 'In quotes: Coins, a colon and a space, then plus and coins.'),
      L3("Namunada daraja shunday yopishtirilgan. Siz tangalar bilan yozing.", 'В образце так приклеен уровень. Напиши то же с монетами.', 'In the example the level is glued this way. Write the same with coins.')
    ],
    comma: L3("Vergul matn bilan sonni yonma-yon yozdi, lekin bu topshiriqda ularni plyus bilan yopishtiramiz.", 'Запятая поставила текст и число рядом, но в этом задании их склеивает плюс.', 'The comma put the text and the number side by side, but in this task plus glues them.'),
    space: L3("Son matnga yopishib qoldi: ikki nuqtadan keyin, qo'shtirnoq ichida bo'sh joy qoldiring.", 'Число прилипло к тексту: оставь пробел после двоеточия внутри кавычек.', 'The number stuck to the text: leave a space after the colon, inside the quotes.'),
    quoted: L3("coins so'zi qo'shtirnoq ichida qoldi, shuning uchun u matn bo'lib chiqdi. Quti nomini qo'shtirnoqsiz yozing.", 'Слово coins осталось в кавычках и вышло текстом. Имя коробки пиши без кавычек.', 'The word coins stayed in quotes and came out as text. Write the box name without quotes.'),
    byHand: L3("15 qo'lda yozilgan. Quti nomini ishlating: coins.", '15 написано руками. Используй имя коробки: coins.', '15 is typed by hand. Use the box name: coins.'),
    no: L3("Konsolda hali «Tangalar: 15» chiqmadi. «Kerak» bilan solishtiring.", 'Пока нет «Монеты: 15». Сравни с «Нужно».', 'There’s no “Coins: 15” yet. Compare with “Expected”.'),
    drill: L3("endi «Daraja: 4» chiqsin", 'теперь пусть выйдет «Уровень: 4»', 'now make it say “Level: 4”'),
    drillNo: L3("Hali emas: matn, plyus va level qutisi.", 'Пока нет: текст, плюс и коробка level.', 'Not yet: text, plus and the level box.')
  },
  t3: {
    eyebrow: L3("Ta'mirlash", 'Починка', 'Repair'),
    say: L3("Ikkita sahifa tayyor! Bu yerda narx bilan soliq qo'shilishi kerak, konsol esa 105 deyapti. Xatoni topib, tuzating: 15 chiqsin.",
      'Две страницы готовы! Здесь цену и налог надо сложить, а консоль пишет 105. Найди ошибку и почини: должно выйти 15.',
      'Two pages done! Here the price and the tax should be added, but the console says 105. Find the error and fix it: it should be 15.'),
    ask: L3("105 emas, 15 chiqsin", 'Пусть будет не 105, а 15', 'Make it 15, not 105'),
    ok: L3("Mana bu ish! Narx son bo'ldi, plyus qo'shdi: 15!", 'Вот это да! Цена стала числом, плюс сложил: 15!', 'That’s it! The price became a number, and plus added: 15!'),
    hints: [
      L3("«Xotira»ga qarang: qaysi quti matn rangida?", 'Посмотри в «Память»: какая коробка цвета текста?', 'Look at Memory: which box is text-colored?'),
      L3("price qutisidagi 10 qo'shtirnoq ichida. Qo'shtirnoqlarni olib tashlang.", 'В коробке price 10 в кавычках. Убери кавычки.', 'In the price box, 10 is in quotes. Remove the quotes.'),
      L3("Namunada narx qo'shtirnoqsiz yozilgan. Xuddi shunday qiling.", 'В образце цена без кавычек. Сделай так же.', 'In the example the price has no quotes. Do the same.')
    ],
    still: L3("Hali 105: qaysidir quti hali matn. Qo'shtirnoqlarga qarang.", 'Всё ещё 105: какая-то коробка ещё текст. Посмотри на кавычки.', 'Still 105: one of the boxes is still text. Look at the quotes.'),
    byHand: L3("15 chiqdi, lekin price qutisi hali matn. Qo'shtirnoqni qutining o'zidan olib tashlang.", '15 вышло, но коробка price всё ещё текст. Убери кавычки у самой коробки.', '15 came out, but the price box is still text. Remove the quotes from the box itself.'),
    no: L3("Konsolda hali 15 chiqmadi.", 'В консоли пока не 15.', 'The console doesn’t show 15 yet.'),
    drill: L3("bu yerda ikkala son ham matn bo'lib qolibdi: 5 chiqsin", 'здесь оба числа стали текстом: пусть выйдет 5', 'both numbers turned into text here: make it 5'),
    drillNo: L3("Hali 5 emas: ikkala qutidan qo'shtirnoqlarni olib tashlang.", 'Пока не 5: убери кавычки у обеих коробок.', 'Not 5 yet: remove the quotes from both boxes.')
  },
  t4: {
    eyebrow: L3("Mening chekim", 'Мой чек', 'My receipt'),
    say: L3("Uchta topshiriq bajarildi! Endi o'z chekingiz: ikkita narxni sonli qutilarga soling, keyin konsolga «Jami» degan matn va ikkala narxning yig'indisini chiqaring. Yig'indini qavsga oling, aks holda plyus uni ham yopishtirib yuboradi.",
      'Три задания позади! Теперь твой чек: положи две цены в коробки-числа, потом выведи текст «Итого» и сумму двух цен. Сумму возьми в скобки, иначе плюс склеит и её.',
      'Three tasks done! Now your own receipt: put two prices in number boxes, then print the text “Total” and the sum of both prices. Put the sum in brackets, or plus will glue it too.'),
    ask: L3("O'z chekingizni yozing: matn + yig'indi", 'Напиши свой чек: текст + сумма', 'Write your receipt: text + sum'),
    ok: L3("Ura! Chek to'g'ri: matn yopishdi, narxlar qo'shildi!", 'Ура! Чек верный: текст приклеен, цены сложены!', 'Hooray! The receipt is right: text glued, prices added!'),
    hints: [
      L3("Avval ikkita quti: har birida narx, qo'shtirnoqsiz.", 'Сначала две коробки: в каждой цена, без кавычек.', 'First two boxes: each with a price, without quotes.'),
      L3("Keyin console.log: qo'shtirnoqda Jami, plyus, qavs ichida birinchi plyus ikkinchi.", 'Потом console.log: в кавычках «Итого», плюс, в скобках первая плюс вторая.', 'Then console.log: “Total” in quotes, plus, and in brackets the first plus the second.'),
      L3("Namunani o'z narsalaringiz bilan yozing.", 'Напиши образец со своими покупками.', 'Write the example with your own items.')
    ],
    nums: L3("Hali ikkita sonli quti yo'q: narxlarni qo'shtirnoqsiz qutilarga soling.", 'Пока нет двух коробок с числами: положи цены в коробки без кавычек.', 'There aren’t two number boxes yet: put the prices in boxes without quotes.'),
    glued: L3("Narxlar yopishib qoldi: yig'indini qavsga oling, shunda avval qo'shiladi.", 'Цены склеились: возьми сумму в скобки, тогда она сначала посчитается.', 'The prices got glued: put the sum in brackets so it’s added first.'),
    sum: L3("Konsolda narxlar yig'indisi hali yo'q: ikkala qutini plyus bilan qo'shing.", 'В консоли пока нет суммы цен: сложи обе коробки плюсом.', 'The console doesn’t show the sum yet: add both boxes with plus.'),
    text: L3("Yig'indi bor! Endi unga matnni plyus bilan yopishtiring, masalan, Jami.", 'Сумма есть! Теперь приклей к ней текст плюсом, например «Итого».', 'The sum is there! Now glue text to it with plus, like “Total”.'),
    no: L3("Chek hali tayyor emas: ro'yxatga qarang.", 'Чек пока не готов: посмотри на список.', 'The receipt isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Do'kon endi to'g'ri hisoblaydi, plyusning siri ham ochildi!", 'Магазин теперь считает правильно, а секрет плюса раскрыт!', 'The shop counts correctly now, and plus’s secret is out!') },
      { k: 'a', text: L3("Ikkala tomon son bo'lsa, plyus qo'shadi.", 'Если с обеих сторон числа, плюс складывает.', 'If both sides are numbers, plus adds.') },
      { k: 'b', text: L3("Bir tomonda matn bo'lsa, plyus yopishtiradi.", 'Если с одной стороны текст, плюс склеивает.', 'If one side is text, plus glues.') },
      { k: 'c', text: L3("Qo'shtirnoqdagi son matn bo'ladi: 10 plyus 5 o'rniga 105 chiqadi.", 'Число в кавычках — это текст: вместо 15 выйдет 105.', 'A number in quotes is text: you get 105 instead of 15.') },
      { k: null, text: L3("Keyingi darsda boshqa amallar: ayirish, ko'paytirish, bo'lish va ularning tartibi. Ko'rishguncha!", 'На следующем уроке — другие действия: минус, умножить, разделить и их порядок. До встречи!', 'Next lesson: other operations, minus, times, divide, and their order. See you!') }
    ],
    roles: {
      a: L3("son + son = qo'shadi", 'число + число = складывает', 'number + number = adds'),
      b: L3("matn + son = yopishtiradi", 'текст + число = склеивает', 'text + number = glues'),
      c: L3('"10" + 5 = 105', '"10" + 5 = 105', '"10" + 5 = 105')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
