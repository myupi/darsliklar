// =============================================================================
// ===== ПРАКТИКА 40 · «Kim boshlaydi?» · к теме 40 «Мини-игры со случайностью» =====
// ЗАМЫСЕЛ (10.12.2026). Коди выбирает, кто начинает игру: индекс с + 1 — иногда undefined. Ученик: length в рамке
// (скрытый список из четырёх; доп. — Math.floor, иначе дробный индекс) → индекс i в скобках (доп. — выбор целиком в одной
// строке) → почини 3, записанное руками, при четырёх призах (скрытый список из пяти; доп. — лишний + 1) → свой
// «сехрли шар»: случайный ответ из списка (скрытый список из шести). Проверка — по сотням прогонов (R.sample).
// =============================================================================
const META = {
  lessonId: 'javascript-23p2-sluchajnye-znacheniya',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "40-amaliyot. Kim boshlaydi?", ru: 'Практика 40. Кто начинает?', en: 'Practice 40. Who goes first?' }
};
const P40 = {
  any: L3("ro'yxatdan istalgan biri", 'любой из списка', 'any one from the list')
};
const HER = ['Ali', 'Lola', 'Sardor'];
const HER2 = ['Ali', 'Lola', 'Sardor', 'Madina'];
const COL = ['red', 'green', 'blue'];
const COL2 = ['red', 'green', 'blue', 'orange'];
const PRZ = ['qilich', 'qalqon', 'kalit', 'tanga'];
const PRZ2 = ['qilich', 'qalqon', 'kalit', 'tanga', 'toj'];
const ANS = {
  uz: ['Ha', "Yo'q", 'Balki', "Keyinroq so'ra"],
  ru: ['Да', 'Нет', 'Может быть', 'Спроси позже'],
  en: ['Yes', 'No', 'Maybe', 'Ask later']
};
const ANS2 = { uz: ['Albatta', 'Hech qachon'], ru: ['Конечно', 'Никогда'], en: ['Of course', 'Never'] };
const arr = (name, a) => 'let ' + name + ' = [' + a.map((x) => '"' + x + '"').join(', ') + '];';
// Сводка по прогонам: сколько раз вышло каждое значение (последняя строка консоли).
const NS = (R, n) => {
  const cnt = {};
  let bad = false;
  R.sample(n || 300).forEach((out) => {
    if (!out || !out.length) { bad = true; return; }
    const v = String(out[out.length - 1]);
    cnt[v] = (cnt[v] || 0) + 1;
  });
  return { cnt, bad, und: !!cnt.undefined, k: Object.keys(cnt).length };
};
const okPick = (s, a) => !s.bad && a.every((x) => s.cnt[x]) && Object.keys(s.cnt).every((k) => a.indexOf(k) >= 0);
// Причина по сводке: undefined, последний не выпадает, всегда одно и то же.
const pickWhy = (s, a, CC) => {
  if (s.bad) return null;
  if (s.k <= 1) return CC.one;
  if (s.und) return CC.und;
  if (!s.cnt[a[a.length - 1]]) return CC.short;
  return null;
};

const PR = {
  file: 'script.js',
  mem: true,
  rand: true,
  next: L3("Taymer: setTimeout", 'Таймер: setTimeout', 'Timer: setTimeout'),
  tabs: [
    { ico: 'heart', c: '#7C5CFA', name: L3("Rang", 'Цвет', 'Color') },
    { ico: 'game', c: '#F59E0B', name: L3("Navbat", 'Очередь', 'Turn') },
    { ico: 'cup', c: '#0FA38E', name: L3("Sovg'a", 'Приз', 'Prize') },
    { ico: 'star', c: '#FA4F28', name: L3("Sehrli shar", 'Волшебный шар', 'Magic ball') }
  ],
  hook: { seed: 4, code: () => [arr('heroes', HER), 'let i = Math.floor(Math.random() * heroes.length) + 1;', 'console.log(heroes[i]);'] },
  ownPre: () => [arr('answers', ANS[JP_LANG])],
  ownDefault: () => ['let i = Math.floor(Math.random() * answers.length);', 'console.log(answers[i]);'].join('\n'),
  tasks: [
    // З1 · length в рамке: случайный цвет. Скрытый список из четырёх.
    (pk) => {
      const code = (v) => [arr('colors', COL), 'let i = Math.floor(Math.random() * colors.' + v + ');', 'console.log(colors[i]);'].join('\n');
      const sw = [[arr('colors', COL), arr('colors', COL2)]];
      return jpTask(1, {
        kind: 'slot-length', code0: code(''), answer: code('length'), ph: L3("xossa", 'свойство', 'property'), want: [pk(P40.any)],
        goal: (R) => (okPick(NS(R), COL) && okPick(NS(R.with(sw)), COL2) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const s = NS(R);
          if (Object.keys(s.cnt).indexOf('undefined') >= 0 && s.k === 1) return C.t1.nan;
          return pickWhy(s, COL, C.t1);
        },
        sample: ['let i = Math.floor(Math.random() * colors.length);'],
        drill: (() => {
          const dc = (v) => [arr('colors', COL), 'let i = Math.' + v + '(Math.random() * colors.length);', 'console.log(colors[i]);'].join('\n');
          return { code0: dc(''), answer: dc('floor'), want: [pk(P40.any)],
            goal: (R) => (okPick(NS(R), COL) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · индекс i в скобках: кто начинает. Скрытый список из четырёх.
    (pk) => {
      const code = (v) => [arr('heroes', HER), 'let i = Math.floor(Math.random() * heroes.length);', 'console.log(heroes[' + v + ']);'].join('\n');
      const sw = [[arr('heroes', HER), arr('heroes', HER2)]];
      return jpTask(2, {
        kind: 'slot-index', code0: code(''), answer: code('i'), ph: L3("indeks", 'индекс', 'index'), want: [pk(P40.any)],
        goal: (R) => (okPick(NS(R), HER) && okPick(NS(R.with(sw)), HER2) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const s = NS(R);
          if (s.k <= 1) return s.und ? C.t2.und1 : C.t2.one;
          return pickWhy(s, HER, C.t1);
        },
        sample: ['console.log(heroes[i]);'],
        drill: (() => {
          const dc = (v) => [arr('heroes', HER), 'console.log(' + v + ');'].join('\n');
          return { code0: dc(''), answer: dc('heroes[Math.floor(Math.random() * heroes.length)]'), want: [pk(P40.any)],
            goal: (R) => (okPick(NS(R), HER) && okPick(NS(R.with(sw)), HER2) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини 3, записанное руками: призов четыре, «tanga» не выпадает никогда. Скрытый список из пяти.
    (pk) => {
      const body = (m) => [arr('prizes', PRZ), 'let i = Math.floor(Math.random() * ' + m + ');', 'console.log(prizes[i]);'].join('\n');
      const sw = [[arr('prizes', PRZ), arr('prizes', PRZ2)]];
      return jpTask(3, {
        kind: 'fix-length', show0: true, code0: body('3'), answer: body('prizes.length'), want: [pk(P40.any)],
        goal: (R) => (okPick(NS(R), PRZ) && okPick(NS(R.with(sw)), PRZ2) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const s = NS(R);
          if (okPick(s, PRZ)) return C.t3.byHand;
          return pickWhy(s, PRZ, C.t3) || C.t3.no;
        },
        sample: ['let i = Math.floor(Math.random() * prizes.length);'],
        drill: (() => {
          const dc = (x) => [arr('prizes', PRZ), 'let i = Math.floor(Math.random() * prizes.length)' + x + ';', 'console.log(prizes[i]);'].join('\n');
          return { show0: true, code0: dc(' + 1'), answer: dc(''), want: [pk(P40.any)],
            goal: (R) => (okPick(NS(R), PRZ) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой волшебный шар: случайный ответ из answers. Скрытый список из двух.
    (pk, store) => {
      const A = ANS[JP_LANG], B = ANS2[JP_LANG];
      const sw = [[arr('answers', A), arr('answers', B)]];
      return jpTask(4, {
        kind: 'own-pick', big: true, pre: [arr('answers', A)], code0: '', answer: PR.ownDefault(pk), want: [pk(P40.any)],
        list: [
          { t: L3("Math.random va answers.length bor", 'есть Math.random и answers.length', 'Math.random and answers.length are used'), ok: (R) => !R.err && /Math\.random\(\)/.test(R.src) && /answers\.length/.test(R.src) },
          { t: L3("hech qachon undefined chiqmaydi", 'undefined не выходит никогда', 'undefined never comes out'), ok: (R) => { if (R.err || !R.out.length) return false; const s = NS(R); return !s.bad && !s.und; } },
          { t: L3("har bir javob chiqa oladi", 'может выпасть каждый ответ', 'every answer can come up'), ok: (R) => !R.err && okPick(NS(R), A) },
          { t: L3("boshqa ro'yxatda ham ishlaydi", 'работает и с другим списком', 'works with another list too'), ok: (R) => !R.err && okPick(NS(R.with(sw)), B) }
        ],
        goal: (R) => {
          if (R.err) return false;
          if (!/Math\.random/.test(R.src)) return C.t4.noRandom;
          if (!R.out.length) return C.t4.noLog;
          const s = NS(R);
          if (!s.bad && Object.keys(s.cnt).some((k) => k !== 'undefined' && A.indexOf(k) < 0)) return C.t4.text;
          const w = pickWhy(s, A, C.t1);
          if (w) return w;
          if (!okPick(s, A)) return C.t4.text;
          if (!okPick(NS(R.with(sw)), B)) return C.t3.byHand;
          return null;
        },
        sample: ['let i = Math.floor(Math.random() * ...);', 'console.log(answers[...]);'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Navbat", 'Очередь', 'Turn'),
    say: L3("Salom! O'yinni kim boshlashini kompyuter tasodifan tanlasin. Kubikdagidek bir qo'shdim. Ishga tushiring!",
      'Привет! Пусть компьютер случайно выберет, кто начинает игру. Прибавил один, как у кубика. Запусти!',
      'Hi! Let the computer pick at random who starts the game. I added one, like with the die. Run it!'),
    broke: L3("undefined? Bunday o'yinchi yo'q!", 'undefined? Такого игрока нет!', 'undefined? There’s no such player!'),
    done: L3("Tushundim: massivda indekslar noldan boshlanadi. Uchta o'yinchi bo'lsa, indekslar 0, 1 va 2. Bir qo'shsam, 3 chiqib qoladi, u yerda hech kim yo'q. Massiv uchun bir qo'shilmaydi, ko'paytiruvchi esa length. To'rtta topshiriqda sinaymiz.",
      'Понял: в массиве индексы начинаются с нуля. Если игроков трое, индексы 0, 1 и 2. Прибавлю один — выпадет 3, а там никого нет. Для массива один не прибавляют, а множитель — length. Проверим в четырёх заданиях.',
      'Got it: array indexes start at zero. With three players, the indexes are 0, 1 and 2. If I add one, 3 can come up, and nobody is there. For an array you don’t add one, and the multiplier is length. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Tasodifiy tanlaymiz", 'Выберем случайно', 'Let’s pick at random')
  },
  t1: {
    eyebrow: L3("Rang", 'Цвет', 'Color'),
    say: L3("Boshlaymiz! Kompyuter tasodifiy rang tanlaydi. Ro'yxatdagi narsalar sonini qaysi xossa beradi? Ramkaga yozing. Men boshqa ro'yxatda ham sinayman.",
      'Начнём! Компьютер выбирает случайный цвет. Какое свойство даёт число элементов в списке? Впиши в рамку. Я проверю и на другом списке.',
      'Let’s start! The computer picks a random color. Which property gives the number of items in the list? Type it in the box. I’ll test another list too.'),
    ask: L3("Ramkaga xossa nomini yozing", 'Впиши в рамку имя свойства', 'Type the property name in the box'),
    ok: L3("Zo'r! Har qanday rang chiqa oladi!", 'Отлично! Может выпасть любой цвет!', 'Great! Any color can come up!'),
    hints: [
      L3("Massivning uzunligi: elementlar soni.", 'Длина массива: число элементов.', 'The array’s length: the number of elements.'),
      L3("Xossa: length.", 'Свойство: length.', 'The property: length.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    nan: L3("Doim undefined: bu xossa son bermadi. Elementlar soni length da.", 'Всегда undefined: это свойство не дало числа. Число элементов — в length.', 'Always undefined: this property didn’t give a number. The count is in length.'),
    one: L3("Har doim bir xil chiqyapti: tasodif yo'qoldi.", 'Всегда выходит одно и то же: случайность пропала.', 'It always comes out the same: the randomness is gone.'),
    und: L3("Ba'zan undefined chiqyapti: indeks ro'yxatdan chiqib ketdi.", 'Иногда выходит undefined: индекс вышел за список.', 'Sometimes undefined comes out: the index went past the list.'),
    short: L3("Oxirgisi hech qachon chiqmayapti: ko'paytiruvchi kichik.", 'Последний не выпадает никогда: множитель маленький.', 'The last one never comes up: the multiplier is too small.'),
    no: L3("Hali emas: ro'yxatdan istalgan biri chiqsin.", 'Пока нет: должен выпадать любой из списка.', 'Not yet: any one from the list should come up.'),
    drill: L3("bu yerda indeks kasr bo'lib qolyapti", 'здесь индекс остаётся дробным', 'here the index stays a fraction'),
    drillNo: L3("Hali emas: indeks butun bo'lsin, kasrni Math.floor kesadi.", 'Пока нет: индекс должен быть целым, дробь отрезает Math.floor.', 'Not yet: the index must be whole; Math.floor cuts the fraction.')
  },
  t2: {
    eyebrow: L3("Navbat", 'Очередь', 'Turn'),
    say: L3("Rang tayyor! Endi kim boshlashini tanlaymiz. Tasodifiy indeks i qutisida turibdi. Kvadrat qavs ichiga nima yozamiz? Ramkaga yozing.",
      'Цвет готов! Теперь выберем, кто начинает. Случайный индекс лежит в коробке i. Что впишем в квадратные скобки? Впиши в рамку.',
      'The color is done! Now let’s pick who starts. The random index is in the box i. What goes in the square brackets? Type it in the box.'),
    ask: L3("Ramkaga indeksni yozing", 'Впиши в рамку индекс', 'Type the index in the box'),
    ok: L3("Ajoyib! Navbat tasodifan tanlandi!", 'Класс! Очередь выбрана случайно!', 'Awesome! The turn is picked at random!'),
    hints: [
      L3("Tasodifiy son qaysi qutida? Ikkinchi qatorga qarang.", 'В какой коробке случайное число? Посмотри на вторую строку.', 'Which box holds the random number? Look at the second line.'),
      L3("Qavs ichiga: i.", 'В скобки: i.', 'In the brackets: i.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    one: L3("Har doim bir xil o'yinchi chiqyapti: son qo'lda yozilgan. Tasodifiy i ni qo'ying.", 'Всегда выходит один и тот же игрок: число написано руками. Поставь случайный i.', 'It’s always the same player: the number was typed by hand. Use the random i.'),
    und1: L3("Doim undefined: bunday indeks yo'q. Tasodifiy i ni qo'ying.", 'Всегда undefined: такого индекса нет. Поставь случайный i.', 'Always undefined: there’s no such index. Use the random i.'),
    no: L3("Hali emas: ro'yxatdan istalgan biri chiqsin.", 'Пока нет: должен выпадать любой из списка.', 'Not yet: any one from the list should come up.'),
    drill: L3("endi hammasini bitta qatorda yozing", 'теперь напиши всё одной строкой', 'now write it all in one line'),
    drillNo: L3("Hali emas: heroes, kvadrat qavs, ichida Math.floor, Math.random va heroes.length.", 'Пока нет: heroes, квадратные скобки, внутри Math.floor, Math.random и heroes.length.', 'Not yet: heroes, square brackets, and inside them Math.floor, Math.random and heroes.length.')
  },
  t3: {
    eyebrow: L3("Sovg'a", 'Приз', 'Prize'),
    say: L3("Ikkalasi tayyor! Bu kod to'rtta sovg'adan birini beradi, lekin «tanga» hech qachon chiqmaydi. Bir necha marta ishga tushiring, keyin tuzating. Men beshta sovg'ada ham sinayman.",
      'Оба готовы! Этот код даёт один из четырёх призов, но «tanga» не выпадает никогда. Запусти несколько раз, потом почини. Я проверю и на пяти призах.',
      'Both done! This code gives one of four prizes, but “tanga” never comes up. Run it a few times, then fix it. I’ll test with five prizes too.'),
    ask: L3("Hamma sovg'a chiqa olsin", 'Пусть может выпасть каждый приз', 'Let every prize be able to come up'),
    ok: L3("Mana bu ish! Endi sovg'alar qancha bo'lsa ham ishlaydi!", 'Вот это да! Теперь работает при любом числе призов!', 'That’s it! Now it works with any number of prizes!'),
    hints: [
      L3("3 qo'lda yozilgan, sovg'alar esa to'rtta.", '3 написано руками, а призов четыре.', '3 was typed by hand, but there are four prizes.'),
      L3("3 o'rniga prizes.length yozing: son ro'yxatdan olinadi.", 'Вместо 3 напиши prizes.length: число возьмётся из списка.', 'Write prizes.length instead of 3: the number comes from the list.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    byHand: L3("Bu ro'yxatda ishladi, lekin boshqa ro'yxatda yo'q: son qo'lda yozilgan. length ni qo'ying.", 'В этом списке сработало, а в другом — нет: число написано руками. Поставь length.', 'It worked for this list, but not another: the number was typed by hand. Use length.'),
    one: L3("Har doim bir xil chiqyapti: tasodif yo'qoldi.", 'Всегда выходит одно и то же: случайность пропала.', 'It always comes out the same: the randomness is gone.'),
    und: L3("Ba'zan undefined chiqyapti: indeks ro'yxatdan chiqib ketdi.", 'Иногда выходит undefined: индекс вышел за список.', 'Sometimes undefined comes out: the index went past the list.'),
    short: L3("Hamon oxirgi sovg'a chiqmayapti: ko'paytiruvchi kichik.", 'Последний приз всё ещё не выпадает: множитель маленький.', 'The last prize still never comes up: the multiplier is too small.'),
    no: L3("Hali emas: istalgan sovg'a chiqa olsin.", 'Пока нет: должен выпадать любой приз.', 'Not yet: any prize should be able to come up.'),
    drill: L3("bu yerda undefined chiqyapti", 'здесь выходит undefined', 'here undefined comes out'),
    drillNo: L3("Hali emas: massiv uchun bir qo'shilmaydi, indekslar noldan.", 'Пока нет: для массива один не прибавляют, индексы с нуля.', 'Not yet: for an array you don’t add one; indexes start at zero.')
  },
  t4: {
    eyebrow: L3("Sehrli shar", 'Волшебный шар', 'Magic ball'),
    say: L3("Hammasi ishlayapti! Endi o'z kodingiz: sehrli shar. answers ro'yxatidan tasodifiy javobni chiqaring. Men yuzlab marta va boshqa ro'yxatda ham sinayman.",
      'Всё работает! Теперь свой код: волшебный шар. Выведи случайный ответ из списка answers. Я проверю сотни раз и на другом списке.',
      'Everything works! Now your own code: a magic ball. Print a random answer from the answers list. I’ll test it hundreds of times and on another list.'),
    ask: L3("Sehrli sharni yozing", 'Напиши волшебный шар', 'Write the magic ball'),
    ok: L3("Ura! Shar javob beryapti!", 'Ура! Шар отвечает!', 'Hooray! The ball answers!'),
    hints: [
      L3("Kerak: tasodifiy indeks va answers dan shu indeksdagi javob.", 'Нужно: случайный индекс и ответ из answers по этому индексу.', 'You need: a random index and the answer from answers at that index.'),
      L3("Indeks: Math.floor, ichida Math.random ko'paytirish answers.length.", 'Индекс: Math.floor, внутри Math.random умножить на answers.length.', 'The index: Math.floor with Math.random times answers.length inside.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noRandom: L3("Math.random yo'q: tasodif qayerdan keladi?", 'Нет Math.random: откуда возьмётся случайность?', 'There’s no Math.random: where would the randomness come from?'),
    noLog: L3("Konsol bo'sh: javobni console.log bilan chiqaring.", 'Консоль пуста: выведи ответ через console.log.', 'The console is empty: print the answer with console.log.'),
    text: L3("Javob ro'yxatdagidek chiqsin: faqat answers dan biri.", 'Ответ должен быть как в списке: только один из answers.', 'The answer should be exactly from the list: just one of answers.'),
    no: L3("Hali tayyor emas: ro'yxatga qarang.", 'Пока не готово: посмотри на чек-лист.', 'Not ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi o'yin o'zi tasodifan tanlaydi!", 'Теперь игра сама выбирает случайно!', 'Now the game picks at random by itself!') },
      { k: 'a', text: L3("Indeks: Math.floor, ichida Math.random ko'paytirish length.", 'Индекс: Math.floor, внутри Math.random умножить на length.', 'The index: Math.floor with Math.random times length inside.') },
      { k: 'b', text: L3("Massiv uchun bir qo'shilmaydi: indekslar noldan.", 'Для массива один не прибавляют: индексы с нуля.', 'For an array you don’t add one: indexes start at zero.') },
      { k: 'c', text: L3("Qo'lda son emas, length yozing: ro'yxat o'sganda ham ishlaydi.", 'Пиши не число руками, а length: так работает и когда список растёт.', 'Write length, not a number by hand: it works even when the list grows.') },
      { k: null, text: L3("Keyingi darsda vaqt bilan ishlaymiz: setTimeout. Ko'rishguncha!", 'На следующем уроке поработаем со временем: setTimeout. До встречи!', 'Next lesson we’ll work with time: setTimeout. See you!') }
    ],
    roles: {
      a: L3("Math.floor(Math.random() * list.length)", 'Math.floor(Math.random() * list.length)', 'Math.floor(Math.random() * list.length)'),
      b: L3("list[i]", 'list[i]', 'list[i]'),
      c: L3("list.length", 'list.length', 'list.length')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
