// =============================================================================
// ===== ПРАКТИКА 35 · «Do'kondan qidiruv» · к теме 35 «Поиск: find» =====
// ЗАМЫСЕЛ (10.12.2026). Коди ищет в лавке дешёвую вещь, но в функции-проверке нет return — find отдаёт undefined, и res.name
// краснеет. Ученик: find в рамке (скрытая лавка) → условие проверки «дешевле 50» (рамка; скрытая лавка с ценой ровно 50) →
// почини чтение res.name, когда ничего не нашлось: if (res) и «Topilmadi» (доп. — нет return) → свой поиск: первый игрок
// с очками от 100 или «Hech kim» (скрытые команды: никого; ровно 100).
// =============================================================================
const META = {
  lessonId: 'javascript-20p1-poisk-i-filtraciya',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "35-amaliyot. Do'kondan qidiruv", ru: 'Практика 35. Поиск в лавке', en: 'Practice 35. Searching the shop' }
};
const P35 = {
  sword: L3("qilich", 'меч', 'sword'),
  shield: L3("qalqon", 'щит', 'shield'),
  key: L3("kalit", 'ключ', 'key'),
  wand: L3("sehrli tayoq", 'волшебная палочка', 'magic wand'),
  none: L3("Topilmadi", 'Не найдено', 'Not found'),
  first: L3("Birinchi: ", 'Первый: ', 'First: '),
  nobody: L3("Hech kim", 'Никто', 'Nobody')
};
const it = (pk, n, p) => '{ name: "' + pk(n) + '", price: ' + p + ' }';
const SHOP = (pk, a) => ['let shop = ['].concat(a.map((x, i) => '  ' + it(pk, x[0], x[1]) + (i < a.length - 1 ? ',' : '')), ['];']);
const A0 = [[P35.sword, 80], [P35.shield, 40], [P35.key, 30]];
const swap = (pk, a, b) => [[SHOP(pk, a).join('\n'), SHOP(pk, b).join('\n')]];
const CHEAP = (cond) => ['function cheap(item) {', '  return ' + cond + ';', '}'];
const T0 = ['let team = [', '  { name: "Ali", score: 70 },', '  { name: "Lola", score: 120 },', '  { name: "Sardor", score: 150 }', '];'];

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Saralash: filter", 'Фильтрация: filter', 'Filtering: filter'),
  tabs: [
    { ico: 'cart', c: '#7C5CFA', name: L3("find", 'find', 'find') },
    { ico: 'coin', c: '#F59E0B', name: L3("Shart", 'Условие', 'Condition') },
    { ico: 'key', c: '#0FA38E', name: L3("Topilmadi", 'Не найдено', 'Not found') },
    { ico: 'star', c: '#FA4F28', name: L3("Birinchi", 'Первый', 'First') }
  ],
  hook: { code: (pk) => SHOP(pk, A0).concat(['function cheap(item) {', '  item.price < 50;', '}', 'let res = shop.find(cheap);', 'console.log(res.name);']) },
  ownPre: () => T0,
  ownDefault: (pk) => ['function strong(p) {', '  return p.score >= 100;', '}', 'let res = team.find(strong);', 'if (res) {', '  console.log("' + pk(P35.first) + '" + res.name);', '} else {', '  console.log("' + pk(P35.nobody) + '");', '}'].join('\n'),
  tasks: [
    // З1 · find в рамке. Скрытая лавка: первый дешёвый — другой.
    (pk) => {
      const code = (v) => SHOP(pk, A0).concat(CHEAP('item.price < 50'), ['let res = shop.' + v + '(cheap);', 'console.log(res.name);']).join('\n');
      const B = [[P35.key, 10], [P35.sword, 90], [P35.shield, 20]];
      return jpTask(1, {
        kind: 'slot-find', code0: code(''), answer: code('find'), ph: L3("buyruq", 'команда', 'command'), want: [pk(P35.shield)],
        goal: (R) => (jpSame(R, [pk(P35.shield)]) && jpSame(R.with(swap(pk, A0, B)), [pk(P35.key)]) ? null : false),
        why: (R) => {
          if (R.err && /shop\.(Find|search)\b/.test(R.src)) return C.t1.caseE;
          if (R.err) return null;
          if (R.out[0] === 'undefined') return /shop\.filter/.test(R.src) ? C.t1.filter : C.t1.no;
          return C.t1.no;
        },
        sample: ['let res = shop.find(cheap);'],
        drill: (() => {
          const dc = (v) => SHOP(pk, A0).concat(CHEAP('item.' + v + ' < 50'), ['let res = shop.find(cheap);', 'console.log(res.name);']).join('\n');
          return { code0: dc(''), answer: dc('price'), want: [pk(P35.shield)],
            goal: (R) => (jpSame(R, [pk(P35.shield)]) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · условие «дешевле 50» целиком. Скрытая лавка: первая вещь стоит ровно 50.
    (pk) => {
      const code = (v) => SHOP(pk, A0).concat(CHEAP(v), ['let res = shop.find(cheap);', 'console.log(res.name);']).join('\n');
      const B = [[P35.sword, 50], [P35.key, 49], [P35.shield, 10]];
      return jpTask(2, {
        kind: 'slot-cond', code0: code(''), answer: code('item.price < 50'), ph: L3("shart", 'условие', 'condition'), want: [pk(P35.shield)],
        goal: (R) => (jpSame(R, [pk(P35.shield)]) && jpSame(R.with(swap(pk, A0, B)), [pk(P35.key)]) ? null : false),
        why: (R) => {
          if (R.err && /Cannot read properties of undefined/.test(R.err.text)) return C.t2.never;
          if (R.err) return null;
          if (R.out[0] === pk(P35.sword)) return C.t2.always;
          if (jpSame(R, [pk(P35.shield)])) return R.with(swap(pk, A0, B)).out[0] === pk(P35.sword) ? C.t2.edge : C.t2.byHand;
          return C.t2.no;
        },
        sample: ['  return item.price < 50;'],
        drill: (() => {
          const dc = (v) => SHOP(pk, A0).concat(['function isKey(item) {', '  return item.name === ' + v + ';', '}', 'let res = shop.find(isKey);', 'console.log(res.price);']).join('\n');
          return { code0: dc(''), answer: dc('"' + pk(P35.key) + '"'), want: ['30'],
            goal: (R) => (jpSame(R, ['30']) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · ничего не нашлось: res — undefined, res.name краснеет. Нужны if (res) и «Topilmadi».
    (pk) => {
      const head = SHOP(pk, A0).concat(['function isWand(item) {', '  return item.name === "' + pk(P35.wand) + '";', '}', 'let res = shop.find(isWand);']);
      const want = [pk(P35.none)];
      const has = [[it(pk, P35.key, 30), it(pk, P35.wand, 30)]];
      return jpTask(3, {
        kind: 'fix-find-undef', show0: true, code0: head.concat(['console.log(res.name);']).join('\n'),
        answer: head.concat(['if (res) {', '  console.log(res.name);', '} else {', '  console.log("' + pk(P35.none) + '");', '}']).join('\n'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with(has), [pk(P35.wand)]) ? null : false),
        why: (R) => {
          if (R.err && /Cannot read properties of undefined/.test(R.err.text)) return C.t3.undef;
          if (R.err) return null;
          if (jpSame(R, want)) return C.t3.always;
          if (R.out[0] === 'undefined') return C.t3.print;
          return C.t3.no;
        },
        sample: ['if (res) {', '  console.log(res.name);', '} else {', '  console.log("' + pk(P35.none) + '");', '}'],
        drill: (() => {
          const dc = (x) => SHOP(pk, A0).concat(['function cheap(item) {', '  ' + x + 'item.price < 50;', '}', 'let res = shop.find(cheap);', 'console.log(res.name);']).join('\n');
          return { show0: true, code0: dc(''), answer: dc('return '), want: [pk(P35.shield)],
            goal: (R) => (jpSame(R, [pk(P35.shield)]) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · первый игрок с очками от 100 или «Hech kim». Скрытые команды: никого; ровно 100 у первого.
    (pk, store) => {
      const want = [pk(P35.first) + 'Lola'];
      const t1 = [['score: 120', 'score: 90'], ['score: 150', 'score: 20']];
      const t2 = [['score: 70', 'score: 100']];
      return jpTask(4, {
        kind: 'own-find', big: true, pre: T0, code0: '', answer: PR.ownDefault(pk), want,
        list: [
          { t: L3("find bilan", 'через find', 'with find'), ok: (R) => !R.err && /\.find\(\s*\w+\s*\)/.test(R.src) },
          { t: L3("birinchi kuchli o'yinchi chiqdi", 'вышел первый сильный игрок', 'the first strong player printed'), ok: (R) => jpSame(R, want) },
          { t: L3("100 ochko ham hisoblanadi", '100 очков тоже считаются', '100 points count too'), ok: (R) => jpSame(R.with(t2), [pk(P35.first) + 'Ali']) },
          { t: L3("hech kim bo'lmasa: «Hech kim»", 'если никого: «Никто»', 'if nobody: “Nobody”'), ok: (R) => jpSame(R.with(t1), [pk(P35.nobody)]) }
        ],
        goal: (R) => {
          if (R.err) return /Cannot read properties of undefined/.test(R.err.text) ? C.t3.undef : false;
          if (!/\.find\(/.test(R.src)) return C.t4.noFind;
          if (R.out[0] === pk(P35.first) + 'undefined' || R.out[0] === 'undefined') return C.t4.noReturn;
          if (R.out[0] === pk(P35.nobody)) return /return/.test(R.src) ? C.t4.noLine : C.t4.noReturn;
          if (R.out[0] === pk(P35.first) + 'Sardor') return C.t4.over;
          if (!jpSame(R, want)) return R.out[0] === pk(P35.first) + 'Ali' ? C.t4.always : C.t4.noLine;
          if (!jpSame(R.with(t2), [pk(P35.first) + 'Ali'])) return C.t4.edge;
          const n = R.with(t1);
          if (n.err) return C.t3.undef;
          if (!jpSame(n, [pk(P35.nobody)])) return C.t4.noElse;
          return null;
        },
        sample: ['function strong(p) {', '  return ...;', '}', 'let res = team.find(strong);', 'if (res) { ... } else { ... }'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Do'kon", 'Лавка', 'Shop'),
    say: L3("Salom! Do'konda 50 tangadan arzon narsani qidiryapman. Tekshiruv funksiyasini va find ni yozdim. Ishga tushiring!",
      'Привет! Ищу в лавке вещь дешевле 50 монет. Написал функцию-проверку и find. Запусти!',
      'Hi! I’m looking for something in the shop that costs less than 50 coins. I wrote a check function and find. Run it!'),
    broke: L3("Qizil yozuv: res da hech narsa yo'q!", 'Красная строка: в res ничего нет!', 'A red line: there’s nothing in res!'),
    done: L3("Tushundim: tekshiruv funksiyasida return yo'q, u hech kimga «ha» demadi. find esa javobi true bo'lgan birinchi narsani beradi. Hech narsa topilmasa, undefined beradi. To'rtta topshiriqda sinaymiz.",
      'Понял: в функции-проверке нет return, она никому не сказала «да». А find отдаёт первую вещь, на которой ответ true. Если ничего не нашлось — отдаёт undefined. Проверим в четырёх заданиях.',
      'Got it: the check function has no return, so it never said “yes”. find gives the first item where the answer is true. If nothing is found, it gives undefined. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Arzon narsani topamiz", 'Найдём дешёвую вещь', 'Let’s find a cheap item')
  },
  t1: {
    eyebrow: L3("find", 'find', 'find'),
    say: L3("Boshlaymiz! Tekshiruv tuzatildi. Qaysi buyruq massivdan birinchi mos narsani topib beradi? Ramkaga yozing.",
      'Начнём! Проверка уже исправлена. Какая команда находит в массиве первую подходящую вещь? Впиши в рамку.',
      'Let’s start! The check is fixed. Which command finds the first matching item in an array? Type it in the box.'),
    ask: L3("Ramkaga buyruq nomini yozing", 'Впиши в рамку имя команды', 'Type the command name in the box'),
    ok: L3("Zo'r! Qalqon topildi!", 'Отлично! Щит найден!', 'Great! The shield was found!'),
    hints: [
      L3("«Top» inglizcha: find.", '«Найти» по-английски: find.', '“Find” in English: find.'),
      L3("find: kichik harflar bilan.", 'find: маленькими буквами.', 'find: in lowercase.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    caseE: L3("Buyruq nomi kichik harflar bilan: find.", 'Имя команды маленькими буквами: find.', 'The command name is lowercase: find.'),
    filter: L3("filter massiv beradi, uning name i yo'q. Bitta narsa kerak: find.", 'filter отдаёт массив, у него нет name. Нужна одна вещь: find.', 'filter gives an array, which has no name. You need one item: find.'),
    no: L3("Hali emas: konsolda qalqon chiqsin.", 'Пока нет: в консоли должен выйти щит.', 'Not yet: the console should show the shield.'),
    drill: L3("narxni solishtiramiz: qaysi xossa?", 'сравниваем цену: какое свойство?', 'we compare the price: which property?'),
    drillNo: L3("Hali emas: narx price xossasida.", 'Пока нет: цена — в свойстве price.', 'Not yet: the price is in the price property.')
  },
  t2: {
    eyebrow: L3("Shart", 'Условие', 'Condition'),
    say: L3("find ishlayapti! Endi tekshiruvning o'zini yozamiz: narsaning narxi 50 dan arzon bo'lsin. Ramkaga shartni yozing. Men narxi roppa-rosa 50 bo'lgan do'konda ham sinayman.",
      'find работает! Теперь напишем саму проверку: цена вещи дешевле 50. Впиши условие в рамку. Я проверю и в лавке, где цена ровно 50.',
      'find works! Now let’s write the check itself: the item’s price is less than 50. Type the condition in the box. I’ll also test a shop where a price is exactly 50.'),
    ask: L3("Ramkaga shartni yozing", 'Впиши в рамку условие', 'Type the condition in the box'),
    ok: L3("Ajoyib! Tekshiruv aniq ishlayapti!", 'Класс! Проверка работает точно!', 'Awesome! The check works precisely!'),
    hints: [
      L3("Narx item.price da. Arzon degani kichik.", 'Цена — в item.price. Дешевле — значит меньше.', 'The price is in item.price. Cheaper means less than.'),
      L3("item.price, kichik belgisi va 50.", 'item.price, знак «меньше» и 50.', 'item.price, the less-than sign and 50.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    never: L3("Hech narsa topilmadi: shart hech qachon true bo'lmadi.", 'Ничего не нашлось: условие ни разу не стало true.', 'Nothing was found: the condition was never true.'),
    always: L3("Birinchi narsa topildi, lekin u qimmat: shart narxni tekshirsin.", 'Нашлась первая вещь, а она дорогая: условие должно проверять цену.', 'The first item was found, but it’s expensive: the condition should check the price.'),
    edge: L3("Narxi roppa-rosa 50 bo'lgan narsa ham topildi. 50 arzon emas: kichik yoki teng emas, faqat kichik.", 'Нашлась и вещь ровно за 50. 50 — не дешевле: не «меньше или равно», а просто «меньше».', 'An item at exactly 50 was found too. 50 isn’t cheaper: not “less or equal”, just “less”.'),
    byHand: L3("Boshqa do'konda ishlamadi: shart narxga qarasin.", 'В другой лавке не сработало: условие должно смотреть на цену.', 'It didn’t work in another shop: the condition should look at the price.'),
    no: L3("Hali emas: konsolda qalqon chiqsin.", 'Пока нет: в консоли должен выйти щит.', 'Not yet: the console should show the shield.'),
    drill: L3("kalitni nomi bo'yicha toping: qanday matn?", 'найди ключ по имени: какой текст?', 'find the key by name: what text?'),
    drillNo: L3("Hali emas: nom matn, qo'shtirnoq ichida.", 'Пока нет: имя — это текст, в кавычках.', 'Not yet: the name is text, in quotes.')
  },
  t3: {
    eyebrow: L3("Topilmadi", 'Не найдено', 'Not found'),
    say: L3("Ikkalasi tayyor! Bu kod sehrli tayoqni qidiradi, lekin do'konda u yo'q. find undefined berdi va res.name qizarib ketdi. Topilmasa, «Topilmadi» chiqsin. Tuzating.",
      'Оба готовы! Этот код ищет волшебную палочку, а в лавке её нет. find отдал undefined, и res.name покраснел. Если не нашлось, пусть выйдет «Не найдено». Почини.',
      'Both done! This code looks for a magic wand, but the shop doesn’t have one. find gave undefined, and res.name turned red. If nothing is found, print “Not found”. Fix it.'),
    ask: L3("Topilmasa «Topilmadi» chiqsin", 'Если не нашлось — «Не найдено»', 'If not found, print “Not found”'),
    ok: L3("Mana bu ish! Endi qizil yozuv yo'q!", 'Вот это да! Красной строки больше нет!', 'That’s it! No more red line!'),
    hints: [
      L3("Oldin tekshiring: res da biror narsa bormi? if (res).", 'Сначала проверь: есть ли что-то в res? if (res).', 'Check first: is there something in res? if (res).'),
      L3("if (res) ichida res.name, else ichida «Topilmadi».", 'Внутри if (res) — res.name, в else — «Не найдено».', 'Inside if (res) print res.name, inside else print “Not found”.'),
      L3("Namunada oxiri to'liq yozilgan.", 'В образце конец целиком.', 'The example shows the end in full.')
    ],
    undef: L3("res bo'sh, ya'ni undefined, uning name i yo'q. Oldin if (res) bilan tekshiring.", 'res пустой, то есть undefined, у него нет name. Сначала проверь через if (res).', 'res is empty, that is undefined, and has no name. Check with if (res) first.'),
    always: L3("Tayoq do'konda bo'lsa ham «Topilmadi» chiqyapti: if (res) bilan tekshiring.", 'Даже когда палочка есть, выходит «Не найдено»: проверяй через if (res).', 'Even when the wand is there, it says “Not found”: check with if (res).'),
    print: L3("Konsolda undefined: topilmasa «Topilmadi» chiqsin.", 'В консоли undefined: если не нашлось, пусть выйдет «Не найдено».', 'The console shows undefined: if nothing is found, print “Not found”.'),
    no: L3("Hali emas: konsolda «Topilmadi» chiqsin.", 'Пока нет: в консоли должно выйти «Не найдено».', 'Not yet: the console should show “Not found”.'),
    drill: L3("bu yerda ham qizil yozuv: tekshiruvga qarang", 'здесь тоже красная строка: посмотри на проверку', 'here’s a red line too: look at the check'),
    drillNo: L3("Hali emas: tekshiruv javobni return bilan qaytarsin.", 'Пока нет: проверка должна вернуть ответ через return.', 'Not yet: the check should give its answer with return.')
  },
  t4: {
    eyebrow: L3("Birinchi", 'Первый', 'First'),
    say: L3("Hammasi ishlayapti! Endi o'z qidiruvingiz: team massivi bor. 100 va undan ko'p ochkoli birinchi o'yinchini toping va «Birinchi: Lola» kabi chiqaring. Hech kim bo'lmasa, «Hech kim» chiqsin. Men boshqa jamoalarda ham sinayman.",
      'Всё работает! Теперь свой поиск: есть массив team. Найди первого игрока, у которого 100 очков или больше, и выведи как «Первый: Lola». Если никого нет — «Никто». Я проверю и на других командах.',
      'Everything works! Now your own search: there’s a team array. Find the first player with 100 points or more and print it like “First: Lola”. If there’s nobody, print “Nobody”. I’ll test on other teams too.'),
    ask: L3("Birinchi kuchli o'yinchini toping", 'Найди первого сильного игрока', 'Find the first strong player'),
    ok: L3("Ura! Qidiruv har qanday jamoada ishlaydi!", 'Ура! Поиск работает в любой команде!', 'Hooray! The search works in any team!'),
    hints: [
      L3("Kerak: tekshiruv funksiyasi, find va if (res).", 'Нужно: функция-проверка, find и if (res).', 'You need: a check function, find, and if (res).'),
      L3("Shart: p.score katta yoki teng 100. Topilsa matn plyus res.name, topilmasa «Hech kim».", 'Условие: p.score больше или равно 100. Нашлось — текст плюс res.name, иначе «Никто».', 'Condition: p.score greater than or equal to 100. If found, text plus res.name, otherwise “Nobody”.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noFind: L3("find yo'q: bu topshiriq find haqida.", 'Нет find: это задание про find.', 'There’s no find: this task is about find.'),
    noReturn: L3("O'yinchi topilmadi: tekshiruv funksiyasida return bormi?", 'Игрок не найден: есть ли return в функции-проверке?', 'No player found: does the check function have return?'),
    over: L3("Sardor chiqdi, lekin Lola undan oldin turibdi va unda ham 100 dan ko'p.", 'Вышел Sardor, а Lola стоит раньше, и у неё тоже больше 100.', 'Sardor printed, but Lola comes first and also has over 100.'),
    always: L3("Ali chiqdi, lekin unda 70 ochko: shart ochkolarni tekshirsin.", 'Вышел Ali, а у него 70 очков: условие должно проверять очки.', 'Ali printed, but he has 70 points: the condition should check the points.'),
    noLine: L3("Konsolda «Birinchi: Lola» chiqsin.", 'В консоли должно выйти «Первый: Lola».', 'The console should show “First: Lola”.'),
    edge: L3("Roppa-rosa 100 ochkoli o'yinchi topilmadi: shart «katta yoki teng» bo'lsin.", 'Игрок ровно со 100 очками не нашёлся: условие — «больше или равно».', 'A player with exactly 100 points wasn’t found: the condition should be “greater than or equal”.'),
    noElse: L3("Hech kim bo'lmaganda «Hech kim» chiqmadi: else qo'shing.", 'Когда никого нет, не вышло «Никто»: добавь else.', 'When there’s nobody, “Nobody” didn’t print: add else.'),
    no: L3("Hali tayyor emas: ro'yxatga qarang.", 'Пока не готово: посмотри на чек-лист.', 'Not ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi massivdan kerakli narsani bir zumda topasiz!", 'Теперь ты мигом находишь нужное в массиве!', 'Now you can find what you need in an array in a flash!') },
      { k: 'a', text: L3("find tekshiruvi true degan birinchi narsani beradi.", 'find отдаёт первую вещь, на которой проверка сказала true.', 'find gives the first item the check said true to.') },
      { k: 'b', text: L3("Tekshiruv javobini return bilan qaytaradi.", 'Проверка возвращает ответ через return.', 'The check gives its answer with return.') },
      { k: 'c', text: L3("Topilmasa undefined: oldin if (res) bilan tekshiring.", 'Не нашлось — undefined: сначала проверь через if (res).', 'If nothing is found, it’s undefined: check with if (res) first.') },
      { k: null, text: L3("Keyingi darsda bitta emas, hamma mos narsalarni yig'amiz: filter. Ko'rishguncha!", 'На следующем уроке соберём не одну, а все подходящие вещи: filter. До встречи!', 'Next lesson we’ll collect not one but all matching items: filter. See you!') }
    ],
    roles: {
      a: L3("shop.find(cheap)", 'shop.find(cheap)', 'shop.find(cheap)'),
      b: L3("return item.price", 'return item.price', 'return item.price'),
      c: L3("if (res)", 'if (res)', 'if (res)')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
