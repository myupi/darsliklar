// =============================================================================
// ТЕСТЫ К УРОКУ 18 «Точки, автопрокрутка и плавная смена» (часть 2 урока Bootstrap 9 «Карусель», 30.11.2026) — 5 вопросов.
// Тема части: точки carousel-indicators и data-bs-slide-to (счёт с нуля), data-bs-autoplay="true" (data-bs-ride — имя версии 5),
// data-bs-interval в миллисекундах, carousel-fade вместо slide (раздел Crossfade на сайте).
// Прежние из l09.jsx: 4 (data-bs-slide-to с нуля) — №2, 5 (data-bs-interval 3000) — №4.
// Новые: 1 (class точек carousel-indicators), 3 (атрибут автопрокрутки), 5 (что взять из примера Crossfade: class, а не id).
// Страница — честная (bs={BS_CSS}): карусель Bootstrap 6 без скрипта, первый слайд, точки рисует CSS Bootstrap.
// Верные ответы: A, C, D, B, D. Апостроф — только ASCII «'».
// =============================================================================
const SLUG = 'karusel';
const C18_DOT = (i) => `<button type="button" data-bs-target="#robotlar" data-bs-slide-to="${i}"${i ? '' : ' class="active" aria-current="true"'}></button>`;
const C18_PAGE = '<div id="robotlar" class="carousel slide"><div class="carousel-inner">'
  + '<div class="carousel-item active"><img src="slayd1.jpg" class="d-block w-100" alt=""></div>'
  + '<div class="carousel-item"><img src="slayd2.jpg" class="d-block w-100" alt=""></div></div>'
  + `<div class="carousel-indicators">${C18_DOT(0)}${C18_DOT(1)}</div></div>`;
const QS = [
  { id: 'bootstrap-09q2t1', target: 'bootstrap-09q2', ptype: 'Bootstrap', tag: 'carousel-indicators', correct: 0, mono: true,
    vis: () => <WqVis code={`<div class="___">\n  <button … data-bs-slide-to="0"></button>\n  <button … data-bs-slide-to="1"></button>\n</div>`} html={C18_PAGE} bs={BS_CSS} mark={[1]} />,
    uz: { ctx: "Rasm ostida nuqtalar paydo bo'ldi: har bir nuqta bitta slaydga olib boradi.", q: "Nuqtalar qatoriga qaysi class yoziladi?", opts: ['carousel-indicators', 'carousel-dots', 'indicators', 'carousel-points'],
      ok: "Qoyil! indicators — «ko'rsatkichlar» degani: nuqtalar qaysi slaydda turganingizni ko'rsatadi.", hint: "Karuselning hamma so'zlari carousel bilan boshlanadi. Darsda nuqtalarni nima deb atagan edik?", alt: "Nuqtali karusel va nuqtalar kodi" },
    ru: { ctx: 'Под фото появились точки: каждая точка ведёт к своему слайду.', q: 'Какой class пишут ряду точек?', opts: ['carousel-indicators', 'carousel-dots', 'indicators', 'carousel-points'],
      ok: 'Здорово! indicators значит «указатели»: точки показывают, на каком ты слайде.', hint: 'Все слова карусели начинаются с carousel. Как в уроке называли точки?', alt: 'Карусель с точками и код точек' },
    en: { ctx: 'Dots appeared under the photo: each dot leads to its own slide.', q: 'Which class does the row of dots get?', opts: ['carousel-indicators', 'carousel-dots', 'indicators', 'carousel-points'],
      ok: 'Nice work! indicators means “pointers”: the dots show which slide you’re on.', hint: 'Every carousel word starts with carousel. What did the lesson call the dots?', alt: 'A carousel with dots and the dots’ code' } },
  { id: 'bootstrap-09q2t2', target: 'bootstrap-09q2', ptype: 'Bootstrap', tag: 'slide-to', correct: 2, mono: true,
    vis: () => <WqVis code={`<div class="carousel-indicators">\n  <button data-bs-target="#robotlar" data-bs-slide-to="0"></button>\n  <button data-bs-target="#robotlar" data-bs-slide-to="1"></button>\n  <button data-bs-target="#robotlar" data-bs-slide-to="___"></button>\n</div>`} mark={[4]} />,
    uz: { ctx: "Uchinchi nuqta uchinchi slaydga o'tkazishi kerak.", q: "Bo'sh joyga qaysi son yoziladi?", opts: ['3', '1', '2', '0'],
      ok: "To'ppa-to'g'ri! Nuqtalar noldan sanaladi: 0 — birinchi slayd, 1 — ikkinchi, 2 — uchinchi.", hint: "Birinchi nuqtaga qarang: unda qaysi son turibdi? Sanoq qaysi sondan boshlanadi?", alt: "Karusel nuqtalarining kodi" },
    ru: { ctx: 'Третья точка должна переключать на третий слайд.', q: 'Какое число пишется на пустое место?', opts: ['3', '1', '2', '0'],
      ok: 'Верно! Точки считаются с нуля: 0 — первый слайд, 1 — второй, 2 — третий.', hint: 'Посмотри на первую точку: какое там число? С какого числа начинается счёт?', alt: 'Код точек карусели' },
    en: { ctx: 'The third dot should switch to the third slide.', q: 'Which number goes in the empty spot?', opts: ['3', '1', '2', '0'],
      ok: 'Right! The dots count from zero: 0 is the first slide, 1 the second, 2 the third.', hint: 'Look at the first dot: which number does it have? Where does the count start?', alt: 'The code of the carousel dots' } },
  { id: 'bootstrap-09q2t3', target: 'bootstrap-09q2', ptype: 'Bootstrap', tag: 'autoplay', correct: 3, mono: true,
    vis: () => <WqVis code={`<div id="robotlar" class="carousel slide"\n     ___>\n  <div class="carousel-inner">\n    …\n  </div>\n</div>`} mark={[2]} />,
    uz: { ctx: "Tugma bosilmasa ham, karusel rasmlari o'zi almashib tursin.", q: "Bo'sh joyga nima yoziladi?", opts: ['data-bs-ride="carousel"', 'data-bs-interval="true"', 'data-bs-slide="auto"', 'data-bs-autoplay="true"'],
      ok: "Juda zo'r! autoplay «true» bo'lsa, karusel o'zi aylanadi. data-bs-ride esa eski misollarda uchraydi.", hint: "Saytdagi Autoplay bo'limi esingizdami? Misolning birinchi qatorida qaysi atribut bor edi?", alt: "Karuselning birinchi qatori bo'sh joy bilan" },
    ru: { ctx: 'Пусть фото карусели меняются сами, даже если кнопки не нажимают.', q: 'Что пишется на пустое место?', opts: ['data-bs-ride="carousel"', 'data-bs-interval="true"', 'data-bs-slide="auto"', 'data-bs-autoplay="true"'],
      ok: 'Отлично! Если autoplay равен true, карусель листается сама. data-bs-ride — из старых примеров.', hint: 'Вспомни раздел Autoplay на сайте: какой атрибут был в первой строке примера?', alt: 'Первая строка карусели с пустым местом' },
    en: { ctx: 'Let the carousel photos change by themselves, even with no button clicks.', q: 'What goes in the empty spot?', opts: ['data-bs-ride="carousel"', 'data-bs-interval="true"', 'data-bs-slide="auto"', 'data-bs-autoplay="true"'],
      ok: 'Great! With autoplay set to true, the carousel slides by itself. data-bs-ride is from old examples.', hint: 'Remember the Autoplay section on the site: which attribute was in the example’s first line?', alt: 'The carousel’s first line with an empty spot' } },
  { id: 'bootstrap-09q2t4', target: 'bootstrap-09q2', ptype: 'Bootstrap', tag: 'interval', correct: 1, mono: true,
    vis: () => <WqVis code={`<div class="carousel-item active"\n     data-bs-interval="___">\n  <img src="slayd1.jpg" alt="">\n</div>`} mark={[2]} />,
    uz: { ctx: "Karusel o'zi aylanadi. Birinchi slayd 3 soniya turishi kerak.", q: "Bo'sh joyga nima yoziladi?", opts: ['3', '3000', '3s', '300'],
      ok: "Xuddi shunday! Vaqt millisekundda yoziladi: 1 soniya — 1000, demak 3 soniya — 3000.", hint: "data-bs-interval vaqtni qaysi birlikda o'qiydi? Odatiy qiymat 5000 edi — bu necha soniya?", alt: "data-bs-interval qiymati bo'sh slayd kodi" },
    ru: { ctx: 'Карусель листается сама. Первый слайд должен стоять 3 секунды.', q: 'Что пишется на пустое место?', opts: ['3', '3000', '3s', '300'],
      ok: 'Именно! Время пишут в миллисекундах: 1 секунда — 1000, значит 3 секунды — 3000.', hint: 'В каких единицах data-bs-interval читает время? Обычно было 5000 — это сколько секунд?', alt: 'Код слайда с пустым data-bs-interval' },
    en: { ctx: 'The carousel moves on its own. The first slide should stay for 3 seconds.', q: 'What goes in the empty spot?', opts: ['3', '3000', '3s', '300'],
      ok: 'Exactly! Time is written in milliseconds: 1 second is 1000, so 3 seconds is 3000.', hint: 'Which unit does data-bs-interval read time in? The default was 5000: how many seconds is that?', alt: 'Slide code with an empty data-bs-interval' } },
  { id: 'bootstrap-09q2t5', target: 'bootstrap-09q2', ptype: 'Bootstrap', tag: 'carousel-fade', correct: 3, mono: true,
    vis: () => <WqVis code={`<div id="carouselExampleFade"\n     class="carousel carousel-fade">\n  …\n</div>`} />,
    uz: { ctx: "Saytdagi Crossfade misoli shunday boshlanadi. Bizning rasmlarimiz ham joyida sekin erib almashsin.", q: "Karuselingizda slide o'rniga qaysi so'zni yozasiz?", opts: ['carouselExampleFade', 'Crossfade', 'fade', 'carousel-fade'],
      ok: "Topdingiz! Rasm qanday almashishini class aytadi. carouselExampleFade esa misoldagi id, u bizga kerak emas.", hint: "Qatorda ikkita atribut bor: id va class. Rasm qanday almashishini qaysi biri belgilaydi?", alt: "Saytdagi Crossfade misolining birinchi qatori" },
    ru: { ctx: 'Так начинается пример Crossfade на сайте. Пусть и наши фото меняются растворением.', q: 'Что написать в своей карусели вместо slide?', opts: ['carouselExampleFade', 'Crossfade', 'fade', 'carousel-fade'],
      ok: 'Точно! Как сменяются фото, задаёт class. А carouselExampleFade — id примера, он нам не нужен.', hint: 'В строке два атрибута: id и class. Какой из них задаёт, как сменяются фото?', alt: 'Первая строка примера Crossfade с сайта' },
    en: { ctx: 'This is how the Crossfade example starts on the site. Let our photos fade too.', q: 'What do you write in your carousel instead of slide?', opts: ['carouselExampleFade', 'Crossfade', 'fade', 'carousel-fade'],
      ok: 'Spot on! The class decides how photos change. carouselExampleFade is the example’s id, we don’t need it.', hint: 'The line has two attributes: id and class. Which one decides how the photos change?', alt: 'The first line of the Crossfade example from the site' } }
];
