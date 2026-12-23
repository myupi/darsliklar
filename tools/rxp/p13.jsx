// =============================================================================
// ===== ПРАКТИКА 13 · «Tangalar hisobi» · к теме 13 «useState — часть 1» =====
// ЗАМЫСЕЛ (21.12.2026). В лавке let coins = 100: окно трижды жмёт «Qilich» — в консоли 50, 0, −50, а на странице 100.
// Ученик: useState в строке состояния (рамка) → setCoins(coins − 50) в buy (рамка; присваивание, число руками, плюс —
// свои причины) → почини: нет import и likes++ → свой счётчик «+1» (окно жмёт три раза, скрыто — пять).
// =============================================================================
const META = {
  lessonId: 'react-12p-usestate-1',
  module: 'react-m3',
  lessonTitle: { uz: "13-amaliyot. Tangalar hisobi", ru: 'Практика 13. Счёт монет', en: 'Practice 13. Counting coins' }
};
const P13 = {
  coins: L3("Tanga", 'Монеты', 'Coins'),
  sword: L3("Qilich", 'Меч', 'Sword'),
  like: L3("Yoqdi", 'Нравится', 'Like'),
  jump: L3("Sakrash", 'Прыжки', 'Jumps')
};
const IU13 = rpImp('{ useState }', 'react');
const A13 = (imps, decl, tags) => rpApp({ imports: imps, decl, body: tags }).join('\n');
const SHOP13 = (pk, st, line) => [st, '', 'function buy() {', '  ' + line + ';', '}', ''];
const TAGS13 = (pk) => ['<p>' + pk(P13.coins) + ': {coins}</p>', '<button onClick={buy}>' + pk(P13.sword) + '</button>'];
const coinsOf = (R, pk) => { const m = new RegExp(rpNorm(pk(P13.coins)) + ': (-?\\d+)').exec(rpNorm(R.text)); return m ? +m[1] : null; };

const PR = {
  file: 'App.jsx',
  next: L3("useState: 2-qism", 'useState — часть 2', 'useState, part 2'),
  tabs: [
    { ico: 'box', c: '#7C5CFA', name: L3("Holat", 'Состояние', 'State') },
    { ico: 'star', c: '#F59E0B', name: L3("O'zgartirish", 'Изменение', 'Change') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Hisoblagich", 'Счётчик', 'Counter') }
  ],
  hook: { code: (pk) => rpApp({ decl: ['let coins = 100;', '', 'function buy() {', '  coins = coins - 50;', '  console.log(coins);', '}', ''], body: TAGS13(pk) }), acts: (pk) => ['B:' + pk(P13.sword), 'B:' + pk(P13.sword), 'B:' + pk(P13.sword)], okHook: true },
  own: () => ({ pre: [IU13, '', 'function App() {'], post: ['}', '', RP_ED + 'App;'], acts: ['B:+1', 'B:+1', 'B:+1'] }),
  ownDefault: (pk) => ['  const [jumps, setJumps] = useState(0);', '', '  return (', '    <div>', '      <p>' + pk(P13.jump) + ': {jumps}</p>', '      <button onClick={() => setJumps(jumps + 1)}>+1</button>', '    </div>', '  );'].join('\n'),
  tasks: [
    // З1 · useState в строке состояния.
    (pk) => {
      const code = (v) => A13([IU13], SHOP13(pk, 'const [coins, setCoins] = ' + v + '(100);', 'setCoins(coins - 50)'), TAGS13(pk));
      return rpTask(1, {
        kind: 'slot-usestate', code0: code(''), answer: code('useState'), ph: L3("funksiya", 'функция', 'function'), acts: ['B:' + pk(P13.sword)],
        goal: (R) => (R.clean && coinsOf(R, pk) === 50 ? null : false),
        probe: [['usestate', 'FB.notDefined'], ['UseState', 'FB.notDefined']],
        sample: ['const [coins, setCoins] = useState(100);'],
        drill: (() => {
          const dc = (v) => A13([IU13], SHOP13(pk, 'const [coins, setCoins] = useState(' + v + ');', 'setCoins(coins - 50)'), TAGS13(pk));
          return { code0: dc(''), answer: dc('200'), acts: [], goal: (R) => (R.clean && coinsOf(R, pk) === 200 ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · setCoins(coins − 50) в buy.
    (pk) => {
      const code = (v) => A13([IU13], SHOP13(pk, 'const [coins, setCoins] = useState(100);', v), TAGS13(pk));
      const acts = ['B:' + pk(P13.sword), 'B:' + pk(P13.sword)];
      return rpTask(2, {
        kind: 'slot-setter', code0: code(''), answer: code('setCoins(coins - 50)'), ph: L3("set...", 'set...', 'set...'), acts,
        goal: (R) => (R.clean && coinsOf(R, pk) === 0 && coinsOf(R.act(acts.concat(acts)), pk) === -100 ? null : false),
        why: (R) => {
          if (R.errs.some((e) => /constant variable/.test(e))) return C.t2.assign;
          if (R.errs.length) return null;
          const c = coinsOf(R, pk);
          if (!R.ok || c == null) return null;
          if (c === 100) return C.t2.stuck;
          if (c > 100) return C.t2.dir;
          if (c === 50) return C.t2.fixed;
          return null;
        },
        probe: [['coins = coins - 50', 'assign'], ['setCoins(50)', 'fixed'], ['setCoins(coins + 50)', 'dir'], ['coins - 50', 'stuck'], ['setcoins(coins - 50)', 'FB.notDefined']],
        sample: ['  setCoins(coins - 50);'],
        drill: (() => {
          const dc = (v) => A13([IU13], ['const [coins, setCoins] = useState(100);', '', 'function bonus() {', '  ' + v + ';', '}', ''], ['<p>' + pk(P13.coins) + ': {coins}</p>', '<button onClick={bonus}>+10</button>']);
          return { code0: dc(''), answer: dc('setCoins(coins + 10)'), acts: ['B:+10'], goal: (R) => (R.clean && coinsOf(R, pk) === 110 ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: нет import и likes++.
    (pk) => {
      const b = (imps, line) => A13(imps, ['const [likes, setLikes] = useState(0);', '', 'function addLike() {', '  ' + line + ';', '}', ''], ['<p>' + pk(P13.like) + ': {likes}</p>', '<button onClick={addLike}>+1</button>']);
      const acts = ['B:+1', 'B:+1', 'B:+1'];
      const likesOf = (R) => { const m = /: (\d+)/.exec(R.text); return m ? +m[1] : null; };
      return rpTask(3, {
        kind: 'fix-state', show0: true, acts, code0: b([], 'likes++'), answer: b([IU13], 'setLikes(likes + 1)'),
        goal: (R) => (R.clean && likesOf(R) === 3 ? null : false),
        why: (R) => (R.errs.some((e) => /constant variable/.test(e)) ? C.t3.plus : null),
        probe: [[b([IU13], 'likes++'), 'plus'], [b([], 'setLikes(likes + 1)'), 'FB.notDefined']],
        sample: [IU13, '…', '  setLikes(likes + 1);'],
        drill: (() => {
          const d = (x) => A13([IU13], ['const [likes, setLikes] = useState(0);', '', 'function addLike() {', '  ' + x + ';', '}', ''], ['<p>' + pk(P13.like) + ': {likes}</p>', '<button onClick={addLike}>+1</button>']);
          return { show0: true, acts, code0: d('setLikes(1)'), answer: d('setLikes(likes + 1)'), goal: (R) => (R.clean && likesOf(R) === 3 ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой счётчик «+1».
    (pk, store) => {
      const own = PR.own(pk);
      const nums = (R) => (rpNorm(R.text).match(/-?\d+/g) || []).map(Number);
      return rpTask(4, {
        kind: 'own-counter', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts,
        list: [
          { t: L3("useState bilan holat", 'состояние через useState', 'state with useState'), ok: (R) => /useState\(/.test(R.code) },
          { t: L3("+1 tugmasi", 'кнопка +1', 'a +1 button'), ok: (R) => R.ok && !R.miss.length },
          { t: L3("boshida 0, uch bosishda 3", 'сначала 0, после трёх нажатий 3', 'starts at 0, 3 after three clicks'), ok: (R) => R.ok && nums(R.act([])).indexOf(0) >= 0 && nums(R).indexOf(3) >= 0 },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!/useState\(/.test(R.code)) return C.t4.noState;
          if (!R.ok) return false;
          if (R.miss.length) return C.t4.button;
          if (nums(R.act([])).indexOf(0) < 0) return C.t4.start;
          if (nums(R).indexOf(3) < 0) return nums(R).join() === nums(R.act(['B:+1'])).join() ? C.t4.stuck : C.t4.step;
          if (nums(R.act(['B:+1', 'B:+1', 'B:+1', 'B:+1', 'B:+1'])).indexOf(5) < 0) return C.t4.step;
          return R.clean ? null : false;
        },
        probe: [['  let n = 0;\n  return <button onClick={() => n++}>+1</button>;', 'noState'], ['  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;', 'button'],
          ['  const [n, setN] = useState(0);\n  return (\n    <div>\n      <p>{n}</p>\n      <button onClick={() => setN(1)}>+1</button>\n    </div>\n  );', 'stuck'], ['  const [n, setN] = useState(0);\n  return (\n    <div>\n      <p>{n}</p>\n      <button onClick={() => setN(n + 2)}>+1</button>\n    </div>\n  );', 'step']],
        sample: ['  const [jumps, setJumps] = useState(0);', '', '  return (', '    <div>', '      <p>…: {jumps}</p>', '      <button onClick={() => setJumps(jumps + 1)}>+1</button>', '    </div>', '  );'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("useState", 'useState', 'useState'),
    say: L3("Salom! Do'konda let coins qutisi bor. Qilich tugmasi undan 50 ayiradi va konsolga yozadi. Ishga tushiring, oyna tugmani bosadi!",
      'Привет! В лавке есть коробка let coins. Кнопка «Меч» вычитает из неё 50 и пишет в консоль. Запусти, окно нажмёт кнопку!',
      'Hi! The shop has a let coins box. The Sword button takes 50 from it and writes to the console. Run it, the window will click the button!'),
    broke: L3("Konsolda 50, sahifada esa hali 100!", 'В консоли 50, а на странице всё ещё 100!', 'The console says 50, but the page still says 100!'),
    done: L3("Tushundim: oddiy quti o'zgardi, lekin React sahifani qayta chizmadi. Sahifa o'zgarishi kerak bo'lsa, useState holati kerak: uni set funksiyasi o'zgartiradi va React qayta chizadi. To'rtta topshiriq bor.",
      'Понял: обычная коробка поменялась, но React не перерисовал страницу. Если страница должна меняться, нужно состояние useState: его меняет функция set, и React перерисовывает. Впереди четыре задания.',
      'Got it: the plain box changed, but React didn’t redraw the page. If the page should change, you need useState: a set function changes it and React redraws. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Holat useState bilan", 'Состояние через useState', 'State with useState')
  },
  t1: {
    eyebrow: L3("Holat", 'Состояние', 'State'),
    say: L3("Ishga kirishdik! Holat qatorida funksiya nomi yetishmayapti. Ramkaga React'ning holat funksiyasini yozing. import tepada tayyor.",
      'За дело! В строке состояния не хватает имени функции. Впиши в рамку функцию состояния из React. import наверху уже есть.',
      'Let’s get to work! The state line is missing the function name. Type React’s state function in the box. The import is ready at the top.'),
    ask: L3("Holat funksiyasini yozing", 'Впиши функцию состояния', 'Type the state function'),
    ok: L3("Mana shunday! Bosildi va sahifada 50!", 'Именно так! Нажали — на странице 50!', 'Just like that! One click and the page shows 50!'),
    hints: [
      L3("import qatoriga qarang: u yerda qaysi nom bor?", 'Посмотри на строку import: какое там имя?', 'Look at the import line: what name is there?'),
      L3("useState: S katta harf.", 'useState: S большая.', 'useState: a capital S.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    drill: L3("boshlang'ich tangani 200 qiling", 'сделай начальные монеты 200', 'make the starting coins 200'),
    drillNo: L3("Hali emas: useState qavsida 200.", 'Пока нет: в скобках useState 200.', 'Not yet: 200 in the useState brackets.')
  },
  t2: {
    eyebrow: L3("O'zgartirish", 'Изменение', 'Change'),
    say: L3("Holat bor! Endi buy funksiyasi bo'sh. Ramkaga tangalardan 50 ayiradigan qatorni yozing. Oyna ikki marta bosadi: 0 chiqishi kerak.",
      'Состояние есть! Теперь функция buy пустая. Впиши в рамку строку, которая вычитает из монет 50. Окно нажмёт два раза: должно выйти 0.',
      'The state is there! Now the buy function is empty. Type the line that takes 50 from the coins. The window clicks twice: it should show 0.'),
    ask: L3("buy ichida tangani kamaytiring", 'Уменьши монеты внутри buy', 'Reduce the coins inside buy'),
    ok: L3("Ajoyib! 100, 50, 0!", 'Класс! 100, 50, 0!', 'Awesome! 100, 50, 0!'),
    hints: [
      L3("Holatni faqat set funksiyasi o'zgartiradi.", 'Состояние меняет только функция set.', 'Only the set function changes the state.'),
      L3("setCoins, qavsda coins minus 50.", 'setCoins, в скобках coins минус 50.', 'setCoins, with coins minus 50 in brackets.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    assign: L3("Bosganda qizil yozuv: coins'ni teng belgisi bilan o'zgartirib bo'lmaydi. Buning uchun setCoins bor.", 'При нажатии красная строка: coins нельзя менять знаком равно. Для этого есть setCoins.', 'A red line on click: you can’t change coins with an equals sign. That’s what setCoins is for.'),
    stuck: L3("Bosildi, lekin sahifada 100: holat o'zgarmadi. Hisobni setCoins ichiga yozing.", 'Нажали, но на странице 100: состояние не изменилось. Напиши расчёт внутри setCoins.', 'It was clicked, but the page shows 100: the state didn’t change. Put the calculation inside setCoins.'),
    fixed: L3("Ikki bosishda ham 50: son qo'lda yozilgan. Joriy tangalardan ayiring: coins minus 50.", 'После двух нажатий тоже 50: число вписано руками. Вычитай из текущих монет: coins минус 50.', 'Still 50 after two clicks: the number is typed by hand. Subtract from the current coins: coins minus 50.'),
    dir: L3("Tanga ko'paydi! Xarid qilganda tanga kamayadi: minus.", 'Монет стало больше! При покупке монеты уменьшаются: минус.', 'The coins went up! Buying should take coins away: minus.'),
    drill: L3("bonus tugmasi 10 tanga qo'shsin", 'пусть кнопка бонуса добавляет 10 монет', 'let the bonus button add 10 coins'),
    drillNo: L3("Hali emas: setCoins, qavsda coins plus 10.", 'Пока нет: setCoins, в скобках coins плюс 10.', 'Not yet: setCoins with coins plus 10 in brackets.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Tangalar ishlayapti! Bu yerda yoqtirish tugmasi bor, lekin sahifa oppoq. Ikki joyda adashibman. Tuzating: uch bosishda 3 chiqsin.",
      'Монеты работают! Здесь кнопка лайка, но страница белая. Я ошибся в двух местах. Почини: после трёх нажатий должно быть 3.',
      'The coins work! Here’s a like button, but the page is white. I made two mistakes. Fix them so three clicks show 3.'),
    ask: L3("Yoqtirish tugmasini tuzating", 'Почини кнопку лайка', 'Fix the like button'),
    ok: L3("A'lo! Uch bosish, uch yoqtirish!", 'Супер! Три нажатия — три лайка!', 'Super! Three clicks, three likes!'),
    hints: [
      L3("Konsol useState'ni topmayapti. likes++ esa holatni o'zgartira oladimi?", 'Консоль не находит useState. А может ли likes++ менять состояние?', 'The console can’t find useState. And can likes++ change the state?'),
      L3("Tepaga import qatori, addLike ichida setLikes, qavsda likes plus 1.", 'Сверху строка import, в addLike — setLikes, в скобках likes плюс 1.', 'An import line at the top, and setLikes with likes plus 1 inside addLike.'),
      L3("Namunada ikkala joy.", 'В образце оба места.', 'The example shows both places.')
    ],
    plus: L3("Sahifa ochildi, lekin bosganda qizil yozuv: likes++ holatni o'zgartira olmaydi. setLikes ishlating.", 'Страница открылась, но при нажатии красная строка: likes++ не может менять состояние. Используй setLikes.', 'The page opened, but clicking gives a red line: likes++ can’t change the state. Use setLikes.'),
    drill: L3("bu yerda har bosishda bir xil son", 'здесь при каждом нажатии одно и то же число', 'here every click gives the same number'),
    drillNo: L3("Hali emas: joriy likes'ga 1 qo'shing.", 'Пока нет: прибавь 1 к текущему likes.', 'Not yet: add 1 to the current likes.')
  },
  t4: {
    eyebrow: L3("Hisoblagich", 'Счётчик', 'Counter'),
    say: L3("Hammasi ishlayapti! Endi o'z hisoblagichingizni yasang: masalan sakrashlar soni. Boshida 0, yozuvi +1 bo'lgan tugma har bosishda bittaga oshirsin. Oyna uch marta bosadi.",
      'Всё работает! Теперь сделай свой счётчик: например, число прыжков. Сначала 0, кнопка с надписью +1 прибавляет по одному. Окно нажмёт три раза.',
      'Everything works! Now build your own counter, for example a jump count. It starts at 0, and a button labelled +1 adds one each time. The window will click three times.'),
    ask: L3("O'z hisoblagichingizni yasang", 'Сделай свой счётчик', 'Build your own counter'),
    ok: L3("Tabriklayman! Hisoblagichingiz sanayapti!", 'Поздравляю! Твой счётчик считает!', 'Congratulations! Your counter counts!'),
    hints: [
      L3("Uch qism: useState(0), son ko'rinadigan teg, +1 tugmasi.", 'Три части: useState(0), тег с числом, кнопка +1.', 'Three parts: useState(0), a tag showing the number, a +1 button.'),
      L3("Tugmada strelka va set funksiyasi: joriy son plus 1.", 'На кнопке стрелка и функция set: текущее число плюс 1.', 'The button gets an arrow and the set function: the current number plus 1.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noState: L3("useState yo'q: oddiy quti sahifani o'zgartirmaydi.", 'Нет useState: обычная коробка страницу не меняет.', 'There’s no useState: a plain box doesn’t change the page.'),
    button: L3("Oyna +1 tugmasini topmadi: tugma yozuvi aynan +1 bo'lsin.", 'Окно не нашло кнопку +1: надпись на кнопке должна быть ровно +1.', 'The window couldn’t find the +1 button: the button label must be exactly +1.'),
    start: L3("Boshida sahifada 0 ko'rinmayapti: useState(0) va sonni sahifaga chiqaring.", 'В начале на странице не видно 0: useState(0) и выведи число на страницу.', 'At the start the page doesn’t show 0: use useState(0) and show the number on the page.'),
    stuck: L3("Uch bosishda 3 chiqmadi: son o'smayapti. Joriy songa 1 qo'shing.", 'После трёх нажатий не 3: число не растёт. Прибавляй 1 к текущему.', 'Three clicks didn’t give 3: the number isn’t growing. Add 1 to the current value.'),
    step: L3("Son o'sdi, lekin har bosishda bittadan emas: plus 1.", 'Число растёт, но не по одному за нажатие: плюс 1.', 'The number grows, but not by one per click: plus 1.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Hisoblagichingiz ishlayapti!", 'Твой счётчик работает!', 'Your counter works!') },
      { k: 'a', text: L3("useState qiymat va set funksiyasini beradi.", 'useState даёт значение и функцию set.', 'useState gives a value and a set function.') },
      { k: 'b', text: L3("Holat faqat set bilan o'zgaradi.", 'Состояние меняют только через set.', 'State changes only through set.') },
      { k: 'c', text: L3("set chaqirilsa, React sahifani qayta chizadi.", 'Когда вызван set, React перерисовывает страницу.', 'When set is called, React redraws the page.') },
      { k: null, text: L3("Keyingi darsda bir nechta holat bilan ishlaymiz. Ko'rishguncha!", 'На следующем уроке поработаем с несколькими состояниями. До встречи!', 'Next lesson we’ll work with several states. See you!') }
    ],
    roles: {
      a: L3("useState(0)", 'useState(0)', 'useState(0)'),
      b: L3("setJumps(jumps + 1)", 'setJumps(jumps + 1)', 'setJumps(jumps + 1)'),
      c: L3("qayta chizish", 'перерисовка', 'redraw')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
