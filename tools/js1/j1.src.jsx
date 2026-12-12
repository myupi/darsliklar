// =============================================================================
// КУРС «JAVASCRIPT» · Урок 1 — «Что такое JavaScript» (26.11.2026, заказчик: «делай первый урок JS»).
// Облик «Редактор», как уроки курса HTML и CSS. Дети 11–14, проходят сами.
// Один самодостаточный JSX: канон курса (до пометки «УРОК») + урок.
// Сборка: node tools/js1/build.mjs → lessons/javascript/01-chto-takoe-js.jsx
// =============================================================================
/*@CANON@*/
// =============================================================================
// ===== УРОК 1 · «Что такое JavaScript» · модуль js-m1 =====
//
// ЗАМЫСЕЛ. На сайте Коди кнопка «Bosing» мёртвая: HTML дал кнопку, CSS — цвет, оживляет её третий язык — JavaScript.
// Ученик узнаёт, что делают HTML, CSS и JS (скелет, одежда, мозг), где живёт JS (script в конце body, файл script.js
// через src), пишет console.log и находит результат в консоли браузера, отличает текст в кавычках от выражения,
// читает красные ошибки консоли и видит, что код выполняется сверху вниз. Загадка: Коди уверен, что console.log("Salom")
// выведет «Salom» на страницу; разгадка — пишет в консоль, тетрадь программиста.
// Дуга (17): крючок → показ «три языка» → кто это делает → показ «где живёт JS» → где поставить script → впиши src →
// показ console.log → своё сообщение → что покажет консоль → показ «красные ошибки» → исправь кавычки → найди строку →
// порядок строк → строка целиком → своя визитка → верно или нет → вывод.
// Честный JavaScript: j1-engine.jsx выполняет console.log и выдаёт ошибки как Chrome.
// ОБРАЩЕНИЕ: UZ — Siz, RU — «ты» без рода, EN — «you».
// =============================================================================
const META = {
  lessonId: 'js-01-chto-takoe-js',
  module: 'js-m1',
  lessonTitle: {
    uz: '1-dars. JavaScript nima',
    ru: 'Урок 1. Что такое JavaScript',
    en: 'Lesson 1. What JavaScript is'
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
  run: L3('Ishga tushirish', 'Запустить', 'Run'),
  erase: L3("O'chirish", 'Стереть', 'Erase'),
  connect: L3("JavaScript'ni ulash", 'Подключить JavaScript', 'Connect JavaScript'),
  ready: L3('Tayyor', 'Готово', 'Done'),
  up: L3('Yuqoriga', 'Вверх', 'Up'),
  down: L3('Pastga', 'Вниз', 'Down'),
  yes: L3("To'g'ri", 'Верно', 'True'),
  no: L3("Noto'g'ri", 'Неверно', 'False'),
  err: L3('Xato', 'Ошибка', 'Error'),
  files: L3('Fayllar', 'Файлы', 'Files'),
  conEmpty: L3("Konsol hozircha bo'sh", 'Консоль пока пуста', 'The console is empty for now'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3("O'zgaruvchilar", 'Переменные', 'Variables'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  hintN: L3('Yordam', 'Подсказка', 'Hint')
};

// ─────────────────────────────────────────────────────────────────────────────
// ТЕКСТЫ. Звучат: say, steps, ok, msgs, hints, help, why, right, wrong …; печатаются: eyebrow, ask, site, opts, q, code.
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  // Сайт Коди (не звучит).
  site: {
    title: L3('Kodining sayti', 'Сайт Коди', 'Kodi’s site'),
    text: L3("Tugmani bosing va nima bo'lishini ko'ring.", 'Нажми кнопку и посмотри, что будет.', 'Press the button and see what happens.'),
    btn: L3('Bosing', 'Нажми', 'Press'),
    count: L3('Bosildi: {n} marta', 'Нажато: {n} раз', 'Pressed: {n} times')
  },
  s1: {
    eyebrow: L3("O'lik tugma", 'Мёртвая кнопка', 'A dead button'),
    say: L3("Salom! Bu mening saytim. HTML bilan sahifa yasadik, CSS bilan uni bezadik. Mana «Bosing» tugmasi. Qani, bosib ko'ring!",
      'Привет! Это мой сайт. С HTML мы сделали страницу, с CSS — украсили её. Вот кнопка «Нажми». Ну-ка, нажми её!',
      'Hi! This is my site. With HTML we made a page, with CSS we decorated it. Here’s the “Press” button. Go on, press it!'),
    dead: L3("Hech narsa bo'lmadi, to'g'rimi? Tugma chiroyli, lekin o'lik. Uni jonlantirish uchun uchinchi til kerak: JavaScript. «JavaScript'ni ulash» tugmasini bosing.",
      'Ничего не произошло, правда? Кнопка красивая, но мёртвая. Чтобы её оживить, нужен третий язык — JavaScript. Нажми «Подключить JavaScript».',
      'Nothing happened, right? The button is pretty, but dead. To bring it to life we need a third language: JavaScript. Tap “Connect JavaScript”.'),
    alive: L3("Ulandi! Endi tugmani yana bosing.", 'Подключили! Теперь нажми кнопку ещё раз.', 'Connected! Now press the button again.'),
    works: L3("Ishladi! Har bosganingizda son ortadi. Buni JavaScript qildi.", 'Работает! С каждым нажатием число растёт. Это сделал JavaScript.', 'It works! The number grows with every press. JavaScript did that.'),
    riddle: L3("Bugun JavaScript bilan tanishasiz va birinchi buyrug'ingizni yozasiz. Lekin oldin topishmoq. Men console.log degan buyruqni bilaman. Menimcha, uning ichiga Salom deb yozsam, Salom so'zi sahifada katta bo'lib chiqadi. Men haqmanmi? Javobini dars oxirida birga topamiz.",
      'Сегодня ты познакомишься с JavaScript и напишешь свою первую команду. Но сначала загадка. Я знаю команду console.log. По-моему, если написать в ней Salom, слово Salom появится на странице крупными буквами. Прав ли я? Ответ найдём вместе в конце урока.',
      'Today you’ll meet JavaScript and write your first command. But first, a riddle. I know a command called console.log. I think if I write Salom in it, the word Salom will appear big on the page. Am I right? We’ll find the answer together at the end of the lesson.'),
    ask: L3('«Bosing» tugmasini bosing', 'Нажми кнопку «Нажми»', 'Press the “Press” button'),
    askJs: L3("«JavaScript'ni ulash»ni bosing", 'Нажми «Подключить JavaScript»', 'Tap “Connect JavaScript”'),
    askAgain: L3('Tugmani yana bosing', 'Нажми кнопку ещё раз', 'Press the button again'),
    askDone: L3("Topishmoq: console.log sahifaga yozadimi?", 'Загадка: console.log пишет на страницу?', 'Riddle: does console.log write on the page?')
  },
  s2: {
    eyebrow: L3('Uchta til', 'Три языка', 'Three languages'),
    say: L3("Har bir sayt uchta tildan yasaladi. Keling, bitta sahifada uchalasini solishtirib ko'ramiz. Qani, kuzatib turing!",
      'Каждый сайт делают из трёх языков. Давай сравним все три на одной странице. Смотри внимательно!',
      'Every site is made of three languages. Let’s compare all three on one page. Watch.'),
    steps: [
      L3("Mana, faqat HTML. Sarlavha, matn va tugma bor, lekin hammasi oddiy. HTML saytning skeleti bo'ladi: u sahifada nima borligini aytadi.", 'Только HTML. Есть заголовок, текст и кнопка, но всё простое. HTML — скелет сайта: он говорит, что есть на странице.', 'HTML only. There’s a title, text and a button, but it’s all plain. HTML is the site’s skeleton: it says what’s on the page.'),
      L3("Endi CSS qo'shildi: ranglar, shrift, chiroyli tugma. CSS saytning kiyimi bo'ladi: u sahifa qanday ko'rinishini aytadi.", 'Добавили CSS: цвета, шрифт, красивая кнопка. CSS — одежда сайта: он говорит, как всё выглядит.', 'CSS is added: colors, a font, a pretty button. CSS is the site’s clothes: it says how everything looks.'),
      L3("Va nihoyat JavaScript: tugma bosilganda son ortadi. JavaScript esa saytning miyasi bo'ladi: u sayt nima qilishini aytadi.", 'А теперь JavaScript: при нажатии число растёт. JavaScript — мозг сайта: он говорит, что сайт делает.', 'And now JavaScript: the number grows when you press. JavaScript is the site’s brain: it says what the site does.')
    ],
    help: [
      L3("Uchta sahifaga qarang: faqat HTML, keyin CSS bilan, keyin JavaScript bilan.", 'Посмотри на три вида: только HTML, потом с CSS, потом с JavaScript.', 'Look at the three versions: HTML only, then with CSS, then with JavaScript.'),
      L3("HTML nima borligini, CSS qanday ko'rinishini, JavaScript esa nima qilishini aytadi.", 'HTML — что есть, CSS — как выглядит, JavaScript — что делает.', 'HTML is what’s there, CSS is how it looks, JavaScript is what it does.'),
      L3("Xuddi odam kabi: skelet tanani ushlaydi, kiyim chiroy beradi, miya esa harakatni boshqaradi.", 'Как человек: скелет держит тело, одежда украшает, а мозг управляет движениями.', 'Like a person: the skeleton holds the body, clothes make it look nice, and the brain controls movement.')
    ],
    roles: { html: L3('HTML · skelet', 'HTML · скелет', 'HTML · skeleton'), css: L3('CSS · kiyim', 'CSS · одежда', 'CSS · clothes'), js: L3('JS · miya', 'JS · мозг', 'JS · brain') },
    ask: L3('Uchta tilni kuzating', 'Смотри на три языка', 'Watch the three languages'),
    askDone: L3("HTML — nima bor, CSS — qanday, JS — nima qiladi", 'HTML — что есть, CSS — как, JS — что делает', 'HTML: what, CSS: how, JS: does')
  },
  s3: {
    eyebrow: L3('Kim qiladi?', 'Кто это делает?', 'Who does it?'),
    say: L3("Endi navbat sizga! Har bir ishni qaysi til qiladi: HTML, CSS yoki JavaScript? Qani, bosib ko'ring!",
      'Теперь распредели сам. Какой язык делает каждое дело: HTML, CSS или JavaScript? Нажимай.',
      'Now you sort them. Which language does each job: HTML, CSS or JavaScript? Tap.'),
    ask: L3('Bu ishni qaysi til qiladi?', 'Какой язык это делает?', 'Which language does this?'),
    rounds: [
      { q: L3("Sahifaga sarlavha qo'yish", 'Поставить на страницу заголовок', 'Put a title on the page'), a: 'html', why: L3("Sahifada nima bor, buni HTML aytadi.", 'Что есть на странице — говорит HTML.', 'What’s on the page is HTML’s job.') },
      { q: L3("Tugmani yashil qilish", 'Сделать кнопку зелёной', 'Make the button green'), a: 'css', why: L3("Rang ko'rinishga kiradi, demak bu CSS ishi.", 'Цвет — это внешний вид. Это CSS.', 'Color is looks. That’s CSS.') },
      { q: L3("Tugma bosilganda son ortadi", 'При нажатии кнопки число растёт', 'The number grows when the button is pressed'), a: 'js', why: L3("Bosilganda nimadir bo'ladi, demak bu JavaScript.", 'При нажатии что-то происходит — значит, это JavaScript.', 'Something happens on a press, so it’s JavaScript.') },
      { q: L3("Sahifaga rasm qo'shish", 'Добавить на страницу картинку', 'Add a picture to the page'), a: 'html', why: L3("Rasm sahifada turadigan narsa, demak bu HTML.", 'Картинка — то, что есть на странице. Это HTML.', 'A picture is something on the page. That’s HTML.') },
      { q: L3("Matnni kattaroq qilish", 'Сделать текст крупнее', 'Make the text bigger'), a: 'css', why: L3("O'lcham ham ko'rinishga kiradi, demak bu CSS.", 'Размер — это внешний вид. Это CSS.', 'Size is looks. That’s CSS.') },
      { q: L3("O'yinda ochkolarni hisoblash", 'Считать очки в игре', 'Count points in a game'), a: 'js', why: L3("Hisoblash harakat-ku, uni JavaScript qiladi.", 'Считать — это действие. Это делает JavaScript.', 'Counting is an action. JavaScript does it.') }
    ],
    right: L3("Topdingiz!", 'Точно!', 'Spot on!'),
    hint1: L3("O'ylab ko'ring-chi: bu narsa sahifada bormi, u qanday ko'rinadimi yoki u biror narsa qiladimi?", 'Подумай: это что-то на странице, то, как оно выглядит, или то, что оно делает?', 'Think: is it something on the page, how it looks, or something it does?'),
    hint2: L3("Nima borligini HTML aytadi. Qanday ko'rinishini CSS aytadi. Bosganda nima bo'lishini esa JavaScript aytadi.", 'Что есть — HTML. Как выглядит — CSS. Что происходит при нажатии — JavaScript.', 'What’s there is HTML. How it looks is CSS. What happens on a press is JavaScript.'),
    ok: L3("Barakalla! Endi uchta tilni bemalol ajrata olasiz.", 'Молодец! Ты различаешь три языка.', 'Well done! You can tell the three languages apart.')
  },
  s4: {
    eyebrow: L3('JS qayerda yashaydi', 'Где живёт JS', 'Where JS lives'),
    say: L3("JavaScript qayerda yashaydi? Uni HTML sahifaga script tegi olib keladi. Keling, ko'ramiz!",
      'Где живёт JavaScript? На HTML-страницу его приводит тег script. Давай посмотрим!',
      'Where does JavaScript live? The script tag brings it into the HTML page. Watch.'),
    steps: [
      L3("Mana, script tegi body ichida, eng oxirida turibdi. Uning ichiga JavaScript kodi yoziladi.", 'Тег script стоит внутри body, в самом конце. Внутри него пишут код JavaScript.', 'The script tag sits inside body, at the very end. JavaScript code is written inside it.'),
      L3("Nimaga oxirida deysizmi? Brauzer sahifani tepadan pastga o'qiydi. Oldin tugma paydo bo'lsin, keyin skript uni topadi.", 'Почему в конце? Браузер читает страницу сверху вниз. Сначала пусть появится кнопка, потом скрипт её найдёт.', 'Why at the end? The browser reads the page from top to bottom. First the button appears, then the script finds it.'),
      L3("Odatda kodni alohida faylga yozamiz: script.js. Unda script tegining src atributiga fayl nomi yoziladi. Xuddi img tegidagi src kabi.", 'Обычно код пишут в отдельный файл — script.js. Тогда в атрибут src тега script пишут имя файла. Как src у тега img.', 'Usually the code goes in a separate file, script.js. Then the file name goes into the src attribute of the script tag. Just like src on the img tag.')
    ],
    help: [
      L3("Kodga bir qarang-chi: body oxirida script tegi paydo bo'ladi.", 'Посмотри на код: в конце body появляется тег script.', 'Look at the code: a script tag appears at the end of body.'),
      L3("JavaScript script tegi ichida yoki src bilan ulangan alohida faylda yashaydi.", 'JavaScript живёт внутри тега script или в отдельном файле, подключённом через src.', 'JavaScript lives inside a script tag or in a separate file connected with src.'),
      L3("Xuddi kitob oxiridagi javoblar kabi: oldin savollar keladi, keyin ularning yechimi.", 'Как ответы в конце учебника: сначала задачи, потом их решения.', 'Like the answers at the back of a textbook: first the tasks, then their solutions.')
    ],
    ask: L3("JavaScript qayerga yozilishini kuzating", 'Смотри, куда пишут JavaScript', 'Watch where JavaScript goes'),
    askDone: L3("script — body oxirida, kod — script.js faylida", 'script — в конце body, код — в script.js', 'script at the end of body, code in script.js')
  },
  s5: {
    eyebrow: L3('Skript joyi', 'Место скрипта', 'Where the script goes'),
    say: L3("Endi mening sahifamga skript qo'yamiz. Uchta joy bor. Qaysi joyda skript tugmani topadi? Shu joyni bosing.",
      'Поставим скрипт на страницу Коди. Есть три места. Где скрипт найдёт кнопку? Нажми.',
      'Let’s add the script to Kodi’s page. There are three places. Where will the script find the button? Tap.'),
    ask: L3("script tegini qayerga qo'yamiz?", 'Куда поставить тег script?', 'Where should the script tag go?'),
    wrong: {
      head: L3("Bu joyda skript sahifadan oldin ishga tushadi. Tugma hali yo'q, skript uni topa olmaydi.", 'Здесь скрипт запустится раньше страницы. Кнопки ещё нет, скрипт её не найдёт.', 'Here the script runs before the page. The button isn’t there yet, so the script can’t find it.'),
      mid: L3("Skript tugmadan oldin turibdi. U ishlaganda tugma hali paydo bo'lmagan.", 'Скрипт стоит раньше кнопки. Когда он сработает, кнопки ещё не будет.', 'The script is before the button. When it runs, the button doesn’t exist yet.')
    },
    hints: [
      L3("Brauzer sahifani tepadan pastga o'qiydi. Skript tugmadan keyin turishi kerak.", 'Браузер читает страницу сверху вниз. Скрипт должен стоять после кнопки.', 'The browser reads the page top to bottom. The script must come after the button.'),
      L3("Eng pastki joyni tanlang: yopuvchi body tegidan oldin.", 'Выбери самое нижнее место — перед закрывающим тегом body.', 'Pick the lowest spot, before the closing body tag.'),
      L3("Uchinchi joyni bosing.", 'Нажми третье место.', 'Tap the third spot.')
    ],
    ok: L3("To'g'ri! body oxirida skript hamma narsadan keyin ishlaydi va tugmani topadi.", 'Верно! В конце body скрипт работает после всего и находит кнопку.', 'Right! At the end of body the script runs after everything and finds the button.')
  },
  s6: {
    eyebrow: L3('Faylni ulash', 'Подключи файл', 'Connect the file'),
    say: L3("Kodni alohida faylga yozdik, bu safar uning nomi boshqacha. Fayllar ro'yxatiga qarang: qaysi biri JavaScript fayli? Uning nomini src ichiga yozing.", 'Код мы написали в отдельный файл, и на этот раз имя у него другое. Посмотри в список файлов: какой из них JavaScript? Впиши его имя в src.', 'We wrote the code in a separate file, and this time its name is different. Check the file list: which one is JavaScript? Type its name into src.'),
    ask: L3("src ichiga JavaScript faylining nomini yozing", 'Впиши в src имя файла JavaScript', 'Type the JavaScript file’s name into src'),
    msgs: {
      empty: L3("Fayl nomini yozing.", 'Впиши имя файла.', 'Type the file name.'),
      css: L3("kodi.css bu CSS fayli, ya'ni saytning kiyimi. Bizga JavaScript fayli kerak.", 'kodi.css — файл CSS, одежда сайта. Нам нужен файл JavaScript.', 'kodi.css is the CSS file, the site’s clothes. We need the JavaScript file.'),
      png: L3("kodi.png bu rasm. JavaScript fayli boshqa.", 'kodi.png — это картинка. Файл JavaScript другой.', 'kodi.png is a picture. The JavaScript file is a different one.'),
      script: L3("Bu ro'yxatda script.js yo'q. Ro'yxatga qarang: JavaScript fayli bu yerda boshqa nom bilan turibdi.", 'В этом списке нет script.js. Посмотри в список: файл JavaScript здесь называется по-другому.', 'There’s no script.js in this list. Look again: here the JavaScript file has another name.'),
      html: L3("index.html bu sahifaning o'zi. JavaScript fayli boshqa.", 'index.html — это сама страница. Файл JavaScript другой.', 'index.html is the page itself. The JavaScript file is a different one.'),
      noExt: L3("Fayl nomi oxirida nuqta va js bo'ladi. Ro'yxatdagidek to'liq yozing.", 'В конце имени файла — точка и js. Напиши полностью, как в списке.', 'The file name ends with a dot and js. Type it in full, like in the list.'),
      other: L3("Bunday fayl yo'q. Fayllar ro'yxatiga qarang va nomni aynan o'shandek yozing.", 'Такого файла нет. Посмотри в список файлов и напиши имя точно так же.', 'There’s no such file. Look at the file list and type the name exactly the same.')
    },
    hints: [
      L3("Fayllar ro'yxatida JavaScript fayli qaysi?", 'Какой файл в списке — файл JavaScript?', 'Which file in the list is the JavaScript file?'),
      L3("JavaScript fayllari oxirida nuqta va js bo'ladi.", 'Файлы JavaScript заканчиваются на точку и js.', 'JavaScript files end with a dot and js.'),
      L3("kodi.js deb yozing.", 'Напиши kodi.js.', 'Type kodi.js.')
    ],
    ok: L3("Ulandi! Endi sahifa kodi.js faylini o'qiydi.", 'Подключено! Теперь страница читает файл kodi.js.', 'Connected! Now the page reads kodi.js.')
  },
  s7: {
    eyebrow: L3('Birinchi buyruq', 'Первая команда', 'The first command'),
    say: L3("Mana, birinchi buyruq: console.log. Qavs ichida, qo'shtirnoqda xabar yoziladi. Men aminman: Salom so'zi sahifada chiqadi! Siz-chi, nima deb o'ylaysiz?", 'Вот первая команда: console.log. В скобках, в кавычках пишут сообщение. Я уверен: слово Salom появится на странице! А ты как думаешь?', 'Here’s the first command: console.log. The message goes in brackets, in quotes. I’m sure the word Salom will show up on the page! What do you think?'),
    predYes: L3('Sahifada', 'На странице', 'On the page'),
    predNo: L3('Sahifada emas', 'Не на странице', 'Not on the page'),
    reacYes: L3("Men ham shunday deyman! Qani, «Ishga tushirish»ni bosing.", 'Я тоже так думаю! Ну-ка, нажми «Запустить».', 'I think so too! Go on, tap “Run”.'),
    reacNo: L3("Menga ishonmayapsizmi? Qani, «Ishga tushirish»ni bosib ko'ring!", 'Не веришь мне? Ну-ка, нажми «Запустить»!', 'You don’t believe me? Go on, tap “Run”!'),
    askPredict: L3('Xabar qayerda chiqadi?', 'Где появится сообщение?', 'Where will the message show up?'),
    steps: [
      L3("Kod ishladi, lekin sahifaga qarang: hech narsa o'zgarmadi! Xabar qayerda ekan? Brauzerda yashirin oyna bor: konsol. «Konsolni ochish»ni bosing.", 'Код сработал, но посмотри на страницу: ничего не изменилось! Где же сообщение? В браузере есть скрытое окно — консоль. Нажми «Открыть консоль».', 'The code ran, but look at the page: nothing changed! So where’s the message? The browser has a hidden window: the console. Tap “Open the console”.'),
      L3("Mana xabarimiz! U sahifada emas, konsolda ekan. Kompyuterda konsolni F12 tugmasi ochadi. Darsda esa konsol sahifaning tagida ko'rinib turadi.", 'Вот наше сообщение! Оно не на странице, а в консоли. На компьютере консоль открывает клавиша F12. А в уроке консоль видна прямо под страницей.', 'Here’s our message! It’s not on the page, it’s in the console. On a computer, the F12 key opens the console. In the lesson it’s shown right under the page.'),
      L3("Konsol dasturchining daftari bo'ladi. U yerga kod natijasi va xatolar yoziladi. Saytga kirgan odam uni ko'rmaydi.", 'Консоль — тетрадь программиста. Туда пишутся результаты кода и ошибки. Посетитель сайта её не видит.', 'The console is the programmer’s notebook. Code results and errors go there. A site visitor doesn’t see it.')
    ],
    openBtn: L3('Konsolni ochish', 'Открыть консоль', 'Open the console'),
    help: [
      L3("Oldin «Ishga tushirish»ni bosing, keyin konsolni oching.", 'Сначала нажми «Запустить», потом открой консоль.', 'First tap “Run”, then open the console.'),
      L3("console.log xabarni sahifaga emas, konsolga yozadi.", 'console.log пишет сообщение не на страницу, а в консоль.', 'console.log writes the message not on the page but in the console.'),
      L3("Xuddi oshpazning qoralama daftari kabi: mehmonlar ko'rmaydi, lekin oshpaz u yerda hammasini tekshiradi.", 'Как черновик повара: гости его не видят, а повар проверяет там всё.', 'Like a chef’s rough notebook: guests don’t see it, but the chef checks everything there.')
    ],
    ask: L3("Kodni ishga tushiring", 'Запусти код', 'Run the code'),
    askOpen: L3("Konsolni oching: xabar o'sha yerda", 'Открой консоль: сообщение там', 'Open the console: the message is there'),
    askDone: L3("console.log konsolga yozadi", 'console.log пишет в консоль', 'console.log writes to the console')
  },
  // s7b — только в части 1 (tools/qism/conf-javascript/01.mjs): своё слово в готовой строке console.log.
  s7b: {
    eyebrow: L3("O'z so'zingiz", 'Своё слово', 'Your own word'),
    say: L3("Endi navbat sizga! Mana, xuddi o'sha buyruq. Qo'shtirnoq ichidagi so'zni o'zingiznikiga almashtiring-da, «Ishga tushirish»ni bosing. Qani, xabaringiz qayerda chiqarkin?",
      'Теперь твоя очередь! Вот та же команда. Замени слово в кавычках на своё и нажми «Запустить». Ну-ка, где появится твоё сообщение?',
      'Now it’s your turn! Here’s the same command. Change the word in the quotes to your own and tap “Run”. So, where will your message show up?'),
    ask: L3("Qo'shtirnoq ichidagi so'zni almashtiring va ishga tushiring", 'Замени слово в кавычках и запусти', 'Change the word in the quotes and run'),
    msgs: {
      same: L3("Bu hali Kodining so'zi. Uni o'chiring-da, o'z so'zingizni yozing: masalan, ismingizni.", 'Это пока слово Коди. Сотри его и напиши своё — например, своё имя.', 'That’s still Kodi’s word. Erase it and type your own, for example your name.'),
      empty: L3("Qo'shtirnoq ichi bo'm-bo'sh. Biror so'z yozing.", 'В кавычках пусто. Напиши какое-нибудь слово.', 'The quotes are empty. Type some word.'),
      quote: L3("Qo'shtirnoqlar allaqachon bor. Ichiga faqat so'z yozing.", 'Кавычки уже есть. Внутри напиши только слово.', 'The quotes are already there. Just type a word inside.')
    },
    hints: [
      L3("Qo'shtirnoq ichidagi so'zga bosing va uni o'chiring.", 'Нажми на слово в кавычках и сотри его.', 'Tap the word in the quotes and erase it.'),
      L3("O'rniga istalgan so'z yozing: ismingizni yoki sevimli o'yiningizni.", 'Вместо него напиши любое слово: своё имя или любимую игру.', 'Type any word instead: your name or your favorite game.'),
      L3("Masalan, Salom, Kodi deb yozing va «Ishga tushirish»ni bosing.", 'Например, напиши «Привет, Коди» и нажми «Запустить».', 'For example, type Hi, Kodi and tap “Run”.')
    ],
    sample: L3('console.log("Salom, Kodi!");', 'console.log("Привет, Коди!");', 'console.log("Hi, Kodi!");'),
    ok: L3("Barakalla! Bu sizning birinchi buyrug'ingiz. Xabaringiz ham konsolga chiqdi, sahifa esa o'zgarmadi.", 'Молодец! Это твоя первая команда. Твоё сообщение тоже вышло в консоль, а страница не изменилась.', 'Well done! That’s your first command. Your message went to the console too, and the page didn’t change.')
  },
  s8: {
    eyebrow: L3('Sizning xabaringiz', 'Твоё сообщение', 'Your message'),
    say: L3("Endi navbat sizga! Qo'shtirnoq ichiga istalgan so'z yozing-da, «Ishga tushirish»ni bosing.",
      'Теперь ты. Напиши в кавычках любое слово и нажми «Запустить».',
      'Now you. Type any word inside the quotes and tap “Run”.'),
    ask: L3("Qo'shtirnoq ichiga so'z yozing va ishga tushiring", 'Напиши слово в кавычках и запусти', 'Type a word in the quotes and run'),
    msgs: {
      empty: L3("Qo'shtirnoq ichi bo'sh. Biror so'z yozing.", 'В кавычках пусто. Напиши какое-нибудь слово.', 'The quotes are empty. Type some word.'),
      quote: L3("Qo'shtirnoqlar allaqachon bor. Ichiga faqat so'z yozing.", 'Кавычки уже есть. Внутри напиши только слово.', 'The quotes are already there. Just type a word inside.')
    },
    hints: [
      L3("Kulrang joyga bosing va so'z yozing.", 'Нажми на серое место и напиши слово.', 'Tap the grey spot and type a word.'),
      L3("Masalan, ismingizni yoki Salom so'zini yozing.", 'Например, своё имя или слово «Привет».', 'For example, your name or the word Hello.'),
      L3("Salom deb yozing va «Ishga tushirish»ni bosing.", 'Напиши «Привет» и нажми «Запустить».', 'Type Hello and tap “Run”.')
    ],
    ok: L3("Zo'r! Konsolda sizning xabaringiz. Bu sizning birinchi JavaScript buyrug'ingiz!", 'Супер! В консоли — твоё сообщение. Это твоя первая команда на JavaScript!', 'Awesome! Your message is in the console. That’s your first JavaScript command!')
  },
  s9: {
    eyebrow: L3('Konsolda nima?', 'Что в консоли?', 'What’s in the console?'),
    say: L3("Konsolda nima chiqishini taxmin qiling. Keyin kod ishlaydi va tekshiramiz.",
      'Угадай, что появится в консоли. Потом код сработает, и проверим.',
      'Guess what will show up in the console. Then the code runs and we check.'),
    ask: L3("Konsolda nima chiqadi?", 'Что появится в консоли?', 'What will the console show?'),
    rounds: [
      { code: 'console.log("Kodi");', opts: ['"Kodi"', 'Kodi', 'err'], a: 1, why: L3("Qo'shtirnoqlar konsolga chiqmaydi, ular faqat matnning chegarasi.", 'Кавычки в консоль не выводятся — это только границы текста.', 'Quotes don’t show in the console; they only mark where the text starts and ends.') },
      { code: 'console.log(2 + 3);', opts: ['23', '2 + 3', '5'], a: 2, why: L3("Qo'shtirnoqsiz bu misol bo'ladi. JavaScript uni hisoblaydi: besh.", 'Без кавычек это пример. JavaScript его считает: пять.', 'Without quotes it’s a sum. JavaScript works it out: five.') },
      { code: 'console.log("2 + 3");', opts: ['2 + 3', '5', 'err'], a: 0, why: L3("Qo'shtirnoq ichida bu oddiy matn bo'ladi. JavaScript uni hisoblamaydi.", 'В кавычках это просто текст. JavaScript его не считает.', 'In quotes it’s just text. JavaScript doesn’t work it out.') },
      // «Что выйдет первым?» — код идёт сверху вниз, а не «по смыслу».
      { q: L3("Konsolda birinchi nima chiqadi?", 'Что появится в консоли первым?', 'What will the console show first?'),
        code: L3(['console.log("Xayr!");', 'console.log("Salom!");'], ['console.log("Пока!");', 'console.log("Привет!");'], ['console.log("Bye!");', 'console.log("Hi!");']),
        opts: L3(['Salom!', 'Xayr!'], ['Привет!', 'Пока!'], ['Hi!', 'Bye!']), a: 1,
        h1: L3("Qaysi qator tepada turibdi?", 'Какая строка стоит наверху?', 'Which line is at the top?'),
        h2: L3("Kod tepadan pastga ishlaydi: tepadagi qator birinchi ishlaydi.", 'Код работает сверху вниз: верхняя строка — первая.', 'Code runs from top to bottom: the top line goes first.'),
        why: L3("Birinchi Xayr chiqadi, chunki kod tepadan pastga, qatorma-qator ishlaydi. JavaScript gapning ma'nosiga qaramaydi, qatorlar tartibiga qaraydi.", 'Первым выйдет «Пока», потому что код работает сверху вниз, строка за строкой. JavaScript смотрит не на смысл, а на порядок строк.', 'Bye comes out first, because code runs top to bottom, line by line. JavaScript doesn’t look at the meaning, it looks at the order of the lines.') }
    ],
    right: L3("Xuddi shunday!", 'Именно!', 'Exactly!'),
    hint1: L3("Qo'shtirnoqqa bir qarang-chi: ular bormi yoki yo'qmi?", 'Посмотри на кавычки: они есть или нет?', 'Look at the quotes: are they there or not?'),
    hint2: L3("Qo'shtirnoq ichidagi matn o'zgarmay chiqadi. Qo'shtirnoqsiz misolni JavaScript hisoblaydi.", 'Текст в кавычках выводится как есть. Пример без кавычек JavaScript считает.', 'Text in quotes comes out as is. JavaScript works out a sum without quotes.'),
    ok: L3("Barakalla! Endi matn va misolning farqini bilasiz, kod qaysi tartibda ishlashini ham.", 'Молодец! Теперь понятна разница между текстом и примером и в каком порядке работает код.', 'Well done! Now you know the difference between text and a sum, and the order code runs in.')
  },
  s10: {
    eyebrow: L3('Qizil xabarlar', 'Красные сообщения', 'Red messages'),
    say: L3("Kodda xato bo'lsa, konsol qizil xabar beradi. Qo'rqmang, bu yordam: u nima noto'g'ri va qaysi qatorda ekanini aytadi. Keling, uchta misolni ko'rib chiqamiz!",
      'Если в коде ошибка, консоль показывает красное сообщение. Не бойся, это помощь: оно говорит, что не так и в какой строке. Давай разберём три примера!',
      'If the code has a mistake, the console shows a red message. Don’t worry, it’s help: it says what’s wrong and on which line. Let’s look at three examples.'),
    steps: [
      L3("Birinchi misolda log o'rniga lg yozilgan. JavaScript bunaqa buyruqni bilmaydi. Xabar: console.lg is not a function, ya'ni console.lg degan buyruq yo'q degani.", 'В первом примере вместо log написано lg. JavaScript такой команды не знает. Сообщение: console.lg is not a function — команды console.lg нет.', 'In the first example lg is written instead of log. JavaScript doesn’t know that command. The message: console.lg is not a function.'),
      L3("Bu yerda Console bosh harf bilan yozilgan. JavaScript katta va kichik harflarni farqlaydi: console faqat kichik harf bilan yoziladi.", 'Здесь Console написан с большой буквы. JavaScript различает большие и маленькие буквы: console — только с маленькой.', 'Here Console is written with a capital letter. JavaScript tells capital and small letters apart: console is only lowercase.'),
      L3("Bu yerda yopuvchi qavs yo'q. Xabardagi missing so'zi «yetishmayapti» degani: qavs yetishmayapti. O'ng tomonda esa qator raqami turadi: xato o'sha qatorda.", 'Здесь нет закрывающей скобки. Слово missing в сообщении значит «не хватает»: не хватает скобки. А справа — номер строки, где ошибка.', 'Here the closing bracket is missing. The word missing in the message says just that: a bracket is missing. And on the right is the line number where the mistake is.')
    ],
    help: [
      L3("Har bir qatorga va konsoldagi qizil xabarga bir qarang-chi.", 'Смотри на каждую строку и красное сообщение в консоли.', 'Look at each line and the red message in the console.'),
      L3("Qizil xabar nima noto'g'riligini, o'ng tomondagi raqam esa qaysi qatorda ekanini aytadi.", 'Красное сообщение говорит, что не так, а номер справа — в какой строке.', 'The red message says what’s wrong, and the number on the right says which line.'),
      L3("Xuddi o'qituvchining qizil ruchkasi kabi: xatoni ko'rsatadi, siz uni tuzatasiz.", 'Как красная ручка учителя: показывает ошибку, а исправляешь ты.', 'Like a teacher’s red pen: it points out the mistake, and you fix it.')
    ],
    ask: L3("Qizil xabarlarni kuzating", 'Смотри на красные сообщения', 'Watch the red messages'),
    askDone: L3("Qizil xabar: nima va qaysi qatorda", 'Красное сообщение: что и в какой строке', 'Red message: what and on which line')
  },
  s11: {
    eyebrow: L3('Tuzating', 'Исправь', 'Fix it'),
    say: L3("Voy, men xabar yozdim, lekin konsol qizarib ketdi! Qatorga diqqat bilan qarang-chi: nimadir tushib qolibdi. Tuzating-da, «Ishga tushirish»ni bosing.",
      'Ой, я написал сообщение, а консоль покраснела! Посмотри на строку внимательно: что-то потерялось. Исправь и нажми «Запустить».',
      'Oops, I wrote a message, but the console turned red! Look closely at the line: something is missing. Fix it and tap “Run”.'),
    ask: L3("Qizil xabarni yo'qoting: qatorni tuzating", 'Убери красную ошибку: исправь строку', 'Get rid of the red error: fix the line'),
    msgs: {
      half: L3("Konsol hali ham qizil: qo'shtirnoq bitta, ikkinchisi yo'q. Matn qo'shtirnoq bilan boshlanadi va qo'shtirnoq bilan tugaydi.", 'Консоль всё ещё красная: кавычка одна, второй нет. Текст начинается кавычкой и кавычкой заканчивается.', 'The console is still red: there’s one quote, but not the second. Text starts with a quote and ends with a quote.'),
      still: L3("Endi qo'shtirnoq umuman yo'q: JavaScript so'zni nom deb o'yladi. So'zni ikki tomondan qo'shtirnoqqa oling.", 'Теперь кавычек совсем нет: JavaScript принял слово за имя. Возьми слово в кавычки с двух сторон.', 'Now there are no quotes at all: JavaScript took the word for a name. Put quotes on both sides of the word.'),
      other: L3("Konsolda boshqa qizil xabar chiqdi. Uni o'qing va faqat qo'shtirnoq qo'shing.", 'В консоли другое красное сообщение. Прочитай его и добавь только кавычку.', 'A different red message appeared. Read it and only add a quote.'),
      word: L3("Kod ishladi, lekin so'z boshqa. Kodi so'zini qoldiring, faqat qo'shtirnoq qo'shing.", 'Код сработал, но слово другое. Оставь слово Kodi, добавь только кавычку.', 'The code ran, but the word is different. Keep the word Kodi and just add a quote.')
    },
    hints: [
      L3("Qo'shtirnoqlarni sanang: so'zning boshida bittasi bor, oxirida-chi?", 'Посчитай кавычки: в начале слова одна есть, а в конце?', 'Count the quotes: there’s one at the start of the word, and at the end?'),
      L3("Matn qo'shtirnoq bilan boshlanadi va qo'shtirnoq bilan tugaydi. Pastdagi qo'shtirnoq tugmasi yordam beradi.", 'Текст начинается кавычкой и заканчивается кавычкой. Кнопка кавычек внизу поможет.', 'Text starts with a quote and ends with a quote. The quote key below will help.'),
      L3("Kodi so'zining oxiriga qo'shtirnoq qo'ying.", 'Поставь кавычку после слова Kodi.', 'Put a quote after the word Kodi.')
    ],
    ok: L3("Tuzatildi! Konsol endi qizil emas, xabar chiqdi.", 'Исправлено! Консоль больше не красная, сообщение вышло.', 'Fixed! The console isn’t red anymore, and the message is out.')
  },
  s12: {
    eyebrow: L3('Buzilgan qator', 'Сломанная строка', 'The broken line'),
    say: L3("Konsol xato qaysi qatorda ekanini aytadi. Qizil xabarga va o'ng tomondagi raqamga qarang, keyin buzilgan qatorni bosing.",
      'Консоль говорит, в какой строке ошибка. Посмотри на красное сообщение и номер справа, потом нажми сломанную строку.',
      'The console says which line has the mistake. Look at the red message and the number on the right, then tap the broken line.'),
    ask: L3("Buzilgan qatorni bosing", 'Нажми сломанную строку', 'Tap the broken line'),
    rounds: [
      { lines: L3(['console.log("Salom!");', 'consol.log("Men Kodiman");', 'console.log("Xayr!");'], ['console.log("Привет!");', 'consol.log("Я Коди");', 'console.log("Пока!");'], ['console.log("Hello!");', 'consol.log("I am Kodi");', 'console.log("Bye!");']), bad: 1, why: L3("Ikkinchi qatorda console so'zining oxirgi e harfi tushib qolibdi. Uchinchi qator esa umuman ishlamadi.", 'Во второй строке у слова console потерялась последняя буква e. А третья строка так и не выполнилась.', 'On the second line console lost its last letter e. And the third line never ran.') },
      { lines: L3(['console.log("Bir");', 'console.log("Ikki");', 'Console.log("Uch");'], ['console.log("Раз");', 'console.log("Два");', 'Console.log("Три");'], ['console.log("One");', 'console.log("Two");', 'Console.log("Three");']), bad: 2, why: L3("Uchinchi qatorda Console bosh harf bilan yozilgan.", 'В третьей строке Console с большой буквы.', 'On the third line Console has a capital letter.') }
    ],
    wrong: L3("Bu qator ishladi: uning xabari konsolda bor. Qizil xabar yonidagi raqamga qarang.", 'Эта строка сработала — её сообщение есть в консоли. Посмотри на номер у красного сообщения.', 'This line worked: its message is in the console. Look at the number next to the red message.'),
    below: L3("Bu qator umuman ishlamadi: xatodan keyin JavaScript to'xtaydi. Qizil xabar yonidagi raqamga qarang.", 'Эта строка даже не запустилась: после ошибки JavaScript останавливается. Посмотри на номер у красного сообщения.', 'This line didn’t even run: after a mistake JavaScript stops. Look at the number next to the red message.'),
    right: L3("Topildi!", 'Есть!', 'Found it!'),
    hint1: L3("Qizil xabarning o'ng tomonida raqam bor. U qator raqami.", 'Справа у красного сообщения есть число. Это номер строки.', 'There’s a number on the right of the red message. It’s the line number.'),
    hint2: L3("Raqamni toping va koddagi o'sha qatorni bosing.", 'Найди число и нажми эту строку в коде.', 'Find the number and tap that line in the code.'),
    ok: L3("Ajoyib! Endi siz konsol yordamida xatoni topa olasiz.", 'Здорово! Теперь ты умеешь находить ошибку по консоли.', 'Awesome! Now you can find a mistake with the console.')
  },
  s13: {
    eyebrow: L3('Tartib', 'Порядок', 'Order'),
    say: L3("Kodi o'z kunini konsolda aytib bermoqchi, lekin qatorlar aralashib ketdi. Strelkalar bilan joyiga qo'ying: kod tepadan pastga ishlaydi.",
      'Коди хочет рассказать в консоли свой день, но строки перепутались. Поставь их на места стрелками: код работает сверху вниз.',
      'Kodi wants to tell his day in the console, but the lines got mixed up. Put them in place with the arrows: code runs from top to bottom.'),
    ask: L3("Qatorlarni to'g'ri tartibga qo'ying", 'Расставь строки по порядку', 'Put the lines in order'),
    lines: [L3("1. Uyg'ondim", '1. Проснулся', '1. Woke up'), L3('2. Nonushta qildim', '2. Позавтракал', '2. Had breakfast'), L3('3. Maktabga bordim', '3. Пошёл в школу', '3. Went to school')],
    hints: [
      L3("Konsolga qarang: xabarlar koddagi tartibda chiqadi.", 'Посмотри в консоль: сообщения выходят в порядке кода.', 'Look at the console: the messages come out in code order.'),
      L3("Birinchi raqamli qator eng tepada bo'lishi kerak.", 'Строка с номером один должна быть наверху.', 'The line with number one should be at the top.'),
      L3("Qatorlarni bir, ikki, uch tartibida qo'ying.", 'Расставь строки: один, два, три.', 'Arrange the lines: one, two, three.')
    ],
    ok: L3("Ajoyib! Kod tepadan pastga, qatorma-qator ishlaydi.", 'Отлично! Код работает сверху вниз, строка за строкой.', 'Excellent! Code runs from top to bottom, line by line.')
  },
  s14: {
    eyebrow: L3("Butun qator", 'Целая строка', 'A whole line'),
    say: L3("Endi butun qatorni o'zingiz yozing: console.log, qavslar, qo'shtirnoq va ichida xabar. Masalan, Men dasturchiman. Kerakli belgilar klaviatura ostida.",
      'Теперь напиши всю строку сам: console.log, скобки, кавычки и внутри сообщение. Например, «Я программист». Нужные знаки — под клавиатурой.',
      'Now write the whole line yourself: console.log, brackets, quotes and a message inside. For example, I am a programmer. The symbols you need are below.'),
    ask: L3("Butun qatorni yozing va ishga tushiring", 'Напиши всю строку и запусти', 'Write the whole line and run it'),
    msgs: {
      empty: L3("Qator bo'm-bo'sh. console.log buyrug'idan boshlang.", 'Строка пустая. Начни с console.log.', 'The line is empty. Start with console.log.'),
      ref: L3("Qo'shtirnoq yo'q: JavaScript so'zni nom deb o'yladi. Matnni qo'shtirnoqqa oling.", 'Нет кавычек: JavaScript принял слово за имя. Возьми текст в кавычки.', 'No quotes: JavaScript took the word for a name. Put the text in quotes.'),
      cap: L3("console kichik harf bilan yoziladi.", 'console пишется с маленькой буквы.', 'console is written in lowercase.'),
      fn: L3("Buyruq nomi boshqacha yozilibdi: console nuqta log deb yozing.", 'В имени команды ошибка: напиши console точка log.', 'There’s a typo in the command: write console dot log.'),
      paren: L3("Yopuvchi qavs yetishmayapti.", 'Не хватает закрывающей скобки.', 'The closing bracket is missing.'),
      token: L3("Qo'shtirnoq yopilmagan yoki ortiqcha belgi bor.", 'Кавычка не закрыта или есть лишний знак.', 'A quote isn’t closed, or there’s an extra symbol.'),
      syntax: L3("JavaScript bu qatorni tushunmadi. Namunaga qarang: console, nuqta, log, qavs, qo'shtirnoqda matn, qavs.", 'JavaScript не понял эту строку. Сверься с образцом: console, точка, log, скобка, текст в кавычках, скобка.', 'JavaScript didn’t understand this line. Check the pattern: console, dot, log, bracket, text in quotes, bracket.'),
      noLog: L3("Kod ishladi, lekin konsolga hech narsa chiqmadi. console.log yozing.", 'Код сработал, но в консоль ничего не вышло. Напиши console.log.', 'The code ran, but nothing reached the console. Write console.log.'),
      noStr: L3("Konsolga nimadir chiqdi, lekin bu matn emas. Bu topshiriqda xabar kerak: uni qo'shtirnoq ichiga yozing.", 'В консоль что-то вышло, но это не текст. Здесь нужно сообщение: напиши его в кавычках.', 'Something reached the console, but it isn’t text. This task needs a message: write it in quotes.')
    },
    hints: [
      L3("Qator console so'zi bilan boshlanadi.", 'Строка начинается со слова console.', 'The line starts with the word console.'),
      L3("Keyin nuqta, log, ochuvchi qavs, qo'shtirnoq ichida xabar va yopuvchi qavs.", 'Потом точка, log, открывающая скобка, сообщение в кавычках и закрывающая скобка.', 'Then a dot, log, an opening bracket, the message in quotes and a closing bracket.'),
      L3("Namunani ko'chirib yozing va ishga tushiring.", 'Перепиши образец и запусти.', 'Copy the example and run it.')
    ],
    sample: L3('console.log("Men dasturchiman!");', 'console.log("Я программист!");', 'console.log("I am a programmer!");'),
    ok: L3("Qoyil! Butun qatorni o'zingiz yozdingiz va u ishladi!", 'Отлично! Вся строка написана тобой — и она работает!', 'Excellent! You wrote the whole line yourself, and it works!')
  },
  s15: {
    eyebrow: L3('Sizning dasturingiz', 'Твоя программа', 'Your program'),
    say: L3("Endi o'zingiz haqingizda kichik dastur yozamiz. Uchta bo'sh joyni to'ldiring: ismingiz, sevimli o'yiningiz va tug'ilgan yilingiz. Oxirgisi son bo'ladi, uni qo'shtirnoqsiz yozing: JavaScript yoshingizni o'zi hisoblaydi!",
      'Теперь маленькая программа о тебе. Заполни три пропуска: имя, любимую игру и год рождения. Последний — число, без кавычек: JavaScript сам посчитает твой возраст!',
      'Now a small program about you. Fill in three gaps: your name, your favorite game and your birth year. The last one is a number without quotes: JavaScript will work out your age by itself!'),
    ask: L3("Uchta bo'sh joyni to'ldiring va ishga tushiring", 'Заполни три пропуска и запусти', 'Fill in the three gaps and run'),
    pre: [L3('Salom! Mening ismim ', 'Привет! Меня зовут ', 'Hi! My name is '), L3("Sevimli o'yinim: ", 'Моя любимая игра: ', 'My favorite game: ')],
    ph: [L3('ism', 'имя', 'name'), L3("o'yin", 'игра', 'game'), L3('yil', 'год', 'year')],
    msgs: {
      empty: L3("Hamma bo'sh joylarni to'ldiring.", 'Заполни все пропуски.', 'Fill in all the gaps.'),
      quote: L3("Qo'shtirnoqlar allaqachon bor. Bo'sh joyga faqat so'z yozing.", 'Кавычки уже есть. В пропуск пиши только слово.', 'The quotes are already there. Just type a word in the gap.'),
      year: L3("Oxirgi joyga tug'ilgan yilingizni to'rtta raqam bilan yozing, qo'shtirnoqsiz.", 'В последний пропуск впиши год рождения четырьмя цифрами, без кавычек.', 'In the last gap, type your birth year in four digits, without quotes.')
    },
    hints: [
      L3("Birinchi ikkita joyga so'z, oxirgisiga raqam yozing.", 'В первые два пропуска — слова, в последний — число.', 'Words in the first two gaps, a number in the last one.'),
      L3("Raqamni qo'shtirnoqsiz yozamiz, shunda JavaScript uni hisoblaydi.", 'Число пишем без кавычек — тогда JavaScript его считает.', 'We write the number without quotes, so JavaScript calculates it.'),
      L3("Yil to'rtta raqam bilan yoziladi.", 'Год — это четыре цифры.', 'A year is four digits.')
    ],
    ok: L3("Zo'r! Bu sizning birinchi dasturingiz. JavaScript yoshingizni o'zi hisobladi!", 'Супер! Это твоя первая программа. JavaScript сам посчитал твой возраст!', 'Awesome! This is your first program. JavaScript worked out your age by itself!')
  },
  s16: {
    eyebrow: L3('Tekshiruv', 'Проверка', 'Check'),
    say: L3("Endi kichik tekshiruv. Har bir gapga qarang-chi: to'g'rimi yoki yo'qmi?",
      'А теперь маленькая проверка. Посмотри на каждое утверждение: верно или нет?',
      'Now a little check. Look at each statement: true or not?'),
    ask: L3("To'g'rimi yoki yo'qmi?", 'Верно или нет?', 'True or false?'),
    rounds: [
      { q: L3("console.log xabarni sahifaga chiqaradi.", 'console.log выводит сообщение на страницу.', 'console.log shows the message on the page.'), a: false, why: L3("Yo'q, konsolga yozadi.", 'Нет, он пишет в консоль.', 'No, it writes to the console.') },
      { q: L3("JavaScript saytni jonlantiradi: bosilganda nimadir bo'ladi.", 'JavaScript оживляет сайт: при нажатии что-то происходит.', 'JavaScript brings a site to life: something happens on a press.'), a: true, why: L3("Ha, JavaScript saytning miyasi.", 'Да, JavaScript — мозг сайта.', 'Yes, JavaScript is the site’s brain.') },
      { q: L3("script tegi odatda body oxirida turadi.", 'Тег script обычно стоит в конце body.', 'The script tag usually sits at the end of body.'), a: true, why: L3("Ha, shunda skript sahifa tayyor bo'lgach ishlaydi.", 'Да, тогда скрипт работает, когда страница готова.', 'Yes, then the script runs once the page is ready.') },
      { q: L3('console.log(2 + 3) konsolga «2 + 3» deb yozadi.', 'console.log(2 + 3) пишет в консоль «2 + 3».', 'console.log(2 + 3) writes “2 + 3” to the console.'), a: false, why: L3("Yo'q, qo'shtirnoqsiz misol hisoblanadi: besh.", 'Нет, пример без кавычек считается: пять.', 'No, a sum without quotes gets worked out: five.') },
      { q: L3("Console.log va console.log bir xil.", 'Console.log и console.log — одно и то же.', 'Console.log and console.log are the same.'), a: false, why: L3("Yo'q, JavaScript katta va kichik harfni farqlaydi.", 'Нет, JavaScript различает большие и маленькие буквы.', 'No, JavaScript tells capital and small letters apart.') }
    ],
    right: L3("Zo'r!", 'Здорово!', 'Great!'),
    hint1: L3("Dars davomida ko'rganlaringiz esingizdami?", 'Вспомни, что было на уроке.', 'Remember what you saw in the lesson.'),
    hint2: L3("console.log konsolga yozadi, misol hisoblanadi, katta harf muhim.", 'console.log пишет в консоль, пример считается, большая буква важна.', 'console.log writes to the console, sums get worked out, capital letters matter.'),
    ok: L3("Xuddi shunday! Endi JavaScriptning birinchi qoidalarini bilasiz.", 'Отлично! Ты знаешь первые правила JavaScript.', 'Excellent! You know the first rules of JavaScript.')
  },
  s17: {
    eyebrow: L3('Xulosa', 'Итог', 'Summary'),
    say: [
      { k: 'riddle', text: L3("Esingizdami, men console.log Salom so'zini sahifaga chiqaradi degandim? Xato qilibman! console.log konsolga yozadi, ya'ni dasturchining daftariga degani. Sahifada hech narsa o'zgarmaydi.",
        'Помнишь, я говорил, что console.log выведет Salom на страницу? Я ошибся! console.log пишет в консоль — тетрадь программиста. На странице ничего не меняется.',
        'Remember when I said console.log would put Salom on the page? I was wrong! console.log writes to the console, the programmer’s notebook. Nothing changes on the page.') },
      { k: 'roles', text: L3("HTML nima borligini, CSS qanday ko'rinishini, JavaScript esa sayt nima qilishini aytadi.", 'HTML говорит, что есть, CSS — как выглядит, а JavaScript — что сайт делает.', 'HTML says what’s there, CSS how it looks, and JavaScript what the site does.') },
      { k: 'where', text: L3("JavaScript script tegida yashaydi: body oxirida yoki script.js faylida.", 'JavaScript живёт в теге script: в конце body или в файле script.js.', 'JavaScript lives in the script tag: at the end of body or in the script.js file.') },
      { k: 'errors', text: L3("Qizil xabar qo'rqinchli emas: u nima noto'g'ri va qaysi qatorda ekanini aytadi.", 'Красное сообщение не страшное: оно говорит, что не так и в какой строке.', 'A red message isn’t scary: it says what’s wrong and on which line.') },
      { k: null, text: L3("Barakalla! Siz birinchi dasturingizni yozdingiz. Keyingi darsda o'zgaruvchilar bilan tanishamiz: JavaScript ma'lumotni qanday eslab qoladi!",
        'Ура! Твоя первая программа готова. На следующем уроке познакомимся с переменными — как JavaScript запоминает данные!',
        'Hooray! You wrote your first program. Next lesson we’ll meet variables: how JavaScript remembers data!') }
    ],
    ask: L3("Birinchi dastur tayyor", 'Первая программа готова', 'The first program is ready'),
    roles: { riddle: L3("console.log — konsolga", 'console.log — в консоль', 'console.log goes to the console'), roles: L3('HTML · CSS · JS', 'HTML · CSS · JS', 'HTML · CSS · JS'),
      where: L3("script — body oxirida", 'script — в конце body', 'script at the end of body'), errors: L3("Qizil xabar — yordamchi", 'Красное сообщение — помощник', 'A red message is a helper') }
  }
};

/*@L2_HELPERS@*/

// Ключи реплик урока — для прогрева озвучки (heroLines).
Object.assign(SPOKEN, { steps: 1, help: 1, hint1: 1, hint2: 1, hints: 1, why: 1, right: 1, rounds: 1, ok: 1, wrong: 1, below: 1, msgs: 1, dead: 1, alive: 1, works: 1, riddle: 1 });
Object.assign(NOT_SPOKEN_IN, { rounds: { q: 1, a: 1, code: 1, opts: 1, lines: 1, bad: 1 } });

/*@FILE:gen/b16-chrome.jsx@*/

/*@FILE:gen/p17-skin.jsx@*/

/*@FILE:gen/kollazh-paper-data.jsx@*/

/*@FILE:gen/kollazh-paper.jsx@*/

/*@FILE:gen/kollazh-kit.jsx@*/

/*@FILE:gen/kollazh-trans.jsx@*/
/*@FILE:../js1/jzones.jsx@*/

/*@FILE:j1-engine.jsx@*/

/*@FILE:j1-screens.jsx@*/

const LESSON_CSS = CANON_SCREEN_CSS + `
/*@L2_CSS@*/
/*@FILE:gen/kollazh.css@*/
/*@FILE:gen/b16.css@*/
/*@FILE:gen/p17.css@*/
/*@FILE:gen/r28.css@*/
/*@FILE:../css1/c1.css@*/
/*@FILE:j1.css@*/
/*@FILE:../js1/jfix.css@*/
/*@FILE:../js1/jzones.css@*/
`;
