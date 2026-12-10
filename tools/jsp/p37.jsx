// =============================================================================
// ===== ПРАКТИКА 37 · «Yangi massiv» · к теме 37 «Преобразование массива: map» =====
// ЗАМЫСЕЛ (10.12.2026). Коди хочет список имён команды: map с функцией без return даёт [undefined, undefined, undefined].
// Ученик: map в рамке (скрытая команда) → что вернуть: цена плюс 5 (рамка; скрытые цены) → почини вывод старого массива:
// map не меняет prices, ответ — в новой коробке (доп. — нет return) → свои ярлыки героев «Ali: 3» (скрытые герои).
// =============================================================================
const META = {
  lessonId: 'javascript-21p-preobrazovanie-massiva',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "37-amaliyot. Yangi massiv", ru: 'Практика 37. Новый массив', en: 'Practice 37. A new array' }
};
const TM = ['let team = [', '  { name: "Ali", coins: 50 },', '  { name: "Lola", coins: 120 },', '  { name: "Sardor", coins: 90 }', '];'];
const TM2 = ['let team = [', '  { name: "Bek", coins: 10 },', '  { name: "Zara", coins: 70 }', '];'];
const P0 = 'let prices = [5, 10, 20];';
const H0 = ['let heroes = [', '  { name: "Ali", level: 3 },', '  { name: "Lola", level: 5 },', '  { name: "Sardor", level: 2 }', '];'];
const H2 = ['let heroes = [', '  { name: "Bek", level: 7 },', '  { name: "Zara", level: 1 }', '];'];
const ref = (code) => jpRun({ pre: [], post: [] }, code).out;
const GN = (b) => ['function getName(p) {', '  ' + b + ';', '}'];

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Shablon satrlar", 'Шаблонные строки', 'Template strings'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("map", 'map', 'map'), },
    { ico: 'coin', c: '#F59E0B', name: L3("Narxlar", 'Цены', 'Prices') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'star', c: '#FA4F28', name: L3("Yorliqlar", 'Ярлыки', 'Labels') }
  ],
  hook: { code: () => TM.concat(GN('p.name'), ['let names = team.map(getName);', 'console.log(names);']) },
  ownPre: () => H0,
  ownDefault: () => ['function label(h) {', '  return h.name + ": " + h.level;', '}', 'let labels = heroes.map(label);', 'console.log(labels);'].join('\n'),
  tasks: [
    // З1 · map в рамке. Скрытая команда из двух.
    () => {
      const code = (v) => TM.concat(GN('return p.name'), ['let names = team.' + v + '(getName);', 'console.log(names);']).join('\n');
      const want = ref(code('map'));
      const w2 = ref(code('map').replace(TM.join('\n'), TM2.join('\n')));
      return jpTask(1, {
        kind: 'slot-map', code0: code(''), answer: code('map'), ph: L3("buyruq", 'команда', 'command'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([[TM.join('\n'), TM2.join('\n')]]), w2) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const o = String(R.out[0] || '');
          if (o === 'undefined') return C.t1.each;
          if (/^\{/.test(o)) return C.t1.find;
          if (/^\(\d+\)\s*\[\{/.test(o)) return C.t1.filter;
          return C.t1.no;
        },
        sample: ['let names = team.map(getName);'],
        drill: (() => {
          const dc = (v) => TM.concat(GN('return p.' + v), ['let names = team.map(getName);', 'console.log(names);']).join('\n');
          return { code0: dc(''), answer: dc('name'), want,
            goal: (R) => (jpSame(R, want) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · что вернуть: цена плюс 5. Скрытые цены.
    () => {
      const code = (v) => [P0, 'function up(p) {', '  return ' + v + ';', '}', 'let sale = prices.map(up);', 'console.log(sale);'].join('\n');
      const want = ref(code('p + 5'));
      const w2 = ref(code('p + 5').replace(P0, 'let prices = [1, 2];'));
      return jpTask(2, {
        kind: 'slot-return', code0: code(''), answer: code('p + 5'), ph: L3("yangi narx", 'новая цена', 'new price'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([[P0, 'let prices = [1, 2];']]), w2) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (jpSame(R, want)) return C.t2.byHand;
          if (/prices\s*\+/.test(R.src)) return C.t2.whole;
          return C.t2.no;
        },
        sample: ['  return p + 5;'],
        drill: (() => {
          const dc = (v) => [P0, 'function up(p) {', '  return p + 5;', '}', 'let sale = prices.' + v + '(up);', 'console.log(sale);'].join('\n');
          return { code0: dc(''), answer: dc('map'), want,
            goal: (R) => (jpSame(R, want) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · map не меняет prices: ответ — в новой коробке, выводить её.
    () => {
      const body = (fix) => [P0, 'function double(p) {', '  return p * 2;', '}'].concat(fix ? ['let big = prices.map(double);', 'console.log(big);'] : ['prices.map(double);', 'console.log(prices);']).join('\n');
      const want = ref(body(true));
      const w2 = ref(body(true).replace(P0, 'let prices = [3, 4];'));
      return jpTask(3, {
        kind: 'fix-map-store', show0: true, code0: body(false), answer: body(true), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([[P0, 'let prices = [3, 4];']]), w2) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (jpSame(R, ref(body(false)))) return C.t3.old;
          if (jpSame(R, want)) return C.t3.byHand;
          return C.t3.no;
        },
        sample: ['let big = prices.map(double);', 'console.log(big);'],
        drill: (() => {
          const dc = (x) => [P0, 'function double(p) {', '  ' + x + 'p * 2;', '}', 'let big = prices.map(double);', 'console.log(big);'].join('\n');
          return { show0: true, code0: dc(''), answer: dc('return '), want,
            goal: (R) => (jpSame(R, want) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свои ярлыки: «Ali: 3» для каждого героя через map. Скрытые герои.
    (pk, store) => {
      const want = ref(H0.join('\n') + '\n' + PR.ownDefault(pk));
      const w2 = ref(H2.join('\n') + '\n' + PR.ownDefault(pk));
      return jpTask(4, {
        kind: 'own-map', big: true, pre: H0, code0: '', answer: PR.ownDefault(pk), want,
        list: [
          { t: L3("map bilan, natija qutida", 'через map, результат в коробке', 'with map, the result in a box'), ok: (R) => !R.err && /let\s+\w+\s*=\s*heroes\.map\(/.test(R.src) },
          { t: L3("funksiya return qiladi", 'функция делает return', 'the function uses return'), ok: (R) => !R.err && /return/.test(R.src) && !/undefined/.test(R.out.join(' ')) },
          { t: L3("yorliqlar «Ali: 3» kabi", 'ярлыки как «Ali: 3»', 'labels like “Ali: 3”'), ok: (R) => jpSame(R, want) },
          { t: L3("boshqa qahramonlarda ham ishlaydi", 'работает и с другими героями', 'works with other heroes too'), ok: (R) => jpSame(R.with([[H0.join('\n'), H2.join('\n')]]), w2) }
        ],
        goal: (R) => {
          if (R.err) return false;
          if (!/\.map\(/.test(R.src)) return C.t4.noMap;
          if (/undefined/.test(R.out.join(' '))) return /return/.test(R.src) ? C.t4.noProp : C.t4.noReturn;
          if (R.out.length !== 1) return C.t4.oneLog;
          if (!jpSame(R, want)) return /heroes\)$/.test(R.src.trim()) || jpSame(R, ref(H0.join('\n') + '\nconsole.log(heroes);')) ? C.t4.old : C.t4.text;
          if (!jpSame(R.with([[H0.join('\n'), H2.join('\n')]]), w2)) return C.t4.byHand;
          return null;
        },
        sample: ['function label(h) {', '  return ...;', '}', 'let labels = heroes.map(label);', 'console.log(labels);'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Ismlar", 'Имена', 'Names'),
    say: L3("Salom! Jamoadan faqat ismlar ro'yxatini yasamoqchiman. map va getName funksiyasini yozdim. Ishga tushiring!",
      'Привет! Хочу сделать из команды список одних имён. Написал map и функцию getName. Запусти!',
      'Hi! I want to make a list of just the names from the team. I wrote map and a getName function. Run it!'),
    broke: L3("Ismlar o'rnida undefined!", 'Вместо имён — undefined!', 'undefined instead of names!'),
    done: L3("Tushundim: map har bir element uchun funksiyani chaqiradi va javoblarini yangi massivga teradi. Javob return bilan beriladi. return yo'q bo'lsa, javob undefined. To'rtta topshiriqda sinaymiz.",
      'Понял: map вызывает функцию для каждого элемента и складывает её ответы в новый массив. Ответ отдаётся через return. Нет return — ответ undefined. Проверим в четырёх заданиях.',
      'Got it: map calls the function for each element and puts its answers into a new array. The answer is given with return. No return means the answer is undefined. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Ismlar ro'yxatini yasaymiz", 'Сделаем список имён', 'Let’s make the name list')
  },
  t1: {
    eyebrow: L3("map", 'map', 'map'),
    say: L3("Boshlaymiz! return qo'shildi. Qaysi buyruq har bir javobdan yangi massiv yasaydi? Ramkaga yozing.",
      'Начнём! return добавлен. Какая команда делает новый массив из каждого ответа? Впиши в рамку.',
      'Let’s start! return is added. Which command makes a new array from every answer? Type it in the box.'),
    ask: L3("Ramkaga buyruq nomini yozing", 'Впиши в рамку имя команды', 'Type the command name in the box'),
    ok: L3("Zo'r! Faqat ismlar!", 'Отлично! Одни имена!', 'Great! Just the names!'),
    hints: [
      L3("«Xarita, aylantir» inglizcha: map.", '«Преобразовать» — map.', '“Transform” — map.'),
      L3("map: uch harf.", 'map: три буквы.', 'map: three letters.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    filter: L3("Butun obyektlar chiqdi: filter ajratadi, o'zgartirmaydi. Javoblardan massiv yasaydigani map.", 'Вышли целые объекты: filter отбирает, а не меняет. Массив из ответов делает map.', 'Whole objects printed: filter picks, it doesn’t change. map makes an array of the answers.'),
    find: L3("find bitta narsa beradi. Har biri uchun javob kerak: map.", 'find отдаёт одну вещь. Нужен ответ для каждого: map.', 'find gives one item. You need an answer for each one: map.'),
    each: L3("undefined chiqdi: forEach hech narsa qaytarmaydi. Yangi massivni map beradi.", 'Вышло undefined: forEach ничего не возвращает. Новый массив даёт map.', 'undefined printed: forEach returns nothing. map gives a new array.'),
    no: L3("Hali emas: konsolda ismlar massivi chiqsin.", 'Пока нет: в консоли должен выйти массив имён.', 'Not yet: the console should show the array of names.'),
    drill: L3("funksiya nimani qaytarsin? ism", 'что должна вернуть функция? имя', 'what should the function return? the name'),
    drillNo: L3("Hali emas: ism name xossasida.", 'Пока нет: имя — в свойстве name.', 'Not yet: the name is in the name property.')
  },
  t2: {
    eyebrow: L3("Narxlar", 'Цены', 'Prices'),
    say: L3("Ismlar tayyor! Endi narxlar: har bir narxga 5 tanga qo'shilsin. Funksiya nimani qaytaradi? Ramkaga yozing. Men boshqa narxlarda ham sinayman.",
      'Имена готовы! Теперь цены: к каждой цене прибавим 5 монет. Что возвращает функция? Впиши в рамку. Я проверю и на других ценах.',
      'Names are done! Now prices: add 5 coins to each price. What does the function return? Type it in the box. I’ll test other prices too.'),
    ask: L3("Ramkaga yangi narxni yozing", 'Впиши в рамку новую цену', 'Type the new price in the box'),
    ok: L3("Ajoyib! Hamma narx yangilandi!", 'Класс! Все цены обновились!', 'Awesome! All the prices are updated!'),
    hints: [
      L3("Bitta narx p parametrida keladi.", 'Одна цена приходит в параметр p.', 'One price comes in the parameter p.'),
      L3("p plyus 5.", 'p плюс 5.', 'p plus 5.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    byHand: L3("Boshqa narxlarda ishlamadi: sonlar qo'lda yozilgan. p dan hisoblang.", 'С другими ценами не сработало: числа написаны руками. Считай от p.', 'It didn’t work with other prices: the numbers were typed by hand. Calculate from p.'),
    whole: L3("Butun massivga qo'shib bo'lmaydi: bitta narx p da.", 'К целому массиву не прибавишь: одна цена — в p.', 'You can’t add to the whole array: one price is in p.'),
    no: L3("Hali emas: har bir narx 5 ga oshsin.", 'Пока нет: каждая цена должна вырасти на 5.', 'Not yet: each price should go up by 5.'),
    drill: L3("qaysi buyruq yangi massiv yasaydi?", 'какая команда делает новый массив?', 'which command makes a new array?'),
    drillNo: L3("Hali emas: javoblardan yangi massivni map yasaydi.", 'Пока нет: новый массив из ответов делает map.', 'Not yet: map makes the new array of answers.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ikkalasi tayyor! Bu kod narxlarni ikki baravar qilishi kerak, lekin konsolda eski narxlar chiqyapti. map javobi qayerga ketdi? Tuzating.",
      'Оба готовы! Этот код должен удвоить цены, а в консоли старые цены. Куда делся ответ map? Почини.',
      'Both done! This code should double the prices, but the console shows the old prices. Where did map’s answer go? Fix it.'),
    ask: L3("Ikki baravar narxlar chiqsin", 'Пусть выйдут удвоенные цены', 'Make the doubled prices print'),
    ok: L3("Mana bu ish! Yangi massiv qutida!", 'Вот это да! Новый массив в коробке!', 'That’s it! The new array is in a box!'),
    hints: [
      L3("map eski massivni o'zgartirmaydi: yangisini qaytaradi.", 'map не меняет старый массив: он возвращает новый.', 'map doesn’t change the old array: it returns a new one.'),
      L3("map javobini yangi big qutisiga soling, keyin big ni chiqaring.", 'Положи ответ map в новую коробку big, потом выведи big.', 'Put map’s answer in a new box called big, then print big.'),
      L3("Namunada oxiri to'liq yozilgan.", 'В образце конец целиком.', 'The example shows the end in full.')
    ],
    old: L3("Hamon eski narxlar: map prices ni o'zgartirmadi. Javobni yangi qutiga soling.", 'Всё ещё старые цены: map не изменил prices. Положи ответ в новую коробку.', 'Still the old prices: map didn’t change prices. Put the answer in a new box.'),
    byHand: L3("Boshqa narxlarda ishlamadi: sonlar qo'lda yozilgan.", 'С другими ценами не сработало: числа написаны руками.', 'It didn’t work with other prices: the numbers were typed by hand.'),
    no: L3("Hali emas: ikki baravar narxlar chiqsin.", 'Пока нет: должны выйти удвоенные цены.', 'Not yet: the doubled prices should print.'),
    drill: L3("bu yerda undefined lar chiqyapti", 'здесь выходят undefined', 'here undefined is printed'),
    drillNo: L3("Hali emas: funksiya javobni return bilan bersin.", 'Пока нет: функция должна отдать ответ через return.', 'Not yet: the function should give the answer with return.')
  },
  t4: {
    eyebrow: L3("Yorliqlar", 'Ярлыки', 'Labels'),
    say: L3("Hammasi ishlayapti! Endi o'z kodingiz: heroes massivi bor. map bilan har bir qahramondan «Ali: 3» kabi yorliq yasang, ya'ni ism, ikki nuqta, bo'sh joy va daraja. Yorliqlar massivini chiqaring. Men boshqa qahramonlarda ham sinayman.",
      'Всё работает! Теперь свой код: есть массив heroes. Через map сделай из каждого героя ярлык вида «Ali: 3», то есть имя, двоеточие, пробел и уровень. Выведи массив ярлыков. Я проверю и на других героях.',
      'Everything works! Now your own code: there’s a heroes array. With map turn each hero into a label like “Ali: 3”, that is the name, a colon, a space and the level. Print the array of labels. I’ll test other heroes too.'),
    ask: L3("Yorliqlar massivini yasang", 'Сделай массив ярлыков', 'Make the array of labels'),
    ok: L3("Ura! Har bir qahramonning yorlig'i bor!", 'Ура! У каждого героя есть ярлык!', 'Hooray! Every hero has a label!'),
    hints: [
      L3("Kerak: bitta qahramon uchun funksiya, map, natija qutida, console.log.", 'Нужно: функция для одного героя, map, результат в коробке, console.log.', 'You need: a function for one hero, map, the result in a box, console.log.'),
      L3("Funksiya return qiladi: h.name plyus ikki nuqta va bo'sh joy, plyus h.level.", 'Функция возвращает: h.name плюс двоеточие с пробелом, плюс h.level.', 'The function returns: h.name plus a colon and a space, plus h.level.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noMap: L3("map yo'q: bu topshiriq map haqida.", 'Нет map: это задание про map.', 'There’s no map: this task is about map.'),
    noReturn: L3("undefined chiqdi: funksiya javobni return bilan bersin.", 'Вышло undefined: функция должна отдать ответ через return.', 'undefined printed: the function should give the answer with return.'),
    noProp: L3("undefined chiqdi: xossa nomlarini tekshiring, name va level.", 'Вышло undefined: проверь имена свойств, name и level.', 'undefined printed: check the property names, name and level.'),
    oneLog: L3("Yorliqlar massivini bitta console.log bilan chiqaring.", 'Выведи массив ярлыков одним console.log.', 'Print the array of labels with one console.log.'),
    old: L3("Eski heroes chiqdi: map javobini chiqaring.", 'Вышел старый heroes: выводи ответ map.', 'The old heroes printed: print map’s answer.'),
    text: L3("Yorliq boshqacha: «Ali: 3» kabi bo'lsin.", 'Ярлык другой: он должен быть как «Ali: 3».', 'The label is different: it should be like “Ali: 3”.'),
    byHand: L3("Boshqa qahramonlarda ishlamadi: matn qo'lda yozilgan.", 'С другими героями не сработало: текст написан руками.', 'It didn’t work with other heroes: the text was typed by hand.'),
    no: L3("Hali tayyor emas: ro'yxatga qarang.", 'Пока не готово: посмотри на чек-лист.', 'Not ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi bitta massivdan yangisini yasay olasiz!", 'Теперь ты умеешь делать из одного массива другой!', 'Now you can make one array from another!') },
      { k: 'a', text: L3("map har bir element uchun javob oladi va yangi massiv yasaydi.", 'map берёт ответ для каждого элемента и делает новый массив.', 'map takes an answer for every element and makes a new array.') },
      { k: 'b', text: L3("Javobni funksiya return bilan beradi.", 'Ответ функция отдаёт через return.', 'The function gives the answer with return.') },
      { k: 'c', text: L3("Eski massiv o'zgarmaydi: yangisi qutiga solinadi.", 'Старый массив не меняется: новый кладут в коробку.', 'The old array doesn’t change: the new one goes in a box.') },
      { k: null, text: L3("Keyingi darsda matnni qulayroq yig'amiz: shablon satrlar. Ko'rishguncha!", 'На следующем уроке будем собирать текст удобнее: шаблонные строки. До встречи!', 'Next lesson we’ll build text more easily: template strings. See you!') }
    ],
    roles: {
      a: L3("team.map(getName)", 'team.map(getName)', 'team.map(getName)'),
      b: L3("return p.name", 'return p.name', 'return p.name'),
      c: L3("let big", 'let big', 'let big')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
