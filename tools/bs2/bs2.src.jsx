// =============================================================================
// МОДУЛЬ «BOOTSTRAP» · Урок 2 — «Цвета и кнопки»
// (облик «Редактор», как урок 1 модуля; 20.11.2026). Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/bs2/build.mjs → lessons/bootstrap/02-cveta-i-knopki.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 2 · «Цвета и кнопки» · модуль bootstrap-m1 =====
//
// ЗАМЫСЕЛ (20.11.2026). Урок 1 пройден: Bootstrap — готовый CSS, сайт getbootstrap.com, CDN, Alert и theme-*. Теперь
// сайт кружка роботов получает кнопки и цвета. Кнопка Bootstrap 6 — два слова: стиль (btn-solid — с заливкой,
// btn-outline — с рамкой) и цвет (theme-*); цвет текста — fg-*, фон — bg-* (в версии 5 — btn-primary, text-success:
// в 6 не работают). Ученик учится находить на сайте страницу Button, по картинке примера находить строку кода,
// копировать её и настраивать; Utilities → Colors и Background. Загадка (без имён): Коди думает, что у каждой вещи
// свои слова цвета и их надо зубрить; разгадка перед выводом — слова цвета одна семья (success, danger…).
// Решения заказчика — CLAUDE.md, «Модуль Bootstrap»; 20.11.2026: «с первого урока берём как на видео, но слайдов как
// обычно не меньше 17».
//
// ДУГА (18 экранов; экрана плана нет). Сценарий — docs/scenarij-bootstrap-02-cveta-i-knopki.md.
//   s1 крючок (серая кнопка, Yozildi: 0 → два слова class) · кнопки: s2 показ (стиль + цвет) · x1 пульт · r1 читаем код ·
//   g1 показ «как видео» (Button, Variants) · s6 показ «как видео» (строку — в код, свой текст, имя версии 5) ·
//   t1 сам (найти и взять) · t2 по образцу (3 раунда) · одно слово везде: s8 показ · t3 в цвет объявления ·
//   текст и фон: s10 показ «как видео» (Colors, fg-*) · t4 · s12 показ «как видео» (Background, bg-*) · t5 ·
//   итог: q1 картинка → код · t6 почему не красится · w1 своя кнопка · s18 вывод с разгадкой.
//
// ОСОБЫЕ ПРАВИЛА УРОКА
//   · Честная страница: iframe без скриптов, настоящий bootstrap.min.css 6.0.0-alpha.1; class — как набран.
//   · Сайт Bootstrap — похожая страница в окне Chrome (светлая): страницы Button, Colors, Background сверены с docs 6.0.
//   · Узбекский — по /uzbekcha: апостроф ASCII, «ya'ni … degani», полные фразы; в речи нет символов.
//
// СИСТЕМА СЛОВ: Bootstrap, class, btn-solid, btn-outline, theme-*, fg-*, bg-*, Button, Utilities, Colors, Background,
// Variants — по-английски (правка речи в build.mjs); tugma — кнопка; uslub — стиль (draft); ichi to'la — с заливкой;
// chegarali — с рамкой; rang so'zi — слово цвета; matn rangi — цвет текста; fon — фон; namuna — образец.
//
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'bootstrap-02-cveta-i-knopki',
  module: 'bootstrap-m1',
  lessonTitle: {
    uz: '2-dars. Ranglar va tugmalar',
    ru: 'Урок 2. Цвета и кнопки',
    en: 'Lesson 2. Colors and buttons'
  }
};
const L3 = (uz, ru, en) => ({ uz: uz, ru: ru, en: en });
const fillL = (node, vars) => {
  const out = {};
  LANGS.forEach((l) => {
    let s = node[l] !== undefined ? node[l] : node.ru;
    Object.keys(vars || {}).forEach((k) => {
      const v = vars[k];
      s = s.split('{' + k + '}').join(v && typeof v === 'object' ? (v[l] !== undefined ? v[l] : v.ru) : v);
    });
    out[l] = s;
  });
  return out;
};

const UI = {
  check: L3('Tekshirish', 'Проверить', 'Check'),
  goal: L3('Vazifa', 'Задание', 'Task'),
  code: L3('Kod', 'Код', 'Code'),
  result: L3('Natija', 'Результат', 'Result'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3('Yuklanish va rasmlar', 'Загрузка и изображения', 'Loading and images'),
  withBs: L3('Bootstrap bilan', 'С Bootstrap', 'With Bootstrap'),
  ready: L3('Tayyor', 'Готово', 'Done'),
  paste: L3("Shu yerga qo'ying", 'Вставь сюда', 'Paste here'),
  copied: L3('Nusxalandi', 'Скопировано', 'Copied'),
  need: L3('Kerak', 'Нужно', 'Goal'),
  mySite: L3('Mening saytim', 'Мой сайт', 'My site'),
  hintN: L3('Yordam', 'Подсказка', 'Hint'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  noTags: L3("Bu yerga faqat matn yozing, burchakli qavslar kerak emas.", 'Здесь нужен только текст, без угловых скобок.', 'Only text here, no angle brackets.')
};
// ───────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, done, ok, msgs, hints, why, … ; печатаются: eyebrow, ask, site.
// ───────────────────────────────────────────────────────────────────────────
const C = {
  // Сайт кружка — содержимое страницы (не звучит).
  site: {
    title: L3("Robot to'garagi", 'Кружок роботов', 'Robot club'),
    h1: L3("Robot to'garagi", 'Кружок роботов', 'Robot club'),
    when: L3('Shanba kuni, soat 10:00', 'В субботу, в 10:00', 'Saturday, 10:00'),
    notice: L3("Joylar soni cheklangan!", 'Мест мало!', 'Places are limited!'),
    btn: L3("Ro'yxatdan o'tish", 'Записаться', 'Sign up'),
    more: L3('Batafsil', 'Подробнее', 'More')
  },
  // Поля в class (t2–t5, w1): причины промахов — общие.
  fill: {
    right: L3("Barakalla!", 'Точно!', 'Exactly!'),
    msgs: {
      empty: L3("Bo'sh joyga bitta so'z yozing.", 'Впиши в пустое место одно слово.', 'Type one word into the empty spot.'),
      dot: L3("Nuqta kerak emas. Nuqta CSS faylida turadi, class ichida esa so'z nuqtasiz yoziladi.", 'Точка не нужна. Точка бывает в файле CSS, а в class слово пишется без точки.', 'No dot needed. The dot lives in a CSS file; inside class the word goes without it.'),
      cyr: L3("Bu yerga lotin harflari kerak. Bootstrap so'zlari inglizcha, ularni saytdan oling.", 'Здесь нужны латинские буквы. Слова Bootstrap — английские, бери их с сайта.', 'Latin letters are needed here. Bootstrap’s words are English: take them from the site.'),
      one: L3("Bu joyga bitta so'z kerak, ichida bo'sh joy bo'lmasin.", 'Сюда нужно одно слово, без пробелов внутри.', 'One word goes here, with no spaces inside.'),
      native: L3("Bootstrap rangni oddiy nomi bilan emas, o'z so'zi bilan ataydi. So'zni saytdan oling.", 'Bootstrap называет цвет не обычным словом, а своим. Возьми слово с сайта.', 'Bootstrap doesn’t call a color by its plain name but by its own word. Take the word from the site.'),
      v5: L3("Bu nom Bootstrapning beshinchi versiyasidan qolgan. Oltinchisida u ishlamaydi, so'zni saytdan oling.", 'Это старое имя из пятой версии Bootstrap. В шестой оно не работает, возьми слово с сайта.', 'That’s an old name from Bootstrap version five. It doesn’t work in version six: take the word from the site.'),
      isShape: L3("Bu so'z uslubni bildiradi. Bu joyga esa rang so'zi kerak.", 'Это слово стиля. А сюда нужно слово цвета.', 'That’s a style word. This spot needs a color word.'),
      isColor: L3("Bu so'z rangni bildiradi. Bu joyga esa uslub kerak: ichi to'la yoki chegarali.", 'Это слово цвета. А сюда нужен стиль: с заливкой или с рамкой.', 'That’s a color word. This spot needs a style: filled or outlined.'),
      noPrefix: L3("Oz qoldi! Saytda bu so'z to'liq yozilgan: {w}.", 'Почти! На сайте это слово записано целиком: {w}.', 'Close! On the site the word is written in full: {w}.'),
      noColor: L3("Bootstrap bunday so'zni bilmaydi: \u2063{w}\u2064. Shuning uchun rang chiqmadi. Saytdagi so'zlardan birini oling.", 'Bootstrap не знает такого слова: \u2063{w}\u2064. Поэтому цвета нет. Возьми одно из слов на сайте.', 'Bootstrap doesn’t know this word: \u2063{w}\u2064. So there’s no color. Take one of the words from the site.'),
      noShape: L3("Bunday uslub yo'q: \u2063{w}\u2064. Tugmaning ikkita uslubi bor: btn-solid va btn-outline.", 'Такого стиля нет: \u2063{w}\u2064. У кнопки два стиля: btn-solid и btn-outline.', 'There’s no such style: \u2063{w}\u2064. A button has two styles: btn-solid and btn-outline.'),
      otherShape: L3("Uslub boshqa chiqdi. Namunaga qarang: tugmaning ichi to'lami yoki faqat chegarasi bormi?", 'Стиль получился другой. Посмотри на образец: кнопка залита цветом или у неё только рамка?', 'The style came out different. Look at the goal: is the button filled, or does it just have a border?'),
      other: L3("Bootstrap bu so'zni taniydi, lekin rang namunadagidan boshqa chiqdi. Sahifani namuna bilan solishtiring va saytdan o'sha rangni toping.", 'Bootstrap это слово знает, но цвет не как в образце. Сравни страницу с образцом и найди этот цвет на сайте.', 'Bootstrap knows that word, but the color isn’t the one in the goal. Compare the page with the goal and find that color on the site.'),
      fam_theme: L3("Bu so'z boshqa narsa uchun: \u2063{w}\u2064. Tugma va e'lon rangi theme so'zi bilan boshlanadi.", 'Это слово для другого: \u2063{w}\u2064. Цвет кнопки и объявления начинается со слова theme.', 'This word is for something else: \u2063{w}\u2064. A button’s or notice’s color starts with theme.'),
      fam_fg: L3("Bu matn rangi emas: \u2063{w}\u2064. Matn rangi fg bilan boshlanadi.", 'Это не цвет текста: \u2063{w}\u2064. Цвет текста начинается с fg.', 'That’s not a text color: \u2063{w}\u2064. Text color starts with fg.'),
      fam_bg: L3("Bu fon emas: \u2063{w}\u2064. Fon rangi bg bilan boshlanadi, fg esa matn rangi.", 'Это не фон: \u2063{w}\u2064. Фон начинается с bg, а fg — это цвет текста.', 'That’s not a background: \u2063{w}\u2064. Background starts with bg, and fg is the text color.')
    }
  },
  s1: {
    eyebrow: L3("Kulrang tugma", 'Серая кнопка', 'A gray button'),
    say: L3("Salom! Robot to'garagining sayti tayyor, pastida ro'yxatdan o'tish tugmasi bor. Lekin hech kim yozilmadi, qarang, nol! Tugma kulrang va zerikarli, uni hech kim payqamayapti. Keling, Bootstrapdan yordam so'raymiz. «Bootstrap bilan» tugmasini bosing.",
      'Привет! Сайт кружка роботов готов, внизу есть кнопка записи. Но никто не записался, смотри, ноль! Кнопка серая и скучная, её никто не замечает. Давай попросим помощи у Bootstrap. Нажми «С Bootstrap».',
      'Hi! The robot club site is ready, with a sign-up button at the bottom. But nobody signed up, look, zero! The button is gray and dull, nobody notices it. Let’s ask Bootstrap for help. Tap “With Bootstrap”.'),
    magic: L3("Voy! Tugma yashil bo'ldi va darrov ko'zga tashlanyapti. Odamlar yozila boshladi! Kodga qarang: class ichida atigi ikkita so'z turibdi.",
      'Ого! Кнопка стала зелёной и сразу бросается в глаза. Люди начали записываться! Посмотри на код: в class всего два слова.',
      'Whoa! The button turned green and stands out right away. People started signing up! Look at the code: just two words in class.'),
    done: L3("Bugun tugmalar va ranglar bilan ishlaymiz: saytdan kerakli tugmani topasiz, nusxalaysiz va o'zingizga moslaysiz. Lekin oldin bitta topishmoq bor. Menimcha, Bootstrapda har bir narsaning o'z rang so'zlari bor: yashil tugma uchun bitta so'z, yashil e'lon uchun boshqasi, yashil matn uchun yana boshqasi. Demak, yuzlab so'zni yodlash kerak. Siz nima deb o'ylaysiz, men haqmanmi? Javobni dars oxirida birga topamiz.",
      'Сегодня работаем с кнопками и цветами: найдёшь нужную кнопку на сайте, скопируешь и настроишь под себя. Но сначала загадка. По-моему, в Bootstrap у каждой вещи свои слова цвета: для зелёной кнопки одно слово, для зелёного объявления другое, для зелёного текста третье. Значит, учить сотни слов. Как думаешь, я прав? Ответ найдём вместе в конце урока.',
      'Today we work with buttons and colors: you’ll find the button you need on the site, copy it and make it your own. But first, a riddle. I think in Bootstrap every thing has its own color words: one word for a green button, another for a green notice, a third for green text. So you’d have to learn hundreds of words. What do you think, am I right? We’ll find the answer together at the end of the lesson.'),
    ask: L3('«Bootstrap bilan» tugmasini bosing', 'Нажми «С Bootstrap»', 'Tap “With Bootstrap”'),
    askDone: L3("Tugma — class ichida ikkita so'z", 'Кнопка — два слова в class', 'A button is two words in class'),
    count: L3('Yozildi', 'Записались', 'Signed up')
  },
  s2: {
    eyebrow: L3('Tugma nimadan iborat', 'Из чего кнопка', 'What a button is made of'),
    help: [
      L3("Koddagi class so'zlariga va ularning tagidagi ikkita belgiga qarang: uslub va rang.", 'Посмотри на слова в class и на две метки под ними: стиль и цвет.', 'Look at the words in class and the two labels under them: style and color.'),
      L3("Birinchi so'z tugmaning uslubini beradi, ikkinchisi rangini. Rangni almashtirsangiz, faqat ikkinchi so'z o'zgaradi.", 'Первое слово даёт кнопке стиль, второе — цвет. Чтобы поменять цвет, меняешь только второе слово.', 'The first word gives the button its style, the second its color. To change the color, you change only the second word.'),
      L3("Bu futbolka buyurtma qilishga o'xshaydi: oldin modelni tanlaysiz, keyin rangini.", 'Это как заказать футболку: сначала выбираешь модель, потом цвет.', 'It’s like ordering a T-shirt: first you pick the model, then the color.')
    ],
    say: L3("Keling, bu ikki so'zning sirini ochamiz. Hozir tugmada class yo'q: u oddiy brauzer tugmasi.", "Давай раскроем секрет этих двух слов. Сейчас у кнопки нет class: это обычная кнопка браузера.", "Let’s uncover the secret of these two words. Right now the button has no class: it’s a plain browser button."),
    sayShape: L3("Birinchi so'z btn-solid tugmaning ko'rinishini beradi: ichi to'la, burchaklari yumaloq. Buni uslub deymiz.", "Первое слово, btn-solid, задаёт вид кнопки: залита, углы круглые. Это стиль.", "The first word, btn-solid, sets the button’s look: filled, with rounded corners. That’s the style."),
    sayColor: L3("Ikkinchi so'z theme-success rangni beradi. success, ya'ni muvaffaqiyat degani, shuning uchun rang yashil.", "Второе слово, theme-success, даёт цвет. success — то есть успех, поэтому цвет зелёный.", "The second word, theme-success, gives the color. success means success, so the color is green."),
    sayMore: L3("Faqat ikkinchi so'zni almashtiraman: danger bilan qizil, primary bilan ko'k bo'ladi. Uslub esa joyida qoldi.", "Меняю только второе слово: с danger кнопка красная, с primary синяя. А стиль остался.", "I change only the second word: danger makes it red, primary makes it blue. The style stays."),
    done: L3("Demak, Bootstrap tugmasi ikki so'zdan yasaladi: uslub va rang.", "Итак, кнопка Bootstrap — это два слова: стиль и цвет.", "So a Bootstrap button is made of two words: style and color."),
    askStart: L3('Qarang: oddiy tugma', 'Смотри: обычная кнопка', 'Watch: a plain button'),
    askShape: L3("Qarang: birinchi so'z — uslub", 'Смотри: первое слово — стиль', 'Watch: the first word is the style'),
    askColor: L3("Qarang: ikkinchi so'z — rang", 'Смотри: второе слово — цвет', 'Watch: the second word is the color'),
    askDone: L3('Tugma: uslub va rang', 'Кнопка: стиль и цвет', 'Button: style and color'),
    shapeL: L3('uslub', 'стиль', 'style'),
    colorL: L3('rang', 'цвет', 'color')
  },
  x1: {
    eyebrow: L3('Rang pulti', 'Пульт цветов', 'The color remote'),
    say: L3("Endi pult sizda. Pastda ikkita uslub va sakkizta rang bor. Bosib ko'ring: ikkala uslubni va kamida uchta rangni sinang.",
      'Теперь пульт у тебя. Внизу два стиля и восемь цветов. Понажимай: попробуй оба стиля и хотя бы три цвета.',
      'Now the remote is yours. Below are two styles and eight colors. Try them: test both styles and at least three colors.'),
    solid: L3("btn-solid bilan tugmaning ichi rangga to'ladi.", 'btn-solid: кнопка залита цветом.', 'btn-solid: the button is filled with color.'),
    outline: L3("btn-outline bilan faqat chegara va yozuv rangli bo'ladi, ichi esa oq qoladi. Bunday tugma odatda asosiy tugmadan keyin turadi.", 'btn-outline: цветные только рамка и надпись, внутри белое. Такая кнопка обычно идёт после главной.', 'btn-outline: only the border and the text are colored, inside is white. This kind usually comes after the main button.'),
    mean: {
      primary: L3("primary, ya'ni asosiy degani. Rangi ko'k bo'ladi.", 'primary — значит «главный». Синий.', 'primary means main. Blue.'),
      accent: L3("accent, ya'ni urg'u degani. Rangi binafsha bo'ladi.", 'accent — значит «акцент». Фиолетовый.', 'accent means emphasis. Purple.'),
      success: L3("success, ya'ni muvaffaqiyat degani. Rangi yashil bo'ladi.", 'success — «успех». Зелёный.', 'success means success. Green.'),
      danger: L3("danger, ya'ni xavf degani. Rangi qizil bo'ladi.", 'danger — «опасность». Красный.', 'danger means danger. Red.'),
      warning: L3("warning, ya'ni ogohlantirish degani. Rangi sariq bo'ladi.", 'warning — «предупреждение». Жёлтый.', 'warning means warning. Yellow.'),
      info: L3("info, ya'ni ma'lumot degani. Rangi havorang bo'ladi.", 'info — «информация». Голубой.', 'info means information. Light blue.'),
      inverse: L3("inverse, ya'ni teskari degani. Rangi qora bo'ladi.", 'inverse — «наоборот». Чёрный.', 'inverse means reversed. Black.'),
      secondary: L3("secondary, ya'ni ikkinchi darajali degani. Rangi och kulrang bo'ladi.", 'secondary — «второстепенный». Светло-серый.', 'secondary means secondary. Light gray.')
    },
    ok: L3("Ajoyib! Sezdingizmi, Bootstrap rangni qizil yoki yashil deb atamaydi. U rangni ma'nosi bilan ataydi: danger xavf uchun, success muvaffaqiyat uchun.",
      'Отлично! Заметил? Bootstrap не называет цвет «красный» или «зелёный». Он называет цвет по смыслу: danger — для опасного, success — для удачного.',
      'Great! Notice that Bootstrap doesn’t call a color red or green. It names the color by its meaning: danger for something risky, success for something good.'),
    done: L3("Masalan, o'chirish tugmasiga qizil danger, saqlash tugmasiga esa yashil success qo'yiladi.",
      'Например, кнопка «Удалить» — красная, danger. А кнопка «Сохранить» — зелёная, success.',
      'For example, a delete button is red, danger. And a save button is green, success.'),
    hints: [
      L3("Pastdagi tugmalarni bosing: yuqori qatorda uslub, pastki qatorda rang turibdi.", 'Нажимай кнопки внизу: в верхнем ряду стиль, в нижнем цвет.', 'Tap the buttons below: style on the top row, color on the bottom.'),
      L3("Ikkala uslubni bosing, keyin uchta har xil rangni.", 'Нажми оба стиля, потом три разных цвета.', 'Tap both styles, then three different colors.'),
      L3("Masalan, oldin btn-outline, keyin success, danger va warning tugmalarini bosing.", 'Например: btn-outline, потом success, danger и warning.', 'For example, tap btn-outline, then success, danger and warning.')
    ],
    ask: L3("Ikkala uslubni va uchta rangni sinang", 'Попробуй оба стиля и три цвета', 'Try both styles and three colors'),
    askDone: L3("Rang nomi — ma'nosi bo'yicha", 'Имя цвета — по смыслу', 'A color is named by its meaning'),
    shapeH: L3('Uslub', 'Стиль', 'Style'),
    colorH: L3('Rang', 'Цвет', 'Color')
  },
  r1: {
    eyebrow: L3("Kodni o'qiymiz", 'Читаем код', 'Reading the code'),
    say: L3("Endi teskarisini qilamiz. Kodda bitta qator bor, sahifada esa to'rtta tugma. Qaysi tugmani aynan shu qator chizadi? Sahifada o'sha tugmani bosing.",
      'Теперь наоборот. В коде одна строка, а на странице четыре кнопки. Какую кнопку рисует именно эта строка? Нажми её на странице.',
      'Now the other way around. There’s one line of code and four buttons on the page. Which button does this exact line draw? Tap it on the page.'),
    ask: L3("Shu kod chizgan tugmani sahifada bosing", 'Нажми на странице кнопку из этого кода', 'Tap the button this code draws'),
    btnT: L3('Batafsil', 'Подробнее', 'More'),
    both: L3("Bu tugmada uslub ham, rang ham boshqa. Kodda ikkala so'zni o'qing.", 'У этой кнопки другие и стиль, и цвет. Прочитай в коде оба слова.', 'This button has a different style and color. Read both words in the code.'),
    shape: L3("Rang to'g'ri, lekin uslub boshqa. Kodda solid yozilganmi yoki outline?", 'Цвет верный, а стиль другой. В коде solid или outline?', 'The color is right, but the style is different. Does the code say solid or outline?'),
    color: L3("Uslub to'g'ri, lekin rang boshqa. Kodda qaysi rang so'zi turibdi?", 'Стиль верный, а цвет другой. Какое слово цвета стоит в коде?', 'The style is right, but the color is different. Which color word is in the code?'),
    right: L3("To'ppa-to'g'ri!", 'В точку!', 'Spot on!'),
    done: L3("Zo'r! Endi kodni o'qib, tugma qanday chiqishini oldindan bilasiz.", 'Огонь! Теперь по коду ты заранее знаешь, какой будет кнопка.', 'Awesome! Now you can read the code and know in advance what the button will look like.'),
    hints: [
      L3("Kodda ikkita so'z bor: birinchisi uslub, ikkinchisi rang.", 'В коде два слова: первое — стиль, второе — цвет.', 'There are two words in the code: the first is the style, the second the color.'),
      L3("outline bo'lsa, tugmaning faqat chegarasi rangli bo'ladi. solid bo'lsa, ichi to'la bo'ladi.", 'Если outline — у кнопки цветная только рамка. Если solid — она залита.', 'If it’s outline, only the border is colored. If it’s solid, the button is filled.'),
      L3("Rang so'zining ma'nosi esingizdami? danger qizil, warning sariq, accent esa binafsha bo'ladi.", 'Вспомни смысл слов: danger — красный, warning — жёлтый, accent — фиолетовый.', 'Remember what the words mean: danger is red, warning is yellow, accent is purple.')
    ]
  },
  g1: {
    eyebrow: L3('Button sahifasi', 'Страница Button', 'The Button page'),
    help: [
      L3("Menyudagi Button bandiga, keyin Variants bo'limidagi misol va kodga qarang.", 'Посмотри на пункт Button в меню, потом на пример и код в разделе Variants.', 'Look at the Button item in the menu, then at the example and code in Variants.'),
      L3("Misolda tugmalar turibdi, pastdagi kodda esa har biri uchun bitta qator bor. Qator tartibi misoldagi tartib bilan bir xil.", 'В примере кнопки, а в коде под ним — по строке на каждую. Порядок строк — как в примере.', 'The example shows the buttons, and the code below has one line for each. The lines go in the same order as the example.'),
      L3("Bu do'kon katalogiga o'xshaydi: rasmga qarab tanlaysiz, tagidagi raqam bilan buyurtma berasiz.", 'Это как каталог в магазине: выбираешь по картинке, заказываешь по номеру под ней.', 'It’s like a shop catalog: you pick by the picture and order by the number under it.')
    ],
    say: L3("Tugmalar qayerdan olinadi? Bootstrap saytidan, albatta. Tugmalar sahifasini topamiz.", "Откуда берутся кнопки? С сайта Bootstrap, конечно. Найдём страницу кнопок.", "Where do buttons come from? The Bootstrap site, of course. Let’s find the buttons page."),
    sayPage: L3("Components bo'limida Button sahifasi bor. Button, ya'ni tugma degani.", "В разделе Components есть страница Button. Button — то есть кнопка.", "Components has a Button page. Button simply means button."),
    sayVariants: L3("Variants bo'limida tepada misol: ichi to'la va chegarali tugmalar. Pastda esa ularning kodi.", "В разделе Variants наверху пример: залитые кнопки и кнопки с рамкой. Ниже — их код.", "In Variants the example is on top: filled buttons and outlined ones. Their code is below."),
    sayLine: L3("Har bir qator bitta tugmani chizadi. Mana, yashil tugma: btn-solid va theme-success. Tanish so'zlar, to'g'rimi?", "Каждая строка рисует одну кнопку. Вот зелёная: btn-solid и theme-success. Знакомые слова, правда?", "Each line draws one button. Here’s the green one: btn-solid and theme-success. Familiar words, right?"),
    sayOutline: L3("Pastroqda chegarali tugmalar: rang so'zi o'sha, faqat birinchi so'z btn-outline.", "Ниже — кнопки с рамкой: слово цвета то же, только первое слово btn-outline.", "Further down are outlined buttons: same color word, only the first word is btn-outline."),
    done: L3("Demak, tugmalar Components ichida, Button sahifasida turadi: rasmga qarab tanlaysiz, kodini tagidan olasiz.", "Итак, кнопки — в Components, на странице Button: выбираешь по картинке, код берёшь под ней.", "So buttons live in Components, on the Button page: pick by the picture and take the code under it."),
    askStart: L3('Qarang: menyu', 'Смотри: меню', 'Watch: the menu'),
    askMenu: L3('Qarang: Components → Button', 'Смотри: Components → Button', 'Watch: Components → Button'),
    askPage: L3('Qarang: Button sahifasi', 'Смотри: страница Button', 'Watch: the Button page'),
    askVariants: L3("Qarang: Variants bo'limi", 'Смотри: раздел Variants', 'Watch: the Variants section'),
    askLine: L3('Qarang: bitta qator — bitta tugma', 'Смотри: одна строка — одна кнопка', 'Watch: one line, one button'),
    askDone: L3('Components → Button → Variants', 'Components → Button → Variants', 'Components → Button → Variants')
  },
  s6: {
    eyebrow: L3('Bitta qatorni olamiz', 'Берём одну строку', 'Taking one line'),
    help: [
      L3("Saytdagi belgilangan qatorga, keyin koddagi body ichiga va sahifadagi tugmaga qarang.", 'Посмотри на выделенную строку на сайте, потом на body в коде и на кнопку на странице.', 'Look at the selected line on the site, then at body in the code and the button on the page.'),
      L3("Bizga hamma tugma emas, bittasi kerak. Shuning uchun butun blokni emas, bitta qatorni belgilab olamiz. Kompyuterda Ctrl va C bosiladi, telefonda esa matn ustida barmoqni bosib turib, Copy tanlanadi.", "Нам нужна не каждая кнопка, а одна. Поэтому выделяем не весь блок, а одну строку. На компьютере — Ctrl+C, на телефоне — держишь палец на тексте и выбираешь Copy.", "We don’t need every button, just one. So we select one line, not the whole block. On a computer it’s Ctrl+C; on a phone, hold your finger on the text and choose Copy."),
      L3("Bu kitobdan butun bobni emas, bitta jumlani ko'chirib olishga o'xshaydi.", 'Это как выписать из книги не всю главу, а одно предложение.', 'It’s like copying one sentence from a book instead of the whole chapter.')
    ],
    say: L3("Bizga faqat bitta yashil tugma kerak. Qarang, bitta qatorni qanday olamiz.", "Нам нужна только одна зелёная кнопка. Смотри, как взять одну строку.", "We only need one green button. Watch how to take a single line."),
    sayCopy: L3("Qator ustidan surib, uni belgilayman va nusxalayman.", "Провожу по строке, выделяю её и копирую.", "I drag over the line to select it and copy it."),
    sayPaste: L3("Uni body ichiga qo'yaman. Mana, yashil tugma!", "Вставляю её в body. Вот она, зелёная кнопка!", "I paste it into body. There’s the green button!"),
    sayText: L3("Yozuvi inglizcha: Success. Uni belgilab, o'zimiznikini yozamiz.", "Надпись английская: Success. Выделяем её и пишем свою.", "The label is in English: Success. We select it and type our own."),
    sayOld: L3("Diqqat qiling: eski misollardagi btn-success beshinchi versiyadan qolgan. Qarang, oltinchisida tugma kulrang bo'lib qoldi.", "Внимание: btn-success из старых примеров — это пятая версия. Смотри, в шестой кнопка стала серой.", "Heads up: btn-success from old examples is version five. Look, in version six the button turned gray."),
    done: L3("Demak, qatorni belgilaymiz, nusxalaymiz, qo'yamiz va yozuvini o'zgartiramiz.", "Итак: выделяем строку, копируем, вставляем и меняем надпись.", "So: select the line, copy, paste and change the label."),
    askStart: L3('Qarang: kerakli qator', 'Смотри: нужная строка', 'Watch: the line we need'),
    askCopy: L3('Qarang: qator belgilandi', 'Смотри: строка выделена', 'Watch: the line is selected'),
    askPaste: L3("Qarang: body ichiga qo'yildi", 'Смотри: вставлено в body', 'Watch: pasted into body'),
    askText: L3("Qarang: o'z yozuvimiz", 'Смотри: своя надпись', 'Watch: our own label'),
    askOld: L3('Qarang: eski nom ishlamaydi', 'Смотри: старое имя не работает', 'Watch: the old name doesn’t work'),
    askBack: L3("Qarang: to'g'ri nom", 'Смотри: верное имя', 'Watch: the right name'),
    askDone: L3("Qatorni belgilang → nusxa → body → yozuv", 'Выдели строку → копия → body → надпись', 'Select the line → copy → body → label')
  },
  t1: {
    eyebrow: L3('Tugmani oling', 'Возьми кнопку', 'Take a button'),
    say: L3("Endi navbat sizga! Yuqorida namuna turibdi: yashil, chegarali tugma. Saytdan Button sahifasini toping, shu tugmaning qatorini bosing, keyin uni body ichiga qo'ying.",
      'Теперь сам. Наверху образец: зелёная кнопка с рамкой. Найди на сайте страницу Button, нажми строку этой кнопки, потом вставь её в body.',
      'Now it’s your turn. The goal is at the top: a green outlined button. Find the Button page on the site, tap this button’s line, then paste it into body.'),
    ask: L3("Namunadagi tugmaning qatorini bosing", 'Нажми строку кнопки из образца', 'Tap the line of the goal button'),
    // Меню сайта в узком окне спрятано за ☰ — строка задания и первая подсказка называют её (23.11.2026); меню слева — askFindSide.
    askFind: L3("☰ tugmasini bosing va Components → Button sahifasini toping", 'Нажми ☰ и найди Components → Button', 'Tap ☰ and find Components → Button'),
    askFindSide: L3("Chapdagi menyudan Components → Button sahifasini toping", 'Найди в меню слева Components → Button', 'Find Components → Button in the menu on the left'),
    hintMenu: L3("Menyu yashiringan. Sayt oynasining yuqori o'ng burchagidagi uch chiziqli tugmani bosing.", 'Меню спрятано. Нажми кнопку с тремя полосками в правом верхнем углу окна сайта.', 'The menu is hidden. Tap the three-line button in the top right corner of the site window.'),
    copied: L3("Nusxalandi! Endi body ichidagi bo'sh joyni bosing.", 'Скопировано! Теперь нажми пустое место в body.', 'Copied! Now tap the empty spot in body.'),
    msgs: {
      wrongPage: L3("Bu {w} sahifasi. Tugmalar Button sahifasida turadi.", 'Это страница {w}. Кнопки — на странице Button.', 'This is the {w} page. Buttons are on the Button page.'),
      color: L3("Bu ham chegarali tugma, lekin rangi boshqa. Namunada esa yashil tugma turibdi.", 'Это тоже кнопка с рамкой, но цвет другой. В образце — зелёный.', 'This is also an outlined button, but the color is different. The goal is green.'),
      shape: L3("Rang to'g'ri, lekin bu tugmaning ichi to'la. Namunada faqat chegarasi bor.", 'Цвет верный, но эта кнопка залита. В образце только рамка.', 'The color is right, but this button is filled. The goal only has a border.'),
      both: L3("Bu boshqa tugma. Namunada yashil, chegarali tugma turibdi.", 'Это другая кнопка. В образце — зелёная кнопка с рамкой.', 'That’s a different button. The goal is a green outlined button.'),
      noClip: L3("Oldin saytdagi kerakli qatorni bosing.", 'Сначала нажми нужную строку на сайте.', 'First tap the right line on the site.')
    },
    hints: [
      L3("Tugmalar qaysi bo'limda turadi? Menyuni oching.", 'В каком разделе лежат кнопки? Открой меню.', 'Which section holds the buttons? Open the menu.'),
      L3("Components bo'limini, keyin Button sahifasini oching. Variants bo'limidagi pastki qatorlar chegarali tugmalarni chizadi.", 'Components, потом Button. В Variants нижние строки — кнопки с рамкой.', 'Components, then Button. In Variants the lower lines are the outlined buttons.'),
      L3("btn-outline va theme-success yozilgan qatorni bosing, keyin body ichidagi bo'sh joyni.", 'Нажми строку с btn-outline и theme-success, потом пустое место в body.', 'Tap the line with btn-outline and theme-success, then the empty spot in body.')
    ],
    ok: L3("Ajoyib! Saytdan kerakli tugmani o'zingiz topib oldingiz.", 'Отлично! Нужную кнопку на сайте ты нашёл сам.', 'Great! You found the right button on the site yourself.')
  },
  t2: {
    eyebrow: L3("Namunaga moslang", 'Подгони под образец', 'Match the goal'),
    say: L3("Nusxalangan tugmani o'zimizga moslaymiz. Har safar namuna boshqa bo'ladi. Bo'sh joyga kerakli so'zni yozing, so'zlar saytda turibdi.",
      'Подгоним скопированную кнопку под себя. Каждый раз образец другой. Впиши в пустое место нужное слово, слова есть на сайте.',
      'Let’s adapt the copied button. Each time the goal is different. Type the right word into the empty spot; the words are on the site.'),
    ask1: L3("Tugma qizil bo'lsin", 'Сделай кнопку красной', 'Make the button red'),
    ask2: L3("Endi tugmaning ichi to'la bo'lsin", 'Теперь кнопка — залитая', 'Now make the button filled'),
    ask3: L3("Endi tugma ko'k bo'lsin", 'Теперь кнопка — синяя', 'Now make the button blue'),
    hints1: [
      L3("Rang so'zini almashtiramiz. Saytdagi misoldan qizil tugmani toping.", 'Меняем слово цвета. Найди в примере на сайте красную кнопку.', 'We change the color word. Find the red button in the site’s example.'),
      L3("Qizil rang xavfni bildiradi. Uning qatorida theme bilan boshlanadigan so'zga qarang.", 'Красный — цвет опасности. Посмотри в её строке на слово, которое начинается с theme.', 'Red is the danger color. Look at the word starting with theme on its line.'),
      L3("Yozing: theme-danger", 'Впиши: theme-danger', 'Type: theme-danger')
    ],
    hints2: [
      L3("Endi rang emas, uslub o'zgaradi.", 'Теперь меняется не цвет, а стиль.', 'This time the style changes, not the color.'),
      L3("Ichi to'la tugmalar saytda birinchi qatorda turibdi. Ularning birinchi so'ziga qarang.", 'Залитые кнопки — в первом ряду на сайте. Посмотри на их первое слово.', 'Filled buttons are in the first row on the site. Look at their first word.'),
      L3("Yozing: btn-solid", 'Впиши: btn-solid', 'Type: btn-solid')
    ],
    hints3: [
      L3("Rang so'zini almashtiramiz. Saytdagi misolda ko'k tugmani toping.", 'Меняем слово цвета. Найди в примере на сайте синюю кнопку.', 'We change the color word. Find the blue button in the site’s example.'),
      L3("Ko'k tugma qatorda birinchi turadi. Diqqat qiling: info havorang, accent esa binafsha bo'ladi.", 'Синяя кнопка стоит в ряду первой. Внимание: info — голубой, accent — фиолетовый.', 'The blue button is first in the row. Careful: info is light blue, accent is purple.'),
      L3("Yozing: theme-primary", 'Впиши: theme-primary', 'Type: theme-primary')
    ],
    why1: L3("theme-danger tugmani qizil qildi, chegara esa joyida qoldi.", 'theme-danger — красный, рамка осталась.', 'theme-danger is red, and the border stayed.'),
    why2: L3("btn-solid bilan tugma rangga to'ldi.", 'С btn-solid кнопка залилась цветом.', 'With btn-solid the button filled with color.'),
    why3: L3("primary asosiy rang bo'ladi, u ko'k.", 'primary — главный цвет, синий.', 'primary is the main color, blue.'),
    done: L3("Qoyil! Endi istalgan tugmani namunaga moslay olasiz: uslub alohida, rang alohida.", 'Класс! Теперь любую кнопку подгонишь под образец: стиль отдельно, цвет отдельно.', 'Nice! Now you can match any button to a goal: the style separately, the color separately.')
  },
  s8: {
    eyebrow: L3("Bitta so'z — hamma joyda", 'Одно слово — везде', 'One word everywhere'),
    help: [
      L3("Koddagi ikkita belgilangan so'zga qarang: biri e'londa, biri tugmada.", 'Посмотри на два выделенных слова в коде: одно у объявления, другое у кнопки.', 'Look at the two highlighted words in the code: one on the notice, one on the button.'),
      L3("Rang so'zi hamma bo'lak uchun bir xil: theme-warning e'lonni ham, tugmani ham sariq qiladi.", 'Слово цвета одно для всех деталей: theme-warning красит в жёлтый и объявление, и кнопку.', 'A color word is the same for every piece: theme-warning makes both the notice and the button yellow.'),
      L3("Bu maktab formasiga o'xshaydi: ko'ylak ham, shim ham bir xil rangda, nomi esa bitta.", 'Это как школьная форма: и рубашка, и брюки одного цвета, и название у цвета одно.', 'It’s like a school uniform: the shirt and trousers are the same color, and the color has one name.')
    ],
    say: L3("Saytda e'lon ham, tugma ham bor. Ikkalasida rang so'zi qanday yozilgan? Qarang.",
      'На сайте есть и объявление, и кнопка. Как у них записано слово цвета? Смотри.',
      'The site has both a notice and a button. How is the color word written on each? Watch.'),
    sayBoth: L3("E'londa theme-success turibdi, tugmada ham theme-success. So'z bitta ekan!", 'У объявления theme-success, у кнопки тоже theme-success. Слово одно!', 'The notice has theme-success, and so does the button. It’s one word!'),
    sayAlert: L3("E'longa theme-warning yozdim: u sariq bo'ldi.", "У объявления написал theme-warning: оно стало жёлтым.", "I wrote theme-warning on the notice: it turned yellow."),
    sayButton: L3("Tugmaga ham shu so'zni yozdim. Endi ikkalasi bir xil rangda!", "У кнопки то же слово. Теперь они одного цвета!", "The same word on the button. Now they match!"),
    done: L3("Demak, rang so'zini har bir bo'lak uchun alohida yodlash shart emas.", "Значит, слово цвета не нужно учить отдельно для каждой детали.", "So you don’t need to learn a color word separately for each piece."),
    askStart: L3("Qarang: e'lon va tugma", 'Смотри: объявление и кнопка', 'Watch: the notice and the button'),
    askBoth: L3("Qarang: so'z bir xil", 'Смотри: слово одинаковое', 'Watch: the word is the same'),
    askAlert: L3("Qarang: e'lon sariq", 'Смотри: объявление жёлтое', 'Watch: the notice is yellow'),
    askButton: L3('Qarang: tugma ham sariq', 'Смотри: кнопка тоже жёлтая', 'Watch: the button is yellow too'),
    askDone: L3("Rang so'zi hamma joyda bitta", 'Слово цвета — одно везде', 'One color word everywhere')
  },
  t3: {
    eyebrow: L3("E'lonning rangida", 'В цвет объявления', 'Matching the notice'),
    say: L3("Tugma e'lon bilan bir xil rangda bo'lsin. E'lonning rang so'zi kodda yozilgan. Uni toping va tugmaga yozing.",
      'Пусть кнопка будет того же цвета, что и объявление. Слово цвета объявления есть в коде. Найди его и впиши кнопке.',
      'Let’s make the button the same color as the notice. The notice’s color word is in the code. Find it and give it to the button.'),
    ask: L3("Tugmaga e'lonning rang so'zini yozing", 'Впиши кнопке слово цвета объявления', 'Give the button the notice’s color word'),
    hints: [
      L3("E'lon kodining birinchi qatoriga qarang.", 'Посмотри на первую строку кода объявления.', 'Look at the first line of the notice’s code.'),
      L3("class ichida alert so'zidan keyin rang so'zi turibdi.", 'В class после alert стоит слово цвета.', 'In class, the color word comes after alert.'),
      L3("Yozing: theme-accent", 'Впиши: theme-accent', 'Type: theme-accent')
    ],
    why: L3("theme-accent e'lonni ham, tugmani ham binafsha qiladi.", 'theme-accent — фиолетовый и у объявления, и у кнопки.', 'theme-accent is purple on the notice and on the button.'),
    done: L3("Endi tugma va e'lon bir-biriga mos keldi. Sayt chiroyli va tartibli ko'rinadi.", 'Теперь кнопка и объявление подходят друг другу. Сайт выглядит красиво и аккуратно.', 'Now the button and the notice match. The site looks neat and tidy.')
  },
  s10: {
    eyebrow: L3('Matn rangi', 'Цвет текста', 'Text color'),
    help: [
      L3("Menyudagi Utilities bo'limiga, Colors sahifasiga va belgilangan so'zga qarang.", 'Посмотри на раздел Utilities в меню, на страницу Colors и на выделенное слово.', 'Look at Utilities in the menu, the Colors page and the selected word.'),
      L3("fg bilan boshlanadigan so'z matnni bo'yaydi. So'zning rang qismi sizga tanish: success, danger, warning.", 'Слово, которое начинается с fg, красит текст. Часть с цветом знакомая: success, danger, warning.', 'A word starting with fg colors the text. The color part is familiar: success, danger, warning.'),
      L3("Bu flomasterga o'xshaydi: qog'oz oq qoladi, faqat yozuv rangli bo'ladi.", 'Это как фломастер: бумага остаётся белой, цветной становится только надпись.', 'It’s like a marker pen: the paper stays white, only the writing gets colored.')
    ],
    say: L3("Tugmalar tayyor. Endi sarlavhani yashil qilamiz: buning uchun saytda Utilities bo'limi bor.", "Кнопки готовы. Теперь сделаем заголовок зелёным: для этого на сайте есть раздел Utilities.", "The buttons are done. Now let’s make the heading green: the site has a section for that, Utilities."),
    sayPage: L3("Colors sahifasida matn ranglari turibdi, har biri fg bilan boshlanadi. fg so'zi foreground so'zidan olingan, ya'ni oldingi plan degani: unda matn turadi.", "На странице Colors — цвета текста, каждый начинается с fg. fg — от слова foreground, то есть передний план: на нём текст.", "The Colors page has text colors, each starting with fg. fg comes from foreground, the front layer where the text is."),
    sayApply: L3("fg-success so'zini h1 tegining class qismiga qo'ydim. Sarlavha yashil bo'ldi!", "Вставил fg-success в class у h1. Заголовок зелёный!", "I put fg-success into h1’s class. The heading is green!"),
    sayOld: L3("Eski misollardagi text-success beshinchi versiyadan qolgan. Oltinchisida matn rangi fg bilan boshlanadi.", "text-success из старых примеров — пятая версия. В шестой цвет текста начинается с fg.", "text-success from old examples is version five. In version six text colors start with fg."),
    done: L3("Demak, matn rangi Utilities ichida, Colors sahifasida turadi: fg va rang nomi.", "Итак, цвет текста — в Utilities, на странице Colors: fg и имя цвета.", "So text color lives in Utilities, on the Colors page: fg plus the color name."),
    askStart: L3('Qarang: menyu', 'Смотри: меню', 'Watch: the menu'),
    askMenu: L3('Qarang: Utilities → Colors', 'Смотри: Utilities → Colors', 'Watch: Utilities → Colors'),
    askPage: L3("Qarang: fg so'zlari", 'Смотри: слова fg', 'Watch: the fg words'),
    askWord: L3("Qarang: so'z belgilandi", 'Смотри: слово выделено', 'Watch: the word is selected'),
    askApply: L3('Qarang: sarlavha yashil', 'Смотри: заголовок зелёный', 'Watch: the heading is green'),
    askDone: L3('fg — matn rangi', 'fg — цвет текста', 'fg is the text color')
  },
  t4: {
    eyebrow: L3("Sarlavhani bo'yang", 'Покрась заголовок', 'Color the heading'),
    say: L3("Endi sarlavhani o'zingiz bo'yaysiz. Namunaga qarang va h1 tegiga kerakli so'zni yozing. So'zlar saytdagi Colors sahifasida turibdi.",
      'Теперь заголовок красишь ты. Посмотри на образец и впиши тегу h1 нужное слово. Слова — на странице Colors на сайте.',
      'Now you color the heading. Look at the goal and give the h1 tag the right word. The words are on the Colors page.'),
    ask1: L3('Sarlavha qizil bo\'lsin', 'Заголовок — красный', 'Make the heading red'),
    ask2: L3("Endi sarlavha binafsha bo'lsin", 'Теперь заголовок — фиолетовый', 'Now make the heading purple'),
    hints1: [
      L3("Matn rangi so'zi fg bilan boshlanadi.", 'Слово цвета текста начинается с fg.', 'A text color word starts with fg.'),
      L3("Qizil rang xavfni bildiradi. Saytdagi ro'yxatdan uni toping.", 'Красный — цвет опасности. Найди его в списке на сайте.', 'Red is the danger color. Find it in the list on the site.'),
      L3("Yozing: fg-danger", 'Впиши: fg-danger', 'Type: fg-danger')
    ],
    hints2: [
      L3("Binafsha rangning so'zi esingizdami? U tugmalarda ham bor edi.", 'Вспомни слово фиолетового: оно было и у кнопок.', 'Remember the purple word: the buttons had it too.'),
      L3("Binafsha rang urg'uni bildiradi. Saytdagi ro'yxatda u ikkinchi turibdi.", 'Фиолетовый — цвет акцента. В списке на сайте он второй.', 'Purple is the emphasis color. It’s second in the site’s list.'),
      L3("Yozing: fg-accent", 'Впиши: fg-accent', 'Type: fg-accent')
    ],
    why1: L3("fg-danger matnni qizil qiladi.", 'fg-danger делает текст красным.', 'fg-danger makes the text red.'),
    why2: L3("fg-accent matnni binafsha qiladi, xuddi tugmadagi accent kabi.", 'fg-accent — фиолетовый, как accent у кнопки.', 'fg-accent is purple, just like accent on the button.'),
    done: L3("Ajoyib! Sezdingizmi, rang nomlari tugmadagi bilan bir xil, faqat oldida fg turibdi.", 'Отлично! Заметил? Имена цветов те же, что у кнопки, только впереди fg.', 'Great! Notice that the color names are the same as for buttons, just with fg in front.')
  },
  s12: {
    eyebrow: L3('Fon rangi', 'Цвет фона', 'Background color'),
    help: [
      L3("Menyudagi Background sahifasiga, belgilangan so'zga va sahifadagi abzasga qarang.", 'Посмотри на страницу Background в меню, на выделенное слово и на абзац на странице.', 'Look at the Background page in the menu, the selected word and the paragraph on the page.'),
      L3("bg bilan boshlanadigan so'z fonni bo'yaydi, matn esa o'z rangida qoladi.", 'Слово, которое начинается с bg, красит фон, а текст остаётся своего цвета.', 'A word starting with bg colors the background, and the text keeps its color.'),
      L3("Bu marker bilan chizishga o'xshaydi: so'z ostidagi joy rangli bo'ladi.", 'Это как выделить маркером: цветным становится место под словами.', 'It’s like a highlighter: the space under the words gets colored.')
    ],
    say: L3("Endi vaqt yozilgan qatorning fonini sariq qilamiz. Fon ham Utilities bo'limida turibdi.", "Теперь сделаем жёлтым фон строки со временем. Фон тоже в Utilities.", "Now let’s make the background of the time line yellow. Background is in Utilities too."),
    sayPage: L3("Background sahifasida so'zlar bg bilan boshlanadi: background, ya'ni fon degani.", "На странице Background слова начинаются с bg: background — то есть фон.", "On the Background page words start with bg, short for background."),
    sayApply: L3("bg-warning so'zini p tegining class qismiga qo'ydim. Vaqt sariq fonda turibdi!", "Вставил bg-warning в class у p. Время на жёлтом фоне!", "I put bg-warning into p’s class. The time sits on a yellow background!"),
    sayOld: L3("Diqqat qiling: fg matnni bo'yaydi, bg esa fonni. Farqi bitta harfda, lekin natija butunlay boshqa.",
      'Внимание: fg красит текст, а bg — фон. Разница в одной букве, а результат другой.',
      'Heads up: fg colors the text, and bg the background. One letter apart, but a different result.'),
    done: L3("Ko'rdingizmi? Fon rangi ham Utilities ichida, faqat Background sahifasida: bg va rang nomi.", "Видишь? Цвет фона тоже в Utilities, только на странице Background: bg и имя цвета.", "See? Background color is in Utilities too, on the Background page: bg plus the color name."),
    askStart: L3('Qarang: menyu', 'Смотри: меню', 'Watch: the menu'),
    askMenu: L3('Qarang: Utilities → Background', 'Смотри: Utilities → Background', 'Watch: Utilities → Background'),
    askPage: L3("Qarang: bg so'zlari", 'Смотри: слова bg', 'Watch: the bg words'),
    askWord: L3("Qarang: so'z belgilandi", 'Смотри: слово выделено', 'Watch: the word is selected'),
    askApply: L3('Qarang: sariq fon', 'Смотри: жёлтый фон', 'Watch: a yellow background'),
    askDone: L3('fg — matn, bg — fon', 'fg — текст, bg — фон', 'fg is text, bg is background')
  },
  t5: {
    eyebrow: L3('Fonni tanlang', 'Выбери фон', 'Pick a background'),
    say: L3("Endi fonni o'zingiz tanlaysiz. Namunaga qarang va p tegiga kerakli so'zni yozing. So'zlar saytdagi Background sahifasida turibdi.",
      'Теперь фон выбираешь ты. Посмотри на образец и впиши тегу p нужное слово. Слова — на странице Background на сайте.',
      'Now you pick the background. Look at the goal and give the p tag the right word. The words are on the Background page.'),
    ask1: L3("Fon yashil bo'lsin", 'Фон — зелёный', 'Make the background green'),
    ask2: L3("Endi fon havorang bo'lsin", 'Теперь фон — голубой', 'Now make the background light blue'),
    hints1: [
      L3("Fon so'zi bg bilan boshlanadi.", 'Слово фона начинается с bg.', 'A background word starts with bg.'),
      L3("Yashil rang muvaffaqiyatni bildiradi.", 'Зелёный — цвет успеха.', 'Green is the success color.'),
      L3("Yozing: bg-success", 'Впиши: bg-success', 'Type: bg-success')
    ],
    hints2: [
      L3("Havorang qaysi so'z edi? U ma'lumotni bildiradi.", 'Какое слово у голубого? Цвет информации.', 'Which word is light blue? The information color.'),
      L3("Saytdagi ro'yxatda havorang fon oltinchi turibdi.", 'В списке на сайте голубой фон — шестой.', 'In the site’s list, the light blue background is sixth.'),
      L3("Yozing: bg-info", 'Впиши: bg-info', 'Type: bg-info')
    ],
    why1: L3("bg-success fonni yashil qiladi.", 'bg-success делает фон зелёным.', 'bg-success makes the background green.'),
    why2: L3("bg-info havorang fon beradi.", 'bg-info даёт голубой фон.', 'bg-info gives a light blue background.'),
    done: L3("Zo'r! Endi matn rangini ham, fonni ham saytdan olib qo'yasiz.", 'Огонь! Теперь и цвет текста, и фон ты берёшь с сайта.', 'Awesome! Now you take both text color and background from the site.')
  },
  q1: {
    eyebrow: L3('Rasm va kod', 'Картинка и код', 'Picture and code'),
    say: L3("Endi kichik sinov. Chapda namuna turibdi. Uni qaysi kod chizadi? Variantni bosing, o'ngda uning natijasi chiqadi.",
      'Маленькое испытание. Слева образец. Какой код его рисует? Нажми вариант, справа появится его результат.',
      'A little test. The goal is on the left. Which code draws it? Tap an option and its result appears on the right.'),
    ask: L3('Namunani qaysi kod chizadi?', 'Какой код рисует образец?', 'Which code draws the goal?'),
    empty: L3("Variantni tanlang, natija shu yerda chiqadi", 'Выбери вариант, результат появится здесь', 'Pick an option, the result shows here'),
    why: [
      L3("Ichi to'la qizil tugmani btn-solid va theme-danger chizadi.", 'Залитая красная кнопка: btn-solid и theme-danger.', 'A filled red button: btn-solid and theme-danger.'),
      L3("Yashil matnni fg-success beradi.", 'Зелёный текст: fg-success.', 'Green text: fg-success.'),
      L3("Sariq fonni bg-warning beradi.", 'Жёлтый фон: bg-warning.', 'A yellow background: bg-warning.'),
      L3("Chegarali binafsha tugmani btn-outline va theme-accent chizadi.", 'Фиолетовая кнопка с рамкой: btn-outline и theme-accent.', 'An outlined purple button: btn-outline and theme-accent.')
    ],
    no: {
      'btn-danger': L3("Bu nom beshinchi versiyadan qolgan. Oltinchisida tugma oddiy bo'lib qoladi.", 'Это старое имя из пятой версии. В шестой кнопка становится обычной.', 'That’s an old name from version five. In version six the button turns plain.'),
      'btn-outline theme-danger': L3("Rang to'g'ri, lekin bu chegarali tugma. Namunadagi tugmaning esa ichi to'la.", 'Цвет верный, но это кнопка с рамкой. В образце она залита.', 'The color is right, but this is an outlined button. The goal is filled.'),
      'btn-solid theme-red': L3("Bootstrapda theme-red degan so'z yo'q, tugma kulrang qoldi.", 'В Bootstrap нет слова theme-red, кнопка осталась серой.', 'Bootstrap has no theme-red word, so the button stayed gray.'),
      'text-success': L3("Bu nom beshinchi versiyadan qolgan. Oltinchisida matn rangi fg bilan boshlanadi.", 'Это старое имя из пятой версии. В шестой цвет текста начинается с fg.', 'That’s an old name from version five. In version six, text color starts with fg.'),
      'bg-success': L3("bg fonni bo'yaydi, matnni emas. Natijaga qarang.", 'bg красит фон, а не текст. Посмотри на результат.', 'bg colors the background, not the text. Look at the result.'),
      'theme-green': L3("theme-green degan so'z yo'q. Yashil rang success deyiladi.", 'Слова theme-green нет. Зелёный называется success.', 'There’s no theme-green word. Green is called success.'),
      'fg-warning': L3("fg matnni bo'yaydi, fonni emas.", 'fg красит текст, а не фон.', 'fg colors the text, not the background.'),
      'bg-yellow': L3("bg-yellow degan so'z yo'q. Sariq rang warning deyiladi.", 'Слова bg-yellow нет. Жёлтый называется warning.', 'There’s no bg-yellow word. Yellow is called warning.'),
      'theme-warning': L3("theme so'zi faqat rangni tanlaydi, o'zi fon bermaydi. Fon uchun bg kerak.", 'Слово theme только выбирает цвет, само фон не даёт. Для фона нужно bg.', 'theme only picks a color, it doesn’t give a background by itself. For a background you need bg.'),
      'btn-solid theme-accent': L3("Rang to'g'ri, lekin bu tugmaning ichi to'la. Namunada esa faqat chegarasi bor.", 'Цвет верный, но эта кнопка залита. В образце только рамка.', 'The color is right, but this button is filled. The goal has only a border.'),
      'btn-outline theme-purple': L3("theme-purple degan so'z yo'q. Binafsha rang accent deyiladi.", 'Слова theme-purple нет. Фиолетовый называется accent.', 'There’s no theme-purple word. Purple is called accent.'),
      'btn-outline theme-primary': L3("primary ko'k rang beradi, namunada esa binafsha turibdi.", 'primary — синий, а в образце фиолетовый.', 'primary is blue, but the goal is purple.')
    },
    hint1: L3("Namunaga qarang: bu tugmami, matnmi yoki fonmi?", 'Посмотри на образец: это кнопка, текст или фон?', 'Look at the goal: is it a button, text or a background?'),
    hint2: L3("Eski nomlar va o'ylab topilgan ranglar ishlamaydi. Saytdagi so'zlar esingizdami?", 'Старые имена и выдуманные цвета не работают. Вспомни слова с сайта.', 'Old names and made-up colors don’t work. Remember the words from the site.'),
    right: L3("Barakalla!", 'Точно!', 'Exactly!'),
    done: L3("Hammasi to'g'ri! Rasmga qarab, kerakli kodni o'zingiz topasiz.", 'Всё верно! По картинке ты сам находишь нужный код.', 'All correct! You find the right code from a picture yourself.')
  },
  t6: {
    eyebrow: L3("Nega bo'yalmadi?", 'Почему не покрасилось?', 'Why no color?'),
    say: L3("Oxirgi sinovga yetib keldik. Uchta tugma bo'yalmay qolibdi, har birining sababi boshqa. Kodga qarang va sababini tanlang.",
      'Последнее испытание. Три кнопки не покрасились, и у каждой своя причина. Посмотри на код и выбери причину.',
      'The last test. Three buttons didn’t get their color, and each has a different reason. Look at the code and pick the reason.'),
    ask: L3('Nega tugma bo\'yalmadi? Sababini tanlang', 'Почему кнопка не покрасилась? Выбери причину', 'Why didn’t the button get its color? Pick the reason'),
    opts: {
      old: L3('Eski nom, 5-versiyadan', 'Старое имя из версии 5', 'An old name from version 5'),
      noColor: L3("Bunday rang so'zi yo'q", 'Такого слова цвета нет', 'There’s no such color word'),
      noShape: L3("Rang bor, uslub so'zi yo'q", 'Цвет есть, а слова стиля нет', 'There’s a color, but no style word')
    },
    rounds: [
      L3("btn-success beshinchi versiyadan qolgan nom. Oltinchisida uning o'rniga btn-solid va theme-success yoziladi.", 'btn-success — старое имя из пятой версии. В шестой — btn-solid и theme-success.', 'btn-success is an old name from version five. In version six it’s btn-solid and theme-success.'),
      L3("theme-green degan so'z yo'q. Yashil rang uchun theme-success yoziladi.", 'Слова theme-green нет. Зелёный — это theme-success.', 'There’s no theme-green word. Green is theme-success.'),
      L3("Rang bor, lekin uslub yo'q. Oldiga btn-solid yoki btn-outline kerak.", 'Цвет есть, а стиля нет. Впереди нужен btn-solid или btn-outline.', 'There’s a color but no style. It needs btn-solid or btn-outline in front.')
    ],
    right: L3('Barakalla!', 'Точно!', 'Exactly!'),
    hint1: L3("Kodni saytdagi qatorlar bilan solishtiring.", 'Сравни код со строками на сайте.', 'Compare the code with the lines on the site.'),
    hint2: L3("Tugmaga ikkita so'z kerak: uslub va rang. Ikkalasi ham saytdagidek yozilganmi?", 'Кнопке нужны два слова: стиль и цвет. Оба записаны как на сайте?', 'A button needs two words: style and color. Are both written like on the site?'),
    ok: L3("Hammasi to'g'ri! Endi tugma bo'yalmasa, sababini o'zingiz topasiz.", 'Всё верно! Теперь, если кнопка не покрасилась, причину найдёшь сам.', 'All correct! Now if a button doesn’t get its color, you’ll find the reason yourself.')
  },
  w1: {
    eyebrow: L3("O'z tugmangiz", 'Своя кнопка', 'Your own button'),
    say: L3("Endi saytga o'z tugmangizni yasang. Uslubni, rangni va yozuvni o'zingiz tanlaysiz. So'zlar saytdagi Variants bo'limida turibdi. Hammasi tayyor bo'lsa, «Tayyor»ni bosing.",
      'Теперь сделай для сайта свою кнопку. Стиль, цвет и надпись выбираешь сам. Слова — в разделе Variants на сайте. Когда всё готово, нажми «Готово».',
      'Now make your own button for the site. You pick the style, the color and the label. The words are in the Variants section on the site. When everything’s ready, tap “Done”.'),
    ask: L3("Uslub, rang va yozuvni yozing", 'Впиши стиль, цвет и надпись', 'Type the style, color and label'),
    msgs: {
      text: L3("Tugmaga yozuv yozing, kamida bitta so'z.", 'Напиши на кнопке надпись, хотя бы одно слово.', 'Write a label on the button, at least one word.'),
      same: L3("Bu hali saytdagi inglizcha yozuv. O'z yozuvingizni yozing.", 'Это ещё английская надпись с сайта. Напиши свою.', 'That’s still the English label from the site. Write your own.'),
      // «Tayyor» с пустым полем — причина, а не молча (23.11.2026).
      emptyAll: L3("Kodda uchta bo'sh joy bor: uslub, rang va yozuv. Hammasini yozing.", 'В коде три пустых места: стиль, цвет и надпись. Заполни все.', 'The code has three empty spots: style, color and label. Fill them all.'),
      emptyText: L3("Tugmaga o'z yozuvingizni 2-qatorga yozing", 'Впиши свою надпись — строка 2', 'Type your own label — line 2'),
      emptyShape: L3("Uslub so'zini 1-qatorga yozing", 'Впиши слово стиля — строка 1', 'Type the style word — line 1'),
      emptyColor: L3("Rang so'zini 1-qatorga yozing", 'Впиши слово цвета — строка 1', 'Type the color word — line 1')
    },
    hints: [
      L3("Kodda uchta bo'sh joy bor: uslub, rang va yozuv.", 'В коде три пустых места: стиль, цвет и надпись.', 'The code has three empty spots: style, color and label.'),
      L3("Uslub btn bilan, rang theme bilan boshlanadi. Ikkalasini saytdagi qatorlardan oling.", 'Стиль начинается с btn, цвет — с theme. Возьми оба из строк на сайте.', 'The style starts with btn, the color with theme. Take both from the lines on the site.'),
      L3("Masalan, btn-outline va theme-info so'zlarini, yozuvga esa «Savol berish»ni yozing. Keyin «Tayyor»ni bosing.", 'Например, btn-outline и theme-info, а надпись — «Задать вопрос». Потом нажми «Готово».', 'For example, btn-outline and theme-info, with the label “Ask a question”. Then tap “Done”.')
    ],
    ok: L3("Qoyil! Mana, birinchi Bootstrap tugmangiz tayyor.", 'Класс! Это твоя первая кнопка на Bootstrap.', 'Nice! This is your first Bootstrap button.')
  },
  s18: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { text: L3("Topishmoqqa qaytamiz. Men har bir narsaning o'z rang so'zi bor deb o'ylagandim. Adashibman! theme-success tugmani ham, e'lonni ham yashil qiladi.", "Вернёмся к загадке. Я думал, у каждой вещи свои слова цвета. Ошибся! theme-success красит зелёным и кнопку, и объявление.", "Back to the riddle. I thought every thing had its own color words. I was wrong! theme-success makes both a button and a notice green."), k: 'riddle' },
      { text: L3("Matn va fonga esa oldidan fg yoki bg qo'yamiz.", "А для текста и фона ставим впереди fg или bg.", "For text and background we put fg or bg in front."), k: 'fg' },
      { text: L3("Mana, sizning tugmangiz!", "Вот твоя кнопка!", "Here’s your button!"), k: null },
      { text: L3("Bootstrap tugmasi ikki so'zdan iborat: uslub va rang.", 'Кнопка Bootstrap — это два слова: стиль и цвет.', 'A Bootstrap button is two words: style and color.'), k: 'btn' },
      { text: L3("So'zlar saytda: Components va Utilities bo'limlarida.", "Слова — на сайте, в Components и Utilities.", "The words are on the site, in Components and Utilities."), k: 'site' },
      { text: L3("Tabriklayman! Siz ikkinchi darsni tugatdingiz. Keyingi darsda rasmlar bilan ishlaymiz. Ko'rishguncha!", "Ура! Ты прошёл второй урок. На следующем уроке займёмся картинками. До встречи!", "Hooray! You finished the second lesson. Next time we’ll work with images. See you!"), k: null }
    ],
    roles: {
      btn: L3("Tugma: uslub va rang", 'Кнопка: стиль и цвет', 'Button: style and color'),
      theme: L3("Rang so'zi hamma joyda bitta", 'Слово цвета — одно везде', 'One color word everywhere'),
      fg: L3('fg — matn, bg — fon', 'fg — текст, bg — фон', 'fg — text, bg — background'),
      site: L3("So'zlar — saytdan", 'Слова — с сайта', 'Words come from the site')
    },
    ask: L3('Tugmangizga qarang', 'Посмотри на свою кнопку', 'Look at your button')
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { help: 1, hints: 1, hints1: 1, hints2: 1, hints3: 1, why: 1, why1: 1, why2: 1, why3: 1, hint1: 1, hint2: 1, hintMenu: 1, msgs: 1, magic: 1,
  sayShape: 1, sayColor: 1, sayMore: 1, solid: 1, outline: 1, mean: 1, both: 1, shape: 1, color: 1, right: 1, sayPage: 1, sayVariants: 1, sayLine: 1, sayOutline: 1,
  sayCopy: 1, sayPaste: 1, sayText: 1, sayOld: 1, copied: 1, sayBoth: 1, sayAlert: 1, sayButton: 1, sayApply: 1, no: 1, rounds: 1 });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/

/*@FILE:gen/bs-css.jsx@*/

/*@FILE:../mysh/mysh.jsx@*/
/*@FILE:../bs1/bs-codeglide.jsx@*/

/*@FILE:../bs1/bs-max.jsx@*/

/*@FILE:bs2-kit.jsx@*/

/*@FILE:bs2-site.jsx@*/

/*@FILE:bs2-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../mysh/mysh.css@*/
/*@FILE:../bs1/bs1.css@*/
/*@FILE:../bs1/bs-max.css@*/
/*@FILE:bs2.css@*/
`;
