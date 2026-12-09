// =============================================================================
// ===== ПРАКТИКА 10 · «Ochiq yoki yopiq» · к теме 10 «if и else: одна ветка из двух» =====
// ЗАМЫСЕЛ (09.12.2026). Двери Коди теперь отвечают в обоих случаях. Ученик: вписать else → дописать ветку else
// целиком (скрытый запуск с другими монетами) → почини else без if (строка между } и else) → свой выбор из двух.
// Проверка — запусками с разными значениями: работает ровно одна ветка. 6 слайдов.
// =============================================================================
const META = {
  lessonId: 'javascript-05p2-usloviya-1',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "10-amaliyot. Ochiq yoki yopiq", ru: 'Практика 10. Открыто или закрыто', en: 'Practice 10. Open or closed' }
};
const lg = (s) => 'console.log("' + s + '");';
const P10 = {
  open: L3("Ochiq", 'Открыто', 'Open'),
  shut: L3("Yopiq", 'Закрыто', 'Closed'),
  bought: L3("Sotib oldingiz!", 'Куплено!', 'Bought!'),
  short: L3("Tanga yetmaydi", 'Монет не хватает', 'Not enough coins'),
  on: L3("Davom!", 'Дальше!', 'Keep going!'),
  over: L3("O'yin tugadi", 'Игра окончена', 'Game over'),
  day: L3("Kun", 'День', 'Day'),
  night: L3("Tun", 'Ночь', 'Night'),
  win: L3("G'alaba!", 'Победа!', 'Victory!'),
  again: L3("Yana urinib ko'ring", 'Попробуй ещё раз', 'Try again')
};
// Своя программа: if (…) { … } else { … }, в каждой ветке console.log; при запуске работает ровно одна ветка.
const p10Shape = (R) => /\bif\s*\([^)]*\)\s*\{[^}]*console\.log[^}]*\}\s*else\s*\{[^}]*console\.log[^}]*\}/.test(jpQuotes(R.code));
const p10Texts = (R) => { const m = /\bif\s*\([^)]*\)\s*\{([^}]*)\}\s*else\s*\{([^}]*)\}/.exec(jpQuotes(R.code)); if (!m) return null; const t = (s) => (/console\.log\(\s*["'`]([^"'`]*)["'`]/.exec(s) || [])[1]; return [t(m[1]), t(m[2])]; };

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("else if: ko'p tarmoq", 'else if: много веток', 'else if: many branches'),
  tabs: [
    { ico: 'door', c: '#7C5CFA', name: L3("Eshik", 'Дверь', 'Door') },
    { ico: 'cart', c: '#0FA38E', name: L3("Kassa", 'Касса', 'Checkout') },
    { ico: 'heart', c: '#E44D8A', name: L3("Jonlar", 'Жизни', 'Lives') },
    { ico: 'star', c: '#FA4F28', name: L3("Mening tanlovim", 'Мой выбор', 'My choice') }
  ],
  hook: { code: (pk) => ['let hasKey = false;', 'if (hasKey) {', '  ' + lg(pk(P10.open)), '}'] },
  ownDefault: (pk) => ['let score = 120;', 'if (score >= 100) {', '  ' + lg(pk(P10.win)), '} else {', '  ' + lg(pk(P10.again)), '}'].join('\n'),
  tasks: [
    // З1 · вписать else: без ключа — «Закрыто».
    (pk) => jpTask(1, {
      kind: 'slot-else', code0: ['let hasKey = false;', 'if (hasKey) {', '  ' + lg(pk(P10.open)), '}  {', '  ' + lg(pk(P10.shut)), '}'].join('\n'),
      answer: ['let hasKey = false;', 'if (hasKey) {', '  ' + lg(pk(P10.open)), '} else {', '  ' + lg(pk(P10.shut)), '}'].join('\n'), ph: L3("so'z", 'слово', 'word'),
      want: [pk(P10.shut)],
      goal: (R) => (jpSame(R, [pk(P10.shut)]) && jpSame(R.with([['let hasKey = false;', 'let hasKey = true;']]), [pk(P10.open)]) ? null : false),
      why: (R) => (R.err ? null : !/\belse\b/.test(R.code) ? C.t1.noElse : C.t1.no),
      sample: ['} else {'],
      drill: { code0: ['let isDay = false;', 'if (isDay) {', '  ' + lg(pk(P10.day)), '}  {', '  ' + lg(pk(P10.night)), '}'].join('\n'),
        answer: ['let isDay = false;', 'if (isDay) {', '  ' + lg(pk(P10.day)), '} else {', '  ' + lg(pk(P10.night)), '}'].join('\n'), want: [pk(P10.night)],
        goal: (R) => (jpSame(R, [pk(P10.night)]) && jpSame(R.with([['let isDay = false;', 'let isDay = true;']]), [pk(P10.day)]) ? null : C.t1.drillNo) }
    }),
    // З2 · ветка else целиком: монет не хватает (скрытый запуск с 60 монетами — «Куплено!»).
    (pk) => jpTask(2, {
      kind: 'else-branch', code0: ['let coins = 40;', 'if (coins >= 50) {', '  ' + lg(pk(P10.bought)), '}'].join('\n'),
      answer: ['let coins = 40;', 'if (coins >= 50) {', '  ' + lg(pk(P10.bought)), '} else {', '  ' + lg(pk(P10.short)), '}'].join('\n'),
      want: [pk(P10.short)],
      goal: (R) => (jpSame(R, [pk(P10.short)]) && jpSame(R.with([['let coins = 40;', 'let coins = 60;']]), [pk(P10.bought)]) ? null : false),
      why: (R) => {
        if (R.err) return null;
        if (!/\belse\b/.test(R.code)) return R.out.indexOf(pk(P10.short)) >= 0 ? C.t2.always : C.t2.noElse;
        if (jpSame(R, [pk(P10.short)])) return C.t2.both;
        return C.t2.no;
      },
      sample: ['} else {', '  ' + lg('...'), '}'],
      drill: { code0: ['let stars = 1;', 'if (stars === 3) {', '  ' + lg(pk(P10.win)), '}'].join('\n'),
        answer: ['let stars = 1;', 'if (stars === 3) {', '  ' + lg(pk(P10.win)), '} else {', '  ' + lg(pk(P10.again)), '}'].join('\n'), want: [pk(P10.again)],
        goal: (R) => (jpSame(R, [pk(P10.again)]) && jpSame(R.with([['let stars = 1;', 'let stars = 3;']]), [pk(P10.win)]) ? null : C.t2.drillNo) }
    }),
    // З3 · почини: строка между } и else — else остался без if.
    (pk) => jpTask(3, {
      kind: 'fix-else', show0: true,
      code0: ['let lives = 0;', 'if (lives > 0) {', '  ' + lg(pk(P10.on)), '}', lg('---'), 'else {', '  ' + lg(pk(P10.over)), '}'].join('\n'),
      answer: ['let lives = 0;', 'if (lives > 0) {', '  ' + lg(pk(P10.on)), '} else {', '  ' + lg(pk(P10.over)), '}', lg('---')].join('\n'),
      want: [pk(P10.over), '---'],
      goal: (R) => {
        const ok0 = !R.err && R.out[0] === pk(P10.over) && R.out.indexOf(pk(P10.on)) < 0;
        const H = R.with([['let lives = 0;', 'let lives = 2;']]);
        return ok0 && !H.err && H.out[0] === pk(P10.on) && H.out.indexOf(pk(P10.over)) < 0 ? null : false;
      },
      why: (R) => (R.err ? null : R.out.indexOf(pk(P10.over)) >= 0 && R.with([['let lives = 0;', 'let lives = 2;']]).out.indexOf(pk(P10.over)) >= 0 ? C.t3.always : C.t3.no),
      sample: ['} else {', '  ' + lg(pk(P10.over)), '}', lg('---')],
      drill: { show0: true, code0: ['let coins = 10;', 'if (coins > 20) {', '  ' + lg(pk(P10.bought)), '} else (coins < 20) {', '  ' + lg(pk(P10.short)), '}'].join('\n'),
        answer: ['let coins = 10;', 'if (coins > 20) {', '  ' + lg(pk(P10.bought)), '} else {', '  ' + lg(pk(P10.short)), '}'].join('\n'), want: [pk(P10.short)],
        goal: (R) => (jpSame(R, [pk(P10.short)]) ? null : C.t3.drillNo) }
    }),
    // З4 · свой выбор из двух: if / else, в каждой ветке своё сообщение; работает одна ветка.
    (pk, store) => jpTask(4, {
      kind: 'own-choice', big: true, code0: '', answer: ['let score = 120;', 'if (score >= 100) {', '  ' + lg(pk(P10.win)), '} else {', '  ' + lg(pk(P10.again)), '}'].join('\n'),
      list: [
        { t: L3("quti va if (shart)", 'коробка и if (условие)', 'a box and if (condition)'), ok: (R) => jpMemOf(R).some((b) => !b.fr) && /\bif\s*\(/.test(R.code) && !R.err },
        { t: L3("if blokida console.log", 'console.log в блоке if', 'console.log in the if block'), ok: (R) => /\bif\s*\([^)]*\)\s*\{[^}]*console\.log/.test(jpQuotes(R.code)) && !R.err },
        { t: L3("else blokida console.log", 'console.log в блоке else', 'console.log in the else block'), ok: (R) => p10Shape(R) && !R.err },
        { t: L3("bitta tarmoq ishladi", 'сработала одна ветка', 'one branch ran'), ok: (R) => { const t = p10Texts(R); return !!t && !R.err && (R.out.indexOf(t[0]) >= 0) !== (R.out.indexOf(t[1]) >= 0); } }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (!/\bif\s*\(/.test(R.code)) return C.t4.noIf;
        if (!p10Shape(R)) return C.t4.noElse;
        const t = p10Texts(R);
        if (t && t[0] === t[1]) return C.t4.same;
        return null;
      },
      sample: ['let hour = 20;', 'if (hour < 18) {', '  ' + lg('...'), '} else {', '  ' + lg('...'), '}'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Eshik", 'Дверь', 'Door'),
    say: L3("Salom! Eshigim endi kalit bilan ochiladi. Lekin kalit yo'q bo'lsa-chi? Qani, ishga tushiring: konsol nima derkin?",
      'Привет! Моя дверь теперь открывается ключом. А если ключа нет? Запусти: что скажет консоль?',
      'Hi! My door now opens with a key. But what if there’s no key? Run it: what will the console say?'),
    broke: L3("Konsol jim. O'yinchi nima bo'lganini ham bilmaydi!", 'Консоль молчит. Игрок даже не узнает, что случилось!', 'The console is silent. The player won’t even know what happened!'),
    done: L3("if faqat shart true bo'lganda gapiradi. Shart false bo'lsa, nima qilish kerakligini else aytadi: if blokidan keyin else va o'z jingalak qavslari. Ikkala blokdan faqat bittasi ishlaydi. To'rtta topshiriqda eshiklarga ikkala javobni o'rgatamiz.",
      'if говорит, только когда условие true. Что делать, когда оно false, говорит else: после блока if — else со своими фигурными скобками. Из двух блоков работает только один. В четырёх заданиях научим двери отвечать в обоих случаях.',
      'if only speaks when the condition is true. else says what to do when it’s false: after the if block comes else with its own curly braces. Only one of the two blocks runs. In four tasks we’ll teach the doors to answer both ways.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Eshiklarga ikkala javobni o'rgatamiz", 'Научим двери отвечать в обоих случаях', 'Let’s teach the doors both answers')
  },
  t1: {
    eyebrow: L3("Eshik", 'Дверь', 'Door'),
    say: L3("Boshlaymiz! Ikkala blok tayyor, faqat ularni bog'laydigan so'z yo'q. Ramkaga o'sha so'zni yozing: kalit bo'lmasa, «Yopiq» chiqsin. Men kodni kalit bilan ham sinab ko'raman.",
      'Начнём! Оба блока готовы, не хватает слова, которое их связывает. Впиши его в рамку: без ключа пусть выйдет «Закрыто». Я проверю и с ключом.',
      'Let’s start! Both blocks are ready, only the word that links them is missing. Type it in the box: without a key, “Closed” should come out. I’ll test it with a key too.'),
    ask: L3("Ramkaga else yozing", 'Впиши в рамку else', 'Type else in the box'),
    ok: L3("Zo'r! Kalitsiz «Yopiq», kalit bilan «Ochiq»!", 'Отлично! Без ключа «Закрыто», с ключом «Открыто»!', 'Great! Without a key it’s “Closed”, with a key it’s “Open”!'),
    hints: [
      L3("«Aks holda» inglizchada qanday? JavaScript'da shu so'z ishlatiladi.", 'Как по-английски «иначе»? Это слово и нужно.', 'How do you say “otherwise” in JavaScript? That word is needed.'),
      L3("Ramkaga else yozing: e, l, s, e.", 'Впиши в рамку else: e, l, s, e.', 'Type else in the box: e, l, s, e.'),
      L3("Namunada yopuvchi qavsdan keyin else va ochuvchi qavs turibdi.", 'В образце после закрывающей скобки стоит else и открывающая скобка.', 'In the example, else and an opening brace come after the closing brace.')
    ],
    noElse: L3("Ikkala blok ham ishlab ketdi yoki biri jim: ularni else so'zi bog'laydi.", 'Блоки не связаны: их соединяет слово else.', 'The blocks aren’t linked: the word else joins them.'),
    no: L3("Konsolda hali «Yopiq» chiqmadi.", 'В консоли пока нет «Закрыто».', 'The console doesn’t say “Closed” yet.'),
    drill: L3("kun bo'lmasa, tun chiqsin", 'если не день — пусть будет ночь', 'if it’s not day, make it night'),
    drillNo: L3("Hali emas: ramkaga else yozing.", 'Пока нет: впиши в рамку else.', 'Not yet: type else in the box.')
  },
  t2: {
    eyebrow: L3("Kassa", 'Касса', 'Checkout'),
    say: L3("Birinchi eshik tayyor! Kassada esa faqat if bor: tanga yetsa, «Sotib oldingiz!». Tanga yetmasa, «Tanga yetmaydi» chiqsin: else blokini o'zingiz yozing. Men kodni 60 tanga bilan ham tekshiraman.",
      'Первая дверь готова! А на кассе есть только if: если монет хватает — «Куплено!». Если не хватает, пусть будет «Монет не хватает»: напиши блок else сам. Я проверю и с 60 монетами.',
      'The first door is done! At the checkout there’s only an if: with enough coins, “Bought!”. When there aren’t enough, make it say “Not enough coins”: write the else block yourself. I’ll test with 60 coins too.'),
    ask: L3("else blokini yozing: «Tanga yetmaydi»", 'Напиши блок else: «Монет не хватает»', 'Write the else block: “Not enough coins”'),
    ok: L3("Ajoyib! 40 tanga bilan «yetmaydi», 60 bilan «sotib oldingiz»!", 'Класс! С 40 монетами «не хватает», с 60 — «куплено»!', 'Awesome! With 40 coins it’s “not enough”, with 60 it’s “bought”!'),
    hints: [
      L3("else qayerda turadi? if blokining yopuvchi qavsidan keyin.", 'Где стоит else? Сразу после закрывающей скобки блока if.', 'Where does else go? Right after the closing brace of the if block.'),
      L3("Yopuvchi qavsdan keyin: else, ochuvchi qavs, ichida console.log, yopuvchi qavs.", 'После закрывающей скобки: else, открывающая скобка, внутри console.log, закрывающая скобка.', 'After the closing brace: else, an opening brace, a console.log inside, a closing brace.'),
      L3("Namunada else bloki qanday yozilganini ko'ring va o'z matningizni qo'ying.", 'Посмотри, как в образце написан блок else, и поставь свой текст.', 'See how the else block is written in the example and put in your text.')
    ],
    always: L3("«Tanga yetmaydi» chiqdi, lekin u else siz, har doim chiqadi. Uni else bloki ichiga oling.", '«Монет не хватает» вышло, но без else оно выходит всегда. Помести его в блок else.', '“Not enough coins” came out, but without else it always comes out. Put it inside an else block.'),
    noElse: L3("Hali else bloki yo'q: if blokidan keyin else yozing.", 'Пока нет блока else: напиши else после блока if.', 'There’s no else block yet: write else after the if block.'),
    both: L3("40 tanga bilan to'g'ri, lekin 60 tanga bilan «Sotib oldingiz!» chiqmayapti. if blokiga tegmang.", 'С 40 монетами верно, но с 60 нет «Куплено!». Не трогай блок if.', 'With 40 coins it’s right, but with 60 there’s no “Bought!”. Don’t touch the if block.'),
    no: L3("Konsolda hali «Tanga yetmaydi» chiqmadi.", 'В консоли пока нет «Монет не хватает».', 'The console doesn’t say “Not enough coins” yet.'),
    drill: L3("uchta yulduz bo'lmasa, «Yana urinib ko'ring» chiqsin", 'если не три звезды — «Попробуй ещё раз»', 'if it’s not three stars, show “Try again”'),
    drillNo: L3("Hali emas: else bloki va ichida console.log.", 'Пока нет: блок else и console.log внутри.', 'Not yet: an else block with a console.log inside.')
  },
  t3: {
    eyebrow: L3("Jonlar", 'Жизни', 'Lives'),
    say: L3("Ikkita sahifa tayyor! Bu kodda konsol else so'zidan norozi. Qarang: if bloki bilan else orasida begona qator turibdi. Tuzating: jon qolmasa «O'yin tugadi», chiziq esa har doim chiqsin. Men kodni 2 ta jon bilan ham sinayman.",
      'Две страницы готовы! Здесь консоль недовольна словом else. Посмотри: между блоком if и else стоит чужая строка. Почини: без жизней — «Игра окончена», а черта пусть выходит всегда. Проверю и с 2 жизнями.',
      'Two pages done! Here the console is unhappy about else. Look: there’s a stray line between the if block and else. Fix it: with no lives, “Game over”, and the dashes always come out. I’ll test with 2 lives too.'),
    ask: L3("else so'zini if blokiga qaytaring", 'Верни else к if', 'Reattach else to if'),
    ok: L3("Mana bu ish! else o'z joyida, chiziq esa har doim chiqadi!", 'Вот это да! else на месте, а черта выходит всегда!', 'That’s it! else is in place, and the dashes always come out!'),
    hints: [
      L3("else qaysi blokdan keyin kelishi kerak? Ular orasida nima turibdi?", 'После какого блока должен идти else? Что стоит между ними?', 'Which block must else follow? What’s between them?'),
      L3("Chiziqli console.log qatorini else blokidan keyinga, eng pastga ko'chiring.", 'Перенеси строку console.log с чертой вниз, после блока else.', 'Move the console.log line with the dashes to the bottom, after the else block.'),
      L3("Namunada else yopuvchi qavsdan keyin darhol keladi.", 'В образце else идёт сразу после закрывающей скобки.', 'In the example else comes right after the closing brace.')
    ],
    always: L3("Qizil yozuv yo'q, lekin «O'yin tugadi» jonlar bor bo'lsa ham chiqyapti. U else bloki ichida bo'lishi kerak.", 'Красного нет, но «Игра окончена» выходит, даже когда жизни есть. Оно должно быть в блоке else.', 'No red line, but “Game over” comes out even with lives left. It must be inside the else block.'),
    no: L3("Hali emas: jon qolmasa «O'yin tugadi» chiqishi kerak.", 'Пока нет: без жизней должно выйти «Игра окончена».', 'Not yet: with no lives, “Game over” should come out.'),
    drill: L3("bu yerda else so'ziga shart yozilib qolibdi, tuzating", 'здесь у else написано условие, почини', 'here else has a condition, fix it'),
    drillNo: L3("Hali emas: else o'z shartiga ega emas, qavsni olib tashlang.", 'Пока нет: у else нет своего условия, убери скобки.', 'Not yet: else has no condition, remove the brackets.')
  },
  t4: {
    eyebrow: L3("Mening tanlovim", 'Мой выбор', 'My choice'),
    say: L3("Uchta eshik tayyor! Endi o'z tanlovingiz: quti yarating, if bilan shart qo'ying, ikkala blokda ham o'z xabaringiz bo'lsin. Shart true bo'lsa bittasi, false bo'lsa ikkinchisi chiqsin.",
      'Три двери готовы! Теперь твой выбор: создай коробку, поставь условие через if, и в обоих блоках — своё сообщение. Если условие true — одно, если false — другое.',
      'Three doors done! Now your own choice: create a box, set a condition with if, and put your own message in both blocks. One for true, the other for false.'),
    ask: L3("O'z tanlovingizni yozing: if va else", 'Напиши свой выбор: if и else', 'Write your own choice: if and else'),
    ok: L3("Ura! Dasturingiz ikkala holatda ham javob beradi!", 'Ура! Твоя программа отвечает в обоих случаях!', 'Hooray! Your program answers in both cases!'),
    hints: [
      L3("Avval quti, keyin if va shart, so'ng ikkita blok.", 'Сначала коробка, потом if с условием, потом два блока.', 'First a box, then if with a condition, then two blocks.'),
      L3("if, qavsda shart, blok, else, blok. Har bir blokda bittadan console.log.", 'if, условие в скобках, блок, else, блок. В каждом блоке по console.log.', 'if, a condition in brackets, a block, else, a block. One console.log in each block.'),
      L3("Namunani o'z shartingiz va xabarlaringiz bilan yozing.", 'Напиши образец со своим условием и сообщениями.', 'Write the example with your own condition and messages.')
    ],
    noIf: L3("Hali if yo'q: if va qavs ichida shart yozing.", 'Пока нет if: напиши if и условие в скобках.', 'There’s no if yet: write if and a condition in brackets.'),
    noElse: L3("Ikkala blok kerak: if blokidan keyin else bloki, har birida console.log.", 'Нужны оба блока: после блока if — блок else, в каждом console.log.', 'You need both blocks: an else block after the if block, each with a console.log.'),
    same: L3("Ikkala blokda bir xil xabar: o'yinchi farqni sezmaydi. Har xil xabar yozing.", 'В обоих блоках одно и то же: игрок не заметит разницы. Напиши разные сообщения.', 'Both blocks say the same thing: the player won’t notice a difference. Write different messages.'),
    no: L3("Tanlov hali tayyor emas: ro'yxatga qarang.", 'Выбор пока не готов: посмотри на список.', 'The choice isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Eshiklar endi har doim javob beradi: ochiq yoki yopiq!", 'Двери теперь отвечают всегда: открыто или закрыто!', 'The doors always answer now: open or closed!') },
      { k: 'a', text: L3("if bloki shart true bo'lganda ishlaydi.", 'Блок if работает, когда условие true.', 'The if block runs when the condition is true.') },
      { k: 'b', text: L3("else bloki shart false bo'lganda ishlaydi, o'z sharti yo'q.", 'Блок else работает, когда условие false, своего условия у него нет.', 'The else block runs when the condition is false, it has no condition of its own.') },
      { k: 'c', text: L3("else if blokidan keyin darhol keladi, orasida boshqa qator bo'lmaydi.", 'else идёт сразу после блока if, без строк между ними.', 'else comes right after the if block, with no lines in between.') },
      { k: null, text: L3("Keyingi darsda ikkitadan ko'p tarmoq bo'ladi: else if bilan tanishamiz. Ko'rishguncha!", 'На следующем уроке веток будет больше двух: познакомимся с else if. До встречи!', 'Next lesson there’ll be more than two branches: we’ll meet else if. See you!') }
    ],
    roles: {
      a: L3("if — true bo'lsa", 'if — если true', 'if — when true'),
      b: L3("else — aks holda", 'else — иначе', 'else — otherwise'),
      c: L3("} else {", '} else {', '} else {')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
