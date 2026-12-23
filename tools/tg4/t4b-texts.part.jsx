// Тексты урока 4, часть 2 «Кнопки меню и ключевые слова» (15.12.2026). Решение — docs/resheniya-tg/urok-04/reshenie.md.
// Ответы Manybot в чате хозяина — по-английски, под ними перевод (tr; в английском уроке пустой). Сверка 15.12.2026 — docs/resheniya-tg/urok-04/reshenie.md.

const KODI_U = 'RobotKlubiUz_bot';
const KLUB = { name: L3('Robot klubi', 'Робот-клуб', 'Robot Club'), ini: 'RK', col: '#7B5CD6', pic: 'robot', uname: '@' + KODI_U };
const FRIEND = { name: L3('Robot klubi', 'Робот-клуб', 'Robot Club'), ini: 'RK', col: '#7B5CD6' };
const BTN_T = L3('Sayt', 'Сайт', 'Website');
const SITE = { url: 'https://junior-it.uz', name: L3('Robot klubi', 'Робот-клуб', 'Robot Club') };

const M = {
  owner: { text: L3("Congratulations! You subscribed to Robot klubi.\n\nUse /off to pause your subscription.", 'Congratulations! You subscribed to Робот-клуб.\n\nUse /off to pause your subscription.', 'Congratulations! You subscribed to Robot Club.\n\nUse /off to pause your subscription.'), tr: L3("Tabriklaymiz! Siz Robot klubi botiga obuna bo'ldingiz.", 'Поздравляем! Подписка на бота Робот-клуб оформлена.', '') },
  cmdMenu: { text: "You can create custom commands that your bot will reply to with predefined messages. Use the menu below to create new custom commands, change the look of the bot's menu or select a command to edit it.", tr: L3("Bu yerda o'z buyruqlaringizni yaratasiz: bot ularga tayyor javob beradi. Pastdagi tugmalar bilan yangi buyruq yaratish, bot menyusini sozlash yoki buyruqni tahrirlash mumkin.", 'Здесь ты создаёшь свои команды: бот отвечает на них готовыми сообщениями. Кнопками внизу можно создать команду, настроить меню бота или изменить команду.', '') },
  mainMenu: { text: "You can customize the user menu layout. Select an element to move, rename or delete it.", tr: L3("Bu yerda menyu tugmalarini sozlaysiz: tugmani tanlab, joyini, nomini o'zgartirish yoki o'chirish mumkin.", 'Здесь настраиваются кнопки меню: выбери кнопку, чтобы передвинуть, переименовать или удалить её.', '') },
  // Сверено вживую 16.12.2026: Custom Commands → Config. Main Menu → Add Menu Item → команда → название.
  pickCmd: { text: "Choose any available command to add it to the menu.", tr: L3("Menyuga qo'shish uchun tayyor buyruqni tanlang.", 'Выбери готовую команду, чтобы добавить её в меню.', '') },
  askItem: { text: "Provide a title for the new menu item.", tr: L3("Yangi menyu tugmasiga nom bering.", 'Придумай название для новой кнопки меню.', '') },
  itemSaved: { text: "Command was successfully added to the menu.", tr: L3("Buyruq menyuga qo'shildi. Obunachilar tugmani chat pastida ko'radi.", 'Команда добавлена в меню. Подписчики увидят кнопку внизу чата.', '') },
  // Send New Post to Subscribers — сверено вживую 16.12.2026 с отправкой: после текста поста бот молчит, после Send Post to Subscribers — «Great! Your post is on its way…», следом приходит сам пост.
  askPost: { text: "Let's start!\n\nYou can send one or more messages to your users including text, pictures, videos or any other file type.\n\nSend everything that you want to attach to this post. After that you can test how your post looks like and send it out to your users.", tr: L3("Boshladik! Obunachilarga matn, rasm, video yoki fayl yuborish mumkin. Postni yuboring, keyin uni tekshirib, hammaga jo'natasiz.", 'Начнём! Подписчикам можно отправить текст, картинки, видео или файлы. Пришли пост, потом проверишь его и отправишь всем.', '') },
  postSent: { text: "Great! Your post is on its way to your users.", tr: L3("Zo'r! Post obunachilarga yo'lga chiqdi.", 'Отлично! Пост уже летит подписчикам.', '') }
};
const PANEL = [{ k: 'post', label: 'Send New Post to Subscribers', tr: L3('Hammaga post', 'Пост всем', '') }, { k: 'cmds', label: 'Custom Commands', tr: L3("O'z buyruqlari", 'Свои команды', '') }, { k: 'form', label: 'Form Replies', tr: L3('Anketalar', 'Анкеты', '') }, { k: 'set', label: 'Settings', tr: L3('Sozlamalar', 'Настройки', '') }];
const CMD_KB = [{ k: 'create', label: 'Create Command', tr: L3('Buyruq yaratish', 'Создать команду', '') }, { k: 'menu', label: 'Config. Main Menu', tr: L3('Pastki tugmalar', 'Кнопки внизу', '') }, { k: 'back', label: 'Go Back', tr: L3('Orqaga', 'Назад', '') }];
const MENU_KB = [{ k: 'add', label: '+ Add Menu Item +', tr: L3("Tugma qo'shish", 'Добавить кнопку', '') }, { k: 'back', label: 'Go Back', tr: L3('Orqaga', 'Назад', '') }];
const CMD_PICK = [{ k: 'narx', label: '/narx' }, { k: 'jadval', label: '/jadval' }, { k: 'manzil', label: '/manzil' }];
const SEND_KB = [{ k: 'test', label: 'Test How Your Message Looks Like', tr: L3("Postni ko'rib chiqish", 'Посмотреть, как выглядит', '') }, { k: 'send', label: 'Send Post to Subscribers', tr: L3('Obunachilarga yuborish', 'Отправить подписчикам', '') }, { k: 'sched', label: 'Schedule Post', tr: L3('Keyinroq yuborish', 'Отправить позже', '') }, { k: 'cancel', label: 'Cancel Post', tr: L3('Bekor qilish', 'Отменить пост', '') }];

const NARX_B = L3('Narxlar', 'Цены', 'Prices');
const JADVAL_B = L3('Jadval', 'Расписание', 'Schedule');
const NARX = L3("Kurs narxi: oyiga 300 000 so'm. Birinchi dars bepul!", 'Цена курса: 300 000 сумов в месяц. Первое занятие бесплатно!', 'Course price: 300,000 sum a month. The first class is free!');
const JADVAL = L3("Darslar: dushanba, chorshanba, juma, soat 16:00.", 'Занятия: понедельник, среда, пятница, в 16:00.', 'Classes: Monday, Wednesday, Friday at 4 pm.');
const POST = L3("Shanba kuni klubda robotlar musobaqasi! Hammani taklif qilamiz.", 'В субботу в клубе соревнование роботов! Приглашаем всех.', 'A robot contest at the club on Saturday! Everyone is invited.');
const SHORT_NARX = L3("oyiga 300 000 so'm", '300 000 сумов в месяц', '300,000 sum a month');
const SHORT_JADVAL = L3('Dush, Chor, Juma 16:00', 'Пн, Ср, Пт 16:00', 'Mon, Wed, Fri 4 pm');
const SHORT_MANZIL = L3('Chilonzor, 9-mavze', 'Чиланзар, 9-й квартал', 'Chilonzor, block 9');

const UI = {
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  courseDone: L3("Telegram-bot kursi tugadi", 'Курс «Telegram-бот» пройден', 'The Telegram bot course is complete'),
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
  ownerV: L3('Siz — egasi', 'Ты — хозяин', 'You, the owner'),
  friendV: L3("Do'stingiz ko'radi", 'Видит друг', 'What your friend sees'),
  silent: L3("javob yo'q…", 'ответа нет…', 'no reply…'),
  notFound: L3('Sahifa topilmadi', 'Страница не найдена', 'Page not found'),
  siteName: L3('Robot klubi', 'Робот-клуб', 'Robot Club'),
  siteText: L3("10–14 yoshlilar uchun robototexnika", 'Робототехника для 10–14 лет', 'Robotics for ages 10 to 14'),
  siteOwn: L3('Mening saytim', 'Мой сайт', 'My website'),
  siteBtn: L3("Ro'yxatdan o'tish", 'Записаться', 'Sign up'),
  phBtn: L3('Tugma nomi', 'Название кнопки', 'Button title'),
  phPost: L3('Post matni', 'Текст поста', 'Post text'),
  gLearn: L3("Buyruqlarni yodlash kerak", 'Надо выучить команды', 'They must learn the commands'),
  gButtons: L3("Pastga tugmalar qo'yish kerak", 'Нужны кнопки внизу', 'Put buttons at the bottom'),
  gIdk: L3("Bilmayman", 'Не знаю', 'I don’t know'),
  oWord: L3("So'z chatga ketadi, bot javob beradi", 'Слово уйдёт в чат, бот ответит', 'The word goes to the chat, the bot replies'),
  oSite: L3("Sayt Telegram ichida ochiladi", 'Откроется сайт внутри Telegram', 'The website opens inside Telegram'),
  oCmd: L3("Buyruq ishlaydi, bot javob beradi", 'Сработает команда, бот ответит', 'The command works, the bot replies'),
  oReply: L3("Javob beradi", 'Ответит', 'Replies'),
  oSilent: L3("Jim turadi", 'Промолчит', 'Stays silent'),
  bf: 'BotFather',
  kons: L3('Konstruktor', 'Конструктор', 'Builder'),
  btnRule: L3('tugma', 'кнопка', 'button')
};

const C = {
  h2: {
    eyebrow: L3('Kirish', 'Начало', 'Start'),
    say: [
      L3("Do'stingiz narxni bilmoqchi, lekin buyruqni eslay olmadi. Botga narx deb yozdi, qiya chiziqsiz. Bot esa jim. Siz nima deb o'ylaysiz: unga qanday yordam beramiz?",
        'Друг хотел узнать цены, но не вспомнил команду. Написал боту narx, без косой черты. А бот молчит. Как думаешь: как ему помочь?',
        'Your friend wanted the prices but couldn’t remember the command. They wrote narx to the bot, with no slash. The bot is silent. What do you think: how can we help?'),
      L3("Qiziq fikr! Menimcha esa boshqa yo'li yo'q: o'quvchilar hamma buyruqlarni qiya chiziq bilan yodlab olishi kerak. Shundaymi? Dars oxirida bilamiz.",
        'Интересная мысль! А мне кажется, по-другому никак: ученики должны выучить все команды с косой чертой наизусть. Так ли это? Узнаем в конце урока.',
        'Interesting idea! I think there’s no other way: students have to learn all the commands with a slash by heart. Is that true? We’ll find out at the end of the lesson.')
    ],
    ask: L3("Do'stingizga qanday yordam beramiz?", 'Как помочь другу?', 'How can we help your friend?'),
    askDone: L3("Topishmoq: yodlash kerakmi?", 'Загадка: учить наизусть?', 'Riddle: learn by heart?')
  },
  s1: {
    eyebrow: L3('Menyu tugmasi', 'Кнопка меню', 'A menu button'),
    steps: [
      L3("Botimizda Custom Commands ichiga kirdik. Endi Config. Main Menu tugmasini bosamiz. Diqqat qiling: bu yozish joyi yonidagi Menyu tugmasi emas, chat pastidagi tugmalar. Keyin Add Menu Item tugmasi, ya'ni tugma qo'shish degani.",
        'Мы в боте, внутри Custom Commands. Жмём Config. Main Menu. Обрати внимание: это не кнопка «Меню» у поля ввода, а кнопки внизу чата. Потом Add Menu Item — добавить кнопку.',
        'We’re in our bot, inside Custom Commands. We tap Config. Main Menu. Notice: this isn’t the Menu button by the message field, it’s the buttons at the bottom of the chat. Then Add Menu Item, to add a button.'),
      L3("Manybot qaysi buyruq uchun tugma qilishni so'rayapti. O'tgan darsda yaratgan narx buyrug'ini tanlaymiz. Keyin tugma nomi: Narxlar. Saqlandi!",
        'Manybot спрашивает, для какой команды сделать кнопку. Выбираем команду narx, которую создали на прошлом уроке. Потом название кнопки: Цены. Сохранено!',
        'Manybot asks which command the button is for. We pick the narx command we made in the last lesson. Then the button title: Prices. Saved!'),
      L3("Do'stingiz chatiga qarang: pastda Narxlar tugmasi paydo bo'ldi. U tugmani bosdi va tugmadagi so'z chatga ketdi.",
        'Посмотри в чат друга: внизу появилась кнопка Цены. Друг нажал, и слово с кнопки ушло в чат.',
        'Look at your friend’s chat: a Prices button appeared at the bottom. They tapped it, and the word on the button went to the chat.'),
      L3("Bot shu so'zni tanidi va narx buyrug'ining javobini berdi. Bu so'z kalit so'z deyiladi. Hech narsa yodlash shart emas!",
        'Бот узнал это слово и дал ответ команды narx. Такое слово называют ключевым. Ничего учить наизусть не нужно!',
        'The bot recognized the word and gave the narx command’s reply. A word like that is called a keyword. No need to memorize anything!')
    ],
    help: [
      L3("Chapda siz botni sozlaysiz, o'ngda do'stingiz chati.", 'Слева ты настраиваешь бота, справа чат друга.', 'On the left you set up the bot; on the right is your friend’s chat.'),
      L3("Tugma tayyor buyruqqa ulanadi. Bosilsa, uning nomi chatga ketadi.", 'Кнопка привязана к готовой команде. По нажатию её название уходит в чат.', 'The button is linked to a ready command. When tapped, its title goes to the chat.'),
      L3("Liftdagi tugmalarga o'xshaydi: qavat raqamini yodlamaysiz, kerakli tugmani bosasiz.", 'Как кнопки в лифте: номер этажа не учишь, просто жмёшь нужную.', 'It’s like buttons in a lift: you don’t memorize floors, you just press the one you need.')
    ],
    ask: L3("Ikkala tomonni kuzating", 'Смотри на обе стороны', 'Watch both sides'),
    askDone: L3("Tugma — kalit so'zni yuboradi", 'Кнопка отправляет ключевое слово', 'A button sends a keyword')
  },
  s2: {
    eyebrow: L3('Nima bo\'ladi?', 'Что будет?', 'What happens?'),
    say: L3("Uch xil holat. Har birida nima bo'ladi?", 'Три разных случая. Что будет в каждом?', 'Three different cases. What happens in each?'),
    ask: L3("Nima bo'lishini tanlang", 'Выбери, что произойдёт', 'Choose what happens'),
    askDone: L3("Tugma, sayt tugmasi, buyruq — har xil", 'Кнопка, кнопка-сайт, команда — разные', 'A button, a website button, a command are different'),
    rounds: [
      { q: L3("Do'stingiz yozish joyi yonidagi Sayt tugmasini bosdi", 'Друг нажал кнопку Сайт у поля ввода', 'Your friend tapped the Website button by the message field'), a: 'site' },
      { q: L3("Do'stingiz o'zi qiya chiziq jadval deb yozdi", 'Друг сам написал косую черту jadval', 'Your friend typed slash jadval themselves'), a: 'cmd' },
      { q: L3("Do'stingiz pastdagi Narxlar tugmasini bosdi", 'Друг нажал внизу кнопку Цены', 'Your friend tapped the Prices button at the bottom'), a: 'word' }
    ],
    no: {
      word: L3("Unday emas: so'z faqat pastdagi tugma bosilganda ketadi.", 'Не так: слово уходит, когда жмут кнопку внизу.', 'Not quite: a word is sent when you tap a button at the bottom.'),
      site: L3("Gap shunda: sayt faqat sayt tugmasidan ochiladi, uni BotFather'da sozlagan edik.", 'Дело в том, что сайт открывает только кнопка-сайт, её мы ставили в BotFather.', 'The thing is, only the website button opens the site, and we set it up in BotFather.'),
      cmd: L3("Hechqisi yo'q! Qiya chiziq bilan yozilgan so'z buyruq bo'ladi.", 'Ничего страшного! Слово с косой чертой — это команда.', 'No worries! A word written with a slash is a command.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, tugmalarni bir-biridan ajratasiz!", 'Отлично, ты различаешь кнопки!', 'Great, you can tell the buttons apart!')]
  },
  s3: {
    eyebrow: L3("O'z tugmangiz", 'Своя кнопка', 'Your own button'),
    say: [
      L3("Endi navbat sizga! Menyuga Jadval tugmasini qo'shing. Biz Custom Commands ichidamiz, kerakli tugmani bosing.",
        'Теперь твоя очередь! Добавь в меню кнопку Расписание. Мы внутри Custom Commands, нажми нужную кнопку.',
        'Now it’s your turn! Add a Schedule button to the menu. We’re inside Custom Commands, tap the right button.'),
      L3("Endi menyuga tugma qo'shish tugmasini bosing.", 'Теперь нажми кнопку добавления кнопки в меню.', 'Now tap the button that adds a menu button.'),
      L3("Manybot buyruqni so'rayapti. Darslar jadvali qaysi buyruqda? Shuni tanlang.", 'Manybot спрашивает команду. В какой команде расписание занятий? Выбери её.', 'Manybot asks for a command. Which command has the class schedule? Pick it.'),
      L3("Zo'r! Endi tugma nomini yozing va yuboring.", 'Отлично! Теперь напиши название кнопки и отправь.', 'Great! Now type the button title and send it.')
    ],
    ask: [L3("Chat pastidagi tugmalar sozlamasini oching", 'Открой настройку кнопок внизу чата', 'Open the settings for the buttons at the bottom of the chat'), L3("Tugma qo'shishni bosing", 'Нажми добавление кнопки', 'Tap Add Menu Item'),
      L3("Jadval buyrug'ini tanlang", 'Выбери команду jadval', 'Pick the jadval command'), L3("Tugma nomini yozing: Jadval", 'Напиши название кнопки: Расписание', 'Type the button title: Schedule')],
    askDone: L3("Do'stingizda yangi tugma!", 'У друга новая кнопка!', 'Your friend has a new button!'),
    no: {
      kb: L3("Unday emas: chat pastidagi tugmalar Config. Main Menu ichida.", 'Не так: кнопки внизу чата — в Config. Main Menu.', 'Not quite: the buttons at the bottom of the chat are in Config. Main Menu.'),
      back: L3("Bu safar adashdingiz! Bu tugma orqaga qaytaradi.", 'В этот раз мимо! Эта кнопка возвращает назад.', 'Missed this time! This button goes back.'),
      narx: L3("Gap shunda: narx buyrug'i kurs narxini aytadi. Bizga darslar jadvali kerak.", 'Дело в том, что команда narx говорит цену курса. Нам нужно расписание занятий.', 'The thing is, the narx command tells the course price. We need the class schedule.'),
      manzil: L3("Unday emas: manzil buyrug'i klub qayerdaligini aytadi. Bizga darslar jadvali kerak.", 'Не так: команда manzil говорит, где клуб. Нам нужно расписание занятий.', 'Not quite: the manzil command tells where the club is. We need the class schedule.'),
      slash: L3("Tugma nomiga qiya chiziq kerak emas: bu do'stingiz ko'radigan yozuv. Oddiy so'z yozing.", 'Названию кнопки косая черта не нужна: это надпись, которую увидит друг. Напиши обычное слово.', 'A button title doesn’t need a slash: it’s the label your friend sees. Type an ordinary word.'),
      other: L3("Nom yozildi, lekin vazifada Jadval tugmasi kerak.", 'Название записано, но в задаче нужна кнопка Расписание.', 'You typed a title, but the task needs the Schedule button.')
    },
    hints: [
      L3("Tugma nomi oddiy so'z bo'ladi, qiya chiziqsiz.", 'Название кнопки — обычное слово, без косой черты.', 'A button title is an ordinary word, no slash.'),
      L3("Vazifadagi so'zni yozing.", 'Напиши слово из задачи.', 'Type the word from the task.'),
      L3("Aynan shunday yozing: " + sayHide('Jadval'), 'Напиши ровно так: ' + sayHide('Расписание'), 'Type exactly: ' + sayHide('Schedule'))
    ],
    right: L3("Voy! Do'stingiz pastda yangi tugmani ko'rdi, bosdi va jadval javobini oldi.", 'Ура! Друг увидел внизу новую кнопку, нажал и получил расписание.', 'Wow! Your friend saw the new button at the bottom, tapped it and got the schedule.')
  },
  s4: {
    eyebrow: L3('Post', 'Пост', 'A post'),
    steps: [
      L3("Botda START bosgan har bir odam obunachi bo'ladi. Bot ularning hammasiga bitta xabar yubora oladi. Bizga Send New Post to Subscribers kerak, ya'ni yangi post yuborish degani. Panelda shu tugmani bosamiz.",
        'Каждый, кто нажал START в боте, становится подписчиком. Бот может отправить им всем одно сообщение. В панели жмём Send New Post to Subscribers — отправить новый пост.',
        'Everyone who tapped START in the bot becomes a subscriber. The bot can send all of them one message. In the panel we tap Send New Post to Subscribers, which means send a new post.'),
      L3("Postni yozamiz: shanba kuni musobaqa. Manybot jim turadi, pastda tugmalar bor. Bizga Send Post to Subscribers kerak, ya'ni obunachilarga yuborish degani. Shu tugmani bosamiz.",
        'Пишем пост: в субботу соревнование. Manybot молчит, внизу кнопки. Жмём Send Post to Subscribers — отправить подписчикам.',
        'We write the post: a contest on Saturday. Manybot stays quiet, the buttons are below. We tap Send Post to Subscribers.'),
      L3("Do'stingiz chatiga qarang: u hech narsa yozmadi, xabar o'zi keldi. Buyruq so'raganda javob beradi, post esa o'zi boradi.",
        'Посмотри в чат друга: он ничего не писал, а сообщение пришло само. Команда отвечает, когда спросят, а пост приходит сам.',
        'Look at your friend’s chat: they didn’t write anything, and the message came by itself. A command replies when asked, but a post arrives on its own.')
    ],
    help: [
      L3("Chapda siz yuborasiz, o'ngda do'stingiz qabul qiladi.", 'Слева ты отправляешь, справа друг получает.', 'On the left you send; on the right your friend receives.'),
      L3("Post hamma obunachilarga birdaniga boradi.", 'Пост уходит всем подписчикам сразу.', 'A post goes to all subscribers at once.'),
      L3("Maktabdagi e'longa o'xshaydi: hamma bir vaqtda eshitadi.", 'Как объявление в школе: все слышат одновременно.', 'It’s like a school announcement: everyone hears it at the same time.')
    ],
    ask: L3("Do'stingiz chatini kuzating", 'Смотри в чат друга', 'Watch your friend’s chat'),
    askDone: L3("Post hamma obunachiga o'zi boradi", 'Пост сам приходит всем подписчикам', 'A post reaches every subscriber by itself')
  },
  s5: {
    eyebrow: L3("O'z postingiz", 'Свой пост', 'Your own post'),
    say: [
      L3("Endi o'zingiz obunachilarga post yuboring. Oldin panelda kerakli tugmani bosing.", 'Теперь твоя очередь отправить подписчикам пост. Сначала нажми нужную кнопку в панели.', 'Now send your subscribers a post yourself. First tap the right panel button.'),
      L3("Postni yozing: klubda qanday yangilik bor? Postni hamma obunachi o'qiydi, shuning uchun faqat klub haqida yozamiz: boshqa odamlar haqida yozmaymiz va begona havola qo'ymaymiz.", 'Напиши пост: какая новость в клубе? Пост читают все подписчики, поэтому пишем только про клуб: не пишем про других людей и не вставляем чужие ссылки.', 'Write the post: what’s new at the club? Every subscriber reads it, so we write only about the club: nothing about other people and no outside links.'),
      L3("Post tayyor. Endi obunachilarga yuborish tugmasini bosing.", 'Пост готов. Теперь нажми кнопку отправки подписчикам.', 'The post is ready. Now tap the button that sends it to subscribers.')
    ],
    ask: [L3("Hammaga post yozish uchun panelda kerakli tugmani bosing", 'Чтобы написать пост всем, нажми нужную кнопку в панели', 'To post to everyone, tap the right panel button'), L3("Postni yozing va yuboring", 'Напиши пост и отправь', 'Type the post and send it'),
      L3("Send Post to Subscribers tugmasini bosing", 'Нажми Send Post to Subscribers', 'Tap Send Post to Subscribers')],
    askDone: L3("Do'stingiz sizning postingizni oldi!", 'Друг получил твой пост!', 'Your friend got your post!'),
    no: {
      kb: L3("Gap shunda: hammaga xabar Send New Post to Subscribers orqali ketadi.", 'Дело в том, что сообщение всем уходит через Send New Post to Subscribers.', 'The thing is, a message to everyone goes through Send New Post to Subscribers.'),
      cancel: L3("Hechqisi yo'q! Bu tugma postni yubormaydi. Bizga obunachilarga yuborish kerak.", 'Ничего страшного! Эта кнопка пост не отправляет. Нам нужно отправить подписчикам.', 'No worries! This button doesn’t send the post. We need to send it to subscribers.'),
      short: L3("Juda qisqa. Yangilikni bir-ikki gap bilan yozing.", 'Слишком коротко. Напиши новость одним-двумя предложениями.', 'Too short. Write the news in a sentence or two.'),
      link: L3("To'xtang! Postda havola yoki username bor. Hammaga boradigan postga begona havola qo'ymaymiz.", 'Стоп! В посте ссылка или username. В пост для всех чужие ссылки не ставим.', 'Hold on! The post has a link or a username. We don’t put outside links in a post for everyone.'),
      phone: L3("To'xtang! Postda telefon raqami bor. Uni hamma ko'radi, shuning uchun raqamni olib tashlang.", 'Стоп! В посте номер телефона. Его увидят все, убери номер.', 'Hold on! The post has a phone number. Everyone would see it, so take the number out.')
    },
    right: L3("Ajoyib! Do'stingiz hech narsa yozmasdan sizning postingizni oldi.", 'Отлично! Друг получил твой пост, ничего не написав.', 'Great! Your friend got your post without writing anything.')
  },
  s6: {
    eyebrow: L3('Javob beradimi?', 'Ответит ли?', 'Will it reply?'),
    say: L3("Do'stingiz o'zi yozdi. Qoidalarga qarang: bot javob beradimi?", 'Друг написал сам. Посмотри на правила: бот ответит?', 'Your friend typed it themselves. Look at the rules: will the bot reply?'),
    ask: L3("Bot javob beradimi?", 'Бот ответит?', 'Will the bot reply?'),
    askDone: L3("Bot faqat aniq so'zga javob beradi", 'Бот отвечает только на точное слово', 'The bot only answers the exact word'),
    rounds: [
      { msg: NARX_B, a: 'reply' },
      { msg: L3('Narxlarr', 'Ценыы', 'Pricess'), a: 'silent' },
      { msg: L3('narxlar', 'цены', 'prices'), a: 'silent' },
      { msg: L3('Narx', 'Цена', 'Price'), a: 'silent' },
      { msg: '/manzil', a: 'reply' }
    ],
    no: {
      reply: L3("Unday emas: so'z qoidadagi bilan harfma-harf bir xil. Bot javob beradi.", 'Не так: слово совпадает с правилом до буквы. Бот ответит.', 'Not quite: the word matches the rule letter for letter. The bot replies.'),
      silent: L3("Bu safar adashdingiz! Harflarni solishtiring, katta yoki kichik harf ham muhim. Qoidada aynan shunday so'z bormi?", 'В этот раз мимо! Сравни буквы, большая или маленькая буква тоже важна. Есть в правилах ровно такое слово?', 'Missed this time! Compare the letters; capital or small matters too. Is that exact word in the rules?')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Отлично!', 'Great!'), L3("Ajoyib, kalit so'zlarni yaxshi tushundingiz!", 'Отлично, с ключевыми словами всё ясно!', 'Great, you understand keywords!')]
  },
  s7: {
    eyebrow: L3('Qayerda?', 'Где?', 'Where?'),
    say: L3("Butun kursni eslaymiz. Buni qayerda qilamiz: BotFather'dami yoki konstruktordami?", 'Вспомним весь курс. Где это делают: в BotFather или в конструкторе?', 'Let’s recall the whole course. Where do you do this: in BotFather or in the builder?'),
    ask: L3("Qayerda qilinadi?", 'Где это делают?', 'Where is it done?'),
    askDone: L3("BotFather — tashqi ko'rinish, konstruktor — javoblar", 'BotFather — внешний вид, конструктор — ответы', 'BotFather sets the look, the builder sets the replies'),
    rounds: [
      { q: L3("Yozish joyi yonidagi sayt tugmasi", 'Кнопка-сайт у поля ввода', 'The website button by the message field'), a: 'bf' },
      { q: L3("Pastdagi Narxlar tugmasi", 'Кнопка Цены внизу', 'The Prices button at the bottom'), a: 'kons' },
      { q: L3("Hamma obunachilarga post", 'Пост всем подписчикам', 'A post to all subscribers'), a: 'kons' },
      { q: L3("Menyu tugmasidagi buyruqlar ro'yxati", 'Список команд в кнопке «Меню»', 'The list of commands in the Menu button'), a: 'bf' }
    ],
    no: {
      bf: L3("Shoshilmang! Buni konstruktor qiladi. Konstruktorda javoblar, chat pastidagi tugmalar va postlar.", 'Не спеши! Это делает конструктор. В конструкторе — ответы, кнопки внизу чата и посты.', 'Not so fast! The builder does this. The builder has replies, the buttons at the bottom of the chat and posts.'),
      kons: L3("Unday emas: buni BotFather qiladi. U botning ko'rinishini sozlaydi: tavsif, rasm, Menyudagi buyruqlar va sayt tugmasi.", 'Не так: это делает BotFather. Он настраивает вид бота: описание, картинку, список команд в «Меню» и кнопку-сайт.', 'Not quite: BotFather does this. It sets up how the bot looks: description, picture, the command list in Menu and the website button.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Отлично!', 'Great!'), L3("Ajoyib, butun kursni eslab qoldingiz!", 'Отлично, ты помнишь весь курс!', 'Great, you remember the whole course!')]
  },
  e2: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { k: 'kb', text: L3("Dars boshida men buyruqlarni yodlash kerak degan edim. Endi bilamiz: unday emas! Pastdagi tugmani bosasiz, so'z o'zi ketadi. Hech narsani eslab qolish shart emas.",
        'В начале урока я сказал, что команды надо учить наизусть. Теперь мы знаем: это не так! Жмёшь кнопку внизу, и слово уходит само. Ничего не нужно помнить.',
        'At the start of the lesson I said you had to memorize the commands. Now we know that’s not true! You tap a button at the bottom, and the word is sent by itself. Nothing to remember.') },
      { k: 'word', text: L3("Bot kalit so'zga javob beradi, lekin faqat aniq so'zga.",
        'Бот отвечает на ключевое слово, но только на точное.',
        'The bot answers a keyword, but only the exact word.') },
      { k: 'post', text: L3("Post esa hamma obunachilarga o'zi boradi.",
        'А пост сам приходит всем подписчикам.',
        'And a post reaches all subscribers by itself.') },
      { k: 'all', text: L3("Qarang, o'quv telefonida botni to'liq yig'dik: tashqi ko'rinish, buyruqlar, sayt tugmasi, menyu va postlar. Hammasi kodsiz! Haqiqiy botni uyda kattalar bilan birga xuddi shunday yasaysiz. Telegram-bot kursi tugadi. Tabriklayman!",
        'Смотри, на учебном телефоне мы собрали бота целиком: внешний вид, команды, кнопка-сайт, меню и посты. И всё без кода! Настоящего бота ты так же сделаешь дома вместе со взрослым. Курс «Telegram-бот» пройден. Поздравляю!',
        'Look, on the practice phone we built the whole bot: the look, commands, the website button, the menu and posts. All without code! You’ll make a real bot the same way at home with an adult. The Telegram bot course is complete. Congratulations!') }
    ],
    roles: {
      kb: L3("Tugma so'zni yuboradi", 'Кнопка отправляет слово', 'A button sends a word'),
      word: L3("Faqat aniq kalit so'z", 'Только точное ключевое слово', 'Only the exact keyword'),
      post: L3("Post hammaga boradi", 'Пост уходит всем', 'A post goes to everyone')
    },
    ask: L3("Bugun nimani bilib oldik", 'Что мы сегодня узнали', 'What we learned today')
  }
};
