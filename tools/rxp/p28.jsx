// @rxp-api
// =============================================================================
// ===== ПРАКТИКА 28 · «Uch holat» · к теме 28 «Загрузка и ошибки» =====
// ЗАМЫСЕЛ (21.12.2026). Страница гостей Урока 27: на медленном интернете три секунды пусто, без интернета — пусто навсегда,
// красное только в консоли. Ученик: if (loading) (рамка; окно на «sekin») → .catch (рамка; окно на «yo'q») → почини: нет
// catch и finally ставит true → свои «Yangiliklar» с тремя видами: загрузка, ошибка, список (окно проверяет все три сети).
// Сеть — API_NET.mode учебного сервера (fast / slow +3 с / off — AxiosError «Network Error»). Гости — компонент Guests
// (ранний return в App движок не знает), App рисует заголовок и <Guests />.
// =============================================================================
const META = {
  lessonId: 'react-27p-zagruzka-i-oshibki',
  module: 'react-m6',
  lessonTitle: { uz: "28-amaliyot. Uch holat", ru: 'Практика 28. Три состояния', en: 'Practice 28. Three states' }
};
const P28 = {
  load: L3("Yuklanmoqda…", 'Загрузка…', 'Loading…'),
  err: L3("Server javob bermadi", 'Сервер не ответил', 'The server did not answer'),
  guests: L3("Mehmonlar", 'Гости', 'Guests'),
  news: L3("Yangiliklar", 'Новости', 'News')
};
const F28 = ' fr' + 'om ';
const U28 = (p) => '"https://jsonplaceholder.typicode.com/' + p + '"';
const IMP28 = ['import { useState, useEffect }' + F28 + '"react";', 'import axios' + F28 + '"axios";', ''];
const APP28 = (pk, title, comp) => ['', 'function App() {', '  return (', '    <div>', '      <h1>' + pk(title) + '</h1>', '      <' + comp + ' />', '    </div>', '  );', '}', '', RP_ED + 'App;'];
// Гости: o.cond — условие первого if, o.cond2 — второго, o.c — имя метода после then, o.noCatch, o.fin — значение в finally, o.init — начало loading.
const G28 = (pk, o) => IMP28.concat(['function Guests() {', '  const [users, setUsers] = useState([]);', '  const [loading, setLoading] = useState(' + (o.init == null ? 'true' : o.init) + ');', '  const [error, setError] = useState(null);', '', '  useEffect(() => {', '    axios.get(' + U28('users') + ')', '      .then((res) => {', '        setUsers(res.data);', '      })'],
  o.noCatch ? [] : ['      .' + (o.c == null ? 'catch' : o.c) + '((err) => {', '        setError("' + pk(P28.err) + '");', '      })'],
  ['      .finally(() => {', '        setLoading(' + (o.fin == null ? 'false' : o.fin) + ');', '      });', '  }, []);', '', '  if (' + (o.cond == null ? 'loading' : o.cond) + ') {', '    return <p>' + pk(P28.load) + '</p>;', '  }', '  if (' + (o.cond2 == null ? 'error' : o.cond2) + ') {', '    return <p>{error}</p>;', '  }', '  return (', '    <ul>', '      {users.map((u) => <li key={u.id}>{u.name}</li>)}', '    </ul>', '  );', '}'],
  APP28(pk, P28.guests, 'Guests')).join('\n');
const SLOW28 = { net: 'slow', acts: ['W:1000'] };
const OFF28 = { net: 'off', acts: ['W:800'] };
const FAST28 = { net: 'fast', acts: ['W:800'] };
const uncaught28 = (R) => R.errs.some((e) => /^Uncaught \(in promise\)/.test(e));

const PR = {
  file: 'App.jsx',
  pkgs: ['axios'],
  netPanel: true,
  next: L3("Sayt internetda: GitHub va Vercel", 'Сайт в интернете: GitHub и Vercel', 'Your site online: GitHub and Vercel'),
  tabs: [
    { ico: 'star', c: '#7C5CFA', name: L3("loading", 'loading', 'loading') },
    { ico: 'key', c: '#F59E0B', name: L3("catch", 'catch', 'catch') },
    { ico: 'doc', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Yangiliklar", 'Новости', 'News') }
  ],
  hook: {
    code: (pk) => IMP28.concat(['function Guests() {', '  const [users, setUsers] = useState([]);', '', '  useEffect(() => {', '    axios.get(' + U28('users') + ').then((res) => {', '      setUsers(res.data);', '    });', '  }, []);', '', '  return (', '    <ul>', '      {users.map((u) => <li key={u.id}>{u.name}</li>)}', '    </ul>', '  );', '}'], APP28(pk, P28.guests, 'Guests')),
    net: 'off', acts: ['W:800'], okHook: true
  },
  own: (pk) => ({ pre: IMP28.concat(['function News() {', '  const [posts, setPosts] = useState([]);', '  const [loading, setLoading] = useState(true);', '  const [error, setError] = useState(null);', '']),
    post: ['  return (', '    <ul>', '      {posts.slice(0, 5).map((p) => <li key={p.id}>{p.title}</li>)}', '    </ul>', '  );', '}'].concat(APP28(pk, P28.news, 'News')), net: 'fast', acts: ['W:800'] }),
  ownDefault: (pk) => ['  useEffect(() => {', '    axios.get(' + U28('posts') + ')', '      .then((res) => {', '        setPosts(res.data);', '      })', '      .catch((err) => {', '        setError("' + pk(P28.err) + '");', '      })', '      .finally(() => {', '        setLoading(false);', '      });', '  }, []);', '', '  if (loading) {', '    return <p>' + pk(P28.load) + '</p>;', '  }', '  if (error) {', '    return <p>{error}</p>;', '  }', ''].join('\n'),
  tasks: [
    // З1 · if (loading).
    (pk) => rpTask(1, {
      kind: 'slot-loading', code0: G28(pk, { cond: '' }), answer: G28(pk, {}), ph: L3("shart", 'условие', 'condition'), net: SLOW28.net, acts: SLOW28.acts,
      goal: (R) => (R.clean && R.p(pk(P28.load)) && R.act(['W:4000']).n('li') === 10 ? null : false),
      why: (R) => {
        if (!R.ok) return null;
        if (R.act(['W:4000']).p(pk(P28.load))) return C.t1.always;
        if (!R.p(pk(P28.load))) return C.t1.never;
        return null;
      },
      probe: [['!loading', 'always'], ['users', 'always'], ['true', 'always'], ['error', 'never'], ['setLoading', 'always']],
      sample: ['  if (loading) {'],
      drill: { code0: G28(pk, { init: '' }), answer: G28(pk, {}), net: SLOW28.net, acts: SLOW28.acts,
        goal: (R) => (R.clean && R.p(pk(P28.load)) && R.act(['W:4000']).n('li') === 10 ? null : C.t1.drillNo) }
    }),
    // З2 · .catch.
    (pk) => rpTask(2, {
      kind: 'slot-catch', code0: G28(pk, { c: '' }), answer: G28(pk, {}), ph: L3("metod", 'метод', 'method'), net: OFF28.net, acts: OFF28.acts,
      goal: (R) => (R.ok && !uncaught28(R) && R.p(pk(P28.err)) && R.on(FAST28).n('li') === 10 ? null : false),
      why: (R) => (R.ok && R.on(FAST28).p(pk(P28.err)) ? C.t2.then : null),
      probe: [['then', 'then'], ['Catch', 'FB.notFn'], ['finally', 'then'], ['error', 'FB.notFn']],
      sample: ['      .catch((err) => {'],
      drill: { code0: G28(pk, { cond2: '' }), answer: G28(pk, {}), net: OFF28.net, acts: OFF28.acts,
        goal: (R) => (R.ok && R.p(pk(P28.err)) ? null : C.t2.drillNo) }
    }),
    // З3 · почини: нет catch, finally ставит true.
    (pk) => rpTask(3, {
      kind: 'fix-states', show0: true, code0: G28(pk, { noCatch: true, fin: 'true' }), answer: G28(pk, {}), net: OFF28.net, acts: OFF28.acts,
      goal: (R) => (R.ok && !uncaught28(R) && R.p(pk(P28.err)) && R.on(FAST28).n('li') === 10 ? null : false),
      why: (R) => {
        if (uncaught28(R)) return C.t3.noCatch;
        if (R.ok && R.on(FAST28).p(pk(P28.load))) return C.t3.fin;
        return null;
      },
      probe: [[G28(pk, { noCatch: true }), 'noCatch'], [G28(pk, { fin: 'true' }), 'fin']],
      sample: ['      .catch((err) => {', '        setError("…");', '      })', '      .finally(() => {', '        setLoading(false);', '      });'],
      drill: { show0: true, code0: G28(pk, { fin: '"false"' }), answer: G28(pk, {}), net: FAST28.net, acts: FAST28.acts,
        goal: (R) => (R.clean && R.n('li') === 10 ? null : C.t3.drillNo) }
    }),
    // З4 · свои «Yangiliklar» с тремя видами.
    (pk, store) => {
      const own = PR.own(pk);
      const loadTx = (R) => { const r = R.on(SLOW28); return r.ok && !r.n('li') ? (r.texts('p')[0] || '') : ''; };
      const offTx = (R) => { const r = R.on(OFF28); return r.ok && !uncaught28(r) && !r.n('li') ? (r.texts('p')[0] || '') : ''; };
      const fastOk = (R) => { const r = R.on(FAST28); return r.clean && r.n('li') === 5; };
      return rpTask(4, {
        kind: 'own-states', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), net: own.net, acts: own.acts,
        list: [
          { t: L3("sekin internetda yuklanish", 'на медленном интернете — загрузка', 'loading on slow internet'), ok: (R) => R.ok && !!loadTx(R) },
          { t: L3("internet yo'q bo'lsa xabar", 'без интернета — сообщение', 'a message with no internet'), ok: (R) => R.ok && !!offTx(R) && offTx(R) !== loadTx(R) },
          { t: L3("tez internetda 5 yangilik", 'на быстром — 5 новостей', '5 news items on fast internet'), ok: (R) => R.ok && fastOk(R) },
          { t: L3("qizil Uncaught yo'q", 'нет красного Uncaught', 'no red Uncaught'), ok: (R) => R.ok && !uncaught28(R.on(OFF28)) }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (uncaught28(R.on(OFF28))) return C.t4.noCatch;
          if (R.on(FAST28).p(pk(P28.load)) || (loadTx(R) && R.on({ net: 'slow', acts: ['W:4500'] }).texts('p')[0] === loadTx(R))) return C.t4.stuck;
          if (!loadTx(R)) return C.t4.noLoad;
          if (!offTx(R) || offTx(R) === loadTx(R)) return C.t4.noErr;
          if (!fastOk(R)) return C.t4.noList;
          return null;
        },
        probe: [[PR.ownDefault(pk).replace(/      \.catch[\s\S]*?\}\)\n/, ''), 'noCatch'], [PR.ownDefault(pk).replace('setLoading(false)', 'setLoading(true)'), 'stuck'],
          [PR.ownDefault(pk).replace(/  if \(loading\) \{\n.*\n  \}\n/, ''), 'noLoad'], [PR.ownDefault(pk).replace(/  if \(error\) \{\n.*\n  \}\n/, ''), 'noErr'], [PR.ownDefault(pk).replace('setPosts(res.data)', 'setPosts([])'), 'noList']],
        sample: ['  useEffect(() => {', '    axios.get("https://jsonplaceholder.typicode.com/posts")', '      .then((res) => { … })', '      .catch((err) => { … })', '      .finally(() => { … });', '  }, []);', '', '  if (loading) {', '    return <p>…</p>;', '  }', '  if (error) {', '    return <p>{error}</p>;', '  }'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Holatlar", 'Состояния', 'States'),
    say: L3("Salom! Mehmonlar sahifasi tayyor. Endi internet yo'q bo'lganda nima bo'lishini ko'ramiz. Oyna internetni o'chiradi. Ishga tushiring!",
      'Привет! Страница гостей готова. Теперь посмотрим, что будет без интернета. Окно выключит интернет. Запусти!',
      'Hi! The guest page is ready. Now let’s see what happens without internet. The window turns the internet off. Run it!'),
    broke: L3("Sahifa bo'm-bo'sh! Qizil yozuv faqat konsolda, mehmon hech narsani bilmaydi!", 'Страница пустая! Красное только в консоли, гость ничего не узнает!', 'The page is blank! The red is only in the console; the guest learns nothing!'),
    done: L3("Tushundim: React o'zi hech narsa aytmaydi. Uch holatni o'zimiz ko'rsatamiz: loading bo'lsa Yuklanmoqda, catch muammo bo'lsa xabar yozadi, finally har doim yuklanishni tugatadi. To'rtta topshiriq bor.",
      'Понял: React сам ничего не скажет. Три состояния показываем сами: пока loading — «Загрузка», catch пишет сообщение при сбое, finally всегда заканчивает загрузку. Впереди четыре задания.',
      'Got it: React says nothing on its own. We show three states ourselves: while loading, “Loading”; catch writes a message when it fails; finally always ends the loading. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Uch holatni ko'rsatamiz", 'Показываем три состояния', 'Let’s show three states')
  },
  t1: {
    eyebrow: L3("loading", 'loading', 'loading'),
    say: L3("Birinchi topshiriq! Internet sekin: javob uch soniyada keladi. Birinchi if'ga shart yozing, kutayotganda Yuklanmoqda chiqsin.",
      'Первое задание! Интернет медленный: ответ придёт через три секунды. Впиши условие в первый if, чтобы во время ожидания выходило «Загрузка».',
      'First task! The internet is slow: the answer comes in three seconds. Type the condition in the first if so “Loading” shows while waiting.'),
    ask: L3("Birinchi if'ga shart yozing", 'Впиши условие в первый if', 'Type the condition in the first if'),
    ok: L3("A'lo! Oldin Yuklanmoqda, keyin ro'yxat!", 'Супер! Сначала «Загрузка», потом список!', 'Super! First “Loading”, then the list!'),
    hints: [
      L3("Qaysi quti yuklanish ketayotganini biladi?", 'Какая коробка знает, что загрузка идёт?', 'Which box knows that loading is going on?'),
      L3("loading.", 'loading.', 'loading.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    always: L3("Javob kelgandan keyin ham Yuklanmoqda: shart hech qachon false bo'lmayapti. Shart loading qutisi bo'lsin.", '«Загрузка» и после ответа: условие никогда не становится false. Условием должна быть коробка loading.', '“Loading” even after the answer: the condition never turns false. The condition should be the loading box.'),
    never: L3("Kutayotganda Yuklanmoqda chiqmadi: shart yuklanish vaqtida true bo'lishi kerak.", 'Во время ожидания нет «Загрузки»: условие должно быть true, пока идёт загрузка.', 'No “Loading” while waiting: the condition must be true during loading.'),
    drill: L3("loading boshida nima bo'lishi kerak?", 'каким loading должен быть в начале?', 'what should loading be at the start?'),
    drillNo: L3("Hali emas: boshida yuklanish ketyapti, ya'ni true.", 'Пока нет: в начале загрузка идёт, то есть true.', 'Not yet: at the start loading is on, that is, true.')
  },
  t2: {
    eyebrow: L3("catch", 'catch', 'catch'),
    say: L3("Yuklanish ko'rinyapti! Endi internet yo'q. then'dan keyingi metod nomini yozing: server javob bermasa, u xabar yozadi.",
      'Загрузку видно! Теперь интернета нет. Впиши имя метода после then: если сервер не ответит, он запишет сообщение.',
      'Loading shows! Now there’s no internet. Type the method name after then: if the server doesn’t answer, it writes a message.'),
    ask: L3("then'dan keyingi metodni yozing", 'Впиши метод после then', 'Type the method after then'),
    ok: L3("Mana shunday! Mehmon nima bo'lganini biladi!", 'Именно так! Гость знает, что случилось!', 'Just like that! The guest knows what happened!'),
    hints: [
      L3("Ushlab olish inglizcha catch.", 'Поймать по-английски catch.', 'To catch is catch.'),
      L3("catch, kichik harflar bilan.", 'catch, маленькими буквами.', 'catch, in lowercase.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    then: L3("Tez internetda ham xabar chiqdi: bu metod har doim ishlaydi. Faqat muammo bo'lganda ishlaydigan metod kerak.", 'Сообщение вышло и на быстром интернете: этот метод срабатывает всегда. Нужен метод, который срабатывает только при сбое.', 'The message showed on fast internet too: this method always runs. You need the method that runs only on failure.'),
    drill: L3("ikkinchi if'ga shart yozing", 'впиши условие во второй if', 'type the condition in the second if'),
    drillNo: L3("Hali emas: xabar error qutisida.", 'Пока нет: сообщение лежит в коробке error.', 'Not yet: the message is in the error box.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Xabar chiqdi! Bu sahifada esa ikki muammo: internet yo'q bo'lsa qizil yozuv, tez internetda esa yuklanish tugamaydi. Tuzating.",
      'Сообщение вышло! А на этой странице две беды: без интернета красная строка, а на быстром загрузка не кончается. Почини.',
      'The message showed! But this page has two problems: a red line without internet, and on fast internet the loading never ends. Fix them.'),
    ask: L3("Ikki joyni tuzating", 'Почини два места', 'Fix two places'),
    ok: L3("Ajoyib! Uchala holat joyida!", 'Класс! Все три состояния на месте!', 'Awesome! All three states are in place!'),
    hints: [
      L3("Muammoni kim ushlaydi? finally oxirida yuklanishni nima qiladi?", 'Кто ловит сбой? Что finally делает с загрузкой в конце?', 'Who catches the failure? What does finally do to loading at the end?'),
      L3("then'dan keyin catch va setError. finally'da setLoading(false).", 'После then — catch и setError. В finally — setLoading(false).', 'After then, catch with setError. In finally, setLoading(false).'),
      L3("Namunada ikkala joy.", 'В образце оба места.', 'The example shows both places.')
    ],
    noCatch: L3("Konsolda qizil Uncaught: muammoni hech kim ushlamadi. then'dan keyin catch qo'shing.", 'В консоли красное Uncaught: сбой никто не поймал. Добавь catch после then.', 'A red Uncaught in the console: nobody caught the failure. Add catch after then.'),
    fin: L3("Tez internetda ham Yuklanmoqda: finally oxirida yuklanishni o'chirsin, ya'ni false.", '«Загрузка» и на быстром интернете: пусть finally в конце выключает загрузку, то есть false.', '“Loading” even on fast internet: finally should turn loading off at the end, that is, false.'),
    drill: L3("bu yerda false qo'shtirnoq ichida", 'здесь false в кавычках', 'here false is in quotes'),
    drillNo: L3("Hali emas: qo'shtirnoqdagi false bu matn, u true kabi hisoblanadi. Qo'shtirnoqsiz yozing.", 'Пока нет: false в кавычках — это текст, он считается как true. Пиши без кавычек.', 'Not yet: false in quotes is text, and it counts as true. Write it without quotes.')
  },
  t4: {
    eyebrow: L3("Yangiliklar", 'Новости', 'News'),
    say: L3("Eng qizig'i qoldi! Uch quti tayyor: posts, loading, error. useEffect'da posts manzilini then, catch, finally bilan so'rang, keyin ikki if yozing. Oyna sekin, yo'q va tez internetni sinaydi.",
      'Осталось самое интересное! Три коробки готовы: posts, loading, error. В useEffect запроси адрес posts с then, catch и finally, потом напиши два if. Окно проверит медленный, отсутствующий и быстрый интернет.',
      'The best part is left! Three boxes are ready: posts, loading, error. In useEffect, request the posts address with then, catch and finally, then write two ifs. The window tests slow, missing and fast internet.'),
    ask: L3("Effekt va ikki if'ni yozing", 'Напиши эффект и два if', 'Write the effect and two ifs'),
    ok: L3("Ura! Sahifangiz har qanday internetda tushunarli!", 'Ура! Твоя страница понятна при любом интернете!', 'Hooray! Your page makes sense on any internet!'),
    hints: [
      L3("Mehmonlar sahifasini eslang: so'rov, then, catch, finally, keyin if loading va if error.", 'Вспомни страницу гостей: запрос, then, catch, finally, потом if loading и if error.', 'Remember the guest page: request, then, catch, finally, then if loading and if error.'),
      L3("then'da setPosts(res.data), catch'da setError, finally'da setLoading(false).", 'В then — setPosts(res.data), в catch — setError, в finally — setLoading(false).', 'setPosts(res.data) in then, setError in catch, setLoading(false) in finally.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    noCatch: L3("Internet yo'q bo'lganda qizil Uncaught: catch qo'shing.", 'Без интернета красное Uncaught: добавь catch.', 'A red Uncaught with no internet: add catch.'),
    stuck: L3("Yuklanish tugamayapti: finally'da setLoading(false).", 'Загрузка не кончается: в finally — setLoading(false).', 'Loading never ends: setLoading(false) in finally.'),
    noLoad: L3("Sekin internetda sahifa bo'sh: loading true bo'lganda xabar qaytaring.", 'На медленном интернете страница пустая: пока loading true, верни сообщение.', 'On slow internet the page is blank: while loading is true, return a message.'),
    noErr: L3("Internet yo'q bo'lganda muammo haqida alohida xabar chiqmadi: catch'da setError, keyin if (error).", 'Без интернета нет отдельного сообщения о сбое: в catch — setError, потом if (error).', 'No separate failure message without internet: setError in catch, then if (error).'),
    noList: L3("Tez internetda yangiliklar chiqmadi: then'da setPosts(res.data).", 'На быстром интернете новостей нет: в then — setPosts(res.data).', 'No news on fast internet: setPosts(res.data) in then.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Sahifangiz uch holatni ham biladi!", 'Твоя страница знает все три состояния!', 'Your page knows all three states!') },
      { k: 'a', text: L3("Kutayotganda Yuklanmoqda chiqadi.", 'Пока ждём — «Загрузка».', 'While waiting, “Loading” shows.') },
      { k: 'b', text: L3("catch server javob bermaganini aytadi.", 'catch сообщает, что сервер не ответил.', 'catch tells that the server didn’t answer.') },
      { k: 'c', text: L3("finally har doim yuklanishni tugatadi.", 'finally всегда заканчивает загрузку.', 'finally always ends the loading.') },
      { k: null, text: L3("Keyingi darsda saytni internetga chiqaramiz. Ko'rishguncha!", 'На следующем уроке выложим сайт в интернет. До встречи!', 'Next lesson we’ll put the site online. See you!') }
    ],
    roles: {
      a: L3("if (loading)", 'if (loading)', 'if (loading)'),
      b: L3(".catch((err) => …)", '.catch((err) => …)', '.catch((err) => …)'),
      c: L3(".finally(() => …)", '.finally(() => …)', '.finally(() => …)')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
