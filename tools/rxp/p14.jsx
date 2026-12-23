// =============================================================================
// ===== ПРАКТИКА 14 · «Qahramon profili» · к теме 14 «useState — часть 2» =====
// ЗАМЫСЕЛ (21.12.2026). Бонус Коди пишет setCoins(coins + 10) два раза — окно жмёт «Bonus», а монет 110, не 120.
// Ученик: начальное значение-текст "Kodi" (рамка) → переключатель !shield (рамка; Components показывает State) →
// почини: два set от старого значения и useState("100") → свой профиль: три состояния (текст, число, boolean), бонус
// функцией в set и переключатель (окно жмёт кнопки, проверка — по State).
// =============================================================================
const META = {
  lessonId: 'react-13p-usestate-2',
  module: 'react-m3',
  lessonTitle: { uz: "14-amaliyot. Qahramon profili", ru: 'Практика 14. Профиль героя', en: 'Practice 14. Hero profile' }
};
const P14 = {
  coins: L3("Tanga", 'Монеты', 'Coins'),
  lives: L3("Jon", 'Жизни', 'Lives'),
  shield: L3("Qalqon", 'Щит', 'Shield'),
  hit: L3("Zarba", 'Удар', 'Hit')
};
const IU14 = rpImp('{ useState }', 'react');
const A14 = (decl, tags) => rpApp({ imports: [IU14], decl, body: tags }).join('\n');

const PR = {
  file: 'App.jsx',
  comps: true,
  next: L3("Shartli ko'rsatish", 'Условный рендеринг', 'Conditional rendering'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Matn", 'Текст', 'Text') },
    { ico: 'star', c: '#F59E0B', name: L3("Almashtirgich", 'Переключатель', 'Toggle') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Profil", 'Профиль', 'Profile') }
  ],
  hook: { code: (pk) => rpApp({ imports: [IU14], decl: ['const [coins, setCoins] = useState(100);', '', 'function bonus() {', '  setCoins(coins + 10);', '  setCoins(coins + 10);', '}', ''], body: ['<p>' + pk(P14.coins) + ': {coins}</p>', '<button onClick={bonus}>Bonus</button>'] }), acts: ['B:Bonus'], okHook: true },
  own: (pk) => ({ pre: [IU14, '', 'function App() {'], post: ['}', '', RP_ED + 'App;'], acts: ['B:Bonus', 'B:Bonus', 'B:' + pk(P14.shield)] }),
  ownDefault: (pk) => ['  const [name, setName] = useState("Kodi");', '  const [coins, setCoins] = useState(100);', '  const [shield, setShield] = useState(false);', '', '  return (', '    <div>', '      <h2>{name}</h2>', '      <p>' + pk(P14.coins) + ': {coins}</p>', '      <button onClick={() => setCoins((c) => c + 15)}>Bonus</button>', '      <button onClick={() => setShield(!shield)}>' + pk(P14.shield) + '</button>', '    </div>', '  );'].join('\n'),
  tasks: [
    // З1 · начальное значение-текст.
    (pk) => {
      const code = (v) => A14(['const [name, setName] = useState(' + v + ');', ''], ['<h2>{name}</h2>']);
      return rpTask(1, {
        kind: 'slot-state-string', code0: code(''), answer: code('"Kodi"'), ph: L3("qiymat", 'значение', 'value'), acts: [],
        goal: (R) => (R.clean && R.texts('h2')[0] === 'Kodi' ? null : false),
        why: (R) => (R.ok && R.texts('h2')[0] && R.texts('h2')[0].toLowerCase() === 'kodi' ? C.t1.caseName : null),
        probe: [['Kodi', 'FB.notDefined'], ['"kodi"', 'caseName'], ["'Kodi'", null]],
        sample: ['const [name, setName] = useState("Kodi");'],
        drill: (() => {
          const dc = (v) => A14(['const [lives, setLives] = useState(' + v + ');', ''], ['<p>' + pk(P14.lives) + ': {lives}</p>']);
          return { code0: dc(''), answer: dc('3'), acts: [], goal: (R) => (R.clean && R.st(0) === 3 ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · переключатель !shield.
    (pk) => {
      const code = (v) => A14(['const [shield, setShield] = useState(false);', ''], ['<button onClick={() => setShield(' + v + ')}>' + pk(P14.shield) + '</button>']);
      const one = ['B:' + pk(P14.shield)];
      return rpTask(2, {
        kind: 'slot-toggle', code0: code(''), answer: code('!shield'), ph: L3("yangi qiymat", 'новое значение', 'new value'), acts: one.concat(one),
        goal: (R) => (R.clean && R.act(one).st(0) === true && R.st(0) === false && R.act(one.concat(one, one)).st(0) === true ? null : false),
        why: (R) => {
          if (!R.ok || R.errs.length) return null;
          const a = R.act(one).st(0);
          if (a === false) return C.t2.stuck;
          if (a === true && R.st(0) === true) return C.t2.once;
          if (typeof a !== 'boolean') return C.t2.notBool;
          return null;
        },
        probe: [['shield', 'stuck'], ['true', 'once'], ['!Shield', 'FB.notDefined'], ['"true"', 'notBool']],
        sample: ['setShield(!shield)'],
        drill: (() => {
          const dc = (v) => A14(['const [shield, setShield] = useState(' + v + ');', ''], ['<button onClick={() => setShield(!shield)}>' + pk(P14.shield) + '</button>']);
          return { code0: dc(''), answer: dc('false'), acts: [], goal: (R) => (R.clean && R.st(0) === false ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: два set от старого значения и useState("100").
    (pk) => {
      const b = (start, l) => A14(['const [coins, setCoins] = useState(' + start + ');', '', 'function bonus() {', '  ' + l + ';', '  ' + l + ';', '}', ''], ['<p>' + pk(P14.coins) + ': {coins}</p>', '<button onClick={bonus}>Bonus</button>']);
      return rpTask(3, {
        kind: 'fix-updates', show0: true, acts: ['B:Bonus'], code0: b('"100"', 'setCoins(coins + 10)'), answer: b('100', 'setCoins((c) => c + 10)'),
        goal: (R) => (R.clean && R.st(0) === 120 ? null : false),
        why: (R) => {
          if (!R.ok) return null;
          const v = R.st(0);
          if (typeof v === 'string') return C.t3.str;
          if (v === 110) return C.t3.old;
          return null;
        },
        probe: [[b('"100"', 'setCoins((c) => c + 10)'), 'str'], [b('100', 'setCoins(coins + 10)'), 'old']],
        sample: ['const [coins, setCoins] = useState(100);', '…', '  setCoins((c) => c + 10);', '  setCoins((c) => c + 10);'],
        drill: (() => {
          const d = (l) => A14(['const [lives, setLives] = useState(3);', '', 'function hit() {', '  ' + l + ';', '  ' + l + ';', '}', ''], ['<p>' + pk(P14.lives) + ': {lives}</p>', '<button onClick={hit}>' + pk(P14.hit) + '</button>']);
          return { show0: true, acts: ['B:' + pk(P14.hit)], code0: d('setLives(lives - 1)'), answer: d('setLives((l) => l - 1)'), goal: (R) => (R.clean && R.st(0) === 1 ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой профиль: текст, число, boolean.
    (pk, store) => {
      const own = PR.own(pk);
      const S = (R, acts) => (R.ok ? R.act(acts).states() : {});
      const vals = (o) => Object.keys(o).map((k) => [k, o[k]]);
      const checks = (R) => {
        const s0 = S(R, []), s2 = S(R, ['B:Bonus', 'B:Bonus']), s3 = S(R, ['B:' + pk(P14.shield)]), s4 = S(R, ['B:' + pk(P14.shield), 'B:' + pk(P14.shield)]);
        return {
          str: vals(s0).some(([, v]) => typeof v === 'string' && v.trim()),
          num: vals(s0).some(([k, v]) => typeof v === 'number' && s2[k] === v + 30),
          numAny: vals(s0).some(([, v]) => typeof v === 'number'),
          bool: vals(s0).some(([k, v]) => typeof v === 'boolean' && s3[k] === !v && s4[k] === v),
          boolAny: vals(s0).some(([, v]) => typeof v === 'boolean')
        };
      };
      return rpTask(4, {
        kind: 'own-profile', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts,
        list: [
          { t: L3("matn holati", 'состояние-текст', 'a text state'), ok: (R) => R.ok && checks(R).str },
          { t: L3("Bonus 15 qo'shadi", 'Bonus добавляет 15', 'Bonus adds 15'), ok: (R) => R.ok && checks(R).num },
          { t: L3("qalqon almashadi", 'щит переключается', 'the shield toggles'), ok: (R) => R.ok && checks(R).bool },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (R.miss.length) return C.t4.buttons;
          const k = checks(R);
          if (!k.str) return C.t4.str;
          if (!k.num) return k.numAny ? C.t4.bonus : C.t4.noNum;
          if (!k.bool) return k.boolAny ? C.t4.stuck : C.t4.noBool;
          return R.clean ? null : false;
        },
        probe: [[PR.ownDefault(pk).replace('(c) => c + 15', 'coins + 15'), null], [PR.ownDefault(pk).replace('setCoins((c) => c + 15)', 'setCoins(coins + 10)'), 'bonus'],
          [PR.ownDefault(pk).replace('setShield(!shield)', 'setShield(true)'), 'stuck'], [PR.ownDefault(pk).replace('useState("Kodi")', 'useState(1)'), 'str']],
        sample: ['  const [name, setName] = useState("…");', '  const [coins, setCoins] = useState(100);', '  const [shield, setShield] = useState(false);', '', '  return (', '    <div>', '      <h2>{name}</h2>', '      <p>…: {coins}</p>', '      <button onClick={() => setCoins((c) => c + 15)}>Bonus</button>', '      <button onClick={() => setShield(!shield)}>…</button>', '    </div>', '  );'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Holatlar", 'Состояния', 'States'),
    say: L3("Salom! Bonus tugmasi ikki marta 10 tanga qo'shadi: setCoins ikki qator. Demak, bir bosishda 120 bo'ladi. Ishga tushiring, oyna bosadi!",
      'Привет! Кнопка Bonus дважды прибавляет 10 монет: setCoins в двух строках. Значит, за одно нажатие будет 120. Запусти, окно нажмёт!',
      'Hi! The Bonus button adds 10 coins twice: setCoins on two lines. So one click should give 120. Run it, the window will click!'),
    broke: L3("Qiziq, 120 emas, 110!", 'Странно, не 120, а 110!', 'Strange, it’s 110, not 120!'),
    done: L3("Tushundim: ikkala set ham eski coins'dan, ya'ni 100 dan hisoblayapti. Ketma-ket o'zgartirish uchun set'ga funksiya beriladi: c'dan c plus 10. Holat matn ham, son ham, boolean ham bo'ladi. To'rtta topshiriq bor.",
      'Понял: оба set считают от старого coins, то есть от 100. Чтобы менять подряд, в set передают функцию: из c в c плюс 10. А состояние бывает текстом, числом и boolean. Впереди четыре задания.',
      'Got it: both set calls count from the old coins, that is, from 100. To change it step by step, you pass set a function: from c to c plus 10. And state can be text, a number or a boolean. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Bir nechta holat bilan ishlaymiz", 'Работаем с несколькими состояниями', 'Let’s work with several states')
  },
  t1: {
    eyebrow: L3("Matn", 'Текст', 'Text'),
    say: L3("Ketdik! Qahramon ismi holatda saqlanadi. useState qavsiga boshlang'ich ismni yozing: Kodi.",
      'Поехали! Имя героя хранится в состоянии. Впиши в скобки useState начальное имя: Kodi.',
      'Off we go! The hero’s name is kept in state. Type the starting name in the useState brackets: Kodi.'),
    ask: L3("Boshlang'ich ismni yozing", 'Впиши начальное имя', 'Type the starting name'),
    ok: L3("Mana bu ish! Holatda matn!", 'Вот это да! В состоянии текст!', 'That’s it! Text in the state!'),
    hints: [
      L3("Matn qanday yoziladi?", 'Как записывают текст?', 'How is text written?'),
      L3("Qo'shtirnoq ichida Kodi.", 'Kodi в кавычках.', 'Kodi in quotes.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    caseName: L3("Ism chiqdi, lekin harflari boshqa: Kodi katta K bilan.", 'Имя вышло, но буквы не те: Kodi с большой K.', 'The name appeared, but the letters differ: Kodi with a capital K.'),
    drill: L3("jonlar soni 3 dan boshlansin", 'пусть жизней будет 3 с начала', 'let the lives start at 3'),
    drillNo: L3("Hali emas: useState qavsida son 3, qo'shtirnoqsiz.", 'Пока нет: в скобках useState число 3 без кавычек.', 'Not yet: the number 3 in the useState brackets, no quotes.')
  },
  t2: {
    eyebrow: L3("Almashtirgich", 'Переключатель', 'Toggle'),
    say: L3("Matn ishladi! Qalqon holati false yoki true. Tugma har bosishda uni teskarisiga almashtirsin. Oyna ikki marta bosadi, Components'da State'ni kuzating.",
      'Текст работает! Состояние щита — false или true. Пусть кнопка при каждом нажатии меняет его на противоположное. Окно нажмёт два раза, следи за State в Components.',
      'The text works! The shield state is false or true. Let the button flip it to the opposite on every click. The window clicks twice; watch State in Components.'),
    ask: L3("setShield'ga yangi qiymatni yozing", 'Впиши новое значение в setShield', 'Type the new value in setShield'),
    ok: L3("Ishladi! false, true, false!", 'Получилось! false, true, false!', 'It worked! false, true, false!'),
    hints: [
      L3("Teskari qiymat qaysi belgi bilan olinadi?", 'Каким знаком берут противоположное значение?', 'Which sign gives the opposite value?'),
      L3("Undov belgisi va shield.", 'Восклицательный знак и shield.', 'An exclamation mark and shield.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    stuck: L3("Bosildi, lekin qalqon o'zgarmadi: shield'ni o'zini berdingiz. Teskarisini bering.", 'Нажали, а щит не изменился: передан сам shield. Передай противоположное.', 'It was clicked, but the shield didn’t change: you passed shield itself. Pass its opposite.'),
    once: L3("Bir marta true bo'ldi va shunday qoldi. Har bosishda almashsin.", 'Один раз стал true и так и остался. Пусть меняется при каждом нажатии.', 'It became true once and stayed. Let it flip on every click.'),
    notBool: L3("State'da qo'shtirnoqli matn: true va false qo'shtirnoqsiz yoziladi.", 'В State текст в кавычках: true и false пишут без кавычек.', 'State shows quoted text: true and false are written without quotes.'),
    drill: L3("qalqon boshida false bo'lsin", 'пусть щит в начале будет false', 'let the shield start as false'),
    drillNo: L3("Hali emas: false, qo'shtirnoqsiz.", 'Пока нет: false без кавычек.', 'Not yet: false without quotes.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Qalqon ishlayapti! Endi boshdagi bonusni tuzatamiz: bir bosishda 120 bo'lsin. Lekin bu yerda yana bitta muammo yashiringan. Ikkala joyni tuzating.",
      'Щит работает! Теперь починим бонус из начала: за одно нажатие должно быть 120. Но здесь спряталась ещё одна ошибка. Почини оба места.',
      'The shield works! Now let’s fix the bonus from the start: one click should give 120. But another mistake is hiding here. Fix both places.'),
    ask: L3("Bonusni tuzating: bir bosishda 120", 'Почини бонус: за нажатие 120', 'Fix the bonus: 120 per click'),
    ok: L3("Zo'r chiqdi! 100, keyin 120!", 'Красота! 100, потом 120!', 'Looking good! 100, then 120!'),
    hints: [
      L3("Boshlang'ich 100 qanday yozilgan? Ikki set esa qaysi qiymatdan hisoblayapti?", 'Как записано начальное 100? А от какого значения считают два set?', 'How is the starting 100 written? And which value do the two set calls count from?'),
      L3("100 qo'shtirnoqsiz. Har set'ga funksiya: c'dan c plus 10.", '100 без кавычек. В каждый set — функцию: из c в c плюс 10.', '100 without quotes. Each set gets a function: from c to c plus 10.'),
      L3("Namunada ikkala joy.", 'В образце оба места.', 'The example shows both places.')
    ],
    str: L3("Tanga matn bo'lib qoldi: raqamlar yopishib ketdi. 100 ni qo'shtirnoqsiz yozing.", 'Монеты стали текстом: цифры склеились. Напиши 100 без кавычек.', 'The coins turned into text: the digits got glued. Write 100 without quotes.'),
    old: L3("110 chiqdi: ikkala set eski coins'dan hisoblayapti. set'ga funksiya bering: c'dan c plus 10.", 'Вышло 110: оба set считают от старого coins. Передай в set функцию: из c в c плюс 10.', 'It shows 110: both set calls count from the old coins. Pass set a function: from c to c plus 10.'),
    drill: L3("zarba ikki jon olsin: 3 dan 1 ga", 'пусть удар забирает две жизни: из 3 в 1', 'let a hit take two lives: from 3 to 1'),
    drillNo: L3("Hali emas: setLives'ga funksiya, l'dan l minus 1.", 'Пока нет: в setLives функцию, из l в l минус 1.', 'Not yet: give setLives a function, from l to l minus 1.')
  },
  t4: {
    eyebrow: L3("Profil", 'Профиль', 'Profile'),
    say: L3("Oxirgi topshiriq! Endi o'z profilingizni yasang. Uch holat: ism matn, tanga son, qalqon boolean. Bonus tugmasi funksiya bilan 15 qo'shsin, qalqon tugmasi esa almashtirsin. Oyna Bonusni ikki marta, qalqonni bir marta bosadi.",
      'Последнее задание! Теперь сделай свой профиль. Три состояния: имя — текст, монеты — число, щит — boolean. Кнопка Bonus прибавляет 15 через функцию, кнопка щита переключает. Окно нажмёт Bonus два раза и щит один раз.',
      'The last task! Now build your own profile. Three states: the name is text, the coins a number, the shield a boolean. The Bonus button adds 15 with a function, and the shield button toggles. The window clicks Bonus twice and the shield once.'),
    ask: L3("O'z profilingizni yasang", 'Сделай свой профиль', 'Build your own profile'),
    ok: L3("Ofarin! Profilingiz jonli!", 'Браво! Твой профиль живой!', 'Bravo! Your profile is alive!'),
    hints: [
      L3("Uch useState qatori, keyin ism, tanga va ikki tugma. Tugma yozuvlari: Bonus va qalqon so'zi.", 'Три строки useState, потом имя, монеты и две кнопки. Надписи кнопок: Bonus и слово щита.', 'Three useState lines, then the name, the coins and two buttons. Button labels: Bonus and the shield word.'),
      L3("Bonus: setCoins'ga c'dan c plus 15. Qalqon: setShield'ga undov belgisi va shield.", 'Bonus: в setCoins из c в c плюс 15. Щит: в setShield восклицательный знак и shield.', 'Bonus: setCoins from c to c plus 15. Shield: setShield with an exclamation mark and shield.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    buttons: L3("Oyna tugmani topmadi: yozuvlari Bonus va qalqon so'zi bo'lgan ikki tugma kerak.", 'Окно не нашло кнопку: нужны две кнопки с надписями Bonus и словом щита.', 'The window couldn’t find a button: you need two buttons labelled Bonus and the shield word.'),
    str: L3("Matn holati yo'q: ism useState'ga qo'shtirnoqda berilsin.", 'Нет состояния-текста: передай имя в useState в кавычках.', 'There’s no text state: pass the name to useState in quotes.'),
    noNum: L3("Son holati yo'q: tangalar useState'ga son bilan berilsin.", 'Нет состояния-числа: передай монеты в useState числом.', 'There’s no number state: pass the coins to useState as a number.'),
    bonus: L3("Ikki bosishda tanga 30 ga oshmadi: Bonus 15 qo'shsin.", 'После двух нажатий монеты не выросли на 30: пусть Bonus прибавляет 15.', 'After two clicks the coins didn’t grow by 30: let Bonus add 15.'),
    noBool: L3("Boolean holati yo'q: qalqon false yoki true bilan boshlansin.", 'Нет состояния boolean: пусть щит начинается с false или true.', 'There’s no boolean state: let the shield start with false or true.'),
    stuck: L3("Qalqon bosildi, lekin almashmadi: setShield'ga undov belgisi va shield bering.", 'Щит нажали, а он не переключился: передай в setShield восклицательный знак и shield.', 'The shield was clicked but didn’t flip: give setShield an exclamation mark and shield.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Profilingiz tayyor!", 'Твой профиль готов!', 'Your profile is ready!') },
      { k: 'a', text: L3("Holat matn, son yoki boolean bo'ladi.", 'Состояние бывает текстом, числом или boolean.', 'State can be text, a number or a boolean.') },
      { k: 'b', text: L3("Undov belgisi true va false'ni almashtiradi.", 'Восклицательный знак меняет true и false местами.', 'An exclamation mark swaps true and false.') },
      { k: 'c', text: L3("Ketma-ket o'zgartirishda set'ga funksiya beramiz.", 'Чтобы менять подряд, передаём в set функцию.', 'To change step by step, we pass set a function.') },
      { k: null, text: L3("Keyingi darsda sahifa shartga qarab o'zgaradi. Ko'rishguncha!", 'На следующем уроке страница будет меняться по условию. До встречи!', 'Next lesson the page will change depending on a condition. See you!') }
    ],
    roles: {
      a: L3("\"Kodi\" · 100 · false", '"Kodi" · 100 · false', '"Kodi" · 100 · false'),
      b: L3("!shield", '!shield', '!shield'),
      c: L3("(c) => c + 15", '(c) => c + 15', '(c) => c + 15')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
