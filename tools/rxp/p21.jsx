// =============================================================================
// ===== ПРАКТИКА 21 · «Qahramon qidiruvi» · к теме 21 «Поиск и фильтрация» =====
// ЗАМЫСЕЛ (21.12.2026). Коди пишет отобранных героев прямо в состояние (setHeroes(heroes.filter…)) — окно пишет «Ro» и
// стирает, а остальные герои не вернулись. Ученик: includes в условии filter (рамка; скрыто — другой запрос) → shown в
// map (рамка) → почини: setHeroes в onChange и toLowerCase с одной стороны → свой поиск по лавке с «Hech narsa topilmadi»
// (окно пишет QI, zzz и стирает; скрыто — другие вещи).
// =============================================================================
const META = {
  lessonId: 'react-20p-poisk-i-filtraciya',
  module: 'react-m5',
  lessonTitle: { uz: "21-amaliyot. Qahramon qidiruvi", ru: 'Практика 21. Поиск героя', en: 'Practice 21. Hero search' }
};
const P21 = {
  items: L3('"Qilich", "Qalqon", "Kalit", "Xarita"', '"Меч", "Щит", "Ключ", "Карта"', '"Sword", "Shield", "Key", "Map"'),
  items2: L3('"Olma", "Tosh", "Qayiq"', '"Яблоко", "Камень", "Лодка"', '"Apple", "Stone", "Boat"'),
  q: L3("QI", 'МЕ', 'SW'),
  qHit: L3("Qilich", 'Меч', 'Sword'),
  q2: L3("TO", 'КАМ', 'ST'),
  q2Hit: L3("Tosh", 'Камень', 'Stone'),
  none: L3("Hech narsa topilmadi", 'Ничего не найдено', 'Nothing found')
};
const IU21 = rpImp('{ useState }', 'react');
const HEROES21 = 'useState(["Kodi", "Robo", "Zap", "Bulut"])';
const A21 = (decl, onCh, list) => rpApp({ imports: [IU21], decl: ['const [heroes, setHeroes] = ' + HEROES21 + ';', 'const [query, setQuery] = useState("");'].concat(decl, ['']), body: ['<input value={query} onChange={(e) => ' + onCh + '} />', '<ul>', '  {' + list + '.map((h) => <li key={h}>{h}</li>)}', '</ul>'] }).join('\n');
const SH21 = (c) => ['const shown = heroes.filter((h) => ' + c + ');'];
const SQ = 'setQuery(e.target.value)';
const lis21 = (R) => R.texts('li').join(',');

const PR = {
  file: 'App.jsx',
  comps: true,
  next: L3("React Router: 1-qism", 'React Router — часть 1', 'React Router, part 1'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("includes", 'includes', 'includes') },
    { ico: 'list', c: '#F59E0B', name: L3("shown", 'shown', 'shown') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Do'kon qidiruvi", 'Поиск по лавке', 'Shop search') }
  ],
  hook: { code: () => A21([], 'setHeroes(heroes.filter((h) => h.includes(e.target.value)))', 'heroes').split('\n'), acts: ['T:0:Ro', 'X:0'], okHook: true },
  own: (pk) => ({ pre: [IU21, '', 'function App() {', '  const [items, setItems] = useState([' + pk(P21.items) + ']);', '  const [query, setQuery] = useState("");', ''], post: ['}', '', RP_ED + 'App;'], acts: ['T:0:' + pk(P21.q)] }),
  ownDefault: (pk) => ['  const shown = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()));', '', '  return (', '    <div>', '      <input value={query} onChange={(e) => setQuery(e.target.value)} />', '      <ul>', '        {shown.map((item) => <li key={item}>{item}</li>)}', '      </ul>', '      {shown.length === 0 && <p>' + pk(P21.none) + '</p>}', '    </div>', '  );'].join('\n'),
  tasks: [
    // З1 · includes в условии filter.
    () => {
      const code = (v) => A21(SH21('h.' + v + '(query)'), SQ, 'shown');
      return rpTask(1, {
        kind: 'slot-includes', code0: code(''), answer: code('includes'), ph: L3("metod", 'метод', 'method'), acts: ['T:0:Ro'],
        goal: (R) => (R.clean && lis21(R) === 'Robo' && lis21(R.act(['T:0:u'])) === 'Bulut' && lis21(R.act([])) === 'Kodi,Robo,Zap,Bulut' ? null : false),
        why: (R) => (R.ok && lis21(R) === 'Robo' && lis21(R.act(['T:0:u'])) !== 'Bulut' ? C.t1.start : null),
        probe: [['include', 'FB.notFn'], ['startsWith', 'start'], ['Includes', 'FB.notFn']],
        sample: ['const shown = heroes.filter((h) => h.includes(query));'],
        drill: (() => {
          const dc = (v) => A21(SH21(v), SQ, 'shown');
          return { code0: dc(''), answer: dc('h.includes(query)'), acts: ['T:0:o'], goal: (R) => (R.clean && lis21(R) === 'Kodi,Robo' ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · shown в map.
    () => {
      const code = (v) => A21(SH21('h.includes(query)'), SQ, v);
      return rpTask(2, {
        kind: 'slot-shown', code0: code(''), answer: code('shown'), ph: L3("massiv", 'массив', 'array'), acts: ['T:0:Za'],
        goal: (R) => (R.clean && lis21(R) === 'Zap' ? null : false),
        why: (R) => (R.ok && lis21(R) === 'Kodi,Robo,Zap,Bulut' ? C.t2.all : null),
        probe: [['heroes', 'all'], ['query', 'FB.mapFn'], ['Shown', 'FB.notDefined']],
        sample: ['{shown.map((h) => <li key={h}>{h}</li>)}'],
        drill: (() => {
          const dc = (v) => A21([v], SQ, 'shown');
          return { code0: dc(''), answer: dc('const shown = heroes.filter((h) => h.includes(query));'), acts: ['T:0:Bu'], goal: (R) => (R.clean && lis21(R) === 'Bulut' ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: setHeroes в onChange и toLowerCase с одной стороны.
    () => {
      const b = (onCh, cond) => A21(SH21(cond), onCh, 'shown');
      const bad1 = 'setHeroes(heroes.filter((h) => h.includes(e.target.value)))', bad2 = 'h.toLowerCase().includes(query)';
      const ok2 = 'h.toLowerCase().includes(query.toLowerCase())';
      return rpTask(3, {
        kind: 'fix-search', show0: true, acts: ['T:0:RO'], code0: b(bad1, bad2), answer: b(SQ, ok2),
        goal: (R) => (R.clean && lis21(R) === 'Robo' && lis21(R.act(['T:0:ro', 'X:0'])) === 'Kodi,Robo,Zap,Bulut' ? null : false),
        why: (R) => {
          if (!R.ok) return null;
          if (lis21(R.act(['T:0:ro', 'X:0'])) !== 'Kodi,Robo,Zap,Bulut') return C.t3.lost;
          if (lis21(R) !== 'Robo') return C.t3.lower;
          return null;
        },
        probe: [[b(bad1, ok2), 'lost'], [b(SQ, bad2), 'lower']],
        sample: ['onChange={(e) => setQuery(e.target.value)}', 'h.toLowerCase().includes(query.toLowerCase())'],
        drill: (() => {
          const d = (c) => A21(SH21(c), SQ, 'shown');
          return { show0: true, acts: ['T:0:ZAP'], code0: d('h.includes(query.toLowerCase())'), answer: d(ok2), goal: (R) => (R.clean && lis21(R) === 'Zap' ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свой поиск по лавке с сообщением «ничего не найдено».
    (pk, store) => {
      const own = PR.own(pk);
      const all = pk(P21.items).replace(/"/g, '').replace(/, /g, ',');
      const other = [['useState([' + pk(P21.items) + '])', 'useState([' + pk(P21.items2) + '])']];
      const msg = (R) => R.p(pk(P21.none));
      return rpTask(4, {
        kind: 'own-search', big: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts,
        list: [
          { t: L3("katta harfda ham topadi", 'находит и большими буквами', 'finds even in capitals'), ok: (R) => R.ok && lis21(R) === pk(P21.qHit) && lis21(R.with(other).act(['T:0:' + pk(P21.q2)])) === pk(P21.q2Hit) },
          { t: L3("o'chirilsa hammasi qaytadi", 'после стирания всё возвращается', 'everything returns after erasing'), ok: (R) => R.ok && lis21(R.act(['T:0:' + pk(P21.q), 'X:0'])) === all },
          { t: L3("topilmasa xabar chiqadi", 'если не найдено, есть сообщение', 'a message when nothing is found'), ok: (R) => R.ok && msg(R.act(['T:0:zzz'])) && !msg(R.act([])) },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (!R.n('input')) return C.t4.input;
          if (lis21(R.act([])) !== all) return C.t4.start;
          if (lis21(R.act(['T:0:' + pk(P21.q), 'X:0'])) !== all) return C.t4.lost;
          if (lis21(R) !== pk(P21.qHit)) return C.t4.lower;
          if (lis21(R.with(other).act(['T:0:' + pk(P21.q2)])) !== pk(P21.q2Hit)) return C.t4.byHand;
          if (!msg(R.act(['T:0:zzz']))) return C.t4.msg;
          if (msg(R.act([]))) return C.t4.msgAlways;
          return R.clean ? null : false;
        },
        probe: [[PR.ownDefault(pk).replace('.toLowerCase().includes(query.toLowerCase())', '.includes(query)'), 'lower'], [PR.ownDefault(pk).replace(/\n.*shown\.length === 0.*/, ''), 'msg'], [PR.ownDefault(pk).replace('{shown.map', '{items.map'), 'lower']],
        sample: ['  const shown = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()));', '', '  return (', '    <div>', '      <input value={query} onChange={(e) => setQuery(e.target.value)} />', '      <ul>', '        {shown.map((item) => <li key={item}>{item}</li>)}', '      </ul>', '      {shown.length === 0 && <p>…</p>}', '    </div>', '  );'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Qidiruv", 'Поиск', 'Search'),
    say: L3("Salom! Qahramonlar qidiruvini yasadim: har harfda ro'yxatni ajratib, holatga yozaman. Ishga tushiring, oyna Ro deb yozadi va keyin o'chiradi!",
      'Привет! Я сделал поиск героев: на каждую букву отбираю список и записываю его в состояние. Запусти, окно напечатает Ro и сотрёт!',
      'Hi! I built a hero search: on every letter I filter the list and save it into state. Run it, the window will type Ro and then erase it!'),
    broke: L3("O'chirildi, lekin faqat Robo qoldi! Qolganlar qayerda?", 'Стёрли, а остался только Robo! Где остальные?', 'It was erased, but only Robo is left! Where are the others?'),
    done: L3("Tushundim: ajratilgan ro'yxatni holatga yozsam, qolganlari yo'qoladi. Holatda hamma qahramon tursin, ko'rinadigani esa har chizishda filter bilan hisoblansin. To'rtta topshiriq bor.",
      'Понял: если записать отобранное в состояние, остальные пропадают. Пусть в состоянии будут все герои, а видимые считаются при каждой отрисовке через filter. Впереди четыре задания.',
      'Got it: saving the filtered list into state loses the rest. Keep all heroes in state, and calculate the visible ones with filter on every render. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Ko'rinadiganini hisoblaymiz", 'Видимое считаем, а не храним', 'Calculate what’s visible, don’t store it')
  },
  t1: {
    eyebrow: L3("includes", 'includes', 'includes'),
    say: L3("Ishga kirishdik! shown har chizishda hisoblanadi. filter ichida qahramon ismida qidiruv so'zi bormi, deb so'raydigan metodni yozing. Men yashirincha boshqa harfni ham sinayman.",
      'За дело! shown считается при каждой отрисовке. Впиши в filter метод, который спрашивает, есть ли в имени героя искомое слово. Я тайно проверю и другую букву.',
      'Let’s get to work! shown is calculated on every render. In filter, type the method that asks whether the hero’s name contains the search text. I’ll secretly try another letter too.'),
    ask: L3("filter'da metodni yozing", 'Впиши метод в filter', 'Type the method in filter'),
    ok: L3("Qoyil! Faqat Robo qoldi!", 'Здорово! Остался только Robo!', 'Nice! Only Robo is left!'),
    hints: [
      L3("Ichida bormi: ingliz tilida includes.", 'Есть ли внутри: по-английски includes.', 'Is it inside: in English, includes.'),
      L3("includes, kichik harflar bilan.", 'includes, маленькими буквами.', 'includes, in lowercase.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    start: L3("Ro bilan ishladi, lekin so'z ismning o'rtasida bo'lsa topmadi. Ichida bormi, deb so'raydigan metod kerak.", 'С Ro сработало, но если слово в середине имени — не находит. Нужен метод, который спрашивает «есть ли внутри».', 'It worked with Ro, but it misses text in the middle of a name. You need the “is it inside” method.'),
    drill: L3("filter shartini o'zingiz yozing", 'напиши условие filter сам', 'write the filter condition yourself'),
    drillNo: L3("Hali emas: h.includes, qavsda query.", 'Пока нет: h.includes, в скобках query.', 'Not yet: h.includes with query in brackets.')
  },
  t2: {
    eyebrow: L3("shown", 'shown', 'shown'),
    say: L3("Qidiruv ishlayapti! Endi map qaysi massivdan chizishi kerak? Ajratilgan ro'yxatdan. Ramkaga uning nomini yozing.",
      'Поиск работает! А из какого массива должен рисовать map? Из отобранного. Впиши в рамку его имя.',
      'The search works! Which array should map draw from? The filtered one. Type its name in the box.'),
    ask: L3("map uchun massiv nomini yozing", 'Впиши имя массива для map', 'Type the array name for map'),
    ok: L3("Gap yo'q! Za deb yozildi, Zap chiqdi!", 'Огонь! Напечатали Za — вышел Zap!', 'Brilliant! Typed Za, and Zap appeared!'),
    hints: [
      L3("Hammasi heroes'da, ajratilgani qaysi qutida?", 'Все — в heroes, а отобранные в какой коробке?', 'Everyone is in heroes; which box holds the filtered ones?'),
      L3("shown.", 'shown.', 'shown.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    all: L3("Qidiruv yozildi, lekin hamma qahramon ko'rinyapti: map hammadan chizyapti. Ajratilganidan chizsin.", 'Поиск напечатан, а видны все герои: map рисует из всех. Пусть рисует из отобранных.', 'The search was typed, but every hero shows: map draws from all of them. Let it draw from the filtered ones.'),
    drill: L3("shown qatorini butun yozing", 'напиши строку shown целиком', 'write the whole shown line'),
    drillNo: L3("Hali emas: const shown teng heroes.filter va includes.", 'Пока нет: const shown равно heroes.filter с includes.', 'Not yet: const shown equals heroes.filter with includes.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Hammasi o'z joyida! Bu sahifada esa ikki muammo: o'chirilganda qahramonlar qaytmaydi va katta harflar bilan qidirib bo'lmaydi. Tuzating.",
      'Всё на месте! А на этой странице две беды: после стирания герои не возвращаются, и большими буквами не найти. Почини.',
      'Everything is in place! But this page has two problems: heroes don’t come back after erasing, and capitals don’t match. Fix them.'),
    ask: L3("Ikki joyni tuzating", 'Почини два места', 'Fix two places'),
    ok: L3("Zo'r! RO ham topiladi, hammasi qaytadi!", 'Отлично! Находит и RO, и всё возвращается!', 'Great! RO is found, and everything comes back!'),
    hints: [
      L3("onChange'da ajratilgan ro'yxat holatga yozilyapti. Kichik harf esa faqat bir tomonda.", 'В onChange отобранное пишется в состояние. А маленькие буквы только с одной стороны.', 'onChange writes the filtered list into state. And lowercase is only on one side.'),
      L3("onChange'da faqat setQuery. Ikkala tomonga toLowerCase.", 'В onChange только setQuery. toLowerCase с обеих сторон.', 'Only setQuery in onChange. toLowerCase on both sides.'),
      L3("Namunada ikkala joy.", 'В образце оба места.', 'The example shows both places.')
    ],
    lost: L3("O'chirilganda qahramonlar qaytmadi: onChange holatga ajratilgan ro'yxatni yozyapti. Unda faqat setQuery qolsin.", 'После стирания герои не вернулись: onChange пишет в состояние отобранное. Пусть там будет только setQuery.', 'The heroes didn’t return after erasing: onChange writes the filtered list into state. Keep only setQuery there.'),
    lower: L3("Katta harflar bilan topilmadi: so'rovga ham toLowerCase kerak.", 'Большими буквами не нашлось: toLowerCase нужен и запросу.', 'Capitals didn’t match: the query needs toLowerCase too.'),
    drill: L3("bu yerda toLowerCase faqat so'rovda", 'здесь toLowerCase только у запроса', 'here toLowerCase is only on the query'),
    drillNo: L3("Hali emas: ismga ham toLowerCase.", 'Пока нет: toLowerCase и имени.', 'Not yet: toLowerCase on the name too.')
  },
  t4: {
    eyebrow: L3("Do'kon qidiruvi", 'Поиск по лавке', 'Shop search'),
    say: L3("Uchala topshiriq tayyor! Endi do'kon qidiruvini o'zingiz yozing: shown hisoblanadi, katta harfda ham topadi, hech narsa topilmasa xabar chiqadi. Oyna katta harflar bilan qidiradi, keyin zzz yozadi.",
      'Три задания готовы! Теперь напиши поиск по лавке сам: shown считается, находит и большими буквами, а если ничего не найдено — сообщение. Окно поищет большими буквами, потом напишет zzz.',
      'Three tasks done! Now write the shop search yourself: shown is calculated, capitals match, and a message shows when nothing is found. The window searches in capitals, then types zzz.'),
    ask: L3("Do'kon qidiruvini yozing", 'Напиши поиск по лавке', 'Write the shop search'),
    ok: L3("Tabriklayman! Qidiruvingiz hamma narsani topadi!", 'Поздравляю! Твой поиск находит всё!', 'Congratulations! Your search finds everything!'),
    hints: [
      L3("shown, keyin input, shown.map va xabar.", 'shown, потом input, shown.map и сообщение.', 'shown, then the input, shown.map and the message.'),
      L3("Ikkala tomonga toLowerCase. Xabar: shown.length teng 0 va &&.", 'toLowerCase с обеих сторон. Сообщение: shown.length равно 0 и &&.', 'toLowerCase on both sides. Message: shown.length equals 0 and &&.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    input: L3("Qidiruv maydoni yo'q: value va onChange bilan input kerak.", 'Нет поля поиска: нужен input с value и onChange.', 'There’s no search field: you need an input with value and onChange.'),
    start: L3("Boshida hamma narsa ko'rinmayapti: bo'sh qidiruvda ro'yxat to'liq bo'lsin.", 'В начале видно не всё: при пустом поиске список должен быть полным.', 'Not everything shows at the start: an empty search should show the full list.'),
    lost: L3("O'chirilganda narsalar qaytmadi: holatga faqat so'rovni yozing.", 'После стирания вещи не вернулись: записывай в состояние только запрос.', 'The items didn’t return after erasing: only save the query into state.'),
    lower: L3("Katta harflar bilan topilmadi: ikkala tomonga toLowerCase, map esa shown'dan.", 'Большими буквами не нашлось: toLowerCase с обеих сторон, а map — из shown.', 'Capitals didn’t match: toLowerCase on both sides, and map from shown.'),
    byHand: L3("Boshqa narsalarda qidiruv ishlamadi: ro'yxat qo'lda yozilgan bo'lsa kerak.", 'С другими вещами поиск не сработал: похоже, список написан руками.', 'The search failed with other items: the list seems typed by hand.'),
    msg: L3("Hech narsa topilmaganda xabar chiqmadi: shown.length teng 0 bo'lsa, p'ni ko'rsating.", 'Когда ничего не найдено, сообщения нет: при shown.length равном 0 покажи p.', 'No message when nothing is found: show a p when shown.length equals 0.'),
    msgAlways: L3("Xabar boshidan ko'rinyapti: u faqat ro'yxat bo'sh bo'lsa chiqsin.", 'Сообщение видно с самого начала: пусть оно появляется, только когда список пуст.', 'The message shows from the start: let it appear only when the list is empty.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Qidiruvingiz tayyor!", 'Твой поиск готов!', 'Your search is ready!') },
      { k: 'a', text: L3("includes ichida bormi, deb so'raydi.", 'includes спрашивает, есть ли внутри.', 'includes asks whether it’s inside.') },
      { k: 'b', text: L3("Ko'rinadigani hisoblanadi, holatda saqlanmaydi.", 'Видимое считается, а не хранится в состоянии.', 'What’s visible is calculated, not stored in state.') },
      { k: 'c', text: L3("toLowerCase ikkala tomonda, topilmasa xabar.", 'toLowerCase с обеих сторон, а если пусто — сообщение.', 'toLowerCase on both sides, and a message when empty.') },
      { k: null, text: L3("Keyingi darsda saytga bir nechta sahifa qo'shamiz. Ko'rishguncha!", 'На следующем уроке добавим сайту несколько страниц. До встречи!', 'Next lesson we’ll add several pages to the site. See you!') }
    ],
    roles: {
      a: L3("includes(query)", 'includes(query)', 'includes(query)'),
      b: L3("const shown = …filter", 'const shown = …filter', 'const shown = …filter'),
      c: L3("toLowerCase()", 'toLowerCase()', 'toLowerCase()')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
