// =============================================================================
// ===== ПРАКТИКА 11 · «Medallar» · к теме 11 «else if: много веток» =====
// ЗАМЫСЕЛ (09.12.2026). Табло медалей Коди путает награды. Ученик: число-порог в ветке «Kumush» (скрытые прогоны
// 99 / 100 / 150) → своя ветка else if «Bronza» (скрытые 40 / 50 / 100 / 150) → почини порядок веток (сначала
// большой порог) → своя лесенка из трёх и больше веток. Правило темы: проверяют сверху вниз, работает первый true.
// =============================================================================
const META = {
  lessonId: 'javascript-06p1-usloviya-2',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "11-amaliyot. Medallar", ru: 'Практика 11. Медали', en: 'Practice 11. Medals' }
};
const lg = (s) => 'console.log("' + s + '");';
const P11 = {
  gold: L3("Oltin", 'Золото', 'Gold'),
  silver: L3("Kumush", 'Серебро', 'Silver'),
  bronze: L3("Bronza", 'Бронза', 'Bronze'),
  none: L3("Medal yo'q", 'Без медали', 'No medal'),
  full: L3("To'la", 'Полно', 'Full'),
  half: L3("Yarmi", 'Половина', 'Half'),
  low: L3("Oz qoldi", 'Мало осталось', 'Running low'),
  warm: L3("Iliq", 'Тепло', 'Warm'),
  hot: L3("Issiq", 'Жарко', 'Hot'),
  cold: L3("Sovuq", 'Холодно', 'Cold'),
  morning: L3("Xayrli tong", 'Доброе утро', 'Good morning'),
  day: L3("Xayrli kun", 'Добрый день', 'Good afternoon'),
  evening: L3("Xayrli kech", 'Добрый вечер', 'Good evening')
};
// Медаль за score: код задания и подмена значения для скрытого прогона.
const p11Run = (R, from, to) => R.with([[from, to]]);
const p11Is = (R, from, to, want) => { const H = p11Run(R, from, to); return !H.err && H.out.length === 1 && String(H.out[0]).trim() === want; };
// Цепочка if / else if / else: тексты console.log каждого блока.
const p11Blocks = (code) => {
  const out = [];
  const re = /(?:\bif\s*\([^)]*\)|\belse\s+if\s*\([^)]*\)|\belse)\s*\{([^{}]*)\}/g;
  let m;
  const s = jpQuotes(code);
  while ((m = re.exec(s))) { const t = /console\.log\(\s*["'`]([^"'`]*)["'`]/.exec(m[1]); out.push(t ? t[1] : null); }
  return out;
};
const p11Elif = (code) => (jpBare(code).match(/\belse\s+if\s*\(/g) || []).length;

const PR = {
  file: 'script.js',
  mem: true,
  next: L3("&& va ||: ikki shart birga", 'И и ИЛИ: && и ||', 'AND and OR: && and ||'),
  tabs: [
    { ico: 'cup', c: '#F59E0B', name: L3("Kumush", 'Серебро', 'Silver') },
    { ico: 'star', c: '#C2410C', name: L3("Bronza", 'Бронза', 'Bronze') },
    { ico: 'shield', c: '#7C5CFA', name: L3("Tartib", 'Порядок', 'Order') },
    { ico: 'game', c: '#FA4F28', name: L3("Mening zinam", 'Моя лесенка', 'My ladder') }
  ],
  hook: { code: (pk) => ['let score = 160;', 'if (score >= 50) {', '  ' + lg(pk(P11.bronze)), '} else if (score >= 100) {', '  ' + lg(pk(P11.silver)), '} else if (score >= 150) {', '  ' + lg(pk(P11.gold)), '}'] },
  ownDefault: (pk) => ['let hour = 15;', 'if (hour < 12) {', '  ' + lg(pk(P11.morning)), '} else if (hour < 18) {', '  ' + lg(pk(P11.day)), '} else {', '  ' + lg(pk(P11.evening)), '}'].join('\n'),
  tasks: [
    // З1 · порог «Kumush» — с 100 очков: 120 → Kumush, 100 → Kumush, 99 → Bronza, 150 → Oltin.
    (pk) => {
      const code = (v) => ['let score = 120;', 'if (score >= 150) {', '  ' + lg(pk(P11.gold)), '} else if (score >= ' + v + ') {', '  ' + lg(pk(P11.silver)), '} else {', '  ' + lg(pk(P11.bronze)), '}'].join('\n');
      const S = 'let score = 120;';
      return jpTask(1, {
        kind: 'slot-threshold', code0: code(''), answer: code('100'), ph: L3("son", 'число', 'number'),
        want: [pk(P11.silver)],
        goal: (R) => (jpSame(R, [pk(P11.silver)]) && p11Is(R, S, 'let score = 100;', pk(P11.silver)) && p11Is(R, S, 'let score = 99;', pk(P11.bronze))
          && p11Is(R, S, 'let score = 150;', pk(P11.gold)) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (!p11Is(R, S, 'let score = 100;', pk(P11.silver))) return C.t1.high;
          if (!p11Is(R, S, 'let score = 99;', pk(P11.bronze))) return C.t1.low;
          return C.t1.no;
        },
        sample: ['} else if (score >= 100) {'],
        drill: (() => {
          const dc = (v) => ['let lives = 2;', 'if (lives >= 3) {', '  ' + lg(pk(P11.full)), '} else if (lives >= ' + v + ') {', '  ' + lg(pk(P11.half)), '} else {', '  ' + lg(pk(P11.low)), '}'].join('\n');
          const D = 'let lives = 2;';
          return { code0: dc(''), answer: dc('2'), want: [pk(P11.half)],
            goal: (R) => (jpSame(R, [pk(P11.half)]) && p11Is(R, D, 'let lives = 1;', pk(P11.low)) && p11Is(R, D, 'let lives = 3;', pk(P11.full)) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · своя ветка else if «Bronza» с 50 очков (между «Kumush» и else).
    (pk) => {
      const S = 'let score = 70;';
      const base = ['let score = 70;', 'if (score >= 150) {', '  ' + lg(pk(P11.gold)), '} else if (score >= 100) {', '  ' + lg(pk(P11.silver))];
      const tail = ['} else {', '  ' + lg(pk(P11.none)), '}'];
      return jpTask(2, {
        kind: 'elseif-branch', code0: base.concat(tail).join('\n'),
        answer: base.concat(['} else if (score >= 50) {', '  ' + lg(pk(P11.bronze))], tail).join('\n'),
        want: [pk(P11.bronze)],
        goal: (R) => (jpSame(R, [pk(P11.bronze)]) && p11Is(R, S, 'let score = 50;', pk(P11.bronze)) && p11Is(R, S, 'let score = 40;', pk(P11.none))
          && p11Is(R, S, 'let score = 100;', pk(P11.silver)) && p11Is(R, S, 'let score = 150;', pk(P11.gold)) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (p11Elif(R.code) < 2) return /\}\s*if\s*\(/.test(jpBare(R.code)) ? C.t2.sep : R.out.length > 1 ? C.t2.many : C.t2.noBranch;
          if (R.out.length > 1) return C.t2.many;
          if (!p11Is(R, S, 'let score = 150;', pk(P11.gold)) || !p11Is(R, S, 'let score = 100;', pk(P11.silver))) return C.t2.order;
          if (!p11Is(R, S, 'let score = 50;', pk(P11.bronze))) return C.t2.edge;
          if (!p11Is(R, S, 'let score = 40;', pk(P11.none))) return C.t2.low;
          return C.t2.no;
        },
        sample: ['} else if (score >= 50) {', '  ' + lg(pk(P11.bronze))],
        drill: (() => {
          const D = 'let t = 20;';
          const b = ['let t = 20;', 'if (t >= 30) {', '  ' + lg(pk(P11.hot))], tl = ['} else {', '  ' + lg(pk(P11.cold)), '}'];
          return { code0: b.concat(tl).join('\n'), answer: b.concat(['} else if (t >= 15) {', '  ' + lg(pk(P11.warm))], tl).join('\n'), want: [pk(P11.warm)],
            goal: (R) => (jpSame(R, [pk(P11.warm)]) && p11Is(R, D, 'let t = 35;', pk(P11.hot)) && p11Is(R, D, 'let t = 5;', pk(P11.cold)) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини порядок: сначала маленький порог — при 160 очках выходит «Bronza». Нужно: большой порог сверху.
    (pk) => {
      const S = 'let score = 160;';
      return jpTask(3, {
        kind: 'fix-order', show0: true,
        code0: ['let score = 160;', 'if (score >= 50) {', '  ' + lg(pk(P11.bronze)), '} else if (score >= 100) {', '  ' + lg(pk(P11.silver)), '} else if (score >= 150) {', '  ' + lg(pk(P11.gold)), '}'].join('\n'),
        answer: ['let score = 160;', 'if (score >= 150) {', '  ' + lg(pk(P11.gold)), '} else if (score >= 100) {', '  ' + lg(pk(P11.silver)), '} else if (score >= 50) {', '  ' + lg(pk(P11.bronze)), '}'].join('\n'),
        want: [pk(P11.gold)],
        goal: (R) => (jpSame(R, [pk(P11.gold)]) && p11Is(R, S, 'let score = 120;', pk(P11.silver)) && p11Is(R, S, 'let score = 60;', pk(P11.bronze))
          && !p11Run(R, S, 'let score = 30;').out.length ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.out.length > 1) return C.t3.many;
          if (R.out.length === 1 && String(R.out[0]).trim() === pk(P11.bronze)) return C.t3.first;
          if (jpSame(R, [pk(P11.gold)])) return C.t3.other;
          return C.t3.no;
        },
        sample: ['if (score >= 150) {', '  ' + lg(pk(P11.gold)), '} else if (score >= 100) {', '  ' + lg(pk(P11.silver)), '} else if (score >= 50) {', '  ' + lg(pk(P11.bronze)), '}'],
        drill: { show0: true, code0: ['let t = 35;', 'if (t > 10) {', '  ' + lg(pk(P11.warm)), '} else if (t > 30) {', '  ' + lg(pk(P11.hot)), '}'].join('\n'),
          answer: ['let t = 35;', 'if (t > 30) {', '  ' + lg(pk(P11.hot)), '} else if (t > 10) {', '  ' + lg(pk(P11.warm)), '}'].join('\n'), want: [pk(P11.hot)],
          goal: (R) => (jpSame(R, [pk(P11.hot)]) && p11Is(R, 'let t = 35;', 'let t = 20;', pk(P11.warm)) ? null : C.t3.drillNo) }
      });
    },
    // З4 · своя лесенка: quti, if, kamida bitta else if, else; har blokda o'z xabari; bitta xabar chiqadi.
    (pk, store) => jpTask(4, {
      kind: 'own-ladder', big: true, code0: '', answer: ['let hour = 15;', 'if (hour < 12) {', '  ' + lg(pk(P11.morning)), '} else if (hour < 18) {', '  ' + lg(pk(P11.day)), '} else {', '  ' + lg(pk(P11.evening)), '}'].join('\n'),
      list: [
        { t: L3("quti va if (shart)", 'коробка и if (условие)', 'a box and if (condition)'), ok: (R) => !R.err && jpMemOf(R).some((b) => !b.fr) && /\bif\s*\(/.test(R.src) },
        { t: L3("kamida bitta else if", 'хотя бы один else if', 'at least one else if'), ok: (R) => !R.err && p11Elif(R.code) >= 1 },
        { t: L3("oxirida else", 'в конце else', 'else at the end'), ok: (R) => !R.err && /\}\s*else\s*\{/.test(jpBare(R.code)) },
        { t: L3("har blokda o'z xabari, bittasi chiqdi", 'в каждом блоке своё сообщение, вышло одно', 'each block has its own message, one came out'),
          ok: (R) => { const b = p11Blocks(R.code); return !R.err && b.length >= 3 && b.every((x) => x) && new Set(b).size === b.length && b.filter((x) => R.out.map((o) => String(o).trim()).indexOf(x) >= 0).length === 1; } }
      ],
      goal: (R) => {
        if (R.err) return false;
        if (!/\bif\s*\(/.test(R.src)) return C.t4.noIf;
        if (p11Elif(R.code) < 1) return C.t4.noElif;
        if (!/\}\s*else\s*\{/.test(jpBare(R.code))) return C.t4.noElse;
        const b = p11Blocks(R.code);
        if (b.length < 3 || !b.every((x) => x)) return C.t4.noLog;
        if (new Set(b).size !== b.length) return C.t4.same;
        if (b.filter((x) => R.out.map((o) => String(o).trim()).indexOf(x) >= 0).length !== 1) return C.t4.many;
        return null;
      },
      sample: ['let hour = 15;', 'if (hour < 12) {', '  ' + lg('...'), '} else if (hour < 18) {', '  ' + lg('...'), '} else {', '  ' + lg('...'), '}'],
      onSolved: (st) => store.set('myCode', st.code.trim())
    })
  ]
};

const C = {
  s1: {
    eyebrow: L3("Medallar", 'Медали', 'Medals'),
    say: L3("Salom! Musobaqa tugadi, men 160 ochko oldim! Medalni tablo aytadi. Qani, ishga tushiring: qaysi medal chiqarkin?",
      'Привет! Турнир окончен, у меня 160 очков! Медаль покажет табло. Запусти: какая медаль выйдет?',
      'Hi! The tournament is over, and I got 160 points! The board will show my medal. Run it: which medal will come out?'),
    broke: L3("Bronza?! 160 ochko bilan-a? Bu oltin bo'lishi kerak edi!", 'Бронза?! Со 160 очками? Это же должно быть золото!', 'Bronze?! With 160 points? That should be gold!'),
    done: L3("Sirini topdim. else if zanjiri yuqoridan pastga tekshiriladi va birinchi true bo'lgan tarmoq ishlaydi, qolganlari so'ralmaydi ham. 160 ellikdan katta, shuning uchun eng tepadagi bronza yutib ketdi. Katta belgisi bo'lsa, katta son tepada turadi. To'rtta topshiriqda tabloni tuzatamiz.",
      'Я понял, в чём секрет. Цепочку else if проверяют сверху вниз, и работает первая ветка с true, остальные даже не спрашивают. 160 больше пятидесяти, поэтому выиграла бронза сверху. Если знак «больше», большое число стоит наверху. В четырёх заданиях починим табло.',
      'I’ve got the secret. An else if chain is checked from top to bottom, and the first branch that’s true runs; the rest aren’t even asked. 160 is more than fifty, so the bronze at the top won. With a greater-than sign, the big number goes on top. In four tasks we’ll fix the board.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Tabloni birga tuzatamiz", 'Починим табло вместе', 'Let’s fix the board together')
  },
  t1: {
    eyebrow: L3("Kumush", 'Серебро', 'Silver'),
    say: L3("Boshlaymiz! Kumush medal 100 ochkodan boshlanadi, lekin chegara soni yo'qolib qolibdi. Ramkaga o'sha sonni yozing. Men kodni 99, 100 va 150 ochko bilan ham tekshiraman.",
      'Начнём! Серебро даётся со 100 очков, но число-граница потерялось. Впиши его в рамку. Я проверю код ещё и с 99, 100 и 150 очками.',
      'Let’s start! Silver starts at 100 points, but the border number got lost. Type it in the box. I’ll also test the code with 99, 100 and 150 points.'),
    ask: L3("Ramkaga kumushning chegarasini yozing", 'Впиши в рамку границу серебра', 'Type the silver border in the box'),
    ok: L3("Zo'r! 99 ochkoga bronza, 100 ga kumush, 150 ga oltin!", 'Отлично! 99 очков — бронза, 100 — серебро, 150 — золото!', 'Great! 99 points is bronze, 100 is silver, 150 is gold!'),
    hints: [
      L3("Kumush nechta ochkodan boshlanadi? Topshiriqda o'sha son aytilgan.", 'Со скольких очков начинается серебро? Это число есть в задании.', 'How many points does silver start at? The task says the number.'),
      L3("Kamida belgisi bor, demak ramkaga chegaraning o'zi yoziladi: yuz.", 'Знак «больше или равно» уже стоит, значит в рамку пишут саму границу: сто.', 'The greater-or-equal sign is already there, so the border itself goes in the box: one hundred.'),
      L3("Namunada ramkadagi son ko'rinib turibdi.", 'В образце видно число в рамке.', 'The example shows the number in the box.')
    ],
    high: L3("100 ochko ham kumush bo'lishi kerak, lekin hozir bronza chiqyapti. Chegara kattaroq bo'lib qolibdi.", 'Ровно 100 очков — тоже серебро, а сейчас выходит бронза. Граница получилась больше нужной.', 'Exactly 100 points should be silver too, but now it’s bronze. The border is too big.'),
    low: L3("99 ochko hali bronza, lekin hozir kumush chiqyapti. Chegara kichikroq bo'lib qolibdi.", '99 очков — ещё бронза, а сейчас выходит серебро. Граница получилась меньше нужной.', '99 points is still bronze, but now it’s silver. The border is too small.'),
    no: L3("Hali kumush chiqmadi: ramkadagi songa qarang.", 'Серебро пока не вышло: посмотри на число в рамке.', 'Silver hasn’t come out yet: look at the number in the box.'),
    drill: L3("ikkita jon qolsa, «Yarmi» chiqsin", 'при двух жизнях пусть выйдет «Половина»', 'with two lives, show “Half”'),
    drillNo: L3("Hali emas: ikkita jonga «Yarmi», bittaga «Oz qoldi» chiqishi kerak.", 'Пока нет: при двух жизнях — «Половина», при одной — «Мало осталось».', 'Not yet: two lives should give “Half”, one life “Running low”.')
  },
  t2: {
    eyebrow: L3("Bronza", 'Бронза', 'Bronze'),
    say: L3("Kumush tayyor! Endi bronza ham kerak: 50 ochkodan boshlab. Kumush blokidan keyin, else dan oldin yana bitta else if tarmog'ini o'zingiz yozing. Men 40, 50, 100 va 150 ochko bilan sinayman.",
      'Серебро готово! Теперь нужна и бронза: начиная с 50 очков. После блока серебра и перед else напиши ещё одну ветку else if сам. Проверю с 40, 50, 100 и 150 очками.',
      'Silver’s done! Now we need bronze too: from 50 points. After the silver block and before else, write one more else if branch yourself. I’ll test with 40, 50, 100 and 150 points.'),
    ask: L3("Bronza uchun else if tarmog'ini yozing", 'Напиши ветку else if для бронзы', 'Write an else if branch for bronze'),
    ok: L3("Ajoyib! Endi tabloda to'rtta javob bor!", 'Класс! Теперь у табло четыре ответа!', 'Awesome! The board has four answers now!'),
    hints: [
      L3("Yangi tarmoq qayerda turadi? Kumush blokining yopuvchi qavsi bilan else orasida.", 'Где стоит новая ветка? Между закрывающей скобкой серебра и else.', 'Where does the new branch go? Between silver’s closing brace and else.'),
      L3("Kumush qatoriga o'xshatib yozing: else if, qavsda score kamida 50, blok ichida bronza.", 'Напиши как строку серебра: else if, в скобках score не меньше 50, в блоке — бронза.', 'Write it like the silver line: else if, in brackets score at least 50, bronze inside the block.'),
      L3("Namunada yangi tarmoqning ikkala qatori bor.", 'В образце обе строки новой ветки.', 'The example has both lines of the new branch.')
    ],
    noBranch: L3("Hali yangi else if tarmog'i yo'q. Kumush blokidan keyin else if yozing.", 'Пока нет новой ветки else if. Напиши else if после блока серебра.', 'There’s no new else if branch yet. Write else if after the silver block.'),
    sep: L3("Yangi tarmoq alohida if bo'lib qolibdi, zanjirdan uzilgan. if oldiga else so'zini qo'shing: else if.", 'Новая ветка получилась отдельным if и оторвалась от цепочки. Добавь перед if слово else: else if.', 'The new branch became a separate if, cut off from the chain. Put else before if: else if.'),
    many: L3("Konsolda bir nechta medal chiqdi. Alohida if emas, zanjirning bir bo'g'ini kerak: else if.", 'В консоли несколько медалей. Нужен не отдельный if, а звено цепочки: else if.', 'Several medals came out. You need a link in the chain, not a separate if: else if.'),
    order: L3("Endi oltin yoki kumush buzilib qoldi. Bronza tarmog'i kumushdan pastda tursin: katta son tepada.", 'Теперь сломались золото или серебро. Ветка бронзы должна стоять ниже серебра: большое число наверху.', 'Now gold or silver broke. The bronze branch must go below silver: the big number on top.'),
    edge: L3("Rosa 50 ochko ham bronza bo'lishi kerak. Kamida belgisini tekshiring.", 'Ровно 50 очков — тоже бронза. Проверь знак «больше или равно».', 'Exactly 50 points should be bronze too. Check the greater-or-equal sign.'),
    low: L3("40 ochkoga medal yo'q, lekin hozir bronza chiqyapti. Chegara 50 bo'lsin.", 'За 40 очков медали нет, а сейчас выходит бронза. Граница — 50.', 'There’s no medal for 40 points, but now it’s bronze. The border is 50.'),
    no: L3("Hali bronza chiqmadi.", 'Бронза пока не вышла.', 'Bronze hasn’t come out yet.'),
    drill: L3("15 darajadan iliq bo'lsa, «Iliq» chiqsin", 'от 15 градусов пусть будет «Тепло»', 'from 15 degrees, show “Warm”'),
    drillNo: L3("Hali emas: issiq blokidan keyin else if, qavsda t kamida 15.", 'Пока нет: после блока «Жарко» — else if, в скобках t не меньше 15.', 'Not yet: after the hot block, else if with t at least 15 in brackets.')
  },
  t3: {
    eyebrow: L3("Tartib", 'Порядок', 'Order'),
    say: L3("Ikkita tarmoq tayyor! Mana, mening eski tablom: 160 ochkoga yana bronza. Qizil yozuv yo'q, lekin javob noto'g'ri. Tarmoqlar tartibini tuzating. Men 120, 60 va 30 ochko bilan ham sinayman.",
      'Две ветки готовы! А вот моё старое табло: за 160 очков снова бронза. Красного нет, но ответ не тот. Почини порядок веток. Проверю ещё с 120, 60 и 30 очками.',
      'Two branches done! Here’s my old board: bronze again for 160 points. No red line, but the answer is wrong. Fix the order of the branches. I’ll also test with 120, 60 and 30 points.'),
    ask: L3("Tarmoqlarni to'g'ri tartibga qo'ying", 'Расставь ветки в правильном порядке', 'Put the branches in the right order'),
    ok: L3("Mana bu ish! 160 ga oltin, 120 ga kumush, 60 ga bronza!", 'Вот это да! 160 — золото, 120 — серебро, 60 — бронза!', 'That’s it! 160 is gold, 120 silver, 60 bronze!'),
    hints: [
      L3("Eng tepadagi tarmoq qaysi? 160 uchun u true bo'ladimi?", 'Какая ветка стоит самой первой? Для 160 она true?', 'Which branch is on top? Is it true for 160?'),
      L3("Shartlarni almashtiring: tepada 150, keyin 100, eng pastda 50. Xabarlar ham o'z shartiga ergashsin.", 'Поменяй условия местами: наверху 150, потом 100, внизу 50. Сообщения — вместе со своими условиями.', 'Swap the conditions: 150 on top, then 100, then 50 at the bottom. Messages go with their conditions.'),
      L3("Namunada katta son tepada turibdi.", 'В образце большое число наверху.', 'In the example the big number is on top.')
    ],
    first: L3("Hali ham bronza: tepadagi 50 sharti 160 uchun ham true, u birinchi bo'lib yutadi.", 'Всё ещё бронза: условие с 50 наверху true и для 160, оно выигрывает первым.', 'Still bronze: the 50 condition on top is true for 160 too, so it wins first.'),
    many: L3("Bir nechta medal chiqdi. Tarmoqlar else if bilan bog'langan bo'lsin, shunda bittasi ishlaydi.", 'Вышло несколько медалей. Ветки должны быть связаны через else if, тогда сработает одна.', 'Several medals came out. Link the branches with else if, then only one runs.'),
    other: L3("160 ga oltin chiqdi, lekin boshqa ochkolarda medal adashyapti. Har bir xabar o'z sharti bilan tursin.", 'За 160 золото, но при других очках медали путаются. Каждое сообщение — со своим условием.', '160 gives gold, but other scores mix up the medals. Each message must stay with its condition.'),
    no: L3("Hali oltin chiqmadi.", 'Золото пока не вышло.', 'Gold hasn’t come out yet.'),
    drill: L3("bu yerda ham tartib adashgan, 35 darajaga «Issiq» chiqsin", 'и здесь порядок перепутан: при 35 градусах пусть будет «Жарко»', 'the order is mixed up here too: at 35 degrees show “Hot”'),
    drillNo: L3("Hali emas: katta son, ya'ni 30 tepada tursin.", 'Пока нет: большое число, то есть 30, — наверху.', 'Not yet: the big number, that is 30, goes on top.')
  },
  t4: {
    eyebrow: L3("Mening zinam", 'Моя лесенка', 'My ladder'),
    say: L3("Uchta tablo tayyor! Endi o'z zinangizni yozing: quti yarating, if, kamida bitta else if va oxirida else. Har bir blokda o'z xabaringiz bo'lsin, ishga tushganda bittasi chiqsin.",
      'Три табло готовы! Теперь твоя лесенка: создай коробку, if, хотя бы один else if и в конце else. В каждом блоке — своё сообщение, при запуске выходит одно.',
      'Three boards done! Now write your own ladder: create a box, if, at least one else if and else at the end. Each block has its own message, and one comes out when it runs.'),
    ask: L3("O'z zinangizni yozing: if, else if, else", 'Напиши свою лесенку: if, else if, else', 'Write your own ladder: if, else if, else'),
    ok: L3("Ura! Zinangiz tayyor, har bir pog'onada o'z javobi bor!", 'Ура! Лесенка готова, у каждой ступеньки свой ответ!', 'Hooray! Your ladder is ready, each step has its own answer!'),
    hints: [
      L3("Nimani tanlaysiz: soat, harorat, ochko? Avval shu quti.", 'Что будешь выбирать: время, температуру, очки? Сначала эта коробка.', 'What will you choose by: the hour, temperature, points? First that box.'),
      L3("if, qavsda shart, blok; else if, shart, blok; else, blok. Har blokda bittadan console.log.", 'if, условие, блок; else if, условие, блок; else, блок. В каждом блоке по console.log.', 'if, condition, block; else if, condition, block; else, block. One console.log in each block.'),
      L3("Namunani o'z sonlaringiz va xabarlaringiz bilan yozing.", 'Напиши образец со своими числами и сообщениями.', 'Write the example with your own numbers and messages.')
    ],
    noIf: L3("Hali if yo'q: quti va if bilan boshlang.", 'Пока нет if: начни с коробки и if.', 'There’s no if yet: start with a box and if.'),
    noElif: L3("Zinada kamida uchta pog'ona bo'lsin: if va else orasiga else if qo'shing.", 'В лесенке должно быть хотя бы три ступеньки: добавь else if между if и else.', 'The ladder needs at least three steps: add else if between if and else.'),
    noElse: L3("Oxirida else bloki kerak: hech bir shart true bo'lmasa, u gapiradi.", 'В конце нужен блок else: он говорит, когда ни одно условие не true.', 'You need an else block at the end: it speaks when no condition is true.'),
    noLog: L3("Har bir blok ichida console.log bilan xabar bo'lsin.", 'В каждом блоке должно быть сообщение через console.log.', 'Each block needs a message with console.log.'),
    same: L3("Ikkita blokda bir xil xabar: farqi bilinmaydi. Har xil xabar yozing.", 'В двух блоках одинаковое сообщение: разницы не видно. Напиши разные.', 'Two blocks have the same message: you can’t tell them apart. Write different ones.'),
    many: L3("Bir nechta xabar chiqdi: hamma tarmoq bitta zanjirda, else if bilan bog'langan bo'lsin.", 'Вышло несколько сообщений: все ветки должны быть одной цепочкой через else if.', 'Several messages came out: all branches must be one chain linked by else if.'),
    no: L3("Zina hali tayyor emas: ro'yxatga qarang.", 'Лесенка пока не готова: посмотри на список.', 'The ladder isn’t ready yet: check the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Tablo endi adashmaydi: har kimga o'z medali!", 'Табло больше не путает: каждому своя медаль!', 'The board doesn’t mix things up anymore: everyone gets their own medal!') },
      { k: 'a', text: L3("else if zanjirga yana bitta savol qo'shadi.", 'else if добавляет в цепочку ещё один вопрос.', 'else if adds one more question to the chain.') },
      { k: 'b', text: L3("Zanjir yuqoridan pastga tekshiriladi, birinchi true yutadi, qolganlari so'ralmaydi.", 'Цепочку проверяют сверху вниз, выигрывает первый true, остальных не спрашивают.', 'The chain is checked top to bottom, the first true wins, the rest aren’t asked.') },
      { k: 'c', text: L3("Katta belgisi bo'lsa, katta son tepada turadi.", 'Если знак «больше», большое число стоит наверху.', 'With a greater-than sign, the big number goes on top.') },
      { k: null, text: L3("Keyingi darsda bitta savolga ikkita shartni birga yozamiz: va hamda yoki. Ko'rishguncha!", 'На следующем уроке запишем два условия в одном вопросе: «и» и «или». До встречи!', 'Next lesson we’ll put two conditions in one question: “and” and “or”. See you!') }
    ],
    roles: {
      a: L3("else if — yana savol", 'else if — ещё вопрос', 'else if — one more question'),
      b: L3("birinchi true yutadi", 'первый true выигрывает', 'the first true wins'),
      c: L3("katta son tepada", 'большое число наверху', 'big number on top')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
