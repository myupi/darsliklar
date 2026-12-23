// Тексты урока 3, часть 2 «Свои команды» (15.12.2026). Решение — docs/resheniya-tg/urok-03/reshenie.md.
// Ответы Manybot в чате хозяина — по-английски, под ними перевод (tr; в английском уроке пустой). Manybot вживую не сверен.

const KODI_U = 'RobotKlubiUz_bot';
const KLUB = { name: L3('Robot klubi', 'Робот-клуб', 'Robot Club'), ini: 'RK', col: '#7B5CD6', pic: 'robot', uname: '@' + KODI_U };
const FRIEND = { name: L3('Robot klubi', 'Робот-клуб', 'Robot Club'), ini: 'RK', col: '#7B5CD6' };

const M = {
  owner: { text: L3("Congratulations! You subscribed to Robot klubi.\n\nUse /off to pause your subscription.", 'Congratulations! You subscribed to Робот-клуб.\n\nUse /off to pause your subscription.', 'Congratulations! You subscribed to Robot Club.\n\nUse /off to pause your subscription.'), tr: L3("Tabriklaymiz! Siz Robot klubi botiga obuna bo'ldingiz.", 'Поздравляем! Подписка на бота Робот-клуб оформлена.', '') },
  cmdMenu: { text: "You can create custom commands that your bot will reply to with predefined messages. Use the menu below to create new custom commands, change the look of the bot's menu or select a command to edit it.", tr: L3("Bu yerda o'z buyruqlaringizni yaratasiz: bot ularga tayyor javob beradi. Pastdagi tugmalar bilan yangi buyruq yaratish, bot menyusini sozlash yoki buyruqni tahrirlash mumkin.", 'Здесь ты создаёшь свои команды: бот отвечает на них готовыми сообщениями. Кнопками внизу можно создать команду, настроить меню бота или изменить команду.', '') },
  askName: { text: "Enter the command name. Please use only latin letters, numbers and '_'.\n\nSome examples:\n/website\n/pricelist\n/contacts", tr: L3("Buyruq nomini yozing. Faqat lotin harflari, raqam va pastki chiziq.", 'Напиши название команды. Только латинские буквы, цифры и подчёркивание.', '') },
  badName: { text: "Please use only latin letters, numbers and '_'.", tr: L3("Faqat lotin harflari, raqam va pastki chiziqdan foydalaning.", 'Используй только латинские буквы, цифры и подчёркивание.', '') },
  askReply: { text: "Bot can reply with one or more messages to a custom command. You can use text, pictures, videos or any other file type.\n\nSend everything that you want to add as a reply to this command and press 'Save'.", tr: L3("Bot buyruqqa bir yoki bir nechta xabar bilan javob beradi: matn, rasm, video yoki fayl. Javobni yuboring va Save tugmasini bosing.", 'Бот отвечает на команду одним или несколькими сообщениями: текст, картинка, видео или файл. Пришли ответ и нажми Save.', '') },
  askSave: { text: "You can continue attaching messages and files to your command.", tr: L3("Buyruqqa yana xabar yoki fayl qo'shish mumkin.", 'К команде можно добавить ещё сообщения или файлы.', '') },
  saved: { text: "Custom command {c} was successfully created.", tr: L3("Buyruq yaratildi.", 'Команда создана.', '') }
};
const PANEL = [{ k: 'post', label: 'Send New Post to Subscribers', tr: L3('Hammaga post', 'Пост всем', '') }, { k: 'cmds', label: 'Custom Commands', tr: L3("O'z buyruqlari", 'Свои команды', '') }, { k: 'form', label: 'Form Replies', tr: L3('Anketalar', 'Анкеты', '') }, { k: 'set', label: 'Settings', tr: L3('Sozlamalar', 'Настройки', '') }];
const SAVE_KB = [{ k: 'addq', label: 'Add Question', tr: L3("Savol qo'shish", 'Добавить вопрос', '') }, { k: 'rand', label: 'Enable Random-message Mode', tr: L3('Tasodifiy javob', 'Случайный ответ', '') }, { k: 'save', label: 'Save', tr: L3('Saqlash', 'Сохранить', '') }, { k: 'cancel', label: 'Cancel', tr: L3('Bekor qilish', 'Отмена', '') }];
const CMD_KB = [{ k: 'create', label: 'Create Command', tr: L3('Buyruq yaratish', 'Создать команду', '') }, { k: 'menu', label: 'Config. Main Menu', tr: L3('Pastki tugmalar', 'Кнопки внизу', '') }, { k: 'back', label: 'Go Back', tr: L3('Orqaga', 'Назад', '') }];

// Ответы бота Коди (их получает друг) и строки правил.
const NARX = L3("Kurs narxi: oyiga 300 000 so'm. Birinchi dars bepul!", 'Цена курса: 300 000 сумов в месяц. Первое занятие бесплатно!', 'Course price: 300,000 sum a month. The first class is free!');
const SAYT = L3("Ro'yxatdan o'tish sahifasi:", 'Страница записи:', 'Sign-up page:');
const SAYT_LINK = 'https://junior-it.uz';
const SHORT = {
  narx: L3("oyiga 300 000 so'm", '300 000 сумов в месяц', '300,000 sum a month'),
  manzil: L3('rasm: xarita', 'картинка: карта', 'picture: a map'),
  sayt: L3('havola', 'ссылка', 'a link'),
  robot: L3('rasm: robot', 'картинка: робот', 'picture: a robot')
};
const GALLERY = ['rocket', 'robot', 'gear'];

const UI = {
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3("O'z saytini ochadigan tugma", 'Кнопка, которая открывает свой сайт', 'A button that opens your own website'),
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
  gallery: L3('Galereya', 'Галерея', 'Gallery'),
  phName: L3('/buyruq', '/команда', '/command'),
  phReply: L3('Javob matni', 'Текст ответа', 'Reply text'),
  tText: L3('Matn', 'Текст', 'Text'),
  tPic: L3('Rasm', 'Картинка', 'Picture'),
  tLink: L3('Havola', 'Ссылка', 'Link'),
  oText: L3('Faqat matn', 'Только текст', 'Text only'),
  oPic: L3('Matn va rasm', 'Текст и картинка', 'Text and a picture'),
  oAll: L3('Matn, rasm va havola', 'Текст, картинка и ссылка', 'Text, a picture and a link'),
  why: L3('Nega javob bermadi?', 'Почему не ответил?', 'Why no reply?'),
  rTypo: L3("Buyruqda xato harf bor", 'В команде опечатка', 'There’s a typo in the command'),
  rSlash: L3("Qiya chiziq yo'q", 'Нет косой черты', 'The slash is missing'),
  rNone: L3("Bunday buyruq hali yaratilmagan", 'Такую команду ещё не создали', 'That command hasn’t been created yet')
};

const C = {
  h2: {
    eyebrow: L3('Kirish', 'Начало', 'Start'),
    say: [
      L3("Botimiz ulandi, endi unga javoblarni o'rgatamiz. Siz nima deb o'ylaysiz: konstruktor javobga nimalarni qo'ya oladi?",
        'Бот подключён, теперь научим его отвечать. Как думаешь: что конструктор может положить в ответ?',
        'Our bot is connected, so now we’ll teach it to reply. What do you think: what can a builder put in a reply?'),
      L3("Qiziq javob! Menimcha esa konstruktor faqat matn bilan javob bera oladi. Rasm va havola uchun dasturchi kerak. Shundaymi? Dars oxirida bilib olamiz.",
        'Интересный ответ! А мне кажется, конструктор умеет отвечать только текстом. Для картинок и ссылок нужен программист. Так ли это? Узнаем в конце урока.',
        'Interesting answer! I think a builder can only reply with text. For pictures and links you need a programmer. Is that true? We’ll find out at the end of the lesson.')
    ],
    ask: L3("Konstruktor javobga nima qo'ya oladi?", 'Что конструктор может положить в ответ?', 'What can a builder put in a reply?'),
    askDone: L3("Topishmoq: faqat matnmi?", 'Загадка: только текст?', 'Riddle: text only?')
  },
  s1: {
    eyebrow: L3('Yangi buyruq', 'Новая команда', 'A new command'),
    steps: [
      L3("Botimizni ochamiz, panelda Custom Commands tugmasini bosamiz. Keyin Create Command, ya'ni buyruq yaratish degani.",
        'Открываем бота, в панели жмём Custom Commands. Потом Create Command — создать команду.',
        'We open our bot and tap Custom Commands in the panel. Then Create Command.'),
      L3("Bot buyruq nomini so'rayapti. Qiya chiziq va so'z yozamiz: narx. Buyruqni yaratganda chiziqni unutsak, Manybot uni o'zi qo'yadi. Lekin botga yozganda chiziq shart: qiya chiziq, keyin narx. Chiziqsiz narx oddiy so'z, bot unga jim turadi.",
        'Бот спрашивает название команды. Пишем косую черту и слово: narx. Если при создании забыть черту, Manybot поставит её сам. Но когда пишут боту, черта обязательна: косая черта, потом narx. Без черты narx — обычное слово, и бот промолчит.',
        'The bot asks for the command name. We write a slash and a word: narx. If you forget the slash while creating it, Manybot adds it by itself. But when people write to the bot, the slash is a must: a slash, then narx. Without it, narx is just a word, and the bot stays silent.'),
      L3("Endi javobni yuboramiz: kurs narxi. Keyin Save tugmasini bosamiz. Saqlandi! O'ngdagi qoidalarga qarang: yangi qator paydo bo'ldi.",
        'Теперь отправляем ответ: цену курса. Потом жмём Save. Сохранено! Посмотри на правила справа: появилась новая строка.',
        'Now we send the reply: the course price. Then we tap Save. Saved! Look at the rules on the right: a new line appeared.'),
      L3("Do'stingiz narx buyrug'ini yozdi, bot darrov javob berdi. Bitta qoida hammaga ishlaydi.",
        'Друг написал команду narx, и бот сразу ответил. Одно правило работает для всех.',
        'Your friend sent the narx command, and the bot replied right away. One rule works for everyone.')
    ],
    help: [
      L3("Chapda siz botni o'rgatasiz, o'ngda qoidalar va do'stingiz chati.", 'Слева ты учишь бота, справа правила и чат друга.', 'On the left you teach the bot; on the right are the rules and your friend’s chat.'),
      L3("Tartib: Custom Commands, Create Command, nom, javob, Save.", 'Порядок: Custom Commands, Create Command, название, ответ, Save.', 'The order: Custom Commands, Create Command, name, reply, Save.'),
      L3("Avtomatik javob beruvchiga o'xshaydi: savolni bir marta yozib qo'yasiz, u har safar javob beradi.", 'Как автоответчик: один раз записал ответ, и он отвечает каждый раз.', 'It’s like an answering machine: you record the reply once, and it answers every time.')
    ],
    ask: L3("Ikkala tomonni kuzating", 'Смотри на обе стороны', 'Watch both sides'),
    askDone: L3("Buyruq va javob — yangi qoida", 'Команда и ответ — новое правило', 'A command plus a reply makes a new rule')
  },
  s2: {
    eyebrow: L3('Buyruq nomi', 'Название команды', 'The command name'),
    say: L3("Qaysi nomni bot qabul qiladi? Tanlang: u botga ketadi.",
      'Какое название примет бот? Выбери: оно уйдёт боту.',
      'Which name will the bot accept? Choose one: it goes to the bot.'),
    ask: L3("Bot qabul qiladigan nomni tanlang", 'Выбери название, которое примет бот', 'Pick a name the bot will accept'),
    askDone: L3("Lotin harflari, raqam, pastki chiziq, bo'sh joysiz", 'Латиница, цифры, подчёркивание, без пробелов', 'Latin letters, digits, underscores, no spaces'),
    rounds: [
      { opts: [{ k: 'space', t: '/kurs narxi' }, { k: 'ok', t: '/narx' }, { k: 'cyr', t: L3('/нарх', '/нарх', '/нарх') }] },
      { opts: [{ k: 'dash', t: '/dars-vaqti' }, { k: 'slash', t: 'dars vaqti' }, { k: 'ok', t: '/dars_vaqti' }] },
      { opts: [{ k: 'ok', t: '/ustoz' }, { k: 'apos', t: "/o'qituvchi" }, { k: 'space', t: '/ustoz kim' }] }
    ],
    no: {
      space: L3("Bot qabul qilmadi: nomda bo'sh joy bo'lmaydi. So'zlarni pastki chiziq bilan ulaymiz.", 'Бот не принял: в названии не бывает пробелов. Слова соединяют подчёркиванием.', 'The bot didn’t accept it: a name can’t have spaces. Join words with an underscore.'),
      cyr: L3("Unday emas: buyruq nomi faqat lotin harflari bilan yoziladi.", 'Не так: название команды пишется только латиницей.', 'Not quite: a command name uses Latin letters only.'),
      dash: L3("Gap shunda: chiziqcha bo'lmaydi, faqat pastki chiziq.", 'Дело в том, что дефис ставить нельзя, только подчёркивание.', 'The thing is, hyphens aren’t allowed, only underscores.'),
      slash: L3("Bot qabul qilmadi: nomda bo'sh joy bo'lmaydi. So'zlarni pastki chiziq bilan ulaymiz.", 'Бот не принял: в названии не бывает пробелов. Слова соединяют подчёркиванием.', 'The bot didn’t accept it: a name can’t have spaces. Join words with an underscore.'),
      apos: L3("Oz qoldi! Nomda apostrof bo'lmaydi. Faqat lotin harflari, raqam va pastki chiziq.", 'Почти! Апострофа в названии быть не может. Только латиница, цифры и подчёркивание.', 'Almost! A name can’t have an apostrophe. Only Latin letters, digits and underscores.')
    },
    right: [L3("To'g'ri! Bot qabul qildi.", 'Верно! Бот принял.', 'Right! The bot accepted it.'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, endi buyruq nomini to'g'ri yozasiz!", 'Отлично, теперь ты правильно называешь команды!', 'Great, now you can name commands correctly!')]
  },
  s3: {
    eyebrow: L3("O'z buyrug'ingiz", 'Своя команда', 'Your own command'),
    say: [
      L3("Endi navbat sizga! Botga jadval buyrug'ini o'rgating. Oldin panelda kerakli tugmani bosing.",
        'Теперь твоя очередь! Научи бота команде jadval. Сначала нажми нужную кнопку в панели.',
        'Now it’s your turn! Teach the bot the jadval command. First tap the right button in the panel.'),
      L3("Endi buyruq yaratish tugmasini bosing.",
        'Теперь нажми кнопку создания команды.',
        'Now tap the button to create a command.'),
      L3("Bot nom so'rayapti. Jadval buyrug'ini qiya chiziq bilan yozing va yuboring.",
        'Бот спрашивает название. Напиши команду jadval с косой чертой и отправь.',
        'The bot asks for a name. Type the jadval command with a slash and send it.'),
      L3("Zo'r! Endi javob yozing: darslar qachon bo'lishini ayting.",
        'Отлично! Теперь напиши ответ: скажи, когда бывают занятия.',
        'Great! Now write the reply: say when the classes are.'),
      L3("Javob tayyor. Oxirgi qadam: saqlash tugmasini bosing.",
        'Ответ готов. Последний шаг: нажми кнопку сохранения.',
        'The reply is ready. Last step: tap the save button.')
    ],
    ask: [L3("Jadval buyrug'i uchun panelda kerakli tugmani bosing", 'Для команды jadval нажми нужную кнопку в панели', 'For the jadval command, tap the right panel button'), L3("Buyruq yaratish tugmasini bosing", 'Нажми кнопку создания команды', 'Tap the create command button'),
      L3("Jadval buyrug'ini qiya chiziq bilan yozing", 'Напиши команду jadval с косой чертой', 'Type the jadval command with a slash'), L3("Darslar qachonligini yozing va yuboring", 'Напиши, когда занятия, и отправь', 'Type when the classes are and send it'), L3("Save tugmasini bosing", 'Нажми Save', 'Tap Save')],
    askDone: L3("Bot jadval buyrug'iga javob beradi!", 'Бот отвечает на jadval!', 'The bot answers jadval!'),
    no: {
      kb: L3("Hechqisi yo'q! Buyruqlar Custom Commands tugmasida.", 'Ничего страшного! Команды — в кнопке Custom Commands.', 'No worries! Commands live under Custom Commands.'),
      back: L3("Unday emas: bu tugma orqaga qaytaradi. Bizga buyruq yaratish kerak.", 'Не так: эта кнопка возвращает назад. Нам нужно создать команду.', 'Not quite: this button goes back. We need to create a command.'),
      format: L3("Bot qabul qilmadi: nomda faqat lotin harflari, raqam va pastki chiziq bo'ladi, bo'sh joy bo'lmaydi.", 'Бот не принял: в названии только латиница, цифры и подчёркивание, без пробелов.', 'The bot didn’t accept it: a name uses only Latin letters, digits and underscores, with no spaces.'),
      save: L3("Bu safar adashdingiz! Javob tayyor, endi Save tugmasi kerak.", 'В этот раз мимо! Ответ готов, теперь нужна кнопка Save.', 'Missed this time! The reply is ready, now you need the Save button.'),
      other: L3("Nom to'g'ri yozilgan, lekin vazifada jadval buyrug'i kerak. Shu so'zni yozing.", 'Название записано правильно, но в задаче нужна команда jadval. Напиши это слово.', 'The name is written correctly, but the task needs the jadval command. Type that word.'),
      short: L3("Javob juda qisqa. Do'stingiz darslar qachonligini bilmaydi. Kunlar va vaqtni yozing.", 'Ответ слишком короткий. Друг не поймёт, когда занятия. Напиши дни и время.', 'The reply is too short. Your friend won’t know when the classes are. Write the days and the time.')
    },
    hints: [
      L3("Nomni qiya chiziq bilan boshlang.", 'Начни название с косой черты.', 'Start the name with a slash.'),
      L3("Qiya chiziq, keyin jadval so'zi, bo'sh joysiz.", 'Косая черта, потом слово jadval, без пробелов.', 'A slash, then the word jadval, no spaces.'),
      L3("Aynan shunday yozing: " + sayHide('/jadval'), 'Напиши ровно так: ' + sayHide('/jadval'), 'Type exactly: ' + sayHide('/jadval'))
    ],
    right: L3("Voy, botingiz yangi buyruqni bildi! O'ngga qarang: do'stingiz jadval deb yozdi va sizning javobingizni oldi.", 'Ура, бот выучил новую команду! Посмотри направо: друг написал jadval и получил твой ответ.', 'Wow, your bot learned a new command! Look on the right: your friend sent jadval and got your reply.')
  },
  s4: {
    eyebrow: L3('Rasm va havola', 'Картинка и ссылка', 'Pictures and links'),
    steps: [
      L3("Javob faqat matn bo'lishi shart emas. Manzil buyrug'ini yaratamiz va javobga xarita rasmini yuboramiz.",
        'Ответ не обязан быть только текстом. Создаём команду manzil и в ответ отправляем картинку с картой.',
        'A reply doesn’t have to be just text. We create the manzil command and send a map picture as the reply.'),
      L3("Saqlandi! Do'stingiz manzil deb yozsa, bot xaritani yuboradi.",
        'Сохранено! Если друг напишет manzil, бот пришлёт карту.',
        'Saved! If your friend sends manzil, the bot sends the map.'),
      L3("Endi sayt buyrug'i. Javobga havola qo'yamiz. Havola, ya'ni sahifa manzili degani.",
        'Теперь команда sayt. В ответ кладём ссылку, то есть адрес страницы.',
        'Now the sayt command. We put a link in the reply, which is a page address.'),
      L3("Do'stingiz havolani bosib, ro'yxatdan o'tish sahifasini ochadi. Matn, rasm, havola: hammasi tugmalar bilan, kodsiz.",
        'Друг нажмёт на ссылку и откроет страницу записи. Текст, картинка, ссылка — всё кнопками, без кода.',
        'Your friend taps the link and opens the sign-up page. Text, pictures, links: all with buttons, no code.')
    ],
    help: [
      L3("Do'stingiz chatiga qarang: javob rasm va havola bo'lib keladi.", 'Смотри в чат друга: ответ приходит картинкой и ссылкой.', 'Look at your friend’s chat: replies come as a picture and a link.'),
      L3("Javob: matn, rasm yoki havola.", 'Ответ: текст, картинка или ссылка.', 'A reply: text, a picture or a link.'),
      L3("Do'stga xabar yozganga o'xshaydi: ba'zan so'z, ba'zan rasm, ba'zan havola yuborasiz.", 'Как переписка с другом: иногда пишешь слова, иногда шлёшь фото или ссылку.', 'It’s like chatting with a friend: sometimes you send words, sometimes a photo or a link.')
    ],
    ask: L3("Do'stingiz chatini kuzating", 'Смотри в чат друга', 'Watch your friend’s chat'),
    askDone: L3("Javob — matn, rasm yoki havola", 'Ответ — текст, картинка или ссылка', 'A reply can be text, a picture or a link')
  },
  s5: {
    eyebrow: L3('Qanday javob?', 'Какой ответ?', 'Which reply?'),
    say: L3("Har bir buyruqqa qanday javob mos? Matn, rasm yoki havola?",
      'Какой ответ подходит каждой команде? Текст, картинка или ссылка?',
      'Which reply suits each command? Text, a picture or a link?'),
    ask: L3("Mos javobni tanlang", 'Выбери подходящий ответ', 'Pick the right kind of reply'),
    askDone: L3("Har biriga o'z javobi", 'Каждой команде — свой ответ', 'Each command gets its own kind of reply'),
    rounds: [
      { q: L3("Robot musobaqasidan surat ko'rsatish", 'Показать фото с соревнований роботов', 'Show a photo from the robot contest'), a: 'pic' },
      { q: L3("Onlayn darsga kirish sahifasini berish", 'Дать страницу входа на онлайн-урок', 'Give the page to join the online class'), a: 'link' },
      { q: L3("Dars necha daqiqa davom etishini aytish", 'Сказать, сколько минут длится занятие', 'Say how many minutes a class lasts'), a: 'text' }
    ],
    no: {
      text: L3("Shoshilmang! Buni so'z bilan aytib bo'lmaydi. Ko'rsatish yoki ochish kerak.", 'Не спеши! Это словами не передать. Нужно показать или открыть.', 'Not so fast! You can’t say this in words. It needs to be shown or opened.'),
      pic: L3("Unday emas: rasm ko'rsatadi, lekin sahifani ochmaydi va vaqtni aytmaydi.", 'Не так: картинка показывает, но не открывает страницу и не называет время.', 'Not quite: a picture shows something, but it doesn’t open a page or tell the time.'),
      link: L3("Gap shunda: havola sahifani ochadi. Bu yerda boshqa javob kerak.", 'Дело в том, что ссылка открывает страницу. Здесь нужен другой ответ.', 'The thing is, a link opens a page. Here you need another kind of reply.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, javob turini to'g'ri tanlaysiz!", 'Отлично, ты правильно выбираешь вид ответа!', 'Great, you pick the right kind of reply!')]
  },
  s6: {
    eyebrow: L3('Rasm bilan javob', 'Ответ картинкой', 'A picture reply'),
    say: [
      L3("Endi rasm bilan javob beradigan buyruq yarating. Bot nom so'rayapti: robot buyrug'ini qiya chiziq bilan yozing.",
        'Теперь создай команду, которая отвечает картинкой. Бот спрашивает название: напиши команду robot с косой чертой.',
        'Now create a command that replies with a picture. The bot asks for a name: type the robot command with a slash.'),
      L3("Zo'r! Endi galereyadan klub robotining rasmini tanlang.",
        'Отлично! Теперь выбери в галерее картинку робота клуба.',
        'Great! Now pick the club robot’s picture from the gallery.'),
      L3("Rasm yuborildi. Endi saqlash tugmasini bosing.",
        'Картинка отправлена. Теперь нажми кнопку сохранения.',
        'The picture is sent. Now tap the save button.')
    ],
    ask: [L3("Robot buyrug'ini qiya chiziq bilan yozing", 'Напиши команду robot с косой чертой', 'Type the robot command with a slash'), L3("Galereyadan robot rasmini tanlang", 'Выбери в галерее картинку робота', 'Pick the robot picture from the gallery'), L3("Save tugmasini bosing", 'Нажми Save', 'Tap Save')],
    askDone: L3("Bot rasm bilan javob beradi!", 'Бот отвечает картинкой!', 'The bot replies with a picture!'),
    no: {
      format: L3("Bot qabul qilmadi: nomda faqat lotin harflari, raqam va pastki chiziq bo'ladi.", 'Бот не принял: в названии только латиница, цифры и подчёркивание.', 'The bot didn’t accept it: a name uses only Latin letters, digits and underscores.'),
      save: L3("Hechqisi yo'q! Rasm qo'shildi, endi Save tugmasi kerak.", 'Ничего страшного! Картинка добавлена, теперь нужна кнопка Save.', 'No worries! The picture is added, now you need the Save button.'),
      other: L3("Nom to'g'ri yozilgan, lekin vazifada robot buyrug'i kerak.", 'Название записано правильно, но в задаче нужна команда robot.', 'The name is written correctly, but the task needs the robot command.'),
      pic: L3("Oz qoldi! Rasm chiroyli, lekin bizga klub roboti kerak.", 'Почти! Картинка красивая, но нам нужен робот клуба.', 'Almost! The picture is nice, but we need the club robot.')
    },
    hints: [
      L3("Nomni qiya chiziq bilan boshlang.", 'Начни название с косой черты.', 'Start the name with a slash.'),
      L3("Qiya chiziq, keyin robot so'zi.", 'Косая черта, потом слово robot.', 'A slash, then the word robot.'),
      L3("Aynan shunday yozing: " + sayHide('/robot'), 'Напиши ровно так: ' + sayHide('/robot'), 'Type exactly: ' + sayHide('/robot'))
    ],
    right: L3("Ajoyib! Do'stingiz robot deb yozdi va rasmni oldi.", 'Отлично! Друг написал robot и получил картинку.', 'Great! Your friend sent robot and got the picture.')
  },
  s7: {
    eyebrow: L3('Nega jim?', 'Почему молчит?', 'Why silent?'),
    say: L3("Do'stingiz yozdi, bot esa jim. Qoidalarga va xabarga qarang: nega javob bermadi?",
      'Друг написал, а бот молчит. Посмотри на правила и сообщение: почему он не ответил?',
      'Your friend wrote, but the bot is silent. Look at the rules and the message: why didn’t it reply?'),
    ask: L3("Nega bot javob bermadi?", 'Почему бот не ответил?', 'Why didn’t the bot reply?'),
    askDone: L3("Bot faqat aniq buyruqqa javob beradi", 'Бот отвечает только на точную команду', 'The bot only answers the exact command'),
    rounds: [
      { msg: 'narx', rules: ['jadval', 'narx'], a: 'slash' },
      { msg: '/manzil', rules: ['jadval', 'narx'], a: 'none' },
      { msg: '/jadvl', rules: ['jadval', 'narx'], a: 'typo' }
    ],
    no: {
      typo: L3("Unday emas: harflarni bittalab solishtiring. Qoidadagi buyruq bilan bir xilmi?", 'Не так: сравни буквы по одной. Совпадает с командой в правилах?', 'Not quite: compare the letters one by one. Does it match the command in the rules?'),
      slash: L3("Bu safar adashdingiz! Xabar boshiga qarang. Qiya chiziq bormi?", 'В этот раз мимо! Посмотри на начало сообщения. Косая черта есть?', 'Missed this time! Look at the start of the message. Is there a slash?'),
      none: L3("Shoshilmang! Qoidalar ro'yxatini tekshiring. Bunday buyruq bormi?", 'Не спеши! Проверь список правил. Есть там такая команда?', 'Not so fast! Check the list of rules. Is that command there?')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, endi botni o'zingiz tuzata olasiz!", 'Отлично, теперь бота можно починить самостоятельно!', 'Great, now you can fix the bot yourself!')]
  },
  e2: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { k: 'all', text: L3("Dars boshidagi savolni eslaysizmi? Men konstruktor faqat matn bilan javob beradi degan edim. Endi bilamiz: unday emas. Matn, rasm va havola, hammasi tugmalar bilan, bitta ham kod yozmadik.",
        'Помнишь вопрос из начала урока? Я говорил, что конструктор отвечает только текстом. Теперь мы знаем: это не так. Текст, картинка и ссылка — всё кнопками, без единой строчки кода.',
        'Remember the question from the start of the lesson? I said a builder can only reply with text. Now we know that’s not true. Text, pictures and links, all with buttons and not a single line of code.') },
      { k: 'create', text: L3("Yo'li oddiy: Custom Commands, Create Command, nom, javob va Save.",
        'Путь простой: Custom Commands, Create Command, название, ответ и Save.',
        'The path is simple: Custom Commands, Create Command, a name, a reply and Save.') },
      { k: 'exact', text: L3("Esingizda bo'lsin: bot faqat aniq buyruqqa javob beradi. Harf adashsa yoki qiya chiziq bo'lmasa, jim turadi. Haqiqiy Manybot esa ba'zan bir necha daqiqa kechikadi: bot jim tursa, biroz kuting.",
        'Помни: бот отвечает только на точную команду. С опечаткой или без косой черты он молчит. А настоящий Manybot иногда опаздывает на несколько минут: если бот молчит, немного подожди.',
        'Remember: the bot only answers the exact command. With a typo or no slash, it stays silent. And the real Manybot is sometimes a few minutes late: if the bot is silent, wait a little.') },
      { k: 'next', text: L3("Keyingi darsda botga sayt ochadigan tugma va chiroyli menyu qo'shamiz!",
        'На следующем уроке добавим боту кнопку с сайтом и красивое меню!',
        'In the next lesson we’ll add a website button and a nice menu to the bot!') }
    ],
    roles: {
      create: L3("Create Command: nom va javob", 'Create Command: название и ответ', 'Create Command: a name and a reply'),
      all: L3("Javob — matn, rasm, havola", 'Ответ — текст, картинка, ссылка', 'A reply: text, a picture, a link'),
      exact: L3("Faqat aniq buyruqqa javob, ba'zan kechikib", 'Ответ только на точную команду, иногда с опозданием', 'Replies only to the exact command, sometimes late')
    },
    ask: L3("Bugun nimani bilib oldik", 'Что мы сегодня узнали', 'What we learned today')
  }
};
