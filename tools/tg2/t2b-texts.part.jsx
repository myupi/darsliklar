// Тексты урока 2, часть 2 «Внешний вид бота» (15.12.2026). Решение — docs/resheniya-tg/urok-02/reshenie.md.
// Сообщения BotFather — по-английски, как в настоящем Telegram, под ними перевод (tr; в английском уроке пустой).

const FATHER = {
  name: 'BotFather', ini: 'BF', col: '#3390EC', verified: true, uname: '@BotFather',
  about: L3("Botlarni yaratadigan va boshqaradigan rasmiy bot.", 'Официальный бот, который создаёт ботов и управляет ими.', 'The official bot that creates and manages bots.')
};
const KODI_U = 'RobotKlubiUz_bot';
const KODI_DESC = L3("Robot klubi boti. Dars jadvali, kurs narxlari va klub manzilini aytaman. Boshlash uchun START tugmasini bosing!",
  'Бот Робот-клуба. Подскажу расписание, цены курсов и адрес клуба. Нажми START, чтобы начать!',
  'The Robot Club bot. I can tell you the class times, course prices and the club address. Tap START to begin!');
const KODI_ABOUT = L3("Robot klubi: 10–14 yoshlilar uchun robototexnika.", 'Робот-клуб: робототехника для 10–14 лет.', 'Robot Club: robotics for ages 10 to 14.');
const KODI_CMDS = [
  { k: 'jadval', cmd: '/jadval', desc: L3('Dars jadvali', 'Расписание', 'Class times') },
  { k: 'narx', cmd: '/narx', desc: L3('Kurs narxlari', 'Цены курсов', 'Course prices') },
  { k: 'manzil', cmd: '/manzil', desc: L3('Klub manzili', 'Адрес клуба', 'Club address') }
];
const CMDS_TEXT = L3('jadval - Dars jadvali\nnarx - Kurs narxlari\nmanzil - Klub manzili', 'jadval - Расписание\nnarx - Цены курсов\nmanzil - Адрес клуба', 'jadval - Class times\nnarx - Course prices\nmanzil - Club address');
// Бот Коди: пустой (только что из урока 3) и оформленный.
const BOT0 = { name: L3('Robot klubi', 'Робот-клуб', 'Robot Club'), ini: 'RK', col: '#7B5CD6', uname: '@' + KODI_U, desc: '' };
const BOT1 = Object.assign({}, BOT0, { pic: 'robot', desc: KODI_DESC, aboutText: KODI_ABOUT });

const F = {
  pick: { text: "Choose a bot to change {what}.", tr: L3("Qaysi botni o'zgartiramiz? Tanlang.", 'Какого бота меняем? Выбери.', '') },
  descAsk: { text: "OK. Send me the new description for the bot. People will see this description when they open a chat with your bot, in a block titled 'What can this bot do?'.",
    tr: L3("Botning yangi tavsifini yuboring. Uni odamlar bot bilan chatni ochganda «Bu bot nima qila oladi?» blokida ko'radi.", 'Пришли новое описание бота. Люди увидят его, когда откроют чат с ботом, в блоке «Что умеет этот бот?».', '') },
  descOk: { text: "Success! Description updated. /help", tr: L3("Tayyor! Tavsif yangilandi.", 'Готово! Описание обновлено.', '') },
  picAsk: { text: "OK. Send me the new profile photo for the bot.", tr: L3("Bot uchun yangi rasm yuboring.", 'Пришли новую картинку для бота.', '') },
  picOk: { text: "Success! Profile photo updated. /help", tr: L3("Tayyor! Rasm yangilandi.", 'Готово! Картинка обновлена.', '') },
  cmdAsk: { text: "OK. Send me a list of commands for your bot. Please use this format:\n\ncommand1 - Description\ncommand2 - Another description",
    tr: L3("Buyruqlar ro'yxatini yuboring. Shu ko'rinishda: buyruq, chiziqcha, tavsif.", 'Пришли список команд. В таком виде: команда, дефис, описание.', '') },
  cmdOk: { text: "Success! Command list updated. /help", tr: L3("Tayyor! Buyruqlar ro'yxati yangilandi.", 'Готово! Список команд обновлён.', '') },
  cmdBad: { text: "Sorry, the list of commands is invalid. Please use this format:\n\ncommand1 - Description",
    tr: L3("Ro'yxat noto'g'ri yozilgan. Shu ko'rinishda yozing: buyruq, chiziqcha, tavsif.", 'Список записан неверно. Пиши так: команда, дефис, описание.', '') }
};
const WHAT = { desc: 'description', pic: 'profile photo', cmd: 'the list of commands' };
// Картинки галереи (s5): рисунки из набора симулятора.
const GALLERY = ['rocket', 'robot', 'gear'];

const UI = {
  done: L3('Tayyor', 'Готово', 'Done'),
  finish: L3('Darsni tugatish', 'Завершить урок', 'Finish the lesson'),
  nextLesson: L3('Keyingi dars', 'Следующий урок', 'Next lesson'),
  next: L3('Konstruktor: botni ulaymiz', 'Конструктор: подключаем бота', 'A bot builder: connecting your bot'),
  botSub: L3('bot', 'бот', 'bot'),
  aboutT: L3('Bu bot nima qila oladi?', 'Что умеет этот бот?', 'What can this bot do?'),
  aboutL: L3('bot haqida', 'о боте', 'about'),
  unameL: L3('username', 'имя пользователя', 'username'),
  menuBtn: L3('Menyu', 'Меню', 'Menu'),
  msgPh: L3('Xabar', 'Сообщение', 'Message'),
  noMsgs: L3("Hali xabar yo'q", 'Сообщений пока нет', 'No messages yet'),
  searchRes: L3('Qidiruv natijalari', 'Результаты поиска', 'Search results'),
  phDesc: L3('Bot tavsifi', 'Описание бота', 'Bot description'),
  preview: L3("Botingiz chati", 'Чат твоего бота', 'Your bot’s chat'),
  gallery: L3('Galereya', 'Галерея', 'Gallery'),
  goal: L3('Vazifa', 'Задача', 'Task'),
  myBot: L3('Mening botim', 'Мой бот', 'My bot'),
  botA: L3('A bot', 'Бот A', 'Bot A'),
  botB: L3('B bot', 'Бот B', 'Bot B'),
  cmdChips: ['/setdescription', '/setabouttext', '/setuserpic', '/setcommands'],
  // QA 15.12.2026: перевод английского слова под кнопкой команды (в английском уроке пусто).
  cmdTr: { '/setdescription': L3('tavsif', 'описание', ''), '/setabouttext': L3('bot haqida', 'о боте', ''), '/setuserpic': L3('rasm', 'картинка', ''), '/setcommands': L3('buyruqlar', 'команды', '') }
};

const C = {
  h2: {
    eyebrow: L3('Kirish', 'Начало', 'Start'),
    say: [
      L3("Mana ikkita bot. Ikkalasi ham bir xil ishlaydi: jadval va narxlarni aytadi. Agar ularni birinchi marta ko'rsangiz, qaysi birida START tugmasini bosardingiz?",
        'Вот два бота. Оба работают одинаково: называют расписание и цены. Если видишь их впервые, в каком нажмёшь START?',
        'Here are two bots. Both work the same way: they tell you the class times and prices. If you saw them for the first time, which one would you tap START in?'),
      L3("Ko'pchilik shunday tanlaydi: rasmi va tavsifi bor botga ishonch ko'proq. Bizning botimiz esa hozir A botga o'xshaydi. Menimcha, uni chiroyli qilish uchun botni o'chirib, qaytadan yaratish kerak. Shundaymi? Dars oxirida bilib olamiz.",
        'Так выбирает большинство: боту с картинкой и описанием доверяют больше. А наш бот сейчас похож на бота A. Мне кажется, чтобы сделать его красивым, надо удалить бота и создать заново. Так ли это? Узнаем в конце урока.',
        'That’s how most people choose: a bot with a picture and a description feels more trustworthy. Our bot looks like bot A right now. I think to make it look nice, we have to delete the bot and create it again. Is that true? We’ll find out at the end of the lesson.')
    ],
    ask: L3("Qaysi botda START tugmasini bosardingiz?", 'В каком боте нажмёшь START?', 'Which bot would you tap START in?'),
    askDone: L3("Topishmoq: botni qaytadan yaratish kerakmi?", 'Загадка: нужно ли создавать бота заново?', 'Riddle: do we need to create the bot again?')
  },
  s1: {
    eyebrow: L3("Nima qayerda ko'rinadi", 'Что где видно', 'What shows where'),
    steps: [
      L3("Botning tashqi ko'rinishi to'rt qismdan iborat. Birinchisi tavsif. Tavsif, ya'ni bo'sh chatdagi «Bu bot nima qila oladi?» bloki degani. Odam START bosishdan oldin uni o'qiydi. Uni setdescription buyrug'i o'zgartiradi: description, ya'ni tavsif degani.",
        'Внешний вид бота — это четыре части. Первая — описание, то есть блок «Что умеет этот бот?» в пустом чате. Человек читает его до того, как нажмёт START. Его меняет команда setdescription: description значит «описание».',
        'A bot’s look has four parts. The first is the description, the “What can this bot do?” block in an empty chat. People read it before they tap START. The setdescription command changes it.'),
      L3("Ikkinchisi rasm. U chat tepasida, ism yonida turadi. Uni setuserpic o'zgartiradi: userpic, ya'ni profil rasmi degani.",
        'Вторая — картинка. Она стоит вверху чата, рядом с именем. Её меняет setuserpic: userpic значит «картинка профиля».',
        'The second is the picture. It sits at the top of the chat, next to the name. setuserpic changes it: userpic means profile picture.'),
      L3("Uchinchisi bot haqida qisqa matn. U bot profilida ko'rinadi. Uni setabouttext o'zgartiradi: about text, ya'ni bot haqida matn degani.",
        'Третья — короткий текст «о боте». Его видно в профиле бота. Его меняет setabouttext: about text значит «текст о боте».',
        'The third is a short “about” text. It shows on the bot’s profile. setabouttext changes it.'),
      L3("To'rtinchisi buyruqlar ro'yxati. Menyu tugmasini bossangiz, ochiladi. Uni setcommands o'zgartiradi: commands, ya'ni buyruqlar degani. To'rttala buyruq ham BotFather'da.",
        'Четвёртая — список команд. Он открывается кнопкой «Меню». Его меняет setcommands: commands значит «команды». Все четыре команды — у BotFather.',
        'The fourth is the list of commands. It opens with the Menu button. setcommands changes it. All four commands are in BotFather.')
    ],
    help: [
      L3("Telefonga qarang: Kodi gapirgan qism yonadi.", 'Смотри на телефон: загорается часть, о которой говорит Коди.', 'Look at the phone: the part Kodi talks about lights up.'),
      L3("Tavsif bo'sh chatda, rasm tepada, bot haqida matn profilda, buyruqlar esa Menyuda.", 'Описание — в пустом чате, картинка — вверху, «о боте» — в профиле, команды — в «Меню».', 'Description in the empty chat, picture at the top, about on the profile, commands in the Menu.'),
      L3("Do'kon vitrinasiga o'xshaydi: ichkariga kirishdan oldin vitrinaga qaraymiz.", 'Как витрина магазина: прежде чем зайти, смотрим на витрину.', 'It’s like a shop window: we look at it before we go in.')
    ],
    ask: L3("Telefonni kuzating", 'Смотри на телефон', 'Watch the phone'),
    askDone: L3("Tavsif, rasm, bot haqida, buyruqlar", 'Описание, картинка, «о боте», команды', 'Description, picture, about, commands')
  },
  s2: {
    eyebrow: L3('Qaysi buyruq?', 'Какая команда?', 'Which command?'),
    say: L3("Har bir vazifa uchun BotFather'ning qaysi buyrug'i kerak? Buyruqning inglizcha nomiga qarang, u ishini aytib turadi: description tavsif degani, userpic rasm, about bot haqida, commands esa buyruqlar.",
      'Какая команда BotFather нужна для каждой задачи? Посмотри на название: description значит описание, userpic — картинка, about — о боте, commands — команды.',
      'Which BotFather command do you need for each task? Look at the name: it says what it changes.'),
    ask: L3("Kerakli buyruqni tanlang", 'Выбери нужную команду', 'Pick the right command'),
    askDone: L3("Har bir qismga o'z buyrug'i", 'У каждой части своя команда', 'Each part has its own command'),
    rounds: [
      { q: L3("Botga robot rasmini qo'yish", 'Поставить боту картинку робота', 'Give the bot a robot picture'), a: '/setuserpic' },
      { q: L3("Bo'sh chatdagi «Bu bot nima qila oladi?» matnini yozish", 'Написать текст «Что умеет этот бот?» в пустом чате', 'Write the “What can this bot do?” text in the empty chat'), a: '/setdescription' },
      { q: L3("Menyuda jadval va narx buyruqlari chiqsin", 'Чтобы в «Меню» появились команды расписания и цен', 'Make the schedule and price commands appear in the Menu'), a: '/setcommands' },
      { q: L3("Profilda bot haqida qisqa matn chiqsin", 'Чтобы в профиле был короткий текст «о боте»', 'Show a short about text on the profile'), a: '/setabouttext' }
    ],
    no: {
      '/setdescription': L3("Unday emas: description, ya'ni tavsif degani. U bo'sh chatdagi blokni o'zgartiradi.", 'Не так: description — это описание. Оно меняет блок в пустом чате.', 'Not quite: description changes the block in the empty chat.'),
      '/setabouttext': L3("Gap shunda: about text, ya'ni profildagi bot haqida matn degani.", 'Дело в том, что about text — это текст «о боте» в профиле.', 'The thing is, about text is the about text on the profile.'),
      '/setuserpic': L3("Gap shunda: userpic, ya'ni rasm degani. U faqat rasmni almashtiradi.", 'Дело в том, что userpic — это картинка. Эта команда меняет только её.', 'The thing is, userpic is the picture. This command only changes that.'),
      '/setcommands': L3("Unday emas: commands, ya'ni buyruqlar degani. U Menyudagi ro'yxatni o'zgartiradi.", 'Не так: commands — это команды. Она меняет список в «Меню».', 'Not quite: commands changes the list in the Menu.')
    },
    right: [L3("To'g'ri!", 'Верно!', 'Right!'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Zo'r!", 'Отлично!', 'Great!'), L3("Ajoyib, endi buyruqlarni nomidan taniysiz!", 'Отлично, теперь ты узнаёшь команды по названию!', 'Great, now you can tell the commands by their names!')]
  },
  s3: {
    eyebrow: L3('Tavsif', 'Описание', 'Description'),
    steps: [
      L3("Tavsifni yozamiz. BotFather'ga setdescription buyrug'ini yuboramiz.",
        'Пишем описание. Отправляем BotFather команду setdescription.',
        'Let’s write the description. We send BotFather the setdescription command.'),
      L3("BotFather so'rayapti: qaysi bot? Sizda bir nechta bot bo'lishi mumkin. Tugma bilan o'zimiznikini tanlaymiz.",
        'BotFather спрашивает: какой бот? Ботов может быть несколько. Выбираем нашего кнопкой.',
        'BotFather asks: which bot? You might have several bots. We pick ours with a button.'),
      L3("Endi matnni yuboramiz. Qisqa va aniq: bot kim va nima qila oladi.",
        'Теперь отправляем текст. Коротко и ясно: кто этот бот и что он умеет.',
        'Now we send the text. Short and clear: who the bot is and what it can do.'),
      L3("Tayyor! O'ngdagi chatga qarang: bo'sh chatda endi tavsif turibdi. Bot o'sha bot, faqat ko'rinishi yangilandi.",
        'Готово! Посмотри на чат справа: в пустом чате теперь описание. Бот тот же, обновился только вид.',
        'Done! Look at the chat on the right: the empty chat now shows the description. It’s the same bot, only its look changed.')
    ],
    help: [
      L3("Chapda BotFather bilan suhbat, o'ngda botingiz chati.", 'Слева разговор с BotFather, справа чат твоего бота.', 'On the left is the chat with BotFather, on the right your bot’s chat.'),
      L3("Tartib: buyruq, bot tugmasi, matn, Success.", 'Порядок: команда, кнопка бота, текст, Success.', 'The order: command, bot button, text, Success.'),
      L3("Do'kon eshigidagi yozuvga o'xshaydi: kirmasdan oldin nima borligini bilib olasiz.", 'Как табличка на двери магазина: ещё не зашёл, а уже знаешь, что там есть.', 'It’s like a sign on a shop door: you know what’s inside before you go in.')
    ],
    ask: L3("Ikkala chatni kuzating", 'Смотри на оба чата', 'Watch both chats'),
    askDone: L3("setdescription — tavsif", 'setdescription — описание', 'setdescription is the description')
  },
  s4: {
    eyebrow: L3("O'z tavsifingiz", 'Своё описание', 'Your own description'),
    say: L3("Endi navbat sizga! O'z botingizga tavsif yozing: bir-ikki gap, bot kim va nima qila oladi. Tavsifni hamma o'qiydi, shuning uchun unda ismingiz, maktabingiz va telefoningiz bo'lmaydi. Yozib, yuboring, o'ngda natijani ko'rasiz.",
      'Теперь твоя очередь! Напиши описание своего бота: одно-два предложения о том, кто он и что умеет. Описание читают все, поэтому в нём нет твоего имени, школы и телефона. Напиши, отправь, и справа увидишь результат.',
      'Now it’s your turn! Write a description for your bot: one or two sentences about who it is and what it can do. Everyone reads the description, so it has no name, school or phone number of yours. Type it, send it, and you’ll see the result on the right.'),
    ask: L3("Bir-ikki gap yozing: bot kim va nima qila oladi", 'Одно-два предложения: кто бот и что умеет', 'One or two sentences: who the bot is and what it can do'),
    askDone: L3("Botingizning tavsifi tayyor!", 'Описание твоего бота готово!', 'Your bot’s description is ready!'),
    no: {
      phone: L3("To'xtang! Tavsifni hamma o'qiydi, unda telefon raqami bo'lmaydi. Raqamni olib tashlang.", 'Стоп! Описание читают все, номера телефона в нём быть не должно. Убери номер.', 'Hold on! Everyone reads the description, so it can’t have a phone number. Take the number out.'),
      link: L3("To'xtang! Tavsifda havola yoki username bor. Bu yerda ular kerak emas: bot kim va nima qilishini so'z bilan yozing.", 'Стоп! В описании ссылка или username. Здесь они не нужны: напиши словами, кто бот и что он делает.', 'Hold on! The description has a link or a username. They aren’t needed here: say in words who the bot is and what it does.'),
      short: L3("Bu juda qisqa. Odam bot nima qilishini tushunmaydi. Kamida bitta to'liq gap yozing: bot kim va nima qiladi.", 'Слишком коротко. Человек не поймёт, что делает бот. Напиши хотя бы одно полное предложение: кто бот и что он делает.', 'That’s too short. People won’t understand what the bot does. Write at least one full sentence: who the bot is and what it does.')
    },
    hints: [
      L3("Tavsif savolga javob beradi: bu bot nima qila oladi?", 'Описание отвечает на вопрос: что умеет этот бот?', 'The description answers a question: what can this bot do?'),
      L3("Ikkita narsani ayting: bot kim va qanday yordam beradi.", 'Скажи две вещи: кто этот бот и чем он поможет.', 'Say two things: who the bot is and how it helps.'),
      L3("Shu ko'rinishda yozing: «Men … boti. … aytaman.» Masalan: «Men viktorina boti. Har kuni savol beraman.» O'zingiznikini yozing.", 'Пиши так: «Я бот … . Я подскажу … .» Например: «Я бот-викторина. Каждый день задаю вопрос.» Напиши своё.', 'Write it like this: “I’m a … bot. I can tell you … .” For example: “I’m a quiz bot. I ask a question every day.” Write your own.')
    ],
    right: L3("Zo'r tavsif! O'ngga qarang: endi har kim botingiz nima qilishini START bosmasdan oldin biladi.", 'Отличное описание! Посмотри направо: теперь каждый знает, что делает твой бот, ещё до START.', 'Great description! Look on the right: now everyone knows what your bot does before tapping START.')
  },
  s5: {
    eyebrow: L3('Rasm', 'Картинка', 'Picture'),
    say: [
      L3("Endi botimizga rasm qo'yamiz. Oldin BotFather'ga kerakli buyruqni yuboring. Rasm qaysi buyruq bilan o'zgaradi?",
        'Теперь поставим боту картинку. Сначала отправь BotFather нужную команду. Какая команда меняет картинку?',
        'Now let’s give our bot a picture. First send BotFather the right command. Which command changes the picture?'),
      L3("To'g'ri! Endi BotFather qaysi bot ekanini so'rayapti. Tugmani bosing.",
        'Верно! Теперь BotFather спрашивает, какой бот. Нажми кнопку.',
        'Right! Now BotFather asks which bot. Tap the button.'),
      L3("Endi galereyadan klubimizga mos rasmni tanlang. Bizda robot klubi bor.",
        'Теперь выбери в галерее картинку, которая подходит клубу. У нас ведь Робот-клуб.',
        'Now pick a picture from the gallery that suits our club. It’s a Robot Club, after all.')
    ],
    ask: [L3("Rasm uchun buyruqni yuboring", 'Отправь команду для картинки', 'Send the command for the picture'), L3("Bot tugmasini bosing", 'Нажми кнопку бота', 'Tap the bot button'), L3("Galereyadan rasm tanlang", 'Выбери картинку в галерее', 'Pick a picture from the gallery')],
    askDone: L3("setuserpic — rasm", 'setuserpic — картинка', 'setuserpic is the picture'),
    no: {
      cmd: L3("Bu safar adashdingiz! Bu buyruq rasmni emas, boshqa qismni o'zgartiradi. Userpic, ya'ni rasm degani. Shu so'zni qidiring.", 'В этот раз мимо! Эта команда меняет не картинку, а другую часть. Ищи слово userpic, то есть картинка.', 'Missed this time! This command changes another part, not the picture. Look for the word userpic.'),
      pic: L3("Oz qoldi! Rasm chiroyli, lekin klubimiz robotlar haqida. Robot rasmini tanlang.", 'Почти! Картинка красивая, но наш клуб про роботов. Выбери робота.', 'Almost! The picture is nice, but our club is about robots. Pick the robot.')
    },
    hints: [
      L3("Buyruq nomida pic qismi bor: inglizcha qisqa qilib rasm shunday deyiladi.", 'В названии команды есть pic: так по-английски коротко называют картинку.', 'The command’s name has pic in it: that’s short for picture.'),
      L3("Rasm inglizcha userpic deyiladi.", 'Картинка профиля по-английски — userpic.', 'A profile picture is called a userpic.'),
      L3("setuserpic tugmasini bosing.", 'Нажми setuserpic.', 'Tap setuserpic.')
    ],
    right: L3("Voy, botimizda endi robot rasmi bor! Tepaga qarang: chat sarlavhasida ham rasm o'zgardi.", 'Ура, у нашего бота теперь картинка робота! Посмотри наверх: в шапке чата она тоже поменялась.', 'Wow, our bot has a robot picture now! Look at the top: it changed in the chat header too.')
  },
  s6: {
    eyebrow: L3("Buyruqlar ro'yxati", 'Список команд', 'The list of commands'),
    steps: [
      L3("Oxirgi qism: buyruqlar ro'yxati. BotFather'ga setcommands buyrug'ini yuboramiz va botni tanlaymiz.",
        'Последняя часть: список команд. Отправляем BotFather команду setcommands и выбираем бота.',
        'The last part: the list of commands. We send BotFather the setcommands command and pick the bot.'),
      L3("BotFather ko'rinishni aytdi: buyruq, chiziqcha, keyin tavsif. Har bir buyruq alohida qatorda. Diqqat qiling: buyruq oldida qiya chiziq yo'q. Uni Menyuda BotFather o'zi qo'yadi. Buyruq so'zi esa bo'sh joysiz yoziladi.",
        'BotFather сказал, как писать: команда, дефис, потом описание. Каждая команда — на своей строке. Обрати внимание: косой черты перед командой нет. В «Меню» BotFather поставит её сам. А сама команда пишется без пробелов.',
        'BotFather told us the format: command, hyphen, then the description. Each command on its own line. Notice: there’s no slash before the command. BotFather adds it in the Menu by itself. And the command word has no spaces.'),
      L3("Uchta buyruqni yuboramiz: jadval, narx va manzil.",
        'Отправляем три команды: jadval, narx и manzil.',
        'We send three commands: jadval, narx and manzil.'),
      L3("Tayyor! O'ngda Menyu tugmasi paydo bo'ldi. Uni bossangiz, uchala buyruq tavsifi bilan chiqadi.",
        'Готово! Справа появилась кнопка «Меню». Нажмёшь — и выйдут все три команды с описаниями.',
        'Done! A Menu button appeared on the right. Tap it, and all three commands show up with their descriptions.')
    ],
    help: [
      L3("Chapda BotFather, o'ngda botingiz. Menyuga qarang.", 'Слева BotFather, справа твой бот. Смотри на «Меню».', 'BotFather on the left, your bot on the right. Watch the Menu.'),
      L3("Qator ko'rinishi: buyruq, chiziqcha, tavsif.", 'Вид строки: команда, дефис, описание.', 'The line format: command, hyphen, description.'),
      L3("Restorandagi menyuga o'xshaydi: taom nomi va yonida qisqa izoh.", 'Как меню в ресторане: название блюда и рядом короткое пояснение.', 'It’s like a restaurant menu: the dish name with a short note next to it.')
    ],
    ask: L3("Ikkala chatni kuzating", 'Смотри на оба чата', 'Watch both chats'),
    askDone: L3("setcommands — Menyu", 'setcommands — «Меню»', 'setcommands is the Menu')
  },
  s7: {
    eyebrow: L3('Qaysi qator?', 'Какая строка?', 'Which line?'),
    say: L3("Qaysi qatorni BotFather qabul qiladi? Tanlang: u BotFather'ga ketadi.",
      'Какую строку примет BotFather? Выбери: она уйдёт BotFather.',
      'Which line will BotFather accept? Choose one: it goes to BotFather.'),
    ask: L3("BotFather qabul qiladigan qatorni tanlang", 'Выбери строку, которую примет BotFather', 'Pick the line BotFather will accept'),
    askDone: L3("buyruq - tavsif", 'команда - описание', 'command - description'),
    rounds: [
      { opts: [{ k: 'nodash', t: L3('jadval Dars jadvali', 'jadval Расписание', 'jadval Class times') }, { k: 'ok', t: L3('jadval - Dars jadvali', 'jadval - Расписание', 'jadval - Class times') }, { k: 'swap', t: L3('Dars jadvali - jadval', 'Расписание - jadval', 'Class times - jadval') }] },
      { opts: [{ k: 'space', t: L3('kurs narxi - Narxlar', 'kurs narxi - Цены', 'kurs narxi - Prices') }, { k: 'empty', t: 'narx - ' }, { k: 'ok', t: L3('narx - Kurs narxlari', 'narx - Цены курсов', 'narx - Course prices') }] },
      { opts: [{ k: 'ok', t: L3('ustoz - Ustozlar haqida', 'ustoz - Об учителях', 'ustoz - About the teachers') }, { k: 'apos', t: L3("o'qituvchi - Ustozlar", "o'qituvchi - Учителя", "o'qituvchi - Teachers") }, { k: 'colon', t: L3('ustoz: Ustozlar haqida', 'ustoz: Об учителях', 'ustoz: About the teachers') }] }
    ],
    no: {
      nodash: L3("BotFather qabul qilmadi: buyruq va tavsif o'rtasida chiziqcha yo'q.", 'BotFather не принял: между командой и описанием нет дефиса.', 'BotFather didn’t accept it: there’s no hyphen between the command and the description.'),
      swap: L3("Shoshilmang! Oldin buyruq, keyin tavsif. Bu yerda ular almashib qolgan.", 'Не спеши! Сначала команда, потом описание. Здесь они поменялись местами.', 'Not so fast! The command comes first, then the description. Here they’re swapped.'),
      space: L3("Unday emas: buyruq so'zida bo'sh joy bo'lmaydi. Bitta so'z yoki pastki chiziq.", 'Не так: в команде не бывает пробелов. Одно слово или подчёркивание.', 'Not quite: a command can’t have spaces. One word, or an underscore.'),
      empty: L3("Gap shunda: chiziqchadan keyin tavsif yo'q. Menyuda buyruq yonida nima yoziladi?", 'Дело в том, что после дефиса нет описания. Что тогда написать в «Меню» рядом с командой?', 'The thing is, there’s no description after the hyphen. What would the Menu show next to the command?'),
      apos: L3("Oz qoldi! Buyruqda faqat lotin harflari, raqam va pastki chiziq bo'ladi. Apostrof bo'lmaydi.", 'Почти! В команде только латинские буквы, цифры и подчёркивание. Апострофа быть не может.', 'Almost! A command has only Latin letters, digits and underscores. No apostrophes.'),
      colon: L3("Oz qoldi! Ikki nuqta emas, chiziqcha kerak.", 'Почти! Нужно не двоеточие, а дефис.', 'Almost! You need a hyphen, not a colon.')
    },
    right: [L3("To'g'ri! BotFather qabul qildi.", 'Верно! BotFather принял.', 'Right! BotFather accepted it.'), L3("Barakalla!", 'Молодец!', 'Well done!'), L3("Ajoyib, endi buyruqlar ro'yxatini to'g'ri yozasiz!", 'Отлично, теперь ты правильно пишешь список команд!', 'Great, now you can write a command list correctly!')]
  },
  e2: {
    eyebrow: L3('Xulosa', 'Вывод', 'Summary'),
    say: [
      { k: 'same', text: L3("Dars boshidagi savolni eslaysizmi? Men chiroyli qilish uchun botni qaytadan yaratish kerak degan edim. Endi bilamiz: unday emas. Bot o'sha bot, username va token ham o'sha. Hammasini BotFather buyruqlari o'zgartirdi.",
        'Помнишь вопрос из начала урока? Я говорил, что для красоты бота надо создать заново. Теперь мы знаем: это не так. Бот тот же, username и токен те же. Всё поменяли команды BotFather.',
        'Remember the question from the start of the lesson? I said we had to create the bot again to make it look nice. Now we know that’s not true. It’s the same bot, with the same username and token. BotFather’s commands changed everything.') },
      { k: 'desc', text: L3("Tavsif va bot haqida matn odamga bot nima qilishini aytadi.",
        'Описание и текст «о боте» говорят человеку, что делает бот.',
        'The description and the about text tell people what the bot does.') },
      { k: 'pic', text: L3("Rasm botni boshqalardan ajratib turadi, Menyu esa buyruqlarni eslab qolishga yordam beradi.",
        'Картинка отличает бота от других, а «Меню» помогает не запоминать команды.',
        'The picture makes the bot stand out, and the Menu means nobody has to remember the commands.') },
      { k: 'cmd', text: L3("Lekin botimiz hali buyruqlarga javob bermaydi. Keyingi darsda konstruktor yordamida unga javoblarni o'rgatamiz!",
        'Но наш бот пока не отвечает на команды. На следующем уроке научим его отвечать с помощью конструктора!',
        'But our bot doesn’t answer the commands yet. In the next lesson we’ll teach it to answer using a bot builder!') }
    ],
    roles: {
      desc: L3("setdescription — tavsif", 'setdescription — описание', 'setdescription: the description'),
      about: L3("setabouttext — bot haqida", 'setabouttext — «о боте»', 'setabouttext: the about text'),
      pic: L3("setuserpic — rasm", 'setuserpic — картинка', 'setuserpic: the picture'),
      cmd: L3("setcommands — Menyu", 'setcommands — «Меню»', 'setcommands: the Menu')
    },
    ask: L3("Bugun nimani bilib oldik", 'Что мы сегодня узнали', 'What we learned today')
  }
};
