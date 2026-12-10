// =============================================================================
// ===== ПРАКТИКА 41 · «Sirli sandiq» · к теме 41 «Таймер: setTimeout» =====
// ЗАМЫСЕЛ (10.12.2026). Сундук Коди должен открыться через 3 секунды, а открывается сразу: setTimeout(openChest(), 3000).
// Ученик: миллисекунды в рамке (доп. — второй таймер позже первого) → имя функции в рамке, без скобок и кавычек →
// почини светофор: зелёный стоит на 3 мс и загорается раньше жёлтого (доп. — имя в кавычках, таймер мёртвый) →
// свой старт: «Tayyorlaning!» сразу и «Boshlandi!» через 2 секунды. Время — виртуальное (R.times, мс).
// =============================================================================
const META = {
  lessonId: 'javascript-24p1-tajmery',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "41-amaliyot. Sirli sandiq", ru: 'Практика 41. Тайный сундук', en: 'Practice 41. The secret chest' }
};
const P41 = {
  wait: L3("Kuting...", 'Ждите...', 'Wait...'),
  open: L3("Sandiq ochildi!", 'Сундук открыт!', 'The chest is open!'),
  prize: L3("Sovg'a: qilich!", 'Приз: меч!', 'Prize: a sword!'),
  hi: L3("Salom!", 'Привет!', 'Hello!'),
  bye: L3("Xayr!", 'Пока!', 'Bye!'),
  red: L3("Qizil", 'Красный', 'Red'),
  yellow: L3("Sariq", 'Жёлтый', 'Yellow'),
  green: L3("Yashil", 'Зелёный', 'Green'),
  ready: L3("Tayyorlaning!", 'Приготовьтесь!', 'Get ready!'),
  go: L3("Boshlandi!", 'Старт!', 'Go!'),
  s: L3(" s", ' с', ' s')
};
// Вывод с временем: [[текст, мс], …]; tw — то же для «Kerak».
const AT = (R) => R.out.map((x, i) => [x, R.times[i] || 0]);
const sameAt = (R, w) => { const a = AT(R); return a.length === w.length && w.every((x, i) => a[i][0] === x[0] && a[i][1] === x[1]); };
const tw = (pk, w) => w.map((x) => x[0] + ' · ' + (x[1] / 1000).toFixed(1) + pk(P41.s));
const fn = (name, text) => ['function ' + name + '() {', '  console.log("' + text + '");', '}'];

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("setInterval va teskari sanoq", 'setInterval и обратный отсчёт', 'setInterval and a countdown'),
  tabs: [
    { ico: 'key', c: '#7C5CFA', name: L3("Vaqt", 'Время', 'Time') },
    { ico: 'cup', c: '#F59E0B', name: L3("Sovg'a", 'Приз', 'Prize') },
    { ico: 'shield', c: '#0FA38E', name: L3("Svetofor", 'Светофор', 'Traffic light') },
    { ico: 'rocket', c: '#FA4F28', name: L3("Start", 'Старт', 'Start') }
  ],
  hook: { code: (pk) => fn('openChest', pk(P41.open)).concat(['setTimeout(openChest(), 3000);', 'console.log("' + pk(P41.wait) + '");']) },
  ownDefault: (pk) => fn('start', pk(P41.go)).concat(['console.log("' + pk(P41.ready) + '");', 'setTimeout(start, 2000);']).join('\n'),
  tasks: [
    // З1 · миллисекунды в рамке: сундук через 3 секунды.
    (pk) => {
      const code = (v) => fn('openChest', pk(P41.open)).concat(['setTimeout(openChest, ' + v + ');', 'console.log("' + pk(P41.wait) + '");']).join('\n');
      const W = [[pk(P41.wait), 0], [pk(P41.open), 3000]];
      return jpTask(1, {
        kind: 'slot-ms', code0: code(''), answer: code('3000'), ph: L3("millisekund", 'миллисекунды', 'milliseconds'), want: tw(pk, W),
        goal: (R) => (sameAt(R, W) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const a = AT(R), t = a.length > 1 ? a[a.length - 1][1] : null;
          if (t === 3) return C.t1.unit;
          if (t != null && t < 3000) return C.t1.short;
          if (t != null && t > 3000) return C.t1.long;
          return C.t1.no;
        },
        sample: ['setTimeout(openChest, 3000);'],
        drill: (() => {
          const DW = [[pk(P41.hi), 1000], [pk(P41.bye), 3000]];
          const dc = (v) => fn('hello', pk(P41.hi)).concat(fn('bye', pk(P41.bye)), ['setTimeout(hello, 1000);', 'setTimeout(bye, ' + v + ');']).join('\n');
          return { code0: dc(''), answer: dc('3000'), want: tw(pk, DW),
            goal: (R) => (sameAt(R, DW) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · имя функции в рамке: без скобок и без кавычек.
    (pk) => {
      const code = (v) => fn('showPrize', pk(P41.prize)).concat(['console.log("' + pk(P41.wait) + '");', 'setTimeout(' + v + ', 2000);']).join('\n');
      const W = [[pk(P41.wait), 0], [pk(P41.prize), 2000]];
      return jpTask(2, {
        kind: 'slot-fn', code0: code(''), answer: code('showPrize'), ph: L3("funksiya nomi", 'имя функции', 'function name'), want: tw(pk, W),
        goal: (R) => (sameAt(R, W) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const a = AT(R);
          if (a.some((x) => x[0] === pk(P41.prize) && x[1] === 0)) return C.t2.called;
          if (a.length === 1) return /["'`]\s*showPrize/i.test(jpQuotes(R.code)) ? C.t2.quoted : C.t2.dead;
          return C.t2.no;
        },
        sample: ['setTimeout(showPrize, 2000);'],
        drill: (() => {
          const DW = [[pk(P41.wait), 0], [pk(P41.open), 1500]];
          const dc = (v) => fn('openChest', pk(P41.open)).concat(['console.log("' + pk(P41.wait) + '");', 'setTimeout(openChest, ' + v + ');']).join('\n');
          return { code0: dc(''), answer: dc('1500'), want: tw(pk, DW),
            goal: (R) => (sameAt(R, DW) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини светофор: зелёный стоит на 3 мс и загорается раньше жёлтого.
    (pk) => {
      const body = (g, yq) => fn('yellow', pk(P41.yellow)).concat(fn('green', pk(P41.green)), ['console.log("' + pk(P41.red) + '");', 'setTimeout(' + yq + ', 2000);', 'setTimeout(green, ' + g + ');']).join('\n');
      const W = [[pk(P41.red), 0], [pk(P41.yellow), 2000], [pk(P41.green), 4000]];
      return jpTask(3, {
        kind: 'fix-ms', show0: true, code0: body('3', 'yellow'), answer: body('4000', 'yellow'), want: tw(pk, W),
        goal: (R) => (sameAt(R, W) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const a = AT(R);
          if (a.length === 3 && a[1][0] === pk(P41.green)) return C.t3.order;
          if (a.length === 3 && a[2][1] === 3000) return C.t3.three;
          if (a.length === 3) return C.t3.time;
          return C.t3.no;
        },
        sample: ['setTimeout(green, 4000);'],
        drill: (() => {
          const DW = W;
          return { show0: true, code0: body('4000', '"yellow"'), answer: body('4000', 'yellow'), want: tw(pk, DW),
            goal: (R) => (sameAt(R, DW) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой старт: «Tayyorlaning!» сразу, «Boshlandi!» через 2 секунды из своей функции.
    (pk, store) => {
      const W = [[pk(P41.ready), 0], [pk(P41.go), 2000]];
      return jpTask(4, {
        kind: 'own-timeout', big: true, code0: '', answer: PR.ownDefault(pk), want: tw(pk, W),
        list: [
          { t: L3("o'z funksiyangiz bor", 'есть своя функция', 'you have your own function'), ok: (R) => !R.err && /function\s+\w+\s*\(/.test(R.src) },
          { t: L3("setTimeout ga funksiya nomi qavssiz berilgan", 'в setTimeout имя функции без скобок', 'the function name goes into setTimeout without brackets'), ok: (R) => !R.err && /setTimeout\(\s*[A-Za-z_$][\w$]*\s*,/.test(R.src) },
          { t: L3("«Tayyorlaning!» darrov chiqadi", '«Приготовьтесь!» выходит сразу', '“Get ready!” prints right away'), ok: (R) => { const a = AT(R); return !R.err && a.length > 0 && a[0][0] === W[0][0] && a[0][1] === 0; } },
          { t: L3("«Boshlandi!» 2 soniyadan keyin", '«Старт!» через 2 секунды', '“Go!” after 2 seconds'), ok: (R) => sameAt(R, W) }
        ],
        goal: (R) => {
          if (R.err) return false;
          if (!/setTimeout/.test(R.src)) return C.t4.noTimer;
          const a = AT(R);
          const g = a.find((x) => x[0] === W[1][0]);
          if (!g) return /setTimeout\(\s*["'`]/.test(jpQuotes(R.code)) ? C.t4.quoted : C.t4.noGo;
          if (g[1] === 0) return C.t4.called;
          if (g[1] === 2) return C.t4.unit;
          if (g[1] !== 2000) return C.t4.time;
          if (!sameAt(R, W)) return C.t4.text;
          return null;
        },
        sample: ['function start() {', '  console.log(...);', '}', 'console.log(...);', 'setTimeout(...);'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Sandiq", 'Сундук', 'Chest'),
    say: L3("Salom! Sirli sandiq 3 soniyadan keyin ochilishi kerak. Oldin «Kuting...» chiqadi, keyin sandiq. setTimeout ni yozdim. Ishga tushiring!",
      'Привет! Тайный сундук должен открыться через 3 секунды. Сначала выйдет «Ждите...», потом сундук. Написал setTimeout. Запусти!',
      'Hi! The secret chest should open after 3 seconds. First “Wait...” prints, then the chest. I wrote setTimeout. Run it!'),
    broke: L3("Sandiq darrov ochilib qoldi!", 'Сундук открылся сразу!', 'The chest opened right away!'),
    done: L3("Tushundim: openChest dan keyin qavs qo'ysam, funksiya shu zahoti ishlaydi, taymerga esa hech narsa qolmaydi. setTimeout ga funksiyaning nomi beriladi, qavssiz. Vaqt esa millisekundda: 3000 degani 3 soniya. To'rtta topshiriqda sinaymiz.",
      'Понял: если после openChest поставить скобки, функция сработает сразу, а таймеру ничего не останется. В setTimeout отдают имя функции, без скобок. А время — в миллисекундах: 3000 — это 3 секунды. Проверим в четырёх заданиях.',
      'Got it: if I put brackets after openChest, the function runs at once and the timer gets nothing. You give setTimeout the function’s name, without brackets. And time is in milliseconds: 3000 means 3 seconds. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Taymerni sozlaymiz", 'Настроим таймер', 'Let’s set the timer')
  },
  t1: {
    eyebrow: L3("Vaqt", 'Время', 'Time'),
    say: L3("Boshlaymiz! Qavslar olib tashlandi. Endi vaqt: sandiq 3 soniyadan keyin ochilsin. Ramkaga millisekundlarni yozing.",
      'Начнём! Скобки убраны. Теперь время: сундук должен открыться через 3 секунды. Впиши в рамку миллисекунды.',
      'Let’s start! The brackets are gone. Now the time: the chest should open after 3 seconds. Type the milliseconds in the box.'),
    ask: L3("Ramkaga vaqtni yozing", 'Впиши в рамку время', 'Type the time in the box'),
    ok: L3("Zo'r! Roppa-rosa 3 soniya!", 'Отлично! Ровно 3 секунды!', 'Great! Exactly 3 seconds!'),
    hints: [
      L3("Bir soniyada ming millisekund bor.", 'В одной секунде тысяча миллисекунд.', 'There are a thousand milliseconds in a second.'),
      L3("3 soniya: 3000.", '3 секунды: 3000.', '3 seconds: 3000.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    unit: L3("Sandiq ko'z ochib yumguncha ochildi: bu 3 millisekund. Soniyani mingga ko'paytiring.", 'Сундук открылся в мгновение ока: это 3 миллисекунды. Умножь секунды на тысячу.', 'The chest opened in a blink: that’s 3 milliseconds. Multiply the seconds by a thousand.'),
    short: L3("Sandiq ertaroq ochildi: vaqt kam.", 'Сундук открылся раньше: времени мало.', 'The chest opened too early: not enough time.'),
    long: L3("Sandiq kechikib ochildi: vaqt ko'p.", 'Сундук открылся позже: времени слишком много.', 'The chest opened too late: too much time.'),
    no: L3("Hali emas: sandiq 3 soniyadan keyin ochilsin.", 'Пока нет: сундук должен открыться через 3 секунды.', 'Not yet: the chest should open after 3 seconds.'),
    drill: L3("«Xayr!» «Salom!» dan 2 soniya keyin chiqsin", '«Пока!» должно выйти через 2 секунды после «Привет!»', '“Bye!” should print 2 seconds after “Hello!”'),
    drillNo: L3("Hali emas: ikkala taymer bir paytda boshlanadi. «Salom!» 1 soniyada, demak «Xayr!» 3 soniyada.", 'Пока нет: оба таймера запускаются одновременно. «Привет!» — на 1 секунде, значит «Пока!» — на 3-й.', 'Not yet: both timers start at the same moment. “Hello!” is at 1 second, so “Bye!” is at 3.')
  },
  t2: {
    eyebrow: L3("Sovg'a", 'Приз', 'Prize'),
    say: L3("Vaqt tayyor! Endi sovg'a 2 soniyadan keyin chiqsin. setTimeout ga qaysi funksiyani beramiz? Ramkaga nomini yozing.",
      'Время готово! Теперь приз должен выйти через 2 секунды. Какую функцию отдаём в setTimeout? Впиши в рамку её имя.',
      'Time is done! Now the prize should appear after 2 seconds. Which function do we give setTimeout? Type its name in the box.'),
    ask: L3("Ramkaga funksiya nomini yozing", 'Впиши в рамку имя функции', 'Type the function name in the box'),
    ok: L3("Ajoyib! Sovg'a o'z vaqtida!", 'Класс! Приз вовремя!', 'Awesome! The prize is right on time!'),
    hints: [
      L3("Funksiya birinchi qatorda yaratilgan. Nomiga qarang.", 'Функция создана в первой строке. Посмотри на её имя.', 'The function is made in the first line. Look at its name.'),
      L3("Nomi: showPrize, qavssiz va qo'shtirnoqsiz.", 'Имя: showPrize, без скобок и без кавычек.', 'The name: showPrize, without brackets or quotes.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    called: L3("Sovg'a darrov chiqdi: qavs funksiyani shu zahoti chaqiradi. Nomini qavssiz yozing.", 'Приз вышел сразу: скобки вызывают функцию на месте. Пиши имя без скобок.', 'The prize came right away: brackets call the function on the spot. Write the name without brackets.'),
    quoted: L3("Sovg'a chiqmadi: qo'shtirnoqdagi nom shunchaki matn. Qo'shtirnoqsiz yozing.", 'Приз не вышел: имя в кавычках — просто текст. Пиши без кавычек.', 'The prize didn’t appear: a name in quotes is just text. Write it without quotes.'),
    dead: L3("Sovg'a chiqmadi: taymer funksiya olmadi. Nomini qavssiz yozing.", 'Приз не вышел: таймер не получил функцию. Пиши имя без скобок.', 'The prize didn’t appear: the timer got no function. Write the name without brackets.'),
    no: L3("Hali emas: sovg'a 2 soniyadan keyin chiqsin.", 'Пока нет: приз должен выйти через 2 секунды.', 'Not yet: the prize should appear after 2 seconds.'),
    drill: L3("sandiq bir yarim soniyadan keyin ochilsin", 'сундук должен открыться через полторы секунды', 'the chest should open after one and a half seconds'),
    drillNo: L3("Hali emas: bir yarim soniya, ya'ni 1500 millisekund.", 'Пока нет: полторы секунды — это 1500 миллисекунд.', 'Not yet: one and a half seconds is 1500 milliseconds.')
  },
  t3: {
    eyebrow: L3("Svetofor", 'Светофор', 'Traffic light'),
    say: L3("Ikkalasi tayyor! Svetofor: qizil, 2 soniyadan keyin sariq, yana 2 soniyadan keyin yashil yonishi kerak. Lekin yashil sariqdan oldin yonyapti. Tuzating.",
      'Оба готовы! Светофор: красный, через 2 секунды жёлтый, ещё через 2 секунды зелёный. А зелёный загорается раньше жёлтого. Почини.',
      'Both done! A traffic light: red, yellow after 2 seconds, green 2 seconds after that. But green lights up before yellow. Fix it.'),
    ask: L3("Svetoforni tuzating", 'Почини светофор', 'Fix the traffic light'),
    ok: L3("Mana bu ish! Svetofor to'g'ri yonyapti!", 'Вот это да! Светофор горит правильно!', 'That’s it! The traffic light works right!'),
    hints: [
      L3("Yashil 3 millisekundda yonyapti. Ikkala taymer bir paytda boshlanadi.", 'Зелёный горит на 3 миллисекунде. Оба таймера запускаются одновременно.', 'Green lights at 3 milliseconds. Both timers start at the same moment.'),
      L3("Sariq 2 soniyada, yashil undan 2 soniya keyin: 4000.", 'Жёлтый на 2 секунде, зелёный на 2 секунды позже: 4000.', 'Yellow is at 2 seconds, green 2 seconds later: 4000.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    order: L3("Yashil hamon sariqdan oldin: uning vaqti sariqnikidan katta bo'lsin.", 'Зелёный всё ещё раньше жёлтого: его время должно быть больше.', 'Green is still before yellow: its time should be bigger.'),
    three: L3("Yashil sariqdan atigi 1 soniya keyin yondi: taymerlar birga boshlanadi, vaqtlar qo'shiladi.", 'Зелёный загорелся всего через секунду после жёлтого: таймеры стартуют вместе, время складывается.', 'Green lit only 1 second after yellow: the timers start together, so add the times.'),
    time: L3("Tartib to'g'ri, lekin yashilning vaqti boshqa: sariqdan 2 soniya keyin bo'lsin.", 'Порядок верный, но время зелёного другое: через 2 секунды после жёлтого.', 'The order is right, but green’s time is off: it should be 2 seconds after yellow.'),
    no: L3("Hali emas: qizil, sariq, yashil, 2 soniya oraliq bilan.", 'Пока нет: красный, жёлтый, зелёный с промежутком 2 секунды.', 'Not yet: red, yellow, green, 2 seconds apart.'),
    drill: L3("bu yerda sariq umuman yonmayapti", 'здесь жёлтый не загорается вовсе', 'here yellow doesn’t light at all'),
    drillNo: L3("Hali emas: qo'shtirnoqdagi nom matn, funksiya emas. Qo'shtirnoqni olib tashlang.", 'Пока нет: имя в кавычках — текст, а не функция. Убери кавычки.', 'Not yet: a name in quotes is text, not a function. Remove the quotes.')
  },
  t4: {
    eyebrow: L3("Start", 'Старт', 'Start'),
    say: L3("Hammasi ishlayapti! Endi o'z kodingiz: poyga starti. «Tayyorlaning!» darrov chiqsin, «Boshlandi!» esa 2 soniyadan keyin, o'z funksiyangizdan.",
      'Всё работает! Теперь свой код: старт гонки. «Приготовьтесь!» выходит сразу, а «Старт!» — через 2 секунды, из твоей функции.',
      'Everything works! Now your own code: a race start. “Get ready!” prints right away, and “Go!” after 2 seconds, from your own function.'),
    ask: L3("Startni yozing", 'Напиши старт', 'Write the start'),
    ok: L3("Ura! Poyga boshlandi!", 'Ура! Гонка началась!', 'Hooray! The race has started!'),
    hints: [
      L3("Kerak: «Boshlandi!» chiqaradigan funksiya, darrov console.log va setTimeout.", 'Нужно: функция, которая выводит «Старт!», сразу console.log и setTimeout.', 'You need: a function that prints “Go!”, a console.log right away, and setTimeout.'),
      L3("setTimeout ga funksiya nomini qavssiz va 2000 ni bering.", 'Отдай в setTimeout имя функции без скобок и 2000.', 'Give setTimeout the function name without brackets, and 2000.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noTimer: L3("setTimeout yo'q: kutish qayerdan keladi?", 'Нет setTimeout: откуда возьмётся ожидание?', 'There’s no setTimeout: where would the waiting come from?'),
    called: L3("«Boshlandi!» darrov chiqdi: qavs funksiyani shu zahoti chaqiradi. Nomini qavssiz yozing.", '«Старт!» вышел сразу: скобки вызывают функцию на месте. Пиши имя без скобок.', '“Go!” printed right away: brackets call the function on the spot. Write the name without brackets.'),
    quoted: L3("«Boshlandi!» chiqmadi: qo'shtirnoqdagi nom shunchaki matn.", '«Старт!» не вышел: имя в кавычках — просто текст.', '“Go!” didn’t print: a name in quotes is just text.'),
    unit: L3("«Boshlandi!» ko'z ochib yumguncha chiqdi: bu 2 millisekund. Soniyani mingga ko'paytiring.", '«Старт!» вышел в мгновение ока: это 2 миллисекунды. Умножь секунды на тысячу.', '“Go!” printed in a blink: that’s 2 milliseconds. Multiply the seconds by a thousand.'),
    noGo: L3("«Boshlandi!» chiqmadi: funksiya taymerga tushdimi?", '«Старт!» не вышло: попала ли функция в таймер?', '“Go!” didn’t print: did the function get into the timer?'),
    time: L3("«Boshlandi!» boshqa vaqtda chiqdi: 2 soniya, ya'ni 2000.", '«Старт!» вышел в другое время: 2 секунды — это 2000.', '“Go!” printed at a different time: 2 seconds is 2000.'),
    text: L3("Matnlar namunadagidek bo'lsin: «Tayyorlaning!» va «Boshlandi!».", 'Тексты должны быть как в образце: «Приготовьтесь!» и «Старт!».', 'The texts should match the example: “Get ready!” and “Go!”.'),
    no: L3("Hali tayyor emas: ro'yxatga qarang.", 'Пока не готово: посмотри на чек-лист.', 'Not ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi kod kerakli paytda ishlaydi!", 'Теперь код срабатывает в нужный момент!', 'Now your code runs at the right moment!') },
      { k: 'a', text: L3("setTimeout funksiyani keyinga qoldiradi.", 'setTimeout откладывает функцию на потом.', 'setTimeout puts a function off until later.') },
      { k: 'b', text: L3("Funksiya nomi qavssiz beriladi, aks holda u darrov ishlaydi.", 'Имя функции отдают без скобок, иначе она сработает сразу.', 'The function name goes without brackets, or it runs right away.') },
      { k: 'c', text: L3("Vaqt millisekundda: 1000 degani bir soniya.", 'Время — в миллисекундах: 1000 — это секунда.', 'Time is in milliseconds: 1000 means one second.') },
      { k: null, text: L3("Keyingi darsda takrorlanadigan taymer va teskari sanoq yasaymiz. Ko'rishguncha!", 'На следующем уроке сделаем повторяющийся таймер и обратный отсчёт. До встречи!', 'Next lesson we’ll make a repeating timer and a countdown. See you!') }
    ],
    roles: {
      a: L3("setTimeout(…)", 'setTimeout(…)', 'setTimeout(…)'),
      b: L3("openChest", 'openChest', 'openChest'),
      c: L3("3000", '3000', '3000')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
