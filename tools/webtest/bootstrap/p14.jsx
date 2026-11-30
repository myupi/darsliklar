// =============================================================================
// ТЕСТЫ К УРОКУ 14 «Pagination: номера страниц» (часть 2 урока Bootstrap 7 «Navbar и Pagination», 30.11.2026) — 5 вопросов.
// Тема части: ul.pagination — ряд номеров, li.page-item — пункт, a.page-link — номер-кнопочка, active у li — открытая
// страница, по центру — justify-content-center у ul (flex из урока про flex), пример с сайта (Components → Pagination):
// Previous и Next меняются на свои слова, class остаются.
// Вопрос 2 (active) — прежний из l07.jsx (t4), 1 (pagination у ul), 3 (перепутаны page-item и page-link),
// 4 (justify-content-center) и 5 (свои слова в скопированном примере) — новые.
// Верные ответы: A, B, D, C, A. Страница — честная (bs={BS_CSS}). Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'navbar-i-pagination';
// Ряд номеров: ul с классом ulCls, пункты — [class у li, class у a, надпись].
const n14Row = (li, a, t) => `  <li class="${li}"><a class="${a}" href="#">${t}</a></li>`;
// Пункт '…' — свёрнутые строки (в коде вопроса на телефоне место есть только на 4–5 строк).
const n14Pag = (ulCls, items) => `<ul class="${ulCls}">\n${items.map((it) => (it === '…' ? '  …' : n14Row(it[0] || 'page-item', it[1] || 'page-link', it[2]))).join('\n')}\n</ul>`;
const n14One = [[0, 0, '1'], '…'];
const n14Nums = (li2) => [[0, 0, '1'], [li2 || 0, 0, '2'], [0, 0, '3']];
const QS = [
  { id: 'bootstrap-07q2t1', target: 'bootstrap-07q2', ptype: 'Bootstrap', tag: 'pagination', correct: 0, mono: true,
    vis: () => <WqVis code={n14Pag('___', n14One)} html={n14Pag('pagination', n14Nums())} bs={BS_CSS} vw={360} mark={[1]} />,
    uz: { ctx: "Raqamlar bir qatorga tizilgan, har biri tugmachaga o'xshaydi.", q: "ul tegidagi bo'sh joyga qaysi so'z yoziladi?", opts: ['pagination', 'pagination-list', 'page-item', 'page-link'],
      ok: "Xuddi shunday! pagination raqamlar qatorini yasaydi. page-item bandlarga, page-link esa raqamlarga yoziladi.", hint: "Sahifalarga bo'lish inglizchada qanday ataladi? Butun qatorga shu so'z yoziladi.", alt: "1, 2, 3 raqamlari bir qatorda" },
    ru: { ctx: 'Номера стоят в один ряд, каждый похож на кнопочку.', q: 'Какое слово пишется на пустое место у ul?', opts: ['pagination', 'pagination-list', 'page-item', 'page-link'],
      ok: 'Именно! pagination делает ряд номеров. page-item пишут пунктам, а page-link — самим номерам.', hint: 'Как по-английски «разбивка на страницы»? Это слово пишут всему ряду.', alt: 'Номера 1, 2, 3 в один ряд' },
    en: { ctx: 'The numbers stand in one row, each looks like a little button.', q: 'Which word goes in the empty spot on the ul?', opts: ['pagination', 'pagination-list', 'page-item', 'page-link'],
      ok: 'Exactly! pagination builds the row of numbers. page-item goes on the items, page-link on the numbers.', hint: 'What’s the English word for splitting into pages? It goes on the whole row.', alt: 'Numbers 1, 2, 3 in one row' } },
  { id: 'bootstrap-07q2t2', target: 'bootstrap-07q2', ptype: 'Bootstrap', tag: 'active', correct: 1, mono: true,
    vis: () => <WqVis code={n14Pag('pagination justify-content-center', n14Nums('page-item ___'))} html={n14Pag('pagination justify-content-center', n14Nums('page-item active'))} bs={BS_CSS} vw={360} mark={[3]} />,
    uz: { ctx: "Sahifa raqamlarida 2 ko'k: biz hozir 2-sahifadamiz.", q: "2-raqam bandidagi bo'sh joyga nima yoziladi?", opts: ['selected', 'active', 'page-active', 'current'],
      ok: "To'ppa-to'g'ri! active ochiq sahifani bo'yaydi. U li tegiga, page-item yoniga yoziladi.", hint: "«Faol» inglizchada qanday bo'ladi? Menyu satridagi havolada ham shu so'z bor edi.", alt: "1, 2, 3 raqamlari, 2 ko'k rangda" },
    ru: { ctx: 'В номерах страниц 2 — синяя: мы сейчас на странице 2.', q: 'Что пишется на пустое место у пункта с номером 2?', opts: ['selected', 'active', 'page-active', 'current'],
      ok: 'Верно! active красит открытую страницу. Он пишется у тега li, рядом с page-item.', hint: 'Как по-английски «активный»? Это слово было и у ссылки в строке меню.', alt: 'Номера 1, 2, 3, номер 2 — синий' },
    en: { ctx: 'In the page numbers, 2 is blue: we’re on page 2 now.', q: 'What goes in the empty spot on the item with number 2?', opts: ['selected', 'active', 'page-active', 'current'],
      ok: 'Right! active colors the open page. It goes on the li tag, next to page-item.', hint: 'What’s the English word for the current, active one? The menu bar link had it too.', alt: 'Numbers 1, 2, 3 with 2 in blue' } },
  { id: 'bootstrap-07q2t3', target: 'bootstrap-07q2', ptype: 'Bootstrap', tag: 'page-link', correct: 3, mono: true,
    vis: () => { const it = [[0, 0, '1'], ['page-link', 'page-item', '2'], [0, 0, '3']]; return <WqVis code={n14Pag('pagination', it)} html={n14Pag('pagination', it)} bs={BS_CSS} vw={360} mark={[3]} />; },
    uz: { ctx: "2 raqami qolgan raqamlarga o'xshamayapti.", q: "Nimaga?", opts: ["2-bandda active yo'q", "ul tegida pagination yo'q", "Kod oxirida script yo'q", "page-item bilan page-link almashgan"],
      ok: "Qoyil! page-item li tegiga, page-link esa a tegiga yoziladi. 2 raqamining qatorida ular o'rin almashib qolgan.", hint: "2 raqamining qatorini 1 va 3 raqamlarining qatorlari bilan solishtirib ko'ring: so'zlar qaysi tegda turibdi?", alt: "1 va 3 tugmacha, 2 esa boshqacha ko'rinishda" },
    ru: { ctx: 'Номер 2 не похож на остальные номера.', q: 'Почему?', opts: ['У пункта 2 нет active', 'У ul нет pagination', 'В конце кода нет script', 'page-item и page-link перепутаны'],
      ok: 'Здорово! page-item пишут тегу li, а page-link — тегу a. В строке номера 2 они поменялись местами.', hint: 'Сравни строку номера 2 со строками 1 и 3: у какого тега какое слово?', alt: '1 и 3 — кнопочки, а 2 выглядит иначе' },
    en: { ctx: 'Number 2 doesn’t look like the other numbers.', q: 'Why?', opts: ['Item 2 has no active', 'The ul has no pagination', 'No script at the end', 'page-item and page-link swapped'],
      ok: 'Nice work! page-item goes on the li tag, page-link on the a tag. On the line for 2 they swapped places.', hint: 'Compare the line for 2 with the lines for 1 and 3: which word is on which tag?', alt: '1 and 3 are little buttons, 2 looks different' } },
  { id: 'bootstrap-07q2t4', target: 'bootstrap-07q2', ptype: 'Bootstrap', tag: 'justify-content-center', correct: 2, mono: true,
    vis: () => <WqVis code={n14Pag('pagination ___', n14One)} html={n14Pag('pagination justify-content-center', n14Nums('page-item active'))} bs={BS_CSS} vw={360} mark={[1]} />,
    uz: { ctx: "Raqamlar sahifaning o'rtasida turishi kerak, xuddi sahifadagidek.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['text-center', 'align-items-center', 'justify-content-center', 'justify-content-between'],
      ok: "Ajoyib! pagination flex qator bo'ladi, justify-content-center uni eniga o'rtaga qo'yadi. align-items-center bo'yiga tekislaydi.", hint: "Flex darsi esingizdami? Qator bo'ylab joylashtiradigan so'z justify bilan boshlanardi.", alt: "1, 2, 3 raqamlari sahifa o'rtasida" },
    ru: { ctx: 'Номера должны стоять посередине страницы, как на странице.', q: 'Какое слово пишется на пустое место?', opts: ['text-center', 'align-items-center', 'justify-content-center', 'justify-content-between'],
      ok: 'Точно! pagination — flex-ряд, и justify-content-center ставит его посередине по ширине. align-items-center — по высоте.', hint: 'Вспомни урок про flex: слово, которое расставляет по ряду, начиналось с justify.', alt: 'Номера 1, 2, 3 посередине страницы' },
    en: { ctx: 'The numbers should sit in the middle of the page, as on the page.', q: 'Which word goes in the empty spot?', opts: ['text-center', 'align-items-center', 'justify-content-center', 'justify-content-between'],
      ok: 'Spot on! pagination is a flex row, and justify-content-center centers it across. align-items-center works top to bottom.', hint: 'Remember the flex lesson: the word that places things along the row started with justify.', alt: 'Numbers 1, 2, 3 in the middle of the page' } },
  { id: 'bootstrap-07q2t5', target: 'bootstrap-07q2', ptype: 'Bootstrap', tag: 'site', correct: 0,
    vis: () => { const it = [[0, 0, 'Previous'], [0, 0, '1'], [0, 0, '2'], [0, 0, 'Next']]; return <WqVis code={n14Pag('pagination', [it[0], '…'])} html={n14Pag('pagination', it)} bs={BS_CSS} vw={360} mark={[2]} />; },
    uz: { ctx: "Saytdan Pagination misolini nusxaladingiz. Unda Previous va Next yozuvlari bor.", q: "Ularni «Oldingi» va «Keyingi» qilish uchun nima qilasiz?", opts: ["a ichidagi matnni almashtiraman", "page-link so'zini almashtiraman", "pagination so'zini almashtiraman", "Hech narsa: misolga tegib bo'lmaydi"],
      ok: "Juda zo'r! Saytdan olingan kodni bemalol sozlasa bo'ladi: class so'zlari qoladi, yozuvni o'zingiz yozasiz.", hint: "Previous so'zi kodda qayerda turibdi: class ichidami yoki teglar orasidami?", alt: "Previous, 1, 2, Next tugmachalari" },
    ru: { ctx: 'Ты скопировал с сайта пример Pagination. В нём надписи Previous и Next.', q: 'Как сделать их «Назад» и «Вперёд»?', opts: ['Поменять текст внутри тегов a', 'Поменять слово page-link', 'Поменять слово pagination', 'Никак: пример менять нельзя'],
      ok: 'Отлично! Код с сайта можно смело настраивать: слова class остаются, а надписи пишешь свои.', hint: 'Где в коде стоит слово Previous: внутри class или между тегами?', alt: 'Кнопочки Previous, 1, 2, Next' },
    en: { ctx: 'You copied the Pagination example from the site. It has the labels Previous and Next.', q: 'How do you change them to your own words?', opts: ['Change the text inside the a tags', 'Change the word page-link', 'Change the word pagination', 'No way: examples can’t be changed'],
      ok: 'Great! Code from the site is yours to adjust: the class words stay, and you write your own labels.', hint: 'Where is the word Previous in the code: inside class or between the tags?', alt: 'Little buttons Previous, 1, 2, Next' } }
];
