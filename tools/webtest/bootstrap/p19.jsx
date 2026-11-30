// =============================================================================
// ТЕСТЫ К УРОКУ 19 «Menu: выпадающее меню» (часть 1 урока Bootstrap 10 «Menu и Dialog», 30.11.2026) — 5 вопросов.
// Тема части: кнопка data-bs-toggle="menu", список menu, пункты menu-item (dropdown, dropdown-item — имена версии 5),
// меню с сайта (Components → Menu), menu-header и menu-divider, строка script. Окно Dialog — во второй части, здесь его нет.
// Прежние из l10.jsx: 1 (data-bs-toggle="menu"; варианты dialog и modal заменены на show и menu-item — окно ещё не пройдено) — №1,
// 5 (нет строки script) — №5.
// Новые: 2 (dropdown-item — старое имя, пункты — простые ссылки), 3 (где на сайте меню), 4 (menu-header).
// Страница — честная (bs={BS_CSS}): меню показано открытым (menu show position-static), скрипта нет.
// Верные ответы: C, A, B, D, C. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'menu-i-dialog';
const c19Menu = (T, toggle) => [
  `<button class="btn-solid theme-primary" data-bs-toggle="${toggle}">`,
  `  ${T("Bo'limlar", 'Разделы', 'Sections')}`,
  '</button>',
  '<div class="menu">',
  `  <a class="menu-item" href="#">${T('Robototexnika', 'Робототехника', 'Robotics')}</a>`,
  `  <a class="menu-item" href="#">${T('Dasturlash', 'Программирование', 'Coding')}</a>`,
  '</div>'].join('\n');
const c19Items = (T, cls) => `<a class="${cls}" href="#">${T('Robototexnika', 'Робототехника', 'Robotics')}</a><a class="${cls}" href="#">${T('Dasturlash', 'Программирование', 'Coding')}</a>`;
const c19Page = (T, cls, head) => `<button class="btn-solid theme-primary">${T("Bo'limlar", 'Разделы', 'Sections')}</button><div class="menu show position-static mt-3">${head || ''}${c19Items(T, cls || 'menu-item')}</div>`;
const QS = [
  { id: 'bootstrap-10q1t1', target: 'bootstrap-10q1', ptype: 'Bootstrap', tag: 'data-bs-toggle', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={c19Menu(T, '___')} html={c19Page(T)} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Tugma bosilganda sahifadagidek menyu ochilishi kerak.", q: "Bo'sh joyga nima yoziladi?", opts: ['dropdown', 'show', 'menu', 'menu-item'],
      ok: "Qoyil! data-bs-toggle atributidagi menu tugmaga «bosilganda menyuni och» deydi. dropdown esa eski misollarda uchraydi.", hint: "Oltinchi versiyada ochiladigan ro'yxat qanday ataladi? Kodda tugma ostidagi div tegiga qarang.", alt: "Ochilgan menyu va uning kodi" },
    ru: { ctx: 'По нажатию кнопки должно открываться меню, как на странице.', q: 'Что пишется на пустое место?', opts: ['dropdown', 'show', 'menu', 'menu-item'],
      ok: 'Здорово! data-bs-toggle="menu" говорит кнопке: «по нажатию открой меню». dropdown — из старых примеров.', hint: 'Как в Bootstrap 6 называется выпадающий список? Посмотри на div под кнопкой в коде.', alt: 'Открытое меню и его код' },
    en: { ctx: 'Clicking the button should open a menu, like on the page.', q: 'What goes in the empty spot?', opts: ['dropdown', 'show', 'menu', 'menu-item'],
      ok: 'Nice work! data-bs-toggle="menu" tells the button: “open the menu on click”. dropdown is from old examples.', hint: 'What is a drop-down list called in Bootstrap 6? Look at the div below the button in the code.', alt: 'An open menu and its code' } },
  { id: 'bootstrap-10q1t2', target: 'bootstrap-10q1', ptype: 'Bootstrap', tag: 'menu-item', correct: 0,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<div class="menu">\n  <a class="dropdown-item" href="#">${T('Robototexnika', 'Робототехника', 'Robotics')}</a>\n  <a class="dropdown-item" href="#">${T('Dasturlash', 'Программирование', 'Coding')}</a>\n</div>`} html={c19Page(T, 'dropdown-item')} bs={BS_CSS} mark={[2, 3]} />; },
    uz: { ctx: "Menyu ochildi, lekin bo'limlar oddiy havolalar bo'lib qoldi.", q: "Bunga nima sabab bo'ldi?", opts: ['Eski nom: menu-item kerak edi', "Oxirida script qatori yo'q", "a o'rniga button kerak edi", "Ro'yxatga show yozilmagan"],
      ok: "To'ppa-to'g'ri! dropdown-item — eski misollardagi nom. Oltinchi versiyada bo'limlarga menu-item yoziladi.", hint: "Bo'limlarning class atributiga qarang. Oltinchi versiyada menyu so'zlari qaysi so'z bilan boshlanadi?", alt: "Bo'limlari oddiy havola bo'lib qolgan menyu" },
    ru: { ctx: 'Меню открылось, но разделы остались простыми ссылками.', q: 'В чём причина?', opts: ['Старое имя: нужно menu-item', 'В конце нет строки script', 'Вместо a нужен button', 'У списка не написано show'],
      ok: 'Верно! dropdown-item — имя из старых примеров. В Bootstrap 6 разделам нужен menu-item.', hint: 'Посмотри на class у разделов. С какого слова начинаются слова меню в Bootstrap 6?', alt: 'Меню, где разделы остались простыми ссылками' },
    en: { ctx: 'The menu opened, but the sections stayed plain links.', q: 'What caused this?', opts: ['Old name: it needs menu-item', 'No script line at the end', 'It needs button instead of a', 'The list has no show'],
      ok: 'Right! dropdown-item is a name from old examples. In Bootstrap 6 sections need menu-item.', hint: 'Look at the sections’ class. Which word do menu words start with in Bootstrap 6?', alt: 'A menu whose sections stayed plain links' } },
  { id: 'bootstrap-10q1t3', target: 'bootstrap-10q1', ptype: 'Bootstrap', tag: 'site', correct: 1,
    vis: (L) => { const T = aqL(L); return <WqVis html={c19Page(T)} bs={BS_CSS} />; },
    uz: { ctx: "Saytingizga shunday menyu kerak. Misolni getbootstrap.com saytidan olmoqchisiz.", q: "Saytda qaysi sahifani ochasiz?", opts: ['Components → Dropdowns', 'Components → Menu', 'Forms → Select', 'Utilities → Display'],
      ok: "Juda zo'r! Menyu Components bo'limidagi Menu sahifasida turadi. Dropdowns esa eski misollardagi nom.", hint: "Menyu sahifaning tayyor bo'lagi, bunday bo'laklar Components bo'limida turadi. Oltinchi versiyada uning sahifasi qanday ataladi?", alt: "Sahifadagi ochilgan menyu" },
    ru: { ctx: 'Тебе нужно такое меню. Пример хочешь взять с getbootstrap.com.', q: 'Какую страницу сайта откроешь?', opts: ['Components → Dropdowns', 'Components → Menu', 'Forms → Select', 'Utilities → Display'],
      ok: 'Отлично! Меню — в разделе Components, на странице Menu. А Dropdowns — имя из старых примеров.', hint: 'Меню — готовая часть страницы, такие лежат в разделе Components. Как его страница называется в Bootstrap 6?', alt: 'Открытое меню на странице' },
    en: { ctx: 'You need a menu like this. You want the example from getbootstrap.com.', q: 'Which page of the site do you open?', opts: ['Components → Dropdowns', 'Components → Menu', 'Forms → Select', 'Utilities → Display'],
      ok: 'Great! The menu lives in Components, on the Menu page. Dropdowns is a name from old examples.', hint: 'A menu is a ready-made page part, and those live in Components. What is its page called in Bootstrap 6?', alt: 'An open menu on the page' } },
  { id: 'bootstrap-10q1t4', target: 'bootstrap-10q1', ptype: 'Bootstrap', tag: 'menu-header', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); const K = T('Kurslar', 'Курсы', 'Courses'); return <WqVis code={`<div class="menu">\n  <h6 class="___">${K}</h6>\n  <a class="menu-item" href="#">${T('Robototexnika', 'Робототехника', 'Robotics')}</a>\n</div>`} html={c19Page(T, 'menu-item', `<h6 class="menu-header">${K}</h6>`)} bs={BS_CSS} mark={[2]} />; },
    uz: { ctx: "Menyu tepasida kulrang sarlavha turibdi, bo'limlarga o'xshamaydi.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['dropdown-header', 'menu-title', 'menu-item', 'menu-header'],
      ok: "Xuddi shunday! menu-header — menyuning sarlavhasi. U bo'limlarni guruhlab, ularning ustida turadi.", hint: "Menyu so'zlari menu bilan boshlanadi. Tepa qismni, «shapka»ni inglizchada nima deyishadi?", alt: "Sarlavhali menyu va uning kodi" },
    ru: { ctx: 'Вверху меню серый заголовок, он не похож на разделы.', q: 'Что пишется на пустое место?', opts: ['dropdown-header', 'menu-title', 'menu-item', 'menu-header'],
      ok: 'Именно! menu-header — заголовок меню. Он стоит над разделами и собирает их в группу.', hint: 'Слова меню начинаются с menu. Как по-английски «шапка», верхняя часть?', alt: 'Меню с заголовком и его код' },
    en: { ctx: 'At the top of the menu there is a grey heading that doesn’t look like a section.', q: 'Which word goes in the empty spot?', opts: ['dropdown-header', 'menu-title', 'menu-item', 'menu-header'],
      ok: 'Exactly! menu-header is the menu’s heading. It sits above the sections and groups them.', hint: 'Menu words start with menu. What is the English word for the top part, the “head”?', alt: 'A menu with a heading and its code' } },
  { id: 'bootstrap-10q1t5', target: 'bootstrap-10q1', ptype: 'Bootstrap', tag: 'script', correct: 2,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<head>\n  <link href="…/bootstrap.min.css" rel="stylesheet">\n</head>\n<body>\n${c19Menu(T, 'menu').split('\n').filter((l, i) => i !== 5).map((l) => '  ' + l).join('\n')}\n</body>`} mark={[11]} />; },
    uz: { ctx: "Tugma chiroyli, lekin bosilganda menyu ochilmayapti.", q: 'Kodda nima yetishmayapti?', opts: ["menu o'rniga dropdown yozish", "bo'limlarga menu-item yozish", "body oxirida script qatori", "tugmaning class atributida btn-solid"],
      ok: "Topdingiz! CSS menyuni chiroyli qiladi, uni ochib-yopishni esa script qiladi.", hint: "Bootstrapni ulaganda saytdan ikkita qator olgan edik. link nima qiladi, ikkinchisi-chi? Kodning oxiriga qarang.", alt: "script qatorisiz menyu kodi" },
    ru: { ctx: 'Кнопка красивая, но по нажатию меню не открывается.', q: 'Чего не хватает в коде?', opts: ['dropdown вместо menu', 'menu-item у разделов', 'строки script в конце body', 'btn-solid в class кнопки'],
      ok: 'Точно! CSS делает меню красивым, а открывает и закрывает его script.', hint: 'При подключении Bootstrap с сайта брали две строки. Что делает link, а что вторая? Посмотри в конец кода.', alt: 'Код меню без строки script' },
    en: { ctx: 'The button looks nice, but clicking it doesn’t open the menu.', q: 'What is missing from the code?', opts: ['dropdown instead of menu', 'menu-item on the sections', 'the script line at the end of body', 'btn-solid in the button’s class'],
      ok: 'Spot on! CSS makes the menu look nice, but script opens and closes it.', hint: 'When connecting Bootstrap we took two lines from the site. What does link do, and the other one? Look at the end of the code.', alt: 'Menu code without the script line' } }
];
