// =============================================================================
// ТЕСТЫ К УРОКУ 24 «fixed, отступы и поломки» (часть 2 урока CSS 12 «Позиционирование», 29.11.2026) — 5 вопросов.
// Тема части: position: fixed (прилипает к окну, не уезжает при прокрутке; absolute уезжает со страницей), сдвиги top / right /
// bottom / left только вместе с position, поломки (нет position, опечатка positon, нет px у числа).
// Прежние из l12.jsx: 1 (fixed на пустом месте) — №3, 3 (top и left без position) — №4.
// Новые: 2 (что будет с absolute-кнопкой при прокрутке), 4 (найти строку: опечатка positon), 5 (px у сдвига).
// Верные ответы: B, D, A, B, D. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'pozicionirovanie';
// Страницы урока: ряд из трёх коробок и карточка игры с меткой.
const C12_BOX = '.qator { display: flex; gap: 12px; } .q { width: 70px; height: 70px; border-radius: 10px; background: #C4B5FD; } .ikki { background: #FA4F28; }';
const c12Boxes = () => '<div class="qator"><div class="q"></div><div class="q ikki"></div><div class="q"></div></div><p style="margin-top:40px">&nbsp;</p>';
const C12_CARD = '.karta { width: 220px; padding: 18px; border-radius: 14px; background: #EDE9FE; } .karta b { font-size: 18px; } .karta p { margin: 6px 0 0; } .belgi { padding: 4px 10px; border-radius: 8px; background: #FA4F28; color: #fff; font-size: 12px; font-weight: bold; }';
const c12Card = (T) => `<div class="karta"><b>${T('Kosmik poyga', 'Космогонка', 'Space race')}</b><p>${T("Yangi o'yin", 'Новая игра', 'A new game')}</p><span class="belgi">${T('YANGI', 'НОВОЕ', 'NEW')}</span></div>`;
const QS = [
  { id: 'css-12q2t1', target: 'css-12q2', ptype: 'CSS', tag: 'fixed', correct: 1, mono: true,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  position: ___;\n  bottom: 10px;\n  right: 10px;\n}`} mark={[2]} />,
    uz: { ctx: "Sahifa uzun. Pastga aylantirganda ham «Yuqoriga» tugmasi oyna burchagida qolsin.", q: "Bo'sh joyga qaysi qiymat yoziladi?", opts: ['absolute', 'fixed', 'relative', 'static'],
      ok: "Mana, shunday! fixed tugmani oynaga mahkamlaydi: sahifa aylanadi, tugma esa joyida turadi.", hint: "Tugma oynaning o'zida qolishi kerak, sahifa bilan birga aylanmasligi kerak. Qaysi qiymat tugmani oynaga bog'laydi?", alt: "position qiymati bo'sh qoida" },
    ru: { ctx: 'Страница длинная. Кнопка «Наверх» должна оставаться в углу окна и при прокрутке.', q: 'Какое значение пишется на пустое место?', opts: ['absolute', 'fixed', 'relative', 'static'],
      ok: 'Вот так! fixed прикрепляет кнопку к окну: страница прокручивается, а кнопка стоит на месте.', hint: 'Кнопка должна остаться в самом окне и не прокручиваться вместе со страницей. Какое значение привязывает кнопку к окну?', alt: 'Правило с пустым значением position' },
    en: { ctx: 'The page is long. The “Top” button must stay in the window’s corner even when you scroll.', q: 'Which value goes in the empty spot?', opts: ['absolute', 'fixed', 'relative', 'static'],
      ok: 'There you go! fixed pins the button to the window: the page scrolls, the button stays put.', hint: 'The button has to stay in the window itself and not scroll with the page. Which value ties the button to the window?', alt: 'A rule with an empty position value' } },
  { id: 'css-12q2t2', target: 'css-12q2', ptype: 'CSS', tag: 'scroll', correct: 3,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  position: absolute;\n  bottom: 10px;\n  right: 10px;\n}`} mark={[2]} />,
    uz: { ctx: "Sahifa uzun. Boshida tugma o'ng pastki burchakda ko'rinib turibdi.", q: "Sahifani pastga aylantirsangiz, tugma nima bo'ladi?", opts: ["Oynaning o'ng pastki burchagida qoladi", "Eng yaqin langarning burchagiga o'tadi", "Oynaning o'ng tepa burchagiga o'tadi", "Sahifa bilan birga tepaga ketadi"],
      ok: "Qoyil! absolute tugmani sahifaga yopishtiradi, shuning uchun sahifa aylansa, tugma ham birga ketadi.", hint: "absolute tugma nimaga bog'langan: oynagami yoki sahifagami? Sahifani pastga aylantirsangiz, sahifaning o'zi qayoqqa ketadi?", alt: "absolute tugma qoidasi" },
    ru: { ctx: 'Страница длинная. В самом начале кнопка видна в правом нижнем углу.', q: 'Что будет с кнопкой, если прокрутить страницу вниз?', opts: ['Останется в правом нижнем углу окна', 'Перейдёт в угол ближайшего якоря', 'Перейдёт в правый верхний угол окна', 'Уедет вверх вместе со страницей'],
      ok: 'Точно! absolute привязывает кнопку к странице, поэтому при прокрутке она уезжает вместе с ней.', hint: 'К чему привязана кнопка: к окну или к странице? Куда уезжает сама страница, когда её прокручиваешь вниз?', alt: 'Правило кнопки с absolute' },
    en: { ctx: 'The page is long. At the start, the button is visible in the bottom right corner.', q: 'What happens to the button if you scroll the page down?', opts: ['It stays in the bottom right corner of the window', 'It moves to the corner of the nearest anchor', 'It moves to the top right corner of the window', 'It scrolls up away with the page'],
      ok: 'Nice work! absolute ties the button to the page, so when you scroll, it goes away with the page.', hint: 'What is the button tied to: the window or the page? Where does the page itself go when you scroll down?', alt: 'The rule of a button with absolute' } },
  { id: 'css-12q2t3', target: 'css-12q2', ptype: 'CSS', tag: 'debug', correct: 0,
    vis: () => <WqVis file="style.css" code={`.ikki {\n  top: 30px;\n  left: 30px;\n}`} html={c12Boxes()} css={C12_BOX + ' .ikki { top: 30px; left: 30px; }'} />,
    uz: { ctx: "Kod yozildi, lekin to'q sariq quti joyidan qimirlamadi.", q: "Quti nimaga siljimadi?", opts: ['position yozilmagan', "top manfiy bo'lishi kerak", 'px yozmaslik kerak edi', 'top va left birga ishlamaydi'],
      ok: "To'ppa-to'g'ri! top va left faqat position bor joyda ishlay oladi. position yo'q bo'lsa, ular uxlab yotadi.", hint: "Darsdagi siljishlar esingizdami? top va left yonida qoidada yana nima turar edi?", alt: "Joyidan siljimagan quti" },
    ru: { ctx: 'Код написан, а оранжевая коробка не сдвинулась.', q: 'Почему коробка не сдвинулась?', opts: ['Не написан position', 'top должен быть отрицательным', 'px писать не нужно было', 'top и left не работают вместе'],
      ok: 'Верно! top и left работают только там, где есть position. Без position они спят.', hint: 'Вспомни сдвиги из урока: что ещё стояло в правиле перед top и left?', alt: 'Коробка, которая не сдвинулась' },
    en: { ctx: 'The code is written, but the orange box didn’t move.', q: 'Why didn’t the box move?', opts: ['position is missing', 'top must be negative', 'There should be no px', 'top and left don’t work together'],
      ok: 'Right! top and left only work where there is a position. Without it they do nothing.', hint: 'Remember the moves in the lesson: what else was in the rule before top and left?', alt: 'A box that did not move' } },
  { id: 'css-12q2t4', target: 'css-12q2', ptype: 'CSS', tag: 'typo', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.karta {\n  position: relative;\n}\n.belgi {\n  positon: absolute;\n  top: 0px;\n  right: 0px;\n}`}
      html={c12Card(T)} css={C12_CARD + ' .karta { position: relative; } .belgi { positon: absolute; top: 0px; right: 0px; }'} />; },
    uz: { ctx: "Belgi burchakka bormadi, matn ichida qoldi.", q: "Qaysi qator ishlamayapti?", opts: ['position: relative;', 'positon: absolute;', 'top: 0px;', 'right: 0px;'],
      ok: "Ana, topdingiz! positon so'zida harf tushib qolgan: brauzer uni bilmaydi va qatorni o'tkazib yuboradi.", hint: "Qoidalarni sahifa bilan solishtiring: belgi nimaga burchakka bormadi? So'zlarni harfma-harf o'qing.", alt: "Burchakka bormagan belgi va kartochka kodi" },
    ru: { ctx: 'Метка не ушла в угол, осталась в тексте.', q: 'Какая строка не работает?', opts: ['position: relative;', 'positon: absolute;', 'top: 0px;', 'right: 0px;'],
      ok: 'Есть! В слове positon пропала буква, такого свойства браузер не знает и выбрасывает строку.', hint: 'Сравни каждое правило со страницей: почему метка не ушла в угол? Прочитай слова по буквам.', alt: 'Метка, не ушедшая в угол, и код карточки' },
    en: { ctx: 'The badge stayed in the text, not the corner.', q: 'Which line doesn’t work?', opts: ['position: relative;', 'positon: absolute;', 'top: 0px;', 'right: 0px;'],
      ok: 'Found it! positon is missing a letter: the browser doesn’t know it and skips the line.', hint: 'Compare each rule with the page: why didn’t the badge go to the corner? Read the words letter by letter.', alt: 'A badge that stayed in the text and the card code' } },
  { id: 'css-12q2t5', target: 'css-12q2', ptype: 'CSS', tag: 'unit', correct: 3, mono: true,
    vis: () => <WqVis file="style.css" code={`.ikki {\n  position: relative;\n  top: ___;\n}`} mark={[3]}
      html={c12Boxes()} css={C12_BOX + ' .ikki { position: relative; top: 20px; }'} />,
    uz: { ctx: "Quti o'z joyidan yigirma piksel pastga siljigan.", q: "Bo'sh joyga nima yoziladi?", opts: ['20', 'px 20', '20 px', '20px'],
      ok: "Juda zo'r! Son yoniga px yozilmasa, brauzer qiymatni tushunmaydi va siljishni o'tkazib yuboradi.", hint: "Sonning o'zi yetarli emas: unga o'lchov birligi ham kerak. Pikselning qisqa yozilishi qanday edi, esingizdami?", alt: "Pastga siljigan quti va bo'sh qiymat" },
    ru: { ctx: 'Коробка сдвинута от своего места на двадцать пикселей вниз.', q: 'Что написать на пустое место?', opts: ['20', 'px 20', '20 px', '20px'],
      ok: 'Здорово! Без px после числа браузер не понимает значение и пропускает сдвиг.', hint: 'Одного числа мало: нужна ещё единица измерения. Как коротко пишутся пиксели, помнишь?', alt: 'Коробка, сдвинутая вниз, и пустое значение' },
    en: { ctx: 'The box is moved twenty pixels down from its own place.', q: 'What goes in the empty spot?', opts: ['20', 'px 20', '20 px', '20px'],
      ok: 'Great! Without px after the number, the browser doesn’t understand the value and skips the offset.', hint: 'A bare number isn’t enough: it needs a unit too. Do you remember how pixels are written in short?', alt: 'A box moved down and an empty value' } }
];
