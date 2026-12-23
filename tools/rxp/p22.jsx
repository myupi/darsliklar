// =============================================================================
// ===== ПРАКТИКА 22 · «Sayt sahifalari» · к теме 22 «React Router — часть 1» =====
// ЗАМЫСЕЛ (21.12.2026). Коди сделал файл pages/Shop.jsx и ждёт, что /shop откроется сам — окно набирает адрес, а на
// странице только заголовок и «No routes matched». Ученик: element={<Shop />} (рамка) → path="/profile" (рамка) →
// почини меню: <a href> перезагружает страницу и <Link href> не работает → своё меню из трёх Link и трёх Route со
// страницей «Men haqimda» (окно жмёт ссылки и набирает /about).
// =============================================================================
const META = {
  lessonId: 'react-21p-router-1',
  module: 'react-m5',
  lessonTitle: { uz: "22-amaliyot. Sayt sahifalari", ru: 'Практика 22. Страницы сайта', en: 'Practice 22. Site pages' }
};
const P22 = {
  home: L3("Bosh sahifa", 'Главная', 'Home'),
  shop: L3("Do'kon", 'Лавка', 'Shop'),
  profile: L3("Profil", 'Профиль', 'Profile'),
  about: L3("Men haqimda", 'Обо мне', 'About me'),
  homeP: L3("Yugur, sakra, tanga yig'!", 'Беги, прыгай, собирай монеты!', 'Run, jump, collect coins!'),
  shopP: L3("Qilich: 50 tanga", 'Меч: 50 монет', 'Sword: 50 coins'),
  profP: L3("Kodi, kuch: 90", 'Kodi, сила: 90', 'Kodi, power: 90'),
  aboutP: L3("Men React o'rganyapman!", 'Я изучаю React!', 'I am learning React!')
};
const F22 = ' fr' + 'om ';
const PG22 = (name, h, p) => ['function ' + name + '() {', '  return (', '    <section className="page">', '      <h2>' + h + '</h2>', '      <p>' + p + '</p>', '    </section>', '  );', '}', '', RP_ED + name + ';'];
const MAIN22 = ["import { StrictMode }" + F22 + "'react'", "import { createRoot }" + F22 + "'react-dom/client'", 'import { BrowserRouter }' + F22 + '"react-router";', "import App" + F22 + "'./App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <BrowserRouter>', '      <App />', '    </BrowserRouter>', '  </StrictMode>,', ')'];
const FILES22 = (pk) => ({ 'main.jsx': MAIN22, 'pages/Home.jsx': PG22('Home', pk(P22.home), pk(P22.homeP)), 'pages/Shop.jsx': PG22('Shop', pk(P22.shop), pk(P22.shopP)), 'pages/Profile.jsx': PG22('Profile', pk(P22.profile), pk(P22.profP)), 'pages/About.jsx': PG22('About', pk(P22.about), pk(P22.aboutP)) });
const IMP22 = (names, pages) => ['import { ' + names + ' }' + F22 + '"react-router";'].concat(pages.map((p) => 'import ' + p + F22 + '"./pages/' + p + '";'));
const APP22 = (imps, menu, routes) => imps.concat(['', 'function App() {', '  return (', '    <div className="app">', '      <h1>Kodi Run</h1>'], menu.length ? ['      <nav>'].concat(menu.map((x) => '        ' + x), ['      </nav>']) : [], ['      <Routes>'], routes.map((x) => '        ' + x), ['      </Routes>', '    </div>', '  );', '}', '', RP_ED + 'App;']).join('\n');
const RT22 = (path, el) => '<Route path=' + path + ' element=' + el + ' />';
const pageH2 = (R) => R.texts('h2')[0] || '';

const PR = {
  file: 'App.jsx',
  pkgs: ['react-router'],
  next: L3("React Router: 2-qism", 'React Router — часть 2', 'React Router, part 2'),
  tabs: [
    { ico: 'doc', c: '#7C5CFA', name: L3("element", 'element', 'element') },
    { ico: 'globe', c: '#F59E0B', name: L3("path", 'path', 'path') },
    { ico: 'key', c: '#0FA38E', name: L3("Tuzatish", 'Починка', 'Fix') },
    { ico: 'heart', c: '#FA4F28', name: L3("Men haqimda", 'Обо мне', 'About me') }
  ],
  hook: { code: () => APP22(IMP22('Routes, Route', ['Home', 'Shop']), [], [RT22('"/"', '{<Home />}')]).split('\n'), files: FILES22, acts: ['U:/shop'], addr: true, okHook: true },
  own: (pk) => ({ files: FILES22(pk), show: ['pages/About.jsx'], pre: IMP22('Routes, Route, Link', ['Home', 'Shop']), post: ['', RP_ED + 'App;'], acts: ['U:/about'], addr: true }),
  ownDefault: (pk) => ['import About' + F22 + '"./pages/About";', '', 'function App() {', '  return (', '    <div className="app">', '      <nav>', '        <Link to="/">' + pk(P22.home) + '</Link>', '        <Link to="/shop">' + pk(P22.shop) + '</Link>', '        <Link to="/about">' + pk(P22.about) + '</Link>', '      </nav>', '      <Routes>', '        ' + RT22('"/"', '{<Home />}'), '        ' + RT22('"/shop"', '{<Shop />}'), '        ' + RT22('"/about"', '{<About />}'), '      </Routes>', '    </div>', '  );', '}'].join('\n'),
  tasks: [
    // З1 · element={<Shop />}.
    (pk) => {
      const code = (v) => APP22(IMP22('Routes, Route', ['Home', 'Shop']), [], [RT22('"/"', '{<Home />}'), RT22('"/shop"', '{' + v + '}')]);
      return rpTask(1, {
        kind: 'slot-route-element', files: FILES22(pk), addr: true, code0: code(''), answer: code('<Shop />'), ph: L3("teg", 'тег', 'tag'), acts: ['U:/shop'],
        goal: (R) => (R.clean && pageH2(R) === pk(P22.shop) ? null : false),
        why: (R) => (R.ok && R.p('Shop') && !pageH2(R) ? C.t1.str : R.w('Functions are not valid') ? C.t1.fn : null),
        probe: [['Shop', 'fn'], ['"Shop"', 'str'], ['<shop />', 'FB.lowerTag']],
        sample: [RT22('"/shop"', '{<Shop />}')],
        drill: (() => {
          const dc = (v) => APP22(IMP22('Routes, Route', ['Home', 'Shop']), [], [RT22('"/"', '{' + v + '}'), RT22('"/shop"', '{<Shop />}')]);
          return { code0: dc(''), answer: dc('<Home />'), acts: [], goal: (R) => (R.clean && pageH2(R) === pk(P22.home) ? null : C.t1.drillNo) };
        })()
      });
    },
    // З2 · path="/profile".
    (pk) => {
      const code = (v) => APP22(IMP22('Routes, Route', ['Home', 'Shop', 'Profile']), [], [RT22('"/"', '{<Home />}'), RT22('"/shop"', '{<Shop />}'), RT22(v, '{<Profile />}')]);
      return rpTask(2, {
        kind: 'slot-route-path', files: FILES22(pk), addr: true, code0: code(''), answer: code('"/profile"'), ph: L3("manzil", 'адрес', 'address'), acts: ['U:/profile'],
        goal: (R) => (R.clean && pageH2(R) === pk(P22.profile) ? null : false),
        why: (R) => (R.ok && !pageH2(R) && R.w('No routes matched') ? C.t2.miss : null),
        probe: [['"/profil"', 'miss'], ['/profile', 'FB.overlay'], ['"profile"', null]],
        sample: [RT22('"/profile"', '{<Profile />}')],
        drill: (() => {
          const dc = (v) => APP22(IMP22('Routes, Route', ['Home', 'Shop']), [], [RT22('"/"', '{<Home />}'), v]);
          return { code0: dc(''), answer: dc(RT22('"/shop"', '{<Shop />}')), acts: ['U:/shop'], goal: (R) => (R.clean && pageH2(R) === pk(P22.shop) ? null : C.t2.drillNo) };
        })()
      });
    },
    // З3 · почини меню: <a href> и <Link href>.
    (pk) => {
      const b = (m1, m2) => APP22(IMP22('Routes, Route, Link', ['Home', 'Shop', 'Profile']), [m1, m2], [RT22('"/"', '{<Home />}'), RT22('"/shop"', '{<Shop />}'), RT22('"/profile"', '{<Profile />}')]);
      const a1 = '<a href="/shop">' + pk(P22.shop) + '</a>', l1 = '<Link to="/shop">' + pk(P22.shop) + '</Link>';
      const a2 = '<Link href="/profile">' + pk(P22.profile) + '</Link>', l2 = '<Link to="/profile">' + pk(P22.profile) + '</Link>';
      const acts = ['K:' + pk(P22.shop), 'K:' + pk(P22.profile)];
      return rpTask(3, {
        kind: 'fix-links', show0: true, files: FILES22(pk), addr: true, acts, code0: b(a1, a2), answer: b(l1, l2),
        goal: (R) => (R.clean && !R.reloads && pageH2(R) === pk(P22.profile) && pageH2(R.act(['K:' + pk(P22.shop)])) === pk(P22.shop) ? null : false),
        why: (R) => (R.ok && R.reloads ? C.t3.reload : R.ok && /<Link\s+href=/.test(R.code) ? C.t3.href : null),
        probe: [[b(a1, l2), 'reload'], [b(l1, a2), 'href']],
        sample: [l1, l2],
        drill: (() => {
          const d = (x) => APP22(IMP22('Routes, Route, Link', ['Home', 'Shop']), [x], [RT22('"/"', '{<Home />}'), RT22('"/shop"', '{<Shop />}')]);
          return { show0: true, acts: ['K:' + pk(P22.shop)], code0: d('<Link to="shop.html">' + pk(P22.shop) + '</Link>'), answer: d(l1), goal: (R) => (R.clean && pageH2(R) === pk(P22.shop) ? null : C.t3.drillNo) };
        })()
      });
    },
    // З4 · своё меню из трёх Link и трёх Route со страницей «Men haqimda».
    (pk, store) => {
      const own = PR.own(pk);
      const go = (R, k) => R.act(['K:' + pk(P22[k])]);
      return rpTask(4, {
        kind: 'own-router', big: true, files: own.files, show: own.show, addr: true, pre: own.pre, post: own.post, code0: '', answer: PR.ownDefault(pk), acts: own.acts,
        list: [
          { t: L3("/about manzilida Men haqimda", 'по адресу /about — «Обо мне»', '/about shows About me'), ok: (R) => R.ok && pageH2(R) === pk(P22.about) },
          { t: L3("uchta Link menyu", 'меню из трёх Link', 'a menu of three Links'), ok: (R) => R.ok && R.n('a') >= 3 && /data-discover/.test(R.html) },
          { t: L3("ssylkalar qayta yuklamaydi", 'ссылки не перезагружают', 'the links don’t reload'), ok: (R) => R.ok && ['home', 'shop', 'about'].every((k) => !go(R.act(['U:/']), k).reloads && pageH2(go(R.act(['U:/']), k)) === pk(P22[k])) },
          { t: L3("konsol toza", 'консоль чистая', 'the console is clean'), ok: (R) => R.clean }
        ],
        goal: (R) => {
          if (!R.ok) return false;
          if (pageH2(R) !== pk(P22.about)) return /About/.test(R.code) ? C.t4.route : C.t4.imp;
          if (pageH2(R.act(['U:/'])) !== pk(P22.home)) return C.t4.home;
          for (const k of ['home', 'shop', 'about']) {
            const G = go(R.act(['U:/']), k);
            if (G.miss.length) return C.t4.menu;
            if (G.reloads) return C.t4.reload;
            if (pageH2(G) !== pk(P22[k])) return C.t4.link;
          }
          return R.clean ? null : false;
        },
        probe: [[PR.ownDefault(pk).replace(/\n.*Route path="\/about".*/, ''), 'route'], [PR.ownDefault(pk).replace('<Link to="/about">' + pk(P22.about) + '</Link>', '<a href="/about">' + pk(P22.about) + '</a>'), 'reload'],
          [PR.ownDefault(pk).replace(/\n.*Link to="\/shop".*/, ''), 'menu']],
        sample: ['import About' + F22 + '"./pages/About";', '', 'function App() {', '  return (', '    <div className="app">', '      <nav>', '        <Link to="/">…</Link>', '        <Link to="/shop">…</Link>', '        <Link to="/about">…</Link>', '      </nav>', '      <Routes>', '        ' + RT22('"/"', '{<Home />}'), '        ' + RT22('"/shop"', '{<Shop />}'), '        ' + RT22('"/about"', '{<About />}'), '      </Routes>', '    </div>', '  );', '}'],
        onSolved: (st) => store.set('myCode', st.code.replace(/\s+$/, ''))
      });
    }
  ]
};

const C = {
  s1: {
    eyebrow: L3("React Router", 'React Router', 'React Router'),
    say: L3("Salom! react-router o'rnatildi, main.jsx'da BrowserRouter bor. pages papkasida Shop.jsx faylini yaratdim. Demak, localhost slash shop o'zi ochiladi! Ishga tushiring, oyna manzilni yozadi.",
      'Привет! react-router поставлен, в main.jsx есть BrowserRouter. Я создал в папке pages файл Shop.jsx. Значит, localhost косая черта shop откроется сам! Запусти, окно наберёт адрес.',
      'Hi! react-router is installed, and main.jsx has BrowserRouter. I created Shop.jsx in the pages folder. So localhost slash shop will open by itself! Run it, the window will type the address.'),
    broke: L3("Faqat sarlavha, do'kon yo'q, konsolda No routes matched!", 'Только заголовок, лавки нет, в консоли No routes matched!', 'Only the heading, no shop, and the console says No routes matched!'),
    done: L3("Tushundim: fayl o'zi sahifa bo'lmaydi. Har bir manzil uchun Route kerak: path manzil, element esa ko'rsatiladigan komponent. Sahifalar orasida esa Link bilan yuramiz. To'rtta topshiriq bor.",
      'Понял: файл сам по себе страницей не становится. Для каждого адреса нужен Route: path — адрес, element — компонент, который показать. А между страницами ходят через Link. Впереди четыре задания.',
      'Got it: a file doesn’t become a page by itself. Each address needs a Route: path is the address, element is the component to show. And you move between pages with Link. Four tasks ahead.'),
    ask: L3("«Ishga tushirish»ni bosing", 'Нажми «Запустить»', 'Tap “Run”'),
    askDone: L3("Manzillarni Route bilan ulaymiz", 'Связываем адреса через Route', 'Let’s connect addresses with Route')
  },
  t1: {
    eyebrow: L3("element", 'element', 'element'),
    say: L3("Ketdik! slash shop uchun Route bor, lekin element bo'sh. Ramkaga do'kon sahifasining komponentini bering. Oyna slash shop'ni ochadi.",
      'Поехали! Route для косая черта shop есть, но element пустой. Дай в рамке компонент страницы лавки. Окно откроет косая черта shop.',
      'Off we go! There’s a Route for slash shop, but element is empty. Give it the shop page component in the box. The window opens slash shop.'),
    ask: L3("element'ga komponentni yozing", 'Впиши компонент в element', 'Type the component in element'),
    ok: L3("Mana shunday! Do'kon ochildi!", 'Именно так! Лавка открылась!', 'Just like that! The shop opened!'),
    hints: [
      L3("element'ga komponent teg bo'lib beriladi.", 'element получает компонент в виде тега.', 'element gets the component as a tag.'),
      L3("Shop, burchak qavslarda, qiya chiziq bilan.", 'Shop в угловых скобках, с косой чертой.', 'Shop in angle brackets, with a slash.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    fn: L3("Sahifa bo'sh, konsolda ogohlantirish: funksiyaning nomi berildi. Uni teg qilib yozing.", 'Страница пустая, в консоли предупреждение: передано имя функции. Напиши его тегом.', 'The page is empty with a warning: you passed the function name. Write it as a tag.'),
    str: L3("Sahifada Shop so'zi chiqdi: qo'shtirnoqda bu oddiy matn. Teg qilib yozing.", 'На странице слово Shop: в кавычках это просто текст. Напиши тегом.', 'The page shows the word Shop: in quotes it’s plain text. Write it as a tag.'),
    drill: L3("bosh sahifa Route ida ham element'ni yozing", 'впиши element и в Route главной', 'fill element in the home Route too'),
    drillNo: L3("Hali emas: Home teg bo'lib.", 'Пока нет: Home тегом.', 'Not yet: Home as a tag.')
  },
  t2: {
    eyebrow: L3("path", 'path', 'path'),
    say: L3("Do'kon ochildi! Endi profil sahifasi uchun manzil yozing. Oyna slash profile'ni ochadi.",
      'Лавка открылась! Теперь впиши адрес для страницы профиля. Окно откроет косая черта profile.',
      'The shop opened! Now type the address for the profile page. The window opens slash profile.'),
    ask: L3("Profil manzilini yozing", 'Впиши адрес профиля', 'Type the profile address'),
    ok: L3("Ajoyib! Profil ochildi!", 'Класс! Профиль открылся!', 'Awesome! The profile opened!'),
    hints: [
      L3("Manzil qo'shtirnoqda, qiya chiziqdan boshlanadi.", 'Адрес в кавычках, начинается с косой черты.', 'The address is in quotes and starts with a slash.'),
      L3("Qo'shtirnoqda qiya chiziq va profile.", 'В кавычках косая черта и profile.', 'A slash and profile in quotes.'),
      L3("Namunada qator to'liq yozilgan.", 'В образце строка целиком.', 'The example shows the whole line.')
    ],
    miss: L3("Konsolda No routes matched: manzil oyna ochgan manzilga mos emas. Harflarni tekshiring.", 'В консоли No routes matched: адрес не совпал с тем, что открыло окно. Проверь буквы.', 'The console says No routes matched: the path doesn’t match the window’s address. Check the letters.'),
    drill: L3("do'kon Route'ini butun yozing", 'напиши Route лавки целиком', 'write the whole shop Route'),
    drillNo: L3("Hali emas: Route, path slash shop, element Shop tegi.", 'Пока нет: Route, path косая черта shop, element тег Shop.', 'Not yet: Route, path slash shop, element the Shop tag.')
  },
  t3: {
    eyebrow: L3("Tuzatish", 'Починка', 'Fix'),
    say: L3("Manzillar ishlayapti! Endi menyu: oyna do'kon va profil havolalarini bosadi. Lekin bittasi sahifani qayta yuklaydi, ikkinchisi ishlamaydi. Tuzating.",
      'Адреса работают! Теперь меню: окно нажмёт ссылки лавки и профиля. Но одна перезагружает страницу, а вторая не работает. Почини.',
      'The addresses work! Now the menu: the window clicks the shop and profile links. But one reloads the page and the other doesn’t work. Fix them.'),
    ask: L3("Menyuni tuzating", 'Почини меню', 'Fix the menu'),
    ok: L3("A'lo! Qayta yuklanmasdan o'tdik!", 'Супер! Переходим без перезагрузки!', 'Super! We move without reloading!'),
    hints: [
      L3("a tegi sahifani qayta yuklaydi. Link esa href emas, boshqa atribut oladi.", 'Тег a перезагружает страницу. А Link берёт не href, а другой атрибут.', 'An a tag reloads the page. And Link takes a different attribute, not href.'),
      L3("Ikkalasi ham Link, atributi to.", 'Обе — Link, атрибут to.', 'Both are Link with the to attribute.'),
      L3("Namunada ikkala qator.", 'В образце обе строки.', 'The example shows both lines.')
    ],
    href: L3("Profil havolasi ishlamadi: Link manzilni href'dan emas, to atributidan oladi.", 'Ссылка профиля не сработала: Link берёт адрес не из href, а из to.', 'The profile link didn’t work: Link takes the address from to, not href.'),
    reload: L3("Sahifa qayta yuklandi: a tegi brauzerni yangilaydi. Link ishlating.", 'Страница перезагрузилась: тег a обновляет браузер. Используй Link.', 'The page reloaded: an a tag refreshes the browser. Use Link.'),
    drill: L3("bu yerda manzil fayl nomi bilan yozilgan", 'здесь адрес записан именем файла', 'here the address is written as a file name'),
    drillNo: L3("Hali emas: to atributiga slash shop.", 'Пока нет: в to — косая черта shop.', 'Not yet: to gets slash shop.')
  },
  t4: {
    eyebrow: L3("Men haqimda", 'Обо мне', 'About me'),
    say: L3("Eng qizig'i qoldi! pages/About.jsx tayyor. App'ni yozing: About'ni import qiling, menyuda uchta Link: bosh sahifa, do'kon, men haqimda. Routes'da uchta Route. Oyna slash about'ni ochadi, keyin havolalarni bosadi.",
      'Осталось самое интересное! pages/About.jsx готов. Напиши App: импортируй About, в меню три Link: главная, лавка, обо мне. В Routes — три Route. Окно откроет косая черта about, потом нажмёт ссылки.',
      'The best part is left! pages/About.jsx is ready. Write App: import About, put three Links in the menu: home, shop, about me. Three Routes in Routes. The window opens slash about, then clicks the links.'),
    ask: L3("App'ni menyu bilan yozing", 'Напиши App с меню', 'Write App with the menu'),
    ok: L3("Ofarin! Saytingizda uchta sahifa!", 'Браво! На твоём сайте три страницы!', 'Bravo! Your site has three pages!'),
    hints: [
      L3("import About, keyin nav ichida uchta Link, Routes ichida uchta Route.", 'import About, потом три Link в nav и три Route в Routes.', 'import About, then three Links inside nav and three Routes inside Routes.'),
      L3("Havola yozuvlari: bosh sahifa, do'kon va men haqimda so'zlari. Manzillar: slash, slash shop, slash about.", 'Надписи ссылок — слова главной, лавки и «обо мне». Адреса: косая черта, косая черта shop, косая черта about.', 'Link labels: the home, shop and about me words. Addresses: slash, slash shop, slash about.'),
      L3("Namunani to'ldiring.", 'Дополни образец.', 'Fill in the example.')
    ],
    imp: L3("slash about'da Men haqimda yo'q: About'ni import qiling va Route qo'shing.", 'По /about нет «Обо мне»: импортируй About и добавь Route.', 'There’s no About me at /about: import About and add a Route.'),
    route: L3("slash about ochilmadi: About uchun Route qo'shing.", '/about не открылся: добавь Route для About.', '/about didn’t open: add a Route for About.'),
    home: L3("Bosh sahifa ochilmadi: slash uchun Route kerak.", 'Главная не открылась: нужен Route для косой черты.', 'The home page didn’t open: you need a Route for slash.'),
    menu: L3("Oyna havolani topmadi: yozuvlari bosh sahifa, do'kon va men haqimda so'zlari bo'lgan uchta Link kerak.", 'Окно не нашло ссылку: нужны три Link с надписями главной, лавки и «обо мне».', 'The window couldn’t find a link: you need three Links labelled home, shop and about me.'),
    reload: L3("Havola sahifani qayta yukladi: a emas, Link ishlating.", 'Ссылка перезагрузила страницу: используй Link, а не a.', 'A link reloaded the page: use Link, not a.'),
    link: L3("Havola boshqa sahifani ochdi: to manzilini tekshiring.", 'Ссылка открыла не ту страницу: проверь адрес в to.', 'A link opened the wrong page: check the to address.')
  },
  fin: {
    eyebrow: L3("Xulosa", 'Вывод', 'Summary'),
    say: [
      { k: null, text: L3("Saytingiz ko'p sahifali!", 'Твой сайт многостраничный!', 'Your site has many pages!') },
      { k: 'a', text: L3("HTML fayl bitta, sahifalarni Router almashtiradi.", 'HTML-файл один, страницы меняет Router.', 'There’s one HTML file; Router swaps the pages.') },
      { k: 'b', text: L3("Route: path manzil, element komponent.", 'Route: path — адрес, element — компонент.', 'Route: path is the address, element the component.') },
      { k: 'c', text: L3("Link qayta yuklamasdan o'tkazadi.", 'Link переводит без перезагрузки.', 'Link moves without reloading.') },
      { k: null, text: L3("Keyingi darsda har qahramonga o'z sahifasini beramiz. Ko'rishguncha!", 'На следующем уроке дадим каждому герою свою страницу. До встречи!', 'Next lesson we’ll give each hero their own page. See you!') }
    ],
    roles: {
      a: L3("BrowserRouter", 'BrowserRouter', 'BrowserRouter'),
      b: L3("<Route path element />", '<Route path element />', '<Route path element />'),
      c: L3("<Link to>", '<Link to>', '<Link to>')
    },
    ask: L3("Ish tayyor! «Amaliyotni tugatish»ni bosing", 'Работа готова! Нажми «Завершить практику»', 'Work is ready! Tap “Finish the practice”')
  }
};
