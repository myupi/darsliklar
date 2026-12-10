// =============================================================================
// ===== ПРАКТИКА 15 · «Do'kon hisobi» · к теме 15 «return: функция отдаёт ответ» =====
// ЗАМЫСЕЛ (09.12.2026). Касса Коди считает сумму, но в коробку sum попадает undefined: функция показывает ответ
// через console.log, а не отдаёт. Ученик: return в рамке (скрытый вызов с другими числами) → вызов функции-проверки
// в условии if (скрытый прогон с другими монетами; без вызова и без скобок — свои причины) → почини строку после
// return (её никто не выполнит) → своя функция-расчёт с return, ответ которой выводится снаружи.
// =============================================================================
const META = {
  lessonId: 'javascript-08p2-funkcii-2',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "15-amaliyot. Do'kon hisobi", ru: 'Практика 15. Счёт в лавке', en: 'Practice 15. The shop’s bill' }
};
const lg = (s) => 'console.log("' + s + '");';
const P15 = {
  total: L3("Jami: ", 'Итого: ', 'Total: '),
  twice: L3("Ikki baravar: ", 'Вдвое: ', 'Doubled: '),
  bought: L3("Sotib oldim!", 'Купил!', 'Bought it!'),
  short: L3("Tanga yetmaydi", 'Монет не хватает', 'Not enough coins'),
  win: L3("G'alaba!", 'Победа!', 'Victory!'),
  again: L3("Yana urinib ko'ring", 'Попробуй ещё раз', 'Try again'),
  counting: L3("Hisoblayapman...", 'Считаю...', 'Counting...'),
  price: L3("Narx: ", 'Цена: ', 'Price: '),
  ready: L3("Tayyor", 'Готово', 'Done'),
  coin: L3(" tanga", ' монет', ' coins'),
  hi: L3("Salom, ", 'Привет, ', 'Hello, ')
};
// Вызывают ли функцию name (кроме строки объявления).
const p15Called = (src, name) => (src.match(new RegExp('\\b' + name + '\\s*\\(', 'g')) || []).length - (new RegExp('function\\s+' + name + '\\s*\\(').test(src) ? 1 : 0);
// Своя функция: имя, есть ли return и console.log в теле.
const p15Fn = (code) => { const m = /function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*\{([^{}]*)\}/.exec(jpQuotes(code)); return m ? { name: m[1], ps: m[2].trim(), ret: /\breturn\b\s*[^;\s]/.test(m[3]), log: /console\.log/.test(m[3]) } : null; };

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Massivlar va indekslar", 'Массивы и индексы', 'Arrays and indexes'),
  tabs: [
    { ico: 'cart', c: '#0FA38E', name: L3("Kassa", 'Касса', 'Checkout') },
    { ico: 'shield', c: '#7C5CFA', name: L3("Qilich", 'Меч', 'Sword') },
    { ico: 'coin', c: '#F59E0B', name: L3("Narx", 'Цена', 'Price') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening hisobim", 'Мой расчёт', 'My calculation') }
  ],
  hook: { code: (pk) => ['function total(a, b) {', '  console.log(a + b);', '}', 'let sum = total(30, 20);', 'console.log("' + pk(P15.total) + '" + sum);'] },
  ownDefault: (pk) => ['function cost(count) {', '  return count * 25;', '}', 'let sum = cost(4);', 'console.log("' + pk(P15.total) + '" + sum + "' + pk(P15.coin) + '");'].join('\n'),
  tasks: [
    // З1 · return в рамке: total(30, 20) → «Jami: 50»; скрытый вызов total(7, 8) → «Jami: 15».
    (pk) => {
      const code = (v) => ['function total(a, b) {', '  ' + v + ' a + b;', '}', 'let sum = total(30, 20);', 'console.log("' + pk(P15.total) + '" + sum);'].join('\n');
      const w = pk(P15.total) + '50';
      return jpTask(1, {
        kind: 'slot-return', code0: code(''), answer: code('return'), ph: L3("so'z", 'слово', 'word'),
        want: [w],
        goal: (R) => (jpSame(R, [w]) && jpSame(R.with([['total(30, 20)', 'total(7, 8)']]), [pk(P15.total) + '15']) ? null : false),
        why: (R) => {
          const ln = jpQuotes(R.code).split('\n')[1] || '';
          if (/console\.log/.test(ln)) return C.t1.log;
          if (/\bReturn\b|\bRETURN\b/.test(ln)) return C.t1.caseR;
          if (R.err) return null;
          if (/undefined/.test(R.out.join(' '))) return C.t1.undef;
          return C.t1.no;
        },
        sample: ['  return a + b;'],
        drill: (() => {
          const dc = (v) => ['function double(x) {', '  ' + v + ' x * 2;', '}', 'let d = double(6);', 'console.log("' + pk(P15.twice) + '" + d);'].join('\n');
          const dw = pk(P15.twice) + '12';
          return { code0: dc(''), answer: dc('return'), want: [dw], goal: (R) => (jpSame(R, [dw]) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · ответ функции в условии: if (canBuy(50)). Скрытый прогон с 40 монетами → «не хватает».
    (pk) => {
      const code = (v) => ['let coins = 70;', 'function canBuy(price) {', '  return coins >= price;', '}', 'if (' + v + ') {', '  ' + lg(pk(P15.bought)), '} else {', '  ' + lg(pk(P15.short)), '}'].join('\n');
      const c40 = [['let coins = 70;', 'let coins = 40;']];
      const arg = (R) => { const m = /if\s*\([^{]*?canBuy\s*\(([^)]*)\)/.exec(jpQuotes(R.code)); return m ? m[1].trim().replace(/^["'](\d+)["']$/, '$1') : null; };
      return jpTask(2, {
        kind: 'slot-call-if', code0: code(''), answer: code('canBuy(50)'), ph: L3("chaqiruv", 'вызов', 'call'),
        want: [pk(P15.bought)],
        goal: (R) => (jpSame(R, [pk(P15.bought)]) && jpSame(R.with(c40), [pk(P15.short)]) && arg(R) === '50' ? null : false),
        why: (R) => {
          const c = (/if\s*\(([\s\S]*?)\)\s*\{/.exec(jpQuotes(R.code).split('\n').slice(4).join('\n')) || [])[1] || '';
          if (!/canBuy/.test(c)) return C.t2.noCall;
          if (/canBuy\s*(\)|$)/.test(c.trim() + ')') && !/canBuy\s*\(/.test(c)) return C.t2.noParens;
          if (R.err) return null;
          if (arg(R) === '') return C.t2.noArg;
          if (arg(R) !== '50') return C.t2.price;
          return C.t2.no;
        },
        sample: ['if (canBuy(50)) {'],
        drill: (() => {
          const dc = (v) => ['let s = 120;', 'function isWin(score) {', '  return score >= 100;', '}', 'if (' + v + ') {', '  ' + lg(pk(P15.win)), '} else {', '  ' + lg(pk(P15.again)), '}'].join('\n');
          return { code0: dc(''), answer: dc('isWin(s)'), want: [pk(P15.win)],
            goal: (R) => (jpSame(R, [pk(P15.win)]) && /isWin\s*\(/.test(jpBare(R.code).split('\n')[4] || '') && jpSame(R.with([['let s = 120;', 'let s = 80;']]), [pk(P15.again)]) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: console.log после return никогда не работает — перенеси его выше return.
    (pk) => {
      const tail = ['let p = price(3);', 'console.log("' + pk(P15.price) + '" + p);'];
      const want = [pk(P15.counting), pk(P15.price) + '45'];
      return jpTask(3, {
        kind: 'fix-after-return', show0: true,
        code0: ['function price(count) {', '  return count * 15;', '  ' + lg(pk(P15.counting)), '}'].concat(tail).join('\n'),
        answer: ['function price(count) {', '  ' + lg(pk(P15.counting)), '  return count * 15;', '}'].concat(tail).join('\n'),
        want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([['price(3)', 'price(4)']]), [pk(P15.counting), pk(P15.price) + '60']) && (R.src.match(/console\.log/g) || []).length === 2
          && /function\s+price\s*\([^)]*\)\s*\{[^}]*console\.log[^}]*\breturn\b/.test(R.src) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (!/\breturn\b/.test(R.src)) return C.t3.noReturn;
          if (/undefined/.test(R.out.join(' '))) return C.t3.noReturn;
          if (R.out.indexOf(pk(P15.counting)) < 0) return C.t3.after;
          if ((R.src.match(/console\.log/g) || []).length > 2 || R.out.indexOf(pk(P15.counting)) > 0 || !/function\s+price\s*\([^)]*\)\s*\{[^}]*console\.log[^}]*\breturn\b/.test(R.src)) return C.t3.outside;
          return C.t3.no;
        },
        sample: ['function price(count) {', '  ' + lg(pk(P15.counting)), '  return count * 15;', '}'],
        drill: (() => {
          const t = ['let m = hello("Ali");', 'console.log(m);'];
          return { show0: true, code0: ['function hello(n) {', '  return "' + pk(P15.hi) + '" + n;', '  ' + lg(pk(P15.ready)), '}'].concat(t).join('\n'),
            answer: ['function hello(n) {', '  ' + lg(pk(P15.ready)), '  return "' + pk(P15.hi) + '" + n;', '}'].concat(t).join('\n'), want: [pk(P15.ready), pk(P15.hi) + 'Ali'],
            goal: (R) => (jpSame(R, [pk(P15.ready), pk(P15.hi) + 'Ali']) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя функция-расчёт: параметр, return с ответом, вызов, ответ выводится снаружи (не undefined).
    (pk, store) => jpTask(4, {
      kind: 'own-return', big: true, code0: '', answer: ['function cost(count) {', '  return count * 25;', '}', 'let sum = cost(4);', 'console.log("' + pk(P15.total) + '" + sum + "' + pk(P15.coin) + '");'].join('\n'),
      list: [
        { t: L3("funksiya va parametr", 'функция и параметр', 'a function with a parameter'), ok: (R) => { const f = p15Fn(R.code); return !R.err && !!f && !!f.ps; } },
        { t: L3("ichida return va hisob", 'внутри return с расчётом', 'return with a calculation inside'), ok: (R) => { const f = p15Fn(R.code); return !R.err && !!f && f.ret; } },
        { t: L3("funksiya chaqirildi", 'функцию вызвали', 'the function was called'), ok: (R) => { const f = p15Fn(R.code); return !R.err && !!f && p15Called(R.src, f.name) >= 1; } },
        { t: L3("javob konsolda, undefined yo'q", 'ответ в консоли, без undefined', 'the answer is in the console, no undefined'), ok: (R) => !R.err && R.out.length >= 1 && !/undefined|NaN/.test(R.out.join(' ')) }
      ],
      goal: (R) => {
        if (R.err) return false;
        const f = p15Fn(R.code);
        if (!f) return C.t4.noFn;
        if (!f.ps) return C.t4.noParam;
        if (!f.ret) return C.t4.noReturn;
        if (p15Called(R.src, f.name) < 1) return C.t4.noCall;
        if (!R.out.length) return C.t4.silent;
        if (/undefined|NaN/.test(R.out.join(' '))) return C.t4.undef;
        return null;
      },
      sample: ['function cost(count) {', '  return count * 25;', '}', 'let sum = cost(4);', 'console.log(sum);'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Kassa", 'Касса', 'Checkout'),
    say: L3("Salom! Do'konim uchun hisob funksiyasini yozdim: ikki narx qo'shiladi va javob sum qutisiga tushadi. Qani, ishga tushiring: jami nechchi bo'larkin?",
      'Привет! Я написал для лавки функцию-счёт: две цены складываются, ответ попадает в коробку sum. Запусти: сколько выйдет итого?',
      'Hi! I wrote a bill function for my shop: two prices are added and the answer goes into the sum box. Run it: what will the total be?'),
    broke: L3("50 chiqdi-yu, keyin «Jami: undefined»! Javob qayoqqa ketdi?", 'Вышло 50, а потом «Итого: undefined»! Куда делся ответ?', '50 came out, and then “Total: undefined”! Where did the answer go?'),
    done: L3("Endi tushundim. console.log javobni faqat ekranga ko'rsatadi, chaqiruv qatoriga hech narsa bermaydi. Javobni qaytarish uchun return kerak, ya'ni funksiya javobini chaqirilgan joyga jo'natadi. return dan keyin funksiya to'xtaydi. To'rtta topshiriqda funksiyalarni javob qaytarishga o'rgatamiz.",
      'Теперь понятно. console.log только показывает ответ на экране и ничего не отдаёт строке вызова. Чтобы отдать ответ, нужен return, то есть функция отправляет ответ туда, где её вызвали. После return функция останавливается. В четырёх заданиях научим функции отдавать ответ.',
      'Now I get it. console.log only shows the answer on screen; it gives nothing back to the call line. To give the answer back, you need return, that is the function sends its answer to where it was called. After return, the function stops. In four tasks we’ll teach functions to give answers back.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Funksiyalarni javob qaytarishga o'rgatamiz", 'Научим функции отдавать ответ', 'Let’s teach functions to give answers back')
  },
  t1: {
    eyebrow: L3("Kassa", 'Касса', 'Checkout'),
    say: L3("Boshlaymiz! Funksiya a va b ni qo'shadi, lekin javobni qaytaradigan so'z yo'q. Ramkaga o'sha so'zni yozing. Men funksiyani boshqa sonlar bilan ham chaqirib ko'raman.",
      'Начнём! Функция складывает a и b, но нет слова, которое отдаёт ответ. Впиши его в рамку. Я вызову функцию и с другими числами.',
      'Let’s start! The function adds a and b, but the word that gives the answer back is missing. Type it in the box. I’ll call the function with other numbers too.'),
    ask: L3("Ramkaga javobni qaytaradigan so'zni yozing", 'Впиши в рамку слово, которое отдаёт ответ', 'Type the word that gives the answer back'),
    ok: L3("Zo'r! Javob sum qutisiga tushdi: «Jami: 50»!", 'Отлично! Ответ попал в коробку sum: «Итого: 50»!', 'Great! The answer landed in the sum box: “Total: 50”!'),
    hints: [
      L3("Inglizchada qaytarmoq qanday? JavaScript'da aynan shu so'z.", 'Как по-английски «вернуть»? В JavaScript это и есть нужное слово.', 'What’s the English word for giving back? That’s exactly the JavaScript word.'),
      L3("Ramkaga return yozing: r, e, t, u, r, n.", 'Впиши в рамку return: r, e, t, u, r, n.', 'Type return in the box: r, e, t, u, r, n.'),
      L3("Namunada funksiya ichidagi qator ko'rinib turibdi.", 'В образце видна строка внутри функции.', 'The example shows the line inside the function.')
    ],
    log: L3("console.log javobni ko'rsatadi, lekin qaytarmaydi: sum yana undefined. Boshqa so'z kerak.", 'console.log показывает ответ, но не отдаёт: sum снова undefined. Нужно другое слово.', 'console.log shows the answer but doesn’t give it back: sum is undefined again. Another word is needed.'),
    caseR: L3("return kichik harflar bilan yoziladi.", 'return пишут маленькими буквами.', 'return is written in lowercase.'),
    undef: L3("sum hali undefined: funksiya javobni qaytarmayapti.", 'sum всё ещё undefined: функция не отдаёт ответ.', 'sum is still undefined: the function doesn’t give the answer back.'),
    no: L3("Hali emas: «Jami: 50» chiqsin.", 'Пока нет: должно выйти «Итого: 50».', 'Not yet: “Total: 50” should come out.'),
    drill: L3("double funksiyasi ham javob qaytarsin", 'пусть функция double тоже отдаёт ответ', 'make the double function give its answer back too'),
    drillNo: L3("Hali emas: ramkaga return yozing.", 'Пока нет: впиши в рамку return.', 'Not yet: type return in the box.')
  },
  t2: {
    eyebrow: L3("Qilich", 'Меч', 'Sword'),
    say: L3("Kassa tayyor! canBuy funksiyasi javob qaytaradi: narxga tanga yetadimi, true yoki false. Qilich 50 tanga turadi. Shartga canBuy ni qilich narxi bilan chaqiring. Men tangani kamaytirib ham sinayman.",
      'Касса готова! Функция canBuy отдаёт ответ: хватает ли монет на цену, true или false. Меч стоит 50 монет. Вызови canBuy в условии с ценой меча. Я проверю и с меньшим числом монет.',
      'The checkout is done! The canBuy function gives back an answer: are there enough coins for a price, true or false. The sword costs 50 coins. Call canBuy in the condition with the sword’s price. I’ll test with fewer coins too.'),
    ask: L3("Shartga canBuy chaqiruvini yozing", 'Впиши в условие вызов canBuy', 'Type a canBuy call in the condition'),
    ok: L3("Ajoyib! Funksiya javobi if ga savol bo'ldi!", 'Класс! Ответ функции стал вопросом для if!', 'Awesome! The function’s answer became the question for if!'),
    hints: [
      L3("Shartga funksiyaning javobi kerak. Funksiyadan javob olish uchun uni chaqirish kerak.", 'Условию нужен ответ функции. Чтобы получить ответ, функцию надо вызвать.', 'The condition needs the function’s answer. To get the answer, you call the function.'),
      L3("canBuy, qavs ichida qilich narxi: 50.", 'canBuy, в скобках цена меча: 50.', 'canBuy, with the sword’s price in brackets: 50.'),
      L3("Namunada shart ko'rinib turibdi.", 'В образце видно условие.', 'The example shows the condition.')
    ],
    noCall: L3("Shartda canBuy yo'q. Hisobni qaytadan yozmang: tayyor funksiyani chaqiring.", 'В условии нет canBuy. Не пиши расчёт заново: вызови готовую функцию.', 'There’s no canBuy in the condition. Don’t rewrite the calculation: call the ready function.'),
    noParens: L3("canBuy qavssiz: funksiya chaqirilmadi, u shunchaki bor narsa, shuning uchun shart doim true. Qavs va narxni qo'shing.", 'canBuy без скобок: функцию не вызвали, она просто есть, поэтому условие всегда true. Добавь скобки и цену.', 'canBuy has no brackets: the function wasn’t called, it just exists, so the condition is always true. Add brackets and the price.'),
    noArg: L3("Qavs bo'sh: funksiya narxni bilmaydi. Qavs ichiga qilich narxini yozing.", 'Скобки пустые: функция не знает цену. Впиши в скобки цену меча.', 'The brackets are empty: the function doesn’t know the price. Type the sword’s price in the brackets.'),
    price: L3("Qilich 50 tanga turadi: qavsda aynan shu narx bo'lsin.", 'Меч стоит 50 монет: в скобках должна быть именно эта цена.', 'The sword costs 50 coins: the brackets need exactly that price.'),
    no: L3("Hali emas: canBuy ni 50 bilan chaqiring.", 'Пока нет: вызови canBuy с 50.', 'Not yet: call canBuy with 50.'),
    drill: L3("isWin funksiyasini s bilan shartga qo'ying", 'поставь в условие isWin с s', 'put isWin with s into the condition'),
    drillNo: L3("Hali emas: isWin, qavs ichida s.", 'Пока нет: isWin, в скобках s.', 'Not yet: isWin, with s in the brackets.')
  },
  t3: {
    eyebrow: L3("Narx", 'Цена', 'Price'),
    say: L3("Ikkita sahifa tayyor! Narx funksiyam «Hisoblayapman...» deb yozishi kerak edi, lekin jim. Qarang, bu qator return dan keyin turibdi. Tuzating: avval xabar, keyin javob.",
      'Две страницы готовы! Моя функция цены должна писать «Считаю...», а молчит. Смотри: эта строка стоит после return. Почини: сначала сообщение, потом ответ.',
      'Two pages done! My price function should say “Counting...”, but it’s silent. Look: that line comes after return. Fix it: the message first, then the answer.'),
    ask: L3("Xabar qatorini return dan oldinga ko'chiring", 'Перенеси строку сообщения выше return', 'Move the message line above return'),
    ok: L3("Mana bu ish! Avval «Hisoblayapman...», keyin narx!", 'Вот это да! Сначала «Считаю...», потом цена!', 'That’s it! “Counting...” first, then the price!'),
    hints: [
      L3("return ishlagach, funksiya to'xtaydi. Undan keyingi qator ishlaydimi?", 'После return функция останавливается. Сработает ли строка после него?', 'After return, the function stops. Will the line after it run?'),
      L3("console.log qatorini return qatorining tepasiga ko'chiring, ikkalasi funksiya ichida qolsin.", 'Перенеси строку console.log выше строки return, обе остаются внутри функции.', 'Move the console.log line above the return line, both stay inside the function.'),
      L3("Namunada funksiya to'liq ko'rinib turibdi.", 'В образце функция целиком.', 'The example shows the whole function.')
    ],
    after: L3("Xabar hali ham chiqmayapti: u return dan keyin, uni hech kim bajarmaydi.", 'Сообщения всё ещё нет: оно после return, его никто не выполнит.', 'The message still doesn’t show: it’s after return, so nothing runs it.'),
    noReturn: L3("return yo'qolib qoldi: narx undefined bo'ldi. return qatori funksiyada qolsin.", 'return пропал: цена стала undefined. Строка return должна остаться в функции.', 'return disappeared: the price became undefined. The return line must stay in the function.'),
    outside: L3("Xabar funksiya ichida, return dan oldin tursin: ortiqcha qator yozmang.", 'Сообщение должно стоять внутри функции, перед return: лишних строк не добавляй.', 'The message must stay inside the function, before return: don’t add extra lines.'),
    no: L3("Hali emas: avval xabar, keyin narx chiqsin.", 'Пока нет: сначала сообщение, потом цена.', 'Not yet: the message first, then the price.'),
    drill: L3("bu funksiyada ham «Tayyor» jim qolgan", 'и в этой функции «Готово» молчит', '“Done” is silent in this function too'),
    drillNo: L3("Hali emas: console.log ni return dan oldinga qo'ying.", 'Пока нет: поставь console.log перед return.', 'Not yet: put the console.log before return.')
  },
  t4: {
    eyebrow: L3("Mening hisobim", 'Мой расчёт', 'My calculation'),
    say: L3("Do'kon ishlayapti! Endi o'z hisob funksiyangizni yozing: parametr bilan, ichida return bilan hisob. Keyin uni chaqiring va javobni tashqarida konsolga chiqaring.",
      'Лавка работает! Теперь твоя функция-расчёт: с параметром и return с расчётом внутри. Потом вызови её и выведи ответ снаружи, в консоль.',
      'The shop works! Now your own calculation function: with a parameter and a return with a calculation inside. Then call it and print the answer outside, in the console.'),
    ask: L3("O'z hisob funksiyangizni yozing", 'Напиши свою функцию-расчёт', 'Write your own calculation function'),
    ok: L3("Ura! Funksiyangiz hisoblaydi va javobni qaytaradi!", 'Ура! Твоя функция считает и отдаёт ответ!', 'Hooray! Your function calculates and gives the answer back!'),
    hints: [
      L3("Nimani hisoblaysiz? Masalan, bir nechta narsaning narxini.", 'Что будешь считать? Например, цену нескольких вещей.', 'What will you calculate? For example, the price of several things.'),
      L3("function, nom, qavsda parametr, ichida return va hisob. Pastda let bilan chaqiruv va console.log.", 'function, имя, параметр в скобках, внутри return с расчётом. Внизу вызов в let и console.log.', 'function, a name, a parameter in brackets, return with a calculation inside. Below, a call into let and a console.log.'),
      L3("Namunani o'z sonlaringiz bilan yozing.", 'Напиши образец со своими числами.', 'Write the example with your own numbers.')
    ],
    noFn: L3("Hali funksiya yo'q: function, nom va qavslar bilan boshlang.", 'Функции пока нет: начни с function, имени и скобок.', 'There’s no function yet: start with function, a name and brackets.'),
    noParam: L3("Qavs bo'sh: funksiyaga parametr bering, u bilan hisoblaysiz.", 'Скобки пустые: дай функции параметр, с ним будешь считать.', 'The brackets are empty: give the function a parameter to calculate with.'),
    noReturn: L3("Ichida return yo'q: funksiya javob qaytarmaydi. return va hisobni yozing.", 'Внутри нет return: функция не отдаёт ответ. Напиши return и расчёт.', 'There’s no return inside: the function gives nothing back. Write return and a calculation.'),
    noCall: L3("Funksiya chaqirilmadi: nomi va qavsda qiymat bilan chaqiring.", 'Функцию не вызвали: вызови её по имени со значением в скобках.', 'The function wasn’t called: call it by name with a value in brackets.'),
    silent: L3("Konsol jim: javobni console.log bilan chiqaring.", 'Консоль молчит: выведи ответ через console.log.', 'The console is silent: print the answer with console.log.'),
    undef: L3("Konsolda undefined yoki NaN chiqdi: chaqiruv qavsiga qiymat bering yoki return ni tekshiring.", 'В консоли undefined или NaN: дай вызову значение в скобках или проверь return.', 'The console shows undefined or NaN: give the call a value in brackets or check return.'),
    no: L3("Hisob hali tayyor emas: ro'yxatga qarang.", 'Расчёт пока не готов: посмотри на список.', 'The calculation isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Do'kon hisobi endi to'g'ri!", 'Счёт в лавке теперь верный!', 'The shop’s bill is right now!') },
      { k: 'a', text: L3("console.log javobni ko'rsatadi, return esa qaytaradi.", 'console.log показывает ответ, а return отдаёт.', 'console.log shows the answer, return gives it back.') },
      { k: 'b', text: L3("Qaytgan javobni qutiga solish yoki shartda ishlatish mumkin.", 'Отданный ответ можно положить в коробку или использовать в условии.', 'A returned answer can go into a box or be used in a condition.') },
      { k: 'c', text: L3("return dan keyin funksiya to'xtaydi.", 'После return функция останавливается.', 'After return, the function stops.') },
      { k: null, text: L3("Keyingi darsda bitta qutiga ko'p narsa solamiz: massivlar bilan tanishamiz. Ko'rishguncha!", 'На следующем уроке положим много вещей в одну коробку: познакомимся с массивами. До встречи!', 'Next lesson we’ll put many things in one box: we’ll meet arrays. See you!') }
    ],
    roles: {
      a: L3("return — qaytaradi", 'return — отдаёт', 'return — gives back'),
      b: L3("javob — qutiga, shartga", 'ответ — в коробку, в условие', 'answer — into a box, a condition'),
      c: L3("return dan keyin — to'xtaydi", 'после return — стоп', 'after return — stop')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
