// =============================================================================
// ТЕСТЫ К УРОКУ 12 «Адаптивные колонки: md:col-4» (часть 2 урока 6 модуля Bootstrap «Контейнер и сетка», 30.11.2026) — 5 вопросов.
// Тема части: адаптивные классы через двоеточие — md:col-4 (с 768 px в ряд, на телефоне столбиком, каждая на всю строку),
// точки перелома с сайта (Layout → Breakpoints: sm 576, md 768, lg 1024, xl 1280); col-md-4 — имя версии 5, в шестой не
// работает; «почему не работает» части: col-8 + col-8 больше 12 — вторая колонка уходит на новую строку.
// Вопрос 1 (md:col-4 на пустые места) — прежний из l06.jsx (t2); 2 (таблица Breakpoints → lg:col-4), 3 (col-md-4 из старого
// примера), 4 (md:col-4 на телефоне 360 px) и 5 (col-8 + col-8) — новые.
// Верные ответы: C, D, B, A, B. Страница — честная (bs={BS_CSS}), компьютер — vw 800 (срабатывает md). Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'kontejner-i-setka';
const B12_CSS = '[class*="col"]{outline:2px solid #fff;background:#FDE68A;padding-block:12px;text-align:center;font-weight:600}';
const B12_TALL = '[class*="col"]{min-height:90px;display:flex;align-items:center;justify-content:center}';
const B12_BP = 'body{margin:0;padding:12px;font-family:system-ui,sans-serif}table{border-collapse:collapse;width:100%;font-size:15px}td{border-bottom:1px solid #dee2e6;padding:7px 8px;text-align:left}tr:first-child td{font-weight:700}code{color:#d63384;font-size:14px}';
const b12Wrap = (cls, kids) => `<div class="${cls}">\n${kids.map((k) => '  ' + k).join('\n')}\n</div>`;
const B12_ROWS = [['Extra small', 'None', '<576px'], ['Small', 'sm', '≥576px'], ['Medium', 'md', '≥768px'], ['Large', 'lg', '≥1024px'], ['Extra large', 'xl', '≥1280px']];
const b12Table = () => '<table><tr><td>Breakpoint</td><td>Class infix</td><td>Dimensions</td></tr>'
  + B12_ROWS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b === 'None' ? '<i>None</i>' : '<code>' + b + '</code>'}</td><td>${c.replace('<', '&lt;')}</td></tr>`).join('') + '</table>';
const QS = [
  { id: 'bootstrap-06q2t1', target: 'bootstrap-06q2', ptype: 'Bootstrap', tag: 'md:col', correct: 2, mono: true,
    vis: () => <WqVis code={b12Wrap('row', ['A', 'B', 'C'].map((t) => `<div class="___">${t}…</div>`))} html={b12Wrap('row', ['A', 'B', 'C'].map((t) => `<div class="md:col-4">${t}</div>`))} css={B12_CSS + B12_TALL} bs={BS_CSS} vw={800} mark={[2, 3, 4]} />,
    uz: { ctx: "Bo'limlar telefonda ustma-ust, kompyuterda esa sahifadagidek yonma-yon tursin.", q: "Bo'sh joylarga nima yoziladi?", opts: ['col-md-4', 'md-col-4', 'md:col-4', 'col-4:md'],
      ok: "Qoyil! md:col-4 «ekran md yoki undan keng bo'lsa, col-4» degani. Telefonda ustunlar butun qatorni egallaydi. col-md-4 esa eski misollardagi nom.", hint: "Oltinchi versiyada ekran o'lchami so'z oldidan yoziladi. Ular o'rtasida qanday belgi turar edi?", alt: "Kompyuterda yonma-yon turgan uchta bo'lim" },
    ru: { ctx: 'На телефоне — друг под другом, на компьютере — в ряд, как на странице.', q: 'Что пишется на пустые места?', opts: ['col-md-4', 'md-col-4', 'md:col-4', 'col-4:md'],
      ok: 'Здорово! md:col-4 значит «если экран не меньше md — col-4». На телефоне колонки занимают всю строку. А col-md-4 — имя из старых примеров.', hint: 'В Bootstrap 6 размер экрана пишут перед словом. Какой знак стоял между ними?', alt: 'Три раздела в ряд на компьютере' },
    en: { ctx: 'Stacked on a phone, in a row on a computer, like on the page.', q: 'What goes in the empty spots?', opts: ['col-md-4', 'md-col-4', 'md:col-4', 'col-4:md'],
      ok: 'Nice work! md:col-4 means “if the screen is at least md, col-4”. On a phone the columns take the whole row. col-md-4 is a name from old examples.', hint: 'In Bootstrap 6 the screen size goes before the word. Which sign stood between them?', alt: 'Three sections in a row on a computer' } },
  { id: 'bootstrap-06q2t2', target: 'bootstrap-06q2', ptype: 'Bootstrap', tag: 'breakpoints', correct: 3, mono: true,
    vis: () => <WqVis html={b12Table()} css={B12_BP} vw={420} />,
    uz: { ctx: "Ekran 1024 pikseldan tor bo'lsa, ustunlar ustma-ust, 1024 va undan keng bo'lsa, yonma-yon tursin.", q: "Saytdagi shu jadvalga qarab, qaysi class kerak?", opts: ['md:col-4', 'col-lg-4', 'xl:col-4', 'lg:col-4'],
      ok: "To'ppa-to'g'ri! Jadvalda 1024 piksel lg qatorida turibdi. Demak, lg:col-4 kerak: undan tor ekranda ustunlar ustma-ust qoladi.", hint: "Jadvaldan 1024 sonini toping. Uning qatorida qaysi qisqa so'z turibdi? Uni so'z oldiga qanday yozar edik?", alt: "Breakpoints jadvali" },
    ru: { ctx: 'На экране уже 1024 пикселей колонки — друг под другом, от 1024 и шире — в ряд.', q: 'Какой class нужен по этой таблице с сайта?', opts: ['md:col-4', 'col-lg-4', 'xl:col-4', 'lg:col-4'],
      ok: 'Верно! В таблице 1024 пикселя стоят в строке lg. Значит, нужен lg:col-4: на экране уже колонки останутся друг под другом.', hint: 'Найди в таблице число 1024. Какое короткое слово в его строке? Как его писали перед словом?', alt: 'Таблица Breakpoints' },
    en: { ctx: 'Below 1024 pixels the columns stack, from 1024 and wider they stand in a row.', q: 'Which class does this table from the site point to?', opts: ['md:col-4', 'col-lg-4', 'xl:col-4', 'lg:col-4'],
      ok: 'Right! In the table 1024 pixels is in the lg row. So you need lg:col-4: on narrower screens the columns stay stacked.', hint: 'Find 1024 in the table. Which short word is in its row? How did we write it before the word?', alt: 'The Breakpoints table' } },
  { id: 'bootstrap-06q2t3', target: 'bootstrap-06q2', ptype: 'Bootstrap', tag: 'col-md', correct: 1,
    vis: () => <WqVis code={b12Wrap('row', ['A', 'B', 'C'].map((t) => `<div class="col-md-4">${t}</div>`))} html={b12Wrap('row', ['A', 'B', 'C'].map((t) => `<div class="col-md-4">${t}</div>`))} css={B12_CSS} bs={BS_CSS} vw={800} mark={[2, 3, 4]} />,
    uz: { ctx: "Kodi col-md-4 so'zini eski misoldan ko'chirdi. Kompyuterda ham ustunlar ustma-ust turibdi.", q: 'Nimaga ustunlar yonma-yon turmadi?', opts: ["Kompyuter ekrani md o'lchamidan tor", "Bu eski misollardagi nom, endi md:col-4", "Ustunlarni o'rab turgan row yo'q", "md o'rniga lg yozish kerak edi"],
      ok: "Xuddi shunday! col-md-4 beshinchi versiyaning nomi, oltinchi versiya uni tanimaydi. To'g'risi — md:col-4, o'rtada ikki nuqta turadi.", hint: "Kodda row bormi? Kompyuter ekrani 768 pikseldan kengmi? Unda sabab so'zning o'zida bo'lsa kerak.", alt: "Kompyuterda ustma-ust turgan uchta ustun" },
    ru: { ctx: 'Коди скопировал col-md-4 из старого примера. На компьютере колонки тоже друг под другом.', q: 'Почему колонки не встали в ряд?', opts: ['Экран компьютера уже, чем md', 'Старое имя: в 6-й версии md:col-4', 'Нет row вокруг колонок', 'Надо было писать lg вместо md'],
      ok: 'Именно! col-md-4 — имя пятой версии, шестая его не знает. Правильно md:col-4, с двоеточием посередине.', hint: 'Есть ли в коде row? Экран компьютера шире 768 пикселей? Значит, дело в самом слове.', alt: 'Три колонки друг под другом на компьютере' },
    en: { ctx: 'Kodi copied col-md-4 from an old example. On a computer the columns are stacked too.', q: 'Why didn’t the columns line up?', opts: ['The computer screen is narrower than md', 'An old name: version 6 uses md:col-4', 'There’s no row around the columns', 'lg was needed instead of md'],
      ok: 'Exactly! col-md-4 is a version 5 name, and version 6 doesn’t know it. The right one is md:col-4, with a colon in the middle.', hint: 'Is there a row in the code? Is a computer screen wider than 768 pixels? Then the word itself is the problem.', alt: 'Three columns stacked on a computer' } },
  { id: 'bootstrap-06q2t4', target: 'bootstrap-06q2', ptype: 'Bootstrap', tag: 'phone', correct: 0,
    vis: () => <WqVis code={b12Wrap('row', ['<div class="md:col-4">A</div>', '<div class="md:col-4">B</div>', '<div class="md:col-4">C</div>'])} mark={[2, 3, 4]} />,
    uz: { ctx: "Uchta ustunda md:col-4 yozilgan. Sahifani 360 pikselli telefonda ochamiz.", q: 'Telefonda ustunlar qanday turadi?', opts: ["Ustma-ust, har biri butun kenglikda", "Yonma-yon, har biri uchdan bir", "Yonma-yon, lekin juda tor bo'lib", "Telefonda umuman ko'rinmaydi"],
      ok: "Juda zo'r! Telefon ekrani md o'lchamidan tor, shuning uchun col-4 ishlamaydi va har bir ustun butun qatorni oladi. Bitta kod hamma ekranga mos.", hint: "md qaysi kenglikdan boshlanar edi? 360 piksel undan kengmi yoki tormi?", alt: "md:col-4 ustunli qator kodi" },
    ru: { ctx: 'У трёх колонок написано md:col-4. Открываем страницу на телефоне шириной 360 пикселей.', q: 'Как колонки встанут на телефоне?', opts: ['Друг под другом, каждая на всю ширину', 'В ряд, каждая по трети', 'В ряд, но очень узкие', 'На телефоне их не видно'],
      ok: 'Отлично! Телефон уже md, поэтому col-4 не срабатывает, и каждая колонка берёт всю строку. Один код подходит всем экранам.', hint: 'С какой ширины начинается md? 360 пикселей — больше или меньше?', alt: 'Код строки с колонками md:col-4' },
    en: { ctx: 'The three columns have md:col-4. We open the page on a phone 360 pixels wide.', q: 'How will the columns stand on the phone?', opts: ['Stacked, each one full width', 'In a row, a third each', 'In a row, but very narrow', 'They’re not visible on a phone'],
      ok: 'Great! A phone is narrower than md, so col-4 doesn’t kick in and each column takes the whole row. One code fits every screen.', hint: 'From what width does md start? Is 360 pixels more or less than that?', alt: 'Code of a row with md:col-4 columns' } },
  { id: 'bootstrap-06q2t5', target: 'bootstrap-06q2', ptype: 'Bootstrap', tag: 'col-sum', correct: 1,
    vis: () => { const src = b12Wrap('row', ['<div class="col-8">A</div>', '<div class="col-8">B</div>']); return <WqVis code={src} html={src} css={B12_CSS} bs={BS_CSS} vw={560} mark={[2, 3]} />; },
    uz: { ctx: "Qatorda ikkita col-8 bor. Ikkinchisi yonida emas, pastda qoldi.", q: 'Nimaga B ustuni pastga tushdi?', opts: ["Bitta qatorga ikkita ustun sig'maydi", "8 + 8 = 16, bu 12 bo'lakdan ko'p", "col-8 faqat kompyuterda ishlaydi", "Ikkinchi ustunga alohida row kerak"],
      ok: "Topdingiz! Qatorda 12 bo'lak bor. Sakkiz va sakkiz sig'maydi, shuning uchun ikkinchi ustun yangi qatorga o'tadi. col-8 va col-4 esa sig'adi.", hint: "Qator nechta bo'lakdan iborat edi? Ikki ustunning bo'laklarini qo'shib ko'ring.", alt: "Ikkita col-8: ikkinchisi pastda" },
    ru: { ctx: 'В строке две col-8. Вторая встала не рядом, а снизу.', q: 'Почему колонка B ушла вниз?', opts: ['Две колонки не влезают в строку', '8 + 8 = 16, это больше 12 долей', 'col-8 работает только на компьютере', 'Второй колонке нужен свой row'],
      ok: 'Точно! В строке 12 долей. Восемь и восемь не помещаются, и вторая колонка переходит на новую строку. А col-8 и col-4 поместятся.', hint: 'Из скольких долей состоит строка? Сложи доли двух колонок.', alt: 'Две col-8: вторая снизу' },
    en: { ctx: 'The row has two col-8 columns. The second one ended up below, not beside.', q: 'Why did column B drop down?', opts: ['Two columns never fit in one row', '8 + 8 = 16, more than 12 parts', 'col-8 only works on a computer', 'The second column needs its own row'],
      ok: 'Got it! A row has 12 parts. Eight and eight don’t fit, so the second column moves to a new line. col-8 and col-4 would fit.', hint: 'How many parts does a row have? Add up the parts of the two columns.', alt: 'Two col-8 columns: the second below' } }
];
