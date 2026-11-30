// =============================================================================
// ТЕСТЫ К УРОКУ 9 «Карточка: card и card-body» (часть 1 урока 5 модуля Bootstrap «Карточки», 30.11.2026) — 5 вопросов.
// Тема части: из чего карточка — card (рамка, углы, фон), card-img-top (фото сверху от края до края), card-body (место
// внутри); card-title и card-text в CSS 6.0 правил не имеют — это имена (разгадка части); пример с сайта (Components → Card)
// копируют и настраивают: src="..." → имя своего файла. Цвет карточки и ряд — в части 2, здесь их нет.
// Вопросы 1 (card — рамка), 2 (нет card-body) и 3 (src="..." после копирования) — прежние из l05.jsx (t1, t2, t3);
// 4 (card-img-top) и 5 (без card-title и card-text ничего не меняется) — новые.
// Верные ответы: B, D, A, C, B. Страница — честная (bs={BS_CSS}). Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'kartochki';
const b9Card = (T, o) => [
  `<section class="${o.card || 'card'}"${o.wide ? '' : ' style="max-width: 240px"'}>`,
  ...(o.img === false ? [] : [`  <img src="${o.src || 'robot1.jpg'}" class="${o.imgCls || 'card-img-top'}" alt="${T('Robot', 'Робот', 'Robot')}">`]),
  ...(o.body === false
    ? [`  <h4>${T('Robo-futbol', 'Робофутбол', 'Robo-football')}</h4>`, `  <p>${T('Shanba, 10:00', 'Суббота, 10:00', 'Saturday, 10:00')}</p>`]
    : ['  <div class="card-body">', `    <h4${o.names === false ? '' : ' class="card-title"'}>${T('Robo-futbol', 'Робофутбол', 'Robo-football')}</h4>`, ...(o.text === false ? [] : [`    <p${o.names === false ? '' : ' class="card-text"'}>${T('Shanba, 10:00', 'Суббота, 10:00', 'Saturday, 10:00')}</p>`]), '  </div>']),
  '</section>'].join('\n');
const QS = [
  { id: 'bootstrap-05q1t1', target: 'bootstrap-05q1', ptype: 'Bootstrap', tag: 'card', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); const src = b9Card(T, { img: false }); return <WqVis code={src} html={src} bs={BS_CSS} />; },
    uz: { ctx: "Kartochkaning atrofida ramka bor, burchaklari yumaloq.", q: "Ramka va yumaloq burchaklarni qaysi class beradi?", opts: ['card-body', 'card', 'card-title', 'card-text'],
      ok: "Qoyil! card — kartochkaning o'zi: ramka, burchaklar va fon. card-body esa ichidagi bo'sh joyni beradi.", hint: "Ramka butun kartochka atrofida. Kodning qaysi tegi butun kartochkani o'rab turibdi?", alt: "Ramkali kartochka va uning kodi" },
    ru: { ctx: 'Вокруг карточки рамка, углы скруглены.', q: 'Какой class даёт рамку и скруглённые углы?', opts: ['card-body', 'card', 'card-title', 'card-text'],
      ok: 'Здорово! card — сама карточка: рамка, углы и фон. А card-body даёт отступы внутри.', hint: 'Рамка идёт вокруг всей карточки. Какой тег в коде обнимает всю карточку?', alt: 'Карточка с рамкой и её код' },
    en: { ctx: 'The card has a border and rounded corners.', q: 'Which class gives the border and rounded corners?', opts: ['card-body', 'card', 'card-title', 'card-text'],
      ok: 'Nice work! card is the card itself: border, corners and background. card-body gives the space inside.', hint: 'The border goes around the whole card. Which tag in the code wraps the whole card?', alt: 'A bordered card and its code' } },
  { id: 'bootstrap-05q1t2', target: 'bootstrap-05q1', ptype: 'Bootstrap', tag: 'card-body', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); const src = b9Card(T, { body: false }); return <WqVis code={src} html={src} bs={BS_CSS} />; },
    uz: { ctx: "Kartochkadagi yozuvlar chetga yopishib qoldi.", q: "Yozuvlar atrofida qaysi class yozilgan div yo'q ekan?", opts: ['card-title', 'card-text', 'card-img-top', 'card-body'],
      ok: "To'ppa-to'g'ri! card-body yozuvlarni o'rab, ularga ichki bo'sh joy beradi. card-title va card-text esa shunchaki nom, xolos.", hint: "Rasm chetga tegib turishi kerak, demak, sabab yozuvlarda. Darsda yozuvlarni qaysi div o'rab turar edi?", alt: "Yozuvlari chetga yopishgan kartochka" },
    ru: { ctx: 'Надписи в карточке прилипли к краю.', q: 'Какого div с class не хватает вокруг надписей?', opts: ['card-title', 'card-text', 'card-img-top', 'card-body'],
      ok: 'Верно! card-body обнимает надписи и даёт им отступ внутри. А card-title и card-text — просто имена.', hint: 'Картинка и должна касаться краёв, значит, дело в надписях. Какой div в уроке обнимал надписи?', alt: 'Карточка с прилипшими к краю надписями' },
    en: { ctx: 'The text in the card is stuck to the edge.', q: 'Which class is missing on a div around the text?', opts: ['card-title', 'card-text', 'card-img-top', 'card-body'],
      ok: 'Right! card-body wraps the text and gives it space inside. card-title and card-text are just names.', hint: 'The picture is meant to touch the edges, so the text is the problem. Which div wrapped the text in the lesson?', alt: 'A card with text stuck to the edge' } },
  { id: 'bootstrap-05q1t3', target: 'bootstrap-05q1', ptype: 'Bootstrap', tag: 'src', correct: 0,
    vis: (L) => { const T = aqL(L); const src = b9Card(T, { src: '...', text: false }); return <WqVis code={src} html={src} bs={BS_CSS} mark={[2]} />; },
    uz: { ctx: "Kartochka saytdan nusxalandi. Rasm o'rnida singan belgi turibdi.", q: 'Nimani tuzatish kerak?', opts: ["src ichidagi ... o'rniga fayl nomini yozish", "alt ichiga rasm faylining nomini yozish", "class ichidan card-img-top so'zini o'chirish", "img tegini card-body ichiga ko'chirish"],
      ok: "Xuddi shunday! Saytdagi namunada src=\"...\" — bo'sh joy. U yerga o'z faylingiz nomini yozasiz, masalan robot1.jpg.", hint: "Belgilangan qatordagi src atributiga qarang. Brauzer ... degan faylni topa oladimi?", alt: "Rasmi singan kartochka" },
    ru: { ctx: 'Карточку скопировали с сайта. На месте картинки — значок сломанной картинки.', q: 'Что нужно исправить?', opts: ['Вместо ... в src написать имя файла', 'Написать имя файла картинки в alt', 'Убрать слово card-img-top из class', 'Перенести тег img внутрь card-body'],
      ok: 'Именно! В примере на сайте src="..." — пустое место. Туда пишут имя своего файла, например robot1.jpg.', hint: 'Посмотри на src в выделенной строке. Найдёт ли браузер файл с именем ...?', alt: 'Карточка со сломанной картинкой' },
    en: { ctx: 'The card was copied from the site. There’s a broken image icon instead of the picture.', q: 'What must be fixed?', opts: ['Replace ... in src with the file name', 'Put the file name in alt', 'Remove card-img-top from class', 'Move img inside card-body'],
      ok: 'Exactly! In the site example src="..." is a blank. You write your own file name there, for example robot1.jpg.', hint: 'Look at src in the marked line. Can the browser find a file called ...?', alt: 'A card with a broken picture' } },
  { id: 'bootstrap-05q1t4', target: 'bootstrap-05q1', ptype: 'Bootstrap', tag: 'card-img-top', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={b9Card(T, { imgCls: '___', text: false, names: false })} html={b9Card(T, { text: false, names: false })} bs={BS_CSS} mark={[2]} />; },
    uz: { ctx: "Rasm kartochka kengligiga aniq sig'di, tepa burchaklari ramka bilan birga yumaloq.", q: "img tegining class atributiga nima yozilgan?", opts: ['card-body', 'card-image', 'card-img-top', 'card-title'],
      ok: "Juda zo'r! card-img-top rasmni kartochka kengligiga moslaydi va tepa burchaklarini ramkaga qarab yumaloqlaydi.", hint: "So'z uch bo'lakdan iborat: kimniki, nima va qayerda turadi. Rasm kartochkaning qayerida turibdi?", alt: "Tepasida rasmi bor kartochka" },
    ru: { ctx: 'Фото ровно по ширине карточки, верхние углы скруглены вместе с рамкой.', q: 'Что написано в class у тега img?', opts: ['card-body', 'card-image', 'card-img-top', 'card-title'],
      ok: 'Отлично! card-img-top подгоняет фото под ширину карточки и скругляет его верхние углы по рамке.', hint: 'Слово из трёх кусочков: чьё, что и где стоит. Где в карточке стоит фото?', alt: 'Карточка с фото сверху' },
    en: { ctx: 'The photo fits the card’s width exactly, its top corners rounded with the border.', q: 'What is written in the class of the img tag?', opts: ['card-body', 'card-image', 'card-img-top', 'card-title'],
      ok: 'Great! card-img-top fits the photo to the card’s width and rounds its top corners to match the border.', hint: 'The word has three pieces: whose, what, and where it sits. Where in the card is the photo?', alt: 'A card with a photo on top' } },
  { id: 'bootstrap-05q1t5', target: 'bootstrap-05q1', ptype: 'Bootstrap', tag: 'card-title', correct: 1,
    vis: (L) => { const T = aqL(L); const src = b9Card(T, { img: false, names: false, wide: true }); return <WqVis code={src} html={src} bs={BS_CSS} mark={[3, 4]} />; },
    uz: { ctx: "Kodi card-title va card-text so'zlarini o'chirdi.", q: "Kartochka qanday o'zgardi?", opts: ["Yozuvlar ramkaga yopishib qoldi", "Hech narsa o'zgarmadi", "Ramka va burchaklar yo'qoldi", "Nom kichik matnga aylandi"],
      ok: "Topdingiz! Oltinchi versiyada card-title va card-text faqat nom, ularning qoidasi yo'q. Ko'rinishni card va card-body beradi.", hint: "Sahifaga qarang: ramka joyidami? Yozuvlar chetdan uzoqdami? Nom katta turibdimi?", alt: "Nom va matni bor kartochka" },
    ru: { ctx: 'Коди убрал слова card-title и card-text.', q: 'Как изменилась карточка на странице?', opts: ['Надписи прилипли к рамке', 'Ничего не изменилось', 'Пропали рамка и углы', 'Название стало мелким'],
      ok: 'Точно! В шестой версии card-title и card-text — только имена, правил у них нет. Вид дают card и card-body.', hint: 'Посмотри на страницу: рамка на месте? Надписи далеко от края? Название крупное?', alt: 'Карточка с названием и текстом' },
    en: { ctx: 'Kodi removed the words card-title and card-text.', q: 'How did the card on the page change?', opts: ['The text stuck to the border', 'Nothing changed at all', 'The border and corners vanished', 'The title became small text'],
      ok: 'Got it! In version six card-title and card-text are only names with no rules. card and card-body give the look.', hint: 'Look at the page: is the border there? Is the text away from the edge? Is the title big?', alt: 'A card with a title and text' } }
];
