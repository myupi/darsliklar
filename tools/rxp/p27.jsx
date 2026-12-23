// @rxp-api
// =============================================================================
// ===== ПРАКТИКА 27 · «Mehmonlar kitobi» · к теме 27 «Axios» =====
// ЗАМЫСЕЛ (21.12.2026). Коди кладёт ответ axios.get прямо в коробку — в консоли Promise {<pending>}. Ученик: имя метода
// get (рамка; в консоли 10) → setUsers(res.data) (рамка; на странице 10 имён) → почини: запрос в теле компонента (Network
// растёт без конца) и useState() без [] (белая страница) → свои «Yangiliklar»: useEffect с axios.get(/posts) и [] сам.
// Ответы — учебная копия JSONPlaceholder (rx-api.jsx), окно ждёт ответ по часам (W:…); вкладка Network в окне есть.
// =============================================================================
const META = {
  lessonId: 'react-26p-axios',
  module: 'react-m6',
  lessonTitle: { uz: "27-amaliyot. Mehmonlar kitobi", ru: 'Практика 27. Книга гостей', en: 'Practice 27. The guest book' }
};
const F27 = ' fr' + 'om ';
const U27 = (p) => '"https://jsonplaceholder.typicode.com/' + p + '"';
const IMP27 = (hooks) => (hooks ? ['import { ' + hooks + ' }' + F27 + '"react";'] : []).concat(['import axios' + F27 + '"axios";', '']);
const LIST27 = (arr, it) => ['  return (', '    <ul>', '      {' + arr + '.map((u) => <li key={u.id}>' + it + '</li>)}', '    </ul>', '  );', '}', '', RP_ED + 'App;'];
const FX27 = (m, then, deps) => ['  useEffect(() => {', '    axios.' + m + '.then((res) => {', '      ' + then, '    });', '  }' + (deps == null ? ', []' : deps) + ');', ''];
const W27 = ['W:700'];
const nReq27 = (R) => R.net().length;
const li27 = (R) => R.texts('li');

const PR = {
  dev: true,   // консоль — сам результат темы: видна всегда
  file: 'App.jsx',
  pkgs: ['axios'],
  netPanel: true,
  next: L3("Yuklanish va xatolar", 'Загрузка и ошибки', 'Loading and errors'),
  tabs: [
    { ico: 'globe', c: '#7C5CFA', name: L3("axios.get", 'axios.get', 'axios.get') },
    { ico: 'doc', c: '#F59E0B', name: L3("res.data", 'res.data', 'res.data') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Yangiliklar", 'Новости', 'News') }
  ],
  hook: {
    code: () => IMP27().concat(['function App() {', '  const users = axios.get(' + U27('users') + ');', '  console.log(users);', '  return <h1>Mehmonlar</h1>;', '}', '', RP_ED + 'App;']),
    acts: W27, okHook: true
  },
  own: () => ({ pre: IMP27('useState, useEffect').concat(['function App() {', '  const [posts, setPosts] = useState([]);', '']), post: [''].concat(LIST27('posts.slice(0, 5)', '{u.title}')), acts: ['W:1500'] }),
  ownDefault: () => ['  useEffect(() => {', '    axios.get(' + U27('posts') + ').then((res) => {', '      setPosts(res.data);', '    });', '  }, []);'].join('\n'),
  tasks: [
    // З1 · имя метода get.
    () => {
      const code = (v) => IMP27('useEffect').concat(['function App() {'], FX27(v + '(' + U27('users') + ')', 'console.log(res.data.length);'), ['  return <h1>Mehmonlar</h1>;', '}', '', RP_ED + 'App;']).join('\n');
      return rpTask(1, {
        kind: 'slot-get', code0: code(''), answer: code('get'), ph: L3("metod", 'метод', 'method'), acts: W27,
        goal: (R) => (R.clean && R.logs.includes('10') ? null : false),
        why: (R) => (R.net().some((x) => x.status === 201) ? C.t1.post : null),
        probe: [['post', 'post'], ['Get', 'FB.notFn'], ['fetch', 'FB.notFn']],
        sample: ['    axios.get("https://jsonplaceholder.typicode.com/users").then((res) => {'],
        drill: (() => {
          const dc = (v) => IMP27('useEffect').concat(['function App() {'], FX27('get(' + U27(v) + ')', 'console.log(res.data[0].title);'), ['  return <h1>Yangiliklar</h1>;', '}', '', RP_ED + 'App;']).join('\n');
          return { code0: dc(''), answer: dc('posts'), acts: W27, goal: (R) => (R.clean && R.net().some((x) => x.name === 'posts' && x.status === 200) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · setUsers(res.data).
    () => {
      const code = (v) => IMP27('useState, useEffect').concat(['function App() {', '  const [users, setUsers] = useState([]);'], FX27('get(' + U27('users') + ')', 'setUsers(' + v + ');'), LIST27('users', '{u.name}')).join('\n');
      return rpTask(2, {
        kind: 'slot-res-data', code0: code(''), answer: code('res.data'), ph: L3("javob", 'ответ', 'answer'), acts: W27,
        goal: (R) => (R.clean && li27(R).length === 10 && li27(R)[0] === 'Leanne Graham' ? null : false),
        why: (R) => (/setUsers\(\s*res\s*\)/.test(R.code) ? C.t2.res : /setUsers\(\s*res\.json/.test(R.code) ? C.t2.json : null),
        probe: [['res', 'res'], ['res.json', 'json'], ['users', 'FB.notYet']],
        sample: ['      setUsers(res.data);'],
        drill: (() => {
          const dc = (v) => IMP27('useState, useEffect').concat(['function App() {', '  const [users, setUsers] = useState([]);'], FX27('get(' + U27('users') + ')', 'setUsers(res.data);'), LIST27('users', '{' + v + '}')).join('\n');
          return { code0: dc(''), answer: dc('u.email'), acts: W27, goal: (R) => (R.clean && li27(R)[0] === 'Sincere@april.biz' ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: запрос в теле и useState().
    () => {
      const body = ['  axios.get(' + U27('users') + ').then((res) => {', '    setUsers(res.data);', '  });', ''];
      const b = (st, req) => IMP27('useState, useEffect').concat(['function App() {', '  const [users, setUsers] = useState(' + st + ');'], req, LIST27('users', '{u.name}')).join('\n');
      return rpTask(3, {
        kind: 'fix-axios', show0: true, acts: ['W:1500'], code0: b('', body), answer: b('[]', FX27('get(' + U27('users') + ')', 'setUsers(res.data);')),
        goal: (R) => (R.clean && li27(R).length === 10 && nReq27(R) <= 2 ? null : false),
        why: (R) => {
          if (R.kind !== 'ok' && /reading 'map'/.test(R.errs.join('\n'))) return C.t3.init;
          if (R.ok && nReq27(R) > 2) return C.t3.loop;
          return null;
        },
        probe: [[b('[]', body), 'loop'], [b('', FX27('get(' + U27('users') + ')', 'setUsers(res.data);')), 'init']],
        sample: ['  const [users, setUsers] = useState([]);', '  useEffect(() => {', '    axios.get(…).then((res) => {', '      setUsers(res.data);', '    });', '  }, []);'],
        drill: { show0: true, acts: ['W:1500'], code0: b('[]', FX27('get(' + U27('users') + ')', 'setUsers(res.data);', '')), answer: b('[]', FX27('get(' + U27('users') + ')', 'setUsers(res.data);')),
          goal: (R) => (R.clean && li27(R).length === 10 && nReq27(R) <= 2 ? null : C.t3.drillNo) }
      });
    },
    // З4 · свои «Yangiliklar».
    (pk, store) => {
      const own = PR.own(pk);
      return rpTask(4, {
        kind: 'own-axios', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts,
        list: [
          { t: L3("so'rov useEffect ichida", 'запрос внутри useEffect', 'the request is inside useEffect'), ok: (R) => /useEffect\s*\(/.test(R.code) && R.ok && nReq27(R) >= 1 },
          { t: L3("5 ta yangilik", '5 новостей', '5 news items'), ok: (R) => R.ok && li27(R).length === 5 },
          { t: L3("Network: 200", 'Network: 200', 'Network: 200'), ok: (R) => R.ok && R.net().length > 0 && R.net().every((x) => x.status === 200) },
          { t: L3("so'rov cheksiz emas", 'запрос не бесконечный', 'the request isn’t endless'), ok: (R) => R.ok && nReq27(R) > 0 && nReq27(R) <= 2 }
        ],
        why: (R) => {
          if (!/useEffect\s*\(/.test(R.code)) return C.t4.noEffect;
          if (R.net().some((x) => x.status === 404)) return C.t4.addr;
          if (R.ok && nReq27(R) > 2) return C.t4.loop;
          if (/setPosts\(\s*res\s*\)/.test(R.code)) return C.t4.noData;
          return null;
        },
        goal: (R) => {
          if (!/useEffect\s*\(/.test(R.code)) return C.t4.noEffect;
          if (!R.ok) return false;
          if (nReq27(R) > 2) return C.t4.loop;
          if (!nReq27(R)) return C.t4.noReq;
          if (li27(R).length !== 5 || li27(R)[0] !== 'sunt aut facere repellat provident occaecati excepturi optio reprehenderit') return C.t4.notPosts;
          return R.clean ? null : false;
        },
        probe: [[PR.ownDefault(pk).replace('}, []);', '});'), 'loop'], [PR.ownDefault(pk).replace('posts"', 'post"'), 'addr'], [PR.ownDefault(pk).replace('setPosts(res.data)', 'setPosts(res)'), 'noData'],
          [['  axios.get(' + U27('posts') + ').then((res) => {', '    setPosts(res.data);', '  });'].join('\n'), 'noEffect'], [PR.ownDefault(pk).replace('posts"', 'users"'), 'notPosts']],
        sample: ['  useEffect(() => {', '    axios.get("https://jsonplaceholder.typicode.com/posts").then((res) => {', '      setPosts(res.data);', '    });', '  }, []);'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("axios", 'axios', 'axios'),
    say: L3("Salom! Mehmonlar ro'yxatini serverdan olaman: axios.get javobini to'g'ridan to'g'ri qutiga qo'ydim. Ishga tushiring, konsolda ro'yxat chiqadi!",
      'Привет! Беру список гостей с сервера: ответ axios.get положил прямо в коробку. Запусти, в консоли будет список!',
      'Hi! I’m getting the guest list from the server: I put the axios.get answer straight into a box. Run it, the console will show the list!'),
    broke: L3("Konsolda Promise pending: ro'yxat o'rniga va'da keldi!", 'В консоли Promise pending: вместо списка пришло обещание!', 'The console shows Promise pending: a promise came instead of the list!'),
    done: L3("Tushundim: javob darhol kelmaydi, axios va'da beradi. Javobni then oladi, ma'lumot esa res.data ichida. So'rovni useEffect'ga bo'sh massiv bilan qo'yamiz, ro'yxatni holatga yozamiz. To'rtta topshiriq bor.",
      'Понял: ответ приходит не сразу, axios даёт обещание. Ответ получает then, а данные лежат в res.data. Запрос кладём в useEffect с пустым массивом, список пишем в состояние. Впереди четыре задания.',
      'Got it: the answer doesn’t come right away, axios gives a promise. then receives the answer, and the data is in res.data. We put the request in useEffect with an empty array and write the list into state. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Javobni then bilan olamiz", 'Берём ответ через then', 'We take the answer with then')
  },
  t1: {
    eyebrow: L3("axios.get", 'axios.get', 'axios.get'),
    say: L3("Boshladik! Ma'lumotni so'raymiz, ya'ni olamiz. axios'dan keyin metod nomini yozing. Konsolda mehmonlar soni chiqsin.",
      'Начнём! Мы запрашиваем, то есть получаем данные. Впиши имя метода после axios. Пусть в консоли выйдет число гостей.',
      'Let’s start! We’re requesting, that is, getting data. Type the method name after axios. Let the console show the number of guests.'),
    ask: L3("Metod nomini yozing", 'Впиши имя метода', 'Type the method name'),
    ok: L3("Zo'r! Konsolda 10!", 'Отлично! В консоли 10!', 'Great! The console shows 10!'),
    hints: [
      L3("Olish inglizcha get.", 'Получить по-английски get.', 'To receive is get.'),
      L3("get, kichik harflar bilan.", 'get, маленькими буквами.', 'get, in lowercase.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    post: L3("Network'da 201: post yangi yozuv yuboradi. Olish uchun boshqa metod kerak.", 'В Network 201: post отправляет новую запись. Чтобы получить, нужен другой метод.', 'Network shows 201: post sends a new record. To receive, you need another method.'),
    drill: L3("postlar ro'yxatini so'rang", 'запроси список постов', 'request the list of posts'),
    drillNo: L3("Hali emas: manzil oxirida posts.", 'Пока нет: в конце адреса posts.', 'Not yet: posts at the end of the address.')
  },
  t2: {
    eyebrow: L3("res.data", 'res.data', 'res.data'),
    say: L3("Javob keldi! Endi ro'yxatni sahifaga chiqaramiz. setUsers'ga javobning ma'lumot qismini bering.",
      'Ответ пришёл! Теперь выведем список на страницу. Передай в setUsers часть ответа с данными.',
      'The answer came! Now let’s show the list on the page. Pass setUsers the data part of the answer.'),
    ask: L3("setUsers'ga ma'lumotni bering", 'Передай данные в setUsers', 'Pass the data to setUsers'),
    ok: L3("Qoyil! O'nta ism sahifada!", 'Здорово! Десять имён на странице!', 'Nice! Ten names on the page!'),
    hints: [
      L3("res bu butun javob. Ro'yxat uning ichidagi data xususiyatida.", 'res — весь ответ. Список лежит в его свойстве data.', 'res is the whole answer. The list is in its data property.'),
      L3("res nuqta data.", 'res точка data.', 'res dot data.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    res: L3("Butun javob qutiga tushdi: unda map yo'q. Faqat ma'lumot qismi kerak.", 'В коробку попал весь ответ: у него нет map. Нужна только часть с данными.', 'The whole answer went into the box: it has no map. You only need the data part.'),
    json: L3("axios'da json yo'q: ma'lumot tayyor holda data ichida.", 'У axios нет json: данные уже готовы в data.', 'axios has no json: the data is ready in data.'),
    drill: L3("ro'yxatda ism o'rniga email chiqsin", 'пусть в списке вместо имени будет email', 'show the email instead of the name in the list'),
    drillNo: L3("Hali emas: u nuqta email.", 'Пока нет: u точка email.', 'Not yet: u dot email.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Ro'yxat chiqdi! Bu sahifada esa ikki muammo: oq sahifa, keyin Network'da so'rovlar to'xtamaydi. Tuzating.",
      'Список вышел! А на этой странице две беды: белая страница, а потом запросы в Network не кончаются. Почини.',
      'The list showed up! But this page has two problems: a white page, and then the requests in Network never stop. Fix them.'),
    ask: L3("Ikki joyni tuzating", 'Почини два места', 'Fix two places'),
    ok: L3("Gap yo'q! Bitta so'rov, o'nta mehmon!", 'Огонь! Один запрос, десять гостей!', 'Brilliant! One request, ten guests!'),
    hints: [
      L3("Boshida qutida nima bor? So'rov har chizishda ketyapti.", 'Что в коробке в начале? Запрос уходит на каждой отрисовке.', 'What’s in the box at the start? The request goes out on every render.'),
      L3("useState'ga bo'sh massiv. So'rovni useEffect ichiga, oxirida bo'sh massiv.", 'В useState — пустой массив. Запрос — внутрь useEffect, в конце пустой массив.', 'useState gets an empty array. Put the request inside useEffect with an empty array at the end.'),
      L3("Namunada ikkala joy.", 'В образце оба места.', 'The example shows both places.')
    ],
    init: L3("Oq sahifa: boshida users bo'sh, map ishlamaydi. useState'ga bo'sh massiv bering.", 'Белая страница: в начале users пустой, map не работает. Дай useState пустой массив.', 'A white page: at first users is empty and map can’t work. Give useState an empty array.'),
    loop: L3("Network'da so'rovlar to'xtamayapti: har javob sahifani qayta chizadi, chizish yangi so'rov yuboradi. So'rovni bo'sh massivli useEffect'ga qo'ying.", 'Запросы в Network не кончаются: каждый ответ перерисовывает страницу, а отрисовка шлёт новый запрос. Положи запрос в useEffect с пустым массивом.', 'The requests in Network never stop: each answer redraws the page, and drawing sends a new request. Put the request in a useEffect with an empty array.'),
    drill: L3("bu yerda effekt massivsiz", 'здесь у эффекта нет массива', 'here the effect has no array'),
    drillNo: L3("Hali emas: effekt oxirida bo'sh massiv.", 'Пока нет: в конце эффекта пустой массив.', 'Not yet: an empty array at the end of the effect.')
  },
  t4: {
    eyebrow: L3("Yangiliklar", 'Новости', 'News'),
    say: L3("Oxirgi topshiriq! posts qutisi va ro'yxat tayyor. Yangiliklarni serverdan oling: useEffect, ichida axios.get va posts manzili, then'da setPosts, oxirida bo'sh massiv.",
      'Последнее задание! Коробка posts и список готовы. Получи новости с сервера: useEffect, внутри axios.get и адрес posts, в then — setPosts, в конце пустой массив.',
      'The last task! The posts box and the list are ready. Get the news from the server: useEffect, inside it axios.get with the posts address, setPosts in then, and an empty array at the end.'),
    ask: L3("Yangiliklarni oling", 'Получи новости', 'Get the news'),
    ok: L3("Qoyil qoldim! Yangiliklar sahifada!", 'Вот это работа! Новости на странице!', 'Wow, great work! The news is on the page!'),
    hints: [
      L3("Oldingi topshiriqlardagi effektni eslang: so'rov, then, holat.", 'Вспомни эффект из прошлых заданий: запрос, then, состояние.', 'Remember the effect from the earlier tasks: request, then, state.'),
      L3("Manzil oxirida posts, then ichida setPosts va res.data.", 'В конце адреса posts, в then — setPosts и res.data.', 'posts at the end of the address, setPosts with res.data in then.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noEffect: L3("So'rov useEffect ichida emas: u har chizishda ketadi.", 'Запрос не внутри useEffect: он уйдёт на каждой отрисовке.', 'The request isn’t inside useEffect: it will go out on every render.'),
    addr: L3("Network'da 404: manzilda harf boshqa.", 'В Network 404: в адресе не та буква.', 'Network shows 404: a letter in the address is off.'),
    loop: L3("So'rovlar to'xtamayapti: effekt oxiriga bo'sh massiv qo'ying.", 'Запросы не кончаются: поставь в конец эффекта пустой массив.', 'The requests never stop: put an empty array at the end of the effect.'),
    noData: L3("Butun javob qutiga tushdi: setPosts'ga res.data bering.", 'В коробку попал весь ответ: передай в setPosts res.data.', 'The whole answer went into the box: pass res.data to setPosts.'),
    noReq: L3("Network bo'sh: so'rov ketmadi. axios.get chaqirilganmi?", 'Network пуст: запрос не ушёл. axios.get вызван?', 'Network is empty: no request went out. Is axios.get called?'),
    notPosts: L3("Sahifada yangiliklar emas: posts manzilini so'rang.", 'На странице не новости: запроси адрес posts.', 'The page doesn’t show news: request the posts address.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Saytingiz serverdan ma'lumot oladi!", 'Твой сайт берёт данные с сервера!', 'Your site gets data from a server!') },
      { k: 'a', text: L3("axios.get so'rov yuboradi va va'da beradi.", 'axios.get отправляет запрос и даёт обещание.', 'axios.get sends a request and gives a promise.') },
      { k: 'b', text: L3("then javobni oladi, ma'lumot res.data ichida.", 'then получает ответ, данные — в res.data.', 'then receives the answer; the data is in res.data.') },
      { k: 'c', text: L3("So'rov bo'sh massivli useEffect ichida.", 'Запрос — в useEffect с пустым массивом.', 'The request lives in a useEffect with an empty array.') },
      { k: null, text: L3("Keyingi darsda yuklanish va internet uzilishini ko'rsatamiz. Ko'rishguncha!", 'На следующем уроке покажем загрузку и обрыв интернета. До встречи!', 'Next lesson we’ll show loading and a lost connection. See you!') }
    ],
    roles: {
      a: L3("axios.get(…)", 'axios.get(…)', 'axios.get(…)'),
      b: L3(".then((res) => …res.data)", '.then((res) => …res.data)', '.then((res) => …res.data)'),
      c: L3("useEffect(…, [])", 'useEffect(…, [])', 'useEffect(…, [])')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
