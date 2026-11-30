// =============================================================================
// ТЕСТЫ К УРОКУ 26 «Hover и transform вместе, cursor» (часть 2 урока CSS 13 «Hover и transform», 29.11.2026) — 5 вопросов.
// Тема части: hover и transform в одном правиле, cursor: pointer, поломки transform (два transform, translate без запятой),
// пробел перед :hover. Вопросы 2 (cursor) и 5 (пробел перед :hover) — прежние из l13.jsx (5 и 2);
// 1 (hover и transform в одном правиле), 3 (два transform — второй стирает первый), 4 (translate без запятой) — новые.
// :hover честная страница не рисует; в вопросе 3 страница честная — правило без hover, видно, что кнопка только повёрнута.
// Верные ответы: B, D, A, C, D. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'hover-transform';
const C13_BTN = '.tugma { padding: 10px 22px; border: none; border-radius: 10px; background: #C4B5FD; font-size: 16px; font-weight: bold; } p { margin: 18px 0 0; }';
const QS = [
  { id: 'css-13q2t1', target: 'css-13q2', ptype: 'CSS', tag: 'hover-transform', correct: 1, mono: true,
    vis: () => <WqVis file="style.css" code={`.btn {\n  transform: scale(2);\n}`} mark={[2]} />,
    uz: { ctx: "Hozir tugma doim katta turibdi.", q: "Qaysi qoida tugmani faqat sichqoncha ustida kattalashtiradi?",
      opts: ['.btn { transform: hover scale(2); }', '.btn:hover { transform: scale(2); }', '.btn { hover: transform scale(2); }', '.btn { transform: scale(2):hover; }'],
      ok: "Qoyil! hover selektorga ikki nuqta (:) bilan qo'shiladi, transform esa joyida qoladi.", hint: "Esingizdami, hover so'zi qayerga yoziladi: qiymatgami, xususiyatgami yoki selektorgami?", alt: "Tugmani doim kattalashtiradigan qoida" },
    ru: { ctx: 'Сейчас кнопка всегда большая.', q: 'Какое правило увеличит кнопку только под мышкой?',
      opts: ['.btn { transform: hover scale(2); }', '.btn:hover { transform: scale(2); }', '.btn { hover: transform scale(2); }', '.btn { transform: scale(2):hover; }'],
      ok: 'Здорово! hover пишут в селекторе через двоеточие, а transform остаётся как был.', hint: 'Вспомни, куда пишут hover: в значение, в свойство или в селектор?', alt: 'Правило, которое всегда увеличивает кнопку' },
    en: { ctx: 'Right now the button is always big.', q: 'Which rule makes the button grow only under the mouse?',
      opts: ['.btn { transform: hover scale(2); }', '.btn:hover { transform: scale(2); }', '.btn { hover: transform scale(2); }', '.btn { transform: scale(2):hover; }'],
      ok: 'Nice work! hover goes into the selector after a colon, and transform stays as it was.', hint: 'Remember where hover goes: into the value, into the property or into the selector?', alt: 'A rule that always makes the button bigger' } },
  { id: 'css-13q2t2', target: 'css-13q2', ptype: 'CSS', tag: 'cursor', correct: 3, mono: true,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  ___: pointer;\n}`} mark={[2]} />,
    uz: { ctx: "Sichqoncha tugma ustiga kelganda ko'rsatkich qo'lga aylansin.", q: "Bo'sh joyga qaysi xususiyat yoziladi?", opts: ['transform', 'hover', 'display', 'cursor'],
      ok: "To'ppa-to'g'ri! cursor xususiyati sichqoncha ko'rsatkichini almashtiradi, pointer esa qo'l degani.", hint: "Dars boshida tugma ustida ko'rsatkich qo'lga aylangan edi. Shu o'zgarishni qaysi xususiyat qilgan edi?", alt: "Xususiyat nomi bo'sh qoida" },
    ru: { ctx: 'Над кнопкой указатель мышки должен стать рукой.', q: 'Какое свойство пишется на пустое место?', opts: ['transform', 'hover', 'display', 'cursor'],
      ok: 'Верно! Свойство cursor меняет указатель мышки, а pointer — это рука.', hint: 'В начале урока над кнопкой указатель превращался в руку. Какое свойство это делало?', alt: 'Правило с пустым именем свойства' },
    en: { ctx: 'Over the button, the mouse pointer should turn into a hand.', q: 'Which property goes in the empty spot?', opts: ['transform', 'hover', 'display', 'cursor'],
      ok: 'Right! The cursor property changes the mouse pointer, and pointer means the hand.', hint: 'At the start of the lesson the pointer turned into a hand over the button. Which property did that?', alt: 'A rule with an empty property name' } },
  { id: 'css-13q2t3', target: 'css-13q2', ptype: 'CSS', tag: 'two-transforms', correct: 0,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.tugma {\n  transform: scale(1.5);\n  transform: rotate(10deg);\n}`} mark={[2, 3]}
      html={`<button class="tugma">${T("O'ynash", 'Играть', 'Play')}</button>`}
      css={C13_BTN + ' .tugma { transform: scale(1.5); transform: rotate(10deg); }'} />; },
    uz: { ctx: "Tugma burilgan, lekin kattalashmagan.", q: "Nimaga scale ishlamadi?", opts: ["Ikkinchi qator birinchisini o'chiradi", "rotate bilan scale birga ishlamaydi", "1.5 soni tugma kattalashishi uchun oz", "scale qatorida o'lchov birligi yo'q"],
      ok: "Xuddi shunday! Ikkinchi transform birinchisini o'chiradi. Ikkalasi kerak bo'lsa, bitta qatorda yozing.", hint: "Ikkala qatorni solishtiring: ular bir xil xususiyatni o'zgartiryapti. Brauzer qaysi birini saqlaydi?", alt: "Ikkita transform qatori va burilgan tugma" },
    ru: { ctx: 'Кнопка повёрнута, но не увеличена.', q: 'Почему не сработал scale?', opts: ['Второй transform стирает первый', 'rotate и scale вместе не работают', '1.5 слишком мало для увеличения', 'У scale пропала единица измерения'],
      ok: 'Точно! Второй transform стирает первый. Нужны оба — пиши их в одной строке.', hint: 'Сравни обе строки: они меняют одно свойство. Какую из них браузер оставит?', alt: 'Две строки transform и повёрнутая кнопка' },
    en: { ctx: 'The button is turned, but not bigger.', q: 'Why didn’t scale work?', opts: ['The second transform erases the first', 'rotate and scale don’t work together', '1.5 is too little to grow the button', 'The scale line has no measurement unit'],
      ok: 'Exactly! The second transform erases the first. If you need both, write them on one line.', hint: 'Compare both lines: they change the same property. Which one will the browser keep?', alt: 'Two transform lines and a turned button' } },
  { id: 'css-13q2t4', target: 'css-13q2', ptype: 'CSS', tag: 'translate-comma', correct: 2,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  transform: translate(40px 10px);\n}`} mark={[2]} />,
    uz: { ctx: "Kodi tugmani o'ngga va pastga surmoqchi edi, lekin tugma joyidan qimirlamayapti.", q: "Nimaga tugma qimirlamayapti?", opts: ["Piksel o'rniga foiz yozish kerak", "translate faqat :hover ichida ishlaydi", "Sonlar o'rtasida vergul tushib qolgan", "40 piksel tugmani surish uchun oz"],
      ok: "Mana, topdingiz! translate sonlari vergul bilan ajratiladi. Vergul bo'lmasa, brauzer qatorni o'tkazib yuboradi.", hint: "Qavs ichidagi ikki son o'rtasiga qarang. U yerda ularni ajratadigan belgi bormi?", alt: "Sonlari orasida vergul yo'q translate qatori" },
    ru: { ctx: 'Коди хотел сдвинуть кнопку вправо и вниз, но она не двигается.', q: 'Почему кнопка не двигается?', opts: ['Вместо пикселей нужны проценты', 'translate работает только внутри :hover', 'Между числами нет запятой', '40 пикселей — слишком мало для сдвига'],
      ok: 'Вот оно! Числа в translate разделяют запятой. Без неё браузер пропускает строку.', hint: 'Посмотри между двумя числами в скобках. Есть ли там знак, который их разделяет?', alt: 'Строка translate без запятой между числами' },
    en: { ctx: 'Kodi wanted to move the button right and down, but it doesn’t budge.', q: 'Why doesn’t the button move?', opts: ['It needs percentages instead of pixels', 'translate only works inside :hover', 'There is no comma between the numbers', '40 pixels is too little to move it'],
      ok: 'You found it! translate separates its numbers with a comma. Without it, the browser skips the line.', hint: 'Look between the two numbers in the brackets. Is there anything that separates them?', alt: 'A translate line with no comma between the numbers' } },
  { id: 'css-13q2t5', target: 'css-13q2', ptype: 'CSS', tag: 'hover-space', correct: 3,
    vis: () => <WqVis file="style.css" code={`.tugma :hover {\n  transform: scale(1.1);\n}`} mark={[1]} />,
    uz: { ctx: "Sichqoncha tugma ustida turibdi, lekin tugma kattalashmayapti.", q: "Nima xalaqit beryapti?", opts: ["scale(1.1) juda kichik son", "Tugmaning ichida matn bor", "transform bilan :hover ishlamaydi", ":hover oldidagi bo'sh joy"],
      ok: "Ana, tuzoq shu yerda ekan! .tugma va :hover yonma-yon, bo'sh joysiz yoziladi. Bo'sh joy bo'lsa, selektor tugmaning ichidagi narsani qidiradi.", hint: "Birinchi qatorni harfma-harf o'qing. .tugma bilan :hover o'rtasida nima turibdi?", alt: "Selektorida bo'sh joy bor qoida" },
    ru: { ctx: 'Мышка над кнопкой, но кнопка не увеличивается.', q: 'Что мешает?', opts: ['scale(1.1) — слишком маленькое число', 'Внутри кнопки есть текст', 'transform не работает с :hover', 'Пробел перед :hover'],
      ok: 'Вот где ловушка! .tugma и :hover пишутся вплотную, без пробела. С пробелом селектор ищет что-то внутри кнопки.', hint: 'Прочитай первую строку по буквам. Что стоит между .tugma и :hover?', alt: 'Правило с пробелом в селекторе' },
    en: { ctx: 'The mouse is over the button, but the button doesn’t grow.', q: 'What is getting in the way?', opts: ['scale(1.1) is too small a number', 'There is text inside the button', 'transform doesn’t work with :hover', 'The space before :hover'],
      ok: 'That’s the trap! .tugma and :hover are written together, with no space. With a space the selector looks for something inside the button.', hint: 'Read the first line letter by letter. What is between .tugma and :hover?', alt: 'A rule with a space in the selector' } }
];
