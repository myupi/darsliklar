// =============================================================================
// ТЕСТЫ К УРОКУ 13 «Navbar: строка меню» (часть 1 урока Bootstrap 7 «Navbar и Pagination», 30.11.2026) — 5 вопросов.
// Тема части: navbar, navbar-brand (название сайта), nav-link, md:navbar-expand (ссылки в ряд на широком экране;
// navbar-expand-lg — имя версии 5), ☰ и ящик drawer открывает только скрипт Bootstrap (строка script), тёмная строка —
// data-bs-theme="dark" (navbar-dark, bg-dark — имена версии 5), пример берётся с сайта: Components → Navbar.
// Номера страниц (pagination) — часть 2, здесь их нет.
// Вопросы 1 (navbar-brand), 2 (md:navbar-expand), 3 (☰ без script) и 4 (data-bs-theme) — прежние из l07.jsx (t1, t2, t3, t5),
// 5 (где на сайте пример строки меню) — новый.
// Верные ответы: C, A, D, C, B. Страница — честная (bs={BS_CSS}); скрипта нет — ящик закрыт. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'navbar-i-pagination';
const n13Name = (T) => T("Robot to'garagi", 'Кружок роботов', 'Robot club');
// Страница: строка меню кружка. О.navCls — class у nav, O.theme === false — без тёмной темы.
const n13Nav = (T, o) => {
  const O = o || {};
  const links = [T('Asosiy', 'Главная', 'Home'), T('Kurslar', 'Курсы', 'Courses'), T('Aloqa', 'Контакты', 'Contacts')];
  return `<nav class="${O.navCls || 'navbar md:navbar-expand bg-1'}"${O.theme === false ? '' : ' data-bs-theme="dark"'}>\n  <div class="container-fluid">\n    <a class="navbar-brand" href="#">${n13Name(T)}</a>\n`
    + `    <button class="btn-icon navbar-toggler" data-bs-toggle="drawer" data-bs-target="#menyu"><span class="navbar-toggler-icon"></span></button>\n`
    + `    <dialog class="drawer drawer-end" id="menyu">\n      <div class="drawer-body">\n        <ul class="nav navbar-nav">\n`
    + links.map((t, i) => `          <li class="nav-item"><a class="nav-link${i ? '' : ' active'}" href="#">${t}</a></li>`).join('\n')
    + `\n        </ul>\n      </div>\n    </dialog>\n  </div>\n</nav>`;
};
const QS = [
  { id: 'bootstrap-07q1t1', target: 'bootstrap-07q1', ptype: 'Bootstrap', tag: 'navbar-brand', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<nav class="navbar md:navbar-expand" data-bs-theme="dark">\n  <div class="container-fluid">\n    <a class="___" href="#">${n13Name(T)}</a>\n    <dialog class="drawer">…</dialog>\n  </div>\n</nav>`} html={n13Nav(T)} bs={BS_CSS} vw={800} mark={[3]} />; },
    uz: { ctx: "Sayt nomi menyu satrida logotipdek katta va qalin bo'lishi kerak.", q: "Sayt nomidagi bo'sh joyga qaysi class yoziladi?", opts: ['nav-link', 'brand', 'navbar-brand', 'navbar-logo'],
      ok: "Xuddi shunday! navbar-brand nomni kattaroq va qalinroq qiladi. nav-link esa oddiy havolalarga yoziladi.", hint: "So'z navbar bilan boshlanadi, keyin «brand» keladi, ya'ni nom degani.", alt: "Qora menyu satri: chapda sayt nomi, yonida havolalar" },
    ru: { ctx: 'Название сайта в строке меню должно быть крупным и жирным, как логотип.', q: 'Какой class пишется на пустое место у названия?', opts: ['nav-link', 'brand', 'navbar-brand', 'navbar-logo'],
      ok: 'Именно! navbar-brand делает название крупнее и жирнее. А nav-link пишут обычным ссылкам.', hint: 'Слово начинается с navbar, а потом «brand», то есть название.', alt: 'Тёмная строка меню: слева название, рядом ссылки' },
    en: { ctx: 'The site name in the menu bar should be big and bold, like a logo.', q: 'Which class goes in the empty spot on the name?', opts: ['nav-link', 'brand', 'navbar-brand', 'navbar-logo'],
      ok: 'Exactly! navbar-brand makes the name bigger and bolder. nav-link goes on the ordinary links.', hint: 'The word starts with navbar, then “brand”, meaning the name.', alt: 'A dark menu bar: the site name on the left, links next to it' } },
  { id: 'bootstrap-07q1t2', target: 'bootstrap-07q1', ptype: 'Bootstrap', tag: 'md:navbar-expand', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<nav class="navbar ___" data-bs-theme="dark">\n  <div class="container-fluid">\n    <a class="navbar-brand" href="#">…</a>\n    <button class="navbar-toggler">☰</button>\n    <dialog class="drawer">…</dialog>\n  </div></nav>`} html={n13Nav(T, { navCls: 'navbar bg-1' })} bs={BS_CSS} vw={800} mark={[1]} />; },
    uz: { ctx: "Keng ekranda ham havolalar o'rniga faqat ☰ tugmasi ko'rinyapti.", q: "Havolalar qatorga chiqishi uchun nima yoziladi?", opts: ['md:navbar-expand', 'navbar-expand-lg', 'md-navbar-expand', 'navbar-md'],
      ok: "To'g'ri! md:navbar-expand satr eni 768 pikseldan boshlab havolalarni qatorga qo'yadi. navbar-expand-lg esa eski misollarda uchraydi.", hint: "Oltinchi versiyada ekran o'lchami so'z oldidan, ikki nuqta bilan yoziladi.", alt: "Keng ekranda faqat ☰ tugmasi ko'rinayotgan menyu satri" },
    ru: { ctx: 'Даже на широком экране вместо ссылок видна только кнопка ☰.', q: 'Что написать, чтобы ссылки встали в ряд?', opts: ['md:navbar-expand', 'navbar-expand-lg', 'md-navbar-expand', 'navbar-md'],
      ok: 'Верно! md:navbar-expand ставит ссылки в ряд, когда строка меню шириной от 768 пикселей. А navbar-expand-lg — старое имя.', hint: 'В шестой версии размер экрана пишется перед словом, через двоеточие.', alt: 'Строка меню на широком экране: видна только кнопка ☰' },
    en: { ctx: 'Even on a wide screen only the ☰ button shows instead of the links.', q: 'What do you write so the links line up in a row?', opts: ['md:navbar-expand', 'navbar-expand-lg', 'md-navbar-expand', 'navbar-md'],
      ok: 'Right! md:navbar-expand puts the links in a row when the menu bar is 768 pixels wide or more. navbar-expand-lg is an old name.', hint: 'In version six the screen size goes before the word, with a colon.', alt: 'A menu bar on a wide screen showing only the ☰ button' } },
  { id: 'bootstrap-07q1t3', target: 'bootstrap-07q1', ptype: 'Bootstrap', tag: 'script', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis code={'<link href="…bootstrap.min.css" rel="stylesheet">\n<nav class="navbar md:navbar-expand">\n  <button class="navbar-toggler"\n    data-bs-toggle="drawer" data-bs-target="#menyu">☰</button>\n  <dialog class="drawer" id="menyu">…</dialog>\n</nav></body>'} html={n13Nav(T)} bs={BS_CSS} vw={360} mark={[6]} />; },
    uz: { ctx: "Telefonda ☰ tugmasi bosilsa ham, havolalar qutisi chiqmayapti. Sahifaning o'zi esa chiroyli.", q: "Nimaga ☰ ishlamayapti?", opts: ["head ichida link qatori yo'q", "☰ telefonda umuman ishlamaydi", "Havolalarda nav-link yo'q", "body oxirida script yo'q"],
      ok: "Qoyil! Sahifa bezalgan, demak link bor. Qutini esa Bootstrap skripti ochadi: script qatorisiz ☰ jim turadi.", hint: "Sahifa bezalganmi? Demak, CSS bor. Qutini nima ochar edi?", alt: "Telefonda qora menyu satri va ☰ tugmasi" },
    ru: { ctx: 'На телефоне при нажатии на ☰ ящик со ссылками не выезжает. А сама страница красивая.', q: 'Почему ☰ не работает?', opts: ['В head нет строки link', '☰ не работает на телефоне', 'У ссылок нет nav-link', 'В конце body нет script'],
      ok: 'Здорово! Страница оформлена — значит, link есть. А ящик открывает скрипт Bootstrap: без строки script ☰ молчит.', hint: 'Страница оформлена? Значит, CSS есть. А что открывает ящик?', alt: 'Телефон: тёмная строка меню и кнопка ☰' },
    en: { ctx: 'On a phone, tapping ☰ doesn’t slide out the drawer with links. The page itself looks nice.', q: 'Why doesn’t ☰ work?', opts: ['No link line in head', '☰ never works on phones', 'The links lack nav-link', 'No script at the end of body'],
      ok: 'Nice work! The page is styled, so link is there. The drawer is opened by Bootstrap’s script: without it, ☰ stays silent.', hint: 'Is the page styled? Then the CSS is there. What opens the drawer?', alt: 'A phone: a dark menu bar and the ☰ button' } },
  { id: 'bootstrap-07q1t4', target: 'bootstrap-07q1', ptype: 'Bootstrap', tag: 'data-bs-theme', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<nav class="navbar md:navbar-expand bg-1" ___>\n  <div class="container-fluid">\n    <a class="navbar-brand" href="#">…</a>\n    <dialog class="drawer">…</dialog>\n  </div>\n</nav>`} html={n13Nav(T)} bs={BS_CSS} vw={800} mark={[1]} />; },
    uz: { ctx: "Menyu satri qora, yozuvlari esa oq bo'lishi kerak.", q: "nav tegidagi bo'sh joyga nima yoziladi?", opts: ['class="navbar-dark"', 'class="bg-dark"', 'data-bs-theme="dark"', 'data-theme="dark"'],
      ok: "Ajoyib! Oltinchi versiyada qora satr data-bs-theme=\"dark\" bilan yoziladi. navbar-dark va bg-dark esa eski misollarda uchraydi.", hint: "Bu class emas, atribut. Bootstrap atributlari data-bs bilan boshlanadi.", alt: "Qora menyu satri, oq yozuvlar" },
    ru: { ctx: 'Строка меню должна быть тёмной, а надписи — светлыми.', q: 'Что пишется на пустое место у тега nav?', opts: ['class="navbar-dark"', 'class="bg-dark"', 'data-bs-theme="dark"', 'data-theme="dark"'],
      ok: 'Точно! В шестой версии тёмная строка — это data-bs-theme="dark". А navbar-dark и bg-dark — старые имена.', hint: 'Это не class, а атрибут. Атрибуты Bootstrap начинаются с data-bs.', alt: 'Тёмная строка меню, светлые надписи' },
    en: { ctx: 'The menu bar must be dark, with light labels.', q: 'What goes in the empty spot on the nav tag?', opts: ['class="navbar-dark"', 'class="bg-dark"', 'data-bs-theme="dark"', 'data-theme="dark"'],
      ok: 'Spot on! In version six a dark bar is data-bs-theme="dark". navbar-dark and bg-dark are old names.', hint: 'It isn’t a class but an attribute. Bootstrap attributes start with data-bs.', alt: 'A dark menu bar with light labels' } },
  { id: 'bootstrap-07q1t5', target: 'bootstrap-07q1', ptype: 'Bootstrap', tag: 'site', correct: 1,
    vis: (L) => { const T = aqL(L); return <WqVis html={n13Nav(T)} bs={BS_CSS} vw={800} />; },
    uz: { ctx: "Saytingizga ham shunday menyu satri kerak. Namunasini getbootstrap.com saytidan olasiz.", q: "Saytning qaysi sahifasini ochasiz?", opts: ['Components → Menu', 'Components → Navbar', 'Layout → Containers', 'Utilities → Flex'],
      ok: "Juda zo'r! Menyu satri Navbar sahifasida turadi. Menu esa boshqa narsa: tugma ostida ochiladigan ro'yxat.", hint: "Darsda Components bo'limiga kirgan edik. nav tegiga qaysi so'z yozilgan edi?", alt: "Qora menyu satri: sayt nomi va havolalar" },
    ru: { ctx: 'Твоему сайту тоже нужна такая строка меню. Пример возьмёшь на getbootstrap.com.', q: 'Какую страницу сайта откроешь?', opts: ['Components → Menu', 'Components → Navbar', 'Layout → Containers', 'Utilities → Flex'],
      ok: 'Отлично! Строка меню живёт на странице Navbar. А Menu — другое: список, который открывается под кнопкой.', hint: 'В уроке мы заходили в раздел Components. Какое слово стояло у тега nav?', alt: 'Тёмная строка меню: название и ссылки' },
    en: { ctx: 'Your site needs a menu bar like this too. You’ll take the example from getbootstrap.com.', q: 'Which page of the site do you open?', opts: ['Components → Menu', 'Components → Navbar', 'Layout → Containers', 'Utilities → Flex'],
      ok: 'Great! The menu bar lives on the Navbar page. Menu is something else: a list that opens under a button.', hint: 'In the lesson we went to Components. Which word was on the nav tag?', alt: 'A dark menu bar: the name and links' } }
];
