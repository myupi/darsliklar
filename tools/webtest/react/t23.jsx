// ТЕСТЫ К ТЕМЕ 23 «React Router — часть 2» (урок 22 курса React, 19.12.2026) — 5 вопросов.
// Тема: path="/hero/:id" и const { id } = useParams(); параметр адреса всегда текст — id: 5 числом не найдётся;
// path="*" ловит все остальные адреса (404); NavLink сам получает class="active"; ссылки в map — шаблонная строка
// `/hero/${hero.id}`. Верные ответы: C, B, A, D, C. Проверка — движок курса (reactcheck.mjs 23).
const SLUG = 'router-2';
const F = 'fr' + 'om';
const MAIN = ['import { StrictMode } ' + F + " 'react'", 'import { createRoot } ' + F + " 'react-dom/client'", 'import { BrowserRouter } ' + F + ' "react-router";', 'import App ' + F + " './App.jsx'", '', "createRoot(document.getElementById('root')).render(", '  <StrictMode>', '    <BrowserRouter>', '      <App />', '    </BrowserRouter>', '  </StrictMode>,', ')'].join('\n');
const FS = (app) => ({ 'main.jsx': MAIN, 'App.jsx': app });
const PK = ['react-router'];
const IMP = (x) => 'import { ' + x + ' } ' + F + ' "react-router";\n\n';
const APPR = (tags, routes) => 'function App() {\n  return (\n    <div>\n' + tags.map((t) => '      ' + t).join('\n') + (tags.length ? '\n' : '') + '      <Routes>\n' + routes.map((r) => '        ' + r).join('\n') + '\n      </Routes>\n    </div>\n  );\n}\n\nexport default App;';
const QS = [
  { id: 'react-22t1', target: 'react-22', ptype: 'React', tag: 'params', correct: 2, mono: true, pkgs: PK, loc: '/hero/robo',
    files: FS(IMP('Routes, Route, useParams') + 'function HeroPage() {\n  const ___ = useParams();\n  return <h2>Qahramon: {id}</h2>;\n}\n\n' + APPR([], ['<Route path="/hero/:id" element={<HeroPage />} />'])), show: 'App.jsx', hl: ['const ___ = useParams();'], page: 'none',
    chk: { mode: 'fill', want: 'p~Qahramon: robo & noerr' },
    opts: ['id', '[ id ]', '{ id }', '{ name }'],
    uz: { ctx: "Manzil /hero/robo, Route'da esa :id bor.", q: "Sahifada Qahramon: robo chiqishi uchun useParams'dan nima olinadi?",
      ok: "To'g'ri! useParams obyekt qaytaradi, unda :id'ning qiymati id xususiyatida turadi. Jingalak qavs uni obyektdan ajratib oladi.", hint: "useParams massiv qaytaradimi yoki obyekt? Route'dagi parametr qanday nomlangan?", alt: "Chap tomoni bo'sh useParams qatori" },
    ru: { ctx: 'Адрес /hero/robo, а в Route стоит :id.', q: 'Что взять из useParams, чтобы на странице вышло Герой: robo?',
      ok: 'Верно! useParams возвращает объект, значение :id лежит в свойстве id. Фигурные скобки достают его из объекта.', hint: 'useParams возвращает массив или объект? Как назван параметр в Route?', alt: 'Строка useParams с пустой левой частью' },
    en: { ctx: 'The address is /hero/robo, and the Route has :id.', q: 'What do you take from useParams so the page shows Hero: robo?',
      ok: 'Right! useParams returns an object, and the value of :id is in its id property. The curly brackets take it out of the object.', hint: 'Does useParams return an array or an object? What is the parameter called in the Route?', alt: 'A useParams line with an empty left side' } },
  { id: 'react-22t2', target: 'react-22', ptype: 'React', tag: 'text-id', correct: 1, pkgs: PK, loc: '/hero/5',
    files: FS(IMP('Routes, Route, useParams') + 'const heroes = [{ id: 5, name: "Zap" }];\n\nfunction HeroPage() {\n  const { id } = useParams();\n  const hero = heroes.find((h) => h.id === id);\n  if (!hero) {\n    return <h2>Qahramon topilmadi</h2>;\n  }\n  return <h2>{hero.name}</h2>;\n}\n\n' + APPR([], ['<Route path="/hero/:id" element={<HeroPage />} />'])), show: 'App.jsx', hl: ['id: 5', 'h.id === id'], page: 'hide',
    chk: { mode: 'map', map: ['p~Zap', 'p~Qahramon topilmadi & noerr', 'white', 'p~5'] },
    uz: { ctx: "Massivda id: 5 son bilan yozilgan. Manzil /hero/5 ochildi.", q: "/hero/5 manzilida nima chiqadi?",
      opts: ["Zap sahifasi ochiladi", 'Qahramon topilmadi', "Oq ekran, sahifa ko'rinmaydi", '5'],
      ok: "Ha! Manzildagi parametr doim matn: id bu \"5\". Massivda esa 5 son. === ularni teng demaydi, find hech kimni topmaydi.", hint: "useParams'dan kelgan id son yoki matn? === son bilan matnni teng deydimi?", alt: "Son id va matn parametr" },
    ru: { ctx: 'В массиве id: 5 записан числом. Открыли адрес /hero/5.', q: 'Что выйдет по адресу /hero/5?',
      opts: ["Откроется страница Zap", 'Герой не найден', "Белый экран, страницы не видно", '5'],
      ok: 'Да! Параметр адреса всегда текст: id — это "5". А в массиве 5 — число. === не считает их равными, find никого не находит.', hint: 'id из useParams — число или текст? Считает ли === число и текст равными?', alt: 'Числовой id и текстовый параметр' },
    en: { ctx: 'The array has id: 5 as a number. The address /hero/5 was opened.', q: 'What shows at /hero/5?',
      opts: ["The Zap page opens", 'Hero not found', "A white screen, no page at all", '5'],
      ok: 'Yes! An address parameter is always text: id is "5". In the array, 5 is a number. === doesn’t call them equal, so find finds no one.', hint: 'Is the id from useParams a number or text? Does === call a number and text equal?', alt: 'A number id and a text parameter' } },
  { id: 'react-22t3', target: 'react-22', ptype: 'React', tag: 'star', correct: 0, mono: true, pkgs: PK, loc: '/abc',
    files: FS(IMP('Routes, Route') + 'function Home() {\n  return <h2>Bosh sahifa</h2>;\n}\n\nfunction NotFound() {\n  return <h2>Sahifa topilmadi</h2>;\n}\n\n' + APPR([], ['<Route path="/" element={<Home />} />', '<Route path=___ element={<NotFound />} />'])), show: 'App.jsx', hl: ['path=___'], page: 'none',
    chk: { mode: 'fill', want: 'p~Sahifa topilmadi & noerr' },
    opts: ['"*"', '"/404"', '"/"', '"all"'],
    uz: { ctx: "Mavjud bo'lmagan /abc manzili ochildi.", q: "/abc'da Sahifa topilmadi chiqishi uchun path qanday yoziladi?",
      ok: "Topdingiz! Yulduzcha qolgan hamma manzilni ushlaydi. Boshqa Route mos kelmasa, NotFound chiziladi.", hint: "Qaysi path istalgan manzilga mos keladi? 404 raqami manzilda o'zi paydo bo'ladimi?", alt: "path'i bo'sh NotFound Route'i" },
    ru: { ctx: 'Открыли несуществующий адрес /abc.', q: 'Каким должен быть path, чтобы на /abc вышло «Страница не найдена»?',
      ok: 'Точно! Звёздочка ловит все остальные адреса. Если другие Route не подошли, рисуется NotFound.', hint: 'Какой path подходит к любому адресу? Появляется ли число 404 в адресе само?', alt: 'Route NotFound с пустым path' },
    en: { ctx: 'The non-existent address /abc was opened.', q: 'What should path be so /abc shows “Page not found”?',
      ok: 'Exactly! The star catches every other address. When no other Route fits, NotFound is drawn.', hint: 'Which path fits any address? Does the number 404 appear in the address by itself?', alt: 'A NotFound Route with an empty path' } },
  { id: 'react-22t4', target: 'react-22', ptype: 'React', tag: 'navlink', correct: 3, pkgs: PK, loc: '/shop',
    files: Object.assign(FS(IMP('Routes, Route, NavLink') + 'import "./App.css";\n\nfunction Home() {\n  return <h2>Kodi Run</h2>;\n}\n\nfunction Shop() {\n  return <h2>Qilich</h2>;\n}\n\n' + APPR(['<NavLink to="/">Bosh sahifa</NavLink>', '<NavLink to="/shop">Do\'kon</NavLink>'], ['<Route path="/" element={<Home />} />', '<Route path="/shop" element={<Shop />} />'])), { 'App.css': '.active {\n  color: #FA4F28;\n  font-weight: bold;\n}' }), show: 'App.jsx', hl: ['<NavLink to="/shop">'], page: 'hide',
    chk: { mode: 'map', map: ['h~class="active" href="/"', 'h~class="active" href="/" & h~class="active" href="/shop"', 'h!~class="active"', 'h~class="active" href="/shop" & h!~class="active" href="/"'] },
    uz: { ctx: "Menyu NavLink bilan qilingan. Manzil /shop.", q: "/shop'da qaysi havola active class'ini oladi?",
      opts: ['Bosh sahifa', 'Ikkalasi ham', 'Hech qaysi', "Do'kon"],
      ok: "Aynan! NavLink manzilga mos kelganda o'zi class=\"active\" oladi. /shop'da bu Do'kon. App.css'dagi .active uni ajratib ko'rsatadi.", hint: "Hozirgi manzil qaysi havolaning to'siga teng?", alt: "NavLink bilan menyu" },
    ru: { ctx: 'Меню сделано через NavLink. Адрес /shop.', q: 'Какая ссылка получает class active на /shop?',
      opts: ['Главная', 'Обе', 'Ни одна', 'Магазин'],
      ok: 'Именно! NavLink сам получает class="active", когда совпадает с адресом. На /shop это «Магазин». .active в App.css её выделяет.', hint: 'С to какой ссылки совпадает текущий адрес?', alt: 'Меню через NavLink' },
    en: { ctx: 'The menu uses NavLink. The address is /shop.', q: 'Which link gets the active class at /shop?',
      opts: ['Home', 'Both', 'Neither', 'Shop'],
      ok: 'That’s it! NavLink gets class="active" by itself when it matches the address: at /shop it’s Shop. App.css highlights .active.', hint: 'Which link’s to equals the current address?', alt: 'A menu made with NavLink' } },
  { id: 'react-22t5', target: 'react-22', ptype: 'React', tag: 'template-link', correct: 2, mono: true, pkgs: PK, acts: ['K:Zap'],
    files: FS(IMP('Routes, Route, Link, useParams') + 'const heroes = [{ id: "kodi", name: "Kodi" }, { id: "zap", name: "Zap" }];\n\nfunction HeroPage() {\n  const { id } = useParams();\n  return <h2>Qahramon: {id}</h2>;\n}\n\n' + APPR(['{heroes.map((hero) => <Link key={hero.id} to={___}>{hero.name}</Link>)}'], ['<Route path="/hero/:id" element={<HeroPage />} />'])), show: 'App.jsx', hl: ['to={___}'], page: 'none',
    chk: { mode: 'fill', want: 'p~Qahramon: zap' },
    opts: ['"/hero/${hero.id}"', '"/hero/hero.id"', '`/hero/${hero.id}`', '`/hero/{hero.id}`'],
    uz: { ctx: "Har bir qahramon uchun havola map bilan yasaladi. Zap bosildi.", q: "Zap bosilganda /hero/zap ochilishi uchun to'ga nima yoziladi?",
      ok: "Qoyil! Teskari qo'shtirnoq va ${ } qiymatni matn ichiga qo'yadi: /hero/zap. Oddiy qo'shtirnoqda ${ } shunchaki belgilar bo'lib qoladi.", hint: "Qaysi qo'shtirnoq ${ } ichini hisoblaydi? Dollar belgisi kerakmi?", alt: "to'si bo'sh havolalar" },
    ru: { ctx: 'Ссылки на героев делает map. Нажали Zap.', q: 'Что написать в to, чтобы по Zap открылся /hero/zap?',
      ok: 'Здорово! Обратные кавычки и ${ } вставляют значение в текст: /hero/zap. В обычных кавычках ${ } остаётся просто знаками.', hint: 'Какие кавычки считают то, что внутри ${ }? Нужен ли знак доллара?', alt: 'Ссылки с пустым to' },
    en: { ctx: 'map makes a link for every hero. Zap was clicked.', q: 'What goes in to so clicking Zap opens /hero/zap?',
      ok: 'Great! Backticks and ${ } put the value into the text: /hero/zap. In plain quotes ${ } stays as just characters.', hint: 'Which quotes work out what’s inside ${ }? Is the dollar sign needed?', alt: 'Links with an empty to' } }
];
