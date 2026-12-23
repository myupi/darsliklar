// Тексты урока 4, часть 1 «Кнопка, которая открывает свой сайт» (15.12.2026). Решение — docs/resheniya-tg/urok-04/reshenie.md.
// Сообщения BotFather — по-английски, под ними перевод (tr; в английском уроке пустой). Ответы на /setmenubutton вживую не сверены.

const FATHER = { name: 'BotFather', ini: 'BF', col: '#3390EC', verified: true, uname: '@BotFather' };
const KODI_U = 'RobotKlubiUz_bot';
const KODI_CMDS = [
  { k: 'jadval', cmd: '/jadval', desc: L3('Dars jadvali', 'Расписание', 'Class times') },
  { k: 'narx', cmd: '/narx', desc: L3('Kurs narxlari', 'Цены курсов', 'Course prices') },
  { k: 'manzil', cmd: '/manzil', desc: L3('Klub manzili', 'Адрес клуба', 'Club address') }
];
const KLUB = { name: L3('Robot klubi', 'Робот-клуб', 'Robot Club'), ini: 'RK', col: '#7B5CD6', pic: 'robot', uname: '@' + KODI_U, desc: '' };
const SITE_URL = 'https://junior-it.uz';
const SITE = { url: SITE_URL, name: L3('Robot klubi', 'Робот-клуб', 'Robot Club') };
const BTN_T = L3('Sayt', 'Сайт', 'Website');
// Ответ на /narx бот выучил в уроке 6 — приветствия мы ему не настраивали.
const NARX = L3("Kurs narxi: oyiga 300 000 so'm. Birinchi dars bepul!", 'Цена курса: 300 000 сумов в месяц. Первое занятие бесплатно!', 'Course price: 300,000 sum a month. The first class is free!');

const F = {
  pick: { text: "Choose a bot to change the menu button.", tr: L3("Qaysi botning menyu tugmasini o'zgartiramiz? Tanlang.", 'У какого бота меняем кнопку меню? Выбери.', '') },
  urlAsk: { text: "OK. Send me the URL that will be opened when users press the menu button. The URL must start with https://",
    tr: L3("Tugma bosilganda ochiladigan sayt manzilini yuboring. Manzil https bilan boshlanishi kerak.", 'Пришли адрес сайта, который откроется по кнопке. Адрес должен начинаться с https.', '') },
  badUrl: { text: "Sorry, this URL is invalid. Please send a link that starts with https://",
    tr: L3("Bu manzil to'g'ri emas. https bilan boshlanadigan havola yuboring.", 'Этот адрес не подходит. Пришли ссылку, которая начинается с https.', '') },
  titleAsk: { text: "Got it. Now send me the title for the menu button.", tr: L3("Endi tugma nomini yuboring.", 'Теперь пришли название кнопки.', '') },
  ok: { text: "Success! The menu button is updated. /help", tr: L3("Tayyor! Menyu tugmasi yangilandi.", 'Готово! Кнопка меню обновлена.', '') }
};

const UI = {
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3('Menyu tugmalari va kalit so\'zlar', 'Кнопки меню и ключевые слова', 'Menu buttons and keywords'),
  botSub: L3('bot', 'бот', 'bot'),
  aboutT: L3('Bu bot nima qila oladi?', 'Что умеет этот бот?', 'What can this bot do?'),
  aboutL: L3('bot haqida', 'о боте', 'about'),
  unameL: L3('username', 'имя пользователя', 'username'),
  menuBtn: L3('Menyu', 'Меню', 'Menu'),
  msgPh: L3('Xabar', 'Сообщение', 'Message'),
  noMsgs: L3("Hali xabar yo'q", 'Сообщений пока нет', 'No messages yet'),
  searchRes: L3('Qidiruv natijalari', 'Результаты поиска', 'Search results'),
  rulesT: L3('Bot qoidalari', 'Правила бота', 'Bot rules'),
  ifL: L3('agar', 'если', 'if'),
  elseL: L3('boshqa hammasi', 'всё остальное', 'anything else'),
  goal: L3('Vazifa', 'Задача', 'Task'),
  stmt: L3('Gap', 'Утверждение', 'Statement'),
  yes: L3("To'g'ri", 'Верно', 'True'),
  no: L3("Noto'g'ri", 'Неверно', 'False'),
  notFound: L3('Sahifa topilmadi', 'Страница не найдена', 'Page not found'),
  siteName: L3('Robot klubi', 'Робот-клуб', 'Robot Club'),
  siteText: L3("10–14 yoshlilar uchun robototexnika", 'Робототехника для 10–14 лет', 'Robotics for ages 10 to 14'),
  siteOwn: L3('Mening saytim', 'Мой сайт', 'My website'),
  siteBtn: L3("Ro'yxatdan o'tish", 'Записаться', 'Sign up'),
  myBot: L3('Robot klubi', 'Робот-клуб', 'Robot Club'),
  friendV: L3("Do'stingiz ko'radi", 'Видит друг', 'What your friend sees'),
  phCmd: L3('/buyruq', '/команда', '/command'),
  phUrl: 'https://…',
  phTitle: L3('Tugma nomi', 'Название кнопки', 'Button title'),
  rHttps: L3("Havolada https yo'q", 'В ссылке нет https', 'The link has no https'),
  rTypo: L3("Manzilda xato harf", 'В адресе опечатка', 'There’s a typo in the address'),
  rBot: L3('Boshqa bot tanlangan', 'Выбран другой бот', 'The wrong bot was chosen'),
  otherBot: '@KodiTest_bot',
  cmdOpts: ['/setmenubutton', '/setdescription', '/setuserpic']
};

const C = {
  s1: {
    eyebrow: L3('Kirish', 'Начало', 'Start'),
    say: [
      L3("Robot klubining chiroyli sayti bor, botimiz ham ishlayapti. Lekin saytni botda qanday ochamiz? Pastdagi Menyu tugmasini bosib ko'ring.",
        'У Робот-клуба есть красивый сайт, и бот уже работает. Но как открыть сайт прямо в боте? Нажми внизу кнопку Меню.',
        'The Robot Club has a nice website, and our bot already works. But how do we open the website right in the bot? Tap the Menu button at the bottom.'),
      L3("Faqat buyruqlar chiqdi, sayt yo'q. Menimcha, sayt Telegram ichida ochilishi uchun uni ilovaga aylantirish kerak. Buni faqat dasturchi qila oladi. Shundaymi? Bilib olamiz!",
        'Появились только команды, сайта нет. Мне кажется, чтобы сайт открывался внутри Telegram, его надо переделать в приложение. Это может только программист. Так ли это? Узнаем!',
        'Only commands showed up, no website. I think that to open a website inside Telegram, you have to turn it into an app. Only a programmer can do that. Is that true? Let’s find out!')
    ],
    ask: L3("Menyu tugmasini bosing", 'Нажми кнопку Меню', 'Tap the Menu button'),
    askDone: L3("Topishmoq: dasturchi kerakmi?", 'Загадка: нужен программист?', 'Riddle: do we need a programmer?')
  },
  s2: {
    eyebrow: L3('Sayt tugmasi', 'Кнопка-сайт', 'The website button'),
    steps: [
      L3("BotFather'ga yozamiz: qiya chiziq setmenubutton. Ya'ni menyu tugmasini sozlash degani. BotFather botni so'rayapti, Robot klubini tanlaymiz.",
        'Пишем BotFather: косая черта setmenubutton — настроить кнопку меню. BotFather спрашивает бота, выбираем Робот-клуб.',
        'We write to BotFather: slash setmenubutton, which means set up the menu button. BotFather asks which bot, and we pick the Robot Club.'),
      L3("Endi sayt manzilini yuboramiz. Diqqat qiling: manzil https bilan boshlanadi. Telegram faqat shunday boshlanadigan havolani qabul qiladi.",
        'Теперь отправляем адрес сайта. Обрати внимание: адрес начинается с https. Telegram принимает только ссылки, которые начинаются так.',
        'Now we send the website address. Notice: the address starts with https. Telegram only accepts links that start like that.'),
      L3("Keyin tugma nomi: Sayt. Tayyor! Botimizga qarang: yozish joyi yonidagi Menyu tugmasi endi buyruqlar ro'yxatini emas, saytni ochadi.",
        'Потом название кнопки: Сайт. Готово! Посмотри на бота: кнопка «Меню» у поля ввода теперь открывает не список команд, а сайт.',
        'Then the button title: Website. Done! Look at our bot: the Menu button by the message field now opens the website, not the list of commands.'),
      L3("Tugmani bosamiz va sayt Telegram ichida ochildi! Hech qanday dastur yozmadik.",
        'Нажимаем кнопку, и сайт открылся прямо внутри Telegram! Никакой программы мы не писали.',
        'We tap the button, and the website opens right inside Telegram! We didn’t write any program.')
    ],
    help: [
      L3("Oldin BotFather bilan suhbat, keyin botning o'zi.", 'Сначала разговор с BotFather, потом сам бот.', 'First the chat with BotFather, then the bot itself.'),
      L3("Tartib: buyruq, bot, havola, nom.", 'Порядок: команда, бот, ссылка, название.', 'The order: command, bot, link, title.'),
      L3("Do'konga eshik qo'yganga o'xshaydi: eshikni ochsangiz, do'kon ichidasiz.", 'Как дверь в магазин: открыл дверь, и ты уже внутри.', 'It’s like a door into a shop: open it, and you’re inside.')
    ],
    ask: L3("Ikki oynani kuzating", 'Смотри на оба окна', 'Watch both windows'),
    askDone: L3("Buyruq, bot, havola, nom", 'Команда, бот, ссылка, название', 'Command, bot, link, title')
  },
  s3: {
    eyebrow: L3('Qaysi havola?', 'Какая ссылка?', 'Which link?'),
    say: L3("BotFather sayt manzilini kutyapti. Qaysi havolani qabul qiladi? Tanlang: u BotFather'ga ketadi.",
      'BotFather ждёт адрес сайта. Какую ссылку он примет? Выбери: она уйдёт BotFather.',
      'BotFather is waiting for the website address. Which link will it accept? Choose one: it goes to BotFather.'),
    ask: L3("BotFather qabul qiladigan havolani tanlang", 'Выбери ссылку, которую примет BotFather', 'Pick a link BotFather will accept'),
    askDone: L3("Havola https bilan boshlanadi", 'Ссылка начинается с https', 'The link starts with https'),
    rounds: [
      { opts: [{ k: 'noHttps', t: 'junior-it.uz' }, { k: 'ok', t: 'https://junior-it.uz' }, { k: 'uname', t: '@RobotKlubiUz_bot' }] },
      { opts: [{ k: 'ok', t: 'https://kodi.github.io/klub' }, { k: 'http', t: 'http://kodi.github.io/klub' }, { k: 'space', t: 'https://kodi.github.io/ klub' }] },
      { opts: [{ k: 'cmd', t: '/sayt' }, { k: 'typo', t: 'htps://robotklub.vercel.app' }, { k: 'ok', t: 'https://robotklub.vercel.app' }] }
    ],
    no: {
      noHttps: L3("BotFather qabul qilmadi: havola boshida https yo'q.", 'BotFather не принял: в начале ссылки нет https.', 'BotFather didn’t accept it: there’s no https at the start of the link.'),
      uname: L3("Unday emas: bu botning username'i, sayt manzili emas.", 'Не так: это имя пользователя бота, а не адрес сайта.', 'Not quite: that’s the bot’s username, not a website address.'),
      http: L3("Oz qoldi! Havola https bilan, ya'ni s harfi bilan boshlanishi kerak. Bu yerda s yo'q.", 'Почти! Ссылка должна начинаться с https, с буквой s. Здесь s нет.', 'Almost! The link must start with https, with an s. There’s no s here.'),
      space: L3("BotFather qabul qilmadi: havolada bo'sh joy bo'lmaydi.", 'BotFather не принял: в ссылке не бывает пробелов.', 'BotFather didn’t accept it: a link can’t have spaces.'),
      cmd: L3("Gap shunda: bu bot buyrug'i, sayt manzili emas.", 'Дело в том, что это команда бота, а не адрес сайта.', 'The thing is, that’s a bot command, not a website address.'),
      typo: L3("Harflarni bittalab o'qing: boshida bitta t harfi yetmayapti.", 'Прочитай по буквам: в начале не хватает одной буквы t.', 'Read it letter by letter: one t is missing at the start.')
    },
    right: [L3("To'g'ri! BotFather qabul qildi.", 'Верно! BotFather принял.', 'Right! BotFather accepted it.'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, endi to'g'ri havolani taniysiz!", 'Отлично, теперь ты узнаёшь правильную ссылку!', 'Great, now you can spot a correct link!')]
  },
  s4: {
    eyebrow: L3("O'z tugmangiz", 'Своя кнопка', 'Your own button'),
    say: [
      L3("Endi navbat sizga! Robot klubi botiga o'z saytingiz tugmasini qo'ying. BotFather'ga menyu tugmasini sozlash buyrug'ini yozing.",
        'Теперь твоя очередь! Поставь боту Робот-клуба кнопку со своим сайтом. Напиши BotFather команду настройки кнопки меню.',
        'Now it’s your turn! Give the Robot Club bot a button with your own website. Write BotFather the command to set up the menu button.'),
      L3("BotFather botni so'rayapti. Robot klubini tanlang.", 'BotFather спрашивает бота. Выбери Робот-клуб.', 'BotFather asks which bot. Pick the Robot Club.'),
      L3("Endi sayt manzilini yozing. Klub saytining manzili topshiriq ostida turibdi, uni harfma-harf yozing. Boshqa sayt yozsangiz ham bo'ladi, faqat boshi https bilan bo'lsin.",
        'Теперь напиши адрес сайта. Адрес сайта клуба написан под заданием, перепиши его буква в букву. Можно и другой сайт, только чтобы в начале было https.',
        'Now type the website address. The club site’s address is under the task; copy it letter by letter. You can use another site too, as long as it starts with https.'),
      L3("Zo'r! Endi tugmaga qisqa nom bering.", 'Отлично! Теперь дай кнопке короткое название.', 'Great! Now give the button a short title.'),
      L3("Tugma tayyor! Botda uni bosib ko'ring.", 'Кнопка готова! Нажми её в боте.', 'The button is ready! Tap it in your bot.')
    ],
    ask: [L3("Menyu tugmasini o'zgartiradigan buyruqni yozing", 'Напиши команду, которая меняет кнопку меню', 'Type the command that changes the menu button'), L3("Robot klubini tanlang", 'Выбери Робот-клуб', 'Pick the Robot Club'),
      L3("Sayt manzilini yozing", 'Напиши адрес сайта', 'Type the website address'), L3("Tugma nomini yozing", 'Напиши название кнопки', 'Type the button title'),
      L3("Botda tugmani bosing", 'Нажми кнопку в боте', 'Tap the button in the bot')],
    askDone: L3("Tugma saytingizni ochadi!", 'Кнопка открывает твой сайт!', 'The button opens your website!'),
    no: {
      cmd: L3("Bu boshqa buyruq. Bizga menyu tugmasini sozlaydigan buyruq kerak: set, menu, button so'zlari birga.", 'Это другая команда. Нужна команда настройки кнопки меню: слова set, menu, button вместе.', 'That’s another command. We need the one that sets up the menu button: the words set, menu, button together.'),
      pick: L3("Pastdagi tugmalardan Robot klubini tanlang.", 'Выбери Робот-клуб в кнопках ниже.', 'Pick the Robot Club from the buttons below.'),
      noHttps: L3("BotFather qabul qilmadi: havola https bilan boshlanishi kerak.", 'BotFather не принял: ссылка должна начинаться с https.', 'BotFather didn’t accept it: the link must start with https.'),
      http: L3("Oz qoldi! https kerak, s harfi bilan.", 'Почти! Нужно https, с буквой s.', 'Almost! It needs https, with an s.'),
      space: L3("BotFather qabul qilmadi: havolada bo'sh joy bo'lmaydi.", 'BotFather не принял: в ссылке не бывает пробелов.', 'BotFather didn’t accept it: a link can’t have spaces.'),
      noDot: L3("Bu sayt manziliga o'xshamaydi. Manzilda nuqta bo'ladi. Topshiriq ostidagi manzilga qarang.", 'Это не похоже на адрес сайта. В адресе есть точка. Посмотри на адрес под заданием.', 'That doesn’t look like a website address. An address has a dot. Look at the address under the task.'),
      titleUrl: L3("Bu havola. Endi esa tugma nomi kerak: bitta-ikkita so'z.", 'Это ссылка. А сейчас нужно название кнопки: одно-два слова.', 'That’s a link. Now we need the button title: a word or two.'),
      long: L3("Nom juda uzun, tugmaga sig'maydi. Qisqaroq yozing.", 'Название слишком длинное, на кнопке не поместится. Напиши короче.', 'The title is too long to fit on the button. Make it shorter.'),
      tap: L3("Tugma botingizda, yozish joyining chap tomonida.", 'Кнопка в твоём боте, слева от поля ввода.', 'The button is in your bot, to the left of the message field.')
    },
    hints: [
      L3("Buyruq qiya chiziq bilan boshlanadi.", 'Команда начинается с косой черты.', 'The command starts with a slash.'),
      L3("Qiya chiziq, keyin set, menu va button so'zlari, bo'sh joysiz.", 'Косая черта, потом слова set, menu и button без пробелов.', 'A slash, then the words set, menu and button with no spaces.'),
      L3("Aynan shunday yozing: " + sayHide('/setmenubutton'), 'Напиши ровно так: ' + sayHide('/setmenubutton'), 'Type exactly: ' + sayHide('/setmenubutton'))
    ],
    right: L3("Voy, botingizda o'z sayt tugmangiz bor! Sayt Telegram ichida ochildi.", 'Ура, у твоего бота своя кнопка-сайт! Сайт открылся внутри Telegram.', 'Wow, your bot has its own website button! The site opened inside Telegram.')
  },
  s5: {
    eyebrow: L3("Do'stingiz ko'zi bilan", 'Глазами друга', 'Through your friend’s eyes'),
    steps: [
      L3("Do'stingiz botni ochdi. Yozish joyining yonida Sayt tugmasi turibdi. Uni hamma ko'radi, nafaqat siz.",
        'Друг открыл бота. Рядом с полем ввода стоит кнопка Сайт. Её видят все, не только ты.',
        'Your friend opened the bot. Next to the message field is the Website button. Everyone sees it, not just you.'),
      L3("Do'stingiz bosdi: sayt pastdan ko'tarildi, Telegram'dan chiqmadi.",
        'Друг нажал: сайт поднялся снизу, а из Telegram он не вышел.',
        'Your friend tapped it: the site slid up from below, and they never left Telegram.'),
      L3("Yopish tugmasi bosilsa, yana chat. Buyruqlar ham ishlayveradi: qiya chiziq yozilsa, ro'yxat chiqadi.",
        'Нажал крестик, и снова чат. Команды тоже работают: если написать косую черту, появится список.',
        'Tap the close button, and you’re back in the chat. The commands still work: type a slash and the list appears.')
    ],
    help: [
      L3("Tugma yozish joyining chap tomonida.", 'Кнопка слева от поля ввода.', 'The button is left of the message field.'),
      L3("Sayt Telegram ichida, chat ustida ochiladi.", 'Сайт открывается внутри Telegram, поверх чата.', 'The site opens inside Telegram, over the chat.'),
      L3("Kitob ichidagi xaritaga o'xshaydi: ochasiz, qaraysiz, yopasiz va o'qishni davom ettirasiz.", 'Как карта-вкладыш в книге: раскрыл, посмотрел, сложил и читаешь дальше.', 'It’s like a fold-out map in a book: open it, look, fold it, keep reading.')
    ],
    ask: L3("Do'stingiz telefonini kuzating", 'Смотри в телефон друга', 'Watch your friend’s phone'),
    askDone: L3("Tugmani hamma ko'radi", 'Кнопку видят все', 'Everyone sees the button')
  },
  s6: {
    eyebrow: L3('Qaysi buyruq?', 'Какая команда?', 'Which command?'),
    say: L3("BotFather buyruqlarini eslaymiz. Qaysi biri kerak?", 'Вспомним команды BotFather. Какая нужна?', 'Let’s remember the BotFather commands. Which one do we need?'),
    ask: L3("Kerakli buyruqni tanlang", 'Выбери нужную команду', 'Pick the right command'),
    askDone: L3("Har bir ishga o'z buyrug'i", 'Каждому делу — своя команда', 'Each job has its own command'),
    rounds: [
      { q: L3("«Bu bot nima qila oladi?» matnini o'zgartirish", 'Поменять текст «Что умеет этот бот?»', 'Change the “What can this bot do?” text'), a: '/setdescription' },
      { q: L3("Yozish joyi yonidagi tugma saytni ochsin", 'Кнопка у поля ввода должна открывать сайт', 'The button by the message field should open the website'), a: '/setmenubutton' },
      { q: L3("Botning rasmini o'zgartirish", 'Поменять картинку бота', 'Change the bot’s picture'), a: '/setuserpic' }
    ],
    no: {
      '/setmenubutton': L3("Hechqisi yo'q! Bu buyruq menyu tugmasini sozlaydi.", 'Ничего страшного! Эта команда настраивает кнопку меню.', 'No worries! This command sets up the menu button.'),
      '/setdescription': L3("Unday emas: bu buyruq bot tavsifini o'zgartiradi.", 'Не так: эта команда меняет описание бота.', 'Not quite: this command changes the bot description.'),
      '/setuserpic': L3("Bu safar adashdingiz! Bu buyruq botning rasmini o'zgartiradi.", 'В этот раз мимо! Эта команда меняет картинку бота.', 'Missed this time! This command changes the bot’s picture.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, BotFather buyruqlarini yaxshi bilasiz!", 'Отлично, ты хорошо знаешь команды BotFather!', 'Great, you know the BotFather commands well!')]
  },
  s7: {
    eyebrow: L3('Nega chiqmadi?', 'Почему не вышло?', 'What went wrong?'),
    say: L3("Uchta bolada tugma ishlamadi. Dalilga qarang: nega?", 'У троих ребят кнопка не заработала. Посмотри на подсказку: почему?', 'Three kids’ buttons didn’t work. Look at the clue: why?'),
    ask: L3("Nega tugma ishlamadi?", 'Почему кнопка не заработала?', 'Why didn’t the button work?'),
    askDone: L3("Https, to'g'ri manzil, to'g'ri bot", 'Https, верный адрес, нужный бот', 'Https, the right address, the right bot'),
    rounds: [
      { kind: 'site', a: 'typo' },
      { kind: 'bot', a: 'bot' },
      { kind: 'chat', a: 'https' }
    ],
    no: {
      https: L3("Shoshilmang! BotFather nima deb javob berdi? Havola boshini tekshiring.", 'Не спеши! Что ответил BotFather? Проверь начало ссылки.', 'Not so fast! What did BotFather reply? Check the start of the link.'),
      typo: L3("Unday emas: tugma bor, sayt ochildi, lekin sahifa topilmadi. Manzilni harfma-harf o'qing.", 'Не так: кнопка есть, сайт открылся, но страница не найдена. Прочитай адрес по буквам.', 'Not quite: the button is there and opened, but the page wasn’t found. Read the address letter by letter.'),
      bot: L3("Gap shunda: BotFather hammasini qabul qildi. Qaysi bot tanlanganiga qarang.", 'Дело в том, что BotFather всё принял. Посмотри, какой бот выбран.', 'The thing is, BotFather accepted everything. Look at which bot was chosen.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, endi tugmani o'zingiz tuzata olasiz!", 'Отлично, теперь кнопку можно починить самостоятельно!', 'Great, now you can fix the button yourself!')]
  },
  s8: {
    eyebrow: L3("To'g'ri yoki yo'q", 'Верно или нет', 'True or false'),
    say: L3("Oxirgi tekshiruv. Har bir gap to'g'rimi?", 'Последняя проверка. Каждое утверждение верно?', 'Final check. Is each statement true?'),
    ask: L3("To'g'ri yoki noto'g'ri?", 'Верно или неверно?', 'True or false?'),
    askDone: L3("Sayt tugmasi — BotFather'da", 'Кнопка-сайт — в BotFather', 'The website button is set in BotFather'),
    rounds: [
      { q: L3("Sayt tugmasi BotFather'da sozlanadi", 'Кнопку-сайт настраивают в BotFather', 'The website button is set up in BotFather'), a: 't',
        no: L3("Aslida to'g'ri: tugmani BotFather'da, setmenubutton buyrug'i bilan sozladik.", 'На самом деле верно: кнопку мы настроили в BotFather командой setmenubutton.', 'Actually it’s true: we set up the button in BotFather with the setmenubutton command.') },
      { q: L3("Sayt Telegram'da ochilishi uchun uni qaytadan yozish kerak", 'Чтобы сайт открылся в Telegram, его надо переписать', 'To open a website in Telegram, you must rewrite it'), a: 'f',
        no: L3("Hechqisi yo'q! Sayt o'sha-o'sha. Biz faqat havola va nom yubordik, xolos.", 'Ничего страшного! Сайт тот же самый. Мы отправили только ссылку и название.', 'No worries! The website stays the same. We only sent a link and a title.') },
      { q: L3("Tugma havolasi https bilan boshlanadi", 'Ссылка кнопки начинается с https', 'The button link starts with https'), a: 't',
        no: L3("Aslida to'g'ri: https'siz havolani BotFather qabul qilmaydi.", 'На самом деле верно: ссылку без https BotFather не принимает.', 'Actually it’s true: BotFather doesn’t accept a link without https.') },
      { q: L3("Sayt tugmasini faqat bot egasi ko'radi", 'Кнопку-сайт видит только хозяин бота', 'Only the bot owner sees the website button'), a: 'f',
        no: L3("Unday emas: tugmani botning hamma foydalanuvchilari ko'radi, do'stingiz ham.", 'Не так: кнопку видят все пользователи бота, и твой друг тоже.', 'Not quite: all of the bot’s users see the button, your friend too.') }
    ],
    no: {
      t: L3("O'ylab ko'ring-chi: tugmani qayerda sozladik? Esingizda bo'lsa, BotFather'da.", 'Подумай: где мы настраивали кнопку? В BotFather.', 'Think about it: where did we set up the button? In BotFather.'),
      f: L3("Shoshilmang! Esingizdami, biz faqat havola va nom yubordik, xolos.", 'Не спеши! Вспомни: мы отправили только ссылку и название.', 'Not so fast! Remember: we only sent a link and a title.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r, sayt tugmasini butunlay tushundingiz!", 'Отлично, с кнопкой-сайтом всё ясно!', 'Great, you fully understand the website button!')]
  },
  e1: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { k: 'nocode', text: L3("Dars boshida men dasturchi kerak degan edim. Endi bilamiz: unday emas! Saytni qaytadan yozmadik, ilova ham qilmadik.",
        'В начале урока я сказал, что нужен программист. Теперь мы знаем: это не так! Сайт мы не переписывали и в приложение не превращали.',
        'At the start of the lesson I said we needed a programmer. Now we know that’s not true! We didn’t rewrite the site or turn it into an app.') },
      { k: 'cmd', text: L3("Faqat BotFather'ga setmenubutton buyrug'ini yozdik, botni tanladik, havola va nom yubordik.",
        'Мы просто написали BotFather команду setmenubutton, выбрали бота, отправили ссылку и название.',
        'We just wrote BotFather the setmenubutton command, picked the bot, and sent a link and a title.') },
      { k: 'https', text: L3("Esingizda bo'lsin: havola https bilan boshlanadi, manzil harfma-harf to'g'ri bo'lishi kerak.",
        'Помни: ссылка начинается с https, а адрес должен быть точным до буквы.',
        'Remember: the link starts with https, and the address must be right to the letter.') },
      { k: 'all', text: L3("Tugmani botning hamma obunachilari ko'radi. Keyingi darsda esa pastki menyu tugmalarini yasaymiz!",
        'Кнопку видят все подписчики бота. А на следующем уроке сделаем кнопки меню внизу!',
        'All the bot’s subscribers see the button. In the next lesson we’ll make menu buttons at the bottom!') }
    ],
    roles: {
      cmd: L3("BotFather: setmenubutton", 'BotFather: setmenubutton', 'BotFather: setmenubutton'),
      https: L3("Havola https bilan", 'Ссылка с https', 'A link with https'),
      all: L3("Tugmani hamma ko'radi", 'Кнопку видят все', 'Everyone sees the button')
    },
    ask: L3("Bugun nimani bilib oldik", 'Что мы сегодня узнали', 'What we learned today')
  }
};
