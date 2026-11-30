// =============================================================================
// ТЕСТЫ К УРОКУ 16 «Границы по сторонам и поломки карточек» (часть 2 урока 8 «Красивые карточки», 29.11.2026) — 5 вопросов.
// Тема части: линия с одной стороны (border-left, border-bottom и другие), поломки карточек (радиус без px, тень с запятыми,
// линия без вида), поиск неработающей строки.
// Вопросы 1 (border-left), 3 (радиус без px) и 4 (тень с запятыми) — прежние из l08.jsx (t4, t1, t3);
// 2 (свойство нижней линии) и 5 (какая строка не работает — у линии нет вида) — новые.
// Верные ответы: D, B, A, C, C. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'kartochki';
const CARD8 = 'body{margin:0;padding:14px}.karta{background:#EDE9FE;padding:14px;font:700 16px Arial;width:200px}';
const QS = [
  { id: 'css-08q2t1', target: 'css-08q2', ptype: 'CSS', tag: 'border-side', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis html={`<div class="karta">${T("Futbol to'garagi", 'Футбольный кружок', 'Football club')}</div>`} css={CARD8 + '.karta{background:#fff;border-radius:6px;border-left:6px solid orange;box-shadow:0 4px 10px #CBD5E1}'} />; },
    uz: { ctx: "Kartochkaning faqat chap tomonida to'q sariq chiziq bor.", q: "Qaysi qator shuni beradi?", opts: ['border: 6px solid orange;', 'border-top: 6px solid orange;', 'border-right: 6px solid orange;', 'border-left: 6px solid orange;'],
      ok: "Juda zo'r! border-left faqat chap tomonga chiziq chizadi. border esa to'rt tomonga ham chizadi.", hint: "Chiziq nechta tomonda? Inglizcha «chap» qanday bo'ladi?", alt: "Chap tomonida chizig'i bor kartochka" },
    ru: { ctx: 'У карточки оранжевая полоса только слева.', q: 'Какая строка это даёт?', opts: ['border: 6px solid orange;', 'border-top: 6px solid orange;', 'border-right: 6px solid orange;', 'border-left: 6px solid orange;'],
      ok: 'Отлично! border-left рисует линию только слева. А border — со всех четырёх сторон.', hint: 'Со скольких сторон полоса? Как по-английски «левый»?', alt: 'Карточка с полосой слева' },
    en: { ctx: 'The card has an orange stripe on the left side only.', q: 'Which line gives this?', opts: ['border: 6px solid orange;', 'border-top: 6px solid orange;', 'border-right: 6px solid orange;', 'border-left: 6px solid orange;'],
      ok: 'Great! border-left draws a line on the left only. border draws on all four sides.', hint: 'How many sides have the stripe? Which side is it on?', alt: 'A card with a stripe on the left' } },
  { id: 'css-08q2t2', target: 'css-08q2', ptype: 'CSS', tag: 'border-side', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.karta {\n  ___: 4px solid green;\n}`} mark={[2]}
      html={`<div class="karta">${T("Robot to'garagi", 'Кружок роботов', 'Robot club')}</div>`} css={CARD8 + '.karta{border-radius:6px;border-bottom:4px solid green}'} />; },
    uz: { ctx: "Kartochkaning faqat pastida yashil chiziq bor.", q: "Bo'sh joyda qaysi xususiyat turibdi?", opts: ['border', 'border-bottom', 'bottom-border', 'border-top'],
      ok: "Mana, shunday! border-bottom chiziqni faqat pastga chizadi: bottom inglizchada «past» degani.", hint: "Chiziq pastda turibdi. Xususiyat border so'zidan boshlanadi, keyin chiziqcha va tomonning inglizcha nomi keladi.", alt: "Pastida yashil chizig'i bor kartochka" },
    ru: { ctx: 'У карточки зелёная линия только снизу.', q: 'Какое свойство на пустом месте?', opts: ['border', 'border-bottom', 'bottom-border', 'border-top'],
      ok: 'Вот так! border-bottom рисует линию только снизу: bottom по-английски — «низ».', hint: 'Линия внизу. Свойство начинается со слова border, потом чёрточка и английское название стороны.', alt: 'Карточка с зелёной линией снизу' },
    en: { ctx: 'The card has a green line at the bottom only.', q: 'Which property is in the empty spot?', opts: ['border', 'border-bottom', 'bottom-border', 'border-top'],
      ok: 'There you go! border-bottom draws the line at the bottom only: “bottom” means the lower side.', hint: 'The line is at the bottom. The property starts with border, then a hyphen and the English name of the side.', alt: 'A card with a green line at the bottom' } },
  { id: 'css-08q2t3', target: 'css-08q2', ptype: 'CSS', tag: 'radius', correct: 0,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.karta {\n  border-radius: 20;\n}`} mark={[2]}
      html={`<div class="karta">${T("Shaxmat to'garagi", 'Шахматный кружок', 'Chess club')}</div>`} css={CARD8 + '.karta{border-radius:20}'} />; },
    uz: { ctx: "Kartochkaning burchaklari o'tkirligicha qolibdi.", q: "Burchaklar nimaga yumaloqlanmadi?", opts: ["20 sonidan keyin px yo'q", 'Son juda kichik', "Kartochkaning rangi yo'q", "Kartochkada border yo'q"],
      ok: "To'ppa-to'g'ri! Faqat son bilan brauzer shu qatorni o'tkazib yuboradi: border-radius: 20px deb yozish kerak.", hint: "Qiymatga qarang: son bor, lekin uning yonida yana nima bo'lishi kerak edi?", alt: "O'tkir burchakli kartochka va kod" },
    ru: { ctx: 'Углы карточки остались острыми.', q: 'Почему углы не скруглились?', opts: ['После 20 нет px', 'Число слишком маленькое', 'У карточки нет цвета', 'У карточки нет border'],
      ok: 'Верно! С одним числом браузер пропускает эту строку: нужно border-radius: 20px.', hint: 'Посмотри на значение: число есть, а что ещё должно стоять рядом с ним?', alt: 'Карточка с острыми углами и код' },
    en: { ctx: 'The card’s corners are still sharp.', q: 'Why didn’t the corners get rounded?', opts: ['There’s no px after 20', 'The number is too small', 'The card has no colour', 'The card has no border'],
      ok: 'Right! With a bare number the browser skips that line: you need border-radius: 20px.', hint: 'Look at the value: there’s a number, but what else should be next to it?', alt: 'A card with sharp corners and code' } },
  { id: 'css-08q2t4', target: 'css-08q2', ptype: 'CSS', tag: 'shadow', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.karta {\n  box-shadow: 0px, 6px, 12px, gray;\n}`} mark={[2]}
      html={`<div class="karta">${T("Robot to'garagi", 'Кружок роботов', 'Robot club')}</div>`} css={CARD8 + '.karta{border-radius:12px;box-shadow:0px, 6px, 12px, gray}'} />; },
    uz: { ctx: "Voy, kartochkada soya chiqmabdi!", q: "Qiymatni qanday tuzatamiz?", opts: ['0px;6px;12px;gray', '(0px 6px 12px) gray', '0px 6px 12px gray', '0px, 6px, 12px gray'],
      ok: "Xuddi shunday! Soya qismlari bo'sh joy bilan yoziladi, vergul bilan emas.", hint: "Kodda qismlar o'rtasida nima turibdi? Darsda ular nima bilan ajratilgan edi?", alt: "Soyasiz kartochka va kod" },
    ru: { ctx: 'Ой, у карточки нет тени!', q: 'Как исправить значение?', opts: ['0px;6px;12px;gray', '(0px 6px 12px) gray', '0px 6px 12px gray', '0px, 6px, 12px gray'],
      ok: 'Именно! Части тени пишутся через пробел, а не через запятую.', hint: 'Что стоит в коде между частями? Чем они разделялись на уроке?', alt: 'Карточка без тени и код' },
    en: { ctx: 'Oops, the card has no shadow!', q: 'How do we fix the value?', opts: ['0px;6px;12px;gray', '(0px 6px 12px) gray', '0px 6px 12px gray', '0px, 6px, 12px gray'],
      ok: 'Exactly! Shadow parts are separated by spaces, not commas.', hint: 'What sits between the parts in the code? What separated them in the lesson?', alt: 'A card with no shadow and code' } },
  { id: 'css-08q2t5', target: 'css-08q2', ptype: 'CSS', tag: 'border-side', correct: 2,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.karta {\n  border-radius: 16px;\n  box-shadow: 0px 6px 12px gray;\n  border-left: 6px orange;\n}`}
      html={`<div class="karta">${T("Futbol to'garagi", 'Футбольный кружок', 'Football club')}</div>`} css={CARD8 + '.karta{border-radius:16px;box-shadow:0px 6px 12px gray;border-left:6px orange}'} />; },
    uz: { ctx: "Kartochkada burchaklar yumaloq va soya ham bor, lekin kodning bitta qatori sahifada hech narsa o'zgartirmayapti.", q: "Qaysi qator ishlamayapti?", opts: ['2-qator: border-radius', '3-qator: box-shadow', '4-qator: border-left', '1-qator: .karta'],
      ok: "Mana, qayerda yashiringan ekan! border-left qatorida chiziq turi yo'q, shuning uchun brauzer chiziqni chizmadi: solid yozish kerak.", hint: "Sahifada nimalar bor: yumaloq burchak, soya? Kodda esa yana nima yozilgan, lekin ko'rinmayapti?", alt: "Chap chizig'i chiqmagan kartochka va kod" },
    ru: { ctx: 'У карточки скруглены углы и есть тень, но одна строка кода ничего не меняет на странице.', q: 'Какая строка не работает?', opts: ['Строка 2: border-radius', 'Строка 3: box-shadow', 'Строка 4: border-left', 'Строка 1: .karta'],
      ok: 'Ага, вот она! В строке border-left нет вида линии, поэтому полосы не видно: нужно дописать solid.', hint: 'Что есть на странице: углы, тень? А что записано в коде, но не видно?', alt: 'Карточка без полосы слева и код' },
    en: { ctx: 'The card has round corners and a shadow, but one line of code changes nothing on the page.', q: 'Which line isn’t working?', opts: ['Line 2: border-radius', 'Line 3: box-shadow', 'Line 4: border-left', 'Line 1: .karta'],
      ok: 'There it is! The border-left line has no line style, so the stripe isn’t drawn: you need to add solid.', hint: 'What do you see on the page: corners, a shadow? And what is written in the code but doesn’t show?', alt: 'A card with no stripe on the left and code' } }
];
