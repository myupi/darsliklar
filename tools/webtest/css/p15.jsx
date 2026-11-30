// =============================================================================
// ТЕСТЫ К УРОКУ 15 «Скруглённые углы и тени» (часть 1 урока 8 «Красивые карточки», 29.11.2026) — 5 вопросов.
// Тема части: border-radius (чем больше число, тем круглее угол; широкая карточка — таблетка, круг — квадрат и 50%) и box-shadow
// (вправо, вниз, размытие, цвет). Линии по сторонам и поломки карточек — в части 2, здесь их нет.
// Вопросы 3 (круг: квадрат и 50% — прежний t5, из «впиши» стал «что получится»: в вариантах нет знака %, tekshir.mjs его не пропускает)
// и 4 (куда падает тень — прежний t2) — из l08.jsx; 1 (какое значение скруглит сильнее), 2 (почему вышла таблетка, а не круг)
// и 5 (какое число размывает тень) — новые.
// Верные ответы: A, D, B, B, C. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'kartochki';
const CARD8 = 'body{margin:0;padding:14px}.karta{background:#EDE9FE;padding:14px;font:700 16px Arial;width:200px}';
const QS = [
  { id: 'css-08q1t1', target: 'css-08q1', ptype: 'CSS', tag: 'radius', correct: 0, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.karta {\n  border-radius: 8px;\n}`} mark={[2]}
      html={`<div class="karta">${T("Futbol to'garagi", 'Футбольный кружок', 'Football club')}</div>`} css={CARD8 + '.karta{border-radius:8px}'} />; },
    uz: { ctx: "Kartochkaning burchaklari hozir ozgina yumaloq: 8px.", q: "Burchaklar yanada yumaloq bo'lishi uchun qaysi qiymat kerak?", opts: ['24px', '4px', '2px', '0px'],
      ok: "Juda zo'r! Son qancha katta bo'lsa, burchak shuncha yumaloq bo'ladi: 24 piksel 8 pikseldan ancha yumshoqroq.", hint: "Esingizdami, son kattalashgani sari burchak qanday o'zgarardi? Hozirgi qiymat — 8px.", alt: "Yumshoq burchakli kartochka va kod" },
    ru: { ctx: 'Углы карточки сейчас слегка скруглены: 8px.', q: 'Какое значение сделает их ещё круглее?', opts: ['24px', '4px', '2px', '0px'],
      ok: 'Отлично! Чем больше число, тем круглее угол: 24px заметно мягче восьми.', hint: 'Вспомни, что происходило с углом, когда число росло. Сейчас значение — 8px.', alt: 'Карточка с мягкими углами и код' },
    en: { ctx: 'The card’s corners are slightly rounded now: 8px.', q: 'Which value will make them rounder?', opts: ['24px', '4px', '2px', '0px'],
      ok: 'Great! The bigger the number, the rounder the corner: 24px is much softer than eight.', hint: 'Remember what happened to the corner as the number grew. The current value is 8px.', alt: 'A card with soft corners and code' } },
  { id: 'css-08q1t2', target: 'css-08q1', ptype: 'CSS', tag: 'radius', correct: 3,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.karta {\n  border-radius: 100px;\n}`} mark={[2]}
      html={`<div class="karta">${T("Shaxmat to'garagi", 'Шахматный кружок', 'Chess club')}</div>`} css={CARD8 + '.karta{border-radius:100px}'} />; },
    uz: { ctx: "Kodi doira kutgan edi, kartochka esa tabletkaga o'xshab qoldi.", q: "Nimaga doira chiqmadi?", opts: ["Son kichik: doira uchun 1000px kerak edi", "border-radius doirani umuman chiza olmaydi", "Kartochkada chegara yo'q: border berilmagan", "Kartochka kvadrat emas: past va keng"],
      ok: "Mana, sabab shu ekan! Burchak kalta tomonning yarmidan ko'proq yumaloqlanmaydi. Kartochka kvadrat emas, shuning uchun doira emas, tabletka chiqdi.", hint: "Kartochkaning shakliga qarang: u uzun va past. Burchaklar shu shaklda qayergacha yumaloqlana oladi?", alt: "Tabletka shaklidagi kartochka va kod" },
    ru: { ctx: 'Коди ждал круг, а карточка стала похожа на таблетку.', q: 'Почему круг не получился?', opts: ['Число мало: для круга нужно целых 1000px', 'border-radius вообще не умеет рисовать круг', 'У карточки нет рамки: не задан border', 'Карточка не квадрат: низкая и широкая'],
      ok: 'Вот в чём дело! Угол скругляется не больше, чем на половину короткой стороны. Карточка не квадрат, поэтому вышла таблетка, а не круг.', hint: 'Посмотри на форму карточки: она длинная и низкая. Докуда могут скруглиться углы у такой формы?', alt: 'Карточка-таблетка и код' },
    en: { ctx: 'Kodi expected a circle, but the card turned into a pill.', q: 'Why didn’t we get a circle?', opts: ['The number is too small: a circle needs 1000px', 'border-radius is unable to draw any circle', 'The card has no border line drawn around it', 'The card isn’t square: it’s low and wide'],
      ok: 'That’s the reason! A corner rounds at most to half of the short side. The card isn’t a square, so we got a pill, not a circle.', hint: 'Look at the shape of the card: long and low. How far can the corners round on a shape like that?', alt: 'A pill-shaped card and code' } },
  { id: 'css-08q1t3', target: 'css-08q1', ptype: 'CSS', tag: 'circle', correct: 1,
    vis: () => <WqVis file="style.css" code={`.doira {\n  width: 120px;\n  height: 120px;\n  background: orange;\n  border-radius: 50%;\n}`} mark={[5]} />,
    uz: { ctx: "Quti kvadrat: kengligi ham, balandligi ham 120px.", q: "Bu quti qanday shaklda chiqadi?", opts: ["Kvadrat bo'lib qoladi", 'Doira shaklida', 'Tabletka shaklida', 'Burchaklari ozgina yumaloq kvadrat'],
      ok: "To'ppa-to'g'ri! Kvadratga «border-radius: 50%» bersak, burchaklar to'liq aylanib, doira chiqadi.", hint: "Qutining kengligi bilan balandligiga qarang. Burchaklar tomonning yarmicha yumaloqlansa, qanaqa shakl qoladi?", alt: "Kvadrat qutining kodi" },
    ru: { ctx: 'Коробка квадратная: ширина и высота по 120px.', q: 'Какой формы выйдет коробка?', opts: ['Останется квадратом', 'Получится круг', 'Получится таблетка', 'Квадрат с чуть скруглёнными углами'],
      ok: 'Верно! Если квадрату дать border-radius: 50%, он станет кругом.', hint: 'Ширина и высота равны, значит, это квадрат. А что с ним станет, если углы скруглить на половину стороны?', alt: 'Код квадратной коробки' },
    en: { ctx: 'The box is square: 120px wide and 120px tall.', q: 'What shape will the box be?', opts: ['It stays a square', 'It becomes a circle', 'It becomes a pill', 'A square with slightly rounded corners'],
      ok: 'Right! Give a square border-radius: 50% and it becomes a circle.', hint: 'Width and height are equal, so it’s a square. What happens to it if the corners are rounded by half a side?', alt: 'Code of a square box' } },
  { id: 'css-08q1t4', target: 'css-08q1', ptype: 'CSS', tag: 'shadow', correct: 1,
    vis: () => <WqVis file="style.css" code={`.karta {\n  box-shadow: 8px 0px 0px gray;\n}`} mark={[2]} />,
    uz: { ctx: "Tartib esingizdami: birinchi son, ikkinchi son, xiralik, rang?", q: "Soya qaysi tomonga tushadi?", opts: ['Pastga', "O'ngga", 'Tepaga', 'Chapga'],
      ok: "Qoyil! Birinchi son soyani o'ngga suradi, ikkinchisi pastga. Bu yerda pastga siljish nolga teng.", hint: "box-shadow qiymatida birinchi son qaysi tomonga suradi, ikkinchisi qaysi tomonga? Qaysi biri nol?", alt: "Soya kodi" },
    ru: { ctx: 'Вспомни порядок: первое число, второе число, размытие, цвет.', q: 'В какую сторону упадёт тень?', opts: ['Вниз', 'Вправо', 'Вверх', 'Влево'],
      ok: 'Здорово! Первое число сдвигает тень вправо, второе — вниз. Здесь сдвиг вниз — ноль.', hint: 'В значении box-shadow куда сдвигает первое число, а куда второе? Какое из них ноль?', alt: 'Код тени' },
    en: { ctx: 'Remember the order: first number, second number, blur, colour.', q: 'Which way will the shadow fall?', opts: ['Down', 'Right', 'Up', 'Left'],
      ok: 'Nice work! The first number moves the shadow right, the second moves it down. Here the shift down is zero.', hint: 'In the box-shadow value, where does the first number move it, and the second? Which one is zero?', alt: 'Shadow code' } },
  { id: 'css-08q1t5', target: 'css-08q1', ptype: 'CSS', tag: 'shadow', correct: 2,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.karta {\n  box-shadow: 0px 6px 0px gray;\n}`} mark={[2]}
      html={`<div class="karta">${T("Robot to'garagi", 'Кружок роботов', 'Robot club')}</div>`} css={CARD8 + '.karta{border-radius:8px;box-shadow:0px 6px 0px gray}'} />; },
    uz: { ctx: "Kartochkaning soyasi qattiq, chetlari o'tkir. Kodi soyaning chetlarini yumshatmoqchi.", q: "Qaysi bo'lakni o'zgartiramiz?", opts: ['Birinchi sonni', 'Ikkinchi sonni', 'Uchinchi sonni', 'Rangni'],
      ok: "Topdingiz! Uchinchi son xiralikni boshqaradi: u qancha katta bo'lsa, soya shuncha yumshoq bo'ladi.", hint: "Darsda soyaning chetlari qaysi sonni kattalashtirganda yumshab qolgan edi?", alt: "Qattiq soyali kartochka va kod" },
    ru: { ctx: 'Тень у карточки жёсткая, с резкими краями. Коди хочет смягчить края тени.', q: 'Какую часть меняем?', opts: ['Первое число', 'Второе число', 'Третье число', 'Цвет'],
      ok: 'Точно! Третье число отвечает за размытие: чем оно больше, тем мягче тень.', hint: 'Какое число мы увеличивали на уроке, когда края тени становились мягкими?', alt: 'Карточка с жёсткой тенью и код' },
    en: { ctx: 'The card’s shadow is hard, with sharp edges. Kodi wants to soften the edges of the shadow.', q: 'Which part do we change?', opts: ['The first number', 'The second number', 'The third number', 'The colour'],
      ok: 'Got it! The third number controls the blur: the bigger it is, the softer the shadow.', hint: 'Which number did we increase in the lesson when the edges of the shadow turned soft?', alt: 'A card with a hard shadow and code' } }
];
