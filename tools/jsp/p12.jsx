// =============================================================================
// ===== ПРАКТИКА 12 · «Boss xonasi» · к теме 12 «И и ИЛИ: && и ||» =====
// ЗАМЫСЕЛ (09.12.2026). Дверь к боссу пускает без ключа: в условии стоит «yoki». Ученик: знак && в рамке
// (скрытые прогоны без ключа и с низким уровнем) → условие сундука «ключ yoki 100 монет» целиком в рамке (скрытые
// прогоны 4 сочетаний и ровно 100) → почини && вместо || (день не бывает сразу субботой и воскресеньем) → своё
// условие входа из двух сторон. Каждая сторона — полный вопрос.
// =============================================================================
const META = {
  lessonId: 'javascript-06p2-usloviya-2',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "12-amaliyot. Boss xonasi", ru: 'Практика 12. Комната босса', en: 'Practice 12. The boss room' }
};
const lg = (s) => 'console.log("' + s + '");';
const P12 = {
  in: L3("Kirish mumkin", 'Вход открыт', 'You may enter'),
  shut: L3("Eshik yopiq", 'Дверь закрыта', 'The door is closed'),
  open: L3("Sandiq ochildi", 'Сундук открыт', 'The chest is open'),
  locked: L3("Sandiq qulflangan", 'Сундук заперт', 'The chest is locked'),
  rest: L3("Dam olish kuni!", 'Выходной!', 'Day off!'),
  school: L3("Maktabga", 'В школу', 'To school'),
  sat: L3("shanba", 'суббота', 'saturday'),
  sun: L3("yakshanba", 'воскресенье', 'sunday'),
  mon: L3("dushanba", 'понедельник', 'monday'),
  movie: L3("Kinoga marhamat", 'Добро пожаловать в кино', 'Welcome to the movie'),
  sorry: L3("Kechirasiz", 'Извини', 'Sorry'),
  over: L3("O'yin tugadi", 'Игра окончена', 'Game over'),
  go: L3("Davom etamiz", 'Играем дальше', 'Keep playing')
};
const q = (s) => '"' + s + '"';
// Прогон с подменами и одна строка вывода.
const p12Is = (R, subs, want) => { const H = R.with(subs); return !H.err && H.out.length === 1 && String(H.out[0]).trim() === want; };
// Условие if (первое) — текст между if ( и ) {.
const p12Cond = (code) => { const m = /\bif\s*\(([\s\S]*?)\)\s*\{/.exec(jpQuotes(code)); return m ? m[1] : ''; };
// Сторона без вопроса: «|| "yakshanba"», «&& 5» — литерал вместо сравнения.
const p12Half = (cond) => /(\|\||&&)\s*(["'`][^"'`]*["'`]|\d+)\s*$/.test(cond.trim()) || /^\s*(["'`][^"'`]*["'`]|\d+)\s*(\|\||&&)/.test(cond);

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("Funksiyalar: yaratish va chaqirish", 'Функции: создание и вызов', 'Functions: creating and calling'),
  tabs: [
    { ico: 'door', c: '#7C5CFA', name: L3("Boss eshigi", 'Дверь босса', 'Boss door') },
    { ico: 'key', c: '#F59E0B', name: L3("Sandiq", 'Сундук', 'Chest') },
    { ico: 'book', c: '#0FA38E', name: L3("Kalendar", 'Календарь', 'Calendar') },
    { ico: 'shield', c: '#FA4F28', name: L3("Mening eshigim", 'Моя дверь', 'My door') }
  ],
  hook: { code: (pk) => ['let level = 6;', 'let hasKey = false;', 'if (level >= 5 || hasKey) {', '  ' + lg(pk(P12.in)), '} else {', '  ' + lg(pk(P12.shut)), '}'] },
  ownDefault: (pk) => ['let age = 13;', 'let hasTicket = true;', 'if (age >= 12 && hasTicket) {', '  ' + lg(pk(P12.movie)), '} else {', '  ' + lg(pk(P12.sorry)), '}'].join('\n'),
  tasks: [
    // З1 · знак && в рамке: и уровень, и ключ. Скрытые: без ключа — «закрыто», уровень 3 с ключом — «закрыто».
    (pk) => {
      const code = (s) => ['let level = 7;', 'let hasKey = true;', 'if (level >= 5 ' + s + ' hasKey) {', '  ' + lg(pk(P12.in)), '} else {', '  ' + lg(pk(P12.shut)), '}'].join('\n');
      const noKey = [['let hasKey = true;', 'let hasKey = false;']], low = [['let level = 7;', 'let level = 3;']];
      return jpTask(1, {
        kind: 'slot-and', code0: code(''), answer: code('&&'), ph: L3("belgi", 'знак', 'sign'),
        want: [pk(P12.in)],
        goal: (R) => (/&&/.test(p12Cond(R.code)) && jpSame(R, [pk(P12.in)]) && p12Is(R, noKey, pk(P12.shut)) && p12Is(R, low, pk(P12.shut)) ? null : false),
        why: (R) => {
          const c = p12Cond(R.code);
          if (/\b(va|and|и)\b/i.test(c)) return C.t1.word;
          if (R.err) return null;
          if (/\|\|/.test(c)) return C.t1.or;
          if (/(^|[^&])&([^&]|$)/.test(c)) return C.t1.one;
          return C.t1.no;
        },
        sample: ['if (level >= 5 && hasKey) {'],
        drill: (() => {
          const dc = (s) => ['let age = 14;', 'let hasTicket = true;', 'if (age >= 12 ' + s + ' hasTicket) {', '  ' + lg(pk(P12.movie)), '} else {', '  ' + lg(pk(P12.sorry)), '}'].join('\n');
          return { code0: dc(''), answer: dc('&&'), want: [pk(P12.movie)],
            goal: (R) => (jpSame(R, [pk(P12.movie)]) && p12Is(R, [['let hasTicket = true;', 'let hasTicket = false;']], pk(P12.sorry)) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · условие сундука целиком: ключ yoki kamida 100 tanga. Скрытые: 4 сочетания и ровно 100 монет.
    (pk) => {
      const code = (c) => ['let coins = 40;', 'let hasKey = true;', 'if (' + c + ') {', '  ' + lg(pk(P12.open)), '} else {', '  ' + lg(pk(P12.locked)), '}'].join('\n');
      const C0 = 'let coins = 40;', K0 = 'let hasKey = true;';
      const run = (co, k) => [[C0, 'let coins = ' + co + ';'], [K0, 'let hasKey = ' + k + ';']];
      return jpTask(2, {
        kind: 'slot-or', code0: code(''), answer: code('hasKey || coins >= 100'), ph: L3("shart", 'условие', 'condition'),
        want: [pk(P12.open)],
        goal: (R) => (jpSame(R, [pk(P12.open)]) && p12Is(R, run(40, false), pk(P12.locked)) && p12Is(R, run(120, false), pk(P12.open))
          && p12Is(R, run(100, false), pk(P12.open)) && p12Is(R, run(120, true), pk(P12.open)) ? null : false),
        why: (R) => {
          const c = p12Cond(R.code);
          if (/\b(va|yoki|and|or|и|или)\b/i.test(c)) return C.t2.word;
          if (/(^|[^=!<>])=([^=>]|$)/.test(c)) return C.t2.assign;
          if (R.err) return null;
          if (p12Half(c)) return C.t2.half;
          if (!/\|\||&&/.test(c)) return C.t2.oneSide;
          if (/&&/.test(c) && !/\|\|/.test(c)) return C.t2.and;
          if (!p12Is(R, run(100, false), pk(P12.open)) && p12Is(R, run(120, false), pk(P12.open))) return C.t2.edge;
          if (!p12Is(R, run(40, false), pk(P12.locked))) return C.t2.always;
          return C.t2.no;
        },
        sample: ['if (hasKey || coins >= 100) {'],
        drill: (() => {
          const dc = (c) => ['let lives = 0;', 'let time = 30;', 'if (' + c + ') {', '  ' + lg(pk(P12.over)), '} else {', '  ' + lg(pk(P12.go)), '}'].join('\n');
          const dr = (l, t) => [['let lives = 0;', 'let lives = ' + l + ';'], ['let time = 30;', 'let time = ' + t + ';']];
          return { code0: dc(''), answer: dc('lives === 0 || time === 0'), want: [pk(P12.over)],
            goal: (R) => (jpSame(R, [pk(P12.over)]) && p12Is(R, dr(2, 0), pk(P12.over)) && p12Is(R, dr(2, 30), pk(P12.go)) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: && вместо || — день не бывает сразу субботой и воскресеньем.
    (pk) => {
      const D0 = 'let day = ' + q(pk(P12.sat)) + ';';
      const day = (d) => [[D0, 'let day = ' + q(pk(d)) + ';']];
      return jpTask(3, {
        kind: 'fix-and-or', show0: true,
        code0: [D0, 'if (day === ' + q(pk(P12.sat)) + ' && day === ' + q(pk(P12.sun)) + ') {', '  ' + lg(pk(P12.rest)), '} else {', '  ' + lg(pk(P12.school)), '}'].join('\n'),
        answer: [D0, 'if (day === ' + q(pk(P12.sat)) + ' || day === ' + q(pk(P12.sun)) + ') {', '  ' + lg(pk(P12.rest)), '} else {', '  ' + lg(pk(P12.school)), '}'].join('\n'),
        want: [pk(P12.rest)],
        goal: (R) => (jpSame(R, [pk(P12.rest)]) && p12Is(R, day(P12.sun), pk(P12.rest)) && p12Is(R, day(P12.mon), pk(P12.school)) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const c = p12Cond(R.code);
          if (p12Half(c)) return C.t3.half;
          if (/&&/.test(c)) return C.t3.and;
          if (!p12Is(R, day(P12.mon), pk(P12.school))) return C.t3.always;
          if (!p12Is(R, day(P12.sun), pk(P12.rest))) return C.t3.sun;
          return C.t3.no;
        },
        sample: ['if (day === ' + q(pk(P12.sat)) + ' || day === ' + q(pk(P12.sun)) + ') {'],
        drill: (() => {
          const L0 = 'let lives = 0;', T0 = 'let time = 30;';
          const b = (op) => [L0, T0, 'if (lives === 0 ' + op + ' time === 0) {', '  ' + lg(pk(P12.over)), '} else {', '  ' + lg(pk(P12.go)), '}'].join('\n');
          return { show0: true, code0: b('&&'), answer: b('||'), want: [pk(P12.over)],
            goal: (R) => (jpSame(R, [pk(P12.over)]) && p12Is(R, [[L0, 'let lives = 2;'], [T0, 'let time = 0;']], pk(P12.over)) && p12Is(R, [[L0, 'let lives = 2;']], pk(P12.go)) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своё условие входа: две коробки, if с && или ||, обе стороны — полный вопрос, else, разные сообщения.
    (pk, store) => jpTask(4, {
      kind: 'own-and-or', big: true, code0: '', answer: ['let age = 13;', 'let hasTicket = true;', 'if (age >= 12 && hasTicket) {', '  ' + lg(pk(P12.movie)), '} else {', '  ' + lg(pk(P12.sorry)), '}'].join('\n'),
      list: [
        { t: L3("ikkita quti", 'две коробки', 'two boxes'), ok: (R) => !R.err && jpMemOf(R).filter((b) => !b.fr).length >= 2 },
        { t: L3("shartda && yoki ||", 'в условии && или ||', '&& or || in the condition'), ok: (R) => !R.err && /\|\||&&/.test(p12Cond(R.code)) && !p12Half(p12Cond(R.code)) },
        { t: L3("if va else, ikkalasida xabar", 'if и else, в обоих сообщение', 'if and else, a message in both'), ok: (R) => !R.err && /\bif\s*\([\s\S]*?\)\s*\{[^}]*console\.log[^}]*\}\s*else\s*\{[^}]*console\.log[^}]*\}/.test(jpQuotes(R.code)) },
        { t: L3("bitta javob chiqdi", 'вышел один ответ', 'one answer came out'), ok: (R) => !R.err && R.out.length === 1 }
      ],
      goal: (R) => {
        if (R.err) return false;
        const c = p12Cond(R.code);
        if (!/\bif\s*\(/.test(R.src)) return C.t4.noIf;
        if (!/\|\||&&/.test(c)) return C.t4.noSign;
        if (p12Half(c)) return C.t4.half;
        if (jpMemOf(R).filter((b) => !b.fr).length < 2) return C.t4.boxes;
        if (!/\bif\s*\([\s\S]*?\)\s*\{[^}]*console\.log[^}]*\}\s*else\s*\{[^}]*console\.log[^}]*\}/.test(jpQuotes(R.code))) return C.t4.noElse;
        if (R.out.length !== 1) return C.t4.many;
        return null;
      },
      sample: ['let age = 13;', 'let hasTicket = true;', 'if (age >= 12 && hasTicket) {', '  ' + lg('...'), '} else {', '  ' + lg('...'), '}'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Boss eshigi", 'Дверь босса', 'Boss door'),
    say: L3("Salom! Boss xonasiga faqat kuchli o'yinchi kiradi: daraja kamida beshta va qo'lda kalit. Mening kalitim yo'q. Qani, ishga tushiring: eshik meni kiritarmikan?",
      'Привет! В комнату босса пускают только сильных: уровень не меньше пяти и ключ в руке. Ключа у меня нет. Запусти: пустит ли меня дверь?',
      'Hi! Only strong players get into the boss room: level five or more and a key in hand. I don’t have a key. Run it: will the door let me in?'),
    broke: L3("Kirish mumkin?! Kalitsiz-a? Eshik aldandi!", 'Вход открыт?! Без ключа? Дверь обманули!', 'You may enter?! Without a key? The door got fooled!'),
    done: L3("Sababi shartdagi belgi. Ikki chiziq, ya'ni yoki, bittasi true bo'lsa yetarli deydi: daraja yetdi, kalit so'ralmadi ham. Ikkalasi kerak bo'lsa, va belgisi qo'yiladi, ya'ni ikkita ampersand. To'rtta topshiriqda eshiklarni to'g'ri savolga o'rgatamiz.",
      'Всё дело в знаке. Две черты, то есть «или», говорят: хватит, чтобы одна сторона была true. Уровня хватило — про ключ даже не спросили. Если нужны обе, ставят знак «и», то есть два амперсанда. В четырёх заданиях научим двери спрашивать правильно.',
      'It’s all about the sign. Two bars, that is “or”, say one true side is enough: the level was enough, so the key wasn’t even asked about. When both are needed, you use “and”, that is two ampersands. In four tasks we’ll teach the doors to ask the right question.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Eshiklarni to'g'ri savolga o'rgatamiz", 'Научим двери правильному вопросу', 'Let’s teach the doors the right question')
  },
  t1: {
    eyebrow: L3("Boss eshigi", 'Дверь босса', 'Boss door'),
    say: L3("Boshlaymiz! Bu eshik ikkalasini so'rasin: daraja ham, kalit ham. Ikki savol orasidagi belgi yo'qolibdi, ramkaga yozing. Men kodni kalitsiz va past daraja bilan ham sinayman.",
      'Начнём! Пусть эта дверь спрашивает обе вещи: и уровень, и ключ. Знак между двумя вопросами потерялся, впиши его в рамку. Я проверю код и без ключа, и с низким уровнем.',
      'Let’s start! This door should ask for both: the level and the key. The sign between the two questions got lost, type it in the box. I’ll test without a key and with a low level too.'),
    ask: L3("Ramkaga va belgisini yozing", 'Впиши в рамку знак «и»', 'Type the “and” sign in the box'),
    ok: L3("Zo'r! Endi kalitsiz ham, past daraja bilan ham eshik yopiq!", 'Отлично! Теперь без ключа и с низким уровнем дверь закрыта!', 'Great! Now the door stays closed without a key and with a low level!'),
    hints: [
      L3("Ikkalasi ham kerak: bu va belgisi. JavaScript'da u qanday yoziladi?", 'Нужны обе: это знак «и». Как он пишется в JavaScript?', 'Both are needed: that’s the “and” sign. How is it written in JavaScript?'),
      L3("Va belgisi ikkita ampersand bo'ladi, orasida bo'sh joy yo'q.", 'Знак «и» — два амперсанда подряд, без пробела.', 'The “and” sign is two ampersands in a row, no space.'),
      L3("Namunada ramkadagi belgi ko'rinib turibdi.", 'В образце видно знак в рамке.', 'The example shows the sign in the box.')
    ],
    or: L3("Bu yoki belgisi: bitta tomon yetadi, kalitsiz ham kiritadi. Ikkalasi kerak bo'lsa, boshqa belgi qo'yiladi.", 'Это знак «или»: хватает одной стороны, пустит и без ключа. Когда нужны обе, ставят другой знак.', 'That’s the “or” sign: one side is enough, so it lets you in without a key. When both are needed, a different sign goes there.'),
    one: L3("Bitta ampersand kam: va belgisi ikkita ampersanddan iborat.", 'Одного амперсанда мало: знак «и» — это два амперсанда.', 'One ampersand isn’t enough: the “and” sign is two ampersands.'),
    word: L3("JavaScript so'zni emas, belgini tushunadi. Va o'rniga ikkita ampersand yozing.", 'JavaScript понимает знак, а не слово. Вместо «и» напиши два амперсанда.', 'JavaScript understands a sign, not a word. Instead of “and”, type two ampersands.'),
    no: L3("Hali emas: eshik ikkala savolni ham so'rasin.", 'Пока нет: дверь должна спрашивать оба вопроса.', 'Not yet: the door must ask both questions.'),
    drill: L3("kinoga yosh va chipta ikkalasi kerak", 'в кино нужны и возраст, и билет', 'the movie needs both age and a ticket'),
    drillNo: L3("Hali emas: ramkaga ikkita ampersand yozing.", 'Пока нет: впиши в рамку два амперсанда.', 'Not yet: type two ampersands in the box.')
  },
  t2: {
    eyebrow: L3("Sandiq", 'Сундук', 'Chest'),
    say: L3("Eshik tayyor! Sandiq esa mehribonroq: kalit bo'lsa ochiladi, yoki kamida 100 tanga bo'lsa ochiladi. Shartni ramkaga o'zingiz yozing. Men tangalarni 40, 100, 120 qilib, kalitni olib ham sinayman.",
      'Дверь готова! А сундук добрее: откроется, если есть ключ, или если монет не меньше 100. Напиши условие в рамку сам. Я проверю с 40, 100 и 120 монетами, с ключом и без.',
      'The door’s done! The chest is kinder: it opens with a key, or with at least 100 coins. Write the condition in the box yourself. I’ll test with 40, 100 and 120 coins, with and without the key.'),
    ask: L3("Ramkaga sandiq shartini yozing", 'Впиши в рамку условие сундука', 'Type the chest condition in the box'),
    ok: L3("Ajoyib! Kalit bo'lsa ham, 100 tanga bo'lsa ham sandiq ochiladi!", 'Класс! Сундук открывается и с ключом, и со ста монетами!', 'Awesome! The chest opens with a key and with a hundred coins!'),
    hints: [
      L3("Bu yerda ikkalasi shart emas, bittasi yetadi. Qaysi belgi bittasiga rozi?", 'Здесь не нужны обе стороны, хватит одной. Какой знак согласен на одну?', 'Here both aren’t required, one is enough. Which sign is happy with one?'),
      L3("Chapda hasKey, keyin yoki belgisi, o'ngda coins kamida 100: to'liq savol.", 'Слева hasKey, потом знак «или», справа coins не меньше 100 — полный вопрос.', 'On the left hasKey, then the “or” sign, on the right coins at least 100: a full question.'),
      L3("Namunada shart to'liq yozilgan.", 'В образце условие написано целиком.', 'The example shows the whole condition.')
    ],
    and: L3("Va belgisi bilan sandiq ikkalasini so'rayapti. 120 tanga bor-u, kalit yo'q bo'lsa ham ochilsin: yoki kerak.", 'Со знаком «и» сундук требует обе вещи. А он должен открыться и со 120 монетами без ключа: нужно «или».', 'With “and” the chest asks for both. It should open with 120 coins and no key too: you need “or”.'),
    oneSide: L3("Shartda faqat bitta savol. Ikkinchisini ham qo'shing: kalit yoki tangalar.", 'В условии только один вопрос. Добавь второй: ключ или монеты.', 'There’s only one question in the condition. Add the second one: the key or the coins.'),
    half: L3("Har bir tomon to'liq savol bo'lsin: nima nimadan katta yoki teng. Yolg'iz son savol emas.", 'Каждая сторона — полный вопрос: что с чем сравниваем. Одно число — это не вопрос.', 'Each side must be a full question: what is compared with what. A lone number isn’t a question.'),
    assign: L3("Shartda bitta tenglik belgisi: bu qiymat qo'yadi, so'ramaydi. Taqqoslash uchun boshqa belgi kerak.", 'В условии один знак «равно»: он кладёт значение, а не спрашивает. Для сравнения нужен другой знак.', 'There’s a single equals sign in the condition: it sets a value instead of asking. Comparing needs a different sign.'),
    edge: L3("Rosa 100 tanga bo'lsa ham ochilsin. Kamida belgisini tekshiring.", 'Ровно со 100 монетами тоже должен открыться. Проверь знак «больше или равно».', 'Exactly 100 coins should open it too. Check the greater-or-equal sign.'),
    always: L3("Sandiq kalitsiz va 40 tanga bilan ham ochilyapti. Shartdagi sonni tekshiring.", 'Сундук открывается без ключа и с 40 монетами. Проверь число в условии.', 'The chest opens with no key and 40 coins. Check the number in the condition.'),
    word: L3("JavaScript so'zni emas, belgini tushunadi. Yoki o'rniga ikkita tik chiziq yozing.", 'JavaScript понимает знак, а не слово. Вместо «или» напиши две вертикальные черты.', 'JavaScript understands a sign, not a word. Instead of “or”, type two vertical bars.'),
    no: L3("Hali emas: kalit bo'lsa yoki kamida 100 tanga bo'lsa, sandiq ochilsin.", 'Пока нет: сундук открывается, если есть ключ или монет не меньше 100.', 'Not yet: the chest opens with a key or with at least 100 coins.'),
    drill: L3("jon yoki vaqt tugasa, o'yin tugaydi", 'игра кончается, если кончились жизни или время', 'the game ends when lives or time run out'),
    drillNo: L3("Hali emas: lives nolga teng yoki time nolga teng.", 'Пока нет: lives равно нулю или time равно нулю.', 'Not yet: lives equals zero or time equals zero.')
  },
  t3: {
    eyebrow: L3("Kalendar", 'Календарь', 'Calendar'),
    say: L3("Ikkita sahifa tayyor! Kalendarim esa shanba kuni ham maktabga yuboryapti. Qizil yozuv yo'q, lekin shartda xato belgi. Tuzating: shanba yoki yakshanba dam olish. Men yakshanba va dushanba bilan ham sinayman.",
      'Две страницы готовы! А мой календарь даже в субботу отправляет в школу. Красного нет, но в условии не тот знак. Почини: суббота или воскресенье — выходной. Проверю ещё с воскресеньем и понедельником.',
      'Two pages done! My calendar sends me to school even on Saturday. No red line, but the sign in the condition is wrong. Fix it: Saturday or Sunday is a day off. I’ll test Sunday and Monday too.'),
    ask: L3("Shartdagi belgini tuzating", 'Почини знак в условии', 'Fix the sign in the condition'),
    ok: L3("Mana bu ish! Shanba ham, yakshanba ham dam olish!", 'Вот это да! И суббота, и воскресенье — выходные!', 'That’s it! Saturday and Sunday are both days off!'),
    hints: [
      L3("Bitta kun bir vaqtda ham shanba, ham yakshanba bo'la oladimi?", 'Может ли один день быть сразу и субботой, и воскресеньем?', 'Can one day be Saturday and Sunday at the same time?'),
      L3("Ikkita ampersandni ikkita tik chiziqqa almashtiring.", 'Замени два амперсанда на две вертикальные черты.', 'Replace the two ampersands with two vertical bars.'),
      L3("Namunada shartdagi belgi ko'rinib turibdi.", 'В образце видно знак в условии.', 'The example shows the sign in the condition.')
    ],
    and: L3("Hali ham va belgisi: kun bir vaqtda ikki xil bo'lolmaydi, shuning uchun shart hech qachon true emas.", 'Всё ещё «и»: день не может быть двумя сразу, поэтому условие никогда не true.', 'Still “and”: a day can’t be two days at once, so the condition is never true.'),
    half: L3("O'ng tomonda yolg'iz matn qoldi. Unga ham to'liq savol kerak: day teng yakshanba.", 'Справа остался одинокий текст. Ему тоже нужен полный вопрос: day равно воскресенью.', 'A lone text is left on the right. It needs a full question too: day equals Sunday.'),
    always: L3("Endi dushanba ham dam olish bo'lib qoldi. Har bir tomon kunni so'rasin.", 'Теперь и понедельник стал выходным. Пусть каждая сторона спрашивает про день.', 'Now Monday became a day off too. Each side must ask about the day.'),
    sun: L3("Shanba to'g'ri, lekin yakshanba hali maktab. Ikkinchi tomonni tekshiring.", 'Суббота верно, но воскресенье всё ещё школа. Проверь вторую сторону.', 'Saturday is right, but Sunday is still school. Check the second side.'),
    no: L3("Hali emas: shanba kuni dam olish chiqishi kerak.", 'Пока нет: в субботу должен быть выходной.', 'Not yet: Saturday should be a day off.'),
    drill: L3("bu yerda ham belgi adashgan, jon tugasa o'yin tugasin", 'и здесь знак перепутан: без жизней игра окончена', 'the sign is mixed up here too: no lives means game over'),
    drillNo: L3("Hali emas: jon yoki vaqt tugasa yetarli, va emas, yoki kerak.", 'Пока нет: хватит, чтобы кончились жизни или время, нужно «или», а не «и».', 'Not yet: running out of lives or time is enough, so you need “or”, not “and”.')
  },
  t4: {
    eyebrow: L3("Mening eshigim", 'Моя дверь', 'My door'),
    say: L3("Uchta eshik tayyor! Endi o'z eshigingizni yozing: ikkita quti, if ichida ikki savol va ular orasida va yoki yoki belgisi. Javob ikkala holatda ham bo'lsin: if va else.",
      'Три двери готовы! Теперь своя дверь: две коробки, в if — два вопроса, а между ними знак «и» или «или». Ответ в обоих случаях: if и else.',
      'Three doors done! Now your own door: two boxes, two questions in the if, and an “and” or “or” sign between them. An answer either way: if and else.'),
    ask: L3("O'z eshigingizni yozing: ikki savolli shart", 'Напиши свою дверь: условие из двух вопросов', 'Write your own door: a two-question condition'),
    ok: L3("Ura! Eshigingiz ikkala savolni ham so'raydi!", 'Ура! Твоя дверь задаёт оба вопроса!', 'Hooray! Your door asks both questions!'),
    hints: [
      L3("Kim kiradi? Ikkita narsani o'ylang: masalan, yosh va chipta.", 'Кого пускают? Придумай две вещи: например, возраст и билет.', 'Who gets in? Think of two things: for example, age and a ticket.'),
      L3("Ikkita let, keyin if, qavsda birinchi savol, belgi, ikkinchi savol. So'ng ikkita blok.", 'Два let, потом if, в скобках первый вопрос, знак, второй вопрос. Потом два блока.', 'Two lets, then if, in brackets the first question, a sign, the second question. Then two blocks.'),
      L3("Namunani o'z qutilaringiz va xabarlaringiz bilan yozing.", 'Напиши образец со своими коробками и сообщениями.', 'Write the example with your own boxes and messages.')
    ],
    noIf: L3("Hali if yo'q: qutilar va if bilan boshlang.", 'Пока нет if: начни с коробок и if.', 'There’s no if yet: start with boxes and if.'),
    noSign: L3("Shartda bitta savol. Ikkinchisini va yoki yoki belgisi bilan qo'shing.", 'В условии один вопрос. Добавь второй через знак «и» или «или».', 'There’s one question in the condition. Add a second one with an “and” or “or” sign.'),
    half: L3("Belgining har ikki tomonida to'liq savol bo'lsin, yolg'iz son yoki matn emas.", 'По обе стороны знака — полные вопросы, а не одинокое число или текст.', 'Both sides of the sign must be full questions, not a lone number or text.'),
    boxes: L3("Ikkita quti kerak: har bir savolga bittadan.", 'Нужны две коробки: по одной на каждый вопрос.', 'You need two boxes: one for each question.'),
    noElse: L3("Ikkala blok kerak: if va else, har birida console.log.", 'Нужны оба блока: if и else, в каждом console.log.', 'You need both blocks: if and else, each with a console.log.'),
    many: L3("Bitta javob chiqishi kerak: if yoki else.", 'Должен выйти один ответ: if или else.', 'One answer should come out: if or else.'),
    no: L3("Eshik hali tayyor emas: ro'yxatga qarang.", 'Дверь пока не готова: посмотри на список.', 'The door isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Eshiklar endi to'g'ri savol beradi!", 'Двери теперь задают правильные вопросы!', 'The doors ask the right questions now!') },
      { k: 'a', text: L3("Va belgisi: ikkala tomon ham true bo'lishi kerak.", 'Знак «и»: обе стороны должны быть true.', 'The “and” sign: both sides must be true.') },
      { k: 'b', text: L3("Yoki belgisi: bitta tomon true bo'lsa yetarli.", 'Знак «или»: хватит одной стороны с true.', 'The “or” sign: one true side is enough.') },
      { k: 'c', text: L3("Har bir tomon to'liq savol bo'ladi.", 'Каждая сторона — полный вопрос.', 'Each side is a full question.') },
      { k: null, text: L3("Keyingi darsda funksiyalar bilan tanishamiz: bir marta yozib, ko'p marta ishlatamiz. Ko'rishguncha!", 'На следующем уроке познакомимся с функциями: пишем один раз, используем много раз. До встречи!', 'Next lesson we’ll meet functions: write once, use many times. See you!') }
    ],
    roles: {
      a: L3("&& — ikkalasi ham", '&& — обе', '&& — both'),
      b: L3("|| — bittasi yetarli", '|| — хватит одной', '|| — one is enough'),
      c: L3("to'liq savollar", 'полные вопросы', 'full questions')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
