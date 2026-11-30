// =============================================================================
// ТЕСТЫ К УРОКУ 11 КУРСА CSS «Ширина в px и в процентах» (часть 1 урока 6 «Размеры элементов», 29.11.2026) — 5 вопросов.
// Тема части: width, число и px вплотную, у фото только width — высота подстроится сама, проценты — часть родителя
// (здесь body во всё окно; 100% — вся его ширина), px не меняется, а проценты меняются вместе с окном. Вопросы 1 (200px), 3 (50% и 200px при узком окне)
// и 5 (25% от 400) — прежние из l06.jsx (№ 1, № 2, № 5), 2 (у фото только width) и 4 (на всю ширину — 100%) — новые.
// Высота (height), растянутое фото и поломки размеров — часть 2, их здесь нет. Верные ответы: D, A, C, B, A.
// Апостроф — только ASCII «'». Картинка — код и/или честная страница (WqVis).
// =============================================================================
const SLUG = 'razmery';
const QS = [
  { id: 'css-06q1t1', target: 'css-06q1', ptype: 'CSS', tag: 'px', correct: 3, mono: true,
    vis: () => <WqVis file="style.css" code={`img {\n  width: ___;\n}`} mark={[2]} />,
    uz: { ctx: "Surat kengligi 200 piksel bo'lishi kerak.", q: "Bo'sh joyga nima yoziladi?", opts: ['200', '200 px', 'px200', '200px'],
      ok: "To'ppa-to'g'ri! Son va px birga, o'rtasida bo'sh joysiz yoziladi.", hint: "Brauzer faqat son bilan nima qilishni bilmaydi: yonida o'lchov birligi bo'lishi kerak. Birlik songa yopishib turadimi?", alt: "Bo'sh joyli CSS qoidasi" },
    ru: { ctx: 'Фото должно быть шириной 200 пикселей.', q: 'Что написать на пустое место?', opts: ['200', '200 px', 'px200', '200px'],
      ok: 'Верно! Число и px пишутся вместе, без пробела.', hint: 'Браузер не знает, что делать с одним числом: рядом нужна единица. Единица стоит вплотную к числу?', alt: 'CSS-правило с пустым местом' },
    en: { ctx: 'The photo must be 200 pixels wide.', q: 'What goes in the empty spot?', opts: ['200', '200 px', 'px200', '200px'],
      ok: 'Right! The number and px go together, with no space.', hint: 'The browser doesn’t know what to do with a bare number: it needs a unit. Is the unit right next to the number?', alt: 'A CSS rule with an empty spot' } },
  { id: 'css-06q1t2', target: 'css-06q1', ptype: 'CSS', tag: 'img', correct: 0,
    vis: () => <WqVis file="style.css" code={`img {\n  width: 150px;\n}`} mark={[2]}
      html={`<img src="tog.png" alt="tog'">`} css={`img{width:150px;display:block}`} />,
    uz: { ctx: "Kodi tog'ning suratiga faqat kenglik berdi: balandlik haqida bitta qator ham yozmadi.", q: "Suratning balandligi qanday bo'ladi?", opts: ["Balandlik o'zi moslashadi, surat cho'zilmaydi", "150 piksel bo'ladi, kengligiga teng", "Surat faylidagi asl balandligi qoladi", "Balandligi berilmagani uchun surat yo'qolib qoladi"],
      ok: "Xuddi shunday! Suratga bitta o'lcham yozsak, ikkinchisini brauzer o'zi hisoblab, cho'zmasdan moslab qo'yadi.", hint: "Esingizdami, telefonda suratni ikki barmoq bilan kichraytirsak, u qiyshaymas edi? Bu yerda balandlik qanday bo'larkin?", alt: "Kengligi berilgan tog' surati" },
    ru: { ctx: 'Коди задал фото гор только ширину, без высоты.', q: 'Какой будет высота фото?', opts: ['Подстроится сама, не исказится', '150 пикселей, как и ширина', 'Останется высота из файла фото', 'Фото пропадёт: высоты нет'],
      ok: 'Именно! Задан один размер: второй браузер подберёт сам, без искажений.', hint: 'Помнишь, как фото уменьшают двумя пальцами: оно не искажается. А что с высотой здесь?', alt: 'Фото гор с заданной шириной' },
    en: { ctx: 'Kodi gave the mountain photo only a width: he didn’t write a single line about the height.', q: 'What will the photo’s height be?', opts: ['The height adjusts itself, so nothing stretches', 'A hundred and fifty pixels, the same as the width', 'The height stays as written in the photo file', 'With no height the photo disappears from the page'],
      ok: 'Exactly! When a photo gets just one size, the browser works out the other and fits it so the photo isn’t stretched.', hint: 'Remember shrinking a photo on a phone with two fingers: it doesn’t get distorted. So what happens to the height here?', alt: 'A mountain photo with a set width' } },
  { id: 'css-06q1t3', target: 'css-06q1', ptype: 'CSS', tag: 'percent', correct: 2,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`p {\n  width: 50%;\n}\nh1 {\n  width: 200px;\n}`}
      html={`<h1>${T('Sarlavha', 'Заголовок', 'Heading')}</h1><p>${T('Abzas', 'Абзац', 'Paragraph')}</p>`}
      css={`body{margin:0;padding:8px}h1{width:200px;background:#FFEDD5;font-size:22px;margin:0 0 8px}p{width:50%;background:#CCFBF1;margin:0;padding:4px 0}`} />; },
    uz: { ctx: "Brauzer oynasini toraytirib ko'ramiz.", q: "Qaysi element oyna bilan birga torayadi?", opts: ['Ikkalasi ham', 'Hech biri', 'Faqat p (50 foiz)', 'Faqat h1 (200 piksel)'],
      ok: "Mana, shunday! 50 foiz — p turgan body tegining yarmi: oyna toraysa, body ham, uning yarmi ham torayadi. 200px esa doim bir xil.", hint: "Qaysi qiymat oynaga qarab o'zgaradi: aniq piksel yoki foiz?", alt: "Kod va brauzer oynasi" },
    ru: { ctx: 'Сужаем окно браузера.', q: 'Какой элемент тоже станет уже?', opts: ['Оба', 'Ни один', 'Только p (50%)', 'Только h1 (200px)'],
      ok: 'Вот так! 50% — половина body, в котором лежит p: окно уже — body уже, и половина уже. А 200px всегда одинаковые.', hint: 'Какое значение зависит от окна: точные пиксели или проценты?', alt: 'Код и окно браузера' },
    en: { ctx: 'We make the browser window narrower.', q: 'Which element gets narrower too?', opts: ['Both', 'Neither', 'Only p (50%)', 'Only h1 (200px)'],
      ok: 'There you go! 50% is half of the body the p sits in: narrower window, narrower body, narrower half. 200px always stays the same.', hint: 'Which value depends on the window: exact pixels or percent?', alt: 'Code and a browser window' } },
  { id: 'css-06q1t4', target: 'css-06q1', ptype: 'CSS', tag: 'percent', correct: 1, mono: true,
    vis: () => <WqVis file="style.css" code={`img {\n  width: 120px;\n}`} mark={[2]}
      html={`<img src="tog.png" alt="tog'">`} css={`img{width:120px;display:block}`} />,
    uz: { ctx: "Surat kichkina bo'lib qoldi. Kodi uni sahifaning butun eniga yoymoqchi.", q: "Qaysi qatorni yozamiz?", opts: ['width: 100px;', 'width: 100%;', 'width: 100;', 'width: 1000px;'],
      ok: "Juda zo'r! Yuz foiz — surat turgan body tegining butun eni: oyna qanchalik keng bo'lmasin, surat body bo'ylab to'liq yoyiladi.", hint: "Butun kenglik necha foiz bo'ladi? Esingizda bo'lsin: birligi yo'q son ishlamaydi.", alt: "Kichkina surat" },
    ru: { ctx: 'Фото получилось маленьким. Коди хочет растянуть его на всю ширину страницы.', q: 'Какую строку напишем?', opts: ['width: 100px;', 'width: 100%;', 'width: 100;', 'width: 1000px;'],
      ok: 'Отлично! Сто процентов — вся ширина родителя, здесь это body: какое бы окно ни было, фото растянется на всё место.', hint: 'Сколько процентов — это вся ширина? И помни: число без единицы не работает.', alt: 'Маленькое фото' },
    en: { ctx: 'The photo came out small. Kodi wants to stretch it across the full width of the page.', q: 'Which line should we write?', opts: ['width: 100px;', 'width: 100%;', 'width: 100;', 'width: 1000px;'],
      ok: 'Great! One hundred percent is the full width of the parent, here the body: however wide the window is, the photo fills it.', hint: 'What percentage is the full width? And remember: a number without a unit doesn’t work.', alt: 'A small photo' } },
  { id: 'css-06q1t5', target: 'css-06q1', ptype: 'CSS', tag: 'percent', correct: 0,
    vis: () => <WqVis vw={400} file="style.css" code={`.quti {\n  width: 25%;\n}`}
      html={`<div class="o">body: 400px</div><div class="quti">?</div>`} css={`body{margin:0}.o{background:#E2E8F0;text-align:center;font:700 14px Arial;padding:4px 0}.quti{width:25%;background:#FA4F28;color:#fff;text-align:center;font:700 18px Arial;padding:6px 0;margin-top:6px}`} />,
    uz: { ctx: "Quti body tegining ichida turibdi. body tegining eni — 400 piksel.", q: "Quti necha piksel keng bo'ladi?", opts: ['100px', '25px', '250px', '400px'],
      ok: "Ha, to'g'ri hisobladingiz! 25 foiz — body enining to'rtdan biri: 400 sonining to'rtdan biri 100.", hint: "25 foiz butun kenglikning qancha qismi? Yarmi 50 foiz bo'lsa, 25 foiz undan ham kichik.", alt: "Oyna va undagi quti" },
    ru: { ctx: 'Коробка лежит в body. Ширина body — 400 пикселей.', q: 'Какой будет ширина коробки?', opts: ['100px', '25px', '250px', '400px'],
      ok: 'Да, посчитано верно! 25% — четверть ширины body: четверть от 400 — это 100.', hint: 'Какая часть всей ширины — 25%? Если половина — 50%, то 25% ещё меньше.', alt: 'Окно и коробка в нём' },
    en: { ctx: 'The box sits in the body. The body is 400 pixels wide.', q: 'How wide will the box be?', opts: ['100px', '25px', '250px', '400px'],
      ok: 'Yes, you counted right! 25% is a quarter of the body’s width: a quarter of 400 is 100.', hint: 'What part of the full width is 25%? If half is 50%, then 25% is even less.', alt: 'A window with a box in it' } }
];
