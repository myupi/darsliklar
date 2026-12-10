// =============================================================================
// ===== ПРАКТИКА 39 · «Sehrli kubik» · к теме 39 «Случайные числа: Math.random и Math.floor» =====
// ЗАМЫСЕЛ (10.12.2026). Коди делает кубик: Math.random() * 6 даёт дробь. Ученик: Math.floor в рамке (кубик 1…6) →
// число в рамке для сундука 1…10 (доп. — номер 0…9) → почини кубик, где выпадает 0 и не бывает 6 (доп. —
// Math.random без скобок, NaN) → своя лотерея: номер 1…20. Проверка — по сотням прогонов с разными зёрнами (R.sample).
// =============================================================================
const META = {
  lessonId: 'javascript-23p1-sluchajnye-znacheniya',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "39-amaliyot. Sehrli kubik", ru: 'Практика 39. Волшебный кубик', en: 'Practice 39. The magic die' }
};
const P39 = {
  r6: L3("1 dan 6 gacha butun son", 'целое число от 1 до 6', 'a whole number from 1 to 6'),
  r10: L3("1 dan 10 gacha butun son", 'целое число от 1 до 10', 'a whole number from 1 to 10'),
  r09: L3("0 dan 9 gacha butun son", 'целое число от 0 до 9', 'a whole number from 0 to 9'),
  lot: L3("Lotereya: ", 'Лотерея: ', 'Lottery: '),
  r20: L3("Lotereya: 1 dan 20 gacha son", 'Лотерея: число от 1 до 20', 'Lottery: a number from 1 to 20')
};
// Сводка по прогонам: наименьшее и наибольшее, дроби, NaN, ошибки, сколько разных значений.
const ST = (R, n, re) => {
  const o = R.sample(n || 300);
  const seen = new Set();
  let mn = Infinity, mx = -Infinity, frac = false, nan = false, bad = false;
  o.forEach((out) => {
    if (!out || !out.length) { bad = true; return; }
    const s = String(out[out.length - 1]);
    const m = re ? s.match(re) : [s, s];
    if (!m) { bad = true; return; }
    const v = Number(m[1]);
    if (Number.isNaN(v)) { nan = true; return; }
    if (!Number.isInteger(v)) frac = true;
    mn = Math.min(mn, v); mx = Math.max(mx, v); seen.add(v);
  });
  return { mn, mx, frac, nan, bad, k: seen.size };
};
const okRange = (s, a, b) => !s.bad && !s.nan && !s.frac && s.mn === a && s.mx === b && s.k === b - a + 1;

const PR = {
  file: 'script.js',
  mem: true,
  rand: true,
  next: L3("Tasodifiy tanlash: mini-o'yinlar", 'Мини-игры со случайностью', 'Mini-games with randomness'),
  tabs: [
    { ico: 'game', c: '#7C5CFA', name: L3("Kubik", 'Кубик', 'Die') },
    { ico: 'key', c: '#F59E0B', name: L3("Sandiq", 'Сундук', 'Chest') },
    { ico: 'shield', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'star', c: '#FA4F28', name: L3("Lotereya", 'Лотерея', 'Lottery') }
  ],
  hook: { code: () => ['let n = Math.random() * 6;', 'console.log(n);'] },
  ownDefault: (pk) => ['let num = Math.floor(Math.random() * 20) + 1;', 'console.log("' + pk(P39.lot) + '" + num);'].join('\n'),
  tasks: [
    // З1 · Math.floor в рамке: кубик 1…6.
    (pk) => {
      const code = (v) => ['let n = Math.' + v + '(Math.random() * 6) + 1;', 'console.log(n);'].join('\n');
      return jpTask(1, {
        kind: 'slot-floor', code0: code(''), answer: code('floor'), ph: L3("buyruq", 'команда', 'command'), want: [pk(P39.r6)],
        goal: (R) => (okRange(ST(R), 1, 6) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const s = ST(R);
          if (s.frac) return C.t1.frac;
          if (s.mx > 6) return C.t1.round;
          return C.t1.no;
        },
        sample: ['let n = Math.floor(Math.random() * 6) + 1;'],
        drill: (() => {
          const dc = (v) => ['let side = Math.floor(Math.random() * ' + v + ') + 1;', 'console.log(side);'].join('\n');
          return { code0: dc(''), answer: dc('2'), want: ['1 / 2'],
            goal: (R) => (okRange(ST(R), 1, 2) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · число в рамке: сундук 1…10.
    (pk) => {
      const code = (v) => ['let chest = Math.floor(Math.random() * ' + v + ') + 1;', 'console.log(chest);'].join('\n');
      return jpTask(2, {
        kind: 'slot-mult', code0: code(''), answer: code('10'), ph: L3("son", 'число', 'number'), want: [pk(P39.r10)],
        goal: (R) => (okRange(ST(R), 1, 10) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const s = ST(R);
          if (s.nan) return C.t2.nan;
          if (s.k <= 1) return C.t2.one;
          if (s.mx < 10) return C.t2.short;
          if (s.mx > 10) return C.t2.over;
          return C.t2.no;
        },
        sample: ['let chest = Math.floor(Math.random() * 10) + 1;'],
        drill: (() => {
          const dc = (v) => ['let i = Math.floor(Math.random() * ' + v + ');', 'console.log(i);'].join('\n');
          return { code0: dc(''), answer: dc('10'), want: [pk(P39.r09)],
            goal: (R) => (okRange(ST(R), 0, 9) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини кубик: без + 1 выпадает 0 и не бывает 6.
    (pk) => {
      const body = (x) => ['let n = Math.floor(Math.random() * 6)' + x + ';', 'console.log(n);'].join('\n');
      return jpTask(3, {
        kind: 'fix-plus1', show0: true, seed: 8, code0: body(''), answer: body(' + 1'), want: [pk(P39.r6)],
        goal: (R) => (okRange(ST(R), 1, 6) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const s = ST(R);
          if (s.mn === 0 && s.mx === 5) return C.t3.zero;
          if (s.mn === 0) return C.t4.zero;
          if (s.mx > 6) return C.t3.over;
          if (s.k <= 1) return C.t3.one;
          return C.t3.no;
        },
        sample: ['let n = Math.floor(Math.random() * 6) + 1;'],
        drill: (() => {
          const dc = (x) => ['let n = Math.floor(Math.random' + x + ' * 6) + 1;', 'console.log(n);'].join('\n');
          return { show0: true, code0: dc(''), answer: dc('()'), want: [pk(P39.r6)],
            goal: (R) => (okRange(ST(R), 1, 6) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя лотерея: «Lotereya: N», N — от 1 до 20.
    (pk, store) => {
      const re = new RegExp('^' + pk(P39.lot).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(-?[\\d.]+|NaN)$');
      const S = (R) => ST(R, 500, re);
      return jpTask(4, {
        kind: 'own-random', big: true, code0: '', answer: PR.ownDefault(pk), want: [pk(P39.r20)],
        list: [
          { t: L3("Math.random va Math.floor bor", 'есть Math.random и Math.floor', 'Math.random and Math.floor are used'), ok: (R) => !R.err && /Math\.random\(\)/.test(R.src) && /Math\.floor\(/.test(R.src) },
          { t: L3("«Lotereya: » so'zi va son", 'слово «Лотерея: » и число', 'the word “Lottery: ” and a number'), ok: (R) => !R.err && R.out.length > 0 && re.test(String(R.out[R.out.length - 1])) },
          { t: L3("son butun, 1 dan boshlanadi", 'число целое, начинается с 1', 'the number is whole and starts at 1'), ok: (R) => { const s = S(R); return !s.bad && !s.frac && !s.nan && s.mn === 1; } },
          { t: L3("20 ham chiqa oladi, 21 esa yo'q", '20 тоже выпадает, а 21 — нет', '20 can come up too, but 21 can’t'), ok: (R) => okRange(S(R), 1, 20) }
        ],
        goal: (R) => {
          if (R.err) return false;
          if (!/Math\.random/.test(R.src)) return C.t4.noRandom;
          if (!R.out.length || !re.test(String(R.out[R.out.length - 1]))) return C.t4.text;
          const s = S(R);
          if (s.bad) return C.t4.text;
          if (s.nan) return C.t2.nan;
          if (s.k <= 1) return C.t2.one;
          if (s.frac) return C.t4.frac;
          if (s.mn === 0) return C.t4.zero;
          if (s.mx < 20) return C.t2.short;
          if (s.mx > 20 || s.mn !== 1) return C.t2.over;
          return okRange(s, 1, 20) ? null : C.t4.no;
        },
        sample: ['let num = Math.floor(Math.random() * ...) + ...;', 'console.log("' + pk(P39.lot) + '" + num);'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Kubik", 'Кубик', 'Die'),
    say: L3("Salom! O'yin uchun sehrli kubik yasayapman: 1 dan 6 gacha son chiqishi kerak. Math.random ni oltiga ko'paytirdim. Ishga tushiring!",
      'Привет! Делаю для игры волшебный кубик: должно выпадать число от 1 до 6. Умножил Math.random на шесть. Запусти!',
      'Hi! I’m making a magic die for a game: it should roll a number from 1 to 6. I multiplied Math.random by six. Run it!'),
    broke: L3("Kubikda bunday son yo'q-ku!", 'На кубике такого числа нет!', 'There’s no such number on a die!'),
    done: L3("Tushundim: Math.random noldan birgacha kasr son beradi, oltiga ko'paytirsak ham kasrligicha qoladi. Math.floor kasrni kesib tashlaydi, keyin bir qo'shamiz. To'rtta topshiriqda sinaymiz. Har safar ishga tushirganda yangi son chiqadi!",
      'Понял: Math.random даёт дробь от нуля до единицы, и после умножения на шесть она остаётся дробью. Math.floor отрезает дробную часть, потом прибавим один. Проверим в четырёх заданиях. При каждом запуске выпадает новое число!',
      'Got it: Math.random gives a fraction from zero to one, and it stays a fraction after multiplying by six. Math.floor cuts off the fraction, then we add one. Let’s try it in four tasks. Every run gives a new number!'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Kubikni tuzatamiz", 'Починим кубик', 'Let’s fix the die')
  },
  t1: {
    eyebrow: L3("Kubik", 'Кубик', 'Die'),
    say: L3("Boshlaymiz! Kasrni pastga qarab kesadigan buyruq kerak. Ramkaga yozing va bir necha marta ishga tushiring. Men esa yuzlab marta sinab ko'raman.",
      'Начнём! Нужна команда, которая отрезает дробь вниз. Впиши в рамку и запусти несколько раз. А я проверю сотни раз.',
      'Let’s start! You need the command that cuts the fraction down. Type it in the box and run it a few times. I’ll test it hundreds of times.'),
    ask: L3("Ramkaga buyruq nomini yozing", 'Впиши в рамку имя команды', 'Type the command name in the box'),
    ok: L3("Zo'r! Kubik ishlayapti!", 'Отлично! Кубик работает!', 'Great! The die works!'),
    hints: [
      L3("«Pol» inglizcha floor: son pastga, butungacha tushadi.", '«Пол» по-английски floor: число опускается вниз до целого.', 'floor: the number drops down to a whole one.'),
      L3("Buyruq: floor.", 'Команда: floor.', 'The command: floor.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    frac: L3("Hali kasr chiqyapti: bu buyruq kasrni kesmaydi. Kesadigani floor.", 'Всё ещё выходит дробь: эта команда не отрезает дробь. Отрезает floor.', 'A fraction still comes out: this command doesn’t cut the fraction. floor does.'),
    round: L3("Ba'zan 7 chiqyapti: bu buyruq sonni yuqoriga ham oshiradi. floor faqat pastga tushiradi.", 'Иногда выпадает 7: эта команда округляет и вверх. floor опускает только вниз.', 'Sometimes it rolls 7: this command rounds up too. floor only goes down.'),
    no: L3("Hali emas: 1 dan 6 gacha butun son chiqsin.", 'Пока нет: должно выпадать целое от 1 до 6.', 'Not yet: it should roll a whole number from 1 to 6.'),
    drill: L3("endi tanga: faqat 1 yoki 2", 'теперь монетка: только 1 или 2', 'now a coin: only 1 or 2'),
    drillNo: L3("Hali emas: nechta tomon bo'lsa, shuncha songa ko'paytiring.", 'Пока нет: умножай на столько, сколько сторон.', 'Not yet: multiply by the number of sides.')
  },
  t2: {
    eyebrow: L3("Sandiq", 'Сундук', 'Chest'),
    say: L3("Kubik tayyor! Endi o'nta sandiqdan biri tasodifan ochiladi: 1 dan 10 gacha. Qaysi songa ko'paytiramiz? Ramkaga yozing.",
      'Кубик готов! Теперь случайно открывается один из десяти сундуков: от 1 до 10. На какое число умножаем? Впиши в рамку.',
      'The die is done! Now one of ten chests opens at random: from 1 to 10. What number do we multiply by? Type it in the box.'),
    ask: L3("Ramkaga sonni yozing", 'Впиши в рамку число', 'Type the number in the box'),
    ok: L3("Ajoyib! Har qanday sandiq ochila oladi!", 'Класс! Может открыться любой сундук!', 'Awesome! Any chest can open!'),
    hints: [
      L3("Kubikda 6 tomon edi, oltiga ko'paytirgandik.", 'У кубика 6 сторон, и мы умножали на шесть.', 'The die had 6 sides, and we multiplied by six.'),
      L3("O'nta sandiq: o'nga ko'paytiring.", 'Десять сундуков: умножай на десять.', 'Ten chests: multiply by ten.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    nan: L3("NaN chiqdi, ya'ni son emas. Ramkada son bo'lsin.", 'Вышло NaN, то есть не число. В рамке должно быть число.', 'NaN came out, that is, not a number. The box should hold a number.'),
    one: L3("Har doim bir xil son chiqyapti: tasodif yo'qoldi.", 'Всегда выпадает одно и то же число: случайность пропала.', 'It always rolls the same number: the randomness is gone.'),
    short: L3("Eng kattasi chiqmayapti: songa yana qarang.", 'Самое большое не выпадает: посмотри на число ещё раз.', 'The biggest one never comes up: look at the number again.'),
    over: L3("Keraklidan katta son chiqyapti: ko'paytiruvchi juda katta.", 'Выпадает число больше нужного: множитель слишком большой.', 'A bigger number than needed comes up: the multiplier is too big.'),
    no: L3("Hali emas: 1 dan 10 gacha butun son chiqsin.", 'Пока нет: должно выпадать целое от 1 до 10.', 'Not yet: it should roll a whole number from 1 to 10.'),
    drill: L3("bu yerda bir qo'shilmaydi: 0 dan 9 gacha", 'здесь один не прибавляют: от 0 до 9', 'no one is added here: from 0 to 9'),
    drillNo: L3("Hali emas: nechta son kerak, shunchaga ko'paytiring. 0 dan 9 gacha nechta son bor?", 'Пока нет: умножай на столько, сколько нужно чисел. Сколько чисел от 0 до 9?', 'Not yet: multiply by how many numbers you need. How many numbers are there from 0 to 9?')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ikkalasi tayyor! Bu kubikda ba'zan 0 chiqadi, 6 esa hech qachon chiqmaydi. Bir necha marta ishga tushirib ko'ring, keyin tuzating.",
      'Оба готовы! У этого кубика иногда выпадает 0, а 6 не выпадает никогда. Запусти несколько раз, потом почини.',
      'Both done! This die sometimes rolls 0, and never rolls 6. Run it a few times, then fix it.'),
    ask: L3("Kubikni tuzating", 'Почини кубик', 'Fix the die'),
    ok: L3("Mana bu ish! Endi 1 dan 6 gacha!", 'Вот это да! Теперь от 1 до 6!', 'That’s it! Now from 1 to 6!'),
    hints: [
      L3("Math.floor bilan 0 dan 5 gacha chiqadi. Hammasini bittaga siljitish kerak.", 'С Math.floor выходит от 0 до 5. Нужно сдвинуть всё на один.', 'With Math.floor you get 0 to 5. You need to shift everything by one.'),
      L3("Qavsdan keyin plyus 1 qo'shing.", 'После скобки прибавь плюс 1.', 'Add plus 1 after the bracket.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    zero: L3("Hamon 0 dan 5 gacha: bir qo'shilmagan.", 'Всё ещё от 0 до 5: один не прибавлен.', 'Still 0 to 5: one isn’t added.'),
    over: L3("7 ham chiqyapti: ko'paytiruvchi 6 qolsin, faqat bir qo'shing.", 'Выпадает и 7: множитель оставь 6, только прибавь один.', '7 comes up too: keep the multiplier at 6, just add one.'),
    one: L3("Har doim bir xil son chiqyapti: tasodif yo'qoldi.", 'Всегда выпадает одно и то же число: случайность пропала.', 'It always rolls the same number: the randomness is gone.'),
    no: L3("Hali emas: 1 dan 6 gacha butun son chiqsin.", 'Пока нет: должно выпадать целое от 1 до 6.', 'Not yet: it should roll a whole number from 1 to 6.'),
    drill: L3("bu yerda NaN chiqyapti", 'здесь выходит NaN', 'here NaN comes out'),
    drillNo: L3("Hali emas: Math.random buyruq, uni qavslar bilan chaqiring.", 'Пока нет: Math.random — команда, вызывай её со скобками.', 'Not yet: Math.random is a command, call it with brackets.')
  },
  t4: {
    eyebrow: L3("Lotereya", 'Лотерея', 'Lottery'),
    say: L3("Hammasi ishlayapti! Endi o'z kodingiz: lotereya. 1 dan 20 gacha tasodifiy son tanlang va «Lotereya: 7» kabi chiqaring. Men yuzlab marta sinayman: 1 ham, 20 ham chiqishi kerak.",
      'Всё работает! Теперь свой код: лотерея. Выбери случайное число от 1 до 20 и выведи как «Лотерея: 7». Я проверю сотни раз: должны выпадать и 1, и 20.',
      'Everything works! Now your own code: a lottery. Pick a random number from 1 to 20 and print it like “Lottery: 7”. I’ll test it hundreds of times: both 1 and 20 must come up.'),
    ask: L3("Lotereyani yozing", 'Напиши лотерею', 'Write the lottery'),
    ok: L3("Ura! Lotereya tayyor!", 'Ура! Лотерея готова!', 'Hooray! The lottery is ready!'),
    hints: [
      L3("Kubik bilan bir xil: Math.random, ko'paytirish, Math.floor va bir qo'shish.", 'Как с кубиком: Math.random, умножение, Math.floor и плюс один.', 'Same as the die: Math.random, multiplying, Math.floor and plus one.'),
      L3("Yigirmaga ko'paytiring, keyin console.log bilan matn va sonni chiqaring.", 'Умножь на двадцать, потом выведи console.log текст и число.', 'Multiply by twenty, then print the text and the number with console.log.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noRandom: L3("Math.random yo'q: tasodif qayerdan keladi?", 'Нет Math.random: откуда возьмётся случайность?', 'There’s no Math.random: where would the randomness come from?'),
    text: L3("Oxirgi qatorda «Lotereya: » va son chiqsin.", 'В последней строке должно выйти «Лотерея: » и число.', 'The last line should show “Lottery: ” and a number.'),
    frac: L3("Kasr son chiqyapti: Math.floor bilan kesing.", 'Выпадает дробь: отрежь её Math.floor.', 'A fraction comes up: cut it with Math.floor.'),
    zero: L3("0 ham chiqyapti: bir qo'shish kerak.", 'Выпадает и 0: нужно прибавить один.', '0 comes up too: you need to add one.'),
    no: L3("Hali tayyor emas: ro'yxatga qarang.", 'Пока не готово: посмотри на чек-лист.', 'Not ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi kompyuter siz uchun tasodifiy son tanlaydi!", 'Теперь компьютер выбирает для тебя случайные числа!', 'Now the computer picks random numbers for you!') },
      { k: 'a', text: L3("Math.random noldan birgacha kasr beradi.", 'Math.random даёт дробь от нуля до единицы.', 'Math.random gives a fraction from zero to one.') },
      { k: 'b', text: L3("Ko'paytirsak oraliq kengayadi, Math.floor kasrni kesadi.", 'Умножение растягивает промежуток, Math.floor отрезает дробь.', 'Multiplying stretches the range, Math.floor cuts the fraction.') },
      { k: 'c', text: L3("Bir qo'shsak, son noldan emas, birdan boshlanadi.", 'Прибавим один — и число начнётся не с нуля, а с единицы.', 'Add one, and the number starts at one, not zero.') },
      { k: null, text: L3("Keyingi darsda massivdan tasodifiy narsa tanlaymiz va mini-o'yinlar yasaymiz. Ko'rishguncha!", 'На следующем уроке будем выбирать случайный элемент массива и делать мини-игры. До встречи!', 'Next lesson we’ll pick a random array item and make mini-games. See you!') }
    ],
    roles: {
      a: L3("Math.random()", 'Math.random()', 'Math.random()'),
      b: L3("Math.floor(… * 6)", 'Math.floor(… * 6)', 'Math.floor(… * 6)'),
      c: L3("+ 1", '+ 1', '+ 1')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
