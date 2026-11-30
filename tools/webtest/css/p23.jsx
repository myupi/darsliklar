// =============================================================================
// ТЕСТЫ К УРОКУ 23 «relative и absolute» (часть 1 урока CSS 12 «Позиционирование», 29.11.2026) — 5 вопросов.
// Тема части: position: relative (сдвиг от своего места, место остаётся пустым; top толкает вниз, bottom — вверх, left — вправо),
// absolute (выходит из потока, держится за якорь — родителя с relative, без якоря — за страницу, углы top / right / bottom / left).
// fixed и поломки — во второй части, здесь их нет (из вариантов прежних вопросов fixed убран).
// Прежние из l12.jsx: 1 (relative на пустом месте) — №1, 4 (якорь: relative у карточки) — №2, 5 (сдвиги — угол метки) — №5.
// Новые: 2 (куда сдвинут bottom и left у relative), 3 (absolute выходит из потока: сосед занимает место).
// Верные ответы: D, A, B, C, A. Апостроф — только ASCII «'»; langar — якорь.
// =============================================================================
const SLUG = 'pozicionirovanie';
// Страницы урока: ряд из трёх коробок и карточка игры с меткой.
const C12_BOX = '.qator { display: flex; gap: 12px; } .q { width: 70px; height: 70px; border-radius: 10px; background: #C4B5FD; } .ikki { background: #FA4F28; }';
const c12Boxes = () => '<div class="qator"><div class="q"></div><div class="q ikki"></div><div class="q"></div></div><p style="margin-top:40px">&nbsp;</p>';
const C12_CARD = '.karta { width: 220px; padding: 18px; border-radius: 14px; background: #EDE9FE; } .karta b { font-size: 18px; } .karta p { margin: 6px 0 0; } .belgi { padding: 4px 10px; border-radius: 8px; background: #FA4F28; color: #fff; font-size: 12px; font-weight: bold; }';
const c12Card = (T) => `<div class="karta"><b>${T('Kosmik poyga', 'Космогонка', 'Space race')}</b><p>${T("Yangi o'yin", 'Новая игра', 'A new game')}</p><span class="belgi">${T('YANGI', 'НОВОЕ', 'NEW')}</span></div>`;
const QS = [
  { id: 'css-12q1t1', target: 'css-12q1', ptype: 'CSS', tag: 'relative', correct: 3, mono: true,
    vis: () => <WqVis file="style.css" code={`.ikki {\n  position: ___;\n  top: 20px;\n  left: 40px;\n}`} mark={[2]}
      html={c12Boxes()} css={C12_BOX + ' .ikki { position: relative; top: 20px; left: 40px; }'} />,
    uz: { ctx: "Ikkinchi quti o'z joyidan siljidi, joyi esa bo'm-bo'sh qoldi.", q: "Bo'sh joyga qaysi qiymat yoziladi?", opts: ['absolute', 'static', 'top', 'relative'],
      ok: "To'ppa-to'g'ri! relative qutini o'z joyidan suradi, eski joyi esa bo'sh turadi.", hint: "Quti siljidi, eski joyi esa bo'sh qoldi. Qaysi qiymat qutini suradi-yu, joyini bo'sh qoldiradi?", alt: "Siljigan quti va bo'sh joy" },
    ru: { ctx: 'Вторая коробка сдвинулась со своего места, а её место осталось пустым.', q: 'Какое значение пишется на пустое место?', opts: ['absolute', 'static', 'top', 'relative'],
      ok: 'Верно! relative сдвигает коробку от её места, а старое место остаётся пустым.', hint: 'Коробка сдвинулась, а её старое место пустует. Какое значение сдвигает коробку и оставляет место пустым?', alt: 'Сдвинутая коробка и пустое место' },
    en: { ctx: 'The second box moved from its place, and its place stayed empty.', q: 'Which value goes in the empty spot?', opts: ['absolute', 'static', 'top', 'relative'],
      ok: 'Right! relative moves the box from its own place, and the old place stays empty.', hint: 'The box moved, and its old place is empty. Which value moves the box and leaves its place empty?', alt: 'A moved box and an empty gap' } },
  { id: 'css-12q1t2', target: 'css-12q1', ptype: 'CSS', tag: 'offset', correct: 0,
    vis: () => <WqVis file="style.css" code={`.ikki {\n  position: relative;\n  bottom: 20px;\n  left: 40px;\n}`} mark={[3, 4]} />,
    uz: { ctx: "Ikkinchi quti relative bo'lib turibdi, kodda esa ikkita siljish yozilgan.", q: "Quti qayoqqa siljiydi?", opts: ["Tepaga va o'ngga", "Pastga va o'ngga", "Tepaga va chapga", "Pastga va chapga"],
      ok: "Mana, shunday! bottom pastdan masofa beradi, quti tepaga ko'tariladi. left chapdan masofa beradi, quti o'ngga suriladi.", hint: "top, bottom, left, right so'zlari qaysi tomondan uzoqlashishni aytadi. Quti pastdan uzoqlashsa, qayoqqa ketadi?", alt: "Ikkita siljishli qoida" },
    ru: { ctx: 'Вторая коробка — relative, а в коде записаны два сдвига.', q: 'Куда сдвинется коробка?', opts: ['Вверх и вправо', 'Вниз и вправо', 'Вверх и влево', 'Вниз и влево'],
      ok: 'Вот так! bottom — отступ снизу, поэтому коробка поднимается. left — отступ слева, и она уезжает вправо.', hint: 'Слова top, bottom, left, right говорят, от какой стороны отойти. Если коробка отходит от низа, куда она идёт?', alt: 'Правило с двумя сдвигами' },
    en: { ctx: 'The second box is relative, and the code has two offsets.', q: 'Which way will the box move?', opts: ['Up and to the right', 'Down and to the right', 'Up and to the left', 'Down and to the left'],
      ok: 'There you go! bottom is the distance from the bottom, so the box goes up. left is the distance from the left, so it goes right.', hint: 'The words top, bottom, left and right say which side to move away from. If the box moves away from the bottom, which way does it go?', alt: 'A rule with two offsets' } },
  { id: 'css-12q1t3', target: 'css-12q1', ptype: 'CSS', tag: 'flow', correct: 1,
    vis: () => <WqVis file="style.css" code={`.ikki {\n  position: absolute;\n  top: 100px;\n  left: 12px;\n}`} mark={[2]}
      html={c12Boxes()} css={C12_BOX + ' .ikki { position: absolute; top: 100px; left: 12px; }'} />,
    uz: { ctx: "Uchta quti edi. Ikkinchisiga absolute berdik: u pastga tushdi, qolgan ikkitasi yonma-yon qoldi.", q: "Nimaga uchinchi quti surilib qoldi?", opts: ["absolute eski joyni saqlab qoladi", "Ikkinchisi oqimdan chiqdi, joyi bo'sh", "top qo'shnilarni ham tortib ketadi", "Uchinchi quti ham absolute bo'lgan"],
      ok: "Topdingiz! absolute elementni oqimdan chiqaradi, qo'shnilar esa bo'shagan joyni shu zahoti egallaydi.", hint: "Ikkinchi quti o'z joyini tashlab ketdi. relative bilan solishtiring: u eski joyini nima qilar edi?", alt: "Pastga tushgan quti va yonma-yon turgan ikkitasi" },
    ru: { ctx: 'Три коробки. У второй absolute: она ушла вниз, две другие рядом.', q: 'Почему третья сдвинулась?', opts: ['absolute сохраняет старое место', 'Вторая вышла, и место пусто', 'top тянет за собой соседей', 'Третья коробка тоже absolute'],
      ok: 'Именно! absolute вынимает элемент из потока, соседи занимают его место.', hint: 'Вторая коробка ушла со своего места. Сравни с relative: что тот делал со старым местом?', alt: 'Коробка ушла вниз, две другие рядом' },
    en: { ctx: 'Three boxes in a row. The second got absolute: it went down, the other two sit side by side.', q: 'Why did the third box slide over?', opts: ['absolute holds on to the old place', 'Box 2 left the flow, place is free', 'top pulls the neighbours along too', 'The third box became absolute too'],
      ok: 'Spot on! absolute takes an element out of the flow, and the neighbours take the freed place.', hint: 'The second box left its place. Compare with relative: what did it do with the old place?', alt: 'One box went down, the other two are side by side' } },
  { id: 'css-12q1t4', target: 'css-12q1', ptype: 'CSS', tag: 'anchor', correct: 2, mono: true,
    // Только код: с длинными вариантами-кодом окно страницы на маленьком телефоне не помещается.
    vis: () => <WqVis file="style.css" code={`.karta {\n  padding: 18px;\n}\n.belgi {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n}`} mark={[5]} />,
    uz: { ctx: "Belgi kartochkaning emas, sahifaning burchagiga chiqib ketdi.", q: "Qaysi qator uni kartochka burchagiga qaytaradi?", opts: ['.belgi { position: relative; }', '.karta { top: 0px; }', '.karta { position: relative; }', '.karta { position: static; }'],
      ok: "Qoyil! Kartochkaga relative berdik: u langar bo'ldi, belgi endi uning burchagiga yopishadi.", hint: "absolute belgi eng yaqin langarni qidiradi. Langar yo'q bo'lsa, sahifaga yopishadi. Kim langar bo'lishi kerak?", alt: "Belgi sahifaning o'ng yuqori burchagida" },
    ru: { ctx: 'Метка ушла не в угол карточки, а в угол страницы.', q: 'Какая строка вернёт её в угол карточки?', opts: ['.belgi { position: relative; }', '.karta { top: 0px; }', '.karta { position: relative; }', '.karta { position: static; }'],
      ok: 'Здорово! У карточки relative — она стала якорем, и метка absolute теперь берёт её угол.', hint: 'У метки с absolute нет своего места: она ищет ближайший якорь. Нет якоря — держится за страницу. Кто должен стать якорем?', alt: 'Метка в правом верхнем углу страницы' },
    en: { ctx: 'The label went to the page’s corner, not the card’s.', q: 'Which line brings it back to the card’s corner?', opts: ['.belgi { position: relative; }', '.karta { top: 0px; }', '.karta { position: relative; }', '.karta { position: static; }'],
      ok: 'Nice work! The card got relative, so it became the anchor, and the absolute label now takes its corner.', hint: 'An absolute label looks for the nearest anchor. With no anchor it sticks to the page. Who should be the anchor?', alt: 'The label in the top right corner of the page' } },
  { id: 'css-12q1t5', target: 'css-12q1', ptype: 'CSS', tag: 'corner', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis html={c12Card(T)} css={C12_CARD + ' .karta { position: relative; } .belgi { position: absolute; bottom: 0px; left: 0px; }'} />; },
    uz: { ctx: "Kartochka langar, belgi esa absolute. Belgi qayerda turganiga qarang.", q: "Qaysi siljishlar belgini shu yerga qo'ydi?", opts: ['bottom: 0px; left: 0px;', 'top: 0px; left: 0px;', 'bottom: 0px; right: 0px;', 'top: 0px; right: 0px;'],
      ok: "Juda zo'r! bottom belgini pastki chetga, left esa chap chetga yopishtiradi.", hint: "Belgi pastdami yoki tepadami? Chapdami yoki o'ngdami? Har biriga bitta so'z kerak.", alt: "Kartochkaning chap pastki burchagidagi belgi" },
    ru: { ctx: 'Карточка — якорь, метка — absolute. Посмотри, где стоит метка.', q: 'Какие сдвиги поставили метку сюда?', opts: ['bottom: 0px; left: 0px;', 'top: 0px; left: 0px;', 'bottom: 0px; right: 0px;', 'top: 0px; right: 0px;'],
      ok: 'Отлично! bottom прижимает метку к нижнему краю, а left — к левому.', hint: 'Метка внизу или вверху? Слева или справа? На каждое — своё слово.', alt: 'Метка в левом нижнем углу карточки' },
    en: { ctx: 'The card is the anchor and the label is absolute. Look where the label is.', q: 'Which offsets put the label here?', opts: ['bottom: 0px; left: 0px;', 'top: 0px; left: 0px;', 'bottom: 0px; right: 0px;', 'top: 0px; right: 0px;'],
      ok: 'Great! bottom pins the label to the bottom edge, and left pins it to the left edge.', hint: 'Is the label at the bottom or the top? Left or right? Each needs its own word.', alt: 'A label in the bottom left corner of the card' } }
];
