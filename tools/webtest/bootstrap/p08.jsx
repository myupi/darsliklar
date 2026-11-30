// =============================================================================
// ТЕСТЫ К УРОКУ 8 «gap и flex-wrap» (часть 2 урока Bootstrap 4 «Flex», 30.11.2026) — 5 вопросов.
// Тема части: число в gap-N — номер в таблице размеров, не пиксели (gap-5 — 16 px, gap-7 — 24 px, gap-9 — 32 px; таблица —
// на странице Gap сайта); gap работает только в ряду с d-flex (часть 1); flex-wrap переносит то, что не влезло,
// на новую строку (flex-column ставит всё столбиком) и пишется родителю, рядом с d-flex.
// Вопрос 1 (что значит число в gap-5) — прежний из l04.jsx (t3), 2 (таблица Gap с сайта), 3 (gap без d-flex),
// 4 (flex-wrap по образцу) и 5 (flex-wrap у картинки, а не у родителя) — новые.
// Верные ответы: D, B, A, C, B. Апостроф — только ASCII «'». Логотипы — logo.png из WQ_FILES (90×90): на телефоне
// (страница 360, поля 12) в ряд влезают три, четвёртый — нет; в вопросе 4 — три robot.png (160×120): влезают два.
// =============================================================================
const SLUG = 'flex';
const b4Box = (t) => `<div class="p-3 bg-warning">${t}</div>`;
const b4Boxes = (T) => [b4Box(T('Ali', 'Али', 'Ali')), b4Box(T('Vali', 'Вали', 'Vali')), b4Box(T('Lola', 'Лола', 'Lola'))];
const b4Wrap = (cls, kids) => `<div class="${cls}">\n${kids.map((k) => '  ' + k).join('\n')}\n</div>`;
const b4Logo = '<img src="logo.png" alt="">';
const b4Logos = (n, last) => Array.from({ length: n }, (_, i) => (i === n - 1 && last ? last : b4Logo));
const b4Robots = [1, 2, 3].map(() => '<img src="robot.png" alt="Robot">');
const b4Gap = () => `<h4>Gap</h4>\n<table class="table">\n${[['gap-3', '0.5rem', '8px'], ['gap-5', '1rem', '16px'], ['gap-7', '1.5rem', '24px'], ['gap-9', '2rem', '32px']]
  .map(([c, r, p]) => `<tr><td><code>.${c}</code></td><td>${r}</td><td>${p}</td></tr>`).join('\n')}\n</table>`;
const QS = [
  { id: 'bootstrap-04q2t1', target: 'bootstrap-04q2', ptype: 'Bootstrap', tag: 'gap', correct: 3,
    vis: (L) => { const T = aqL(L); const src = b4Wrap('d-flex gap-5', b4Boxes(T)); return <WqVis code={src} html={src} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Qutilar o'rtasida gap-5 bilan bo'sh joy paydo bo'ldi.", q: "gap-5 so'zidagi 5 raqami nimani bildiradi?", opts: ["Qutilar o'rtasida 5 piksel joy bor", "Qatorda ko'pi bilan 5 ta quti turadi", "Har bir quti 5 marta kattalashadi", "O'lchamlar jadvalidagi raqam"],
      ok: "Juda zo'r! Raqam piksel emas, jadvaldagi o'rin bo'ladi: gap-5 — 16 piksel, gap-9 esa 32 piksel.", hint: "Saytdagi Gap sahifasida jadval bor edi. gap-3 necha piksel edi: uch pikselmi yoki boshqa sonmi?", alt: "Orasida bo'sh joy bor uchta quti" },
    ru: { ctx: 'С gap-5 между коробками появился промежуток.', q: 'Что означает число 5 в gap-5?', opts: ['Между коробками 5 пикселей', 'В ряду не больше 5 коробок', 'Коробки станут в 5 раз больше', 'Номер размера в таблице'],
      ok: 'Отлично! Число — не пиксели, а место в таблице: gap-5 даёт 16 пикселей, а gap-9 — 32.', hint: 'На странице Gap сайта была таблица. Сколько пикселей было у gap-3: 3 или другое число?', alt: 'Три коробки с промежутками' },
    en: { ctx: 'gap-5 added space between the boxes.', q: 'What does the number 5 in gap-5 mean?', opts: ['5 pixels between the boxes', 'No more than 5 boxes in a row', 'Each box gets 5 times bigger', 'A number from the size table'],
      ok: 'Great! The number isn’t pixels, it’s a place in the table: gap-5 gives 16 pixels, and gap-9 gives 32.', hint: 'The Gap page on the site had a table. How many pixels was gap-3: 3 or another number?', alt: 'Three boxes with gaps between them' } },
  { id: 'bootstrap-04q2t2', target: 'bootstrap-04q2', ptype: 'Bootstrap', tag: 'gap-jadval', correct: 1, mono: true,
    vis: () => <WqVis html={b4Gap()} bs={BS_CSS} title="Gap · Bootstrap" vw={300} />,
    uz: { ctx: "Saytdagi Gap jadvaliga qarang. Rasmlar orasi 24 piksel bo'lishi kerak.", q: "class atributiga qaysi so'z yoziladi?", opts: ['gap-24', 'gap-7', 'gap-1.5rem', 'gap-9'],
      ok: "Ajoyib! Jadvalda 24 piksel gap-7 qatorida turibdi. So'zga piksel emas, jadvaldagi raqam yoziladi.", hint: "Jadvalning oxirgi ustunidan 24 pikselni toping-chi. U qaysi so'zning qatorida turibdi?", alt: "Saytdagi Gap o'lchamlari jadvali" },
    ru: { ctx: 'Посмотри на таблицу Gap с сайта. Между фото нужно 24 пикселя.', q: 'Какое слово написать в class?', opts: ['gap-24', 'gap-7', 'gap-1.5rem', 'gap-9'],
      ok: 'Здорово! 24 пикселя в таблице стоят в строке gap-7. В слово пишут номер из таблицы, а не пиксели.', hint: 'Найди 24px в последнем столбце таблицы. В строке какого слова он стоит?', alt: 'Таблица размеров Gap с сайта' },
    en: { ctx: 'Look at the Gap table from the site. The photos need 24 pixels between them.', q: 'Which word goes in class?', opts: ['gap-24', 'gap-7', 'gap-1.5rem', 'gap-9'],
      ok: 'Nice work! In the table, 24 pixels is in the gap-7 row. The word takes the table number, not pixels.', hint: 'Find 24px in the last column. Which word’s row is it in?', alt: 'The Gap size table from the site' } },
  { id: 'bootstrap-04q2t3', target: 'bootstrap-04q2', ptype: 'Bootstrap', tag: 'gap-dflex', correct: 0,
    vis: () => { const src = b4Wrap('gap-5', b4Logos(3)); return <WqVis code={src} html={src} bs={BS_CSS} vw={360} mark={[1]} />; },
    uz: { ctx: "gap-5 logotiplar o'rtasida 16 piksel joy berishi kerak edi. Lekin ular deyarli yopishib turibdi.", q: "Nimaga joy paydo bo'lmadi?", opts: ["Ota tegda d-flex yo'q", "gap-5 kichik, gap-16 kerak", "gap har bir rasmga yoziladi", "Rasmlarga img-fluid yetishmaydi"],
      ok: "To'ppa-to'g'ri! gap faqat d-flex bor qatorda ishlay oladi. d-flex bo'lmasa, gap so'zi hech narsa qilmaydi.", hint: "gap qatordagi bloklar orasini beradi. Qatorni qaysi so'z yaratadi, u kodda bormi?", alt: "Deyarli yopishib turgan uchta logotip" },
    ru: { ctx: 'gap-5 должен был дать 16 пикселей между логотипами. Но они почти слиплись.', q: 'Почему места не появилось?', opts: ['У родителя нет d-flex', 'gap-5 мало, нужен gap-16', 'gap пишут каждой картинке', 'Картинкам не хватает img-fluid'],
      ok: 'Верно! gap работает только в ряду с d-flex. Без d-flex слово gap ничего не делает.', hint: 'gap задаёт расстояние между блоками ряда. Какое слово делает ряд, и есть ли оно в коде?', alt: 'Три почти слипшихся логотипа' },
    en: { ctx: 'gap-5 should have put 16 pixels between the logos. But they’re almost stuck together.', q: 'Why didn’t any space appear?', opts: ['The parent has no d-flex', 'gap-5 is small, use gap-16', 'gap goes on each picture', 'The pictures lack img-fluid'],
      ok: 'Right! gap only works in a row with d-flex. Without d-flex, the word gap does nothing.', hint: 'gap sets the space between blocks in a row. Which word makes the row, and is it in the code?', alt: 'Three logos almost stuck together' } },
  { id: 'bootstrap-04q2t4', target: 'bootstrap-04q2', ptype: 'Bootstrap', tag: 'flex-wrap', correct: 2, mono: true,
    vis: () => <WqVis code={b4Wrap('d-flex gap-3 ___', b4Robots)} html={b4Wrap('d-flex gap-3 flex-wrap', b4Robots)} bs={BS_CSS} vw={360} mark={[1]} />,
    uz: { ctx: "Robot rasmlari telefonga sig'madi. Ortiqchasi sahifadagidek pastga tushsin.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['flex-column', 'flex-nowrap', 'flex-wrap', 'justify-content-between'],
      ok: "Xuddi shunday! flex-wrap sig'magan blokni keyingi qatorga o'tkazadi. flex-column esa hammasini ustunga tizib qo'yardi.", hint: "Sahifada ikkita rasm qatorda qolgan, bittasi pastga tushgan. Darsdagi telefon misolida qaysi so'z shunday qilgan edi?", alt: "Ikkitasi qatorda, bittasi pastda turgan rasmlar" },
    ru: { ctx: 'Фото роботов не влезли в телефон. Лишнее пусть уйдёт вниз, как на странице.', q: 'Что пишется на пустое место?', opts: ['flex-column', 'flex-nowrap', 'flex-wrap', 'justify-content-between'],
      ok: 'Именно! flex-wrap переносит то, что не влезло, на новую строку. А flex-column выстроил бы всё столбиком.', hint: 'На странице два фото остались в ряду, одно ушло вниз. Какое слово так делало в уроке с телефоном?', alt: 'Два фото в ряду и одно внизу' },
    en: { ctx: 'The robot photos don’t fit the phone. Move the extra one down, like on the page.', q: 'Which word goes in the empty spot?', opts: ['flex-column', 'flex-nowrap', 'flex-wrap', 'justify-content-between'],
      ok: 'Exactly! flex-wrap moves what doesn’t fit to a new line. flex-column would stack everything in a column.', hint: 'On the page, two photos stay in the row and one drops down. Which word did that in the lesson’s phone example?', alt: 'Two photos in a row and one below' } },
  { id: 'bootstrap-04q2t5', target: 'bootstrap-04q2', ptype: 'Bootstrap', tag: 'flex-wrap-ota', correct: 1,
    vis: () => { const src = b4Wrap('d-flex gap-3', b4Logos(4, '<img src="logo.png" class="flex-wrap" alt="">')); return <WqVis code={src} html={src} bs={BS_CSS} vw={360} mark={[5]} />; },
    uz: { ctx: "flex-wrap yozildi, lekin to'rtinchi logotip baribir telefonga sig'madi.", q: "Nimaga logotip sig'madi?", opts: ["gap-3 logotipni itarib chiqardi", "flex-wrap ota tegda turishi kerak", "flex-wrap beshta rasmdan boshlab ishlaydi", "Rasmga img-fluid ham kerak edi"],
      ok: "Hammasi joy-joyida! Qatorni ota teg boshqaradi, shuning uchun flex-wrap ham d-flex yoniga yoziladi. Rasmning o'zida u ishlamaydi.", hint: "d-flex qaysi tegda turibdi? Qatorni boshqaradigan so'zlar qayerga yozilishi kerak?", alt: "To'rtinchi logotip ekrandan chiqib ketgan sahifa" },
    ru: { ctx: 'flex-wrap написали, а четвёртый логотип всё равно не влез в телефон.', q: 'Почему логотип не влез?', opts: ['gap-3 вытолкнул этот логотип', 'flex-wrap пишут родителю', 'flex-wrap работает от 5 картинок', 'Картинке нужен ещё img-fluid'],
      ok: 'В точку! Рядом управляет родитель, поэтому flex-wrap пишут рядом с d-flex. У самой картинки он не работает.', hint: 'У какого тега стоит d-flex? Куда пишут слова, которые управляют рядом?', alt: 'Четвёртый логотип вылез за экран' },
    en: { ctx: 'We wrote flex-wrap, but the fourth logo still doesn’t fit on the phone.', q: 'Why doesn’t the logo fit?', opts: ['gap-3 pushed the logo off screen', 'flex-wrap goes on the parent', 'flex-wrap needs five or more pictures', 'The picture also needs img-fluid'],
      ok: 'Spot on! The parent controls the row, so flex-wrap goes next to d-flex. On the picture itself it does nothing.', hint: 'Which tag has d-flex? Where do the words that control the row go?', alt: 'The fourth logo sticking out of the screen' } }
];
