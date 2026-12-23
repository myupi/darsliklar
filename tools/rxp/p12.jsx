// =============================================================================
// ===== ПРАКТИКА 12 · «Jonli tugmalar» · к теме 12 «События» =====
// ЗАМЫСЕЛ (21.12.2026). Коди пишет onClick={buy()} — «Sotib olindi!» в консоли уже при открытии, а нажатия молчат.
// Ученик: имя события onClick (рамка; onclick, click — свои ошибки) → имя функции без скобок (рамка; buy() — своя
// причина) → почини: вызов при отрисовке и onclick у кнопок с вещами (стрелки) → свои две кнопки приветствия: функция
// по имени и стрелка с аргументом (окно само нажимает обе).
// =============================================================================
const META = {
  lessonId: 'react-11p-sobytiya',
  module: 'react-m3',
  lessonTitle: { uz: "12-amaliyot. Jonli tugmalar", ru: 'Практика 12. Живые кнопки', en: 'Practice 12. Live buttons' }
};
const P12 = {
  bought: L3("Sotib olindi!", 'Куплено!', 'Bought!'),
  sword: L3("Qilich", 'Меч', 'Sword'),
  shield: L3("Qalqon", 'Щит', 'Shield'),
  key: L3("Kalit", 'Ключ', 'Key'),
  sword2: L3("qilich", 'меч', 'sword'),
  shield2: L3("qalqon", 'щит', 'shield'),
  key2: L3("kalit", 'ключ', 'key'),
  hi: L3("Salom", 'Привет', 'Hello'),
  hiAll: L3("Salom hammaga!", 'Привет всем!', 'Hello everyone!'),
  hiKodi: L3("Salom, Kodi!", 'Привет, Kodi!', 'Hello, Kodi!')
};
const A12 = (decl, tags) => rpApp({ decl, body: tags }).join('\n');
const BUY12 = (pk) => ['function buy() {', '  console.log("' + pk(P12.bought) + '");', '}', ''];
const BUYI12 = ['function buy(item) {', '  console.log(item);', '}', ''];
const nLog = (R, s) => R.logs.filter((l) => rpNorm(l) === rpNorm(s)).length;

const PR = {
  dev: true,   // консоль — сам результат темы: видна всегда
  file: 'App.jsx',
  next: L3("useState: 1-qism", 'useState — часть 1', 'useState, part 1'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("Hodisa", 'Событие', 'Event') },
    { ico: 'star', c: '#F59E0B', name: L3("Funksiya", 'Функция', 'Function') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Salomlashish", 'Приветствие', 'Greeting') }
  ],
  hook: { code: (pk) => rpApp({ decl: BUY12(pk), body: ['<button onClick={buy()}>' + pk(P12.sword) + '</button>'] }), acts: [], okHook: true },
  own: (pk) => ({ pre: ['function App() {'], post: ['}', '', RP_ED + 'App;'], acts: ['B:' + pk(P12.hi), 'B:Kodi'] }),
  ownDefault: (pk) => ['  function hello() {', '    console.log("' + pk(P12.hiAll) + '");', '  }', '', '  function greet(name) {', '    console.log("' + pk(P12.hi) + ', " + name + "!");', '  }', '', '  return (', '    <div>', '      <button onClick={hello}>' + pk(P12.hi) + '</button>', '      <button onClick={() => greet("Kodi")}>Kodi</button>', '    </div>', '  );'].join('\n'),
  tasks: [
    // З1 · имя события onClick.
    (pk) => {
      const code = (v) => A12(BUY12(pk), ['<button ' + v + '={buy}>' + pk(P12.sword) + '</button>']);
      return rpTask(1, {
        kind: 'slot-event-name', code0: code(''), answer: code('onClick'), ph: L3("hodisa", 'событие', 'event'), acts: ['B:' + pk(P12.sword), 'B:' + pk(P12.sword)],
        goal: (R) => (R.clean && nLog(R, pk(P12.bought)) === 2 && R.act([]).logs.length === 0 ? null : false),
        probe: [['onclick', 'FB.eventName'], ['click', 'FB.eventName'], ['OnClick', 'FB.eventName']],
        sample: ['<button onClick={buy}>…</button>'],
        drill: (() => {
          const dc = (v) => A12(BUY12(pk), ['<button ' + v + '>' + pk(P12.shield) + '</button>']);
          return { code0: dc(''), answer: dc('onClick={buy}'), acts: ['B:' + pk(P12.shield)], goal: (R) => (R.clean && nLog(R, pk(P12.bought)) === 1 && R.act([]).logs.length === 0 ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · имя функции без скобок.
    (pk) => {
      const code = (v) => A12(BUY12(pk), ['<button onClick={' + v + '}>' + pk(P12.sword) + '</button>']);
      return rpTask(2, {
        kind: 'slot-handler', code0: code(''), answer: code('buy'), ph: L3("funksiya", 'функция', 'function'), acts: ['B:' + pk(P12.sword)],
        goal: (R) => (R.clean && nLog(R, pk(P12.bought)) === 1 && R.act([]).logs.length === 0 ? null : false),
        why: (R) => {
          if (R.ok && R.act([]).logs.length) return C.t2.called;
          if (R.ok && !R.logs.length && !R.warns.length) return C.t2.silent;
          return null;
        },
        probe: [['buy()', 'called'], ['byu', 'FB.notDefined'], ['() => buy', 'silent']],
        sample: ['<button onClick={buy}>…</button>'],
        drill: (() => {
          const dc = (v) => A12(BUYI12, ['<button onClick={() => ' + v + '}>' + pk(P12.key) + '</button>']);
          return { code0: dc(''), answer: dc('buy("' + pk(P12.key2) + '")'), acts: ['B:' + pk(P12.key)], goal: (R) => (R.clean && nLog(R, pk(P12.key2)) === 1 && R.act([]).logs.length === 0 ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: вызов при отрисовке и onclick у кнопок с вещами.
    (pk) => {
      const b = (a2, a3) => A12(BUYI12, ['<button onClick={() => buy("' + pk(P12.sword2) + '")}>' + pk(P12.sword) + '</button>', '<button ' + a2 + '>' + pk(P12.shield) + '</button>', '<button ' + a3 + '>' + pk(P12.key) + '</button>']);
      const s2 = 'onClick={buy("' + pk(P12.shield2) + '")}', s2ok = 'onClick={() => buy("' + pk(P12.shield2) + '")}';
      const s3 = 'onclick={() => buy("' + pk(P12.key2) + '")}', s3ok = 'onClick={() => buy("' + pk(P12.key2) + '")}';
      const acts = ['B:' + pk(P12.sword), 'B:' + pk(P12.shield), 'B:' + pk(P12.key)];
      return rpTask(3, {
        kind: 'fix-events', show0: true, acts, code0: b(s2, s3), answer: b(s2ok, s3ok),
        goal: (R) => (R.clean && R.logs.map(rpNorm).join(',') === [P12.sword2, P12.shield2, P12.key2].map((x) => rpNorm(pk(x))).join(',') ? null : false),
        why: (R) => (R.ok && R.act([]).logs.length ? C.t3.called : null),
        probe: [[b(s2, s3ok), 'called'], [b(s2ok, s3), 'FB.eventName']],
        sample: ['<button onClick={() => buy("…")}>…</button>'],
        drill: (() => {
          const d = (x) => A12(BUY12(pk), ['<button onClick=' + x + '>' + pk(P12.sword) + '</button>']);
          return { show0: true, acts: ['B:' + pk(P12.sword)], code0: d('"buy"'), answer: d('{buy}'), goal: (R) => (R.clean && nLog(R, pk(P12.bought)) === 1 ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свои две кнопки приветствия.
    (pk, store) => {
      const own = PR.own(pk);
      return rpTask(4, {
        kind: 'own-greeting', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts,
        list: [
          { t: L3("ikkita tugma", 'две кнопки', 'two buttons'), ok: (R) => R.n('button') >= 2 },
          { t: L3("ochilganda jim", 'при открытии тихо', 'quiet on opening'), ok: (R) => R.ok && R.act([]).logs.length === 0 },
          { t: L3("har tugma o'z gapi", 'у кнопок свои строки', 'each button, its line'), ok: (R) => R.ok && R.logs.length === 2 && new Set(R.logs).size === 2 },
          { t: L3("Kodi tugmasida Kodi", 'у кнопки Kodi — Kodi', 'Kodi button says Kodi'), ok: (R) => R.ok && /Kodi/.test(R.logs[1] || '') }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (R.miss.length) return C.t4.buttons;
          if (R.act([]).logs.length) return C.t4.early;
          if (R.logs.length < 2) return C.t4.silent;
          if (new Set(R.logs).size < 2) return C.t4.same;
          if (!/Kodi/.test(R.logs[1] || '')) return C.t4.kodi;
          return R.clean ? null : false;
        },
        probe: [['  return <button>Kodi</button>;', 'buttons'], ['  function hello() {\n    console.log("Hi");\n  }\n\n  return (\n    <div>\n      <button onClick={hello()}>' + pk(P12.hi) + '</button>\n      <button onClick={hello}>Kodi</button>\n    </div>\n  );', 'early'],
          ['  function hello() {\n    console.log("Hi");\n  }\n\n  return (\n    <div>\n      <button onClick={hello}>' + pk(P12.hi) + '</button>\n      <button onClick={hello}>Kodi</button>\n    </div>\n  );', 'same']],
        sample: ['  function hello() {', '    console.log("…");', '  }', '', '  function greet(name) {', '    console.log("…, " + name + "!");', '  }', '', '  return (', '    <div>', '      <button onClick={hello}>…</button>', '      <button onClick={() => greet("Kodi")}>Kodi</button>', '    </div>', '  );'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Hodisalar", 'События', 'Events'),
    say: L3("Salom! Do'kon tugmasiga buy funksiyasini ulab qo'ydim: onClick qavsida buy va oddiy qavslar. Ishga tushiring, konsolga qarang!",
      'Привет! Я подключил к кнопке лавки функцию buy: в скобках onClick — buy и круглые скобки. Запусти и посмотри в консоль!',
      'Hi! I hooked the buy function to the shop button: buy with round brackets inside onClick. Run it and watch the console!'),
    broke: L3("Hech kim bosmadi, konsolda esa allaqachon Sotib olindi!", 'Никто не нажимал, а в консоли уже «Куплено!»', 'Nobody clicked, but the console already says “Bought!”'),
    done: L3("Tushundim: buy va qavslar funksiyani shu zahoti chaqiradi, sahifa ochilganda. Tugma uchun esa funksiyaning nomi qavssiz beriladi, React uni bosilganda o'zi chaqiradi. To'rtta topshiriq bor.",
      'Понял: buy со скобками вызывает функцию сразу, при открытии страницы. А кнопке отдают имя функции без скобок, и React сам вызовет её при нажатии. Впереди четыре задания.',
      'Got it: buy with brackets calls the function right away, when the page opens. The button gets the function’s name without brackets, and React calls it on click. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Funksiya bosilganda ishlasin", 'Пусть функция работает при нажатии', 'Let the function run on click')
  },
  t1: {
    eyebrow: L3("Hodisa", 'Событие', 'Event'),
    say: L3("Birinchi topshiriq! Tugmada hodisa nomi yetishmayapti. Bosilganda ishlaydigan hodisani ramkaga yozing. Oyna tugmani ikki marta o'zi bosadi.",
      'Первое задание! У кнопки не хватает имени события. Впиши в рамку событие, которое срабатывает при нажатии. Окно само нажмёт кнопку два раза.',
      'First task! The button is missing the event name. Type the event that fires on click. The window will click the button twice by itself.'),
    ask: L3("Bosish hodisasini yozing", 'Впиши событие нажатия', 'Type the click event'),
    ok: L3("Qoyil! Ikki bosish, ikki yozuv!", 'Здорово! Два нажатия — две строки!', 'Nice! Two clicks, two lines!'),
    hints: [
      L3("React'da hodisa nomi on bilan boshlanadi.", 'В React имя события начинается с on.', 'In React, an event name starts with on.'),
      L3("onClick: C katta harf.", 'onClick: C большая.', 'onClick: a capital C.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    drill: L3("qalqon tugmasiga ham hodisa bering", 'дай событие и кнопке щита', 'give the shield button an event too'),
    drillNo: L3("Hali emas: onClick, teng, qavsda buy.", 'Пока нет: onClick, равно, в скобках buy.', 'Not yet: onClick, equals, buy in braces.')
  },
  t2: {
    eyebrow: L3("Funksiya", 'Функция', 'Function'),
    say: L3("Hodisa ishladi! Endi qavsga qaysi funksiya ishlashini yozing. Diqqat: sahifa ochilganda konsol jim tursin, faqat bosilganda yozsin.",
      'Событие работает! Теперь впиши в скобки, какая функция сработает. Внимание: при открытии страницы консоль должна молчать и писать только при нажатии.',
      'The event works! Now type in the braces which function should run. Careful: the console must stay quiet when the page opens and write only on click.'),
    ask: L3("Qavsga funksiyani yozing", 'Впиши функцию в скобки', 'Type the function in the braces'),
    ok: L3("Gap yo'q! Faqat bosilganda yozdi!", 'Огонь! Пишет только при нажатии!', 'Brilliant! It writes only on click!'),
    hints: [
      L3("Funksiyani chaqirmang, faqat nomini bering.", 'Не вызывай функцию, только дай её имя.', 'Don’t call the function, just give its name.'),
      L3("buy, oddiy qavslarsiz.", 'buy, без круглых скобок.', 'buy, without round brackets.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    called: L3("Konsol sahifa ochilishi bilan yozdi: qavslar funksiyani shu zahoti chaqiradi. Nomini qavssiz bering.", 'Консоль написала сразу при открытии: скобки вызывают функцию сразу. Дай имя без скобок.', 'The console wrote as soon as the page opened: brackets call the function right away. Give the name without brackets.'),
    silent: L3("Bosildi, lekin konsol jim: strelka buy'ni chaqirmayapti. Shunchaki buy deb yozing.", 'Нажали, а консоль молчит: стрелка не вызывает buy. Напиши просто buy.', 'It was clicked, but the console is quiet: the arrow doesn’t call buy. Just write buy.'),
    drill: L3("kalit tugmasi buy'ga kalit so'zini bersin", 'пусть кнопка ключа отдаёт buy слово ключ', 'let the key button pass buy the word key'),
    drillNo: L3("Hali emas: strelkadan keyin buy va qavsda kalit so'zi qo'shtirnoqda.", 'Пока нет: после стрелки buy и в скобках слово ключа в кавычках.', 'Not yet: after the arrow, buy with the key word in quotes in brackets.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Uchta tugma bor, har biri buy'ga o'z narsasini beradi. Lekin konsol ochilganda yozib qo'ydi va bitta tugma umuman ishlamayapti. Ikki joyni tuzating.",
      'Три кнопки, каждая отдаёт buy свою вещь. Но консоль написала при открытии, а одна кнопка вообще не работает. Почини два места.',
      'There are three buttons, each passing its own item to buy. But the console wrote on opening, and one button doesn’t work at all. Fix two places.'),
    ask: L3("Uchala tugmani ishlating", 'Почини все три кнопки', 'Make all three buttons work'),
    ok: L3("Zo'r! Har bir tugma o'z narsasini yozdi!", 'Отлично! Каждая кнопка пишет свою вещь!', 'Great! Each button writes its own item!'),
    hints: [
      L3("Qilich tugmasiga qarang: u qanday yozilgan? Konsol ogohlantirishi esa hodisa nomini aytyapti.", 'Посмотри на кнопку меча: как она записана? А предупреждение в консоли подсказывает имя события.', 'Look at the sword button: how is it written? And the console warning hints at the event name.'),
      L3("Qalqonga ham strelka kerak, kalitda onClick katta C bilan.", 'Щиту тоже нужна стрелка, у ключа onClick с большой C.', 'The shield needs an arrow too, and the key needs onClick with a capital C.'),
      L3("Namunada tugma qatori.", 'В образце строка кнопки.', 'The example shows the button line.')
    ],
    called: L3("Konsol hali ochilganda yozyapti: qavsli chaqiruvni strelka ichiga oling.", 'Консоль всё ещё пишет при открытии: возьми вызов со скобками внутрь стрелки.', 'The console still writes on opening: put the call with brackets inside an arrow.'),
    drill: L3("bu yerda funksiya qo'shtirnoqda berilgan", 'здесь функция передана в кавычках', 'here the function is passed in quotes'),
    drillNo: L3("Hali emas: jingalak qavsda buy.", 'Пока нет: buy в фигурных скобках.', 'Not yet: buy in curly braces.')
  },
  t4: {
    eyebrow: L3("Salomlashish", 'Приветствие', 'Greeting'),
    say: L3("Eng qizig'i qoldi! Endi ikkita tugma yasang. Birinchisi hammaga salom yozadi: funksiya nomi bilan. Ikkinchisi Kodiga salom beradi: strelka va ism bilan. Oyna ikkalasini o'zi bosadi.",
      'Осталось самое интересное! Теперь сделай две кнопки. Первая пишет привет всем: по имени функции. Вторая здоровается с Kodi: стрелкой и именем. Окно само нажмёт обе.',
      'The best part is left! Now make two buttons. The first says hello to everyone, by function name. The second greets Kodi, with an arrow and a name. The window will click both.'),
    ask: L3("Ikki salom tugmasini yasang", 'Сделай две кнопки приветствия', 'Make two greeting buttons'),
    ok: L3("Ura! Tugmalaringiz salomlashyapti!", 'Ура! Твои кнопки здороваются!', 'Hooray! Your buttons say hello!'),
    hints: [
      L3("Ikki funksiya va ikki tugma. Birinchi tugma yozuvi salom so'zi, ikkinchisi Kodi.", 'Две функции и две кнопки. На первой кнопке слово привета, на второй — Kodi.', 'Two functions and two buttons. The first button says hello, the second says Kodi.'),
      L3("Birinchi tugmada onClick'ga hello, ikkinchisida strelka va greet'ga Kodi.", 'У первой кнопки onClick — hello, у второй — стрелка и greet с Kodi.', 'The first button gets onClick hello, the second an arrow and greet with Kodi.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    buttons: L3("Oyna tugmani topmadi: yozuvlari salom so'zi va Kodi bo'lgan ikkita tugma kerak.", 'Окно не нашло кнопку: нужны две кнопки с надписями «привет» и Kodi.', 'The window couldn’t find a button: you need two buttons labelled hello and Kodi.'),
    early: L3("Konsol sahifa ochilganda yozdi: qaysidir tugmada funksiya qavs bilan chaqirilgan.", 'Консоль написала при открытии: где-то функция вызвана со скобками.', 'The console wrote on opening: somewhere a function is called with brackets.'),
    silent: L3("Bosildi, lekin konsolda ikki yozuv yo'q: har bir tugma o'z funksiyasini ishlatsin.", 'Нажали, но двух строк в консоли нет: пусть каждая кнопка запускает свою функцию.', 'They were clicked, but there aren’t two console lines: let each button run its own function.'),
    same: L3("Ikkala tugma bir xil yozdi: ikkinchisi Kodiga salom bersin.", 'Обе кнопки пишут одно и то же: пусть вторая здоровается с Kodi.', 'Both buttons write the same thing: let the second one greet Kodi.'),
    kodi: L3("Ikkinchi tugma Kodi ismini yozmadi: strelka ichida greet'ga Kodini bering.", 'Вторая кнопка не пишет имя Kodi: передай Kodi в greet внутри стрелки.', 'The second button doesn’t write the name Kodi: pass Kodi to greet inside the arrow.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Tugmalaringiz jonli!", 'Твои кнопки ожили!', 'Your buttons are alive!') },
      { k: 'a', text: L3("Bosish hodisasi onClick.", 'Событие нажатия — onClick.', 'The click event is onClick.') },
      { k: 'b', text: L3("Funksiya nomi qavssiz beriladi.", 'Имя функции передают без скобок.', 'The function name is passed without brackets.') },
      { k: 'c', text: L3("Narsa berish kerak bo'lsa, strelka ichida chaqiramiz.", 'Если нужно передать вещь, вызываем внутри стрелки.', 'To pass an item, call it inside an arrow.') },
      { k: null, text: L3("Keyingi darsda sahifa bosilganda o'zgaradi: useState bilan. Ko'rishguncha!", 'На следующем уроке страница начнёт меняться от нажатий: с useState. До встречи!', 'Next lesson the page will change on click, with useState. See you!') }
    ],
    roles: {
      a: L3("onClick", 'onClick', 'onClick'),
      b: L3("{hello}", '{hello}', '{hello}'),
      c: L3("() => greet(\"Kodi\")", '() => greet("Kodi")', '() => greet("Kodi")')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
