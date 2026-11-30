// =============================================================================
// ТЕСТЫ К УРОКУ 5 «Картинки: img-fluid и круглые углы» (часть 1 урока Bootstrap 3 «Загрузка и изображения», 30.11.2026) — 5 вопросов.
// Тема части: img-fluid вписывает фото в экран (Bootstrap 6 сам не сжимает; img-responsive — имя из старых примеров),
// но не растягивает маленькое фото; где его найти на сайте (Content → Images, Responsive images);
// углы — rounded, rounded-circle (Utilities → Border radius); у вытянутого фото rounded-circle даёт овал.
// Spinner и placeholder — часть 2, здесь их нет.
// Вопросы 1 (img-fluid) и 4 (rounded-circle) — прежние из l03.jsx (t1 и t2; убраны img-thumbnail и rounded-pill из вариантов:
// img-thumbnail тоже вписывает фото, rounded-pill на квадрате тоже даёт круг), 2 (маленькое фото на ноутбуке),
// 3 (страница сайта) и 5 (овал) — новые.
// Верные ответы: B, A, C, D, B. Апостроф — только ASCII «'». Картинки — из WQ_FILES (jamoa.jpg 800×300, murabbiy.jpg 160×160).
// =============================================================================
const SLUG = 'zagruzka-i-izobrazheniya';
const b3H = (T) => `<h2>${T('Bizning jamoa', 'Наша команда', 'Our team')}</h2>`;
const QS = [
  { id: 'bootstrap-03q1t1', target: 'bootstrap-03q1', ptype: 'Bootstrap', tag: 'img-fluid', correct: 1, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`${b3H(T)}\n<img src="jamoa.jpg" class="___" alt="${T('Jamoa', 'Команда', 'Team')}">`} html={`${b3H(T)}\n<img src="jamoa.jpg" alt="${T('Jamoa', 'Команда', 'Team')}">`} bs={BS_CSS} vw={360} mark={[2]} />; },
    uz: { ctx: "Telefonda jamoa rasmi ekrandan chiqib ketdi.", q: "Rasm ekranga sig'ishi uchun class atributiga nima yoziladi?", opts: ['img-responsive', 'img-fluid', 'img-circle', 'rounded-circle'],
      ok: "Qoyil! img-fluid rasmni ekran kengligiga sig'diradi. img-responsive esa eski misollardagi nom, u ishlamaydi.", hint: "Bootstrap 6 rasmni o'zi kichraytirmaydi. Darsda rasmni ekranga sig'dirgan so'z esingizdami? U eski nom emas edi.", alt: "Telefon ekranidan chiqib ketgan rasm" },
    ru: { ctx: 'На телефоне фото команды вылезло за экран.', q: 'Что написать в class, чтобы фото уместилось?', opts: ['img-responsive', 'img-fluid', 'img-circle', 'rounded-circle'],
      ok: 'Здорово! img-fluid вписывает фото в ширину экрана. А img-responsive — имя из старых примеров, оно не работает.', hint: 'Bootstrap 6 сам фото не сжимает. Помнишь слово, которым в уроке вписывали фото в экран? Это не старое имя.', alt: 'Фото, вылезшее за экран телефона' },
    en: { ctx: 'On a phone, the team photo sticks out past the screen.', q: 'What goes in class so the photo fits?', opts: ['img-responsive', 'img-fluid', 'img-circle', 'rounded-circle'],
      ok: 'Nice work! img-fluid fits the photo to the screen width. img-responsive is a name from old examples, and it doesn’t work.', hint: 'Bootstrap 6 doesn’t shrink photos by itself. Remember the word that fit a photo to the screen in the lesson? It isn’t an old name.', alt: 'A photo sticking out of a phone screen' } },
  { id: 'bootstrap-03q1t2', target: 'bootstrap-03q1', ptype: 'Bootstrap', tag: 'img-fluid-kichik', correct: 0,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<img src="murabbiy.jpg"\n     class="img-fluid"\n     alt="${T('Murabbiy', 'Тренер', 'Coach')}">`} mark={[2]} />; },
    uz: { ctx: "Noutbuk ekrani keng, murabbiy rasmi esa kichkina: atigi 160 piksel.", q: "img-fluid noutbukda bu rasmni nima qiladi?", opts: ["O'z o'lchamida qoldiradi", "Ekran kengligigacha cho'zadi", "Enini cho'zadi, bo'yi o'zgarmaydi", "Noutbukda yashirib qo'yadi"],
      ok: "Ajoyib! img-fluid rasmni faqat kichraytira oladi: katta rasmni ekranga sig'diradi, kichigini esa o'z o'lchamida qoldiradi.", hint: "img-fluid rasmga «ota tegdan keng bo'lma» deydi. 160 piksellik rasm noutbuk ekranidan kengmi?", alt: "img-fluid yozilgan kichik rasm kodi" },
    ru: { ctx: 'Экран ноутбука широкий, а фото тренера маленькое: всего 160 пикселей.', q: 'Что img-fluid сделает с этим фото на ноутбуке?', opts: ['Оставит в своём размере', 'Растянет на всю ширину', 'Растянет только в ширину', 'Спрячет на ноутбуке'],
      ok: 'Отлично! img-fluid умеет только уменьшать: большое фото вписывает в экран, а маленькое оставляет как есть.', hint: 'img-fluid говорит фото: «не будь шире родителя». Фото в 160 пикселей шире экрана ноутбука?', alt: 'Код маленького фото с img-fluid' },
    en: { ctx: 'The laptop screen is wide, and the coach’s photo is small: only 160 pixels.', q: 'What does img-fluid do to this photo on a laptop?', opts: ['Keeps it at its own size', 'Stretches it to full width', 'Stretches only its width', 'Hides it on a laptop'],
      ok: 'Great! img-fluid can only shrink: it fits a big photo to the screen and leaves a small one as it is.', hint: 'img-fluid tells the photo: “don’t be wider than the parent”. Is a 160-pixel photo wider than a laptop screen?', alt: 'Code of a small photo with img-fluid' } },
  { id: 'bootstrap-03q1t3', target: 'bootstrap-03q1', ptype: 'Bootstrap', tag: 'sayt', correct: 2, mono: true,
    vis: () => <WqVis code={`<img src="robot.png"\n     class="___"\n     alt="Robot">`} mark={[2]} />,
    uz: { ctx: "Rasmni ekranga sig'diradigan so'zni unutib qo'ydingiz. Uni saytdan topamiz.", q: "getbootstrap.com saytida qaysi sahifani ochasiz?", opts: ['Utilities → Colors', 'Utilities → Border radius', 'Content → Images', 'Components → Alert'],
      ok: "To'ppa-to'g'ri! Rasm haqidagi hamma narsa Content → Images sahifasida turadi. img-fluid uning Responsive images qismida bor.", hint: "Darsda img-fluid so'zini Responsive images qismidan olgan edik. Bu qism qaysi sahifada edi?", alt: "class atributi bo'sh qolgan rasm kodi" },
    ru: { ctx: 'Ты забыл слово, которое вписывает фото в экран. Найдём его на сайте.', q: 'Какую страницу getbootstrap.com откроешь?', opts: ['Utilities → Colors', 'Utilities → Border radius', 'Content → Images', 'Components → Alert'],
      ok: 'Верно! Всё про картинки — на странице Content → Images. img-fluid — в её части Responsive images.', hint: 'В уроке img-fluid брали из части Responsive images. На какой странице была эта часть?', alt: 'Код фото с пустым class' },
    en: { ctx: 'You forgot the word that fits a photo to the screen. Let’s find it on the site.', q: 'Which getbootstrap.com page do you open?', opts: ['Utilities → Colors', 'Utilities → Border radius', 'Content → Images', 'Components → Alert'],
      ok: 'Right! Everything about images is on the Content → Images page. img-fluid is in its Responsive images part.', hint: 'In the lesson we took img-fluid from the Responsive images part. Which page was that part on?', alt: 'Photo code with an empty class' } },
  { id: 'bootstrap-03q1t4', target: 'bootstrap-03q1', ptype: 'Bootstrap', tag: 'rounded', correct: 3, mono: true,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<img src="murabbiy.jpg" class="___"\n     alt="${T('Murabbiy', 'Тренер', 'Coach')}">`} html={`<img src="murabbiy.jpg" class="rounded-circle" alt="">`} bs={BS_CSS} mark={[1]} />; },
    uz: { ctx: "Murabbiyning rasmi sahifadagidek doira bo'lishi kerak.", q: "Bo'sh joyga qaysi so'z yoziladi?", opts: ['rounded', 'img-circle', 'img-thumbnail', 'rounded-circle'],
      ok: "Xuddi shunday! rounded-circle kvadrat rasmni doiraga aylantiradi. rounded esa burchaklarni ozgina yumaloqlaydi, xolos.", hint: "Burchak so'zlari Border radius sahifasida turardi. Ulardan qaysi biri burchakni ozgina emas, to'liq yumaloqlaydi?", alt: "Doira shaklidagi murabbiy rasmi" },
    ru: { ctx: 'Фото тренера должно стать кругом, как на странице.', q: 'Какое слово пишется на пустое место?', opts: ['rounded', 'img-circle', 'img-thumbnail', 'rounded-circle'],
      ok: 'Именно! rounded-circle превращает квадратное фото в круг. А rounded лишь слегка скругляет углы.', hint: 'Слова для углов были на странице Border radius. Какое из них скругляет не чуть-чуть, а полностью?', alt: 'Круглое фото тренера' },
    en: { ctx: 'The coach’s photo should be a circle, like on the page.', q: 'Which word goes in the empty spot?', opts: ['rounded', 'img-circle', 'img-thumbnail', 'rounded-circle'],
      ok: 'Exactly! rounded-circle turns a square photo into a circle. rounded only softens the corners a little.', hint: 'The corner words were on the Border radius page. Which one rounds fully, not just a little?', alt: 'A round photo of the coach' } },
  { id: 'bootstrap-03q1t5', target: 'bootstrap-03q1', ptype: 'Bootstrap', tag: 'oval', correct: 1,
    vis: (L) => { const T = aqL(L); return <WqVis code={`<img src="jamoa.jpg"\n     class="img-fluid rounded-circle"\n     alt="${T('Jamoa', 'Команда', 'Team')}">`} html={`<img src="jamoa.jpg" class="img-fluid rounded-circle" alt="">`} bs={BS_CSS} vw={360} mark={[2]} />; },
    uz: { ctx: "Jamoa rasmini doira qilmoqchi edik, lekin u oval bo'lib qoldi.", q: "Nimaga doira chiqmadi?", opts: ["img-fluid doirani buzib qo'ydi", "Rasm kvadrat emas, cho'zinchoq", "Doira uchun img-circle kerak", "rounded-circle faqat kichik rasmda ishlaydi"],
      ok: "Topdingiz! rounded-circle rasmning eni va bo'yini o'zgartirmaydi: kvadrat rasm doira bo'ladi, cho'zinchoq rasm esa oval bo'lib qoladi.", hint: "Murabbiyning rasmi doira bo'lgan edi. Uning shakli jamoa rasmidan nimasi bilan farq qiladi?", alt: "Oval shaklidagi jamoa rasmi" },
    ru: { ctx: 'Хотели сделать фото команды кругом, а получился овал.', q: 'Почему не получился круг?', opts: ['img-fluid сломал круг', 'Фото не квадратное, а вытянутое', 'Для круга нужен img-circle', 'rounded-circle — только для маленьких фото'],
      ok: 'Точно! rounded-circle не меняет ширину и высоту фото: квадратное станет кругом, а вытянутое — овалом.', hint: 'Фото тренера стало кругом. Чем его форма отличается от фото команды?', alt: 'Фото команды в виде овала' },
    en: { ctx: 'We wanted the team photo to be a circle, but it became an oval.', q: 'Why didn’t it become a circle?', opts: ['img-fluid broke the circle', 'The photo is long, not square', 'A circle needs img-circle', 'rounded-circle is only for small photos'],
      ok: 'You got it! rounded-circle doesn’t change the photo’s width and height: a square one becomes a circle, a long one an oval.', hint: 'The coach’s photo became a circle. How is its shape different from the team photo?', alt: 'The team photo as an oval' } }
];
