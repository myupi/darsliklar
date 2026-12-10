// =============================================================================
// ===== ПРАКТИКА 16 · «Kodining sumkasi» · к теме 16 «Массивы и индексы» =====
// ЗАМЫСЕЛ (09.12.2026). Коди достаёт «первую» вещь — а выходит вторая: индексы с нуля. Ученик: индекс третьей вещи
// в рамке → массив целиком в рамке (порядок, квадратные скобки, кавычки) → почини номера с единицы (скрытый прогон
// с другой сумкой: текст руками не пройдёт) → своя сумка: массив из трёх и больше, первая вещь через [0] и ещё одна.
// =============================================================================
const META = {
  lessonId: 'javascript-09p1-massivy',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "16-amaliyot. Kodining sumkasi", ru: 'Практика 16. Сумка Коди', en: 'Practice 16. Kodi’s bag' }
};
const P16 = {
  sword: L3("qilich", 'меч', 'sword'),
  shield: L3("qalqon", 'щит', 'shield'),
  key: L3("kalit", 'ключ', 'key'),
  apple: L3("olma", 'яблоко', 'apple'),
  map: L3("xarita", 'карта', 'map'),
  bread: L3("non", 'хлеб', 'bread'),
  water: L3("suv", 'вода', 'water'),
  first: L3("Birinchi: ", 'Первая: ', 'First: ')
};
const q = (s) => '"' + s + '"';
const arr = (pk, list) => '[' + list.map((x) => q(pk(x))).join(', ') + ']';

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("length va oxirgi narsa", 'length и последний элемент', 'length and the last item'),
  tabs: [
    { ico: 'key', c: '#F59E0B', name: L3("Kalit", 'Ключ', 'Key') },
    { ico: 'save', c: '#0FA38E', name: L3("Yangi sumka", 'Новая сумка', 'New bag') },
    { ico: 'doc', c: '#7C5CFA', name: L3("Ro'yxat", 'Список', 'List') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening sumkam", 'Моя сумка', 'My bag') }
  ],
  hook: { code: (pk) => ['let inv = ' + arr(pk, [P16.sword, P16.shield, P16.key]) + ';', 'console.log("' + pk(P16.first) + '" + inv[1]);'] },
  ownDefault: (pk) => ['let bag = ' + arr(pk, [P16.apple, P16.map, P16.water]) + ';', 'console.log(bag[0]);', 'console.log(bag[2]);'].join('\n'),
  tasks: [
    // З1 · индекс третьей вещи (ключ) в рамке.
    (pk) => {
      const code = (v) => ['let inv = ' + arr(pk, [P16.sword, P16.shield, P16.key]) + ';', 'console.log(inv[' + v + ']);'].join('\n');
      return jpTask(1, {
        kind: 'slot-index', code0: code(''), answer: code('2'), ph: L3("indeks", 'индекс', 'index'),
        want: [pk(P16.key)],
        goal: (R) => (jpSame(R, [pk(P16.key)]) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const o = String(R.out[0] || '');
          if (o === 'undefined') return C.t1.fromOne;
          if (o === pk(P16.shield)) return C.t1.second;
          if (o === pk(P16.sword)) return C.t1.zero;
          return C.t1.no;
        },
        sample: ['console.log(inv[2]);'],
        drill: (() => {
          const dc = (v) => ['let fruits = ' + arr(pk, [P16.apple, P16.bread, P16.water]) + ';', 'console.log(fruits[' + v + ']);'].join('\n');
          return { code0: dc(''), answer: dc('1'), want: [pk(P16.bread)], goal: (R) => (jpSame(R, [pk(P16.bread)]) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · массив целиком в рамке: olma, kalit, xarita — по порядку.
    (pk) => {
      const code = (v) => ['let bag = ' + v + ';', 'console.log(bag[0]);', 'console.log(bag[2]);'].join('\n');
      const list = arr(pk, [P16.apple, P16.key, P16.map]);
      return jpTask(2, {
        kind: 'slot-array', code0: code(''), answer: code(list), ph: L3("massiv", 'массив', 'array'),
        want: [pk(P16.apple), pk(P16.map)],
        goal: (R) => { const v = R.val('bag'); return Array.isArray(v) && v.length === 3 && v[0] === pk(P16.apple) && v[1] === pk(P16.key) && v[2] === pk(P16.map) && jpSame(R, [pk(P16.apple), pk(P16.map)]) ? null : false; },
        why: (R) => {
          const s = jpQuotes(R.code).split('\n')[0];
          if (/=\s*\{/.test(s)) return C.t2.curly;
          if (/=\s*\(/.test(s)) return C.t2.round;
          if (!/\[/.test(s)) return C.t2.noBr;
          if (R.err) return null;
          const v = R.val('bag');
          if (Array.isArray(v) && v.length === 1 && /,/.test(String(v[0]))) return C.t2.oneStr;
          if (Array.isArray(v) && v.length !== 3) return C.t2.count;
          if (Array.isArray(v)) return C.t2.order;
          return C.t2.no;
        },
        sample: ['let bag = ' + list + ';'],
        drill: (() => {
          const dc = (v) => ['let team = ' + v + ';', 'console.log(team[1]);'].join('\n');
          const l = '["Ali", "Lola", "Sardor"]';
          return { code0: dc(''), answer: dc(l), want: ['Lola'],
            goal: (R) => { const v = R.val('team'); return Array.isArray(v) && v.length === 3 && jpSame(R, ['Lola']) ? null : C.t2.drillNo; } };
        })()
      });
    },
    // З3 · почини номера с единицы: 1-, 2-, 3- вещь. Скрытый прогон с другой сумкой.
    (pk) => {
      const L0 = 'let inv = ' + arr(pk, [P16.sword, P16.shield, P16.key]) + ';';
      const lines = (a, b, c) => [L0, 'console.log("1: " + inv[' + a + ']);', 'console.log("2: " + inv[' + b + ']);', 'console.log("3: " + inv[' + c + ']);'].join('\n');
      const want = ['1: ' + pk(P16.sword), '2: ' + pk(P16.shield), '3: ' + pk(P16.key)];
      const other = [[L0, 'let inv = ' + arr(pk, [P16.bread, P16.water, P16.apple]) + ';']];
      return jpTask(3, {
        kind: 'fix-index', show0: true, code0: lines(1, 2, 3), answer: lines(0, 1, 2), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with(other), ['1: ' + pk(P16.bread), '2: ' + pk(P16.water), '3: ' + pk(P16.apple)]) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (jpSame(R, want)) return C.t3.byHand;
          if (/undefined/.test(R.out.join(' '))) return C.t3.ghost;
          return C.t3.no;
        },
        sample: ['console.log("1: " + inv[0]);', 'console.log("2: " + inv[1]);', 'console.log("3: " + inv[2]);'],
        drill: (() => {
          const D = 'let lv = [10, 20, 30];';
          return { show0: true, code0: [D, 'console.log("' + pk(P16.first) + '" + lv[1]);'].join('\n'), answer: [D, 'console.log("' + pk(P16.first) + '" + lv[0]);'].join('\n'),
            want: [pk(P16.first) + '10'], goal: (R) => (jpSame(R, [pk(P16.first) + '10']) && jpSame(R.with([[D, 'let lv = [7, 8, 9];']]), [pk(P16.first) + '7']) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя сумка: массив из трёх и больше, первая вещь через [0], ещё одна по индексу, без undefined.
    (pk, store) => jpTask(4, {
      kind: 'own-array', big: true, code0: '', answer: PR.ownDefault(pk),
      list: [
        { t: L3("massiv: kamida 3 ta narsa", 'массив: не меньше 3 вещей', 'an array with at least 3 items'), ok: (R) => !R.err && jpMemOf(R).some((b) => Array.isArray(b.val) && b.val.length >= 3) },
        { t: L3("birinchi narsa: [0]", 'первая вещь: [0]', 'the first item: [0]'), ok: (R) => !R.err && /\w\s*\[\s*0\s*\]/.test(R.src) },
        { t: L3("yana bitta narsa indeks bilan", 'ещё одна вещь по индексу', 'one more item by index'), ok: (R) => !R.err && /\w\s*\[\s*[1-9]\d*\s*\]/.test(R.src) },
        { t: L3("konsolda narsalar, undefined yo'q", 'в консоли вещи, без undefined', 'items in the console, no undefined'), ok: (R) => !R.err && R.out.length >= 2 && !/undefined/.test(R.out.join(' ')) }
      ],
      goal: (R) => {
        if (R.err) return false;
        const box = jpMemOf(R).find((b) => Array.isArray(b.val));
        if (!box) return C.t4.noArr;
        if (box.val.length < 3) return C.t4.few;
        if (!/\w\s*\[\s*0\s*\]/.test(R.src)) return C.t4.noZero;
        if (!/\w\s*\[\s*[1-9]\d*\s*\]/.test(R.src)) return C.t4.noOther;
        if (/undefined/.test(R.out.join(' '))) return C.t4.ghost;
        if (R.out.length < 2) return C.t4.silent;
        return null;
      },
      sample: ['let bag = ["...", "...", "..."];', 'console.log(bag[0]);', 'console.log(bag[2]);'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Sumka", 'Сумка', 'Bag'),
    say: L3("Salom! Sumkamda uchta narsa: qilich, qalqon, kalit. Hammasi bitta massivda. Men birinchi narsani olaman: inv, birinchi raqam. Qani, ishga tushiring!",
      'Привет! В моей сумке три вещи: меч, щит, ключ. Все в одном массиве. Беру первую вещь: inv, номер один. Запусти!',
      'Hi! My bag has three things: a sword, a shield, a key. All in one array. I’m taking the first item: inv, number one. Run it!'),
    broke: L3("Qalqon?! Men qilichni olmoqchi edim!", 'Щит?! Я же хотел меч!', 'A shield?! I wanted the sword!'),
    done: L3("Sirini bildim. Massiv, ya'ni bitta qutidagi narsalar ro'yxati, har bir narsaga raqam beradi: indeks. Indeks noldan boshlanadi! Qilich nolinchi, qalqon birinchi, kalit ikkinchi. Raqam kvadrat qavsga yoziladi. To'rtta topshiriqda sumka bilan ishlaymiz.",
      'Понял секрет. Массив, то есть список вещей в одной коробке, даёт каждой вещи номер — индекс. Индекс начинается с нуля! Меч нулевой, щит первый, ключ второй. Номер пишут в квадратных скобках. В четырёх заданиях поработаем с сумкой.',
      'I’ve got the secret. An array, that is a list of things in one box, gives each item a number: an index. The index starts at zero! The sword is zero, the shield is one, the key is two. The number goes in square brackets. In four tasks we’ll work with the bag.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Sumka bilan ishlaymiz", 'Поработаем с сумкой', 'Let’s work with the bag')
  },
  t1: {
    eyebrow: L3("Kalit", 'Ключ', 'Key'),
    say: L3("Boshlaymiz! Eshikni ochish uchun kalit kerak. U sumkada uchinchi turibdi. Ramkaga kalitning indeksini yozing: esingizda bo'lsin, sanash noldan.",
      'Начнём! Чтобы открыть дверь, нужен ключ. В сумке он третий. Впиши в рамку индекс ключа: помни, счёт с нуля.',
      'Let’s start! We need the key to open the door. It’s third in the bag. Type the key’s index in the box: remember, counting starts at zero.'),
    ask: L3("Ramkaga kalitning indeksini yozing", 'Впиши в рамку индекс ключа', 'Type the key’s index in the box'),
    ok: L3("Zo'r! Uchinchi narsa, indeksi ikki: kalit!", 'Отлично! Третья вещь, индекс два: ключ!', 'Great! The third item, index two: the key!'),
    hints: [
      L3("Narsalarni noldan sanang: qilich nol, qalqon...?", 'Считай вещи с нуля: меч — ноль, щит...?', 'Count the items from zero: the sword is zero, the shield...?'),
      L3("Qilich nol, qalqon bir, kalit ikki. Ramkaga 2 yozing.", 'Меч — 0, щит — 1, ключ — 2. Впиши 2.', 'Sword 0, shield 1, key 2. Type 2.'),
      L3("Namunada ramkadagi son ko'rinib turibdi.", 'В образце видно число в рамке.', 'The example shows the number in the box.')
    ],
    fromOne: L3("undefined chiqdi: bu raqamda narsa yo'q, sumka tashqarisi. Siz birdan sanadingiz, sanash esa noldan.", 'Вышло undefined: под этим номером ничего нет, это за краем сумки. Ты считал с единицы, а счёт с нуля.', 'undefined came out: there’s nothing at that number, it’s past the end of the bag. You counted from one, but counting starts at zero.'),
    second: L3("Bu qalqon: uning indeksi bir. Kalit undan keyin turibdi.", 'Это щит: его индекс один. Ключ стоит после него.', 'That’s the shield: its index is one. The key comes after it.'),
    zero: L3("Bu qilich, nolinchi narsa. Kalit uchinchi turibdi.", 'Это меч, нулевая вещь. Ключ стоит третьим.', 'That’s the sword, item zero. The key is third.'),
    no: L3("Hali kalit chiqmadi: indeksni tekshiring.", 'Ключ пока не вышел: проверь индекс.', 'The key hasn’t come out yet: check the index.'),
    drill: L3("ikkinchi narsani oling: non", 'возьми вторую вещь: хлеб', 'take the second item: bread'),
    drillNo: L3("Hali emas: ikkinchi narsaning indeksi bir.", 'Пока нет: у второй вещи индекс один.', 'Not yet: the second item’s index is one.')
  },
  t2: {
    eyebrow: L3("Yangi sumka", 'Новая сумка', 'New bag'),
    say: L3("Kalit topildi! Endi yangi sumka yig'amiz: olma, kalit, xarita, aynan shu tartibda. Ramkaga massivni to'liq yozing: kvadrat qavs, matnlar qo'shtirnoqda, orasida vergul.",
      'Ключ нашёлся! Теперь соберём новую сумку: яблоко, ключ, карта — именно в таком порядке. Впиши массив в рамку целиком: квадратные скобки, текст в кавычках, между ними запятые.',
      'Found the key! Now let’s pack a new bag: an apple, a key, a map, in exactly that order. Type the whole array in the box: square brackets, text in quotes, commas between.'),
    ask: L3("Ramkaga massivni yozing", 'Впиши массив в рамку', 'Type the array in the box'),
    ok: L3("Ajoyib! Nolinchi olma, ikkinchi xarita!", 'Класс! Нулевое — яблоко, второе — карта!', 'Awesome! Item zero is the apple, item two is the map!'),
    hints: [
      L3("Massiv kvadrat qavsda turadi. Ichida uchta matn.", 'Массив стоит в квадратных скобках. Внутри три текста.', 'An array sits in square brackets. Three texts inside.'),
      L3("Ochuvchi kvadrat qavs, qo'shtirnoqda olma, vergul, kalit, vergul, xarita, yopuvchi qavs.", 'Открывающая квадратная скобка, в кавычках яблоко, запятая, ключ, запятая, карта, закрывающая скобка.', 'An opening square bracket, apple in quotes, a comma, key, a comma, map, a closing bracket.'),
      L3("Namunada massiv to'liq yozilgan.", 'В образце массив целиком.', 'The example shows the whole array.')
    ],
    curly: L3("Bu jingalak qavs. Massiv kvadrat qavsda bo'ladi.", 'Это фигурные скобки. Массив пишут в квадратных.', 'Those are curly braces. An array uses square brackets.'),
    round: L3("Bu oddiy qavs. Massiv kvadrat qavsda bo'ladi.", 'Это круглые скобки. Массив пишут в квадратных.', 'Those are round brackets. An array uses square brackets.'),
    noBr: L3("Kvadrat qavslar yo'q: ularsiz massiv bo'lmaydi.", 'Нет квадратных скобок: без них массива не будет.', 'There are no square brackets: without them there’s no array.'),
    oneStr: L3("Hammasi bitta qo'shtirnoq ichida qoldi: bu bitta uzun matn. Har bir narsa o'z qo'shtirnog'ida bo'lsin.", 'Всё оказалось в одних кавычках: это один длинный текст. У каждой вещи — свои кавычки.', 'Everything ended up in one pair of quotes: that’s one long text. Each item needs its own quotes.'),
    count: L3("Sumkada uchta narsa bo'lishi kerak: olma, kalit, xarita.", 'В сумке должно быть три вещи: яблоко, ключ, карта.', 'The bag should have three items: an apple, a key, a map.'),
    order: L3("Narsalar bor, lekin tartib boshqa: olma, kalit, xarita.", 'Вещи есть, но порядок не тот: яблоко, ключ, карта.', 'The items are there, but the order is off: apple, key, map.'),
    no: L3("Hali emas: konsolda olma va xarita chiqsin.", 'Пока нет: в консоли должны быть яблоко и карта.', 'Not yet: the console should show the apple and the map.'),
    drill: L3("jamoani yozing: Ali, Lola, Sardor", 'запиши команду: Ali, Lola, Sardor', 'write the team: Ali, Lola, Sardor'),
    drillNo: L3("Hali emas: kvadrat qavsda uchta ism, har biri qo'shtirnoqda.", 'Пока нет: в квадратных скобках три имени, каждое в кавычках.', 'Not yet: three names in square brackets, each in quotes.')
  },
  t3: {
    eyebrow: L3("Ro'yxat", 'Список', 'List'),
    say: L3("Ikkita sahifa tayyor! Endi sumka ro'yxatini chiqaraman, lekin narsalar siljib ketdi, oxirida undefined. Indekslarni tuzating. Men kodni boshqa sumka bilan ham sinayman.",
      'Две страницы готовы! Вывожу список сумки, но вещи съехали, а в конце undefined. Почини индексы. Я проверю код и с другой сумкой.',
      'Two pages done! I’m printing the bag list, but the items shifted and there’s an undefined at the end. Fix the indexes. I’ll test the code with another bag too.'),
    ask: L3("Indekslarni tuzating", 'Почини индексы', 'Fix the indexes'),
    ok: L3("Mana bu ish! Har bir narsa o'z joyida!", 'Вот это да! Каждая вещь на своём месте!', 'That’s it! Every item is in its place!'),
    hints: [
      L3("Kvadrat qavslardagi sonlarga qarang. Birinchi narsaning indeksi nechchi?", 'Посмотри на числа в квадратных скобках. Какой индекс у первой вещи?', 'Look at the numbers in square brackets. What’s the first item’s index?'),
      L3("Har bir indeksni bittaga kamaytiring: 0, 1, 2. Matndagi 1, 2, 3 qolsin.", 'Уменьши каждый индекс на один: 0, 1, 2. Числа 1, 2, 3 в тексте оставь.', 'Make each index one smaller: 0, 1, 2. Leave the 1, 2, 3 in the text.'),
      L3("Namunada uchala qator bor.", 'В образце все три строки.', 'The example has all three lines.')
    ],
    ghost: L3("Hali undefined bor: indeks sumka tashqarisiga chiqib ketdi. Sanash noldan.", 'Ещё есть undefined: индекс вышел за край сумки. Счёт с нуля.', 'There’s still an undefined: an index went past the end of the bag. Counting starts at zero.'),
    byHand: L3("Bu sumkada to'g'ri, lekin boshqa sumkada narsalar o'zgarmadi: nomlar qo'lda yozilgan. Narsalarni inv dan indeks bilan oling.", 'С этой сумкой верно, но с другой вещи не поменялись: названия написаны вручную. Бери вещи из inv по индексу.', 'Right with this bag, but with another bag the items didn’t change: the names were typed by hand. Take the items from inv by index.'),
    no: L3("Hali emas: qilich, qalqon, kalit tartibda chiqsin.", 'Пока нет: должны выйти меч, щит, ключ по порядку.', 'Not yet: the sword, shield and key should come out in order.'),
    drill: L3("birinchi daraja chiqsin", 'пусть выйдет первый уровень', 'show the first level'),
    drillNo: L3("Hali emas: birinchi sonning indeksi nol.", 'Пока нет: у первого числа индекс ноль.', 'Not yet: the first number’s index is zero.')
  },
  t4: {
    eyebrow: L3("Mening sumkam", 'Моя сумка', 'My bag'),
    say: L3("Ro'yxat tayyor! Endi o'z sumkangizni yig'ing: kamida uchta narsali massiv. Birinchi narsani nol indeksi bilan chiqaring, yana bittasini boshqa indeks bilan.",
      'Список готов! Теперь собери свою сумку: массив хотя бы из трёх вещей. Выведи первую вещь по индексу ноль и ещё одну по другому индексу.',
      'The list is done! Now pack your own bag: an array of at least three items. Print the first item with index zero and one more with another index.'),
    ask: L3("O'z sumkangizni yozing", 'Напиши свою сумку', 'Write your own bag'),
    ok: L3("Ura! Sumkangiz tayyor, narsalar o'z raqami bilan!", 'Ура! Сумка готова, у каждой вещи свой номер!', 'Hooray! Your bag is ready, every item has its number!'),
    hints: [
      L3("Sumkada nima bo'ladi? Uchta narsa o'ylang.", 'Что будет в сумке? Придумай три вещи.', 'What will be in the bag? Think of three items.'),
      L3("let, nom, kvadrat qavsda narsalar. Keyin console.log, nom va kvadrat qavsda nol.", 'let, имя, вещи в квадратных скобках. Потом console.log, имя и ноль в квадратных скобках.', 'let, a name, items in square brackets. Then console.log, the name and zero in square brackets.'),
      L3("Namunani o'z narsalaringiz bilan yozing.", 'Напиши образец со своими вещами.', 'Write the example with your own items.')
    ],
    noArr: L3("Hali massiv yo'q: let, nom va kvadrat qavslar bilan boshlang.", 'Массива пока нет: начни с let, имени и квадратных скобок.', 'There’s no array yet: start with let, a name and square brackets.'),
    few: L3("Sumkada kamida uchta narsa bo'lsin.", 'В сумке должно быть хотя бы три вещи.', 'The bag needs at least three items.'),
    noZero: L3("Birinchi narsani nol indeksi bilan chiqaring.", 'Выведи первую вещь по индексу ноль.', 'Print the first item with index zero.'),
    noOther: L3("Yana bitta narsani boshqa indeks bilan chiqaring.", 'Выведи ещё одну вещь по другому индексу.', 'Print one more item with another index.'),
    ghost: L3("Konsolda undefined: bu indeksda narsa yo'q. Sanash noldan.", 'В консоли undefined: под этим индексом ничего нет. Счёт с нуля.', 'There’s an undefined in the console: nothing is at that index. Counting starts at zero.'),
    silent: L3("Narsalarni console.log bilan chiqaring.", 'Выведи вещи через console.log.', 'Print the items with console.log.'),
    no: L3("Sumka hali tayyor emas: ro'yxatga qarang.", 'Сумка пока не готова: посмотри на список.', 'The bag isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Sumkada endi tartib bor!", 'В сумке теперь порядок!', 'The bag is in order now!') },
      { k: 'a', text: L3("Massiv ko'p narsani bitta qutida saqlaydi: kvadrat qavsda, vergul bilan.", 'Массив хранит много вещей в одной коробке: в квадратных скобках, через запятую.', 'An array keeps many things in one box: in square brackets, with commas.') },
      { k: 'b', text: L3("Har bir narsaning indeksi bor va u noldan boshlanadi.", 'У каждой вещи есть индекс, и он начинается с нуля.', 'Each item has an index, and it starts at zero.') },
      { k: 'c', text: L3("Narsa yo'q indeks undefined beradi.", 'Индекс, где ничего нет, даёт undefined.', 'An index with nothing there gives undefined.') },
      { k: null, text: L3("Keyingi darsda sumkada nechta narsa borligini va oxirgisini topamiz. Ko'rishguncha!", 'На следующем уроке узнаем, сколько вещей в сумке, и найдём последнюю. До встречи!', 'Next lesson we’ll find out how many things are in the bag and get the last one. See you!') }
    ],
    roles: {
      a: L3("massiv — [ , , ]", 'массив — [ , , ]', 'array — [ , , ]'),
      b: L3("indeks noldan", 'индекс с нуля', 'index from zero'),
      c: L3("yo'q — undefined", 'нет — undefined', 'missing — undefined')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
