// @jsp-dom
// =============================================================================
// ===== ПРАКТИКА 27 · «Boshlash tugmasi» · к теме 27 «Клик: addEventListener» =====
// ЗАМЫСЕЛ (10.12.2026). Кнопка «Boshlash» мёртвая: функция start есть, но её никто не зовёт. Коди пишет
// btn.addEventListener("Click", start) — нажатия молчат (событие с большой буквы). Ученик: имя события (рамка; полоса «Sinov» сама
// нажимает кнопку) → имя функции без скобок (рамка; счётчик нажатий) → почини start() в скобках (доп. — слушатель не на той кнопке)
// → своя кнопка-счётчик: каждое нажатие +1 на странице (скрытая серия из пяти нажатий, до нажатий — 0).
// =============================================================================
const META = {
  lessonId: 'javascript-15p-sobytiya-1',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "27-amaliyot. Boshlash tugmasi", ru: 'Практика 27. Кнопка «Начать»', en: 'Practice 27. The Start button' }
};
const P27 = {
  start: L3("Boshlash", 'Начать', 'Start'),
  ready: L3("Tayyormisiz?", 'Готов?', 'Ready?'),
  go: L3("O'yin boshlandi!", 'Игра началась!', 'The game has started!'),
  count: L3("Bosildi: ", 'Нажатий: ', 'Clicks: '),
  reset: L3("Qaytadan", 'Заново', 'Restart'),
  plus: L3("Tanga qo'shish", 'Добавить монету', 'Add a coin'),
  coins: L3("Tangalar: ", 'Монеты: ', 'Coins: ')
};
const MENU = (pk) => ['<h1>Kodi Run</h1>', '<p id="msg">' + pk(P27.ready) + '</p>', '<p id="count">' + pk(P27.count) + '0</p>', '<button id="start">' + pk(P27.start) + '</button>', '<button id="reset">' + pk(P27.reset) + '</button>'];
const COIN = (pk) => ['<h1>Kodi Run</h1>', '<p id="coins">' + pk(P27.coins) + '0</p>', '<button id="plus">' + pk(P27.plus) + '</button>'];
const Q = (n, s) => 'let ' + n + ' = document.querySelector("' + s + '");';
const CLK = (sel, n) => Array.from({ length: n }, () => ({ click: sel }));

const PR = {
  file: 'script.js',
  run: jpDomRun,
  pages: {
    menu: { title: 'Kodi Run', html: MENU },
    coin: { title: 'Kodi Run', html: COIN }
  },
  page: 'menu',
  ownPage: 'coin',
  ownSeries: CLK('#plus', 3),
  next: L3("Kiritish: .value va input", 'Ввод: .value и input', 'Input: .value and input'),
  tabs: [
    { ico: 'game', c: '#7C5CFA', name: L3("Hodisa", 'Событие', 'Event') },
    { ico: 'star', c: '#F59E0B', name: L3("Funksiya", 'Функция', 'Function') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'coin', c: '#FA4F28', name: L3("Tangalar", 'Монеты', 'Coins') }
  ],
  hook: {
    code: (pk) => [Q('btn', '#start'), Q('msg', '#msg'), 'function start() {', '  msg.textContent = "' + pk(P27.go) + '";', '}', 'btn.addEventListener("Click", start);'],
    series: [{ click: '#start' }]
  },
  ownDefault: (pk) => ['let coins = 0;', Q('btn', '#plus'), Q('coinsEl', '#coins'), 'function add() {', '  coins++;', '  coinsEl.textContent = "' + pk(P27.coins) + '" + coins;', '}', 'btn.addEventListener("click", add);'].join('\n'),
  tasks: [
    // З1 · имя события: "click". Серия — одно нажатие «Boshlash».
    (pk) => {
      const code = (v) => [Q('btn', '#start'), Q('msg', '#msg'), 'function start() {', '  msg.textContent = "' + pk(P27.go) + '";', '}', 'btn.addEventListener("' + v + '", start);'].join('\n');
      return jpTask(1, {
        kind: 'slot-event-click', code0: code(''), answer: code('click'), ph: L3("hodisa", 'событие', 'event'),
        series: [{ click: '#start' }],
        wantPage: [{ sel: '#msg', text: pk(P27.go) }],
        goal: (R) => (!R.err && R.txt('#msg') === pk(P27.go) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const t = String(((R.ls || [])[0] || {}).type || '');
          if (/^click$/i.test(t)) return C.t1.caseE;
          if (/^on/i.test(t)) return C.t1.on;
          return C.t1.noEvent;
        },
        sample: ['btn.addEventListener("click", start);'],
        drill: (() => {
          const dc = (v) => [Q('reset', '#reset'), Q('msg', '#msg'), 'function again() {', '  msg.textContent = "' + pk(P27.ready) + ' 2";', '}', 'reset.' + v + '("click", again);'].join('\n');
          return { code0: dc(''), answer: dc('addEventListener'), series: [{ click: '#reset' }],
            goal: (R) => (!R.err && R.txt('#msg') === pk(P27.ready) + ' 2' ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · имя функции без скобок: два нажатия — «Bosildi: 2».
    (pk) => {
      const code = (v) => ['let n = 0;', Q('btn', '#start'), Q('count', '#count'), 'function start() {', '  n++;', '  count.textContent = "' + pk(P27.count) + '" + n;', '}', 'btn.addEventListener("click", ' + v + ');'].join('\n');
      const want = pk(P27.count) + '2';
      return jpTask(2, {
        kind: 'slot-listener-fn', code0: code(''), answer: code('start'), ph: L3("funksiya nomi", 'имя функции', 'function name'),
        series: CLK('#start', 2),
        wantPage: [{ sel: '#count', text: want }],
        goal: (R) => (!R.err && R.txt('#count') === want && R.act([]).txt('#count') === pk(P27.count) + '0' ? null : false),
        why: (R) => {
          const v = ((jpQuotes(R.code).match(/"click",\s*([^\n]*)\);\s*$/) || [])[1] || '').trim();
          if (/\(\s*\)$/.test(v)) return C.t2.called;
          if (/^["'`]/.test(v)) return C.t2.quoted;
          if (R.err) return null;
          if (R.txt('#count') === pk(P27.count) + '1') return C.t2.called;
          return C.t2.no;
        },
        sample: ['btn.addEventListener("click", start);'],
        drill: (() => {
          const dc = (v) => [Q('btn', '#start'), Q('msg', '#msg'), 'function ' + v + '() {', '  msg.textContent = "' + pk(P27.go) + '";', '}', 'btn.addEventListener("click", go);'].join('\n');
          return { code0: dc(''), answer: dc('go'), series: [{ click: '#start' }],
            goal: (R) => (!R.err && R.txt('#msg') === pk(P27.go) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини start(): текст меняется сразу при запуске, а нажатие — молчит.
    (pk) => {
      const body = (x) => [Q('btn', '#start'), Q('msg', '#msg'), 'function start() {', '  msg.textContent = "' + pk(P27.go) + '";', '}', 'btn.addEventListener("click", ' + x + ');'].join('\n');
      return jpTask(3, {
        kind: 'fix-listener-call', show0: true, code0: body('start()'), answer: body('start'),
        series: [{ click: '#start' }],
        wantPage: [{ sel: '#msg', text: pk(P27.go) }],
        goal: (R) => (!R.err && R.txt('#msg') === pk(P27.go) && R.act([]).txt('#msg') === pk(P27.ready) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.act([]).txt('#msg') === pk(P27.go)) return C.t3.now;
          return C.t3.no;
        },
        sample: ['btn.addEventListener("click", start);'],
        drill: (() => {
          const b = (s) => [Q('btn', s), Q('msg', '#msg'), 'function start() {', '  msg.textContent = "' + pk(P27.go) + '";', '}', 'btn.addEventListener("click", start);'].join('\n');
          return { show0: true, code0: b('#reset'), answer: b('#start'), series: [{ click: '#start' }],
            goal: (R) => (!R.err && R.txt('#msg') === pk(P27.go) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя кнопка-счётчик: три нажатия — 3, пять — 5, до нажатий — 0.
    (pk, store) => {
      const at = (R, n) => R.act(CLK('#plus', n)).txt('#coins');
      const okN = (R, n) => new RegExp('(^|\\D)' + n + '$').test(String(at(R, n) || ''));
      return jpTask(4, {
        kind: 'own-click', big: true, page: 'coin', series: CLK('#plus', 3), code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("tugmada click tinglovchisi", 'на кнопке слушатель click', 'a click listener on the button'), ok: (R) => !R.err && (R.ls || []).some((l) => l.type === 'click') },
          { t: L3("bosilmaguncha 0", 'до нажатий — 0', '0 before any clicks'), ok: (R) => !R.err && okN(R, 0) },
          { t: L3("uch bosishda 3", 'три нажатия — 3', 'three clicks make 3'), ok: (R) => !R.err && okN(R, 3) },
          { t: L3("besh bosishda 5", 'пять нажатий — 5', 'five clicks make 5'), ok: (R) => !R.err && okN(R, 5) }
        ],
        goal: (R) => {
          if (R.err) return false;
          if (!(R.ls || []).some((l) => l.type === 'click')) return (R.ls || []).length ? C.t4.event : (/addEventListener/.test(R.src) ? C.t4.called : C.t4.noListen);
          if (!okN(R, 0)) return C.t4.early;
          if (at(R, 3) === at(R, 0)) return /textContent/.test(R.src) ? C.t4.noChange : C.t4.noText;
          if (!okN(R, 3) || !okN(R, 5)) return C.t4.count;
          return null;
        },
        sample: ['let coins = 0;', 'function add() {', '  coins++;', '  ...', '}', 'btn.addEventListener("click", add);'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Hodisa", 'Событие', 'Event'),
    say: L3("Salom! «Boshlash» tugmasi bosilganda o'yin boshlanishi kerak. start funksiyasini tugmaga ulayman. Ishga tushiring, men tugmani bosib ko'raman!",
      'Привет! Когда нажимают «Начать», игра должна начаться. Подключу функцию start к кнопке. Запусти, а я нажму кнопку!',
      'Hi! When “Start” is clicked, the game should begin. I’ll connect the start function to the button. Run it, and I’ll click the button!'),
    broke: L3("Bosdim, lekin hech narsa bo'lmadi!", 'Я нажал, но ничего не произошло!', 'I clicked, but nothing happened!'),
    done: L3("Topdim: hodisa nomini katta harf bilan yozibman. Brauzer faqat kichik harfli click ni biladi. addEventListener tugmaga tinglovchi qo'yadi, ya'ni kutib turadigan yordamchini: bosilganda funksiya ishlaydi. Funksiya nomi qavssiz yoziladi. To'rtta topshiriqda sinaymiz.",
      'Нашёл: я написал имя события с большой буквы. Браузер знает только click маленькими буквами. addEventListener ставит на кнопку слушателя, то есть помощника, который ждёт: при нажатии запускается функция. Имя функции пишут без скобок. Проверим в четырёх заданиях.',
      'Found it: I wrote the event name with a capital letter. The browser only knows click in lowercase. addEventListener puts a listener on the button, that is, a helper that waits: when clicked, the function runs. The function name goes without brackets. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Tugmalarni jonlantiramiz", 'Оживим кнопки', 'Let’s bring the buttons to life')
  },
  t1: {
    eyebrow: L3("Hodisa", 'Событие', 'Event'),
    say: L3("Boshlaymiz! Tugma bosilishi qanday hodisa? Uning nomini ramkaga yozing. Keyin men tugmani bosaman: o'yin boshlanishi kerak.",
      'Начнём! Какое событие у нажатия на кнопку? Впиши его имя в рамку. Потом я нажму кнопку: игра должна начаться.',
      'Let’s start! Which event is a button click? Type its name in the box. Then I’ll click the button: the game should start.'),
    ask: L3("Ramkaga hodisa nomini yozing", 'Впиши в рамку имя события', 'Type the event name in the box'),
    ok: L3("Zo'r! Tugma jonlandi!", 'Отлично! Кнопка ожила!', 'Great! The button came to life!'),
    hints: [
      L3("Sichqoncha yoki barmoq bilan bosish inglizcha qanday?", 'Как по-английски «нажатие» мышкой или пальцем?', 'What is a mouse or finger press called in English?'),
      L3("Besh harf, hammasi kichik: click.", 'Пять букв, все маленькие: click.', 'Five letters, all lowercase: click.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    caseE: L3("Tinglovchi qo'yildi, lekin bosish ishlamadi: hodisa nomi faqat kichik harflar bilan.", 'Слушатель поставлен, но нажатие не сработало: имя события — только маленькими буквами.', 'The listener is set, but the click didn’t work: the event name is lowercase only.'),
    on: L3("on so'zi kerak emas: addEventListener ga hodisaning o'zi yoziladi, click.", 'Слово on не нужно: в addEventListener пишут само событие, click.', 'No on needed: addEventListener takes the event itself, click.'),
    noEvent: L3("Brauzerda bunday hodisa yo'q, shuning uchun bosish ishlamadi.", 'В браузере нет такого события, поэтому нажатие не сработало.', 'The browser has no such event, so the click didn’t work.'),
    drill: L3("«Qaytadan» tugmasiga tinglovchi qo'ying", 'поставь слушателя на кнопку «Заново»', 'put a listener on the “Restart” button'),
    drillNo: L3("Hali emas: tinglovchi qo'yadigan buyruq, addEventListener.", 'Пока нет: команда, которая ставит слушателя, addEventListener.', 'Not yet: the command that sets a listener, addEventListener.')
  },
  t2: {
    eyebrow: L3("Funksiya", 'Функция', 'Function'),
    say: L3("Hodisa tayyor! Endi har bosishni sanaymiz. Ramkaga tugma bosilganda ishlaydigan funksiya nomini yozing. Men ikki marta bosaman: «Bosildi: 2» chiqishi kerak.",
      'Событие готово! Теперь посчитаем каждое нажатие. Впиши в рамку имя функции, которая запускается при нажатии. Я нажму два раза: должно выйти «Нажатий: 2».',
      'The event is ready! Now let’s count every click. Type the name of the function that runs on click in the box. I’ll click twice: it should show “Clicks: 2”.'),
    ask: L3("Ramkaga funksiya nomini yozing", 'Впиши в рамку имя функции', 'Type the function name in the box'),
    ok: L3("Ajoyib! Har bosish sanaldi!", 'Класс! Каждое нажатие посчитано!', 'Awesome! Every click was counted!'),
    hints: [
      L3("Kodda qaysi funksiya n ni oshiradi?", 'Какая функция в коде увеличивает n?', 'Which function in the code increases n?'),
      L3("Faqat nomi, qavssiz: start.", 'Только имя, без скобок: start.', 'Just the name, no brackets: start.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    called: L3("Qavs bilan funksiya darrov, bosishsiz ishlab ketdi: «Bosildi: 1» va boshqa bosishlar ishlamaydi. Qavssiz yozing.", 'Со скобками функция сработала сразу, без нажатия: «Нажатий: 1», а нажатия больше не работают. Напиши без скобок.', 'With brackets the function ran right away, without a click: “Clicks: 1”, and clicks no longer work. Write it without brackets.'),
    quoted: L3("Qo'shtirnoqda bu matn, funksiya emas. Nomini qo'shtirnoqsiz yozing.", 'В кавычках это текст, а не функция. Напиши имя без кавычек.', 'In quotes it’s text, not a function. Write the name without quotes.'),
    no: L3("Hali emas: ikki bosishda «Bosildi: 2» chiqsin.", 'Пока нет: после двух нажатий должно быть «Нажатий: 2».', 'Not yet: after two clicks it should show “Clicks: 2”.'),
    drill: L3("funksiyaga tinglovchidagi nomni bering", 'дай функции имя, как у слушателя', 'name the function like in the listener'),
    drillNo: L3("Hali emas: oxirgi qatorda qaysi nom turibdi?", 'Пока нет: какое имя стоит в последней строке?', 'Not yet: which name is on the last line?')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Hisob ishlayapti! Bu kodda boshqacha muammo: yozuv kod ishga tushishi bilan o'zgaradi, tugma bosilishini kutmaydi. Qayerda? Tuzating.",
      'Счёт работает! В этом коде другая беда: надпись меняется сразу при запуске кода и не ждёт нажатия. Где ошибка? Почини.',
      'The counter works! This code has another problem: the text changes as soon as the code runs and doesn’t wait for a click. Where’s the mistake? Fix it.'),
    ask: L3("Yozuv faqat bosilganda o'zgarsin", 'Пусть надпись меняется только при нажатии', 'Let the text change only on click'),
    ok: L3("Mana bu ish! Endi tugma bosilishini kutadi!", 'Вот это да! Теперь ждёт нажатия!', 'That’s it! Now it waits for the click!'),
    hints: [
      L3("Oxirgi qatorga qarang: funksiya nomidan keyin nima bor?", 'Посмотри на последнюю строку: что стоит после имени функции?', 'Look at the last line: what comes after the function name?'),
      L3("Qavslar funksiyani hoziroq chaqiradi. Ularni olib tashlang.", 'Скобки вызывают функцию прямо сейчас. Убери их.', 'Brackets call the function right now. Remove them.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    now: L3("Yozuv hamon bosishsiz o'zgaryapti: funksiya qavs bilan darrov chaqirilyapti.", 'Надпись всё ещё меняется без нажатия: функция сразу вызывается скобками.', 'The text still changes without a click: the brackets call the function right away.'),
    no: L3("Hali emas: bosilganda «O'yin boshlandi!» chiqsin.", 'Пока нет: при нажатии должно выйти «Игра началась!».', 'Not yet: on click it should say “The game has started!”.'),
    drill: L3("bu yerda «Boshlash» bosilsa ham jim", 'здесь «Начать» нажимается, но молчит', 'here “Start” is clicked but stays silent'),
    drillNo: L3("Hali emas: tinglovchi qaysi tugmada turibdi? id ni solishtiring.", 'Пока нет: на какой кнопке стоит слушатель? Сверь id.', 'Not yet: which button has the listener? Check the id.')
  },
  t4: {
    eyebrow: L3("Tangalar", 'Монеты', 'Coins'),
    say: L3("Hammasi ishlayapti! Endi o'z tugmangiz: «Tanga qo'shish». Har bosilganda tangalar bittaga oshsin va sahifada yozilsin. Men uch marta, keyin besh marta bosib sinayman. Bosilmaguncha 0 bo'lsin.",
      'Всё работает! Теперь своя кнопка: «Добавить монету». Каждое нажатие прибавляет одну монету и пишет её на странице. Проверю тремя, а потом пятью нажатиями. До нажатий должно быть 0.',
      'Everything works! Now your own button: “Add a coin”. Each click adds one coin and writes it on the page. I’ll test with three clicks, then five. Before any clicks it should be 0.'),
    ask: L3("Tanga tugmasini yozing", 'Напиши кнопку монет', 'Write the coin button'),
    ok: L3("Ura! Har bosish bitta tanga!", 'Ура! Каждое нажатие — монета!', 'Hooray! Every click is a coin!'),
    hints: [
      L3("Uchta qism kerak: tangalar qutisi, ularni oshirib sahifaga yozadigan funksiya va tinglovchi.", 'Нужно три части: коробка монет, функция, которая прибавляет и пишет на страницу, и слушатель.', 'You need three parts: a coin box, a function that adds and writes to the page, and a listener.'),
      L3("coins qutisi noldan boshlanadi; add funksiyasi ichida coins bittaga oshadi va textContent ga yoziladi; oxirida btn.addEventListener, click va add.", 'let coins = 0; в function add — coins++ и textContent; в конце btn.addEventListener с click и add.', 'let coins = 0; inside function add, coins++ and textContent; at the end btn.addEventListener with click and add.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noListen: L3("Tugmada hali tinglovchi yo'q: addEventListener.", 'На кнопке ещё нет слушателя: addEventListener.', 'There’s no listener on the button yet: addEventListener.'),
    called: L3("Tinglovchi qo'yilmadi: funksiya nomi qavssiz bo'lsin.", 'Слушатель не поставлен: имя функции — без скобок.', 'The listener wasn’t set: the function name goes without brackets.'),
    event: L3("Tinglovchi bor, lekin bosishni eshitmayapti: hodisa nomi click.", 'Слушатель есть, но не слышит нажатия: имя события — click.', 'There’s a listener, but it doesn’t hear clicks: the event name is click.'),
    early: L3("Bosishdan oldin ham son o'zgardi: funksiya kod ishga tushishi bilan chaqirilmasin.", 'Число изменилось ещё до нажатий: функция не должна вызываться при запуске кода.', 'The number changed before any clicks: the function shouldn’t be called when the code starts.'),
    noText: L3("Sahifada son o'zgarmayapti: funksiya ichida textContent ga yozing.", 'На странице число не меняется: внутри функции пиши в textContent.', 'The number on the page doesn’t change: write into textContent inside the function.'),
    noChange: L3("Bosilganda son o'zgarmadi: funksiya ichida coins ni oshiring va shu yerda textContent ga yozing.", 'При нажатии число не изменилось: внутри функции увеличь coins и там же запиши в textContent.', 'The number didn’t change on click: inside the function, increase coins and write into textContent right there.'),
    count: L3("Son bosishlarga mos emas: har bosishda bittaga oshsin.", 'Число не совпадает с нажатиями: каждое нажатие — плюс один.', 'The number doesn’t match the clicks: each click adds one.'),
    no: L3("Tugma hali tayyor emas: ro'yxatga qarang.", 'Кнопка пока не готова: посмотри на чек-лист.', 'The button isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi tugmalar bosilishiga javob beradi!", 'Теперь кнопки отвечают на нажатия!', 'Now buttons respond to clicks!') },
      { k: 'a', text: L3("addEventListener tugmaga tinglovchi qo'yadi.", 'addEventListener ставит на кнопку слушателя.', 'addEventListener puts a listener on the button.') },
      { k: 'b', text: L3("Hodisa nomi kichik harflar bilan: click.", 'Имя события маленькими буквами: click.', 'The event name is lowercase: click.') },
      { k: 'c', text: L3("Funksiya nomi qavssiz, aks holda u darrov ishlab ketadi.", 'Имя функции без скобок, иначе она сработает сразу.', 'The function name has no brackets, or it runs right away.') },
      { k: null, text: L3("Keyingi darsda ism yoziladigan maydon bilan ishlaymiz: value va input. Ko'rishguncha!", 'На следующем уроке поработаем с полем для имени: value и input. До встречи!', 'Next lesson we’ll work with a name field: value and input. See you!') }
    ],
    roles: {
      a: L3("btn.addEventListener(…)", 'btn.addEventListener(…)', 'btn.addEventListener(…)'),
      b: L3("\"click\"", '"click"', '"click"'),
      c: L3("start — start() emas", 'start, а не start()', 'start, not start()')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
