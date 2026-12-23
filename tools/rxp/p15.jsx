// =============================================================================
// ===== ПРАКТИКА 15 · «Shartli sahifa» · к теме 15 «Условный рендеринг» =====
// ЗАМЫСЕЛ (21.12.2026). Коди пишет if прямо в фигурных скобках JSX — плашка Vite «Unexpected token». Ученик: знак ? в
// «shart ? A : B» (рамка; окно жмёт щит) → условие перед && у кнопки меча (рамка; скрыто — ровно 50 монет) → почини:
// «0» от items.length && и ? без : → свой профиль: надпись щита через ? : и значок «Boy!» через && от 200 монет.
// =============================================================================
const META = {
  lessonId: 'react-14p-uslovnyj-rendering',
  module: 'react-m3',
  lessonTitle: { uz: "15-amaliyot. Shartli sahifa", ru: 'Практика 15. Страница с условиями', en: 'Practice 15. A page with conditions' }
};
const P15 = {
  on: L3("Qalqon: bor", 'Щит: есть', 'Shield: on'),
  off: L3("Qalqon: yo'q", 'Щит: нет', 'Shield: off'),
  shield: L3("Qalqon", 'Щит', 'Shield'),
  sword: L3("Qilich", 'Меч', 'Sword'),
  coins: L3("Tanga", 'Монеты', 'Coins'),
  bag: L3("Sumkada narsa bor", 'В сумке есть вещи', 'The bag has items'),
  play: L3("O'yin davom etadi", 'Игра продолжается', 'The game goes on'),
  over: L3("O'yin tugadi", 'Игра окончена', 'Game over'),
  rich: L3("Boy!", 'Богач!', 'Rich!')
};
const IU15 = rpImp('{ useState }', 'react');
const A15 = (decl, tags) => rpApp({ imports: [IU15], decl, body: tags }).join('\n');
const SH15 = ['const [shield, setShield] = useState(false);', ''];
const BTN_SH = (pk) => '<button onClick={() => setShield(!shield)}>' + pk(P15.shield) + '</button>';

const PR = {
  file: 'App.jsx',
  next: L3("Massivlar va map", 'Массивы и map()', 'Arrays and map()'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("? :", '? :', '? :') },
    { ico: 'star', c: '#F59E0B', name: L3("&&", '&&', '&&') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Profil", 'Профиль', 'Profile') }
  ],
  hook: { code: (pk) => rpApp({ imports: [IU15], decl: SH15, body: ['<p>{if (shield) { "' + pk(P15.on) + '" }}</p>', BTN_SH(pk)] }) },
  own: (pk) => ({ pre: [IU15, '', 'function App() {', '  const [coins, setCoins] = useState(150);', '  const [shield, setShield] = useState(false);', '', '  return (', '    <div>', '      <p>' + pk(P15.coins) + ': {coins}</p>', '      <button onClick={() => setCoins(coins + 50)}>+50</button>', '      ' + BTN_SH(pk)], post: ['    </div>', '  );', '}', '', RP_ED + 'App;'], acts: [] }),
  ownDefault: (pk) => ['      <p>{shield ? "' + pk(P15.on) + '" : "' + pk(P15.off) + '"}</p>', '      {coins >= 200 && <p>' + pk(P15.rich) + '</p>}'].join('\n'),
  tasks: [
    // З1 · знак ? в «shart ? A : B».
    (pk) => {
      const code = (v) => A15(SH15, ['<p>{shield ' + v + ' "' + pk(P15.on) + '" : "' + pk(P15.off) + '"}</p>', BTN_SH(pk)]);
      return rpTask(1, {
        kind: 'slot-ternary', code0: code(''), answer: code('?'), ph: L3("belgi", 'знак', 'sign'), acts: ['B:' + pk(P15.shield)],
        goal: (R) => (R.clean && R.p(pk(P15.on)) && R.act([]).p(pk(P15.off)) ? null : false),
        probe: [['&&', 'FB.overlay'], ['??', 'FB.overlay'], [':', 'FB.overlay']],
        sample: ['<p>{shield ? "…" : "…"}</p>'],
        drill: (() => {
          const dc = (v) => A15(['const [lives, setLives] = useState(0);', ''], ['<p>{lives > 0 ? "' + pk(P15.play) + '" ' + v + ' "' + pk(P15.over) + '"}</p>']);
          return { code0: dc(''), answer: dc(':'), acts: [], goal: (R) => (R.clean && R.p(pk(P15.over)) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · условие перед && у кнопки меча.
    (pk) => {
      const code = (v) => A15(['const [coins, setCoins] = useState(80);', ''], ['<p>' + pk(P15.coins) + ': {coins}</p>', '{' + v + ' && <button>' + pk(P15.sword) + '</button>}', '<button onClick={() => setCoins(coins - 20)}>-20</button>']);
      const sw = (R) => R.texts('button').indexOf(pk(P15.sword)) >= 0;
      return rpTask(2, {
        kind: 'slot-and', code0: code(''), answer: code('coins >= 50'), ph: L3("shart", 'условие', 'condition'), acts: ['B:-20', 'B:-20'],
        goal: (R) => (R.clean && !sw(R) && sw(R.act([])) && sw(R.with([['useState(80)', 'useState(50)']]).act([])) && !sw(R.with([['useState(80)', 'useState(49)']]).act([])) ? null : false),
        why: (R) => {
          if (!R.ok || R.errs.length) return null;
          const at50 = sw(R.with([['useState(80)', 'useState(50)']]).act([]));
          if (!at50 && sw(R.act([]))) return C.t2.edge;
          if (sw(R)) return sw(R.act([])) ? C.t2.always : C.t2.dir;
          if (!sw(R.act([]))) return C.t2.never;
          return null;
        },
        probe: [['coins > 50', 'edge'], ['coins <= 50', 'dir'], ['coins = 50', 'FB.constAssign'], ['true', 'always'], ['coins >= 100', 'never']],
        sample: ['{coins >= 50 && <button>…</button>}'],
        drill: (() => {
          const dc = (v) => A15(SH15, [v + ' && <p>' + pk(P15.on) + '</p>}', BTN_SH(pk)]);
          return { code0: dc('{'), answer: dc('{shield'), acts: ['B:' + pk(P15.shield)], goal: (R) => (R.clean && R.p(pk(P15.on)) && !R.act([]).p(pk(P15.on)) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: «0» от items.length && и ? без :.
    (pk) => {
      const b = (c1, c2) => A15(['const [items, setItems] = useState([]);', 'const [lives, setLives] = useState(0);', ''], ['{' + c1 + ' && <p>' + pk(P15.bag) + '</p>}', '<p>{' + c2 + '}</p>']);
      const t1b = 'items.length', t1ok = 'items.length > 0';
      const t2b = 'lives > 0 ? "' + pk(P15.play) + '"', t2ok = 'lives > 0 ? "' + pk(P15.play) + '" : "' + pk(P15.over) + '"';
      return rpTask(3, {
        kind: 'fix-conditions', show0: true, code0: b(t1b, t2b), answer: b(t1ok, t2ok),
        goal: (R) => (R.clean && rpNorm(R.text) === rpNorm(pk(P15.over)) ? null : false),
        why: (R) => (R.ok && /^0\b/.test(rpNorm(R.text)) ? C.t3.zero : null),
        probe: [[b(t1b, t2ok), 'zero'], [b(t1ok, t2b), 'FB.overlay']],
        sample: ['{items.length > 0 && <p>…</p>}', '<p>{lives > 0 ? "…" : "…"}</p>'],
        drill: (() => {
          const d = (x) => A15(SH15, ['<p>{' + x + '}</p>']);
          return { show0: true, acts: [], code0: d('shield ? "' + pk(P15.on) + '" else "' + pk(P15.off) + '"'), answer: d('shield ? "' + pk(P15.on) + '" : "' + pk(P15.off) + '"'), goal: (R) => (R.clean && R.p(pk(P15.off)) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой профиль: ? : у щита и && от 200 монет.
    (pk, store) => {
      const own = PR.own(pk);
      const shOn = ['B:' + pk(P15.shield)], plus = ['B:+50'];
      const at = (R, n) => R.with([['useState(150)', 'useState(' + n + ')']]).act([]);
      return rpTask(4, {
        kind: 'own-conditions', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: [],
        list: [
          { t: L3("qalqon yozuvi ikki xil", 'надпись щита двух видов', 'the shield label has two versions'), ok: (R) => R.ok && R.p(pk(P15.off)) && R.act(shOn).p(pk(P15.on)) && !R.act(shOn).p(pk(P15.off)) },
          { t: L3("200 dan Boy! chiqadi", 'с 200 появляется «Богач!»', '“Rich!” appears from 200'), ok: (R) => R.ok && !R.p(pk(P15.rich)) && R.act(plus).p(pk(P15.rich)) && at(R, 200).p(pk(P15.rich)) && !at(R, 199).p(pk(P15.rich)) },
          { t: L3("sahifada 0 chiqmaydi", 'на странице не вылезает 0', 'no stray 0 on the page'), ok: (R) => R.ok && !/(^|\s)0(\s|$)/.test(rpNorm(at(R, 0).text).replace(rpNorm(pk(P15.coins)) + ': 0', '')) },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (!R.p(pk(P15.off)) || !R.act(shOn).p(pk(P15.on))) return R.p(pk(P15.on)) && R.p(pk(P15.off)) ? C.t4.both : C.t4.shield;
          if (R.act(shOn).p(pk(P15.off))) return C.t4.both;
          if (R.p(pk(P15.rich))) return C.t4.early;
          if (!at(R, 250).p(pk(P15.rich))) return C.t4.never;
          if (!at(R, 200).p(pk(P15.rich))) return C.t4.edge;
          return R.clean ? null : false;
        },
        probe: [['      <p>' + pk(P15.off) + '</p>\n      {coins >= 200 && <p>' + pk(P15.rich) + '</p>}', 'shield'], ['      <p>{shield ? "' + pk(P15.on) + '" : "' + pk(P15.off) + '"}</p>\n      {coins > 200 && <p>' + pk(P15.rich) + '</p>}', 'edge'],
          ['      <p>{shield ? "' + pk(P15.on) + '" : "' + pk(P15.off) + '"}</p>\n      <p>' + pk(P15.rich) + '</p>', 'early']],
        sample: ['      <p>{shield ? "…" : "…"}</p>', '      {coins >= 200 && <p>…</p>}'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Shartlar", 'Условия', 'Conditions'),
    say: L3("Salom! Qalqon bor bo'lsa, sahifada yozuv chiqsin. JavaScript'dagidek if'ni to'g'ridan to'g'ri jingalak qavsga yozdim. Ishga tushiring!",
      'Привет! Если щит есть, на странице должна появиться надпись. Я написал if прямо в фигурных скобках, как в JavaScript. Запусти!',
      'Hi! If there’s a shield, a label should appear on the page. I wrote if straight into the curly braces, like in JavaScript. Run it!'),
    broke: L3("Voy, Vite oynasi: Unexpected token!", 'Ой, окно Vite: Unexpected token!', 'Oops, a Vite window: Unexpected token!'),
    done: L3("Tushundim: JSX qavsida faqat qiymat beradigan ifoda bo'ladi, if esa yo'q. Ikki variantdan biri uchun shart, so'roq belgisi, ikki nuqta. Ko'rsatish yoki yashirish uchun ikki ampersand. To'rtta topshiriq bor.",
      'Понял: в скобках JSX может быть только выражение, которое даёт значение, а if — нет. Для одного из двух вариантов: условие, знак вопроса, двоеточие. Чтобы показать или спрятать: два амперсанда. Впереди четыре задания.',
      'Got it: JSX braces only take an expression that produces a value, and if doesn’t. For one of two options: a condition, a question mark, a colon. To show or hide: two ampersands. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Shartni JSX ichida yozamiz", 'Пишем условие внутри JSX', 'Let’s write a condition inside JSX')
  },
  t1: {
    eyebrow: L3("? :", '? :', '? :'),
    say: L3("Birinchi topshiriq! Qalqon yozuvi ikki xil: bor yoki yo'q. Shartdan keyin qaysi belgi kerak? Ramkaga yozing, oyna qalqon tugmasini bosadi.",
      'Первое задание! Надпись щита бывает двух видов: есть или нет. Какой знак нужен после условия? Впиши в рамку, окно нажмёт кнопку щита.',
      'First task! The shield label has two versions: on or off. Which sign goes after the condition? Type it in the box; the window will click the shield button.'),
    ask: L3("Shartdan keyingi belgini yozing", 'Впиши знак после условия', 'Type the sign after the condition'),
    ok: L3("Gap yo'q! Bosishdan oldin yo'q, keyin bor!", 'Огонь! До нажатия нет, после — есть!', 'Brilliant! Off before the click, on after!'),
    hints: [
      L3("Shart, belgi, birinchi variant, ikki nuqta, ikkinchi variant.", 'Условие, знак, первый вариант, двоеточие, второй вариант.', 'Condition, sign, first option, colon, second option.'),
      L3("So'roq belgisi.", 'Знак вопроса.', 'A question mark.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    drill: L3("bu yerda ikkinchi variant oldida belgi yo'q", 'здесь перед вторым вариантом нет знака', 'here the second option has no sign before it'),
    drillNo: L3("Hali emas: ikki nuqta.", 'Пока нет: двоеточие.', 'Not yet: a colon.')
  },
  t2: {
    eyebrow: L3("&&", '&&', '&&'),
    say: L3("Belgi ishladi! Endi Qilich tugmasi faqat 50 va undan ko'p tanga bo'lsa ko'rinsin. && dan oldin shartni yozing. Oyna ikki marta minus 20 bosadi, men esa yashirincha aynan 50 ni ham sinayman.",
      'Знак работает! Теперь кнопка «Меч» должна быть видна только при 50 монетах и больше. Впиши условие перед &&. Окно два раза нажмёт минус 20, а я ещё тайно проверю ровно 50.',
      'The sign works! Now the Sword button should show only with 50 coins or more. Type the condition before &&. The window clicks minus 20 twice, and I’ll secretly test exactly 50 too.'),
    ask: L3("&& oldidan shartni yozing", 'Впиши условие перед &&', 'Type the condition before &&'),
    ok: L3("Zo'r! 80 da bor, 40 da yo'q!", 'Отлично! При 80 есть, при 40 нет!', 'Great! There at 80, gone at 40!'),
    hints: [
      L3("Shart tangalarni 50 bilan solishtiradi. 50 ning o'zi ham yetadi.", 'Условие сравнивает монеты с 50. Ровно 50 тоже хватает.', 'The condition compares the coins with 50. Exactly 50 is enough too.'),
      L3("coins, katta yoki teng belgisi, 50.", 'coins, знак больше или равно, 50.', 'coins, the greater-or-equal sign, 50.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    edge: L3("Aynan 50 tangada qilich ko'rinmadi. 50 ham yetadi: katta yoki teng belgisi kerak.", 'Ровно при 50 монетах меча нет. 50 тоже хватает: нужен знак больше или равно.', 'At exactly 50 coins the sword didn’t show. 50 is enough: you need greater-or-equal.'),
    always: L3("Qilich har doim ko'rinyapti: shart tangalarga qaramayapti.", 'Меч виден всегда: условие не смотрит на монеты.', 'The sword is always visible: the condition ignores the coins.'),
    dir: L3("Teskarisi bo'ldi: tanga kam bo'lsa ko'rinyapti. Belgini aylantiring.", 'Получилось наоборот: меч виден, когда монет мало. Разверни знак.', 'It’s the other way round: the sword shows when coins are low. Flip the sign.'),
    never: L3("80 tangada ham qilich yo'q: shart juda qattiq.", 'Даже при 80 монетах меча нет: условие слишком строгое.', 'Even at 80 coins there’s no sword: the condition is too strict.'),
    drill: L3("qalqon bo'lsa yozuv chiqsin", 'пусть надпись появится, если щит есть', 'show the label if there’s a shield'),
    drillNo: L3("Hali emas: qavsdan keyin shield.", 'Пока нет: после скобки shield.', 'Not yet: shield after the brace.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Shartlar ishlayapti! Bu sahifada esa sumka bo'sh, jon 0. Lekin sahifada g'alati 0 chiqyapti, keyingi qatorda esa Vite oynasi. Ikki joyni tuzating: faqat o'yin tugadi yozuvi qolsin.",
      'Условия работают! На этой странице сумка пустая, жизней 0. Но на странице вылез странный 0, а в следующей строке — окно Vite. Почини два места: пусть останется только надпись конца игры.',
      'The conditions work! On this page the bag is empty and lives are 0. But a strange 0 shows up, and the next line gives a Vite window. Fix both so only the game over label remains.'),
    ask: L3("Ikki shartni tuzating", 'Почини два условия', 'Fix the two conditions'),
    ok: L3("Qoyil! Ortiqcha 0 yo'q!", 'Здорово! Лишнего 0 нет!', 'Nice! No stray 0!'),
    hints: [
      L3("items.length bo'sh sumkada 0 bo'ladi, React uni yozib qo'yadi. Ikkinchi qatorda ikkinchi variant yo'q.", 'items.length у пустой сумки — 0, и React его пишет. Во второй строке нет второго варианта.', 'items.length of an empty bag is 0, and React writes it. The second line has no second option.'),
      L3("items.length katta 0. Ikkinchi qatorga ikki nuqta va o'yin tugadi yozuvi.", 'items.length больше 0. Во вторую строку — двоеточие и надпись конца игры.', 'items.length greater than 0. In the second line, a colon and the game over label.'),
      L3("Namunada ikkala qator.", 'В образце обе строки.', 'The example shows both lines.')
    ],
    zero: L3("Sahifada hali 0: items.length bo'sh sumkada 0, React uni yozadi. Uzunlikni 0 bilan solishtiring.", 'На странице всё ещё 0: items.length у пустой сумки — 0, и React его пишет. Сравни длину с 0.', 'There’s still a 0: items.length of an empty bag is 0, and React writes it. Compare the length with 0.'),
    drill: L3("bu yerda ikkinchi variant oldida so'z turibdi", 'здесь перед вторым вариантом стоит слово', 'here a word stands before the second option'),
    drillNo: L3("Hali emas: else o'rniga ikki nuqta.", 'Пока нет: вместо else — двоеточие.', 'Not yet: a colon instead of else.')
  },
  t4: {
    eyebrow: L3("Profil", 'Профиль', 'Profile'),
    say: L3("Uchala topshiriq tayyor! Profilda 150 tanga va qalqon bor. Ikki qator qo'shing: qalqon yozuvi so'roq belgisi bilan, Boy! nishoni esa 200 va undan ko'p tangada && bilan.",
      'Три задания готовы! В профиле 150 монет и щит. Добавь две строки: надпись щита через знак вопроса и значок «Богач!» через && при 200 монетах и больше.',
      'Three tasks done! The profile has 150 coins and a shield. Add two lines: the shield label with a question mark, and a “Rich!” badge with && at 200 coins or more.'),
    ask: L3("Ikki shartli qator yozing", 'Напиши две строки с условиями', 'Write two lines with conditions'),
    ok: L3("Qoyil qoldim! Profilingiz shartga qarab o'zgaradi!", 'Вот это работа! Твой профиль меняется по условиям!', 'Wow, great work! Your profile changes with conditions!'),
    hints: [
      L3("Birinchi qator p ichida: shield, so'roq, bor yozuvi, ikki nuqta, yo'q yozuvi.", 'Первая строка в p: shield, знак вопроса, надпись «есть», двоеточие, надпись «нет».', 'The first line inside p: shield, question mark, the on label, colon, the off label.'),
      L3("Ikkinchi qator: jingalak qavsda coins katta yoki teng 200, && va p ichida nishon.", 'Вторая строка: в фигурных скобках coins больше или равно 200, && и значок в p.', 'The second line: in curly braces, coins greater-or-equal 200, && and the badge in a p.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    shield: L3("Qalqon yozuvi bosishga qarab almashmayapti: shield, so'roq belgisi va ikki variant kerak.", 'Надпись щита не меняется от нажатия: нужны shield, знак вопроса и два варианта.', 'The shield label doesn’t change on click: you need shield, a question mark and two options.'),
    both: L3("Ikkala yozuv birga chiqyapti: ulardan faqat bittasi tursin.", 'Обе надписи видны сразу: должна остаться только одна.', 'Both labels show at once: only one should remain.'),
    early: L3("Boy! 150 tangada ham ko'rinyapti: uni && bilan shartga bog'lang.", '«Богач!» виден и при 150 монетах: привяжи его к условию через &&.', '“Rich!” shows even at 150 coins: tie it to a condition with &&.'),
    never: L3("200 tangada ham Boy! chiqmadi: shartni tekshiring.", 'И при 200 монетах «Богач!» не появился: проверь условие.', '“Rich!” didn’t show even at 200 coins: check the condition.'),
    edge: L3("Aynan 200 tangada Boy! chiqmadi: 200 ham yetadi, katta yoki teng belgisi.", 'Ровно при 200 «Богач!» нет: 200 тоже хватает, знак больше или равно.', 'At exactly 200 there’s no “Rich!”: 200 counts too, greater-or-equal.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Profilingiz o'ylaydi!", 'Твой профиль думает!', 'Your profile thinks!') },
      { k: 'a', text: L3("Ikki variantdan biri: shart, so'roq, ikki nuqta.", 'Один из двух вариантов: условие, вопрос, двоеточие.', 'One of two options: condition, question mark, colon.') },
      { k: 'b', text: L3("Ko'rsatish yoki yashirish: shart va &&.", 'Показать или спрятать: условие и &&.', 'Show or hide: a condition and &&.') },
      { k: 'c', text: L3("Uzunlikni 0 bilan solishtiramiz, aks holda 0 chiqadi.", 'Длину сравниваем с 0, иначе вылезет 0.', 'Compare a length with 0, or a 0 shows up.') },
      { k: null, text: L3("Keyingi darsda ro'yxatni massivdan chizamiz. Ko'rishguncha!", 'На следующем уроке нарисуем список из массива. До встречи!', 'Next lesson we’ll draw a list from an array. See you!') }
    ],
    roles: {
      a: L3("shield ? A : B", 'shield ? A : B', 'shield ? A : B'),
      b: L3("coins >= 200 &&", 'coins >= 200 &&', 'coins >= 200 &&'),
      c: L3("length > 0", 'length > 0', 'length > 0')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
