// @jsp-dom9
// =============================================================================
// ===== ПРАКТИКА 33 · «Ro'yxatni tozalash» · к теме 33 «Удаляем элементы: remove» =====
// ЗАМЫСЕЛ (10.12.2026). Vali ушёл с турнира, Коди пишет list.remove(vali) — и пропадает весь список. Ученик: vali.remove()
// (рамка) → селектор спама ".spam" для цикла удаления (рамка; скрытый чат с тремя спамами) → почини список, собранный вне
// функции (второе нажатие «Birinchisini chiqarish» молчит; доп. — remove без скобок) → свои дела: «Tozalash» убирает все
// выполненные (.done), остальные остаются (скрытый список дел).
// =============================================================================
const META = {
  lessonId: 'javascript-18p2-sozdanie-elementov',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "33-amaliyot. Ro'yxatni tozalash", ru: 'Практика 33. Чистим список', en: 'Practice 33. Cleaning the list' }
};
const P33 = {
  title: L3("Turnir", 'Турнир', 'Tournament'),
  out: L3("Chiqarish", 'Убрать', 'Remove'),
  first: L3("Birinchisini chiqarish", 'Убрать первого', 'Remove the first'),
  chat: L3("Chat", 'Чат', 'Chat'),
  hi: L3("Salom!", 'Привет!', 'Hi!'),
  how: L3("Qalay?", 'Как дела?', 'How are you?'),
  bye: L3("Xayr!", 'Пока!', 'Bye!'),
  s1: L3("Yutuq! Bos!", 'Приз! Жми!', 'Prize! Click!'),
  s2: L3("Tekin tanga!", 'Бесплатные монеты!', 'Free coins!'),
  s3: L3("Shoshiling!", 'Скорее!', 'Hurry!'),
  clean: L3("Tozalash", 'Очистить', 'Clean'),
  todo: L3("Vazifalar", 'Дела', 'To-do'),
  a: L3("Uy vazifasi", 'Домашка', 'Homework'),
  b: L3("Sport", 'Спорт', 'Sports'),
  c: L3("Kitob", 'Книга', 'Book'),
  d: L3("Musiqa", 'Музыка', 'Music'),
  e: L3("Rasm", 'Рисунок', 'Drawing'),
  cleanDone: L3("Bajarilganlarni tozalash", 'Убрать сделанные', 'Clear the done ones')
};
const NAMES = ['Madina', 'Vali', 'Sardor'];
const PLAYERS = (pk) => ['<h1>' + pk(P33.title) + '</h1>', '<ul id="players">'].concat(NAMES.map((n) => '  <li id="' + n.toLowerCase() + '">' + n + '</li>'), ['</ul>', '<button id="out">' + pk(P33.out) + '</button>', '<button id="first">' + pk(P33.first) + '</button>']);
const CHATP = (list) => (pk) => ['<h1>' + pk(P33.chat) + '</h1>', '<ul id="chat">'].concat(list.map((x) => '  <li' + (x[1] ? ' class="spam"' : '') + '>' + pk(x[0]) + '</li>'), ['</ul>', '<button id="clean">' + pk(P33.clean) + '</button>']);
const CH1 = [[P33.hi], [P33.s1, 1], [P33.how], [P33.s2, 1]];
const CH2 = [[P33.s3, 1], [P33.hi], [P33.s1, 1], [P33.bye], [P33.s2, 1]];
const TODOP = (list) => (pk) => ['<h1>' + pk(P33.todo) + '</h1>', '<ul id="todo">'].concat(list.map((x) => '  <li' + (x[1] ? ' class="done"' : '') + '>' + pk(x[0]) + '</li>'), ['</ul>', '<button id="clean">' + pk(P33.cleanDone) + '</button>']);
const TD1 = [[P33.a, 1], [P33.b], [P33.c, 1], [P33.d]];
const TD2 = [[P33.e], [P33.a, 1], [P33.b, 1], [P33.c], [P33.d, 1]];
const Q = (n, s) => 'let ' + n + ' = document.querySelector("' + s + '");';
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const keep = (pk, list, flag) => list.filter((x) => !x[1] === flag).map((x) => pk(x[0]));
const CLICK = (s, n) => Array.from({ length: n || 1 }, () => ({ click: s }));

const PR = {
  file: 'script.js',
  run: jpDomRun,
  pages: {
    players: { title: P33.title, html: PLAYERS },
    chat: { title: P33.chat, html: CHATP(CH1) },
    chat2: { title: P33.chat, html: CHATP(CH2) },
    todo: { title: P33.todo, html: TODOP(TD1) },
    todo2: { title: P33.todo, html: TODOP(TD2) }
  },
  page: 'players',
  ownPage: 'todo',
  ownSeries: CLICK('#clean'),
  next: L3("Har bir element bilan: forEach", 'С каждым элементом: forEach', 'With each element: forEach'),
  tabs: [
    { ico: 'door', c: '#7C5CFA', name: L3("Vali", 'Vali', 'Vali') },
    { ico: 'shield', c: '#F59E0B', name: L3("Spam", 'Спам', 'Spam') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'book', c: '#FA4F28', name: L3("Vazifalar", 'Дела', 'To-do') }
  ],
  hook: {
    code: () => [Q('list', '#players'), Q('vali', '#vali'), Q('btn', '#out'), 'function out() {', '  list.remove(vali);', '}', 'btn.addEventListener("click", out);'],
    series: CLICK('#out')
  },
  ownDefault: () => [Q('btn', '#clean'), 'function clean() {', '  let done = document.querySelectorAll(".done");', '  for (let i = 0; i < done.length; i++) {', '    done[i].remove();', '  }', '}', 'btn.addEventListener("click", clean);'].join('\n'),
  tasks: [
    // З1 · vali.remove(): уходит только Vali.
    (pk) => {
      const code = (v) => [Q('list', '#players'), Q('vali', '#vali'), Q('btn', '#out'), 'function out() {', '  vali.' + v + '();', '}', 'btn.addEventListener("click", out);'].join('\n');
      return jpTask(1, {
        kind: 'slot-remove', code0: code(''), answer: code('remove'), ph: L3("buyruq", 'команда', 'command'),
        series: CLICK('#out'),
        wantPage: [{ sel: '#players', text: 'Madina Sardor' }],
        goal: (R) => (!R.err && same(R.list('#players'), ['Madina', 'Sardor']) ? null : false),
        why: (R) => {
          if (R.err && /vali\.(delete|del|Remove)\b/.test(R.src)) return C.t1.name;
          if (R.err) return null;
          if (same(R.list('#players'), NAMES)) return C.t1.none;
          return C.t1.no;
        },
        sample: ['  vali.remove();'],
        drill: (() => {
          const dc = (v) => [Q('btn', '#out'), 'function out() {', '  let p = document.querySelector("' + v + '");', '  p.remove();', '}', 'btn.addEventListener("click", out);'].join('\n');
          return { code0: dc(''), answer: dc('#sardor'), series: CLICK('#out'),
            goal: (R) => (!R.err && same(R.list('#players'), ['Madina', 'Vali']) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · селектор спама для цикла удаления. Скрытый чат: три спама в других местах.
    (pk) => {
      const code = (v) => [Q('btn', '#clean'), 'function clean() {', '  let spams = document.querySelectorAll("' + v + '");', '  for (let i = 0; i < spams.length; i++) {', '    spams[i].remove();', '  }', '}', 'btn.addEventListener("click", clean);'].join('\n');
      const want = keep(pk, CH1, true);
      return jpTask(2, {
        kind: 'slot-spam', page: 'chat', code0: code(''), answer: code('.spam'), ph: L3("selektor", 'селектор', 'selector'),
        series: CLICK('#clean'),
        wantPage: [{ sel: '#chat', text: want.join(' ') }],
        goal: (R) => (!R.err && same(R.list('#chat'), want) && same(R.on('chat2').list('#chat'), keep(pk, CH2, true)) ? null : false),
        why: (R) => {
          if (R.err) return null;
          const v = (/querySelectorAll\(\s*["'`]([^"'`]*)/.exec(jpQuotes(R.code)) || [])[1] || '';
          if (v === 'spam') return C.t2.dot;
          if (v === '#spam') return C.t2.hash;
          if (!R.list('#chat').length) return C.t2.all;
          return C.t2.no;
        },
        sample: ['  let spams = document.querySelectorAll(".spam");'],
        drill: (() => {
          const dc = (v) => code('.spam').replace('i < spams.length', 'i < spams.' + v);
          return { page: 'chat', code0: dc(''), answer: dc('length'), series: CLICK('#clean'),
            goal: (R) => (!R.err && same(R.list('#chat'), want) && same(R.on('chat2').list('#chat'), keep(pk, CH2, true)) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини список, собранный вне функции: второе нажатие ничего не убирает.
    (pk) => {
      const body = (inside) => {
        const L = 'let items = document.querySelectorAll("#players li");';
        return (inside ? [Q('btn', '#first'), 'function first() {', '  ' + L, '  items[0].remove();', '}'] : [L, Q('btn', '#first'), 'function first() {', '  items[0].remove();', '}']).concat(['btn.addEventListener("click", first);']).join('\n');
      };
      return jpTask(3, {
        kind: 'fix-remove-snapshot', show0: true, code0: body(false), answer: body(true),
        series: CLICK('#first', 2),
        wantPage: [{ sel: '#players', text: 'Sardor' }],
        goal: (R) => (!R.err && same(R.list('#players'), ['Sardor']) && same(R.act(CLICK('#first')).list('#players'), ['Vali', 'Sardor']) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.list('#players').length === 2) return C.t3.snap;
          return C.t3.no;
        },
        sample: ['function first() {', '  let items = document.querySelectorAll("#players li");', '  items[0].remove();', '}'],
        drill: (() => {
          const dc = (x) => [Q('vali', '#vali'), Q('btn', '#out'), 'function out() {', '  vali.remove' + x + ';', '}', 'btn.addEventListener("click", out);'].join('\n');
          return { show0: true, code0: dc(''), answer: dc('()'), series: CLICK('#out'),
            goal: (R) => (!R.err && same(R.list('#players'), ['Madina', 'Sardor']) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свои дела: «Tozalash» убирает все .done, остальные остаются. Скрытый список дел.
    (pk, store) => {
      const w1 = keep(pk, TD1, true), w2 = keep(pk, TD2, true);
      return jpTask(4, {
        kind: 'own-remove', big: true, page: 'todo', series: CLICK('#clean'), code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("tugmada click tinglovchisi", 'на кнопке слушатель click', 'a click listener on the button'), ok: (R) => !R.err && (R.ls || []).some((l) => l.type === 'click') },
          { t: L3("bajarilganlar yo'qoldi", 'сделанные убрались', 'the done ones are gone'), ok: (R) => !R.err && R.list('#todo').every((x) => w1.indexOf(x) >= 0) && R.list('#todo').length > 0 },
          { t: L3("qolganlari joyida", 'остальные на месте', 'the rest stay'), ok: (R) => !R.err && same(R.list('#todo'), w1) },
          { t: L3("boshqa ro'yxatda ham ishlaydi", 'работает и на другом списке', 'works on another list too'), ok: (R) => !R.err && same(R.on('todo2').list('#todo'), w2) }
        ],
        goal: (R) => {
          if (R.err) return false;
          const L = R.ls || [], got = R.list('#todo');
          if (!L.length) return /addEventListener/.test(R.src) ? C.t4.called : C.t4.noListen;
          if (!got.length) return C.t4.all;
          if (got.length === TD1.length) return C.t4.none;
          if (got.length === TD1.length - 1) return C.t4.first;
          if (!same(got, w1)) return C.t4.wrong;
          if (!same(R.on('todo2').list('#todo'), w2)) return C.t4.byHand;
          return null;
        },
        sample: ['function clean() {', '  let done = document.querySelectorAll(".done");', '  for (...) {', '    done[i].remove();', '  }', '}'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Turnir", 'Турнир', 'Tournament'),
    say: L3("Salom! Vali turnirdan chiqdi, uni ro'yxatdan olib tashlash kerak. Men kod yozdim: «Chiqarish»ni bossam, Vali ketadi. Ishga tushiring, men bosaman!",
      'Привет! Vali вышел из турнира, его надо убрать из списка. Я написал код: нажму «Убрать», и Vali уйдёт. Запусти, а я нажму!',
      'Hi! Vali left the tournament, and he must be removed from the list. I wrote code: I click “Remove”, and Vali goes. Run it, and I’ll click!'),
    broke: L3("Voy! Butun ro'yxat yo'qoldi!", 'Ой! Пропал весь список!', 'Oops! The whole list vanished!'),
    done: L3("Tushundim: remove nuqtadan oldingi elementni olib tashlaydi, qavs ichiga qaramaydi. list.remove() butun ro'yxatni oldi. Olib tashlanadigan element nuqtadan oldin turishi kerak. To'rtta topshiriqda sinaymiz.",
      'Понял: remove убирает тот элемент, что стоит перед точкой, а в скобки не смотрит. list.remove() убрал весь список. Убираемый элемент должен стоять перед точкой. Проверим в четырёх заданиях.',
      'Got it: remove takes away the element before the dot and doesn’t look inside the brackets. list.remove() took the whole list. The element to remove must stand before the dot. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Faqat Vali ketsin", 'Пусть уйдёт только Vali', 'Only Vali should go')
  },
  t1: {
    eyebrow: L3("Vali", 'Vali', 'Vali'),
    say: L3("Boshlaymiz! vali dan keyin qaysi buyruq uni sahifadan olib tashlaydi? Ramkaga yozing, qavslar bor.",
      'Начнём! Какая команда после vali убирает его со страницы? Впиши в рамку, скобки уже есть.',
      'Let’s start! Which command after vali takes it off the page? Type it in the box, the brackets are there.'),
    ask: L3("Ramkaga buyruq nomini yozing", 'Впиши в рамку имя команды', 'Type the command name in the box'),
    ok: L3("Zo'r! Faqat Vali ketdi!", 'Отлично! Ушёл только Vali!', 'Great! Only Vali left!'),
    hints: [
      L3("«Olib tashla» inglizcha: remove.", '«Убрать» по-английски: remove.', '“Take away” in English: remove.'),
      L3("remove: kichik harflar bilan.", 'remove: маленькими буквами.', 'remove: in lowercase.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    name: L3("Buyruq nomi boshqacha: remove, kichik harflar bilan.", 'Команда называется иначе: remove, маленькими буквами.', 'The command has another name: remove, in lowercase.'),
    none: L3("Vali hamon ro'yxatda: olib tashlash buyrug'i kerak.", 'Vali всё ещё в списке: нужна команда удаления.', 'Vali is still in the list: you need the remove command.'),
    no: L3("Hali emas: ro'yxatda Madina va Sardor qolsin.", 'Пока нет: в списке должны остаться Madina и Sardor.', 'Not yet: Madina and Sardor should stay in the list.'),
    drill: L3("endi Sardor ketsin: uning selektorini yozing", 'теперь уходит Sardor: впиши его селектор', 'now Sardor leaves: type his selector'),
    drillNo: L3("Hali emas: Sardor ning id si sardor, selektori panjara bilan: #sardor.", 'Пока нет: id у Sardor — sardor, селектор с решёткой: #sardor.', 'Not yet: Sardor’s id is sardor, the selector has a hash: #sardor.')
  },
  t2: {
    eyebrow: L3("Spam", 'Спам', 'Spam'),
    say: L3("Vali ketdi! Endi chatda spam bor: «Tozalash»ni bossam, spam xabarlar ketsin. Ularning class i spam. Ramkaga selektorni yozing.",
      'Vali ушёл! Теперь в чате спам: нажму «Очистить» — пусть спам уйдёт. У спама class spam. Впиши в рамку селектор.',
      'Vali left! Now there’s spam in the chat: I click “Clean”, and the spam should go. The spam has the class spam. Type the selector in the box.'),
    ask: L3("Ramkaga selektorni yozing", 'Впиши в рамку селектор', 'Type the selector in the box'),
    ok: L3("Ajoyib! Chat toza!", 'Класс! Чат чистый!', 'Awesome! The chat is clean!'),
    hints: [
      L3("class bo'yicha selektor nuqta bilan boshlanadi.", 'Селектор по class начинается с точки.', 'A class selector starts with a dot.'),
      L3("Nuqta va spam: .spam", 'Точка и spam: .spam', 'A dot and spam: .spam'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    dot: L3("spam degan teg yo'q: class uchun oldiga nuqta qo'ying.", 'Тега spam нет: для class поставь впереди точку.', 'There’s no spam tag: put a dot in front for a class.'),
    hash: L3("Panjara id ni qidiradi, spam esa class: nuqta qo'ying.", 'Решётка ищет id, а spam — это class: поставь точку.', 'The hash looks for an id, but spam is a class: use a dot.'),
    all: L3("Hamma xabar ketdi: faqat spam class idagi xabarlarni tanlang.", 'Ушли все сообщения: выбери только сообщения с class spam.', 'All the messages left: select only the ones with the class spam.'),
    no: L3("Hali emas: chatda faqat oddiy xabarlar qolsin.", 'Пока нет: в чате должны остаться только обычные сообщения.', 'Not yet: only ordinary messages should stay in the chat.'),
    drill: L3("sikl nechta aylansin? spam lar soni", 'сколько кругов у цикла? число спамов', 'how many loops? the number of spams'),
    drillNo: L3("Hali emas: ro'yxatdagi elementlar soni length da.", 'Пока нет: число элементов списка — в length.', 'Not yet: the number of elements is in length.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ikkalasi tayyor! Bu kodda «Birinchisini chiqarish»ni ikki marta bosaman: Madina ketadi, keyin Vali ketishi kerak. Lekin ikkinchi bosish hech narsa qilmaydi. Tuzating.",
      'Оба готовы! В этом коде я дважды нажму «Убрать первого»: уйдёт Madina, потом должен уйти Vali. Но второе нажатие ничего не делает. Почини.',
      'Both done! In this code I’ll click “Remove the first” twice: Madina goes, then Vali should go. But the second click does nothing. Fix it.'),
    ask: L3("Ikkinchi bosish ham ishlasin", 'Пусть сработает и второе нажатие', 'Make the second click work too'),
    ok: L3("Mana bu ish! Ro'yxat har safar yangidan yig'ilyapti!", 'Вот это да! Список собирается заново каждый раз!', 'That’s it! The list is collected anew each time!'),
    hints: [
      L3("items bir marta, ishga tushganda yig'ilgan. Olib tashlangan Madina unda hamon birinchi.", 'items собран один раз, при запуске. Убранная Madina в нём всё ещё первая.', 'items was collected once, at the start. The removed Madina is still first in it.'),
      L3("let items qatorini funksiya ichiga o'tkazing.", 'Перенеси строку let items внутрь функции.', 'Move the let items line inside the function.'),
      L3("Namunada funksiya to'liq yozilgan.", 'В образце функция целиком.', 'The example shows the whole function.')
    ],
    snap: L3("Ikkinchi bosish yana Madina ni olib tashlashga urindi: ro'yxat eski. Uni funksiya ichida yig'ing.", 'Второе нажатие снова пыталось убрать Madina: список старый. Собирай его внутри функции.', 'The second click tried to remove Madina again: the list is old. Collect it inside the function.'),
    no: L3("Hali emas: ikki bosishdan keyin faqat Sardor qolsin.", 'Пока нет: после двух нажатий должен остаться только Sardor.', 'Not yet: after two clicks only Sardor should stay.'),
    drill: L3("bu yerda Vali joyida qolyapti", 'здесь Vali остаётся на месте', 'here Vali stays put'),
    drillNo: L3("Hali emas: buyruq qavssiz bajarilmaydi. remove dan keyin qavslar qo'ying.", 'Пока нет: без скобок команда не выполняется. Поставь скобки после remove.', 'Not yet: without brackets the command doesn’t run. Add brackets after remove.')
  },
  t4: {
    eyebrow: L3("Vazifalar", 'Дела', 'To-do'),
    say: L3("Hammasi ishlayapti! Endi o'z ro'yxatingiz: vazifalar. Bajarilganlarining class i done. «Bajarilganlarni tozalash»ni bosganda, hammasi ketsin, qolganlari joyida tursin. Men boshqa ro'yxatda ham sinayman.",
      'Всё работает! Теперь свой список: дела. У сделанных class done. Когда жмут «Убрать сделанные», пусть они все уйдут, а остальные останутся. Я проверю и на другом списке.',
      'Everything works! Now your own list: to-dos. The done ones have the class done. When “Clear the done ones” is clicked, they should all go and the rest should stay. I’ll test on another list too.'),
    ask: L3("Tozalash tugmasini yozing", 'Напиши кнопку очистки', 'Write the clean button'),
    ok: L3("Ura! Ro'yxat toza va tartibli!", 'Ура! Список чистый и аккуратный!', 'Hooray! The list is clean and tidy!'),
    hints: [
      L3("Kerak: tugma, funksiya va click tinglovchisi.", 'Нужно: кнопка, функция и слушатель click.', 'You need: the button, a function and a click listener.'),
      L3("Funksiyada: querySelectorAll bilan .done larni yig'ing va sikl bilan har biriga remove().", 'В функции: собери .done через querySelectorAll и циклом сделай каждому remove().', 'In the function: collect the .done ones with querySelectorAll and loop remove() over each.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noListen: L3("Tugmada hali tinglovchi yo'q: addEventListener va click.", 'На кнопке ещё нет слушателя: addEventListener и click.', 'There’s no listener on the button yet: addEventListener and click.'),
    called: L3("Tinglovchi qo'yilmadi: funksiya nomi qavssiz bo'lsin.", 'Слушатель не поставлен: имя функции — без скобок.', 'The listener wasn’t set: the function name goes without brackets.'),
    all: L3("Butun ro'yxat ketdi: remove ni har bir bajarilgan vazifaga qo'llang, ro'yxatga emas.", 'Ушёл весь список: делай remove каждому сделанному делу, а не списку.', 'The whole list went: apply remove to each done item, not to the list.'),
    none: L3("Hech narsa ketmadi: selektorni tekshiring, class uchun nuqta kerak.", 'Ничего не ушло: проверь селектор, для class нужна точка.', 'Nothing went: check the selector, a class needs a dot.'),
    first: L3("Faqat bittasi ketdi: querySelectorAll va sikl kerak.", 'Ушло только одно: нужны querySelectorAll и цикл.', 'Only one went: you need querySelectorAll and a loop.'),
    wrong: L3("Boshqa vazifalar ketdi: faqat done class idagilarni oling.", 'Ушли не те дела: бери только с class done.', 'The wrong items went: take only those with the class done.'),
    byHand: L3("Boshqa ro'yxatda ishlamadi: vazifalar qo'lda tanlangan. .done bo'yicha yig'ing.", 'На другом списке не сработало: дела выбраны руками. Собирай по .done.', 'It didn’t work on another list: the items were picked by hand. Collect them by .done.'),
    no: L3("Ro'yxat hali tayyor emas: ro'yxatga qarang.", 'Список пока не готов: посмотри на чек-лист.', 'The list isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi sahifadagi keraksiz narsalarni tozalay olasiz!", 'Теперь ты умеешь убирать со страницы лишнее!', 'Now you can clean up the page!') },
      { k: 'a', text: L3("remove nuqtadan oldingi elementni olib tashlaydi.", 'remove убирает элемент перед точкой.', 'remove takes away the element before the dot.') },
      { k: 'b', text: L3("Bir nechtasini olib tashlash uchun: querySelectorAll va sikl.", 'Чтобы убрать несколько: querySelectorAll и цикл.', 'To remove several: querySelectorAll and a loop.') },
      { k: 'c', text: L3("Ro'yxatni funksiya ichida yig'ing: har safar yangisi bo'ladi.", 'Собирай список внутри функции: каждый раз он свежий.', 'Collect the list inside the function: it’s fresh each time.') },
      { k: null, text: L3("Keyingi darsda har bir element uchun bitta buyruq: forEach. Ko'rishguncha!", 'На следующем уроке — одна команда для каждого элемента: forEach. До встречи!', 'Next lesson: one command for each element, forEach. See you!') }
    ],
    roles: {
      a: L3("vali.remove()", 'vali.remove()', 'vali.remove()'),
      b: L3("querySelectorAll(\".spam\")", 'querySelectorAll(".spam")', 'querySelectorAll(".spam")'),
      c: L3("function first() { … }", 'function first() { … }', 'function first() { … }')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
