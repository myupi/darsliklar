// ТЕСТЫ К ТЕМЕ 22 «React Router — часть 1» (урок 21 курса React, 19.12.2026) — 5 вопросов.
// Тема: пакет react-router; в main.jsx — BrowserRouter; Route выбирает страницу по адресу (path и element={<Shop />});
// Link меняет адрес без перезагрузки, <a href> — открывает страницу заново (состояние с начала); адреса без Route —
// пусто и предупреждение. Верные ответы: B, A, D, C, A. Проверка — движок курса (reactcheck.mjs 22).
const SLUG = 'router-1';
const F = 'fr' + 'om';
const MAIN = ['import { StrictMode } ' + F + " 'react'", 'import { createRoot } ' + F + " 'react-dom/client'", 'import { BrowserRouter } ' + F + ' "react-router";', 'import App ' + F + " './App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <BrowserRouter>', '      <App />', '    </BrowserRouter>', '  </StrictMode>,', ')'].join('\n');
const PAGES = 'function Home() {\n  return <h2>Bosh sahifa</h2>;\n}\n\nfunction Shop() {\n  return <h2>Do\'kon</h2>;\n}\n\n';
const APP = (imp, top, routes) => 'import { ' + imp + ' } ' + F + ' "react-router";\n\n' + PAGES + 'function App() {\n' + (top.decl ? '  ' + top.decl + '\n\n' : '') + '  return (\n    <div>\n' + (top.tags || []).map((t) => '      ' + t).join('\n') + (top.tags ? '\n' : '') + '      <Routes>\n' + routes.map((r) => '        ' + r).join('\n') + '\n      </Routes>\n    </div>\n  );\n}\n\nexport default App;';
const R2 = ['<Route path="/" element={<Home />} />', '<Route path="/shop" element={<Shop />} />'];
const FS = (app) => ({ 'main.jsx': MAIN, 'App.jsx': app });
const PK = ['react-router'];
const PR = '~/Desktop/kodi-run $ ';
const QS = [
  { id: 'react-21t1', target: 'react-21', ptype: 'React', tag: 'route', correct: 1, pkgs: PK, loc: '/shop',
    files: FS(APP('Routes, Route', { tags: ['<h1>Kodi Run</h1>'] }, R2)), show: 'App.jsx', hl: ['path="/shop"'], page: 'hide',
    chk: { mode: 'map', map: ["p~Bosh sahifa & p!~Do'kon", "p~Do'kon & p!~Bosh sahifa", "p~Bosh sahifa & p~Do'kon", 'white'] },
    uz: { ctx: "Brauzerda localhost:5173/shop manzili ochildi.", q: "/shop manzilida Kodi Run ostida qaysi sahifa chiqadi?",
      opts: ['Bosh sahifa', "Do'kon", 'Ikkalasi ham', 'Oq ekran'],
      ok: "To'g'ri! Routes manzilni path'lar bilan solishtiradi va mos keladigan Route'ning element'ini chizadi: /shop uchun Shop.", hint: "Qaysi Route'ning path'i manzilga teng? U qaysi element'ni ko'rsatadi?", alt: "Ikki Route'li App" },
    ru: { ctx: 'В браузере открыт адрес localhost:5173/shop.', q: 'Какая страница выйдет под Kodi Run по адресу /shop?',
      opts: ['Главная', 'Магазин', 'Обе сразу', 'Белый экран'],
      ok: 'Верно! Routes сравнивает адрес с path и рисует element подходящего Route: для /shop это Shop.', hint: 'У какого Route path совпадает с адресом? Какой element он показывает?', alt: 'App с двумя Route' },
    en: { ctx: 'The address localhost:5173/shop is open in the browser.', q: 'Which page shows under Kodi Run at /shop?',
      opts: ['The home page', 'The shop', 'Both at once', 'A white screen'],
      ok: 'Right! Routes compares the address with each path and draws the matching Route’s element: Shop for /shop.', hint: 'Which Route has a path equal to the address? Which element does it show?', alt: 'App with two Routes' } },
  { id: 'react-21t2', target: 'react-21', ptype: 'React', tag: 'element', correct: 0, mono: true, pkgs: PK, loc: '/shop',
    files: FS(APP('Routes, Route', { tags: ['<h1>Kodi Run</h1>'] }, ['<Route path="/" element={<Home />} />', '<Route path="/shop" element={___} />'])), show: 'App.jsx', hl: ['element={___}'], page: 'none',
    chk: { mode: 'fill', want: "n:h2=1 & p~Do'kon & noerr" },
    opts: ['<Shop />', 'Shop', '"Shop"', '<shop />'],
    uz: { ctx: "/shop manzilida do'kon sahifasi chiqishi kerak.", q: "Ikkinchi Route'ning element'iga nima yoziladi?",
      ok: "Ha! element'ga komponentning tegi beriladi: <Shop />. Faqat nomi bo'lsa, React funksiyani chiza olmaydi va ogohlantiradi.", hint: "element komponentning nomini kutadimi yoki tegini? Komponent nomi qaysi harf bilan boshlanadi?", alt: "element'i bo'sh Route" },
    ru: { ctx: 'По адресу /shop должна выйти страница магазина.', q: 'Что написать в element второго Route?',
      ok: 'Да! В element дают тег компонента: <Shop />. Если дать только имя, React не может нарисовать функцию и предупреждает.', hint: 'element ждёт имя компонента или его тег? С какой буквы начинается имя компонента?', alt: 'Route с пустым element' },
    en: { ctx: 'The shop page should show at /shop.', q: 'What goes in the second Route’s element?',
      ok: 'Yes! element gets the component’s tag: <Shop />. With just the name, React can’t draw a function and warns.', hint: 'Does element expect the component’s name or its tag? Which letter does a component name start with?', alt: 'A Route with an empty element' } },
  { id: 'react-21t3', target: 'react-21', ptype: 'React', tag: 'a-href', correct: 3, pkgs: PK,
    files: { 'main.jsx': MAIN, 'App.jsx': 'import { useState } ' + F + ' "react";\n' + APP('Routes, Route', { decl: 'const [coins, setCoins] = useState(100);', tags: ['<p>Tanga: {coins}</p>', '<button onClick={() => setCoins(coins + 20)}>+20</button>', '<a href="/shop">Do\'kon</a>'] }, R2) }, show: 'App.jsx', hl: ['<a href="/shop">'], acts: ['B:+20', "K:Do'kon"], page: 'hide',
    chk: { mode: 'map', map: ['p~Tanga: 120', 'p~Tanga: 140', 'white', 'p~Tanga: 100 & r=1'] },
    opts: ['Tanga: 120', 'Tanga: 140', 'Oq ekran', 'Tanga: 100'],
    uz: { ctx: "Menyu Link bilan emas, oddiy <a href> bilan. +20 bosildi (120), keyin Do'kon havolasi.", q: "Do'kon havolasi bosilgandan keyin tanga qatorida nima turadi?",
      opts: ['Tanga: 120', 'Tanga: 140', 'Oq ekran', 'Tanga: 100'],
      ok: 'Topdingiz! <a href> sahifani qayta ochadi: holat yana 100. Link esa manzilni almashtiradi, holat joyida qoladi.', hint: "<a href> bosilganda brauzer sahifani qayta yuklaydimi? Holat bunda nima bo'ladi?", alt: "a href bilan yasalgan menyu" },
    ru: { ctx: 'Меню сделано не через Link, а через обычный <a href>. Нажали +20 (120), потом ссылку «Магазин».', q: 'Что стоит в строке монет после нажатия на ссылку?',
      opts: ['Монеты: 120', 'Монеты: 140', 'Белый экран', 'Монеты: 100'],
      ok: 'Точно! <a href> открывает страницу заново: React начинает сначала, состояние снова 100. А Link меняет адрес, и состояние остаётся.', hint: 'Перезагружает ли браузер страницу при нажатии <a href>? Что тогда с состоянием?', alt: 'Меню через a href' },
    en: { ctx: 'The menu uses a plain <a href>, not Link. +20 was clicked (120), then the Shop link.', q: 'What is in the coins line after clicking the link?',
      opts: ['Coins: 120', 'Coins: 140', 'A white screen', 'Coins: 100'],
      ok: 'Exactly! <a href> opens the page again: React starts over and the state is 100 again. Link changes the address and the state stays.', hint: 'Does the browser reload the page on an <a href> click? What happens to the state then?', alt: 'A menu made with a href' } },
  { id: 'react-21t4', target: 'react-21', ptype: 'React', tag: 'no-match', correct: 2, pkgs: PK, loc: '/kontakt',
    files: FS(APP('Routes, Route', { tags: ['<h1>Kodi Run</h1>'] }, R2)), show: 'App.jsx', hl: ['<Routes>'], page: 'hide', con: 'hide',
    chk: { mode: 'map', map: ['p~Bosh sahifa', 'white', 'p=Kodi Run & w~No routes matched', 'ov'] },
    uz: { ctx: "Manzil satriga localhost:5173/kontakt yozildi. Bunday Route yo'q.", q: "/kontakt manzilida nima bo'ladi?",
      opts: ['Bosh sahifa chiqadi, konsol jim', 'Oq ekran va qizil yozuv', "Faqat Kodi Run va ogohlantirish", "Vite plashkasi, sahifa yo'q"],
      ok: 'Aynan! Routes mos path topmadi: sahifa chizilmaydi, React «No routes matched» deb ogohlantiradi. Shuning uchun 404 sahifasi kerak.', hint: "Routes /kontakt uchun Route topadimi? Topmasa, nimani chizadi?", alt: "Route'i yo'q manzil" },
    ru: { ctx: 'В адресной строке набрали localhost:5173/kontakt. Такого Route нет.', q: 'Что будет по адресу /kontakt?',
      opts: ['Выйдет главная, консоль молчит', 'Белый экран и красная строка', "Только Kodi Run и предупреждение", 'Плашка Vite вместо страницы'],
      ok: 'Именно! Routes не нашёл path: страница не рисуется, React предупреждает «No routes matched». Поэтому нужна страница 404.', hint: 'Найдёт ли Routes Route для /kontakt? Что он рисует, если не нашёл?', alt: 'Адрес без Route' },
    en: { ctx: 'localhost:5173/kontakt was typed in the address bar. There is no such Route.', q: 'What happens at /kontakt?',
      opts: ['The home page shows, a quiet console', 'A white screen and a red line', "Only Kodi Run and a warning", 'The Vite box instead of the page'],
      ok: 'That’s it! Routes found no matching path: no page is drawn, and React warns “No routes matched”. That’s why a 404 page is needed.', hint: 'Does Routes find a Route for /kontakt? What does it draw if it doesn’t?', alt: 'An address without a Route' } },
  { id: 'react-21t5', target: 'react-21', ptype: 'React', tag: 'install', correct: 0, mono: true,
    term: [PR + '___', '', 'added 3 packages, and audited 78 packages in 2s', '', 'found 0 vulnerabilities', PR],
    opts: ['npm install react-router', 'npm install router', 'npm create react-router', 'npm run react-router'],
    uz: { ctx: "Kodi saytida bir nechta sahifa bo'lishini xohlaydi. Buning uchun paket kerak.", q: "Sahifalar uchun paketni qaysi buyruq o'rnatadi?",
      ok: "Qoyil! Paket nomi react-router, o'rnatish esa npm install bilan. Eski misollarda react-router-dom ham uchraydi: bu uning eski nomi.", hint: "Paket o'rnatadigan buyruq qaysi edi? Paket nomida react so'zi bormi?", alt: "Terminal: paket o'rnatish" },
    ru: { ctx: 'Коди хочет, чтобы на сайте было несколько страниц. Для этого нужен пакет.', q: 'Какая команда ставит пакет для страниц?',
      ok: 'Здорово! Пакет называется react-router, ставят его через npm install. В старых примерах встречается react-router-dom — это его старое имя.', hint: 'Какая команда ставила пакеты? Есть ли в имени пакета слово react?', alt: 'Терминал: установка пакета' },
    en: { ctx: 'Kodi wants the site to have several pages. That needs a package.', q: 'Which command installs the package for pages?',
      ok: 'Great! The package is called react-router, and it’s installed with npm install. Older examples show react-router-dom: that’s its old name.', hint: 'Which command installed packages? Does the package name contain the word react?', alt: 'Terminal: installing a package' } }
];
