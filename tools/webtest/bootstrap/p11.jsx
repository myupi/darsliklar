// =============================================================================
// ТЕСТЫ К УРОКУ 11 «Контейнер, ряд и колонки: container, row, col» (часть 1 урока 6 модуля Bootstrap «Контейнер и сетка»,
// 30.11.2026) — 5 вопросов.
// Тема части: container (посередине, ширина ограничена), row (ряд — колонки встают в ряд только в нём), col (поровну),
// col-N (N долей из 12); пример с сайта — Layout → Grid. Адаптивные md:col-4 и точки перелома — в части 2, здесь их нет.
// Вопросы 1 (col-4 — 4 доли из 12), 2 (нет row), 3 (что делает container) и 5 (col без числа — поровну) — прежние из l06.jsx
// (t1, t3, t4, t5); 4 (в каком разделе сайта пример сетки — Layout) — новый.
// Верные ответы: B, A, D, A, C. Страница — честная (bs={BS_CSS}). Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'kontejner-i-setka';
const B11_CSS = '[class*="col"]{outline:2px solid #fff;background:#FDE68A;padding-block:12px;text-align:center;font-weight:600}';
const b11Wrap = (cls, kids) => `<div class="${cls}">\n${kids.map((k) => '  ' + k).join('\n')}\n</div>`;
const b11Cols = (T, cls) => [T('Robotlar', 'Роботы', 'Robots'), T('Jadval', 'Расписание', 'Schedule'), T('Aloqa', 'Контакты', 'Contacts')].map((t) => `<div class="${cls}">${t}</div>`);
const QS = [
  { id: 'bootstrap-06q1t1', target: 'bootstrap-06q1', ptype: 'Bootstrap', tag: 'col-n', correct: 1,
    vis: () => { const src = b11Wrap('row', ['<div class="col-4">A</div>', '<div class="col-8">B</div>']); return <WqVis code={src} html={src} css={B11_CSS} bs={BS_CSS} vw={560} mark={[2]} />; },
    uz: { ctx: "Qatorda ikkita ustun: col-4 va col-8.", q: "col-4 qatorning qancha qismini egallaydi?", opts: ["Qatorning to'rtdan birini", "12 bo'lakdan to'rttasini, ya'ni uchdan birini", "Har doim 4 piksel kenglikni", "Matn qancha joy olsa, shunchasini"],
      ok: "To'ppa-to'g'ri! Bootstrap qatorni 12 bo'lakka bo'ladi. col-4 to'rt bo'lakni, ya'ni uchdan birini oladi. col-8 esa qolgan sakkiz bo'lakni oladi.", hint: "Bootstrap qatorni nechta bo'lakka bo'lar edi? To'rt bilan sakkizni qo'shib ko'ring.", alt: "col-4 va col-8 ustunli qator" },
    ru: { ctx: 'В строке две колонки: col-4 и col-8.', q: 'Какую часть строки занимает col-4?', opts: ['Ровно четверть всей строки', '4 доли из 12, то есть треть', 'Всегда 4 пикселя в ширину на любом экране', 'Столько, сколько займёт текст'],
      ok: 'Верно! Bootstrap делит строку на 12 долей. col-4 — 4 доли, то есть треть; col-8 берёт остальные 8.', hint: 'На сколько долей Bootstrap делит строку? Сложи 4 и 8.', alt: 'Строка с колонками col-4 и col-8' },
    en: { ctx: 'The row has two columns: col-4 and col-8.', q: 'How much of the row does col-4 take?', opts: ['Exactly a quarter of the whole row', '4 parts out of 12, that is a third', 'Always 4 pixels wide on any screen', 'As much as its text needs'],
      ok: 'Right! Bootstrap splits a row into 12 parts. col-4 is 4 parts, a third; col-8 takes the other 8.', hint: 'How many parts does Bootstrap split a row into? Add 4 and 8.', alt: 'A row with col-4 and col-8 columns' } },
  { id: 'bootstrap-06q1t2', target: 'bootstrap-06q1', ptype: 'Bootstrap', tag: 'row', correct: 0, mono: true,
    vis: () => { const src = b11Wrap('container', ['<div class="col-6">A</div>', '<div class="col-6">B</div>']); return <WqVis code={src} html={src} css={B11_CSS} bs={BS_CSS} vw={560} mark={[1]} />; },
    uz: { ctx: "Ikkita col-6 yonma-yon turishi kerak edi, lekin ustma-ust qoldi.", q: "Ustunlarni o'rab turgan div tegiga qaysi class kerak?", opts: ['row', 'cols', 'col-12', 'd-block'],
      ok: "Qoyil! Ustunlar faqat row ichida qatorga tizilib, 12 bo'lakni bo'lishadi. Tartib: container, ichida row, uning ichida ustunlar.", hint: "Darsdagi tartib esingizdami? container, keyin nima, keyin ustunlar?", alt: "row yozilmagan, ustma-ust qolgan ikkita ustun" },
    ru: { ctx: 'Две col-6 должны были стоять рядом, но встали друг под другом.', q: 'Какой class нужен div вокруг колонок?', opts: ['row', 'cols', 'col-12', 'd-block'],
      ok: 'Здорово! Колонки встают в ряд и делят 12 долей только внутри row. Порядок: container, в нём row, в нём колонки.', hint: 'Вспомни порядок из урока: container, потом что, потом колонки?', alt: 'Две колонки без row друг под другом' },
    en: { ctx: 'Two col-6 columns should stand side by side, but they stacked.', q: 'Which class does the div around the columns need?', opts: ['row', 'cols', 'col-12', 'd-block'],
      ok: 'Nice work! Columns line up and share the 12 parts only inside row. The order: container, row inside it, columns inside that.', hint: 'Remember the order from the lesson: container, then what, then columns?', alt: 'Two columns without row, stacked' } },
  { id: 'bootstrap-06q1t3', target: 'bootstrap-06q1', ptype: 'Bootstrap', tag: 'container', correct: 3,
    vis: (L) => { const T = aqL(L); const src = `<div class="container bg-warning p-9">\n  <h2>${T("Robot to'garagi", 'Кружок роботов', 'Robot club')}</h2>\n  <p>${T('Har shanba soat 10:00 da', 'Каждую субботу в 10:00', 'Every Saturday at 10:00')}</p>\n</div>`; return <WqVis code={src} html={src} css=".container{min-height:200px}" bs={BS_CSS} vw={700} mark={[1]} />; },
    uz: { ctx: "Sahifa keng. Sariq blokda container yozilgan.", q: 'container nima qildi?', opts: ["Blokni butun ekran kengligiga cho'zib qo'ydi", "Ichidagi narsalarni yonma-yon qatorga qo'ydi", "Blok atrofiga ingichka ramka chizib qo'ydi", "Ichidagini o'rtaga yig'ib, kengligini chekladi"],
      ok: "Juda zo'r! container ichidagi narsalarni sahifa o'rtasiga yig'adi va kengligini cheklaydi. Keng ekranda matn tarqalib ketmaydi.", hint: "Sahifaga qarang: sariq blokning ikki yonida nima bor? U butun kenglikni egallaganmi?", alt: "O'rtada turgan sariq container" },
    ru: { ctx: 'Страница широкая. У жёлтого блока написан container.', q: 'Что сделал container?', opts: ['Растянул блок на всю ширину окна браузера', 'Поставил всё, что внутри, в один ряд', 'Нарисовал вокруг блока тонкую рамку', 'Собрал всё посередине и ограничил ширину'],
      ok: 'Отлично! container собирает содержимое посередине страницы и ограничивает ширину. На широком экране текст не расползается.', hint: 'Посмотри на страницу: что по бокам жёлтого блока? Он занял всю ширину?', alt: 'Жёлтый container посередине' },
    en: { ctx: 'The page is wide. The yellow block has container.', q: 'What did container do?', opts: ['Stretched the block to the full screen width', 'Put everything inside it in a single row', 'Drew a thin border around the whole block', 'Centered the content and limited its width'],
      ok: 'Great! container gathers the content in the middle and limits its width, so text doesn’t spread out on wide screens.', hint: 'Look at the page: what is on both sides of the yellow block? Did it take the full width?', alt: 'A yellow container in the middle' } },
  { id: 'bootstrap-06q1t4', target: 'bootstrap-06q1', ptype: 'Bootstrap', tag: 'docs', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis html={b11Wrap('container', [b11Wrap('row', b11Cols(T, 'col'))])} css={B11_CSS} bs={BS_CSS} vw={560} />; },
    uz: { ctx: "Sizga shunday uchta ustun kerak. Ularning namunasi getbootstrap.com saytida bor.", q: "Saytning qaysi bo'limida Grid namunasini topasiz?", opts: ['Layout', 'Components', 'Utilities', 'Content'],
      ok: "Xuddi shunday! Sahifa tuzilishi Layout bo'limida turadi: Containers, Grid, Breakpoints. Grid sahifasidan namunani nusxalab, matnini almashtirasiz.", hint: "Grid tayyor qism emas: u sahifaning tuzilishi, ya'ni joylashuvi degani. Menyuda shunday ma'noli nom bormi?", alt: "Uchta ustunli sahifa" },
    ru: { ctx: 'Тебе нужны такие три колонки. Их пример есть на getbootstrap.com.', q: 'В каком разделе сайта ты найдёшь пример Grid?', opts: ['Layout', 'Components', 'Utilities', 'Content'],
      ok: 'Именно! Устройство страницы — в разделе Layout: Containers, Grid, Breakpoints. Из Grid копируют пример и меняют текст.', hint: 'Grid — не готовая часть, а устройство страницы, её раскладка. Есть ли в меню такое по смыслу название?', alt: 'Страница с тремя колонками' },
    en: { ctx: 'You need three columns like these. Their example is on getbootstrap.com.', q: 'In which section of the site will you find the Grid example?', opts: ['Layout', 'Components', 'Utilities', 'Content'],
      ok: 'Exactly! Page structure lives in Layout: Containers, Grid, Breakpoints. You copy the Grid example and change its text.', hint: 'Grid isn’t a ready-made part, it’s how the page is laid out. Is there a menu name that means that?', alt: 'A page with three columns' } },
  { id: 'bootstrap-06q1t5', target: 'bootstrap-06q1', ptype: 'Bootstrap', tag: 'col', correct: 2,
    vis: () => <WqVis code={b11Wrap('row', ['<div class="col">A</div>', '<div class="col">B</div>', '<div class="col">C</div>'])} mark={[2, 3, 4]} />,
    uz: { ctx: "Qatordagi uchta ustunda faqat col yozilgan, raqam yo'q.", q: 'Ustunlar qanday kenglikda bo\'ladi?', opts: ["Birinchisi kengroq, qolganlari torroq", "Har biri butun qatorni o'zi egallaydi", "Teng: har biri qatorning uchdan biri", "Matni uzunroq ustun kengroq bo'ladi"],
      ok: "Topdingiz! Raqamsiz col qatorni ustunlar o'rtasida teng bo'ladi: uchta bo'lsa, har biriga uchdan bir tegadi.", hint: "Raqam bo'lmasa, Bootstrap ustunlarga qancha joy beradi: har biriga butun qatornimi yoki teng bo'lib?", alt: "Uchta col ustunli qator kodi" },
    ru: { ctx: 'У трёх колонок в строке написано только col, без числа.', q: 'Какой ширины будут колонки?', opts: ['Первая шире, а остальные уже', 'Каждая займёт всю строку целиком', 'Поровну: каждая — треть строки', 'Та, где текст длиннее, будет шире'],
      ok: 'Точно! col без числа делит строку поровну: три колонки — по трети.', hint: 'Если числа нет, сколько места Bootstrap даёт колонкам: всем всё или поровну?', alt: 'Код строки с тремя колонками col' },
    en: { ctx: 'The three columns in the row only have col, no number.', q: 'How wide will the columns be?', opts: ['The first is wider, the others narrower', 'Each one takes up the whole row', 'Equal: each is a third of the row', 'The one with longer text is wider'],
      ok: 'Got it! col without a number splits the row equally: three columns get a third each.', hint: 'With no number, how much space does Bootstrap give the columns: everything to each, or equal shares?', alt: 'Code of a row with three col columns' } }
];
