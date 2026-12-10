// @jsp-dom9
// =============================================================================
// ===== ПРАКТИКА 32 · «Kodi chati» · к теме 32 «Создаём элементы: createElement и append» =====
// ЗАМЫСЕЛ (10.12.2026). Чат Коди: сообщение пишут, жмут «Yuborish» — а в списке ничего нового: элемент создан, но не поставлен
// на страницу. Ученик: createElement (рамка; полоса «Sinov» пишет «Qalay?» и жмёт) → append (рамка) → почини li, созданный
// вне функции (второе сообщение только переносит его; доп. — li.append(chat) уносит весь чат) → своя команда: имя из поля
// пунктом в конец списка и пустое поле (скрытая серия с тремя другими именами).
// =============================================================================
const META = {
  lessonId: 'javascript-18p1-sozdanie-elementov',
  module: 'javascript-m1-osnovy',
  lessonTitle: { uz: "32-amaliyot. Kodi chati", ru: 'Практика 32. Чат Коди', en: 'Practice 32. Kodi’s chat' }
};
const P32 = {
  title: L3("Kodi chati", 'Чат Коди', 'Kodi’s chat'),
  hi: L3("Salom!", 'Привет!', 'Hi!'),
  ph: L3("Xabar", 'Сообщение', 'Message'),
  send: L3("Yuborish", 'Отправить', 'Send'),
  how: L3("Qalay?", 'Как дела?', 'How are you?'),
  ok: L3("Zo'r", 'Супер', 'Great'),
  team: L3("Jamoa", 'Команда', 'Team'),
  name: L3("Ism", 'Имя', 'Name'),
  add: L3("Qo'shish", 'Добавить', 'Add')
};
const CHAT = (pk) => ['<h1>' + pk(P32.title) + '</h1>', '<ul id="chat">', '  <li>' + pk(P32.hi) + '</li>', '</ul>', '<input id="text" placeholder="' + pk(P32.ph) + '">', '<button id="add">' + pk(P32.send) + '</button>'];
const TEAM = (pk) => ['<h1>' + pk(P32.team) + '</h1>', '<input id="name" placeholder="' + pk(P32.name) + '">', '<button id="add">' + pk(P32.add) + '</button>', '<ol id="team"></ol>'];
const Q = (n, s) => 'let ' + n + ' = document.querySelector("' + s + '");';
const HEAD = [Q('chat', '#chat'), Q('text', '#text'), Q('btn', '#add')];
const SEND = (t, n) => [{ type: t, at: '#text' }].concat(Array.from({ length: n || 1 }, () => ({ click: '#add' })));
const FN = (a, b, c) => ['function add() {', '  let li = document.' + a + '("li");', '  li.textContent = text.' + (c == null ? 'value' : c) + ';', '  ' + b + ';', '}', 'btn.addEventListener("click", add);'];
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

const PR = {
  file: 'script.js',
  run: jpDomRun,
  pages: {
    chat: { title: P32.title, html: CHAT },
    team: { title: P32.team, html: TEAM }
  },
  page: 'chat',
  ownPage: 'team',
  ownSeries: [{ type: 'Ali', at: '#name' }, { click: '#add' }, { type: 'Lola', at: '#name' }, { click: '#add' }],
  next: L3("Elementlarni o'chiramiz: remove", 'Удаляем элементы: remove', 'Removing elements: remove'),
  tabs: [
    { ico: 'star', c: '#7C5CFA', name: L3("Yaratish", 'Создать', 'Create') },
    { ico: 'mail', c: '#F59E0B', name: L3("Qo'yish", 'Поставить', 'Place') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Jamoa", 'Команда', 'Team') }
  ],
  hook: {
    code: () => HEAD.concat(['function add() {', '  let li = document.createElement("li");', '  li.textContent = text.value;', '}', 'btn.addEventListener("click", add);']),
    series: [{ type: 'Qalay?', at: '#text' }, { click: '#add' }]
  },
  ownDefault: () => [Q('team', '#team'), Q('nameInp', '#name'), Q('btn', '#add'), 'function add() {', '  let li = document.createElement("li");', '  li.textContent = nameInp.value;', '  team.append(li);', '  nameInp.value = "";', '}', 'btn.addEventListener("click", add);'].join('\n'),
  tasks: [
    // З1 · createElement в рамке: новый пункт с сообщением в конце чата.
    (pk) => {
      const code = (v) => HEAD.concat(FN(v, 'chat.append(li)')).join('\n');
      const msg = pk(P32.how);
      return jpTask(1, {
        kind: 'slot-create', code0: code(''), answer: code('createElement'), ph: L3("yaratish buyrug'i", 'команда создания', 'create command'),
        series: SEND(msg),
        wantPage: [{ sel: '#chat', text: pk(P32.hi) + ' ' + msg }],
        goal: (R) => (!R.err && same(R.list('#chat'), [pk(P32.hi), msg]) && same(R.act(SEND(pk(P32.ok))).list('#chat'), [pk(P32.hi), pk(P32.ok)]) ? null : false),
        why: (R) => {
          if (R.err) return /createelement|CreateElement/.test(R.src) ? C.t1.caseE : null;
          return C.t1.no;
        },
        sample: ['  let li = document.createElement("li");'],
        drill: (() => {
          const dc = (v) => HEAD.concat(['function add() {', '  let li = document.createElement("' + v + '");', '  li.textContent = text.value;', '  chat.append(li);', '}', 'btn.addEventListener("click", add);']).join('\n');
          return { code0: dc(''), answer: dc('li'), series: SEND(msg),
            goal: (R) => (!R.err && same(R.list('#chat'), [pk(P32.hi), msg]) && /createElement\(\s*["'`]li["'`]/.test(jpQuotes(R.code)) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · append в рамке: созданный пункт встаёт в конец чата.
    (pk) => {
      const code = (v) => HEAD.concat(FN('createElement', 'chat.' + v + '(li)')).join('\n');
      const msg = pk(P32.how);
      return jpTask(2, {
        kind: 'slot-append', code0: code(''), answer: code('append'), ph: L3("qo'yish buyrug'i", 'команда вставки', 'place command'),
        series: SEND(msg),
        wantPage: [{ sel: '#chat', text: pk(P32.hi) + ' ' + msg }],
        goal: (R) => (!R.err && same(R.list('#chat'), [pk(P32.hi), msg]) && same(R.act(SEND('Ha', 2)).list('#chat'), [pk(P32.hi), 'Ha', 'Ha']) ? null : false),
        why: (R) => {
          if (R.err && /chat\.(push|add)\(/.test(R.src)) return C.t2.push;
          if (R.err) return null;
          if (same(R.list('#chat'), [msg, pk(P32.hi)])) return C.t2.first;
          return C.t2.no;
        },
        sample: ['  chat.append(li);'],
        drill: (() => {
          const dc = (v) => HEAD.concat(FN('createElement', 'chat.append(li)', v)).join('\n');
          return { code0: dc(''), answer: dc('value'), series: SEND(msg),
            goal: (R) => (!R.err && same(R.list('#chat'), [pk(P32.hi), msg]) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини li вне функции: один элемент — второе нажатие только переносит его, пунктов не прибавляется.
    (pk) => {
      const out = HEAD.concat(['let li = document.createElement("li");', 'function add() {', '  li.textContent = text.value;', '  chat.append(li);', '}', 'btn.addEventListener("click", add);']).join('\n');
      const fix = HEAD.concat(FN('createElement', 'chat.append(li)')).join('\n');
      const ser = SEND('Ha', 2);
      return jpTask(3, {
        kind: 'fix-create-outside', show0: true, code0: out, answer: fix,
        series: ser,
        wantPage: [{ sel: '#chat', text: pk(P32.hi) + ' Ha Ha' }],
        goal: (R) => (!R.err && same(R.list('#chat'), [pk(P32.hi), 'Ha', 'Ha']) && same(R.act(SEND('Ok', 3)).list('#chat'), [pk(P32.hi), 'Ok', 'Ok', 'Ok']) ? null : false),
        why: (R) => {
          if (R.err) return null;
          if (R.list('#chat').length === 2) return C.t3.moved;
          return C.t3.no;
        },
        sample: ['function add() {', '  let li = document.createElement("li");', '  li.textContent = text.value;', '  chat.append(li);', '}'],
        drill: (() => {
          const dc = (x) => HEAD.concat(FN('createElement', x)).join('\n');
          return { show0: true, code0: dc('li.append(chat)'), answer: dc('chat.append(li)'), series: SEND(msg0(pk)),
            goal: (R) => (!R.err && same(R.list('#chat'), [pk(P32.hi), msg0(pk)]) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своя команда: имя из поля — пунктом в конец списка, поле пустое. Скрытая серия — три других имени.
    (pk, store) => {
      const ser = (names) => [].concat(...names.map((n) => [{ type: n, at: '#name' }, { click: '#add' }]));
      const two = ['Ali', 'Lola'], three = ['Bek', 'Zara', 'Olim'];
      return jpTask(4, {
        kind: 'own-create', big: true, page: 'team', series: ser(two), code0: '', answer: PR.ownDefault(pk),
        list: [
          { t: L3("tugmada click tinglovchisi", 'на кнопке слушатель click', 'a click listener on the button'), ok: (R) => !R.err && (R.ls || []).some((l) => l.type === 'click') },
          { t: L3("har bosishda yangi li", 'каждое нажатие — новый li', 'every click makes a new li'), ok: (R) => !R.err && R.list('#team').length === 2 },
          { t: L3("ismlar ro'yxatda tartib bilan", 'имена в списке по порядку', 'the names are in the list in order'), ok: (R) => !R.err && same(R.list('#team'), two) && same(R.act(ser(three)).list('#team'), three) },
          { t: L3("bosgandan keyin maydon bo'sh", 'после нажатия поле пустое', 'the field is empty after a click'), ok: (R) => !R.err && R.fval('#name') === '' && R.list('#team').length > 0 }
        ],
        goal: (R) => {
          if (R.err) return false;
          const L = R.ls || [], got = R.list('#team');
          if (!L.length) return /addEventListener/.test(R.src) ? C.t4.called : C.t4.noListen;
          if (!got.length) return /createElement/.test(R.src) ? C.t4.noAppend : C.t4.noCreate;
          if (got.length === 1) return C.t4.one;
          if (got.every((x) => !x)) return C.t4.noText;
          if (got[1] === 'AliLola') return C.t4.noClear;
          if (!same(got, two)) return got.indexOf('Ali') > 0 ? C.t4.order : C.t4.noValue;
          if (!same(R.act(ser(three)).list('#team'), three)) return C.t4.byHand;
          if (R.fval('#name') !== '') return C.t4.noClear;
          return null;
        },
        sample: ['function add() {', '  let li = document.createElement("li");', '  ...', '  team.append(li);', '  nameInp.value = "";', '}'],
        onSolved: (st) => store.set('myCode', st.code.trim())
      });
    }
  ]
};
function msg0(pk) { return pk(P32.how); }

const C = {
  s1: {
    eyebrow: L3("Chat", 'Чат', 'Chat'),
    say: L3("Salom! Men chat qildim: xabar yozib «Yuborish»ni bossangiz, u ro'yxatning oxirida chiqishi kerak. Ishga tushiring, men «Qalay?» deb yozaman!",
      'Привет! Я сделал чат: пишешь сообщение, жмёшь «Отправить», и оно должно появиться в конце списка. Запусти, а я напишу «Как дела?»!',
      'Hi! I made a chat: type a message, click “Send”, and it should appear at the end of the list. Run it, and I’ll type “How are you?”!'),
    broke: L3("Xabar qayerda? Ro'yxatda faqat «Salom!»", 'Где сообщение? В списке только «Привет!»', 'Where’s the message? The list only has “Hi!”'),
    done: L3("Tushundim: createElement yangi li yaratadi, lekin u faqat xotirada yashaydi. Sahifaga qo'yish uchun append kerak: u elementni ro'yxat oxiriga qo'yadi. To'rtta topshiriqda sinaymiz.",
      'Понял: createElement создаёт новый li, но он живёт только в памяти. Чтобы поставить его на страницу, нужен append: он ставит элемент в конец списка. Проверим в четырёх заданиях.',
      'Got it: createElement makes a new li, but it only lives in memory. To put it on the page you need append: it places the element at the end of the list. Let’s try it in four tasks.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Xabarni sahifaga chiqaramiz", 'Выведем сообщение на страницу', 'Let’s put the message on the page')
  },
  t1: {
    eyebrow: L3("Yaratish", 'Создать', 'Create'),
    say: L3("Boshlaymiz! Qaysi buyruq yangi element yaratadi? Ramkaga yozing. append allaqachon bor. Men «Qalay?» deb yozib yuboraman.",
      'Начнём! Какая команда создаёт новый элемент? Впиши в рамку. append уже есть. Я напишу «Как дела?» и отправлю.',
      'Let’s start! Which command creates a new element? Type it in the box. append is already there. I’ll type “How are you?” and send it.'),
    ask: L3("Ramkaga buyruq nomini yozing", 'Впиши в рамку имя команды', 'Type the command name in the box'),
    ok: L3("Zo'r! Chatda yangi xabar!", 'Отлично! В чате новое сообщение!', 'Great! A new message in the chat!'),
    hints: [
      L3("«Element yaratish» inglizcha: create va Element.", '«Создать элемент» по-английски: create и Element.', '“Create element” in English: create and Element.'),
      L3("createElement: E katta harf bilan.", 'createElement: E — большая буква.', 'createElement: a capital E.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    caseE: L3("Buyruq nomida harflar katta-kichikligi muhim: createElement, E katta.", 'В имени команды важны большие и маленькие буквы: createElement, E большая.', 'Capital letters matter in the command name: createElement, with a capital E.'),
    no: L3("Hali emas: chatda «Qalay?» chiqsin.", 'Пока нет: в чате должно выйти «Как дела?».', 'Not yet: the chat should show “How are you?”.'),
    drill: L3("qanday teg yaratamiz? ro'yxat bandi kerak", 'какой тег создаём? нужен пункт списка', 'which tag do we create? we need a list item'),
    drillNo: L3("Hali emas: ro'yxat bandi li tegi bo'ladi.", 'Пока нет: пункт списка — это тег li.', 'Not yet: a list item is the li tag.')
  },
  t2: {
    eyebrow: L3("Qo'yish", 'Поставить', 'Place'),
    say: L3("Element yaratildi! Endi uni chat ro'yxatining oxiriga qo'yamiz. Qaysi buyruq? Ramkaga yozing.",
      'Элемент создан! Теперь поставим его в конец списка чата. Какая команда? Впиши в рамку.',
      'The element is created! Now let’s put it at the end of the chat list. Which command? Type it in the box.'),
    ask: L3("Ramkaga buyruq nomini yozing", 'Впиши в рамку имя команды', 'Type the command name in the box'),
    ok: L3("Ajoyib! Xabar o'z joyida!", 'Класс! Сообщение на месте!', 'Awesome! The message is in place!'),
    hints: [
      L3("«Oxiriga qo'sh» inglizcha: append.", '«Добавить в конец» по-английски: append.', '“Add to the end” in English: append.'),
      L3("append: a-p-p-e-n-d.", 'append: a-p-p-e-n-d.', 'append: a-p-p-e-n-d.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    push: L3("push massivga qo'shadi, sahifaga emas. Elementni sahifaga append qo'yadi.", 'push добавляет в массив, а не на страницу. На страницу элемент ставит append.', 'push adds to an array, not to the page. append puts the element on the page.'),
    first: L3("Xabar boshiga tushdi: oxiriga qo'yadigan buyruq kerak.", 'Сообщение встало в начало: нужна команда, которая ставит в конец.', 'The message went to the start: you need the command that adds to the end.'),
    no: L3("Hali emas: «Qalay?» chatning oxirida chiqsin.", 'Пока нет: «Как дела?» должно выйти в конце чата.', 'Not yet: “How are you?” should appear at the end of the chat.'),
    drill: L3("li elementiga maydon matnini yozing", 'запиши в элемент li текст поля', 'write the field’s text into the li element'),
    drillNo: L3("Hali emas: maydon matni value da.", 'Пока нет: текст поля — в value.', 'Not yet: the field’s text is in value.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ikkalasi tayyor! Bu kodda men ikki marta «Ha» yuboraman, lekin chatda bitta «Ha» chiqadi. Element qayerda yaratilyapti? Tuzating.",
      'Оба готовы! В этом коде я отправлю «Ha» два раза, а в чате выходит одно «Ha». Где создаётся элемент? Почини.',
      'Both done! In this code I send “Ha” twice, but the chat shows only one “Ha”. Where is the element created? Fix it.'),
    ask: L3("Ikkala xabar chiqsin", 'Пусть выйдут оба сообщения', 'Make both messages appear'),
    ok: L3("Mana bu ish! Har bosishda yangi xabar!", 'Вот это да! Каждое нажатие — новое сообщение!', 'That’s it! Every click makes a new message!'),
    hints: [
      L3("Bitta createElement bitta element beradi. append uni faqat ko'chiradi.", 'Один createElement даёт один элемент. append его только переносит.', 'One createElement gives one element. append only moves it.'),
      L3("createElement qatorini funksiya ichiga, birinchi qatorga o'tkazing.", 'Перенеси строку с createElement внутрь функции, первой строкой.', 'Move the createElement line inside the function, as its first line.'),
      L3("Namunada funksiya to'liq yozilgan.", 'В образце функция целиком.', 'The example shows the whole function.')
    ],
    moved: L3("Hamon bitta «Ha»: element bitta, har bosishda u faqat joyidan ko'chyapti. Uni funksiya ichida yarating.", 'Всё ещё одно «Ha»: элемент один, каждое нажатие его только переносит. Создавай его внутри функции.', 'Still one “Ha”: there’s one element, and each click only moves it. Create it inside the function.'),
    no: L3("Hali emas: chatda ikkita «Ha» chiqsin.", 'Пока нет: в чате должно выйти два «Ha».', 'Not yet: the chat should show two “Ha”.'),
    drill: L3("bu yerda butun chat yo'qolyapti", 'здесь пропадает весь чат', 'here the whole chat disappears'),
    drillNo: L3("Hali emas: li.append(chat) butun chatni li ichiga olib ketadi. Teskarisi kerak: chat.append(li).", 'Пока нет: li.append(chat) уносит весь чат внутрь li. Нужно наоборот: chat.append(li).', 'Not yet: li.append(chat) carries the whole chat into the li. It should be the other way: chat.append(li).')
  },
  t4: {
    eyebrow: L3("Jamoa", 'Команда', 'Team'),
    say: L3("Hammasi ishlayapti! Endi o'z ro'yxatingiz: jamoa. Ism yozib «Qo'shish»ni bosganda, ism ro'yxat oxirida yangi band bo'lib chiqsin, maydon esa tozalansin. Men Ali va Lola ni, keyin boshqa ismlarni qo'shaman.",
      'Всё работает! Теперь свой список: команда. Когда пишут имя и жмут «Добавить», имя должно выйти новым пунктом в конце списка, а поле — очиститься. Я добавлю Ali и Lola, а потом другие имена.',
      'Everything works! Now your own list: a team. When a name is typed and “Add” is clicked, the name should appear as a new item at the end of the list, and the field should clear. I’ll add Ali and Lola, then other names.'),
    ask: L3("Jamoa ro'yxatini yozing", 'Напиши список команды', 'Write the team list'),
    ok: L3("Ura! Jamoa yig'ilyapti!", 'Ура! Команда собирается!', 'Hooray! The team is coming together!'),
    hints: [
      L3("Kerak: ro'yxat, maydon, tugma, funksiya va click tinglovchisi.", 'Нужно: список, поле, кнопка, функция и слушатель click.', 'You need: the list, the field, the button, a function and a click listener.'),
      L3("Funksiyada: createElement bilan li, unga nameInp.value, team.append(li), keyin maydonga bo'sh matn.", 'В функции: li через createElement, в него nameInp.value, team.append(li), потом в поле пустая строка.', 'In the function: an li with createElement, nameInp.value into it, team.append(li), then an empty string into the field.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noListen: L3("Tugmada hali tinglovchi yo'q: addEventListener va click.", 'На кнопке ещё нет слушателя: addEventListener и click.', 'There’s no listener on the button yet: addEventListener and click.'),
    called: L3("Tinglovchi qo'yilmadi: funksiya nomi qavssiz bo'lsin.", 'Слушатель не поставлен: имя функции — без скобок.', 'The listener wasn’t set: the function name goes without brackets.'),
    noCreate: L3("Ro'yxat bo'sh: yangi li elementini createElement bilan yarating.", 'Список пустой: создай новый li через createElement.', 'The list is empty: create a new li with createElement.'),
    noAppend: L3("li yaratildi, lekin sahifada yo'q: team.append(li) bilan qo'ying.", 'li создан, но его нет на странице: поставь через team.append(li).', 'The li was created but isn’t on the page: place it with team.append(li).'),
    one: L3("Ro'yxatda bitta band: li funksiya ichida, har bosishda yangidan yaratilsin.", 'В списке один пункт: li должен создаваться внутри функции, заново при каждом нажатии.', 'The list has one item: the li should be created inside the function, anew on every click.'),
    noText: L3("Bandlar bo'sh: li.textContent ga ismni yozing.", 'Пункты пустые: запиши имя в li.textContent.', 'The items are empty: write the name into li.textContent.'),
    noClear: L3("Ikkinchi ism birinchisiga yopishdi: bosgandan keyin maydonga bo'sh matn yozing.", 'Второе имя слиплось с первым: после нажатия запиши в поле пустую строку.', 'The second name stuck to the first: after the click, write an empty string into the field.'),
    order: L3("Ismlar teskari tartibda: append oxiriga qo'yadi, shuni ishlating.", 'Имена в обратном порядке: append ставит в конец, используй его.', 'The names are in reverse order: append adds to the end, use it.'),
    noValue: L3("Ismni maydonning value sidan oling.", 'Бери имя из value поля.', 'Take the name from the field’s value.'),
    byHand: L3("Boshqa ismlar bilan ro'yxat to'g'ri chiqmadi: ism qo'lda yozilgan. value dan oling.", 'С другими именами список вышел неверным: имя написано руками. Бери из value.', 'With other names the list came out wrong: the name was typed by hand. Take it from value.'),
    no: L3("Ro'yxat hali tayyor emas: ro'yxatga qarang.", 'Список пока не готов: посмотри на чек-лист.', 'The list isn’t ready yet: check the checklist.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Endi kod sahifaga yangi elementlar qo'sha oladi!", 'Теперь код умеет добавлять на страницу новые элементы!', 'Now the code can add new elements to the page!') },
      { k: 'a', text: L3("createElement yangi element yaratadi, u hali xotirada.", 'createElement создаёт новый элемент, пока он только в памяти.', 'createElement makes a new element; for now it’s only in memory.') },
      { k: 'b', text: L3("append uni ro'yxat oxiriga qo'yadi.", 'append ставит его в конец списка.', 'append puts it at the end of the list.') },
      { k: 'c', text: L3("Bitta createElement bitta element beradi: har safar yangisi funksiya ichida.", 'Один createElement — один элемент: каждый раз новый, внутри функции.', 'One createElement gives one element: a new one each time, inside the function.') },
      { k: null, text: L3("Keyingi darsda elementlarni sahifadan olib tashlashni o'rganamiz. Ko'rishguncha!", 'На следующем уроке научимся убирать элементы со страницы. До встречи!', 'Next lesson we’ll learn to remove elements from the page. See you!') }
    ],
    roles: {
      a: L3("createElement(\"li\")", 'createElement("li")', 'createElement("li")'),
      b: L3("append(li)", 'append(li)', 'append(li)'),
      c: L3("function add() { … }", 'function add() { … }', 'function add() { … }')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
