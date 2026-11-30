// =============================================================================
// ТЕСТЫ К УРОКУ 8 «Повтор, размер и поломки фона» (часть 2 урока CSS 4 «Фон», 29.11.2026) — 5 вопросов.
// Тема части: маленькая картинка по умолчанию повторяется плиткой, background-repeat: no-repeat (через дефис),
// background-size: cover закрывает весь фон, запасной background-color виден, пока картинки нет, имя файла в url — буква в букву.
// Вопросы 2 (no-repeat), 3 (cover) и 5 (tog.jpg вместо tog.png) — прежние из l04.jsx (№3, №4 и №5), 1 и 4 — новые.
// Верные ответы: A, C, B, D, B. Апостроф — только ASCII «'». Файлы фона — из WQ_FILES (yulduz.png, tog.png).
// =============================================================================
const SLUG = 'fon';
// Короткая страница: style и теги — один и тот же текст для редактора и для честного браузера.
const c4Mini = (css, body) => `<style>\n${css.split('\n').map((l) => '  ' + l).join('\n')}\n</style>\n${body}`;
const QS = [
  { id: 'css-04q2t1', target: 'css-04q2', ptype: 'CSS', tag: 'takrorlanish', correct: 0,
    vis: () => <WqVis code={c4Mini('body {\n  background-image: url("yulduz.png");\n}', '')} mark={[3]} />,
    uz: { ctx: "Papkadagi yulduz.png rasmi juda kichkina.", q: "Bu qoidadan keyin fonda nima ko'rinadi?",
      opts: ["Yulduzlar kafel kabi takrorlanadi", "Bitta yulduz, sahifaning burchagida", "Bitta yulduz butun fonni egallaydi", "Fon bo'sh qoladi, rasm chiqmaydi"],
      ok: "Xuddi shunday! Kichik rasm o'zi takrorlanib, butun fonni to'ldiradi: shuning uchun yulduzlar kafel kabi chiqadi.", hint: "Qoidada rasm bor, lekin uning takrorlanishi va o'lchami haqida bitta qator ham yo'q. Bunday qatorlar bo'lmasa, brauzer rasm bilan o'zi nima qiladi?", alt: "Faqat fon rasmi yozilgan body qoidasi" },
    ru: { ctx: 'Картинка yulduz.png в папке совсем маленькая.', q: 'Что появится на фоне после такого правила?',
      opts: ['Звёзды повторятся плиткой', 'Одна звезда в углу страницы', 'Одна звезда на весь фон', 'Фона не будет, картинка не появится'],
      ok: 'Точно! Маленькая картинка сама повторяется и заполняет весь фон: звёзды идут плиткой.', hint: 'В правиле есть картинка, но ни одной строки про повтор и размер. Что браузер выберет сам?', alt: 'Правило body только с картинкой фона' },
    en: { ctx: 'The picture yulduz.png in the folder is tiny.', q: 'What will appear on the background after this rule?',
      opts: ['The stars repeat like tiles', 'One star in the page corner', 'One star fills the whole background', 'No background, the picture won’t show'],
      ok: 'Exactly! A small picture repeats by itself and fills the whole background: the stars come out like tiles.', hint: 'The rule has a picture, but not one line about repeating or size. What will the browser choose on its own?', alt: 'A body rule with just a background picture' } },
  { id: 'css-04q2t2', target: 'css-04q2', ptype: 'CSS', tag: 'no-repeat', correct: 2, mono: true,
    vis: (L) => { const T = aqL(L); const src = c4Mini('body {\n  background-image: url("yulduz.png");\n}', `<h1>${T('Tungi osmon', 'Ночное небо', 'Night sky')}</h1>`); return <WqVis code={src} html={src} mark={[3]} />; },
    uz: { ctx: "Voy, yulduzlar kafel kabi takrorlanib ketdi! Yulduz bitta bo'lishi kerak.", q: "Qoidaga qaysi qatorni qo'shamiz?",
      opts: ['background-repeat: no repeat;', 'background-size: no-repeat;', 'background-repeat: no-repeat;', 'background-repeat: one;'],
      ok: "Juda zo'r! no-repeat chiziqcha bilan yoziladi va background-repeat xususiyatiga beriladi.", hint: "Takrorlanishni qaysi xususiyat boshqaradi? Qiymatdagi ikki so'z o'rtasida nima turadi: bo'sh joymi yoki chiziqchami?", alt: "Takrorlanayotgan yulduzli fon" },
    ru: { ctx: 'Ой, звёзды повторились плиткой! Звезда должна быть одна.', q: 'Какую строку добавим в правило?',
      opts: ['background-repeat: no repeat;', 'background-size: no-repeat;', 'background-repeat: no-repeat;', 'background-repeat: one;'],
      ok: 'Отлично! no-repeat пишется через дефис и даётся свойству background-repeat.', hint: 'Какое свойство управляет повтором? Что стоит между двумя словами значения: пробел или дефис?', alt: 'Фон со звёздами, повторёнными плиткой' },
    en: { ctx: 'Oops, the stars repeat like tiles! There should be just one star.', q: 'Which line do we add to the rule?',
      opts: ['background-repeat: no repeat;', 'background-size: no-repeat;', 'background-repeat: no-repeat;', 'background-repeat: one;'],
      ok: 'Great! no-repeat is written with a dash and goes to the background-repeat property.', hint: 'Which property controls repeating? What goes between the two words of the value: a space or a dash?', alt: 'A background with stars repeated like tiles' } },
  { id: 'css-04q2t3', target: 'css-04q2', ptype: 'CSS', tag: 'cover', correct: 1, mono: true,
    vis: () => <WqVis code={c4Mini('body {\n  background-image: url("tog.png");\n  background-repeat: no-repeat;\n  background-size: ___;\n}', '')} mark={[5]} />,
    uz: { ctx: "Tog' rasmi bitta, lekin o'ng tomoni va pasti bo'sh qolyapti. U butun fonni egallashi kerak.", q: "Bo'sh joyga nima yoziladi?", opts: ['repeat', 'cover', 'full', 'no-repeat'],
      ok: "Qoyil! cover rasmni kattalashtirib, butun fonni qoplaydi.", hint: "Bu xususiyat rasmning o'lchamini boshqaradi. Darsda butun fonni «yopib» turgan so'z qaysi edi?", alt: "Fon o'lchami bo'sh qolgan body qoidasi" },
    ru: { ctx: 'Картинка гор одна, но справа и снизу пусто. Она должна занять весь фон.', q: 'Что пишется на пустое место?', opts: ['repeat', 'cover', 'full', 'no-repeat'],
      ok: 'Именно! cover увеличивает картинку, и она закрывает весь фон.', hint: 'Это свойство размера картинки. Каким словом в уроке мы «накрывали» весь фон?', alt: 'Правило body с пустым размером фона' },
    en: { ctx: 'There is one mountain picture, but the right side and the bottom are empty. It should fill the whole background.', q: 'What goes in the empty spot?', opts: ['repeat', 'cover', 'full', 'no-repeat'],
      ok: 'Nice work! cover enlarges the picture so it covers the whole background.', hint: 'This property sets the picture size. Which word in the lesson “covered” the whole background?', alt: 'A body rule with an empty background size' } },
  { id: 'css-04q2t4', target: 'css-04q2', ptype: 'CSS', tag: 'zaxira-rang', correct: 3,
    vis: () => <WqVis code={c4Mini('body {\n  background-image: url("tog.png");\n  background-color: green;\n}', '')} mark={[4]} />,
    uz: { ctx: "Kodi rasm qatorining tagiga yana bitta fon qatori qo'shdi.", q: "Pastdagi qatordagi rang qachon ko'rinadi?",
      opts: ["Doim, rasmning ustidan chiqadi", "Rasm bilan aralashib, yangi rang chiqaradi", "Rasm takrorlanib turgan paytda", "Rasm topilmagan paytda"],
      ok: "Ajoyib! Bu zaxira rang: rasm topilmasa ham, fon bo'sh qolmaydi. Rasm yetmagan yoki shaffof joylarda ham shu rang ko'rinib turadi.", hint: "Ikki qatorni solishtirib ko'ring: biri rasm uchun, ikkinchisi rang uchun. Rasm chiqmay qolsa, fonda nima qoladi?", alt: "Fon rasmi va fon rangi bor body qoidasi" },
    ru: { ctx: 'Коди добавил под строкой с картинкой ещё одну строку фона.', q: 'Когда виден цвет из нижней строки?',
      opts: ['Всегда, поверх картинки', 'Смешивается с картинкой и даёт новый цвет', 'Когда картинка повторяется плиткой', 'Когда картинка не нашлась'],
      ok: 'Здорово! Это запасной цвет: картинка не нашлась — фон всё равно не пустой. А ещё он виден там, где картинки нет или она прозрачная.', hint: 'Сравни две строки: одна про картинку, другая про цвет. Что останется на фоне, если картинка не появится?', alt: 'Правило body с картинкой фона и цветом фона' },
    en: { ctx: 'Kodi added one more background line below the picture line.', q: 'When is the color from the bottom line visible?',
      opts: ['Always, on top of the picture', 'It blends with the picture into a new color', 'When the picture repeats as tiles', 'When the picture isn’t found'],
      ok: 'Spot on! It is a backup color: if the picture is missing, the background won’t stay empty. When the picture covers the whole background, the color doesn’t show.', hint: 'Compare the two lines: one is about a picture, the other about a color. What stays on the background if the picture doesn’t show up?', alt: 'A body rule with a background picture and a background color' } },
  { id: 'css-04q2t5', target: 'css-04q2', ptype: 'CSS', tag: 'fayl-nomi', correct: 1,
    vis: (L) => { const T = aqL(L); const src = c4Mini('body {\n  background-image: url("tog.jpg");\n  background-color: green;\n}', `<h1>${T('Tog\'lar', 'Горы', 'Mountains')}</h1>`); return <WqVis code={src} html={src} mark={[3]} />; },
    uz: { ctx: "Papkada tog.png bor, lekin sahifada faqat yashil rang.", q: "Nimaga shunday bo'ldi?",
      opts: ["background-color rasmni yopib qo'ydi", "Fayl nomi boshqa, rasm topilmadi", "Rasm faqat h1 tegida ishlaydi", "url so'zi ortiqcha, uni olib tashlash kerak"],
      ok: "To'ppa-to'g'ri! Kodda tog.jpg yozilgan, papkada esa tog.png turibdi. Rasm topilmasa, brauzer zaxira rangni ko'rsatadi: uni background-color beradi.", hint: "Kodda yozilgan fayl nomini papkadagi nom bilan harfma-harf solishtiring. Oxiriga qarang.", alt: "Yashil fonli sahifa va qoida" },
    ru: { ctx: 'В папке есть tog.png, а на странице только зелёный.', q: 'Почему так вышло?',
      opts: ['background-color закрыл картинку собой', 'Имя файла другое, картинки нет', 'Картинка работает только у h1', 'Слово url лишнее, его нужно убрать'],
      ok: 'Верно! В коде написано tog.jpg, а в папке лежит tog.png. Если картинки нет, браузер показывает запасной цвет — background-color.', hint: 'Сравни имя файла в коде с именем в папке буква в букву. Посмотри на конец.', alt: 'Страница с зелёным фоном и правило' },
    en: { ctx: 'The folder has tog.png, but the page is just green.', q: 'Why did that happen?',
      opts: ['background-color covered the picture', 'Wrong file name, so no picture', 'Pictures only work on h1', 'The word url is extra, remove it'],
      ok: 'Right! The code says tog.jpg, but the folder holds tog.png. With no picture, the browser shows the backup color — background-color.', hint: 'Compare the file name in the code with the one in the folder, letter by letter. Look at the end.', alt: 'A page with a green background and the rule' } }
];
