// =============================================================================
// ===== ПРАКТИКА 23 · «Qahramon sahifalari» · к теме 23 «React Router — часть 2» =====
// ЗАМЫСЕЛ (21.12.2026). Коди пишет Route на каждого героя руками (/hero/kodi, /hero/robo) — окно открывает /hero/zap, а
// Route нет. Ученик: :id в path (рамка) → { id } из useParams (рамка) → почини: id числом и нет path="*" → свои страницы
// вещей: ItemPage с useParams и find, «Topilmadi» и 404 (окно открывает вещь, несуществующую вещь и чужой адрес).
// =============================================================================
const META = {
  lessonId: 'react-22p-router-2',
  module: 'react-m5',
  lessonTitle: { uz: "23-amaliyot. Qahramon sahifalari", ru: 'Практика 23. Страницы героев', en: 'Practice 23. Hero pages' }
};
const P23 = {
  none: L3("Qahramon topilmadi", 'Герой не найден', 'Hero not found'),
  noItem: L3("Narsa topilmadi", 'Вещь не найдена', 'Item not found'),
  page404: L3("Sahifa topilmadi", 'Страница не найдена', 'Page not found'),
  sword: L3("Qilich", 'Меч', 'Sword'),
  shield: L3("Qalqon", 'Щит', 'Shield'),
  key: L3("Kalit", 'Ключ', 'Key'),
  price: L3("Narx", 'Цена', 'Price')
};
const F23 = ' fr' + 'om ';
const MAIN23 = ["import { StrictMode }" + F23 + "'react'", "import { createRoot }" + F23 + "'react-dom/client'", 'import { BrowserRouter }' + F23 + '"react-router";', "import App" + F23 + "'./App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <BrowserRouter>', '      <App />', '    </BrowserRouter>', '  </StrictMode>,', ')'];
const FILES23 = { 'main.jsx': MAIN23 };
const HEROES23 = (ids) => ['const heroes = ['].concat(ids.map((x) => '  { id: ' + x[0] + ', name: "' + x[1] + '" },'), ['];', '']);
const H3 = [['"kodi"', 'Kodi'], ['"robo"', 'Robo'], ['"zap"', 'Zap']];
const HP23 = (pk, destr) => ['function HeroPage() {', '  const ' + destr + ' = useParams();', '  const hero = heroes.find((h) => h.id === id);', '  if (!hero) {', '    return <p>' + pk(P23.none) + '</p>;', '  }', '  return <h2>{hero.name}</h2>;', '}', ''];
const NF23 = (pk) => ['function NotFound() {', '  return <p>' + pk(P23.page404) + '</p>;', '}', ''];
const APP23 = (routes) => ['function App() {', '  return (', '    <div>', '      <Routes>'].concat(routes.map((x) => '        ' + x), ['      </Routes>', '    </div>', '  );', '}', '', RP_ED + 'App;']);
const IMP23 = ['import { Routes, Route, useParams }' + F23 + '"react-router";', ''];
const RT23 = (path, el) => '<Route path=' + path + ' element=' + el + ' />';
const J23 = (parts) => [].concat(...parts).join('\n');
const h2_23 = (R) => R.texts('h2')[0] || '';

const PR = {
  file: 'App.jsx',
  pkgs: ['react-router'],
  next: L3("Bir nechta tilli sayt", 'Сайт на нескольких языках', 'A website in several languages'),
  tabs: [
    { ico: 'globe', c: '#7C5CFA', name: L3(":id", ':id', ':id') },
    { ico: 'key', c: '#F59E0B', name: L3("useParams", 'useParams', 'useParams') },
    { ico: 'doc', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Narsa sahifasi", 'Страница вещи', 'Item page') }
  ],
  hook: {
    code: () => J23([IMP23, HEROES23(H3), ['function Kodi() {', '  return <h2>Kodi</h2>;', '}', '', 'function Robo() {', '  return <h2>Robo</h2>;', '}', ''], APP23([RT23('"/hero/kodi"', '{<Kodi />}'), RT23('"/hero/robo"', '{<Robo />}')])]).split('\n'),
    files: FILES23, acts: ['U:/hero/zap'], addr: true, okHook: true
  },
  own: (pk) => ({ files: FILES23, addr: true, pre: IMP23.concat(['const items = [', '  { id: "qilich", name: "' + pk(P23.sword) + '", price: 50 },', '  { id: "qalqon", name: "' + pk(P23.shield) + '", price: 30 },', '  { id: "kalit", name: "' + pk(P23.key) + '", price: 20 },', '];', ''], NF23(pk)), post: ['', RP_ED + 'App;'], acts: ['U:/item/qalqon'] }),
  ownDefault: (pk) => ['function ItemPage() {', '  const { id } = useParams();', '  const item = items.find((x) => x.id === id);', '  if (!item) {', '    return <p>' + pk(P23.noItem) + '</p>;', '  }', '  return <h2>{item.name}</h2>;', '}', '', 'function App() {', '  return (', '    <div>', '      <Routes>', '        ' + RT23('"/item/:id"', '{<ItemPage />}'), '        ' + RT23('"*"', '{<NotFound />}'), '      </Routes>', '    </div>', '  );', '}'].join('\n'),
  tasks: [
    // З1 · :id в path.
    (pk) => {
      const code = (v) => J23([IMP23, HEROES23(H3), HP23(pk, '{ id }'), APP23([RT23('"/hero/' + v + '"', '{<HeroPage />}')])]);
      return rpTask(1, {
        kind: 'slot-route-param', files: FILES23, addr: true, code0: code(''), answer: code(':id'), ph: L3("parametr", 'параметр', 'parameter'), acts: ['U:/hero/zap'],
        goal: (R) => (R.clean && h2_23(R) === 'Zap' && h2_23(R.act(['U:/hero/kodi'])) === 'Kodi' ? null : false),
        why: (R) => (R.ok && (R.w('No routes matched') || R.p(pk(P23.none))) ? C.t1.colon : null),
        probe: [['id', 'colon'], ['{id}', 'colon'], ['zap', 'colon']],
        sample: [RT23('"/hero/:id"', '{<HeroPage />}')],
        drill: (() => {
          const dc = (v) => J23([IMP23, HEROES23(H3), HP23(pk, '{ id }'), APP23([RT23(v, '{<HeroPage />}')])]);
          return { code0: dc(''), answer: dc('"/hero/:id"'), acts: ['U:/hero/robo'], goal: (R) => (R.clean && h2_23(R) === 'Robo' ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · { id } из useParams.
    (pk) => {
      const code = (v) => J23([IMP23, HEROES23(H3), HP23(pk, v), APP23([RT23('"/hero/:id"', '{<HeroPage />}')])]);
      return rpTask(2, {
        kind: 'slot-useparams', files: FILES23, addr: true, code0: code(''), answer: code('{ id }'), ph: L3("{ ... }", '{ ... }', '{ ... }'), acts: ['U:/hero/robo'],
        goal: (R) => (R.clean && h2_23(R) === 'Robo' && h2_23(R.act(['U:/hero/zap'])) === 'Zap' ? null : false),
        why: (R) => (R.ok && R.p(pk(P23.none)) && /const id = useParams/.test(R.code) ? C.t2.braces : null),
        probe: [['id', 'braces'], ['{ name }', 'FB.notDefined'], ['{ Id }', 'FB.notDefined']],
        sample: ['const { id } = useParams();'],
        drill: (() => {
          const dc = (v) => J23([IMP23, HEROES23(H3), HP23(pk, '{ id }').map((x) => (/const hero = /.test(x) ? '  const hero = heroes.find((h) => ' + v + ');' : x)), APP23([RT23('"/hero/:id"', '{<HeroPage />}')])]);
          return { code0: dc(''), answer: dc('h.id === id'), acts: ['U:/hero/kodi'], goal: (R) => (R.clean && h2_23(R) === 'Kodi' ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини: id числом и нет path="*".
    (pk) => {
      const b = (idv, routes) => J23([IMP23, HEROES23([['"kodi"', 'Kodi'], [idv, 'Bars']]), HP23(pk, '{ id }'), NF23(pk), APP23(routes)]);
      const r1 = [RT23('"/hero/:id"', '{<HeroPage />}')], r2 = r1.concat([RT23('"*"', '{<NotFound />}')]);
      return rpTask(3, {
        kind: 'fix-params', show0: true, files: FILES23, addr: true, acts: ['U:/hero/5'], code0: b('5', r1), answer: b('"5"', r2),
        goal: (R) => (R.clean && h2_23(R) === 'Bars' && R.act(['U:/kontakt']).p(pk(P23.page404)) ? null : false),
        why: (R) => {
          if (!R.ok) return null;
          if (R.p(pk(P23.none))) return C.t3.num;
          if (!R.act(['U:/kontakt']).p(pk(P23.page404))) return C.t3.star;
          return null;
        },
        probe: [[b('5', r2), 'num'], [b('"5"', r1), 'star']],
        sample: ['{ id: "5", name: "Bars" },', RT23('"*"', '{<NotFound />}')],
        drill: (() => {
          const d = (rs) => J23([IMP23, HEROES23(H3), HP23(pk, '{ id }'), NF23(pk), APP23(rs)]);
          return { show0: true, acts: ['U:/abc'], code0: d([RT23('"/hero/:id"', '{<HeroPage />}'), RT23('"*"', '{NotFound}')]), answer: d([RT23('"/hero/:id"', '{<HeroPage />}'), RT23('"*"', '{<NotFound />}')]),
            goal: (R) => (R.clean && R.p(pk(P23.page404)) && h2_23(R.act(['U:/hero/zap'])) === 'Zap' ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · свои страницы вещей.
    (pk, store) => {
      const own = PR.own(pk);
      const more = (R) => R.with([['  { id: "kalit", name: "' + pk(P23.key) + '", price: 20 },', '  { id: "kalit", name: "' + pk(P23.key) + '", price: 20 },\n  { id: "olma", name: "Olma", price: 5 },']]);
      return rpTask(4, {
        kind: 'own-item-pages', big: true, files: own.files, addr: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts,
        list: [
          { t: L3("/item/qalqon'da qalqon", '/item/qalqon — щит', '/item/qalqon: shield'), ok: (R) => R.ok && h2_23(R) === pk(P23.shield) },
          { t: L3("yangi narsaga sahifa", 'новой вещи — страница', 'a new item gets a page'), ok: (R) => R.ok && h2_23(more(R).act(['U:/item/olma'])) === 'Olma' },
          { t: L3("yo'q narsada Topilmadi", 'нет вещи — «не найдена»', 'no item: “not found”'), ok: (R) => R.ok && R.act(['U:/item/yoq']).p(pk(P23.noItem)) },
          { t: L3("boshqa manzilda 404", 'чужой адрес — 404', 'unknown address: 404'), ok: (R) => R.ok && R.act(['U:/abc']).p(pk(P23.page404)) }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (h2_23(R) !== pk(P23.shield)) return R.w('No routes matched') || R.p(pk(P23.page404)) ? C.t4.route : C.t4.find;
          if (h2_23(more(R).act(['U:/item/olma'])) !== 'Olma') return C.t4.byHand;
          if (!R.act(['U:/item/yoq']).p(pk(P23.noItem))) return C.t4.noMsg;
          if (!R.act(['U:/abc']).p(pk(P23.page404))) return C.t4.star;
          return R.clean ? null : false;
        },
        probe: [[PR.ownDefault(pk).replace(/\n.*path="\*".*/, ''), 'star'], [PR.ownDefault(pk).replace('"/item/:id"', '"/item/id"'), 'route'], [PR.ownDefault(pk).replace('  if (!item) {\n    return <p>' + pk(P23.noItem) + '</p>;\n  }\n', ''), 'noMsg']],
        sample: ['function ItemPage() {', '  const { id } = useParams();', '  const item = items.find((x) => x.id === id);', '  if (!item) {', '    return <p>…</p>;', '  }', '  return <h2>{item.name}</h2>;', '}', '', 'function App() {', '  return (', '    <div>', '      <Routes>', '        ' + RT23('"/item/:id"', '{<ItemPage />}'), '        ' + RT23('"*"', '{<NotFound />}'), '      </Routes>', '    </div>', '  );', '}'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("Parametrlar", 'Параметры', 'Parameters'),
    say: L3("Salom! Har qahramonga o'z sahifasini qo'lda yozdim: Kodi, Robo. Endi Zap ham qo'shildi. Oyna slash hero slash zap'ni ochadi. Ishga tushiring!",
      'Привет! Я написал руками страницу каждому герою: Kodi, Robo. Теперь добавился Zap. Окно откроет косая черта hero косая черта zap. Запусти!',
      'Hi! I wrote a page for each hero by hand: Kodi, Robo. Now Zap has joined. The window will open slash hero slash zap. Run it!'),
    broke: L3("Zap sahifasi yo'q: No routes matched!", 'Страницы Zap нет: No routes matched!', 'There’s no Zap page: No routes matched!'),
    done: L3("Tushundim: har qahramonga alohida Route yozib bo'lmaydi. Bitta Route ikki nuqtali parametr bilan: slash hero slash ikki nuqta id. useParams uni o'qiydi, find esa qahramonni topadi. To'rtta topshiriq bor.",
      'Понял: на каждого героя Route не напишешь. Нужен один Route с параметром через двоеточие: косая черта hero косая черта двоеточие id. useParams читает его, а find находит героя. Впереди четыре задания.',
      'Got it: you can’t write a Route for every hero. One Route with a colon parameter does it: slash hero slash colon id. useParams reads it, and find locates the hero. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Bitta Route hammaga", 'Один Route на всех', 'One Route for everyone')
  },
  t1: {
    eyebrow: L3(":id", ':id', ':id'),
    say: L3("Birinchi topshiriq! HeroPage tayyor: u useParams'dan id'ni oladi. Route manzilining oxiriga parametrni yozing. Oyna Zap sahifasini ochadi.",
      'Первое задание! HeroPage готов: он берёт id из useParams. Впиши параметр в конец адреса Route. Окно откроет страницу Zap.',
      'First task! HeroPage is ready: it takes id from useParams. Type the parameter at the end of the Route address. The window opens Zap’s page.'),
    ask: L3("Manzilga parametrni yozing", 'Впиши параметр в адрес', 'Type the parameter in the address'),
    ok: L3("Mana bu ish! Zap ham, Kodi ham ochiladi!", 'Вот это да! Открывается и Zap, и Kodi!', 'That’s it! Both Zap and Kodi open!'),
    hints: [
      L3("Parametr ikki nuqtadan boshlanadi.", 'Параметр начинается с двоеточия.', 'A parameter starts with a colon.'),
      L3("Ikki nuqta va id.", 'Двоеточие и id.', 'A colon and id.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    colon: L3("No routes matched: ikki nuqtasiz bu oddiy so'z. Parametr ikki nuqtadan boshlanadi.", 'No routes matched: без двоеточия это просто слово. Параметр начинается с двоеточия.', 'No routes matched: without a colon it’s just a word. A parameter starts with a colon.'),
    drill: L3("Route manzilini butun yozing", 'напиши адрес Route целиком', 'write the whole Route address'),
    drillNo: L3("Hali emas: qo'shtirnoqda slash hero slash ikki nuqta id.", 'Пока нет: в кавычках косая черта hero косая черта двоеточие id.', 'Not yet: slash hero slash colon id in quotes.')
  },
  t2: {
    eyebrow: L3("useParams", 'useParams', 'useParams'),
    say: L3("Manzil ishladi! Endi HeroPage'da useParams qatorining chap tomoni bo'sh. Undan id'ni oladigan yozuvni yozing.",
      'Адрес работает! Теперь в HeroPage пустая левая часть строки useParams. Впиши то, что достаёт из него id.',
      'The address works! Now in HeroPage the left side of the useParams line is empty. Type what takes id out of it.'),
    ask: L3("useParams'dan id'ni oling", 'Достань id из useParams', 'Take id from useParams'),
    ok: L3("Ishladi! Robo, keyin Zap!", 'Получилось! Robo, потом Zap!', 'It worked! Robo, then Zap!'),
    hints: [
      L3("useParams obyekt qaytaradi, id uning ichida.", 'useParams возвращает объект, id внутри него.', 'useParams returns an object, and id is inside it.'),
      L3("Jingalak qavsda id.", 'id в фигурных скобках.', 'id in curly braces.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    braces: L3("Qahramon topilmadi: id'ga butun obyekt tushdi. Jingalak qavs bilan id'ni ajratib oling.", 'Герой не найден: в id попал весь объект. Достань id фигурными скобками.', 'Hero not found: id got the whole object. Take id out with curly braces.'),
    drill: L3("find shartini yozing", 'напиши условие find', 'write the find condition'),
    drillNo: L3("Hali emas: h.id teng teng teng id.", 'Пока нет: h.id тройное равно id.', 'Not yet: h.id triple-equals id.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Sahifalar ishlayapti! Bu yerda esa ikki muammo: Bars sahifasi topilmayapti va slash kontakt kabi boshqa manzilda bo'm-bo'sh. Tuzating.",
      'Страницы работают! А здесь две беды: страница Bars не находится, а на чужом адресе вроде /kontakt пусто. Почини.',
      'The pages work! But here there are two problems: Bars’s page isn’t found, and an unknown address like /kontakt is blank. Fix them.'),
    ask: L3("Ikki joyni tuzating", 'Почини два места', 'Fix two places'),
    ok: L3("Zo'r chiqdi! Bars va 404 joyida!", 'Красота! И Bars, и 404 на месте!', 'Looking good! Bars and the 404 are in place!'),
    hints: [
      L3("Manzildagi parametr har doim matn. Barsning id'si esa son. Boshqa manzillar uchun Route bormi?", 'Параметр из адреса — всегда текст. А id у Bars — число. А есть ли Route для чужих адресов?', 'A parameter from the address is always text. Bars’s id is a number. Is there a Route for unknown addresses?'),
      L3("id'ni qo'shtirnoqqa oling. Oxiriga path yulduzcha va NotFound.", 'Возьми id в кавычки. В конец — path звёздочка и NotFound.', 'Put the id in quotes. At the end, path star with NotFound.'),
      L3("Namunada ikkala joy.", 'В образце оба места.', 'The example shows both places.')
    ],
    num: L3("Bars topilmadi: manzildagi parametr matn, id esa son. id'ni qo'shtirnoqda yozing.", 'Bars не найден: параметр из адреса — текст, а id — число. Запиши id в кавычках.', 'Bars wasn’t found: the address parameter is text, but id is a number. Write the id in quotes.'),
    star: L3("Boshqa manzilda sahifa bo'sh: path yulduzcha bilan Route qo'shing.", 'На чужом адресе пусто: добавь Route с path звёздочка.', 'An unknown address is blank: add a Route with path star.'),
    drill: L3("bu yerda 404 sahifasining element'i buzilgan", 'здесь испорчен element страницы 404', 'here the 404 page’s element is broken'),
    drillNo: L3("Hali emas: element'ga NotFound teg bo'lib.", 'Пока нет: в element — NotFound тегом.', 'Not yet: element gets NotFound as a tag.')
  },
  t4: {
    eyebrow: L3("Narsa sahifasi", 'Страница вещи', 'Item page'),
    say: L3("Hammasi ishlayapti! items va NotFound tepada tayyor. ItemPage va App'ni yozing: slash item slash ikki nuqta id, useParams va find, topilmasa xabar, oxirida 404. Men yashirincha yangi narsa qo'shib tekshiraman.",
      'Всё работает! items и NotFound готовы наверху. Напиши ItemPage и App: косая черта item косая черта двоеточие id, useParams и find, сообщение, если не найдено, и в конце 404. Я тайно добавлю новую вещь и проверю.',
      'Everything works! items and NotFound are ready at the top. Write ItemPage and App: slash item slash colon id, useParams and find, a message when not found, and a 404 at the end. I’ll secretly add a new item and check.'),
    ask: L3("ItemPage va App'ni yozing", 'Напиши ItemPage и App', 'Write ItemPage and App'),
    ok: L3("Qoyil qoldim! Har narsaning o'z sahifasi!", 'Вот это работа! У каждой вещи своя страница!', 'Wow, great work! Every item has its own page!'),
    hints: [
      L3("ItemPage: useParams, find, if topilmasa. App: ikki Route.", 'ItemPage: useParams, find, if если не найдено. App: два Route.', 'ItemPage: useParams, find, an if when not found. App: two Routes.'),
      L3("Route'lar: slash item slash ikki nuqta id va yulduzcha.", 'Route: косая черта item косая черта двоеточие id и звёздочка.', 'Routes: slash item slash colon id, and star.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    route: L3("slash item slash qalqon ochilmadi: Route manzilida ikki nuqtali parametr kerak.", '/item/qalqon не открылся: в адресе Route нужен параметр с двоеточием.', '/item/qalqon didn’t open: the Route address needs a colon parameter.'),
    find: L3("Sahifa ochildi, lekin qalqon chiqmadi: useParams'dan id'ni oling va find bilan qidiring.", 'Страница открылась, но щита нет: достань id из useParams и ищи через find.', 'The page opened, but no shield: take id from useParams and search with find.'),
    byHand: L3("Yangi narsaga sahifa ochilmadi: hammasi items va find'dan kelsin.", 'Для новой вещи страница не открылась: пусть всё берётся из items и find.', 'A new item got no page: let everything come from items and find.'),
    noMsg: L3("Yo'q narsada xabar chiqmadi: find hech narsa topmasa, if bilan xabar qaytaring.", 'Для несуществующей вещи нет сообщения: если find ничего не нашёл, верни сообщение через if.', 'No message for a missing item: if find finds nothing, return a message with an if.'),
    star: L3("Boshqa manzilda 404 yo'q: oxiriga path yulduzcha va NotFound.", 'На чужом адресе нет 404: в конце path звёздочка и NotFound.', 'No 404 on an unknown address: add path star with NotFound at the end.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Har narsaning o'z sahifasi bor!", 'У каждой вещи своя страница!', 'Every item has its own page!') },
      { k: 'a', text: L3("Ikki nuqtali parametr bitta Route'ni hammaga beradi.", 'Параметр с двоеточием даёт один Route на всех.', 'A colon parameter gives one Route for everyone.') },
      { k: 'b', text: L3("useParams uni matn qilib o'qiydi.", 'useParams читает его как текст.', 'useParams reads it as text.') },
      { k: 'c', text: L3("find topmasa xabar, boshqa manzilga 404.", 'Если find не нашёл — сообщение, на чужой адрес — 404.', 'If find finds nothing, a message; an unknown address gets a 404.') },
      { k: null, text: L3("Keyingi darsda saytni bir nechta tilga o'giramiz. Ko'rishguncha!", 'На следующем уроке переведём сайт на несколько языков. До встречи!', 'Next lesson we’ll translate the site into several languages. See you!') }
    ],
    roles: {
      a: L3("/item/:id", '/item/:id', '/item/:id'),
      b: L3("const { id } = useParams()", 'const { id } = useParams()', 'const { id } = useParams()'),
      c: L3("path=\"*\"", 'path="*"', 'path="*"')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
