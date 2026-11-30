// =============================================================================
// ТЕСТЫ К УРОКУ 17 «Карусель: слайды и кнопки» (часть 1 урока Bootstrap 9 «Карусель», 30.11.2026) — 5 вопросов.
// Тема части: carousel → carousel-inner → carousel-item, active, карусель с сайта (Components → Carousel, src="..." → свои фото),
// кнопки data-bs-slide (prev / next) и data-bs-target с «#», строка script. Точки, автопрокрутка и carousel-fade — во второй части.
// Прежние из l09.jsx: 1 (carousel-inner) — №1, 2 (active) — №2, 3 (# в data-bs-target) — №4.
// Новые: 3 (копия с сайта: src="..." → имя своего фото), 5 (правой кнопке — next).
// Страница — честная (bs={BS_CSS}): карусель Bootstrap 6 на прокрутке браузера, без скрипта виден первый слайд.
// Верные ответы: B, D, C, B, A. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'karusel';
const c17Car = (inner, item1, src1) => `<div id="robotlar" class="carousel slide"><div class="${inner}"><div class="${item1}"><img src="${src1 || 'slayd1.jpg'}" class="d-block w-100" alt="${src1 ? '...' : ''}"></div><div class="carousel-item"><img src="${src1 || 'slayd2.jpg'}" class="d-block w-100" alt="${src1 ? '...' : ''}"></div></div></div>`;
const C17_PAGE = c17Car('carousel-inner', 'carousel-item active');
const c17Code = (inner, item1) => `<div id="robotlar" class="carousel slide">\n  <div class="${inner}">\n    <div class="${item1}">…</div>\n    <div class="carousel-item">…</div>\n  </div>\n</div>`;
const QS = [
  { id: 'bootstrap-09q1t1', target: 'bootstrap-09q1', ptype: 'Bootstrap', tag: 'carousel-inner', correct: 1, mono: true,
    vis: () => <WqVis code={c17Code('___', 'carousel-item active')} html={C17_PAGE} bs={BS_CSS} mark={[2]} />,
    uz: { ctx: "Karusel uch qavatdan iborat: tashqi div, slaydlar qatori va slaydlarning o'zi.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['carousel-list', 'carousel-inner', 'carousel-items', 'carousel-box'],
      ok: "Qoyil! inner — «ichki» degani: bu qavat carousel ichida turadi va slaydlarni o'rab turadi.", hint: "Darsdagi uch qavat esingizdami? O'rtadagisining nomi «ichki» ma'nosidagi inglizcha so'z bilan tugaydi.", alt: "O'rta qavati bo'sh karusel kodi va karusel" },
    ru: { ctx: 'Карусель — три слоя: внешний div, ряд слайдов и сами слайды.', q: 'Какое слово пишется на пустое место?', opts: ['carousel-list', 'carousel-inner', 'carousel-items', 'carousel-box'],
      ok: 'Здорово! inner значит «внутренний»: этот слой стоит внутри carousel и обнимает слайды.', hint: 'Вспомни три слоя из урока. Имя среднего кончается английским словом «внутренний».', alt: 'Код карусели с пустым средним слоем и карусель' },
    en: { ctx: 'A carousel has three layers: the outer div, the row of slides and the slides.', q: 'Which word goes in the empty spot?', opts: ['carousel-list', 'carousel-inner', 'carousel-items', 'carousel-box'],
      ok: 'Nice work! inner means “inside”: this layer sits inside carousel and wraps the slides.', hint: 'Remember the three layers from the lesson. The middle one ends with the English word for “inside”.', alt: 'Carousel code with an empty middle layer and the carousel' } },
  { id: 'bootstrap-09q1t2', target: 'bootstrap-09q1', ptype: 'Bootstrap', tag: 'active', correct: 3, mono: true,
    vis: () => <WqVis code={c17Code('carousel-inner', 'carousel-item ___')} html={C17_PAGE} bs={BS_CSS} mark={[3]} />,
    uz: { ctx: "Kodi qaysi slayd boshlang'ich ekanini belgilamoqchi.", q: "Boshlang'ich slaydning class atributiga qaysi so'z yoziladi?", opts: ['first', 'start', 'show', 'active'],
      ok: "To'ppa-to'g'ri! active boshlang'ich slaydni belgilaydi, karusel aynan shundan boshlanadi.", hint: "Darsda boshlang'ich slaydga «faol» degan so'z qo'yilgan edi. U inglizchada qanday bo'ladi?", alt: "Birinchi slaydi belgilangan karusel kodi" },
    ru: { ctx: 'Коди хочет отметить, какой слайд начальный.', q: 'Какое слово пишут в class начального слайда?', opts: ['first', 'start', 'show', 'active'],
      ok: 'Верно! active отмечает начальный слайд. С него карусель и начинается.', hint: 'В уроке начальному слайду писали слово «активный». Как оно по-английски?', alt: 'Код карусели с выделенным первым слайдом' },
    en: { ctx: 'Kodi wants to mark which slide is the starting one.', q: 'Which word goes in the starting slide’s class?', opts: ['first', 'start', 'show', 'active'],
      ok: 'Right! active marks the starting slide, so the carousel starts there.', hint: 'In the lesson the starting slide got a word meaning “currently on”. Which one?', alt: 'Carousel code with the first slide marked' } },
  { id: 'bootstrap-09q1t3', target: 'bootstrap-09q1', ptype: 'Bootstrap', tag: 'src', correct: 2,
    vis: () => <WqVis code={`<div class="carousel-item active">\n  <img src="..." alt="...">\n</div>`} html={c17Car('carousel-inner', 'carousel-item active', '...')} bs={BS_CSS} mark={[2]} />,
    uz: { ctx: "Karuselni saytdan nusxalab, body ichiga qo'ydik. Lekin rasmlar chiqmadi.", q: "Rasmlar chiqishi uchun nimani o'zgartirasiz?", opts: ['Hamma slaydlarga active yozaman', "Oxiriga script qatorini qo'yaman", 'src atributiga rasm nomini yozaman', 'alt atributiga rasm nomini yozaman'],
      ok: "Juda zo'r! Saytdagi misolda src ichida uch nuqta turadi. Uni o'z rasmingiz nomiga almashtirasiz.", hint: "Brauzer rasmni qaysi atributdan qidiradi? Hozir u yerda nima yozilgan?", alt: "Saytdan olingan karusel kodi va chiqmagan rasm" },
    ru: { ctx: 'Скопировали карусель с сайта и вставили в body. Но фото не появились.', q: 'Что поменять, чтобы фото появились?', opts: ['Написать active у всех слайдов', 'Добавить в конец строку script', 'В src написать имя своего фото', 'В alt написать имя своего фото'],
      ok: 'Отлично! В примере с сайта в src стоят три точки. Их меняют на имя своего фото.', hint: 'Из какого атрибута браузер берёт фото? Что там сейчас написано?', alt: 'Код карусели с сайта и несуществующее фото' },
    en: { ctx: 'We copied the carousel from the site into body. But the photos didn’t show.', q: 'What should change so the photos appear?', opts: ['Add active to every slide', 'Add the script line at the end', 'Put your photo’s name in src', 'Put your photo’s name in alt'],
      ok: 'Great! In the site’s example src holds three dots. You swap them for your photo’s name.', hint: 'Which attribute does the browser take the photo from? What’s written there now?', alt: 'Carousel code from the site and a missing photo' } },
  { id: 'bootstrap-09q1t4', target: 'bootstrap-09q1', ptype: 'Bootstrap', tag: 'data-bs-target', correct: 1,
    vis: () => <WqVis code={`<div id="robotlar" class="carousel slide">\n  …\n</div>\n<button class="btn-icon btn-sm"\n        data-bs-slide="next"\n        data-bs-target="robotlar">›</button>`} mark={[6]} />,
    uz: { ctx: "«›» bosilganda karusel keyingi slaydga o'tmayapti. script qatori esa bor.", q: 'Tugma nimaga ishlamayapti?', opts: ["next o'rniga right yozish kerak", "id oldida # yo'q: #robotlar kerak", 'Tugmaga btn-solid yozilmagan', "Karuselda id bo'lmasligi kerak"],
      ok: "Topdingiz! data-bs-target karuselni id bo'yicha qidiradi, id oldida esa # turishi shart.", hint: "Tugma karuselni id bo'yicha topadi. Darsda id oldiga qanday belgi qo'yilgan edi?", alt: "Karusel tugmasining kodi" },
    ru: { ctx: 'При нажатии «›» карусель не переходит дальше. Строка script при этом есть.', q: 'Почему кнопка не работает?', opts: ['Вместо next нужно right', 'Перед id нет #: нужно #robotlar', 'У кнопки нет btn-solid', 'У карусели не должно быть id'],
      ok: 'Точно! data-bs-target ищет карусель по id, и перед id обязательно стоит #.', hint: 'Кнопка находит карусель по id. Какой знак в уроке ставили перед id?', alt: 'Код кнопки карусели' },
    en: { ctx: 'Clicking “›” doesn’t move the carousel on. The script line is there, though.', q: 'Why doesn’t the button work?', opts: ['It should say right, not next', 'No # before the id: #robotlar', 'The button has no btn-solid', 'The carousel must have no id'],
      ok: 'Spot on! data-bs-target finds the carousel by id, and the id needs # in front.', hint: 'The button finds the carousel by its id. Which sign went before the id in the lesson?', alt: 'The code of a carousel button' } },
  { id: 'bootstrap-09q1t5', target: 'bootstrap-09q1', ptype: 'Bootstrap', tag: 'data-bs-slide', correct: 0, mono: true,
    vis: () => <WqVis code={`<button class="btn-icon btn-sm"\n        data-bs-target="#robotlar"\n        data-bs-slide="prev">‹</button>\n<button class="btn-icon btn-sm"\n        data-bs-target="#robotlar"\n        data-bs-slide="___">›</button>`} mark={[6]} />,
    uz: { ctx: "Chap tugma oldingi slaydga qaytaradi. O'ng tugma esa keyingisiga o'tkazishi kerak.", q: "Bo'sh joyga nima yoziladi?", opts: ['next', 'right', 'prev', 'forward'],
      ok: "Xuddi shunday! next — «keyingi», prev — «oldingi» degani. O'ng tugma karuselni oldinga suradi.", hint: "Chap tugmada prev turibdi, ya'ni «oldingi» degani. O'ng tugmaga uning teskarisi kerak.", alt: "Karuselning ikki tugmasi kodi" },
    ru: { ctx: 'Левая кнопка возвращает к прошлому слайду. Правая должна вести к следующему.', q: 'Что пишется на пустое место?', opts: ['next', 'right', 'prev', 'forward'],
      ok: 'Именно! next — «следующий», prev — «предыдущий». Правая кнопка листает вперёд.', hint: 'У левой кнопки prev, то есть «предыдущий». Правой нужно наоборот.', alt: 'Код двух кнопок карусели' },
    en: { ctx: 'The left button goes back a slide. The right one should go to the next slide.', q: 'What goes in the empty spot?', opts: ['next', 'right', 'prev', 'forward'],
      ok: 'Exactly! next means “following”, prev means “previous”. The right button moves forward.', hint: 'The left button has prev, meaning “previous”. The right one needs the opposite.', alt: 'The code of the two carousel buttons' } }
];
