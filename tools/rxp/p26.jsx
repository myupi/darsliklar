// @rxp-api
// =============================================================================
// ===== ПРАКТИКА 26 · «Server bilan suhbat» · к теме 26 «Что такое API» =====
// ЗАМЫСЕЛ (21.12.2026). Кода React нет: ученик пишет адреса учебного JSONPlaceholder (как в адресной строке Урока 26),
// окно Chrome открывает их по очереди — сырой JSON и Network с 200 / 404. Коди просит адрес «mehmonlar» — 404 и {}.
// Ученик: users в конце адреса (рамка) → номер пользователя по имени (рамка, ответ ищется в JSON) → почини: userz и
// posts/0 → свой заказ: три адреса (все дела, второй пост, Ervin Howell).
// =============================================================================
const META = {
  lessonId: 'react-25p-chto-takoe-api',
  module: 'react-m6',
  lessonTitle: { uz: "26-amaliyot. Server bilan suhbat", ru: 'Практика 26. Разговор с сервером', en: 'Practice 26. Talking to a server' }
};
const API26 = 'https://jsonplaceholder.typicode.com/';
const st26 = (R, i) => (R.reqs && R.reqs[i] ? R.reqs[i].status : 0);
const body26 = (R, i) => (R.reqs && R.reqs[i] ? R.reqs[i].body : null);
const anyBody26 = (R, ok) => (R.reqs || []).some((r) => r.status === 200 && ok(r.body, r));

const PR = {
  mode: 'api',
  file: 'manzillar.txt',
  next: L3("Axios", 'Axios', 'Axios'),
  tabs: [
    { ico: 'globe', c: '#7C5CFA', name: L3("users", 'users', 'users') },
    { ico: 'key', c: '#F59E0B', name: L3("Raqam", 'Номер', 'Number') },
    { ico: 'doc', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Buyurtma", 'Заказ', 'Order') }
  ],
  hook: { code: () => [API26 + 'mehmonlar'], okHook: true },
  own: () => ({}),
  ownDefault: () => [API26 + 'todos', API26 + 'posts/2', API26 + 'users/2'].join('\n'),
  tasks: [
    // З1 · users в конце адреса.
    () => rpTask(1, {
      kind: 'slot-api-users', code0: API26, answer: API26 + 'users', ph: L3("manzil", 'адрес', 'address'),
      goal: (R) => (st26(R, 0) === 200 && Array.isArray(body26(R, 0)) && body26(R, 0).length === 10 && body26(R, 0)[0].username ? null : false),
      why: (R) => {
        if (st26(R, 0) === 404) return C.t1.e404;
        if (st26(R, 0) === 200 && !Array.isArray(body26(R, 0))) return C.t1.one;
        if (st26(R, 0) === 200 && !(body26(R, 0)[0] || {}).username) return C.t1.other;
        return null;
      },
      probe: [['user', 'e404'], ['users/1', 'one'], ['posts', 'other'], ['userz', 'e404']],
      sample: [API26 + 'users'],
      drill: { code0: API26, answer: API26 + 'todos', goal: (R) => (st26(R, 0) === 200 && Array.isArray(body26(R, 0)) && 'completed' in (body26(R, 0)[0] || {}) ? null : C.t1.drillNo) }
    }),
    // З2 · номер пользователя по имени.
    () => rpTask(2, {
      kind: 'slot-api-id', code0: API26 + 'users/', answer: API26 + 'users/3', ph: L3("raqam", 'номер', 'number'),
      goal: (R) => (st26(R, 0) === 200 && (body26(R, 0) || {}).name === 'Clementine Bauch' ? null : false),
      why: (R) => {
        const b = body26(R, 0);
        if (st26(R, 0) === 404) return C.t2.e404;
        if (Array.isArray(b)) return C.t2.all;
        if (b && b.name) return fillL(C.t2.other, { n: b.name });
        return null;
      },
      probe: [['2', 'other'], ['0', 'e404'], ['11', 'e404'], ['', 'all']],
      sample: [API26 + 'users/3'],
      drill: { code0: API26 + 'posts/', answer: API26 + 'posts/1', goal: (R) => (st26(R, 0) === 200 && (body26(R, 0) || {}).id === 1 && 'title' in (body26(R, 0) || {}) ? null : C.t2.drillNo) }
    }),
    // З3 · почини: userz и posts/0.
    () => rpTask(3, {
      kind: 'fix-api', show0: true, code0: [API26 + 'userz', API26 + 'posts/0'].join('\n'), answer: [API26 + 'users', API26 + 'posts/1'].join('\n'),
      goal: (R) => (R.reqs.length === 2 && st26(R, 0) === 200 && Array.isArray(body26(R, 0)) && (body26(R, 0)[0] || {}).username && st26(R, 1) === 200 && (body26(R, 1) || {}).id === 1 && 'title' in (body26(R, 1) || {}) ? null : false),
      why: (R) => {
        if (R.reqs.length !== 2) return C.t3.two;
        if (st26(R, 0) !== 200 || st26(R, 1) !== 200) return C.t3.e404;
        if (!Array.isArray(body26(R, 0)) || !(body26(R, 0)[0] || {}).username) return C.t3.users;
        if ((body26(R, 1) || {}).id !== 1) return C.t3.first;
        return null;
      },
      probe: [[[API26 + 'users', API26 + 'posts/0'].join('\n'), 'e404'], [[API26 + 'users', API26 + 'posts/2'].join('\n'), 'first'], [API26 + 'users', 'two'], [[API26 + 'users/1', API26 + 'posts/1'].join('\n'), 'users']],
      sample: [API26 + 'users', API26 + 'posts/1'],
      drill: { show0: true, code0: API26 + 'todo/1', answer: API26 + 'todos/1', goal: (R) => (st26(R, 0) === 200 && (body26(R, 0) || {}).id === 1 && 'completed' in (body26(R, 0) || {}) ? null : C.t3.drillNo) }
    }),
    // З4 · свой заказ: три адреса.
    () => {
      const todos = (R) => anyBody26(R, (b) => Array.isArray(b) && 'completed' in (b[0] || {}));
      const post2 = (R) => anyBody26(R, (b) => !Array.isArray(b) && b.id === 2 && 'title' in b && !('completed' in b));
      const ervin = (R) => anyBody26(R, (b) => !Array.isArray(b) && b.name === 'Ervin Howell');
      return rpTask(4, {
        kind: 'own-api', big: true, code0: '', answer: PR.ownDefault(),
        list: [
          { t: L3("hamma vazifalar", 'все дела', 'all to-dos'), ok: (R) => R.ok && todos(R) },
          { t: L3("2-post", 'пост номер 2', 'post number 2'), ok: (R) => R.ok && post2(R) },
          { t: L3("Ervin Howell", 'Ervin Howell', 'Ervin Howell'), ok: (R) => R.ok && ervin(R) },
          { t: L3("hammasi 200", 'всё 200', 'all 200'), ok: (R) => R.ok && R.reqs.length > 0 && R.reqs.every((r) => r.status === 200) }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (R.reqs.some((r) => r.status !== 200)) return C.t4.e404;
          if (!todos(R)) return C.t4.todos;
          if (!post2(R)) return C.t4.post;
          if (!ervin(R)) return C.t4.ervin;
          return null;
        },
        probe: [[[API26 + 'todos', API26 + 'posts/2'].join('\n'), 'ervin'], [[API26 + 'todos/1', API26 + 'posts/2', API26 + 'users/2'].join('\n'), 'todos'], [[API26 + 'todos', API26 + 'todos/2', API26 + 'users/2'].join('\n'), 'post'], [[API26 + 'todos', API26 + 'post/2'].join('\n'), 'e404']],
        sample: [API26 + '…', API26 + '…', API26 + '…']
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("API", 'API', 'API'),
    say: L3("Salom! Serverdan mehmonlar ro'yxatini so'rayapman. Manzilni yozdim: oxirida mehmonlar so'zi. Ishga tushiring, oyna shu manzilni ochadi!",
      'Привет! Прошу у сервера список гостей. Адрес написал: в конце слово mehmonlar. Запусти, окно откроет этот адрес!',
      'Hi! I’m asking the server for the guest list. I wrote the address: it ends with the word mehmonlar. Run it, the window opens that address!'),
    broke: L3("404 va bo'sh qavslar: server bunday manzilni bilmaydi!", '404 и пустые скобки: сервер не знает такого адреса!', '404 and empty braces: the server doesn’t know that address!'),
    done: L3("Tushundim: API faqat o'z manzillarini biladi: users, posts, todos. Oxiriga raqam qo'shsak, bitta yozuv keladi. Network esa javob kodini ko'rsatadi: 200 bo'lsa bor, 404 bo'lsa yo'q. To'rtta topshiriq bor.",
      'Понял: API знает только свои адреса: users, posts, todos. Если добавить номер в конец, придёт одна запись. А Network показывает код ответа: 200 — есть, 404 — нет. Впереди четыре задания.',
      'Got it: an API only knows its own addresses: users, posts, todos. Add a number at the end and you get one record. Network shows the answer code: 200 means it’s there, 404 means it isn’t. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("API manzillari bilan ishlaymiz", 'Работаем с адресами API', 'Let’s work with API addresses')
  },
  t1: {
    eyebrow: L3("users", 'users', 'users'),
    say: L3("Ishga kirishdik! Bizga hamma foydalanuvchilar kerak. Manzil oxiriga to'g'ri so'zni yozing.",
      'За дело! Нам нужны все пользователи. Впиши в конец адреса нужное слово.',
      'Let’s get to work! We need all the users. Type the right word at the end of the address.'),
    ask: L3("Hamma foydalanuvchilar manzilini yozing", 'Впиши адрес всех пользователей', 'Type the address for all users'),
    ok: L3("Ishladi! O'nta foydalanuvchi keldi!", 'Получилось! Пришли десять пользователей!', 'It worked! Ten users arrived!'),
    hints: [
      L3("Foydalanuvchi inglizcha user. Hammasi kerak bo'lsa, ko'plikda.", 'Пользователь по-английски user. Если нужны все — во множественном числе.', 'A user is a user. If you need them all, use the plural.'),
      L3("users, raqamsiz.", 'users, без номера.', 'users, with no number.'),
      L3("Namunada manzil to'liq yozilgan.", 'В образце адрес целиком.', 'The example shows the whole address.')
    ],
    e404: L3("404: server bunday manzilni bilmaydi. Harflarni tekshiring.", '404: сервер не знает такого адреса. Проверь буквы.', '404: the server doesn’t know that address. Check the letters.'),
    one: L3("Bitta foydalanuvchi keldi: hammasi kerak bo'lsa, raqam yozilmaydi.", 'Пришёл один пользователь: если нужны все, номер не пишут.', 'One user arrived: if you want them all, leave out the number.'),
    other: L3("Javob keldi, lekin bu foydalanuvchilar emas: boshqa ro'yxat ochildi.", 'Ответ пришёл, но это не пользователи: открылся другой список.', 'An answer came, but these aren’t users: a different list opened.'),
    drill: L3("hamma vazifalar ro'yxatini oching", 'открой список всех дел', 'open the list of all to-dos'),
    drillNo: L3("Hali emas: vazifalar inglizcha todos.", 'Пока нет: дела по-английски todos.', 'Not yet: to-dos are todos.')
  },
  t2: {
    eyebrow: L3("Raqam", 'Номер', 'Number'),
    say: L3("Ro'yxat bor! Endi faqat Clementine Bauch kerak. Uning raqamini oxiriga yozing. Raqamni oldingi ro'yxatdan qidiring.",
      'Список есть! Теперь нужна только Clementine Bauch. Впиши в конец её номер. Номер ищи в прошлом списке.',
      'We have the list! Now we only need Clementine Bauch. Type her number at the end. Look for the number in the previous list.'),
    ask: L3("Clementine Bauch raqamini yozing", 'Впиши номер Clementine Bauch', 'Type Clementine Bauch’s number'),
    ok: L3("Zo'r chiqdi! Mana Clementine!", 'Красота! Вот и Clementine!', 'Looking good! There’s Clementine!'),
    hints: [
      L3("Ro'yxatda har kishining id xususiyati bor. Clementine nechanchi turibdi?", 'В списке у каждого есть свойство id. Каким по счёту стоит Clementine?', 'In the list everyone has an id property. Where is Clementine?'),
      L3("U uchinchi.", 'Она третья.', 'She’s third.'),
      L3("Namunada manzil to'liq yozilgan.", 'В образце адрес целиком.', 'The example shows the whole address.')
    ],
    e404: L3("404: bunday raqamli foydalanuvchi yo'q. Raqamlar 1 dan 10 gacha.", '404: пользователя с таким номером нет. Номера от 1 до 10.', '404: there’s no user with that number. Numbers go from 1 to 10.'),
    all: L3("Hammasi keldi: oxiriga raqam yozing.", 'Пришли все: впиши номер в конец.', 'They all came: type a number at the end.'),
    other: L3("Bu boshqa odam: {n}. Clementine'ning id'sini qidiring.", 'Это другой человек: {n}. Найди id у Clementine.', 'That’s someone else: {n}. Find Clementine’s id.'),
    drill: L3("birinchi postni oching", 'открой первый пост', 'open the first post'),
    drillNo: L3("Hali emas: postlar ham birdan boshlanadi.", 'Пока нет: посты тоже начинаются с единицы.', 'Not yet: posts start at one too.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Почини', 'Fix'),
    say: L3("Raqam topildi! Bu ikki manzil esa ishlamayapti: Network qizil. Kodi hamma foydalanuvchilar va birinchi postni so'ramoqchi edi. Tuzating.",
      'Номер нашёлся! А эти два адреса не работают: Network красный. Коди хотел всех пользователей и первый пост. Почини.',
      'The number’s found! But these two addresses don’t work: Network is red. Kodi wanted all users and the first post. Fix them.'),
    ask: L3("Ikki manzilni tuzating", 'Почини два адреса', 'Fix two addresses'),
    ok: L3("Mana bu ish! Ikkalasi 200!", 'Вот это да! Оба 200!', 'That’s it! Both are 200!'),
    hints: [
      L3("Birinchi manzilda harf boshqa. Ikkinchisida raqamlar noldan emas, birdan boshlanadi.", 'В первом адресе не та буква. Во втором номера начинаются не с нуля, а с единицы.', 'The first address has the wrong letter. In the second, numbers start at one, not zero.'),
      L3("users va posts, oxirida 1.", 'users и posts с единицей на конце.', 'users, and posts with 1 at the end.'),
      L3("Namunada ikkala manzil.", 'В образце оба адреса.', 'The example shows both addresses.')
    ],
    two: L3("Ikkita manzil kerak: biri foydalanuvchilar, biri birinchi post.", 'Нужно два адреса: один — пользователи, другой — первый пост.', 'You need two addresses: one for the users, one for the first post.'),
    e404: L3("Network'da hali qizil 404 bor: shu manzilni tekshiring.", 'В Network ещё красный 404: проверь этот адрес.', 'Network still has a red 404: check that address.'),
    users: L3("Birinchi manzil hamma foydalanuvchilarni bermadi: raqamsiz users.", 'Первый адрес не дал всех пользователей: users без номера.', 'The first address didn’t give all users: users with no number.'),
    first: L3("Bu birinchi post emas: raqam bir bo'lsin.", 'Это не первый пост: номер должен быть единицей.', 'That’s not the first post: the number should be one.'),
    drill: L3("bu manzilda ham bitta harf yetishmaydi", 'в этом адресе тоже не хватает буквы', 'this address is missing a letter too'),
    drillNo: L3("Hali emas: vazifalar todos, oxirida s.", 'Пока нет: дела — todos, на конце s.', 'Not yet: to-dos is todos, with an s.')
  },
  t4: {
    eyebrow: L3("Buyurtma", 'Заказ', 'Order'),
    say: L3("Hammasi ishlayapti! Bugungi buyurtma: hamma vazifalar ro'yxati, ikkinchi post va Ervin Howell haqida ma'lumot. Har birini alohida qatorga, o'z manzili bilan yozing.",
      'Всё работает! Сегодняшний заказ: список всех дел, второй пост и сведения про Ervin Howell. Напиши каждое на отдельной строке своим адресом.',
      'Everything works! Today’s order: the list of all to-dos, the second post and details about Ervin Howell. Write each on its own line with its own address.'),
    ask: L3("Uch manzilni yozing", 'Напиши три адреса', 'Write three addresses'),
    ok: L3("Ofarin! Buyurtma tayyor!", 'Браво! Заказ готов!', 'Bravo! The order is ready!'),
    hints: [
      L3("Vazifalar todos, postlar posts, odamlar users. Ervin'ning id'sini ro'yxatdan toping.", 'Дела — todos, посты — posts, люди — users. id у Ervin найди в списке.', 'To-dos is todos, posts is posts, people is users. Find Ervin’s id in the list.'),
      L3("todos raqamsiz, posts va 2, users va 2.", 'todos без номера, posts и 2, users и 2.', 'todos with no number, posts and 2, users and 2.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    e404: L3("Network'da qizil 404 bor: shu manzilni tekshiring.", 'В Network красный 404: проверь этот адрес.', 'Network has a red 404: check that address.'),
    todos: L3("Hamma vazifalar ro'yxati yo'q: todos raqamsiz.", 'Нет списка всех дел: todos без номера.', 'The list of all to-dos is missing: todos with no number.'),
    post: L3("Ikkinchi post yo'q: posts va uning raqami.", 'Нет второго поста: posts и его номер.', 'The second post is missing: posts and its number.'),
    ervin: L3("Ervin Howell haqida ma'lumot yo'q: uning raqamini ro'yxatdan toping.", 'Нет сведений про Ervin Howell: найди его номер в списке.', 'There’s nothing about Ervin Howell: find his number in the list.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Server bilan gaplashishni o'rgandingiz!", 'Теперь ты умеешь говорить с сервером!', 'You learned to talk to a server!') },
      { k: 'a', text: L3("Manzil nima kerakligini aytadi.", 'Адрес говорит, что нужно.', 'The address says what you need.') },
      { k: 'b', text: L3("Raqam bitta yozuvni beradi.", 'Номер даёт одну запись.', 'A number gives one record.') },
      { k: 'c', text: L3("200 bo'lsa javob bor, 404 bo'lsa yo'q.", '200 — ответ есть, 404 — нет.', '200 means there’s an answer, 404 means there isn’t.') },
      { k: null, text: L3("Keyingi darsda shu ma'lumotni React saytga axios bilan olib kelamiz. Ko'rishguncha!", 'На следующем уроке принесём эти данные на сайт React через axios. До встречи!', 'Next lesson we’ll bring this data into a React site with axios. See you!') }
    ],
    roles: {
      a: L3("…/users", '…/users', '…/users'),
      b: L3("…/users/3", '…/users/3', '…/users/3'),
      c: L3("200 · 404", '200 · 404', '200 · 404')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
