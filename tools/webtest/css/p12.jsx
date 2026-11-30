// =============================================================================
// ТЕСТЫ К УРОКУ 12 КУРСА CSS «Высота, фото и поломки размеров» (часть 2 урока 6 «Размеры элементов», 29.11.2026) — 5 вопросов.
// Тема части: height (в px), width и height вместе растягивают фото, узнать размеры прямоугольника по картинке,
// height не прячет лишний текст (разгадка загадки урока), пробел между числом и знаком процента ломает значение.
// Вопросы 2 (width и height вместе) и 5 («40 %») — прежние из l06.jsx (№ 3, № 4), 1 (свойство для высоты),
// 3 (код прямоугольника) и 4 (height: 30px и длинный абзац) — новые. Ширина в px и % — часть 1, здесь только как знакомое.
// Верные ответы: B, A, D, C, D. Апостроф — только ASCII «'». Картинка — код и/или честная страница (WqVis).
// =============================================================================
const SLUG = 'razmery';
const QS = [
  { id: 'css-06q2t1', target: 'css-06q2', ptype: 'CSS', tag: 'height', correct: 1, mono: true,
    vis: () => <WqVis file="style.css" code={`h1 {\n  ___: 80px;\n}`} mark={[2]} />,
    uz: { ctx: "Kodi sarlavha qutisining balandligini 80 piksel qilmoqchi.", q: "Bo'sh joyga qaysi xususiyat yoziladi?", opts: ['font-size', 'height', 'width', 'size'],
      ok: "Topdingiz! height elementning balandligini beradi, width esa kengligini.", hint: "Kenglikni width deb yozgan edik. Balandlikning ham o'z xususiyati bor: uning nomi inglizchada qanday?", alt: "Xususiyati bo'sh qolgan h1 qoidasi" },
    ru: { ctx: 'Коди хочет сделать высоту заголовка 80 пикселей.', q: 'Какое свойство пишется на пустое место?', opts: ['font-size', 'height', 'width', 'size'],
      ok: 'Точно! height задаёт высоту элемента, а width — ширину.', hint: 'Ширину мы писали через width. У высоты тоже есть своё свойство: как оно называется по-английски?', alt: 'Правило h1 с пустым свойством' },
    en: { ctx: 'Kodi wants the heading’s height to be 80 pixels.', q: 'Which property goes in the empty spot?', opts: ['font-size', 'height', 'width', 'size'],
      ok: 'Got it! height sets the height of an element, and width sets its width.', hint: 'We wrote the width with width. Height has its own property too: what is it called in English?', alt: 'An h1 rule with an empty property' } },
  { id: 'css-06q2t2', target: 'css-06q2', ptype: 'CSS', tag: 'img', correct: 0,
    vis: () => <WqVis file="style.css" code={`img {\n  width: 150px;\n  height: 150px;\n}`}
      html={`<img src="tog.png" alt="tog'">`} css={`img{width:150px;height:150px;display:block}`} />,
    uz: { ctx: "Voy, tog'ning surati g'alati bo'lib qolibdi!", q: "Surat nimaga qiyshayib qoldi?", opts: ['width ham, height ham berilgan', 'width qiymati juda katta yozilgan', "Surat uchun px emas, foiz yozilishi kerak edi", "Surat fayli buzilib qolgan"],
      ok: "Xuddi shunday! Ikkalasini bersak, surat qiyshayib, kvadratga siqiladi. Faqat width bersak, balandlik o'zi moslashadi.", hint: "Kodda nechta o'lcham bor? Faqat kenglik bo'lsa, balandlik qanday bo'lardi?", alt: "Qiyshaygan surat" },
    ru: { ctx: 'Ой, фото горы стало странным!', q: 'Почему фото исказилось?', opts: ['Заданы и width, и height', 'Значение width слишком большое', 'Для фото нужны не px, а проценты', 'Файл с фото повреждён'],
      ok: 'Именно! Если задать оба, фото искажается: его сжимает в квадрат. Если только width, высота подстроится сама.', hint: 'Сколько размеров в коде? Что было бы с высотой, если бы осталась только ширина?', alt: 'Искажённое фото' },
    en: { ctx: 'Oops, the mountain photo looks weird!', q: 'Why did the photo get distorted?', opts: ['Both width and height are set', 'The width value is far too big', 'A photo needs percent, not px', 'The photo file is damaged'],
      ok: 'Exactly! With both, the photo gets distorted: it is squeezed into a square. With only width, the height adjusts by itself.', hint: 'How many sizes are in the code? What would happen to the height with only the width?', alt: 'A distorted photo' } },
  { id: 'css-06q2t3', target: 'css-06q2', ptype: 'CSS', tag: 'height', correct: 3, mono: true,
    vis: () => <WqVis html={`<div class="r"></div>`} css={`.r{width:140px;height:50px;background:#FDBA74}`} />,
    uz: { ctx: "Kodi sahifaga to'rtburchak chizdi: u keng va past chiqdi.", q: "Bu to'rtburchakni qaysi qator chizdi?", opts: ['width: 50px; height: 140px;', 'width: 140px; height: 140px;', 'width: 50px; height: 50px;', 'width: 140px; height: 50px;'],
      ok: "Qoyil! Keng va past to'rtburchakda kenglik katta, balandlik esa kichik: 140 va 50.", hint: "To'rtburchak yonga uzunmi yoki tepaga? width yonga qancha ekanini, height esa tepaga qancha ekanini bildiradi.", alt: "Keng va past to'rtburchak" },
    ru: { ctx: 'Коди нарисовал на странице прямоугольник: он вышел широким и низким.', q: 'Какая строка его нарисовала?', opts: ['width: 50px; height: 140px;', 'width: 140px; height: 140px;', 'width: 50px; height: 50px;', 'width: 140px; height: 50px;'],
      ok: 'Здорово! У широкого и низкого прямоугольника ширина большая, а высота маленькая: 140 и 50.', hint: 'Прямоугольник длиннее вбок или вверх? width — это насколько вбок, а height — насколько вверх.', alt: 'Широкий и низкий прямоугольник' },
    en: { ctx: 'Kodi drew a rectangle on the page: it came out wide and low.', q: 'Which line drew it?', opts: ['width: 50px; height: 140px;', 'width: 140px; height: 140px;', 'width: 50px; height: 50px;', 'width: 140px; height: 50px;'],
      ok: 'Nice work! A wide, low rectangle has a big width and a small height: 140 and 50.', hint: 'Is the rectangle longer sideways or upwards? width is how far sideways, height is how far up.', alt: 'A wide, low rectangle' } },
  { id: 'css-06q2t4', target: 'css-06q2', ptype: 'CSS', tag: 'overflow', correct: 2,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`p {\n  height: 30px;\n}`} mark={[2]}
      html={`<p>${T("Biz ertalab tog'ga chiqdik, kun bo'yi yurdik va kechqurun gulxan yoqdik.", 'Мы утром поднялись в горы, шли весь день, а вечером разожгли костёр.', 'We climbed the mountains in the morning, walked all day and made a campfire in the evening.')}</p>`}
      css={`p{height:30px;width:240px;background:#FFEDD5;margin:0 0 12px;font-size:16px}`} />; },
    uz: { ctx: "Abzasga height: 30px berildi, matn esa sig'madi.", q: "Sig'magan matn nima bo'ladi?", opts: ["Ortiqcha matn yashirib qo'yiladi", "Abzas o'zi balandlashib ketadi", "Matn qutidan pastga chiqib ketadi", "Ortiqcha matn butunlay o'chadi"],
      ok: "Mana shunday! height faqat quti balandligini beradi: matn sig'masa, pastga chiqib ketadi.", hint: "Rangli qutining pastki chetiga qarang: matn qayerda tugayapti?", alt: "Rangli qutidan chiqib ketgan matn" },
    ru: { ctx: 'Абзацу дали height: 30px, а текст не поместился.', q: 'Что станет с лишним текстом?', opts: ['Браузер спрячет лишний текст', 'Абзац сам вырастет по высоте', 'Текст вылезет из рамки вниз', 'Лишний текст пропадёт совсем'],
      ok: 'Вот оно что! height задаёт высоту рамки, а текст не прячется: он выходит за рамку вниз.', hint: 'Посмотри на нижний край цветной рамки: где заканчивается текст?', alt: 'Текст, вышедший за цветную рамку' },
    en: { ctx: 'The paragraph got height: 30px, but the text doesn’t fit.', q: 'What happens to the extra text?', opts: ['It gets hidden by the browser', 'The paragraph grows taller itself', 'It spills out of the box below', 'It disappears from the page'],
      ok: 'So that’s it! height sets only the box height: extra text spills out below, it isn’t hidden.', hint: 'Look at the bottom edge of the colored box: where does the text end?', alt: 'Text spilling out of a colored box' } },
  { id: 'css-06q2t5', target: 'css-06q2', ptype: 'CSS', tag: 'debug', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis file="style.css" code={`.quti {\n  width: 40 %;\n}`} mark={[2]}
      html={`<div class="quti">${T('Quti', 'Коробка', 'Box')}</div>`} css={`body{margin:0;padding:8px}.quti{width:40 %;background:#FED7AA;padding:8px;font-weight:700}`} />; },
    uz: { ctx: "Qutining eni 40 foiz bo'lishi kerak edi, lekin u butun qatorni egallabdi.", q: "Qaysi qator ishlaydi?", opts: ['width: 40;', 'width: %40;', 'width: 40 %;', 'width: 40%;'],
      ok: "To'ppa-to'g'ri! Son bilan foiz belgisi o'rtasida bo'sh joy bo'lmaydi.", hint: "Kodda son bilan foiz belgisi o'rtasida nima turibdi? Brauzer uni tushunadimi?", alt: "Butun qatorni egallagan quti" },
    ru: { ctx: 'Ширина коробки должна была быть 40%, а она заняла всю строку.', q: 'Какая строка работает?', opts: ['width: 40;', 'width: %40;', 'width: 40 %;', 'width: 40%;'],
      ok: 'Верно! Между числом и % пробела нет.', hint: 'Что стоит в коде между числом и %? Поймёт ли это браузер?', alt: 'Коробка на всю строку' },
    en: { ctx: 'The box was meant to be 40% wide, but it took the whole line.', q: 'Which line works?', opts: ['width: 40;', 'width: %40;', 'width: 40 %;', 'width: 40%;'],
      ok: 'Right! There’s no space between the number and %.', hint: 'What sits between the number and % in the code? Will the browser understand it?', alt: 'A box across the whole line' } }
];
