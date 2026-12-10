// =============================================================================
// ===== ПРАКТИКА 34 · «Har biriga salom» · к теме 34 «С каждым элементом: forEach» =====
// ЗАМЫСЕЛ (10.12.2026). Коди здоровается с командой: names.forEach(show()) — функция вызвана сразу, «Salom, undefined!»
// и красная строка. Ученик: forEach в рамке (скрытая команда) → параметр функции (рамка) → почини let total внутри
// функции (ReferenceError; доп. — forEach(add())) → свои очки: каждое «Ochko: N» и «Jami» (скрытые очки).
// =============================================================================
const META = {
  lessonId: 'javascript-19p-foreach',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "34-amaliyot. Har biriga salom", ru: 'Практика 34. Привет каждому', en: 'Practice 34. Hello to each' }
};
const P34 = {
  hi: L3("Salom, ", 'Привет, ', 'Hi, '),
  total: L3("Jami: ", 'Итого: ', 'Total: '),
  coin: L3(" tanga", ' монет', ' coins'),
  score: L3("Ochko: ", 'Очки: ', 'Score: ')
};
const N0 = 'let names = ["Ali", "Lola", "Sardor"];';
const hiL = (pk, n) => pk(P34.hi) + n + '!';
const SHOW = (pk, p, b) => ['function show(' + p + ') {', '  console.log("' + pk(P34.hi) + '" + ' + (b || p) + ' + "!");', '}'];
const P0 = 'let prices = [5, 10, 20];';
const S0 = 'let scores = [120, 80, 100];';

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Qidiruv: find", 'Поиск: find', 'Searching: find'),
  tabs: [
    { ico: 'heart', c: '#7C5CFA', name: L3("Salom", 'Привет', 'Hello') },
    { ico: 'key', c: '#F59E0B', name: L3("Parametr", 'Параметр', 'Parameter') },
    { ico: 'coin', c: '#0FA38E', name: L3("Jami", 'Итого', 'Total') },
    { ico: 'star', c: '#FA4F28', name: L3("Ochkolar", 'Очки', 'Scores') }
  ],
  hook: { code: (pk) => [N0].concat(SHOW(pk, 'hero'), ['names.forEach(show());']) },
  ownPre: () => [S0],
  ownDefault: (pk) => ['let total = 0;', 'function show(s) {', '  console.log("' + pk(P34.score) + '" + s);', '  total = total + s;', '}', 'scores.forEach(show);', 'console.log("' + pk(P34.total) + '" + total);'].join('\n'),
  tasks: [
    // З1 · forEach в рамке. Скрытая команда из двух имён.
    (pk) => {
      const code = (v) => [N0].concat(SHOW(pk, 'hero'), ['names.' + v + '(show);']).join('\n');
      const want = ['Ali', 'Lola', 'Sardor'].map((n) => hiL(pk, n));
      return jpTask(1, {
        kind: 'slot-foreach', code0: code(''), answer: code('forEach'), ph: L3("buyruq", 'команда', 'command'), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([[N0, 'let names = ["Bek", "Zara"];']]), ['Bek', 'Zara'].map((n) => hiL(pk, n))) ? null : false),
        why: (R) => {
          if (R.err && /names\.(foreach|ForEach|for)\b/.test(R.src)) return C.t1.caseE;
          return R.err ? null : C.t1.no;
        },
        sample: ['names.forEach(show);'],
        drill: (() => {
          const dc = (v) => [N0].concat(SHOW(pk, 'hero'), ['names.forEach(' + v + ');']).join('\n');
          return { code0: dc(''), answer: dc('show'), want,
            goal: (R) => (jpSame(R, want) ? null : /show\s*\(\s*\)/.test(R.src) ? C.t1.parens : C.t1.drillNo) };
        })()
      });
    },
    // З2 · параметр функции: в него приходит каждое имя.
    (pk) => {
      const code = (v) => [N0].concat(SHOW(pk, v, 'hero'), ['names.forEach(show);']).join('\n');
      const want = ['Ali', 'Lola', 'Sardor'].map((n) => hiL(pk, n));
      return jpTask(2, {
        kind: 'slot-param', code0: code(''), answer: code('hero'), ph: L3("parametr", 'параметр', 'parameter'), want,
        goal: (R) => (jpSame(R, want) ? null : false),
        why: (R) => (R.err && /hero is not defined/.test(R.err.text) ? C.t2.param : R.err ? null : C.t2.no),
        sample: ['function show(hero) {'],
        drill: (() => {
          const dc = (v) => [P0, 'function show(p) {', '  console.log(' + v + ' + "' + pk(P34.coin) + '");', '}', 'prices.forEach(show);'].join('\n');
          const w = [5, 10, 20].map((x) => x + pk(P34.coin));
          return { code0: dc(''), answer: dc('p'), want: w,
            goal: (R) => (jpSame(R, w) ? null : /prices/.test((/console\.log\(([^)]*)/.exec(R.src) || [])[1] || '') ? C.t2.whole : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини let total внутри функции: снаружи total не видно — ReferenceError. Скрытые цены.
    (pk) => {
      const body = (out) => [P0].concat(out ? ['let total = 0;'] : [], ['function add(p) {'], out ? [] : ['  let total = 0;'], ['  total = total + p;', '}', 'prices.forEach(add);', 'console.log("' + pk(P34.total) + '" + total);']).join('\n');
      const want = [pk(P34.total) + '35'];
      return jpTask(3, {
        kind: 'fix-foreach-total', show0: true, code0: body(false), answer: body(true), want,
        goal: (R) => (jpSame(R, want) && jpSame(R.with([[P0, 'let prices = [1, 2, 3, 4];']]), [pk(P34.total) + '10']) ? null : false),
        why: (R) => {
          if (R.err && /total is not defined/.test(R.err.text)) return C.t3.scope;
          if (R.err) return null;
          if (R.out.length === 1 && R.out[0] === pk(P34.total) + '20') return C.t3.reset;
          if (jpSame(R, want)) return C.t3.byHand;
          return C.t3.no;
        },
        sample: ['let total = 0;', 'function add(p) {', '  total = total + p;', '}'],
        drill: (() => {
          const dc = (x) => [P0, 'let total = 0;', 'function add(p) {', '  total = total + p;', '}', 'prices.forEach(' + x + ');', 'console.log("' + pk(P34.total) + '" + total);'].join('\n');
          return { show0: true, code0: dc('add()'), answer: dc('add'), want,
            goal: (R) => (jpSame(R, want) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свои очки: каждое «Ochko: N» через forEach и «Jami» в конце. Скрытые очки.
    (pk, store) => {
      const outOf = (a) => a.map((x) => pk(P34.score) + x).concat([pk(P34.total) + a.reduce((s, x) => s + x, 0)]);
      const w1 = outOf([120, 80, 100]), w2 = outOf([50, 70]);
      const hidden = (R) => R.with([[S0, 'let scores = [50, 70];']]);
      return jpTask(4, {
        kind: 'own-foreach', big: true, pre: PR.ownPre(pk), code0: '', answer: PR.ownDefault(pk), want: w1,
        list: [
          { t: L3("forEach bilan", 'через forEach', 'with forEach'), ok: (R) => !R.err && /\.forEach\(\s*\w+\s*\)/.test(R.src) },
          { t: L3("har bir ochko chiqdi", 'вышли все очки', 'every score printed'), ok: (R) => !R.err && w1.slice(0, 3).every((x) => R.out.indexOf(x) >= 0) },
          { t: L3("oxirida «Jami»", 'в конце «Итого»', '“Total” at the end'), ok: (R) => !R.err && R.out[R.out.length - 1] === w1[3] },
          { t: L3("boshqa ochkolarda ham ishlaydi", 'работает и с другими очками', 'works with other scores too'), ok: (R) => !R.err && jpSame(hidden(R), w2) }
        ],
        goal: (R) => {
          if (R.err) return /total is not defined/.test(R.err.text) ? C.t3.scope : false;
          if (!/\.forEach\(/.test(R.src)) return C.t4.noEach;
          if (/\.forEach\(\s*\w+\s*\(\s*\)\s*\)/.test(R.src)) return C.t1.parens;
          if (!w1.slice(0, 3).every((x) => R.out.indexOf(x) >= 0)) return C.t4.noLine;
          if (R.out[R.out.length - 1] !== w1[3]) return /NaN/.test(R.out.join(' ')) ? C.t4.nan : C.t4.noTotal;
          if (!jpSame(R, w1)) return C.t4.extra;
          if (!jpSame(hidden(R), w2)) return C.t4.byHand;
          return null;
        },
        sample: ['let total = 0;', 'function show(s) {', '  ...', '}', 'scores.forEach(show);', 'console.log(...);'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Jamoa", 'Команда', 'Team'),
    say: L3("Salom! Men jamoadagi har bir o'yinchiga salom aytmoqchiman. Bitta funksiya va forEach yozdim. Ishga tushiring!",
      'Привет! Хочу поздороваться с каждым игроком команды. Написал одну функцию и forEach. Запусти!',
      'Hi! I want to say hello to every player on the team. I wrote one function and forEach. Run it!'),
    broke: L3("«Salom, undefined!» va qizil yozuv!", '«Привет, undefined!» и красная строка!', '“Hi, undefined!” and a red line!'),
    done: L3("Tushundim: show() qavslar bilan funksiyani darrov, bo'sh chaqirdi. forEach ga funksiyaning nomi kerak, qavssiz: u funksiyani har bir element uchun o'zi chaqiradi va elementni parametrga beradi. To'rtta topshiriqda sinaymiz.",
      'Понял: show() со скобками вызвал функцию сразу и пустой. forEach нужно имя функции, без скобок: он сам вызовет её для каждого элемента и отдаст элемент в параметр. Проверим в четырёх заданиях.',
      'Got it: show() with brackets called the function right away, empty. forEach needs the function’s name, without brackets: it calls it for each element itself and passes the element into the parameter. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Har biriga salom aytamiz", 'Поздороваемся с каждым', 'Let’s greet each one')
  },
  t1: {
    eyebrow: L3("Salom", 'Привет', 'Hello'),
    say: L3("Boshlaymiz! Qaysi buyruq funksiyani massivning har bir elementi uchun chaqiradi? Ramkaga yozing. Funksiya nomi qavssiz turibdi.",
      'Начнём! Какая команда вызывает функцию для каждого элемента массива? Впиши в рамку. Имя функции стоит без скобок.',
      'Let’s start! Which command calls a function for each element of an array? Type it in the box. The function name is there without brackets.'),
    ask: L3("Ramkaga buyruq nomini yozing", 'Впиши в рамку имя команды', 'Type the command name in the box'),
    ok: L3("Zo'r! Hammaga salom!", 'Отлично! Привет всем!', 'Great! Hello to everyone!'),
    hints: [
      L3("«Har biri uchun» inglizcha: for each.", '«Для каждого» по-английски: for each.', '“For each” in English: for each.'),
      L3("forEach: E katta harf bilan.", 'forEach: E — большая буква.', 'forEach: a capital E.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    caseE: L3("Buyruq nomida harflar muhim: forEach, E katta.", 'В имени команды важны буквы: forEach, E большая.', 'The letters matter: forEach, with a capital E.'),
    parens: L3("Qavslar funksiyani darrov chaqiradi. forEach ga nomini qavssiz bering.", 'Скобки вызывают функцию сразу. Дай forEach имя без скобок.', 'Brackets call the function right away. Give forEach the name without brackets.'),
    no: L3("Hali emas: uchala o'yinchiga salom chiqsin.", 'Пока нет: должно выйти приветствие всем троим.', 'Not yet: all three players should be greeted.'),
    drill: L3("forEach ga qaysi funksiyani beramiz?", 'какую функцию даём forEach?', 'which function do we give forEach?'),
    drillNo: L3("Hali emas: funksiya nomi show, qavssiz.", 'Пока нет: имя функции — show, без скобок.', 'Not yet: the function’s name is show, without brackets.')
  },
  t2: {
    eyebrow: L3("Parametr", 'Параметр', 'Parameter'),
    say: L3("Salomlar chiqdi! Endi funksiyaning qavsi bo'sh. forEach har bir ismni qaysi parametrga beradi? Funksiya ichida u hero deb ishlatilgan. Ramkaga yozing.",
      'Приветы вышли! Теперь скобки функции пустые. В какой параметр forEach отдаёт каждое имя? Внутри функции он используется как hero. Впиши в рамку.',
      'The greetings worked! Now the function’s brackets are empty. Which parameter does forEach pass each name into? Inside the function it’s used as hero. Type it in the box.'),
    ask: L3("Ramkaga parametr nomini yozing", 'Впиши в рамку имя параметра', 'Type the parameter name in the box'),
    ok: L3("Ajoyib! Har bir ism o'z joyiga keldi!", 'Класс! Каждое имя пришло на своё место!', 'Awesome! Each name arrived in its place!'),
    hints: [
      L3("Funksiya ichida qaysi nom ishlatilgan? Shu nom qavs ichida bo'lishi kerak.", 'Какое имя используется внутри функции? Оно же должно стоять в скобках.', 'Which name is used inside the function? The same one goes in the brackets.'),
      L3("Qavs ichiga hero yozing.", 'Впиши в скобки hero.', 'Type hero in the brackets.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    param: L3("Funksiya ichida hero ishlatilgan, lekin parametr boshqa nomda. Nomlar bir xil bo'lsin.", 'Внутри функции используется hero, а параметр назван иначе. Имена должны совпадать.', 'hero is used inside the function, but the parameter has another name. The names must match.'),
    no: L3("Hali emas: har bir o'yinchiga salom chiqsin.", 'Пока нет: должно выйти приветствие каждому игроку.', 'Not yet: each player should be greeted.'),
    drill: L3("narxlarda: konsolga parametrni chiqaring", 'с ценами: выведи в консоль параметр', 'with prices: print the parameter'),
    whole: L3("Butun massiv chiqyapti: bitta narx p parametrida keladi.", 'Выходит весь массив: одна цена приходит в параметр p.', 'The whole array is printed: one price comes in the parameter p.'),
    drillNo: L3("Hali emas: har bir narx p parametrida.", 'Пока нет: каждая цена — в параметре p.', 'Not yet: each price is in the parameter p.')
  },
  t3: {
    eyebrow: L3("Jami", 'Итого', 'Total'),
    say: L3("Ikkalasi tayyor! Bu kod narxlarni qo'shishi kerak, lekin konsolda qizil yozuv chiqyapti. total qayerda yaratilgan? Tuzating.",
      'Оба готовы! Этот код должен сложить цены, а в консоли красная строка. Где создан total? Почини.',
      'Both done! This code should add up the prices, but there’s a red line in the console. Where is total created? Fix it.'),
    ask: L3("Jami to'g'ri chiqsin", 'Пусть итог выйдет верным', 'Make the total come out right'),
    ok: L3("Mana bu ish! 35 tanga!", 'Вот это да! 35 монет!', 'That’s it! 35 coins!'),
    hints: [
      L3("Funksiya ichidagi let faqat funksiya ichida yashaydi va har chaqirilganda nolga qaytadi.", 'let внутри функции живёт только в ней и при каждом вызове снова ноль.', 'A let inside the function lives only there and resets to zero on every call.'),
      L3("total qutisi yaratiladigan qatorni funksiyadan oldinga o'tkazing.", 'Перенеси строку, где создаётся коробка total, выше функции.', 'Move the line that creates the total box above the function.'),
      L3("Namunada boshi to'liq yozilgan.", 'В образце начало целиком.', 'The example shows the start in full.')
    ],
    scope: L3("total funksiya ichida yaratilgan, tashqarida u ko'rinmaydi. Uni funksiyadan oldin yarating.", 'total создан внутри функции, снаружи его не видно. Создай его перед функцией.', 'total is created inside the function and isn’t visible outside. Create it before the function.'),
    reset: L3("Faqat oxirgi narx qoldi: total har chaqirilganda nolga qaytyapti. Uni funksiyadan tashqarida yarating.", 'Осталась только последняя цена: total каждый раз обнуляется. Создай его вне функции.', 'Only the last price is left: total resets every call. Create it outside the function.'),
    byHand: L3("Boshqa narxlarda jami noto'g'ri chiqdi: son qo'lda yozilgan. total ni hisoblang.", 'С другими ценами итог вышел неверным: число написано руками. Считай total.', 'With other prices the total came out wrong: the number was typed by hand. Calculate total.'),
    no: L3("Hali emas: «Jami: 35» chiqsin.", 'Пока нет: должно выйти «Итого: 35».', 'Not yet: it should show “Total: 35”.'),
    drill: L3("bu yerda ham qizil yozuv", 'здесь тоже красная строка', 'here’s a red line too'),
    drillNo: L3("Hali emas: forEach ga funksiya nomini qavssiz bering.", 'Пока нет: дай forEach имя функции без скобок.', 'Not yet: give forEach the function name without brackets.')
  },
  t4: {
    eyebrow: L3("Ochkolar", 'Очки', 'Scores'),
    say: L3("Hammasi ishlayapti! Endi o'z kodingiz: scores massivi bor. forEach bilan har bir ochkoni «Ochko: 120» kabi chiqaring, oxirida «Jami» ni chiqaring. Men boshqa ochkolarda ham sinayman.",
      'Всё работает! Теперь свой код: есть массив scores. Через forEach выведи каждое очко как «Очки: 120», а в конце — «Итого». Я проверю и на других очках.',
      'Everything works! Now your own code: there’s a scores array. With forEach print each score like “Score: 120”, and at the end print “Total”. I’ll test with other scores too.'),
    ask: L3("Ochkolarni chiqaring", 'Выведи очки', 'Print the scores'),
    ok: L3("Ura! Hamma ochkolar sanaldi!", 'Ура! Все очки посчитаны!', 'Hooray! All the scores are counted!'),
    hints: [
      L3("Kerak: total, bitta ochko uchun funksiya va forEach.", 'Нужно: total, функция для одного очка и forEach.', 'You need: total, a function for one score, and forEach.'),
      L3("Funksiyada: konsolga matn plyus s, keyin total ga s qo'shing. Oxirida total ni chiqaring.", 'В функции: в консоль текст плюс s, потом прибавь s к total. В конце выведи total.', 'In the function: print text plus s, then add s to total. At the end print total.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noEach: L3("forEach yo'q: bu topshiriq forEach haqida.", 'Нет forEach: это задание про forEach.', 'There’s no forEach: this task is about forEach.'),
    noLine: L3("Har bir ochko chiqmadi: funksiyada konsolga matn va parametrni chiqaring.", 'Вышли не все очки: в функции выведи текст и параметр.', 'Not every score printed: in the function print the text and the parameter.'),
    nan: L3("Jami NaN chiqdi: total ni oldin nol bilan yarating.", 'Итог вышел NaN: сначала создай total равным нулю.', 'The total came out NaN: first create total as zero.'),
    noTotal: L3("Oxirida «Jami» chiqmadi: forEach dan keyin total ni chiqaring.", 'В конце не вышло «Итого»: после forEach выведи total.', '“Total” didn’t print at the end: print total after forEach.'),
    extra: L3("Konsolda ortiqcha qatorlar bor: faqat ochkolar va jami.", 'В консоли лишние строки: только очки и итог.', 'There are extra lines in the console: only the scores and the total.'),
    byHand: L3("Boshqa ochkolarda ishlamadi: sonlar qo'lda yozilgan. scores dan oling.", 'С другими очками не сработало: числа написаны руками. Бери из scores.', 'It didn’t work with other scores: the numbers were typed by hand. Take them from scores.'),
    no: L3("Hali tayyor emas: ro'yxatga qarang.", 'Пока не готово: посмотри на чек-лист.', 'Not ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi bitta funksiya butun massiv uchun ishlaydi!", 'Теперь одна функция работает на весь массив!', 'Now one function works for the whole array!') },
      { k: 'a', text: L3("forEach funksiyani har bir element uchun chaqiradi.", 'forEach вызывает функцию для каждого элемента.', 'forEach calls the function for each element.') },
      { k: 'b', text: L3("Element funksiyaning parametriga keladi.", 'Элемент приходит в параметр функции.', 'The element arrives in the function’s parameter.') },
      { k: 'c', text: L3("Funksiya nomi qavssiz beriladi.", 'Имя функции отдают без скобок.', 'The function’s name is given without brackets.') },
      { k: null, text: L3("Keyingi darsda massivdan kerakli narsani qidiramiz: find. Ko'rishguncha!", 'На следующем уроке будем искать нужное в массиве: find. До встречи!', 'Next lesson we’ll search an array for what we need: find. See you!') }
    ],
    roles: {
      a: L3("names.forEach(show)", 'names.forEach(show)', 'names.forEach(show)'),
      b: L3("function show(hero)", 'function show(hero)', 'function show(hero)'),
      c: L3("show", 'show', 'show')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
