// =============================================================================
// ===== ПРАКТИКА 19 · «Sakrashlar» · к теме 19 «Цикл for» =====
// ЗАМЫСЕЛ (09.12.2026). Коди копирует строки прыжков руками и ошибается: «3» два раза, «5» нет. Ученик: число в
// условии (рамка; 7 прыжков) → заголовок цикла целиком (рамка; шаги 1…5) → почини цикл без конца (i-- вместо i++;
// движок останавливает его и пишет спокойную серую строку) → свой цикл: три и больше строк, в каждой i.
// =============================================================================
const META = {
  lessonId: 'javascript-11p1-cikly',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "19-amaliyot. Sakrashlar", ru: 'Практика 19. Прыжки', en: 'Practice 19. Jumps' }
};
const P19 = {
  jump: L3("Sakrash ", 'Прыжок ', 'Jump '),
  step: L3("Qadam ", 'Шаг ', 'Step '),
  star: L3("Yulduz ", 'Звезда ', 'Star '),
  coin: L3("Tanga ", 'Монета ', 'Coin '),
  go: L3("Start!", 'Старт!', 'Go!')
};
const lg = (s) => 'console.log("' + s + '");';
const seq = (w, a, b, d) => { const out = []; for (let i = a; d > 0 ? i <= b : i >= b; i += d) out.push(w + i); return out; };
// Есть ли цикл for с тремя частями.
const p19For = (src) => /\bfor\s*\(\s*(let|var)\s+\w+\s*=[^;]*;[^;]*;[^)]*\)/.test(src);

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Massivni sikl bilan aylanish", 'Перебор массива циклом', 'Looping through an array'),
  tabs: [
    { ico: 'rocket', c: '#FA4F28', name: L3("Sakrash", 'Прыжок', 'Jump') },
    { ico: 'game', c: '#7C5CFA', name: L3("Qadamlar", 'Шаги', 'Steps') },
    { ico: 'coin', c: '#F59E0B', name: L3("Tangalar", 'Монеты', 'Coins') },
    { ico: 'star', c: '#0FA38E', name: L3("Mening siklim", 'Мой цикл', 'My loop') }
  ],
  hook: { code: (pk) => [1, 2, 3, 3, 4].map((n) => lg(pk(P19.jump) + n)) },
  ownDefault: (pk) => ['for (let i = 3; i >= 1; i--) {', '  console.log(i);', '}', lg(pk(P19.go))].join('\n'),
  tasks: [
    // З1 · число в условии: 7 прыжков.
    (pk) => {
      const code = (v) => ['for (let i = 1; i <= ' + v + '; i++) {', '  console.log("' + pk(P19.jump) + '" + i);', '}'].join('\n');
      const want = seq(pk(P19.jump), 1, 7, 1);
      return jpTask(1, {
        kind: 'slot-loop-num', code0: code(''), answer: code('7'), ph: L3("son", 'число', 'number'),
        want,
        goal: (R) => (jpSame(R, want) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.out.length < 7) return C.t1.few;
          if (R.out.length > 7) return C.t1.many;
          return C.t1.no;
        },
        sample: ['for (let i = 1; i <= 7; i++) {'],
        drill: (() => {
          const dc = (v) => ['for (let i = 1; i <= ' + v + '; i++) {', '  console.log("' + pk(P19.star) + '" + i);', '}'].join('\n');
          const w = seq(pk(P19.star), 1, 3, 1);
          return { code0: dc(''), answer: dc('3'), want: w, goal: (R) => (jpSame(R, w) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · заголовок цикла целиком: Qadam 1 … Qadam 5.
    (pk) => {
      const code = (v) => ['for (' + v + ') {', '  console.log("' + pk(P19.step) + '" + i);', '}'].join('\n');
      const want = seq(pk(P19.step), 1, 5, 1);
      return jpTask(2, {
        kind: 'slot-loop-head', code0: code(''), answer: code('let i = 1; i <= 5; i++'), ph: L3("boshlanish; shart; qadam", 'начало; условие; шаг', 'start; condition; step'),
        want,
        goal: (R) => (jpSame(R, want) ? null : false),
        why: (R) => {
          const h = (/for\s*\(([^)]*)\)/.exec(jpQuotes(R.code)) || [])[1] || '';
          if (!/;/.test(h) && /,/.test(h)) return C.t2.comma;
          if ((h.match(/;/g) || []).length < 2) return C.t2.parts;
          if (!/^\s*(let|var)\b/.test(h) && !R.err) return C.t2.noLet;
          if (R.err) return R.inf ? C.t2.forever : null;
          if (R.out[0] === pk(P19.step) + '0') return C.t2.zero;
          if (R.out.length === 4) return C.t2.lt;
          if (!R.out.length) return C.t2.never;
          return C.t2.no;
        },
        sample: ['for (let i = 1; i <= 5; i++) {'],
        drill: (() => {
          const dc = (v) => ['for (' + v + ') {', '  console.log(i);', '}', lg(pk(P19.go))].join('\n');
          const w = ['3', '2', '1', pk(P19.go)];
          return { code0: dc(''), answer: dc('let i = 3; i >= 1; i--'), want: w, goal: (R) => (jpSame(R, w) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини цикл без конца: i-- вместо i++ (движок останавливает его на тысяче кругов).
    (pk) => {
      const want = seq(pk(P19.coin), 1, 5, 1);
      return jpTask(3, {
        kind: 'fix-loop', show0: true,
        code0: ['for (let i = 1; i <= 5; i--) {', '  console.log("' + pk(P19.coin) + '" + i);', '}'].join('\n'),
        answer: ['for (let i = 1; i <= 5; i++) {', '  console.log("' + pk(P19.coin) + '" + i);', '}'].join('\n'),
        want,
        goal: (R) => (jpSame(R, want) && p19For(R.src) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (!p19For(R.src)) return C.t3.noFor;
          if (R.out.length !== 5) return C.t3.count;
          return C.t3.no;
        },
        sample: ['for (let i = 1; i <= 5; i++) {'],
        drill: (() => {
          const w = ['3', '2', '1'];
          return { show0: true, code0: ['for (let i = 3; i >= 1; i++) {', '  console.log(i);', '}'].join('\n'),
            answer: ['for (let i = 3; i >= 1; i--) {', '  console.log(i);', '}'].join('\n'), want: w,
            goal: (R) => (jpSame(R, w) && p19For(R.src) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой цикл: for с тремя частями, внутри console.log с i, три и больше строк, разные, без конца — нет.
    (pk, store) => jpTask(4, {
      kind: 'own-for', big: true, code0: '', answer: PR.ownDefault(pk),
      list: [
        { t: L3("for va uchta qism", 'for и три части', 'for with three parts'), ok: (R) => !R.err && p19For(R.src) },
        { t: L3("ichida console.log", 'внутри console.log', 'a console.log inside'), ok: (R) => !R.err && /\bfor\s*\([^)]*\)\s*\{[^}]*console\.log/.test(R.src) },
        { t: L3("kamida uchta qator chiqdi", 'вышло хотя бы три строки', 'at least three lines came out'), ok: (R) => !R.err && R.out.length >= 3 },
        { t: L3("qatorlar har xil: i ishlatildi", 'строки разные: использован i', 'the lines differ: i is used'), ok: (R) => !R.err && R.out.length >= 3 && new Set(R.out).size >= 3 }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (!/\bfor\b/.test(R.src)) return C.t4.noFor;
        if (!p19For(R.src)) return C.t4.parts;
        if (!/\bfor\s*\([^)]*\)\s*\{[^}]*console\.log/.test(R.src)) return C.t4.noLog;
        if (R.out.length < 3) return C.t4.few;
        if (new Set(R.out).size < 3) return C.t4.same;
        return null;
      },
      sample: ['for (let i = 1; i <= 5; i++) {', '  console.log("..." + i);', '}'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Sakrash", 'Прыжок', 'Jump'),
    say: L3("Salom! Men besh marta sakrashim kerak. Har bir sakrashni qo'lda, qatorma-qator yozib chiqdim. Qani, ishga tushiring: hammasi joyidami?",
      'Привет! Мне надо прыгнуть пять раз. Я написал каждый прыжок руками, строка за строкой. Запусти: всё на месте?',
      'Hi! I need to jump five times. I wrote every jump by hand, line by line. Run it: is everything in place?'),
    broke: L3("Uchinchi sakrash ikki marta, beshinchisi yo'q! Qo'lda nusxa ko'chirib adashibman.", 'Третий прыжок дважды, а пятого нет! Копировал руками и запутался.', 'The third jump is there twice and the fifth is missing! I got mixed up copying by hand.'),
    done: L3("Bir xil ishni qaytarish uchun sikl bor, ya'ni aylanish. for sikli qavsida uchta qism: boshlanish, masalan i teng bir; shart, i beshdan katta emasligi; qadam, i plyus plyus. Shart true ekan, blok qayta-qayta ishlaydi. To'rtta topshiriqda sikllarni yozamiz.",
      'Чтобы повторять одно и то же, есть цикл, то есть круг. В скобках цикла for три части: начало, например i равно один; условие — i не больше пяти; шаг — i плюс плюс. Пока условие true, блок работает снова и снова. В четырёх заданиях напишем циклы.',
      'To repeat the same job, there’s a loop, that is going round. The for loop’s brackets hold three parts: the start, for example i equals one; the condition, i is no more than five; the step, i plus plus. While the condition is true, the block runs again and again. We’ll write loops in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Sikllarni yozamiz", 'Напишем циклы', 'Let’s write loops')
  },
  t1: {
    eyebrow: L3("Sakrash", 'Прыжок', 'Jump'),
    say: L3("Boshlaymiz! Endi siklda sakrayman. Ettita sakrash kerak. Shartdagi son yo'qolibdi: ramkaga uni yozing.",
      'Начнём! Теперь прыгаю в цикле. Нужно семь прыжков. Число в условии потерялось: впиши его в рамку.',
      'Let’s start! Now I jump in a loop. Seven jumps are needed. The number in the condition got lost: type it in the box.'),
    ask: L3("Ramkaga sakrashlar sonini yozing", 'Впиши в рамку число прыжков', 'Type the number of jumps in the box'),
    ok: L3("Zo'r! Birdan yettigacha, bittasi ham tushib qolmadi!", 'Отлично! С первого по седьмой, ни один не потерялся!', 'Great! From one to seven, not a single one lost!'),
    hints: [
      L3("i birdan boshlanadi. Oxirgi sakrash nechanchi bo'lishi kerak?", 'i начинается с единицы. Каким должен быть последний прыжок?', 'i starts at one. Which number should the last jump be?'),
      L3("Shart: i yettidan katta emas. Ramkaga 7 yozing.", 'Условие: i не больше семи. Впиши 7.', 'The condition: i is no more than seven. Type 7.'),
      L3("Namunada shart ko'rinib turibdi.", 'В образце видно условие.', 'The example shows the condition.')
    ],
    few: L3("Sakrashlar kam chiqdi: shartdagi son kichik.", 'Прыжков мало: число в условии маленькое.', 'Too few jumps: the number in the condition is too small.'),
    many: L3("Sakrashlar ko'p chiqdi: shartdagi son katta.", 'Прыжков много: число в условии большое.', 'Too many jumps: the number in the condition is too big.'),
    no: L3("Hali emas: ettita sakrash chiqsin.", 'Пока нет: должно быть семь прыжков.', 'Not yet: there should be seven jumps.'),
    drill: L3("uchta yulduz chiqsin", 'пусть выйдут три звезды', 'make three stars come out'),
    drillNo: L3("Hali emas: shartga 3 yozing.", 'Пока нет: впиши в условие 3.', 'Not yet: type 3 in the condition.')
  },
  t2: {
    eyebrow: L3("Qadamlar", 'Шаги', 'Steps'),
    say: L3("Sakrash tayyor! Endi beshta qadam: birdan beshgacha. Sikl qavsi butunlay bo'sh. Uchala qismini ramkaga yozing: boshlanish, shart, qadam, orasida nuqta-vergul.",
      'Прыжок готов! Теперь пять шагов: с первого по пятый. Скобки цикла совсем пустые. Впиши в рамку все три части: начало, условие, шаг, между ними точка с запятой.',
      'The jump’s done! Now five steps: from one to five. The loop’s brackets are completely empty. Type all three parts in the box: the start, the condition, the step, with semicolons between.'),
    ask: L3("Ramkaga sikl sarlavhasini yozing", 'Впиши в рамку заголовок цикла', 'Type the loop header in the box'),
    ok: L3("Ajoyib! Uchala qism o'z joyida: beshta qadam!", 'Класс! Все три части на месте: пять шагов!', 'Awesome! All three parts are in place: five steps!'),
    hints: [
      L3("Uchta qism: i nechadan boshlanadi, qachongacha, qanday o'sadi?", 'Три части: с чего начинается i, до какого числа, как растёт?', 'Three parts: where does i start, how far does it go, how does it grow?'),
      L3("let i teng bir, nuqta-vergul, i kichik yoki teng besh, nuqta-vergul, i plyus plyus.", 'let i равно один, точка с запятой, i меньше или равно пять, точка с запятой, i плюс плюс.', 'let i equals one, a semicolon, i less than or equal to five, a semicolon, i plus plus.'),
      L3("Namunada sarlavha to'liq yozilgan.", 'В образце заголовок целиком.', 'The example shows the whole header.')
    ],
    comma: L3("Qismlar vergul bilan ajratilgan. for qavsida ular nuqta-vergul bilan ajratiladi.", 'Части разделены запятыми. В скобках for их разделяют точкой с запятой.', 'The parts are separated by commas. In for’s brackets they’re separated by semicolons.'),
    parts: L3("Sarlavhada uchta qism bo'lishi kerak, orasida ikkita nuqta-vergul.", 'В заголовке должно быть три части и две точки с запятой между ними.', 'The header needs three parts with two semicolons between them.'),
    noLet: L3("Boshlanishda yangi quti yaratiladi: i oldidan let yozing.", 'В начале создаётся новая коробка: напиши let перед i.', 'The start creates a new box: write let before i.'),
    forever: L3("Sikl tugamadi: qadam i ni shart tomonga olib bormayapti.", 'Цикл не закончился: шаг не ведёт i к концу условия.', 'The loop didn’t end: the step doesn’t move i towards the end of the condition.'),
    zero: L3("Qadamlar noldan boshlandi. Birinchi qadam bir bo'lsin.", 'Шаги начались с нуля. Первый шаг — один.', 'The steps started at zero. The first step is one.'),
    lt: L3("To'rtta qadam chiqdi: kichik belgisi beshni o'tkazib yubordi. Kichik yoki teng belgisini qo'ying.", 'Вышло четыре шага: знак «меньше» пропустил пятый. Поставь «меньше или равно».', 'Four steps came out: the less-than sign skipped five. Use less-than-or-equal.'),
    never: L3("Sikl bir marta ham aylanmadi: shart boshidanoq false.", 'Цикл не сделал ни одного круга: условие сразу false.', 'The loop didn’t go round once: the condition was false from the start.'),
    no: L3("Hali emas: Qadam 1 dan Qadam 5 gacha chiqsin.", 'Пока нет: должны выйти шаги с 1 по 5.', 'Not yet: steps 1 to 5 should come out.'),
    drill: L3("teskari sanash: 3, 2, 1, start", 'обратный отсчёт: 3, 2, 1, старт', 'a countdown: 3, 2, 1, go'),
    drillNo: L3("Hali emas: i uchdan boshlanadi, kamida bir, qadam i minus minus.", 'Пока нет: i с трёх, не меньше одного, шаг i минус минус.', 'Not yet: i from three, at least one, step i minus minus.')
  },
  t3: {
    eyebrow: L3("Tangalar", 'Монеты', 'Coins'),
    say: L3("Ikkita sikl tayyor! Bu siklim esa tugamaydi: tangalar minusga ketib qoldi, uni to'xtatishga to'g'ri keldi. Sarlavhani tuzating: birdan beshgacha beshta tanga.",
      'Два цикла готовы! А этот мой цикл не кончается: монеты ушли в минус, пришлось его остановить. Почини заголовок: пять монет, с первой по пятую.',
      'Two loops done! But this loop of mine never ends: the coins went negative and we had to stop it. Fix the header: five coins, from one to five.'),
    ask: L3("Sikl tugaydigan qilib tuzating", 'Почини, чтобы цикл заканчивался', 'Fix it so the loop ends'),
    ok: L3("Mana bu ish! Beshta tanga va sikl o'zi tugadi!", 'Вот это да! Пять монет, и цикл сам закончился!', 'That’s it! Five coins, and the loop ended by itself!'),
    hints: [
      L3("Qadamga qarang: i o'syaptimi yoki kamayyaptimi? Shart qachon false bo'ladi?", 'Посмотри на шаг: i растёт или уменьшается? Когда условие станет false?', 'Look at the step: is i growing or shrinking? When will the condition become false?'),
      L3("i minus minusni i plyus plyusga almashtiring.", 'Замени i минус минус на i плюс плюс.', 'Replace i minus minus with i plus plus.'),
      L3("Namunada sarlavha ko'rinib turibdi.", 'В образце виден заголовок.', 'The example shows the header.')
    ],
    noFor: L3("Tangalarni sikl chiqarsin: for qolsin, faqat sarlavhani tuzating.", 'Пусть монеты выводит цикл: оставь for, почини только заголовок.', 'Let the loop print the coins: keep the for, just fix the header.'),
    count: L3("Sikl tugadi, lekin tangalar soni boshqa: beshta kerak.", 'Цикл закончился, но монет не столько: нужно пять.', 'The loop ended, but the number of coins is off: five are needed.'),
    no: L3("Hali emas: Tanga 1 dan Tanga 5 gacha chiqsin.", 'Пока нет: монеты с 1 по 5.', 'Not yet: coins 1 to 5 should come out.'),
    drill: L3("bu teskari sanash ham tugamaydi", 'этот обратный отсчёт тоже не кончается', 'this countdown never ends either'),
    drillNo: L3("Hali emas: kamayib sanash uchun i minus minus.", 'Пока нет: чтобы считать вниз, нужен i минус минус.', 'Not yet: to count down you need i minus minus.')
  },
  t4: {
    eyebrow: L3("Mening siklim", 'Мой цикл', 'My loop'),
    say: L3("Tangalar joyida! Endi o'z siklingizni yozing: for va uchta qism, ichida console.log va i. Kamida uchta har xil qator chiqsin, sikl o'zi tugasin.",
      'Монеты на месте! Теперь твой цикл: for с тремя частями, внутри console.log с i. Должно выйти хотя бы три разные строки, и цикл должен закончиться сам.',
      'The coins are in place! Now your own loop: for with three parts, a console.log with i inside. At least three different lines should come out, and the loop must end by itself.'),
    ask: L3("O'z siklingizni yozing", 'Напиши свой цикл', 'Write your own loop'),
    ok: L3("Ura! Siklingiz aylanadi va o'zi to'xtaydi!", 'Ура! Твой цикл крутится и сам останавливается!', 'Hooray! Your loop goes round and stops by itself!'),
    hints: [
      L3("Nimani sanaysiz? Qadamlar, qavatlar, teskari sanash?", 'Что будешь считать? Шаги, этажи, обратный отсчёт?', 'What will you count? Steps, floors, a countdown?'),
      L3("for, qavsda let i, shart, qadam; jingalak qavsda console.log va i.", 'for, в скобках let i, условие, шаг; в фигурных console.log с i.', 'for, let i, a condition and a step in brackets; console.log with i in curly braces.'),
      L3("Namunani o'z so'zlaringiz bilan yozing.", 'Напиши образец своими словами.', 'Write the example with your own words.')
    ],
    noFor: L3("Hali sikl yo'q: for bilan boshlang.", 'Цикла пока нет: начни с for.', 'There’s no loop yet: start with for.'),
    parts: L3("for qavsida uchta qism kerak: let bilan boshlanish, shart, qadam.", 'В скобках for нужны три части: начало с let, условие, шаг.', 'for’s brackets need three parts: a start with let, a condition, a step.'),
    noLog: L3("Sikl ichida console.log bo'lsin.", 'Внутри цикла нужен console.log.', 'Put a console.log inside the loop.'),
    few: L3("Kamida uchta qator chiqsin: shartni o'zgartiring.", 'Нужно хотя бы три строки: поменяй условие.', 'At least three lines should come out: change the condition.'),
    same: L3("Qatorlar bir xil: console.log ga i ni qo'shing.", 'Строки одинаковые: добавь i в console.log.', 'The lines are the same: add i to the console.log.'),
    no: L3("Sikl hali tayyor emas: ro'yxatga qarang.", 'Цикл пока не готов: посмотри на список.', 'The loop isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi xohlagancha sakrayman, bitta qator ham adashmaydi!", 'Теперь прыгаю сколько хочу, и ни одна строка не путается!', 'Now I can jump as much as I like, and not one line gets mixed up!') },
      { k: 'a', text: L3("for qavsida uchta qism: boshlanish, shart, qadam.", 'В скобках for три части: начало, условие, шаг.', 'for’s brackets hold three parts: the start, the condition, the step.') },
      { k: 'b', text: L3("Shart true ekan, blok qayta ishlaydi.", 'Пока условие true, блок повторяется.', 'While the condition is true, the block repeats.') },
      { k: 'c', text: L3("Qadam i ni shartning oxiriga olib bormasa, sikl tugamaydi.", 'Если шаг не ведёт i к концу условия, цикл не закончится.', 'If the step doesn’t move i towards the end of the condition, the loop never ends.') },
      { k: null, text: L3("Keyingi darsda sikl bilan sumkadagi hamma narsani bittalab ko'rib chiqamiz. Ko'rishguncha!", 'На следующем уроке переберём циклом все вещи в сумке по одной. До встречи!', 'Next lesson we’ll go through every item in the bag one by one with a loop. See you!') }
    ],
    roles: {
      a: L3("boshlanish; shart; qadam", 'начало; условие; шаг', 'start; condition; step'),
      b: L3("true ekan — aylanadi", 'пока true — крутится', 'while true — goes round'),
      c: L3("qadam to'g'ri tomonga", 'шаг в нужную сторону', 'step the right way')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
