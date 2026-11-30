// =============================================================================
// ТЕСТЫ К УРОКУ 25 «:hover и transform» (часть 1 урока CSS 13 «Hover и transform», 29.11.2026) — 5 вопросов.
// Тема части: :hover (правило работает только под мышкой), transform: scale, rotate, translate — по отдельности.
// Вопросы 1 (hover), 3 (scale не двигает соседей), 4 (rotate и deg) — прежние из l13.jsx (1, 3, 4);
// 2 (селектор a:hover) и 5 (translate: первое число вправо, второе вниз) — новые.
// :hover честная страница не рисует, поэтому вопросы про него — по коду; страница нужна только для scale.
// Верные ответы: C, A, D, B, C. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'hover-transform';
const C13_BTN = '.tugma { padding: 10px 22px; border: none; border-radius: 10px; background: #C4B5FD; font-size: 16px; font-weight: bold; } p { margin: 18px 0 0; }';
const QS = [
  { id: 'css-13q1t1', target: 'css-13q1', ptype: 'CSS', tag: 'hover', correct: 2,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  background-color: #C4B5FD;\n}\n.tugma:hover {\n  background-color: orange;\n}`} mark={[4]} />,
    uz: { ctx: "Tugmaning ikkita qoidasi bor.", q: "Tugma qachon to'q sariq bo'ladi?", opts: ["Doim, sahifa ochilishi bilan", "Tugmani bosib qo'yib yuborganda", "Sichqoncha ustiga kelganda", "Hech qachon, ikkinchi qoida ishlamaydi"],
      ok: "To'ppa-to'g'ri! :hover qoidasi faqat sichqoncha tugma ustida turganda ishlaydi. Telefonda esa barmoq tekkanda ishlaydi.", hint: "Ikkinchi qoidaning selektoriga qarang: tugma so'zidan keyin nima turibdi? U qachon ishlashini aytadi.", alt: "Ikkita qoida: oddiy va :hover" },
    ru: { ctx: 'У кнопки два правила.', q: 'Когда кнопка станет оранжевой?', opts: ['Всегда, сразу при открытии страницы', 'Когда кнопку нажали и отпустили', 'Когда мышка над ней', 'Никогда, второе правило не работает'],
      ok: 'Верно! Правило с :hover работает, только пока мышка над кнопкой. На телефоне — при касании.', hint: 'Посмотри на селектор второго правила: что стоит после имени кнопки? Это и говорит, когда оно работает.', alt: 'Два правила: обычное и :hover' },
    en: { ctx: 'The button has two rules.', q: 'When does the button turn orange?', opts: ['Always, as soon as the page opens', 'When the button is clicked and released', 'When the mouse is over it', 'Never, the second rule doesn’t work'],
      ok: 'Right! A :hover rule only works while the mouse is over the button. On a phone — when you touch it.', hint: 'Look at the second rule’s selector: what comes after the button name? That tells you when it works.', alt: 'Two rules: a normal one and :hover' } },
  { id: 'css-13q1t2', target: 'css-13q1', ptype: 'CSS', tag: 'hover-selector', correct: 0, mono: true,
    vis: () => <WqVis file="style.css" code={`a {\n  color: royalblue;\n}\n___ {\n  color: red;\n}`} mark={[4]} />,
    uz: { ctx: "Havola odatda ko'k turadi, sichqoncha ustiga kelganda esa qizarishi kerak.", q: "Bo'sh joyga qaysi selektor yoziladi?", opts: ['a:hover', 'a.hover', 'a#hover', 'hover:a'],
      ok: "Qoyil! Selektor oxiriga ikki nuqta (:) bilan hover qo'shilsa, qoida faqat sichqoncha havola ustida turganda ishlaydi.", hint: "Esingizdami, hover tugma nomiga qanday qo'shilgan edi: nuqta bilanmi yoki ikki nuqta bilan? Nomdan oldinmi yoki keyinmi?", alt: "Selektori bo'sh havola qoidasi" },
    ru: { ctx: 'Ссылка обычно синяя, а под мышкой должна становиться красной.', q: 'Какой селектор пишется на пустое место?', opts: ['a:hover', 'a.hover', 'a#hover', 'hover:a'],
      ok: 'Здорово! Если в конце селектора добавить двоеточие и hover, правило работает, только пока мышка над ссылкой.', hint: 'Вспомни, как hover добавляли к имени кнопки: через точку или через двоеточие? Перед именем или после него?', alt: 'Правило для ссылки с пустым селектором' },
    en: { ctx: 'A link is usually blue, but under the mouse it should turn red.', q: 'Which selector goes in the empty spot?', opts: ['a:hover', 'a.hover', 'a#hover', 'hover:a'],
      ok: 'Nice work! With a colon and hover at the end of the selector, the rule works only while the mouse is over the link.', hint: 'Remember how hover was added to the button’s name: with a dot or with a colon? Before the name or after it?', alt: 'A link rule with an empty selector' } },
  { id: 'css-13q1t3', target: 'css-13q1', ptype: 'CSS', tag: 'scale', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.tugma {\n  transform: scale(1.5);\n}`} mark={[2]}
      html={`<button class="tugma">${T("O'ynash", 'Играть', 'Play')}</button><p>${T("Abzas tugmaning ostida turibdi.", 'Абзац стоит под кнопкой.', 'The paragraph sits under the button.')}</p>`}
      css={C13_BTN + ' .tugma { transform: scale(1.5); }'} />; },
    uz: { ctx: "scale(1.5) tugmani bir yarim barobar kattalashtirdi.", q: "Tugma ostidagi abzas-chi?", opts: ['Pastga surilib ketdi', 'Kichrayib qoldi', "Yon tomonga o'tib ketdi", 'Joyida qoldi'],
      ok: "Xuddi shunday! transform faqat tugmaning o'zini o'zgartiradi, qo'shnilar esa joyidan qimirlamaydi.", hint: "Sahifaga qarang: abzas tugmadan qochdimi yoki o'z joyida turibdimi?", alt: "Kattalashgan tugma va uning ostidagi abzas" },
    ru: { ctx: 'scale(1.5) увеличил кнопку в полтора раза.', q: 'А абзац под кнопкой?', opts: ['Сдвинулся вниз', 'Уменьшился', 'Ушёл в сторону', 'Остался на месте'],
      ok: 'Именно! transform меняет только саму кнопку, а соседи не двигаются.', hint: 'Посмотри на страницу: абзац отодвинулся от кнопки или стоит на своём месте?', alt: 'Увеличенная кнопка и абзац под ней' },
    en: { ctx: 'scale(1.5) made the button one and a half times bigger.', q: 'What about the paragraph under the button?', opts: ['It moved down', 'It got smaller', 'It moved to the side', 'It stayed in place'],
      ok: 'Exactly! transform changes only the button itself, and the neighbours don’t move.', hint: 'Look at the page: did the paragraph move away from the button, or is it still in its place?', alt: 'A bigger button and the paragraph under it' } },
  { id: 'css-13q1t4', target: 'css-13q1', ptype: 'CSS', tag: 'rotate', correct: 1, mono: true,
    vis: () => <WqVis file="style.css" code={`.tugma:hover {\n  transform: rotate(___);\n}`} mark={[2]} />,
    uz: { ctx: "Sichqoncha ustiga kelganda tugma 15 gradusga burilsin.", q: "Qavs ichiga nima yoziladi?", opts: ['15', '15deg', '15px', '15degrees'],
      ok: "Juda zo'r! Burish gradusda o'lchanadi, shuning uchun songa deg qo'shiladi: rotate(15deg).", hint: "Son yolg'iz qolsa, brauzer uni tanimaydi. CSS kodida gradus qanday qisqa yoziladi?", alt: "rotate qavsi bo'sh qoida" },
    ru: { ctx: 'При наведении кнопка должна повернуться на 15 градусов.', q: 'Что пишется в скобках?', opts: ['15', '15deg', '15px', '15degrees'],
      ok: 'Отлично! Поворот измеряется в градусах, поэтому к числу добавляется deg: rotate(15deg).', hint: 'Одно число браузер не примет. Как градусы коротко пишутся в CSS-коде?', alt: 'Правило с пустыми скобками rotate' },
    en: { ctx: 'On hover, the button should turn 15 degrees.', q: 'What goes inside the brackets?', opts: ['15', '15deg', '15px', '15degrees'],
      ok: 'Great! Turning is measured in degrees, so the number gets deg: rotate(15deg).', hint: 'A bare number won’t be accepted. What is the short way to write degrees in CSS code?', alt: 'A rule with empty rotate brackets' } },
  { id: 'css-13q1t5', target: 'css-13q1', ptype: 'CSS', tag: 'translate', correct: 2,
    vis: () => <WqVis file="style.css" code={`.tugma {\n  transform: translate(40px, 10px);\n}`} mark={[2]} />,
    uz: { ctx: "Kodi tugmani suradigan qoida yozdi.", q: "Tugma qayerga suriladi?", opts: ["Chapga 40 piksel, tepaga 10 piksel", "Pastga 40 piksel, o'ngga 10 piksel", "O'ngga 40 piksel, pastga 10 piksel", "O'ngga 10 piksel, pastga 40 piksel"],
      ok: "Topdingiz! translate ichidagi birinchi son tugmani o'ngga, ikkinchisi pastga suradi. Sonlar o'rtasida vergul turadi.", hint: "Ikkita son bor: biri tugmani yon tomonga, ikkinchisi tepa-pastga suradi. Esingizdami, qaysi biri qaysi tomonga?", alt: "translate yozilgan qoida" },
    ru: { ctx: 'Коди написал правило, которое сдвигает кнопку.', q: 'Куда сдвинется кнопка?', opts: ['Влево на 40 пикселей, вверх на 10 пикселей', 'Вниз на 40 пикселей, вправо на 10 пикселей', 'Вправо на 40 пикселей, вниз на 10 пикселей', 'Вправо на 10 пикселей, вниз на 40 пикселей'],
      ok: 'Точно! Первое число в translate двигает вправо, второе — вниз. Между числами стоит запятая.', hint: 'Чисел два: одно двигает в сторону, другое — вверх или вниз. Вспомни, какое за что отвечает.', alt: 'Правило с translate' },
    en: { ctx: 'Kodi wrote a rule that moves the button.', q: 'Where does the button move?', opts: ['Left 40 pixels, up 10 pixels', 'Down 40 pixels, right 10 pixels', 'Right 40 pixels, down 10 pixels', 'Right 10 pixels, down 40 pixels'],
      ok: 'You got it! The first number in translate moves right, the second moves down. There is a comma between the numbers.', hint: 'There are two numbers: one moves sideways, the other moves up or down. Remember which does what.', alt: 'A rule with translate' } }
];
