// =============================================================================
// ===== ПРАКТИКА 20 · «Narsalar ro'yxati» · к теме 20 «Перебор массива циклом» =====
// ЗАМЫСЕЛ (09.12.2026). Коди выводит сумку циклом до 3, а вещей уже пять — две потерялись. Ученик: inv.length
// в условии (рамка; скрытые сумки из 3 и 6) → строка вывода с номером с единицы (рамка; скрытая сумка) → почини
// <= в сумме цен (NaN; скрытый список цен) → свой список: массив, for по length, вывод arr[i] (скрытый прогон:
// к массиву добавлена вещь — она тоже должна выйти).
// =============================================================================
const META = {
  lessonId: 'javascript-11p2-cikly',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "20-amaliyot. Narsalar ro'yxati", ru: 'Практика 20. Список вещей', en: 'Practice 20. The item list' }
};
const P20 = {
  sword: L3("qilich", 'меч', 'sword'),
  shield: L3("qalqon", 'щит', 'shield'),
  key: L3("kalit", 'ключ', 'key'),
  apple: L3("olma", 'яблоко', 'apple'),
  map: L3("xarita", 'карта', 'map'),
  bread: L3("non", 'хлеб', 'bread'),
  water: L3("suv", 'вода', 'water'),
  rope: L3("arqon", 'верёвка', 'rope'),
  total: L3("Jami: ", 'Итого: ', 'Total: '),
  player: L3("O'yinchi: ", 'Игрок: ', 'Player: ')
};
const q = (s) => '"' + s + '"';
const arr = (pk, list) => '[' + list.map((x) => q(pk(x))).join(', ') + ']';
const FIVE = [P20.sword, P20.shield, P20.key, P20.apple, P20.map];
// Первый массив в коде ученика и тот же массив с ещё одной вещью.
const p20Lit = (code) => { const m = /=\s*(\[[^\[\]]*\])/.exec(jpQuotes(code)); return m ? m[1] : null; };
const p20Grow = (lit) => (/["'`]/.test(lit) ? lit.replace(/\]$/, ', "Zzz"]') : lit.replace(/\]$/, ', 999]')).replace(/\[\s*,\s*/, '[');
const p20For = (src) => /\bfor\s*\(\s*(let|var)\s+\w+\s*=[^;]*;[^;]*;[^)]*\)/.test(src);

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Obyektlar: nuqta orqali xossalar", 'Объекты: свойства через точку', 'Objects: properties with a dot'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Ro'yxat", 'Список', 'List') },
    { ico: 'book', c: '#0FA38E', name: L3("Raqamlar", 'Номера', 'Numbers') },
    { ico: 'coin', c: '#F59E0B', name: L3("Narxlar", 'Цены', 'Prices') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening ro'yxatim", 'Мой список', 'My list') }
  ],
  hook: { code: (pk) => ['let inv = ' + arr(pk, FIVE) + ';', 'for (let i = 0; i < 3; i++) {', '  console.log(inv[i]);', '}'] },
  ownDefault: (pk) => ['let team = ["Ali", "Lola", "Sardor"];', 'for (let i = 0; i < team.length; i++) {', '  console.log("' + pk(P20.player) + '" + team[i]);', '}'].join('\n'),
  tasks: [
    // З1 · условие i < inv.length. Скрытые сумки из 3 и 6 вещей.
    (pk) => {
      const L0 = 'let inv = ' + arr(pk, FIVE) + ';';
      const code = (v) => [L0, 'for (let i = 0; i < ' + v + '; i++) {', '  console.log(inv[i]);', '}'].join('\n');
      const three = [[L0, 'let inv = ' + arr(pk, [P20.bread, P20.water, P20.rope]) + ';']];
      const six = [[L0, 'let inv = ' + arr(pk, FIVE.concat([P20.rope])) + ';']];
      return jpTask(1, {
        kind: 'slot-loop-len', code0: code(''), answer: code('inv.length'), ph: L3("narsalar soni", 'число вещей', 'the item count'),
        want: FIVE.map(pk),
        goal: (R) => (jpSame(R, FIVE.map(pk)) && jpSame(R.with(three), [P20.bread, P20.water, P20.rope].map(pk)) && jpSame(R.with(six), FIVE.concat([P20.rope]).map(pk)) ? null : false),
        why: (R) => {
          const c = (/for\s*\([^;]*;([^;]*);/.exec(jpQuotes(R.code)) || [])[1] || '';
          if (/length\s*\(/.test(c)) return C.t1.call;
          if (R.err) return null;
          if (/undefined/.test(R.out.join(' '))) return C.t1.over;
          if (!R.out.length) return /\.\w+/.test(c) && !/\.length\b/.test(c) ? C.t1.typo : C.t1.never;
          if (jpSame(R, FIVE.map(pk))) return C.t1.byHand;
          if (R.out.length === 4) return C.t1.short;
          return C.t1.no;
        },
        sample: ['for (let i = 0; i < inv.length; i++) {'],
        drill: (() => {
          const D = 'let team = ["Ali", "Lola", "Sardor"];';
          const dc = (v) => [D, 'for (let i = 0; i < ' + v + '; i++) {', '  console.log(team[i]);', '}'].join('\n');
          return { code0: dc(''), answer: dc('team.length'), want: ['Ali', 'Lola', 'Sardor'],
            goal: (R) => (jpSame(R, ['Ali', 'Lola', 'Sardor']) && jpSame(R.with([[D, 'let team = ["Ali", "Lola"];']]), ['Ali', 'Lola']) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · строка вывода с номером с единицы: «1. qilich». Скрытая сумка из 3 вещей.
    (pk) => {
      const L0 = 'let inv = ' + arr(pk, FIVE) + ';';
      const code = (v) => [L0, 'for (let i = 0; i < inv.length; i++) {', '  console.log(' + v + ');', '}'].join('\n');
      const want = FIVE.map((x, i) => (i + 1) + '. ' + pk(x));
      const three = [[L0, 'let inv = ' + arr(pk, [P20.bread, P20.water, P20.rope]) + ';']];
      return jpTask(2, {
        kind: 'slot-loop-line', code0: code(''), answer: code('(i + 1) + ". " + inv[i]'), ph: L3("raqam va narsa", 'номер и вещь', 'number and item'),
        want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with(three), [P20.bread, P20.water, P20.rope].map((x, i) => (i + 1) + '. ' + pk(x))) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const o = R.out.map(String);
          if (o.length && /^0\./.test(o[0])) return C.t2.zero;
          if (o.length && (/^\(\d\)/.test(o[0]) || /,/.test(o[0]))) return C.t2.whole;
          if (o.length && o.every((x, i) => x === pk(FIVE[i]))) return C.t2.noNum;
          if (o.length && /^\d+\. \d+$/.test(o[0])) return C.t2.index;
          if (o.length && /^01\./.test(o[0]) || /^\d{2,}\./.test(o[1] || '')) return C.t2.glue;
          if (jpSame(R, want)) return C.t2.byHand;
          return C.t2.no;
        },
        sample: ['  console.log((i + 1) + ". " + inv[i]);'],
        drill: (() => {
          const D = 'let team = ["Ali", "Lola"];';
          const dc = (v) => [D, 'for (let i = 0; i < team.length; i++) {', '  console.log(' + v + ');', '}'].join('\n');
          const w = [pk(P20.player) + 'Ali', pk(P20.player) + 'Lola'];
          return { code0: dc(''), answer: dc('"' + pk(P20.player) + '" + team[i]'), want: w,
            goal: (R) => (jpSame(R, w) && jpSame(R.with([[D, 'let team = ["Sardor"];']]), [pk(P20.player) + 'Sardor']) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини <= в сумме цен: лишний круг даёт undefined, сумма — NaN. Скрытый список цен.
    (pk) => {
      const P0 = 'let prices = [5, 10, 20];';
      const body = (op) => [P0, 'let total = 0;', 'for (let i = 0; i ' + op + ' prices.length; i++) {', '  total = total + prices[i];', '}', 'console.log("' + pk(P20.total) + '" + total);'].join('\n');
      const want = [pk(P20.total) + '35'];
      return jpTask(3, {
        kind: 'fix-loop-lte', show0: true, code0: body('<='), answer: body('<'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([[P0, 'let prices = [1, 2, 3, 4];']]), [pk(P20.total) + '10']) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (/NaN/.test(R.out.join(' '))) return C.t3.nan;
          if (jpSame(R, want)) return C.t3.byHand;
          return C.t3.no;
        },
        sample: ['for (let i = 0; i < prices.length; i++) {'],
        drill: (() => {
          const D = 'let team = ["Ali", "Lola", "Sardor"];';
          const b = (s) => [D, 'for (let i = ' + s + '; i < team.length; i++) {', '  console.log(team[i]);', '}'].join('\n');
          return { show0: true, code0: b('1'), answer: b('0'), want: ['Ali', 'Lola', 'Sardor'],
            goal: (R) => (jpSame(R, ['Ali', 'Lola', 'Sardor']) && jpSame(R.with([[D, 'let team = ["Zara", "Bek"];']]), ['Zara', 'Bek']) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой список: массив, for по length, вывод arr[i]. Скрытый прогон: в массив добавлена вещь.
    (pk, store) => jpTask(4, {
      kind: 'own-loop-array', big: true, code0: '', answer: PR.ownDefault(pk),
      list: [
        { t: L3("massiv: kamida 3 ta narsa", 'массив: не меньше 3 вещей', 'an array with at least 3 items'), ok: (R) => !R.err && jpMemOf(R).some((b) => Array.isArray(b.val) && b.val.length >= 3) },
        { t: L3("for, shartda length", 'for, в условии length', 'for with length in the condition'), ok: (R) => !R.err && p20For(R.src) && /for\s*\([^;]*;[^;]*\.length[^;]*;/.test(R.src) },
        { t: L3("ichida nom[i]", 'внутри имя[i]', 'name[i] inside'), ok: (R) => !R.err && /\w\s*\[\s*i\s*\]/.test(R.src) },
        { t: L3("hammasi chiqdi, yangi narsa ham", 'вышли все, и новая вещь тоже', 'all came out, a new item too'), ok: (R) => !R.err && p20Ok(R) }
      ],
      goal: (R) => {
        if (R.err) return false;
        const box = jpMemOf(R).find((b) => Array.isArray(b.val));
        if (!box) return C.t4.noArr;
        if (box.val.length < 3) return C.t4.few;
        if (!p20For(R.src)) return C.t4.noFor;
        if (!/\w\s*\[\s*i\s*\]/.test(R.src)) return C.t4.noIdx;
        if (/undefined/.test(R.out.join(' '))) return C.t4.over;
        if (!/for\s*\([^;]*;[^;]*\.length[^;]*;/.test(R.src)) return C.t4.byHand;
        if (!p20Ok(R)) return C.t4.missed;
        return null;
      },
      sample: ['let list = ["...", "...", "..."];', 'for (let i = 0; i < list.length; i++) {', '  console.log(list[i]);', '}'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};
// Свой список: с ещё одной вещью в массиве она тоже выходит, и все прежние вещи на месте.
function p20Ok(R) {
  const lit = p20Lit(R.code);
  if (!lit) return false;
  const H = R.with([[lit, p20Grow(lit)]]);
  const box = jpMemOf(R).find((b) => Array.isArray(b.val));
  if (!box || H.err) return false;
  const s = H.out.join(' | ');
  return (s.indexOf('Zzz') >= 0 || s.indexOf('999') >= 0) && box.val.every((v) => s.indexOf(String(v)) >= 0);
}

const C = {
  s1: {
    eyebrow: L3("Ro'yxat", 'Список', 'List'),
    say: L3("Salom! Sumkamdagi narsalarni sikl bilan bittalab chiqaraman. Sikl uch marta aylanadi. Qani, ishga tushiring: hammasi chiqarmikan?",
      'Привет! Вывожу вещи из сумки циклом, по одной. Цикл делает три круга. Запусти: все ли выйдут?',
      'Hi! I’m printing the items in my bag one by one with a loop. The loop goes round three times. Run it: will they all come out?'),
    broke: L3("Faqat uchta! Sumkada beshta narsa-ku, xarita bilan olma yo'qoldi.", 'Только три! В сумке же пять вещей: карта и яблоко потерялись.', 'Only three! There are five items in the bag: the map and the apple got lost.'),
    done: L3("Shartga sonni qo'lda yozibman. Sumka o'sdi, son esa eskicha qoldi. To'g'risi: i kichik inv.length, ya'ni sikl sumkada nechta narsa bo'lsa, shuncha aylanadi. i noldan boshlanadi va har aylanishda inv[i] navbatdagi narsani beradi. To'rtta topshiriqda ro'yxatlar bilan ishlaymiz.",
      'Я написал число в условии руками. Сумка выросла, а число осталось старым. Правильно так: i меньше inv.length, то есть цикл делает столько кругов, сколько вещей в сумке. i начинается с нуля, и на каждом круге inv[i] даёт следующую вещь. В четырёх заданиях поработаем со списками.',
      'I typed the number in the condition by hand. The bag grew, but the number stayed old. The right way: i less than inv.length, that is the loop goes round as many times as there are items. i starts at zero, and each round inv[i] gives the next item. We’ll work with lists in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Ro'yxatlar bilan ishlaymiz", 'Поработаем со списками', 'Let’s work with lists')
  },
  t1: {
    eyebrow: L3("Ro'yxat", 'Список', 'List'),
    say: L3("Boshlaymiz! Shartga sonni qo'lda emas, sumkaning o'zidan oling: unda nechta narsa bor. Ramkaga yozing. Men uchta va oltita narsali sumkalarda ham sinayman.",
      'Начнём! В условие число бери не руками, а у самой сумки: сколько в ней вещей. Впиши в рамку. Я проверю с сумками из трёх и из шести вещей.',
      'Let’s start! Take the number in the condition from the bag itself, not by hand: how many items it has. Type it in the box. I’ll test with three-item and six-item bags too.'),
    ask: L3("Ramkaga sumkadagi narsalar sonini yozing", 'Впиши в рамку число вещей в сумке', 'Type the bag’s item count in the box'),
    ok: L3("Zo'r! Sumka qanday bo'lmasin, hamma narsa chiqadi!", 'Отлично! Какой бы ни была сумка, выходят все вещи!', 'Great! Whatever the bag, every item comes out!'),
    hints: [
      L3("Massivda nechta narsa borligini qaysi xossa aytadi?", 'Какое свойство говорит, сколько вещей в массиве?', 'Which property tells how many items an array has?'),
      L3("inv, nuqta, length. Qavs kerak emas.", 'inv, точка, length. Скобки не нужны.', 'inv, a dot, length. No brackets needed.'),
      L3("Namunada shart ko'rinib turibdi.", 'В образце видно условие.', 'The example shows the condition.')
    ],
    over: L3("Oxirida undefined: sikl sumka tashqarisiga chiqib ketdi. Kichik belgisi va length yetarli.", 'В конце undefined: цикл вышел за край сумки. Хватит знака «меньше» и length.', 'There’s an undefined at the end: the loop went past the end of the bag. The less-than sign and length are enough.'),
    byHand: L3("Bu sumkada to'g'ri, lekin boshqa sumkalarda yo'q: son qo'lda yozilgan. Uni length dan oling.", 'С этой сумкой верно, а с другими нет: число написано руками. Бери его из length.', 'Right with this bag, but not with others: the number was typed by hand. Take it from length.'),
    short: L3("Bitta narsa yo'qoldi: minus bir kerak emas.", 'Одна вещь потерялась: минус один здесь не нужен.', 'One item went missing: no minus one needed here.'),
    typo: L3("Sikl bir marta ham aylanmadi: xossa nomi boshqacha yozilgan. Aynan length bo'lsin.", 'Цикл не сделал ни одного круга: имя свойства написано иначе. Нужно ровно length.', 'The loop didn’t go round once: the property name is spelled differently. It must be exactly length.'),
    never: L3("Sikl bir marta ham aylanmadi: shart boshidanoq false.", 'Цикл не сделал ни одного круга: условие сразу false.', 'The loop didn’t go round once: the condition was false from the start.'),
    call: L3("length xossa, buyruq emas: undan keyin qavs qo'yilmaydi.", 'length — свойство, не команда: скобки после него не ставят.', 'length is a property, not a command: no brackets after it.'),
    no: L3("Hali emas: beshala narsa chiqsin.", 'Пока нет: должны выйти все пять вещей.', 'Not yet: all five items should come out.'),
    drill: L3("jamoaning hammasini chiqaring", 'выведи всю команду', 'print the whole team'),
    drillNo: L3("Hali emas: team nuqta length.", 'Пока нет: team точка length.', 'Not yet: team dot length.')
  },
  t2: {
    eyebrow: L3("Raqamlar", 'Номера', 'Numbers'),
    say: L3("Ro'yxat tayyor! Endi raqamli ro'yxat kerak: «1. qilich», «2. qalqon». i noldan boshlanadi, raqam esa birdan. Ramkaga console.log ichidagi qismni yozing.",
      'Список готов! Теперь нужен нумерованный: «1. меч», «2. щит». i начинается с нуля, а номер — с единицы. Впиши в рамку то, что внутри console.log.',
      'The list is done! Now we need a numbered one: “1. sword”, “2. shield”. i starts at zero, but the number starts at one. Type what goes inside the console.log in the box.'),
    ask: L3("Ramkaga raqam va narsani yozing", 'Впиши в рамку номер и вещь', 'Type the number and the item in the box'),
    ok: L3("Ajoyib! Ro'yxat birdan boshlanadi, xuddi daftardagidek!", 'Класс! Список начинается с единицы, как в тетради!', 'Awesome! The list starts at one, just like in a notebook!'),
    hints: [
      L3("Raqam i dan bittaga katta. Narsa — inv, kvadrat qavsda i.", 'Номер на один больше i. Вещь — inv, в квадратных скобках i.', 'The number is one more than i. The item is inv with i in square brackets.'),
      L3("Qavsda i plyus bir, keyin plyus nuqta va bo'sh joyli matn, keyin plyus inv[i].", 'В скобках i плюс один, потом плюс текст с точкой и пробелом, потом плюс inv[i].', 'i plus one in brackets, then plus a text with a dot and a space, then plus inv[i].'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    zero: L3("Ro'yxat noldan boshlandi. Raqamga bitta qo'shing.", 'Список начался с нуля. Прибавь к номеру один.', 'The list started at zero. Add one to the number.'),
    whole: L3("Har qatorda butun sumka chiqdi. Bitta narsa kerak: inv, kvadrat qavsda i.", 'В каждой строке вышла вся сумка. Нужна одна вещь: inv, в квадратных скобках i.', 'Each line printed the whole bag. You need one item: inv with i in square brackets.'),
    noNum: L3("Narsalar bor, raqamlar yo'q. Oldiga raqam va nuqtani qo'shing.", 'Вещи есть, номеров нет. Добавь впереди номер и точку.', 'The items are there, but no numbers. Add a number and a dot in front.'),
    index: L3("Narsa o'rniga son chiqdi. Narsani inv dan, kvadrat qavsda i bilan oling.", 'Вместо вещи вышло число. Бери вещь из inv, в квадратных скобках i.', 'A number came out instead of the item. Take the item from inv with i in square brackets.'),
    glue: L3("Raqamlar yopishib qoldi: i plyus bir qavs ichida bo'lsin, shunda avval qo'shiladi.", 'Цифры склеились: i плюс один — в скобках, тогда сначала сложится.', 'The digits got glued together: put i plus one in brackets so it’s added first.'),
    byHand: L3("Bu sumkada to'g'ri, boshqasida yo'q: matn qo'lda yozilgan.", 'С этой сумкой верно, с другой нет: текст написан руками.', 'Right with this bag, not with another: the text was typed by hand.'),
    no: L3("Hali emas: «1. qilich» ko'rinishida chiqsin.", 'Пока нет: должно выходить как «1. меч».', 'Not yet: it should look like “1. sword”.'),
    drill: L3("har bir o'yinchi oldiga «O'yinchi:» qo'shing", 'перед каждым игроком добавь «Игрок:»', 'add “Player:” before each player'),
    drillNo: L3("Hali emas: matn, plyus, team[i].", 'Пока нет: текст, плюс, team[i].', 'Not yet: the text, plus, team[i].')
  },
  t3: {
    eyebrow: L3("Narxlar", 'Цены', 'Prices'),
    say: L3("Ikkita sahifa tayyor! Bu sikl narxlarni qo'shadi, lekin jami NaN, ya'ni son emas. Sababi shartda: sikl bitta ortiqcha aylanadi. Tuzating. Men boshqa narxlar bilan ham sinayman.",
      'Две страницы готовы! Этот цикл складывает цены, но итог — NaN, то есть «не число». Причина в условии: цикл делает лишний круг. Почини. Проверю и с другими ценами.',
      'Two pages done! This loop adds up prices, but the total is NaN, that is “not a number”. The reason is the condition: the loop goes round one extra time. Fix it. I’ll test with other prices too.'),
    ask: L3("Shartni tuzating", 'Почини условие', 'Fix the condition'),
    ok: L3("Mana bu ish! Jami 35, ortiqcha aylanish yo'q!", 'Вот это да! Итого 35, лишнего круга нет!', 'That’s it! The total is 35, no extra round!'),
    hints: [
      L3("Uchta narx bor: indekslar 0, 1, 2. i uchga teng bo'lganda nima bo'ladi?", 'Цен три: индексы 0, 1, 2. Что будет, когда i станет три?', 'There are three prices: indexes 0, 1, 2. What happens when i becomes three?'),
      L3("Kichik yoki teng o'rniga faqat kichik belgisini qo'ying.", 'Вместо «меньше или равно» поставь просто «меньше».', 'Replace less-than-or-equal with just less-than.'),
      L3("Namunada shart ko'rinib turibdi.", 'В образце видно условие.', 'The example shows the condition.')
    ],
    nan: L3("Hali NaN: oxirgi aylanishda narx undefined, u qo'shilsa son buziladi.", 'Всё ещё NaN: на последнем круге цена undefined, и сумма портится.', 'Still NaN: on the last round the price is undefined, and adding it spoils the sum.'),
    byHand: L3("Bu narxlarda to'g'ri, boshqalarida yo'q: jami qo'lda yozilgan.", 'С этими ценами верно, с другими нет: итог написан руками.', 'Right with these prices, not with others: the total was typed by hand.'),
    no: L3("Hali emas: «Jami: 35» chiqsin.", 'Пока нет: должно выйти «Итого: 35».', 'Not yet: “Total: 35” should come out.'),
    drill: L3("bu yerda birinchi o'yinchi tushib qolyapti", 'здесь теряется первый игрок', 'here the first player gets lost'),
    drillNo: L3("Hali emas: i noldan boshlansin.", 'Пока нет: i должен начинаться с нуля.', 'Not yet: i must start at zero.')
  },
  t4: {
    eyebrow: L3("Mening ro'yxatim", 'Мой список', 'My list'),
    say: L3("Narxlar to'g'ri! Endi o'z ro'yxatingiz: kamida uchta narsali massiv va uni sikl bilan chiqaring. Shartda length bo'lsin. Men massivingizga yana bitta narsa qo'shib sinayman.",
      'Цены верные! Теперь твой список: массив хотя бы из трёх вещей, и выведи его циклом. В условии — length. Я проверю, добавив в массив ещё одну вещь.',
      'The prices are right! Now your own list: an array of at least three items, printed with a loop. Use length in the condition. I’ll test by adding one more item to your array.'),
    ask: L3("O'z ro'yxatingizni sikl bilan chiqaring", 'Выведи свой список циклом', 'Print your own list with a loop'),
    ok: L3("Ura! Ro'yxat qancha o'ssa ham, sikl hammasini chiqaradi!", 'Ура! Как бы ни рос список, цикл выводит всё!', 'Hooray! However much the list grows, the loop prints it all!'),
    hints: [
      L3("Ro'yxatda nima bo'ladi? O'yinchilar, qo'shiqlar, taomlar?", 'Что будет в списке? Игроки, песни, блюда?', 'What’s in the list? Players, songs, dishes?'),
      L3("Avval massiv. Keyin for: let i teng nol, i kichik nom nuqta length, i plyus plyus. Ichida console.log, unda nom va kvadrat qavsda i.", 'Сначала массив. Потом for: let i равно ноль, i меньше имя точка length, i плюс плюс. Внутри console.log, в нём имя и i в квадратных скобках.', 'First the array. Then for: let i equals zero, i less than name dot length, i plus plus. Inside, console.log with the name and i in square brackets.'),
      L3("Namunani o'z narsalaringiz bilan yozing.", 'Напиши образец со своими вещами.', 'Write the example with your own items.')
    ],
    noArr: L3("Hali massiv yo'q: let, nom va kvadrat qavslar.", 'Массива пока нет: let, имя и квадратные скобки.', 'There’s no array yet: let, a name and square brackets.'),
    few: L3("Ro'yxatda kamida uchta narsa bo'lsin.", 'В списке должно быть хотя бы три вещи.', 'The list needs at least three items.'),
    noFor: L3("Ro'yxatni for sikli chiqarsin: uchta qism bilan.", 'Пусть список выводит цикл for: с тремя частями.', 'Let a for loop print the list: with three parts.'),
    noIdx: L3("Sikl ichida narsani nom va kvadrat qavsda i bilan oling.", 'Внутри цикла бери вещь по имени и i в квадратных скобках.', 'Inside the loop, take the item by name with i in square brackets.'),
    over: L3("Oxirida undefined: sikl ro'yxat tashqarisiga chiqdi. Kichik belgisi va length.", 'В конце undefined: цикл вышел за край списка. Нужны знак «меньше» и length.', 'There’s an undefined at the end: the loop went past the list. Use less-than and length.'),
    byHand: L3("Shartdagi son qo'lda yozilgan. Uning o'rniga nom.length yozing.", 'Число в условии написано руками. Напиши вместо него имя.length.', 'The number in the condition was typed by hand. Write name.length instead.'),
    missed: L3("Yangi narsa qo'shilganda u chiqmadi. Shartni length bilan yozing.", 'Новая вещь не вышла. Запиши условие через length.', 'The new item didn’t come out. Write the condition with length.'),
    no: L3("Ro'yxat hali tayyor emas: ro'yxatga qarang.", 'Список пока не готов: посмотри на чек-лист.', 'The list isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi sumkada nechta narsa bo'lmasin, hammasi chiqadi!", 'Теперь сколько бы вещей ни было в сумке, выходят все!', 'Now however many items are in the bag, they all come out!') },
      { k: 'a', text: L3("Sikl noldan boshlanadi, chunki indekslar noldan.", 'Цикл начинается с нуля, потому что индексы с нуля.', 'The loop starts at zero, because indexes start at zero.') },
      { k: 'b', text: L3("Shart: i kichik length. Kichik yoki teng ortiqcha aylanish beradi.", 'Условие: i меньше length. «Меньше или равно» даёт лишний круг.', 'The condition: i less than length. Less-than-or-equal gives an extra round.') },
      { k: 'c', text: L3("Har aylanishda nom[i] navbatdagi narsani beradi.", 'На каждом круге имя[i] даёт следующую вещь.', 'Each round, name[i] gives the next item.') },
      { k: null, text: L3("Keyingi darsda obyektlar bilan tanishamiz: bitta qahramonning hamma ma'lumoti bitta qutida. Ko'rishguncha!", 'На следующем уроке познакомимся с объектами: все данные героя в одной коробке. До встречи!', 'Next lesson we’ll meet objects: all of a hero’s data in one box. See you!') }
    ],
    roles: {
      a: L3("let i = 0", 'let i = 0', 'let i = 0'),
      b: L3("i < nom.length", 'i < имя.length', 'i < name.length'),
      c: L3("nom[i] — navbatdagi", 'имя[i] — следующая', 'name[i] — the next one')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
