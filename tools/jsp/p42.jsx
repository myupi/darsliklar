// =============================================================================
// ===== ПРАКТИКА 42 · «Raketa starti» · к теме 42 «setInterval и обратный отсчёт» =====
// ЗАМЫСЕЛ (10.12.2026). Отсчёт Коди не останавливается: 3, 2, 1, 0, −1… — нет clearInterval. Ученик: миллисекунды
// в рамке (часы «Tik» каждую секунду; доп. — каждые полсекунды) → номер таймера в clearInterval (доп. — setInterval
// по имени) → почини n++ на n-- (доп. — clearInterval(tick), имя вместо номера) → свой старт ракеты: n, …, 1 каждую
// секунду и «Raketa uchdi!» (скрытое n). Время — виртуальное; интервал без остановки движок прерывает (R.endless).
// =============================================================================
const META = {
  lessonId: 'javascript-24p2-tajmery',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "42-amaliyot. Raketa starti", ru: 'Практика 42. Старт ракеты', en: 'Practice 42. Rocket launch' }
};
const P42 = {
  tik: L3("Tik ", 'Тик ', 'Tick '),
  start: L3("Start!", 'Старт!', 'Go!'),
  fly: L3("Raketa uchdi!", 'Ракета взлетела!', 'Liftoff!'),
  s: L3(" s", ' с', ' s')
};
const AT = (R) => R.out.map((x, i) => [x, R.times[i] || 0]);
const sameAt = (R, w) => !R.endless && AT(R).length === w.length && w.every((x, i) => AT(R)[i][0] === x[0] && AT(R)[i][1] === x[1]);
const tw = (pk, w) => w.map((x) => x[0] + ' · ' + (x[1] / 1000).toFixed(1) + pk(P42.s));
// Отсчёт от n: n, …, 1 каждую step мс, затем last.
const CD = (n, last, step) => { const w = []; for (let k = n; k >= 1; k -= 1) w.push([String(k), (n - k + 1) * (step || 1000)]); w.push([last, (n + 1) * (step || 1000)]); return w; };
const TIK = (pk, ms, clear) => ['let n = 0;', 'function tick() {', '  n++;', '  console.log("' + pk(P42.tik) + '" + n);', '  if (n === 3) {', '    clearInterval(' + (clear || 'id') + ');', '  }', '}', 'let id = setInterval(tick, ' + ms + ');'];
const CNT = (pk, step, clear, call) => ['let n = 3;', 'function tick() {', '  if (n === 0) {', '    console.log("' + pk(P42.start) + '");', '    clearInterval(' + clear + ');', '  } else {', '    console.log(n);', '    ' + step + ';', '  }', '}', 'let id = ' + (call == null ? 'setInterval' : call) + '(tick, 1000);'];

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Yakuniy loyiha", 'Финальный проект', 'Final project'),
  tabs: [
    { ico: 'coin', c: '#7C5CFA', name: L3("Soat", 'Часы', 'Clock') },
    { ico: 'shield', c: '#F59E0B', name: L3("To'xtatish", 'Остановка', 'Stop') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'rocket', c: '#FA4F28', name: L3("Raketa", 'Ракета', 'Rocket') }
  ],
  hook: { code: () => ['let n = 3;', 'function tick() {', '  console.log(n);', '  n--;', '}', 'setInterval(tick, 1000);'] },
  ownPre: () => ['let n = 5;'],
  ownDefault: (pk) => ['function tick() {', '  if (n === 0) {', '    console.log("' + pk(P42.fly) + '");', '    clearInterval(id);', '  } else {', '    console.log(n);', '    n--;', '  }', '}', 'let id = setInterval(tick, 1000);'].join('\n'),
  tasks: [
    // З1 · миллисекунды в рамке: «Tik» каждую секунду, три раза.
    (pk) => {
      const W = [1, 2, 3].map((k) => [pk(P42.tik) + k, k * 1000]);
      return jpTask(1, {
        kind: 'slot-iv-ms', code0: TIK(pk, '').join('\n'), answer: TIK(pk, '1000').join('\n'), ph: L3("millisekund", 'миллисекунды', 'milliseconds'), want: tw(pk, W),
        goal: (R) => (sameAt(R, W) ? null : false),
        why: (R) => {
          if (R.err || R.endless) return null;
          const a = AT(R), t = a.length ? a[0][1] : null;
          if (t === 1) return C.t1.unit;
          if (t != null && t < 1000) return C.t1.short;
          if (t != null && t > 1000) return C.t1.long;
          return C.t1.no;
        },
        sample: ['let id = setInterval(tick, 1000);'],
        drill: (() => {
          const DW = [1, 2, 3].map((k) => [pk(P42.tik) + k, k * 500]);
          return { code0: TIK(pk, '').join('\n'), answer: TIK(pk, '500').join('\n'), want: tw(pk, DW),
            goal: (R) => (sameAt(R, DW) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · номер таймера в clearInterval: отсчёт 3, 2, 1, «Start!» и стоп.
    (pk) => {
      const W = CD(3, pk(P42.start));
      return jpTask(2, {
        kind: 'slot-clear', code0: CNT(pk, 'n--', '').join('\n'), answer: CNT(pk, 'n--', 'id').join('\n'), ph: L3("taymer raqami", 'номер таймера', 'timer number'), want: tw(pk, W),
        goal: (R) => (sameAt(R, W) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.endless) return /clearInterval\(\s*tick\s*\)/.test(R.src) ? C.t2.fnName : /clearInterval\(\s*["'`]/.test(jpQuotes(R.code)) ? C.t2.quoted : C.t2.endless;
          return C.t2.no;
        },
        sample: ['    clearInterval(id);'],
        drill: (() => ({ code0: CNT(pk, 'n--', 'id', '').join('\n'), answer: CNT(pk, 'n--', 'id').join('\n'), want: tw(pk, W),
          goal: (R) => (sameAt(R, W) ? null : C.t2.drillNo) }))()
      });
    },
    // З3 · почини n++: отсчёт растёт и не доходит до нуля.
    (pk) => {
      const W = CD(3, pk(P42.start));
      return jpTask(3, {
        kind: 'fix-iv-step', show0: true, code0: CNT(pk, 'n++', 'id').join('\n'), answer: CNT(pk, 'n--', 'id').join('\n'), want: tw(pk, W),
        goal: (R) => (sameAt(R, W) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.endless) return R.out[1] === '4' ? C.t3.up : C.t3.endless;
          return C.t3.no;
        },
        sample: ['    n--;'],
        drill: (() => ({ show0: true, code0: CNT(pk, 'n--', 'tick').join('\n'), answer: CNT(pk, 'n--', 'id').join('\n'), want: tw(pk, W),
          goal: (R) => (sameAt(R, W) ? null : C.t3.drillNo) }))()
      });
    },
    // З4 · свой старт ракеты: n, …, 1 каждую секунду, затем «Raketa uchdi!» и стоп. Скрытое n = 3.
    (pk, store) => {
      const W = CD(5, pk(P42.fly));
      const W3 = CD(3, pk(P42.fly));
      const sw = [['let n = 5;', 'let n = 3;']];
      return jpTask(4, {
        kind: 'own-interval', big: true, pre: ['let n = 5;'], code0: '', answer: PR.ownDefault(pk), want: tw(pk, W),
        list: [
          { t: L3("setInterval natijasi qutida", 'результат setInterval в коробке', 'the setInterval result is in a box'), ok: (R) => !R.err && /(let|const|var)\s+\w+\s*=\s*setInterval\(/.test(R.src) },
          { t: L3("har soniyada bitta son: 5 dan 1 gacha", 'каждую секунду одно число: от 5 до 1', 'one number each second: from 5 to 1'), ok: (R) => { const a = AT(R); return !R.err && W.slice(0, 5).every((x, i) => a[i] && a[i][0] === x[0] && a[i][1] === x[1]); } },
          { t: L3("oxirida «Raketa uchdi!» va to'xtaydi", 'в конце «Ракета взлетела!» и остановка', 'at the end “Liftoff!” and it stops'), ok: (R) => sameAt(R, W) },
          { t: L3("boshqa n da ham ishlaydi", 'работает и с другим n', 'works with another n too'), ok: (R) => !R.err && sameAt(R.with(sw), W3) }
        ],
        goal: (R) => {
          if (R.err) return false;
          if (!/setInterval/.test(R.src)) return C.t4.noIv;
          if (R.endless) return !/clearInterval/.test(R.src) ? C.t4.noClear : /clearInterval\(\s*tick\s*\)/.test(R.src) ? C.t2.fnName : C.t4.endless;
          const a = AT(R);
          if (a.length && a[0][1] !== 1000) return C.t4.time;
          if (a.length && a[0][0] === '4') return C.t4.early;
          if (!sameAt(R, W)) return a.some((x) => x[0] === '0') ? C.t4.zero : C.t4.text;
          if (!sameAt(R.with(sw), W3)) return C.t4.byHand;
          return null;
        },
        sample: ['function tick() {', '  if (n === 0) { ... } else { ... }', '}', 'let id = setInterval(tick, 1000);'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Sanoq", 'Отсчёт', 'Countdown'),
    say: L3("Salom! Raketa uchun teskari sanoq: 3, 2, 1. setInterval har soniyada tick ni chaqiradi. Ishga tushiring va oxirigacha qarang!",
      'Привет! Обратный отсчёт для ракеты: 3, 2, 1. setInterval каждую секунду вызывает tick. Запусти и досмотри до конца!',
      'Hi! A countdown for the rocket: 3, 2, 1. setInterval calls tick every second. Run it and watch to the end!'),
    broke: L3("Nolga yetdi-yu, to'xtamadi!", 'Дошёл до нуля и не остановился!', 'It reached zero and didn’t stop!'),
    done: L3("Tushundim: setInterval o'zi hech qachon to'xtamaydi. U taymer raqamini qaytaradi, uni qutiga solamiz: let id. Kerakli paytda clearInterval(id) to'xtatadi. To'rtta topshiriqda sinaymiz.",
      'Понял: setInterval сам никогда не останавливается. Он возвращает номер таймера, его кладём в коробку: let id. В нужный момент clearInterval(id) его остановит. Проверим в четырёх заданиях.',
      'Got it: setInterval never stops on its own. It returns the timer’s number, which we put in a box: let id. At the right moment clearInterval(id) stops it. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Taymerni to'xtatishni o'rganamiz", 'Научимся останавливать таймер', 'Let’s learn to stop the timer')
  },
  t1: {
    eyebrow: L3("Soat", 'Часы', 'Clock'),
    say: L3("Boshlaymiz! Bu soat uch marta «Tik» deydi va to'xtaydi. Har soniyada bir marta: ramkaga millisekundlarni yozing.",
      'Начнём! Эти часы трижды говорят «Тик» и останавливаются. Раз в секунду: впиши в рамку миллисекунды.',
      'Let’s start! This clock says “Tick” three times and stops. Once a second: type the milliseconds in the box.'),
    ask: L3("Ramkaga vaqtni yozing", 'Впиши в рамку время', 'Type the time in the box'),
    ok: L3("Zo'r! Har soniyada tik!", 'Отлично! Тик каждую секунду!', 'Great! A tick every second!'),
    hints: [
      L3("Bir soniyada ming millisekund.", 'В секунде тысяча миллисекунд.', 'A second has a thousand milliseconds.'),
      L3("Har soniyada: 1000.", 'Каждую секунду: 1000.', 'Every second: 1000.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    unit: L3("Soat ko'z ochib yumguncha tiklab bo'ldi: bu 1 millisekund. Soniyani mingga ko'paytiring.", 'Часы оттикали в мгновение ока: это 1 миллисекунда. Умножь секунды на тысячу.', 'The clock ticked out in a blink: that’s 1 millisecond. Multiply the seconds by a thousand.'),
    short: L3("Soat juda tez yuryapti: vaqt kam.", 'Часы идут слишком быстро: времени мало.', 'The clock runs too fast: not enough time.'),
    long: L3("Soat juda sekin yuryapti: vaqt ko'p.", 'Часы идут слишком медленно: времени много.', 'The clock runs too slow: too much time.'),
    no: L3("Hali emas: har soniyada bitta «Tik».", 'Пока нет: по одному «Тик» каждую секунду.', 'Not yet: one “Tick” every second.'),
    drill: L3("endi har yarim soniyada", 'теперь каждые полсекунды', 'now every half second'),
    drillNo: L3("Hali emas: yarim soniya, ya'ni 500 millisekund.", 'Пока нет: полсекунды — это 500 миллисекунд.', 'Not yet: half a second is 500 milliseconds.')
  },
  t2: {
    eyebrow: L3("To'xtatish", 'Остановка', 'Stop'),
    say: L3("Soat tayyor! Endi sanoq: 3, 2, 1, «Start!» va to'xtash. Taymer raqami qaysi qutida? Uni clearInterval ichiga yozing.",
      'Часы готовы! Теперь отсчёт: 3, 2, 1, «Старт!» и остановка. В какой коробке номер таймера? Впиши её в clearInterval.',
      'The clock is done! Now the countdown: 3, 2, 1, “Go!” and stop. Which box holds the timer number? Put it in clearInterval.'),
    ask: L3("Ramkaga qutini yozing", 'Впиши в рамку коробку', 'Type the box in the frame'),
    ok: L3("Ajoyib! Sanoq o'z vaqtida to'xtadi!", 'Класс! Отсчёт остановился вовремя!', 'Awesome! The countdown stopped right on time!'),
    hints: [
      L3("Oxirgi qatorga qarang: setInterval javobi qayerga tushadi?", 'Посмотри на последнюю строку: куда попадает ответ setInterval?', 'Look at the last line: where does setInterval’s answer go?'),
      L3("Qutining nomi: id.", 'Имя коробки: id.', 'The box name: id.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    fnName: L3("Sanoq to'xtamadi: tick funksiyaning nomi, taymer raqami emas. Raqam id qutisida.", 'Отсчёт не остановился: tick — имя функции, а не номер таймера. Номер — в коробке id.', 'The countdown didn’t stop: tick is the function’s name, not the timer number. The number is in the id box.'),
    quoted: L3("Sanoq to'xtamadi: qo'shtirnoqdagi id shunchaki matn. Qo'shtirnoqsiz yozing.", 'Отсчёт не остановился: id в кавычках — просто текст. Пиши без кавычек.', 'The countdown didn’t stop: id in quotes is just text. Write it without quotes.'),
    endless: L3("Sanoq to'xtamadi: clearInterval ga taymer raqami kerak.", 'Отсчёт не остановился: clearInterval нужен номер таймера.', 'The countdown didn’t stop: clearInterval needs the timer number.'),
    no: L3("Hali emas: 3, 2, 1, «Start!» va to'xtash.", 'Пока нет: 3, 2, 1, «Старт!» и остановка.', 'Not yet: 3, 2, 1, “Go!” and stop.'),
    drill: L3("bu yerda takrorlanadigan taymer buyrug'i yo'q", 'здесь нет команды повторяющегося таймера', 'here the repeating timer command is missing'),
    drillNo: L3("Hali emas: har soniyada takrorlaydigan buyruq setInterval.", 'Пока нет: команда, которая повторяет каждую секунду, — setInterval.', 'Not yet: the command that repeats every second is setInterval.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ikkalasi tayyor! Bu sanoq ham to'xtamayapti, clearInterval esa joyida. Ishga tushirib qarang: sonlar qayoqqa ketyapti? Tuzating.",
      'Оба готовы! Этот отсчёт тоже не останавливается, хотя clearInterval на месте. Запусти и посмотри: куда идут числа? Почини.',
      'Both done! This countdown doesn’t stop either, though clearInterval is there. Run it and look: which way are the numbers going? Fix it.'),
    ask: L3("Sanoqni tuzating", 'Почини отсчёт', 'Fix the countdown'),
    ok: L3("Mana bu ish! Sanoq nolga yetib to'xtadi!", 'Вот это да! Отсчёт дошёл до нуля и остановился!', 'That’s it! The countdown reached zero and stopped!'),
    hints: [
      L3("Sonlar o'syapti: 3, 4, 5. Nolga hech qachon yetmaydi.", 'Числа растут: 3, 4, 5. До нуля они не дойдут никогда.', 'The numbers grow: 3, 4, 5. They’ll never reach zero.'),
      L3("Ikki plyusni ikki minusga almashtiring: n bittaga kamaysin.", 'Замени два плюса на два минуса: n должно уменьшаться на один.', 'Replace the two pluses with two minuses: n should go down by one.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    up: L3("Hamon o'syapti: n bittaga kamaysin.", 'Всё ещё растёт: n должно уменьшаться на один.', 'Still growing: n should go down by one.'),
    endless: L3("Sanoq hamon to'xtamayapti: shart va qadamga qarang.", 'Отсчёт всё ещё не останавливается: посмотри на условие и шаг.', 'The countdown still doesn’t stop: look at the condition and the step.'),
    no: L3("Hali emas: 3, 2, 1, «Start!» va to'xtash.", 'Пока нет: 3, 2, 1, «Старт!» и остановка.', 'Not yet: 3, 2, 1, “Go!” and stop.'),
    drill: L3("bu yerda sanoq yana to'xtamayapti", 'здесь отсчёт опять не останавливается', 'here the countdown doesn’t stop again'),
    drillNo: L3("Hali emas: clearInterval ga funksiya nomi emas, taymer raqami kerak.", 'Пока нет: clearInterval нужен не имя функции, а номер таймера.', 'Not yet: clearInterval needs the timer number, not the function name.')
  },
  t4: {
    eyebrow: L3("Raketa", 'Ракета', 'Rocket'),
    say: L3("Hammasi ishlayapti! Endi o'z kodingiz: raketa starti. n qutisida 5 turibdi. Har soniyada sonni chiqaring: 5, 4, 3, 2, 1. Keyin «Raketa uchdi!» va taymerni to'xtating. Men boshqa n da ham sinayman.",
      'Всё работает! Теперь свой код: старт ракеты. В коробке n лежит 5. Каждую секунду выводи число: 5, 4, 3, 2, 1. Потом «Ракета взлетела!» и останови таймер. Я проверю и с другим n.',
      'Everything works! Now your own code: a rocket launch. The box n holds 5. Each second print the number: 5, 4, 3, 2, 1. Then “Liftoff!” and stop the timer. I’ll test with another n too.'),
    ask: L3("Raketa startini yozing", 'Напиши старт ракеты', 'Write the rocket launch'),
    ok: L3("Ura! Raketa uchdi!", 'Ура! Ракета взлетела!', 'Hooray! The rocket took off!'),
    hints: [
      L3("Kerak: tick funksiyasi, ichida if va else, pastda esa setInterval javobi id qutisida.", 'Нужно: функция tick, внутри if и else, а внизу ответ setInterval в коробке id.', 'You need: a tick function with if and else inside, and below it setInterval’s answer in the id box.'),
      L3("n nolga teng bo'lsa: «Raketa uchdi!» va clearInterval(id). Aks holda: n ni chiqaring va kamaytiring.", 'Если n равно нулю: «Ракета взлетела!» и clearInterval(id). Иначе: выведи n и уменьши его.', 'If n is zero: “Liftoff!” and clearInterval(id). Otherwise: print n and decrease it.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noIv: L3("setInterval yo'q: takrorlash qayerdan keladi?", 'Нет setInterval: откуда возьмётся повтор?', 'There’s no setInterval: where would the repeating come from?'),
    noClear: L3("Sanoq to'xtamadi: clearInterval yo'q.", 'Отсчёт не остановился: нет clearInterval.', 'The countdown didn’t stop: there’s no clearInterval.'),
    endless: L3("Sanoq to'xtamadi: shart, qadam va clearInterval(id) ga qarang.", 'Отсчёт не остановился: посмотри на условие, шаг и clearInterval(id).', 'The countdown didn’t stop: check the condition, the step and clearInterval(id).'),
    time: L3("Sonlar har soniyada chiqsin: 1000.", 'Числа должны выходить каждую секунду: 1000.', 'The numbers should print every second: 1000.'),
    early: L3("5 chiqmadi: oldin sonni chiqaring, keyin kamaytiring.", '5 не вышло: сначала выведи число, потом уменьшай.', '5 didn’t print: print the number first, then decrease it.'),
    zero: L3("0 ham chiqdi: nolda son emas, «Raketa uchdi!» chiqsin.", 'Вышел и 0: на нуле должно выйти не число, а «Ракета взлетела!».', '0 printed too: at zero print “Liftoff!”, not a number.'),
    text: L3("Chiqish namunadagidek bo'lsin: 5, 4, 3, 2, 1, «Raketa uchdi!».", 'Вывод должен быть как в образце: 5, 4, 3, 2, 1, «Ракета взлетела!».', 'The output should match: 5, 4, 3, 2, 1, “Liftoff!”.'),
    byHand: L3("Boshqa n da ishlamadi: sonlar qo'lda yozilgan. n qutisidan oling.", 'С другим n не сработало: числа написаны руками. Бери их из коробки n.', 'It didn’t work with another n: the numbers were typed by hand. Take them from the n box.'),
    no: L3("Hali tayyor emas: ro'yxatga qarang.", 'Пока не готово: посмотри на чек-лист.', 'Not ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi taymerni ham yoqasiz, ham to'xtatasiz!", 'Теперь ты умеешь и запускать таймер, и останавливать!', 'Now you can both start a timer and stop it!') },
      { k: 'a', text: L3("setInterval funksiyani har safar qayta chaqiradi.", 'setInterval вызывает функцию снова и снова.', 'setInterval calls the function again and again.') },
      { k: 'b', text: L3("U taymer raqamini qaytaradi: uni qutiga solamiz.", 'Он возвращает номер таймера: его кладут в коробку.', 'It returns the timer number: we put it in a box.') },
      { k: 'c', text: L3("clearInterval shu raqam bilan taymerni to'xtatadi.", 'clearInterval останавливает таймер по этому номеру.', 'clearInterval stops the timer by that number.') },
      { k: null, text: L3("Keyingi darsda hammasini bitta o'yinga yig'amiz. Ko'rishguncha!", 'На следующем уроке соберём всё в одну игру. До встречи!', 'Next lesson we’ll put it all together in one game. See you!') }
    ],
    roles: {
      a: L3("setInterval(tick, 1000)", 'setInterval(tick, 1000)', 'setInterval(tick, 1000)'),
      b: L3("let id", 'let id', 'let id'),
      c: L3("clearInterval(id)", 'clearInterval(id)', 'clearInterval(id)')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
