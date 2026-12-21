# Курс «Telegram-бот»: правки понимания (15.12.2026)

Заказчик: «пройди как ученик и выяви, где он может не понять» → «Да, исправить всё».
Методист и редактор узбекского — одно решение (агентов не запускали, заказчик 07.12.2026: «без агентов»).
Принципы: одно слово — одна вещь («Меню» — кнопка у поля ввода и список команд; «кнопки внизу чата» — Manybot); у каждого правила-исключения — причина вслух; узбекский — живая речь, «ya'ni», апостроф ASCII.


## 1. Три разных «меню»: список команд (BotFather), кнопка у поля ввода (setmenubutton), кнопки внизу (Manybot)

`tools/tg4/t4a-texts.part.jsx`

Было:
```
L3("Keyin tugma nomi: Sayt. Tayyor! Botimizga qarang: Menyu o'rnida yangi tugma paydo bo'ldi.",
        'Потом название кнопки: Сайт. Готово! Посмотри на бота: вместо Меню появилась новая кнопка.',
        'Then the button title: Website. Done! Look at our bot: a new button appeared where Menu was.')
```
Стало:
```
L3("Keyin tugma nomi: Sayt. Tayyor! Botimizga qarang: yozish joyi yonidagi Menyu tugmasi endi buyruqlar ro'yxatini emas, saytni ochadi.",
        'Потом название кнопки: Сайт. Готово! Посмотри на бота: кнопка «Меню» у поля ввода теперь открывает не список команд, а сайт.',
        'Then the button title: Website. Done! Look at our bot: the Menu button by the message field now opens the website, not the list of commands.')
```

`tools/tg3/t3a-texts.part.jsx`

Было:
```
L3("Send New Post — hamma obunachilarga xabar yuborish. Config Main Menu — menyudagi tugmalar. Settings — sozlamalar.",
        'Send New Post — отправить сообщение всем подписчикам. Config Main Menu — кнопки меню. Settings — настройки.',
        'Send New Post sends a message to all subscribers. Config Main Menu sets up the menu buttons. Settings is the settings.')
```
Стало:
```
L3("Send New Post — hamma obunachilarga xabar yuborish. Config Main Menu — chat pastidagi tugmalar. Settings — sozlamalar.",
        'Send New Post — отправить сообщение всем подписчикам. Config Main Menu — кнопки внизу чата. Settings — настройки.',
        'Send New Post sends a message to all subscribers. Config Main Menu sets up the buttons at the bottom of the chat. Settings is the settings.')
```

`tools/tg4/t4b-texts.part.jsx`

Было:
```
L3("Botimizni ochamiz, panelda Config Main Menu tugmasini bosamiz. Ya'ni asosiy menyu sozlamalari degani. Keyin Add Menu Item, menyuga tugma qo'shish.",
        'Открываем бота, в панели жмём Config Main Menu — настройки главного меню. Потом Add Menu Item — добавить кнопку.',
        'We open our bot and tap Config Main Menu, which means main menu settings. Then Add Menu Item, to add a button.')
```
Стало:
```
L3("Botimizni ochamiz, panelda Config Main Menu tugmasini bosamiz. Diqqat qiling: bu yozish joyi yonidagi Menyu tugmasi emas, chat pastidagi tugmalar. Keyin Add Menu Item, ya'ni tugma qo'shish.",
        'Открываем бота, в панели жмём Config Main Menu. Обрати внимание: это не кнопка «Меню» у поля ввода, а кнопки внизу чата. Потом Add Menu Item — добавить кнопку.',
        'We open our bot and tap Config Main Menu. Notice: this isn’t the Menu button by the message field, it’s the buttons at the bottom of the chat. Then Add Menu Item, to add a button.')
```

`tools/tg4/t4b-texts.part.jsx`

Было:
```
kb: L3("Unday emas: menyu tugmalari Config Main Menu ichida.", 'Не так: кнопки меню — в Config Main Menu.', 'Not quite: menu buttons are inside Config Main Menu.'),
```
Стало:
```
kb: L3("Unday emas: chat pastidagi tugmalar Config Main Menu ichida.", 'Не так: кнопки внизу чата — в Config Main Menu.', 'Not quite: the buttons at the bottom of the chat are in Config Main Menu.'),
```

`tools/tg4/t4b-texts.part.jsx`

Было:
```
{ q: L3("«Bu bot nima qila oladi?» matni", 'Текст «Что умеет этот бот?»', 'The “What can this bot do?” text'), a: 'bf' }
```
Стало:
```
{ q: L3("Menyu tugmasidagi buyruqlar ro'yxati", 'Список команд в кнопке «Меню»', 'The list of commands in the Menu button'), a: 'bf' }
```


## 2. Токен: «никому не даём», а в уроке 5 отдаём его Manybot без объяснения

`tools/tg2/t2a-texts.part.jsx`

Было:
```
L3("Shuning uchun tokenni hech kimga bermaymiz. Skrinshot yuborsangiz, token qatorini bo'yab yashiring.",
        'Поэтому токен никому не даём. Если отправляешь скриншот, закрась строку с токеном.',
        'That’s why we never give the token to anyone. If you send a screenshot, paint over the token line.')
```
Стало:
```
L3("Shuning uchun tokenni do'stlarga ham, notanish botlarga ham bermaymiz. Faqat bir marta, keyingi darslarda, uni o'zimiz tanlagan konstruktorga beramiz. Skrinshot yuborsangiz, token qatorini bo'yab yashiring.",
        'Поэтому токен не даём ни друзьям, ни незнакомым ботам. Только один раз, на следующих уроках, мы сами отдадим его конструктору, который выберем. Если отправляешь скриншот, закрась строку с токеном.',
        'That’s why we never give the token to friends or to unknown bots. Only once, in a later lesson, will we give it to a builder we choose ourselves. If you send a screenshot, paint over the token line.')
```

`tools/tg3/t3a-texts.part.jsx`

Было:
```
L3("Konstruktor botga token orqali ulanadi. Esingizdami, token botning kaliti. Kalitni bersak, konstruktor bot nomidan javob yoza oladi.",
        'Конструктор подключается к боту через токен. Помнишь, токен — ключ от бота. Дадим ключ, и конструктор сможет отвечать от имени бота.',
        'The builder connects to the bot with the token. Remember, the token is the bot’s key. Once we give it the key, the builder can reply as the bot.')
```
Стало:
```
L3("Konstruktor botga token orqali ulanadi. Esingizdami, token botning kaliti. Tokenni hech kimga bermaymiz-ku? To'g'ri, odamlarga va notanish botlarga hech qachon. Konstruktorni esa o'zimiz tanladik: uyga o'zingiz chaqirgan ustaga kalit bergandek. Fikringiz o'zgarsa, revoke qilasiz.",
        'Конструктор подключается к боту через токен. Помнишь, токен — ключ от бота. Но мы же токен никому не даём? Верно: людям и незнакомым ботам никогда. А конструктор мы выбрали сами: это как дать ключ мастеру, которого ты сам позвал. Передумаешь — сделаешь revoke.',
        'The builder connects to the bot with the token. Remember, the token is the bot’s key. But don’t we never give the token away? Right: never to people or unknown bots. But we chose this builder ourselves, like giving a key to a repairman you called yourself. Change your mind, and you use revoke.')
```

`tools/tg3/t3a-texts.part.jsx`

Было:
```
        no: L3("Aslida to'g'ri: biz tugmalarni bosdik va matn yozdik, kod yozmadik.", 'На самом деле верно: мы нажимали кнопки и писали текст, а код не писали.', 'Actually it’s true: we tapped buttons and typed text, and wrote no code.') }
    ],
```
Стало:
```
        no: L3("Aslida to'g'ri: biz tugmalarni bosdik va matn yozdik, kod yozmadik.", 'На самом деле верно: мы нажимали кнопки и писали текст, а код не писали.', 'Actually it’s true: we tapped buttons and typed text, and wrote no code.') },
      { q: L3("Tokenni so'ragan har qanday botga berish mumkin", 'Токен можно дать любому боту, который его попросит', 'You can give the token to any bot that asks for it'), a: 'f',
        no: L3("Unday emas: tokenni faqat o'zimiz tanlagan konstruktorga beramiz. Notanish botlarga hech qachon bermaymiz.", 'Не так: токен даём только конструктору, который выбрали сами. Незнакомым ботам — никогда.', 'Not quite: we give the token only to a builder we chose ourselves. Never to unknown bots.') }
    ],
```


## 3. Косая черта: в командах — да, в setcommands — нет, в Manybot — да, в названии кнопки — нет

`tools/tg2/t2b-texts.part.jsx`

Было:
```
L3("BotFather ko'rinishni aytdi: buyruq, chiziqcha, keyin tavsif. Har bir buyruq alohida qatorda. Diqqat qiling: buyruq oldida qiya chiziq yo'q, buyruq so'zi bo'sh joysiz yoziladi.",
        'BotFather сказал, как писать: команда, дефис, потом описание. Каждая команда — на своей строке. Обрати внимание: косой черты перед командой нет, а сама команда пишется без пробелов.',
        'BotFather told us the format: command, hyphen, then the description. Each command on its own line. Notice: there’s no slash before the command, and the command word has no spaces.')
```
Стало:
```
L3("BotFather ko'rinishni aytdi: buyruq, chiziqcha, keyin tavsif. Har bir buyruq alohida qatorda. Diqqat qiling: buyruq oldida qiya chiziq yo'q. Uni Menyuda BotFather o'zi qo'yadi. Buyruq so'zi esa bo'sh joysiz yoziladi.",
        'BotFather сказал, как писать: команда, дефис, потом описание. Каждая команда — на своей строке. Обрати внимание: косой черты перед командой нет. В «Меню» BotFather поставит её сам. А сама команда пишется без пробелов.',
        'BotFather told us the format: command, hyphen, then the description. Each command on its own line. Notice: there’s no slash before the command. BotFather adds it in the Menu by itself. And the command word has no spaces.')
```

`tools/tg3/t3b-texts.part.jsx`

Было:
```
L3("Bot buyruq nomini so'rayapti. Qiya chiziq va so'z yozamiz: narx.",
        'Бот спрашивает название команды. Пишем косую черту и слово: narx.',
        'The bot asks for the command name. We write a slash and a word: narx.')
```
Стало:
```
L3("Bot buyruq nomini so'rayapti. Qiya chiziq va so'z yozamiz: narx. Bu yerda chiziqni o'zimiz yozamiz. BotFather'da Menyu uchun buyruq yozganda esa uni BotFather o'zi qo'ygan edi.",
        'Бот спрашивает название команды. Пишем косую черту и слово: narx. Здесь черту пишем сами. А когда мы писали команды для «Меню» в BotFather, её ставил сам BotFather.',
        'The bot asks for the command name. We write a slash and a word: narx. Here we type the slash ourselves. When we wrote commands for the Menu in BotFather, BotFather added it by itself.')
```

`tools/tg4/t4b-texts.part.jsx`

Было:
```
slash: L3("Tugma nomiga qiya chiziq kerak emas. Oddiy so'z yozing.", 'Названию кнопки косая черта не нужна. Напиши обычное слово.', 'A button title doesn’t need a slash. Type an ordinary word.'),
```
Стало:
```
slash: L3("Tugma nomiga qiya chiziq kerak emas: bu do'stingiz ko'radigan yozuv. Oddiy so'z yozing.", 'Названию кнопки косая черта не нужна: это надпись, которую увидит друг. Напиши обычное слово.', 'A button title doesn’t need a slash: it’s the label your friend sees. Type an ordinary word.'),
```


## 4. Бот с ИИ против «бот понимает только слова из правил»

`tools/tg1/t1a-texts.part.jsx`

Было:
```
L3("Ingliz tili boti har kuni bitta yangi so'z o'rgatadi. Sun'iy intellekt boti esa savolingizga javob yozadi. Diqqat qiling: u ham dastur, odam emas.",
        'Бот английского каждый день учит одному новому слову. А бот с ИИ пишет ответ на твой вопрос. Обрати внимание: он тоже программа, а не человек.',
        'An English bot teaches you one new word every day. An AI bot writes an answer to your question. Note that it’s also a program, not a person.')
```
Стало:
```
L3("Ingliz tili boti har kuni bitta yangi so'z o'rgatadi. Sun'iy intellekt boti esa savolingizga javob yozadi. U ham dastur, odam emas. Faqat juda murakkab dastur, uni dasturchilar yozadi. Biz esa qoidalar bilan ishlaydigan oddiyroq botlar yasaymiz.",
        'Бот английского каждый день учит одному новому слову. А бот с ИИ пишет ответ на твой вопрос. Он тоже программа, а не человек. Только очень сложная программа, её пишут программисты. А мы будем делать ботов попроще, которые работают по правилам.',
        'An English bot teaches you one new word every day. An AI bot writes an answer to your question. It’s also a program, not a person. Just a very complex one, written by programmers. We’ll make simpler bots that work by rules.')
```

`tools/tg1/t1b-texts.part.jsx`

Было:
```
Endi bilamiz: unday emas. Bot faqat qoidasida bor so'zni tushunadi.
```
Стало:
```
Endi bilamiz: unday emas. Bunday bot faqat qoidasida bor so'zni tushunadi.
```

`tools/tg1/t1b-texts.part.jsx`

Было:
```
Теперь мы знаем: это не так. Бот понимает только слово из своих правил.
```
Стало:
```
Теперь мы знаем: это не так. Такой бот понимает только слово из своих правил.
```

`tools/tg1/t1b-texts.part.jsx`

Было:
```
Now we know that’s not true. A bot understands only a word in its rules.
```
Стало:
```
Now we know that’s not true. A bot like this understands only a word in its rules.
```


## 5. Свой бот ученика пропадает: дальше везде Робот-клуб

`tools/tg2/t2a-texts.part.jsx`

Было:
```
L3("Lekin botimiz hozircha juda oddiy: rasmi yo'q, tavsifi ham yo'q. Keyingi darsda uni chiroyli qilamiz!",
        'Но наш бот пока совсем простой: ни картинки, ни описания. На следующем уроке сделаем его красивым!',
        'But our bot is still very plain: no picture, no description. In the next lesson we’ll make it look great!')
```
Стало:
```
L3("Lekin botlarimiz hozircha juda oddiy: rasmi ham, tavsifi ham yo'q. Darslarda Robot klubi botini birga sozlaymiz, xuddi shuni o'z botingizda ham qila olasiz. Keyingi darsda uni chiroyli qilamiz!",
        'Но наши боты пока совсем простые: ни картинки, ни описания. Дальше мы вместе настроим бота Робот-клуба, а всё то же самое ты сможешь сделать и со своим ботом. На следующем уроке сделаем его красивым!',
        'But our bots are still very plain: no picture, no description. Next we’ll set up the Robot Club bot together, and you can do the same with your own bot. In the next lesson we’ll make it look great!')
```

`tools/tg4/t4a-texts.part.jsx`

Было:
```
L3("Endi navbat sizga! Botingizga sayt tugmasini qo'ying. BotFather'ga menyu tugmasini sozlash buyrug'ini yozing.",
        'Теперь твоя очередь! Поставь своему боту кнопку-сайт. Напиши BotFather команду настройки кнопки меню.',
        'Now it’s your turn! Give your bot a website button. Write BotFather the command to set up the menu button.')
```
Стало:
```
L3("Endi navbat sizga! Robot klubi botiga o'z saytingiz tugmasini qo'ying. BotFather'ga menyu tugmasini sozlash buyrug'ini yozing.",
        'Теперь твоя очередь! Поставь боту Робот-клуба кнопку со своим сайтом. Напиши BotFather команду настройки кнопки меню.',
        'Now it’s your turn! Give the Robot Club bot a button with your own website. Write BotFather the command to set up the menu button.')
```

`tools/tg4/t4a-texts.part.jsx`

Было:
```
myBot: L3('Botingiz', 'Твой бот', 'Your bot'),
```
Стало:
```
myBot: L3('Robot klubi', 'Робот-клуб', 'Robot Club'),
```

`tools/tg4/t4a-texts.part.jsx`

Было:
```
L3("Tugma tayyor! Botingizda uni bosib ko'ring.", 'Кнопка готова! Нажми её в своём боте.', 
```
Стало:
```
L3("Tugma tayyor! Botda uni bosib ko'ring.", 'Кнопка готова! Нажми её в боте.', 
```

`tools/tg4/t4a-texts.part.jsx`

Было:
```
L3("Botingizda tugmani bosing", 'Нажми кнопку в своём боте', 'Tap the button in your bot')
```
Стало:
```
L3("Botda tugmani bosing", 'Нажми кнопку в боте', 'Tap the button in the bot')
```


## 6. Урок 4: названия команд BotFather надо было угадывать по-английски

`tools/tg2/t2b-texts.part.jsx`

Было:
```
Tavsif, ya'ni bo'sh chatdagi «Bu bot nima qila oladi?» bloki degani. Odam START bosishdan oldin uni o'qiydi.",
```
Стало:
```
Tavsif, ya'ni bo'sh chatdagi «Bu bot nima qila oladi?» bloki degani. Odam START bosishdan oldin uni o'qiydi. Uni setdescription buyrug'i o'zgartiradi: description, ya'ni tavsif.",
```

`tools/tg2/t2b-texts.part.jsx`

Было:
```
Человек читает его до того, как нажмёт START.',
```
Стало:
```
Человек читает его до того, как нажмёт START. Его меняет команда setdescription: description значит «описание».',
```

`tools/tg2/t2b-texts.part.jsx`

Было:
```
People read it before they tap START.'),
```
Стало:
```
People read it before they tap START. The setdescription command changes it.'),
```

`tools/tg2/t2b-texts.part.jsx`

Было:
```
L3("Ikkinchisi rasm. U chat tepasida, ism yonida turadi.",
        'Вторая — картинка. Она стоит вверху чата, рядом с именем.',
        'The second is the picture. It sits at the top of the chat, next to the name.')
```
Стало:
```
L3("Ikkinchisi rasm. U chat tepasida, ism yonida turadi. Uni setuserpic o'zgartiradi: userpic, ya'ni profil rasmi.",
        'Вторая — картинка. Она стоит вверху чата, рядом с именем. Её меняет setuserpic: userpic значит «картинка профиля».',
        'The second is the picture. It sits at the top of the chat, next to the name. setuserpic changes it: userpic means profile picture.')
```

`tools/tg2/t2b-texts.part.jsx`

Было:
```
L3("Uchinchisi bot haqida qisqa matn. U bot profilida ko'rinadi.",
        'Третья — короткий текст «о боте». Его видно в профиле бота.',
        'The third is a short “about” text. It shows on the bot’s profile.')
```
Стало:
```
L3("Uchinchisi bot haqida qisqa matn. U bot profilida ko'rinadi. Uni setabouttext o'zgartiradi: about text, ya'ni bot haqida matn.",
        'Третья — короткий текст «о боте». Его видно в профиле бота. Его меняет setabouttext: about text значит «текст о боте».',
        'The third is a short “about” text. It shows on the bot’s profile. setabouttext changes it.')
```

`tools/tg2/t2b-texts.part.jsx`

Было:
```
L3("To'rtinchisi buyruqlar ro'yxati. Menyu tugmasini bossangiz, ochiladi. Bularning hammasini BotFather o'zgartiradi, har biriga alohida buyruq bor.",
        'Четвёртая — список команд. Он открывается кнопкой «Меню». Всё это меняет BotFather, для каждой части — своя команда.',
        'The fourth is the list of commands. It opens with the Menu button. BotFather changes all of these, with a separate command for each part.')
```
Стало:
```
L3("To'rtinchisi buyruqlar ro'yxati. Menyu tugmasini bossangiz, ochiladi. Uni setcommands o'zgartiradi: commands, ya'ni buyruqlar. To'rttala buyruq ham BotFather'da.",
        'Четвёртая — список команд. Он открывается кнопкой «Меню». Его меняет setcommands: commands значит «команды». Все четыре команды — у BotFather.',
        'The fourth is the list of commands. It opens with the Menu button. setcommands changes it. All four commands are in BotFather.')
```

`tools/tg2/t2b-texts.part.jsx`

Было:
```
say: L3("Har bir vazifa uchun BotFather'ning qaysi buyrug'i kerak? Nomiga qarang: unda nimani o'zgartirishi yozilgan.",
      'Какая команда BotFather нужна для каждой задачи? Посмотри на название: в нём написано, что она меняет.',
```
Стало:
```
say: L3("Har bir vazifa uchun BotFather'ning qaysi buyrug'i kerak? Nomiga qarang: description ya'ni tavsif, userpic ya'ni rasm, about ya'ni bot haqida, commands ya'ni buyruqlar.",
      'Какая команда BotFather нужна для каждой задачи? Посмотри на название: description значит описание, userpic — картинка, about — о боте, commands — команды.',
```

`tools/tg2/t2b-texts.part.jsx`

Было:
```
  cmdChips: ['/setdescription', '/setabouttext', '/setuserpic', '/setcommands']
```
Стало:
```
  cmdChips: ['/setdescription', '/setabouttext', '/setuserpic', '/setcommands'],
  // QA 15.12.2026: перевод английского слова под кнопкой команды (в английском уроке пусто).
  cmdTr: { '/setdescription': L3('tavsif', 'описание', ''), '/setabouttext': L3('bot haqida', 'о боте', ''), '/setuserpic': L3('rasm', 'картинка', ''), '/setcommands': L3('buyruqlar', 'команды', '') }
```


## 7. Урок 3: username BotFather не кончается на bot, а урок 1 учил «всегда»

`tools/tg2/t2a-texts.part.jsx`

Было:
```
Diqqat qiling: oxirida bot yo'q, chunki bu Telegram'ning o'z boti.",
```
Стало:
```
Diqqat qiling: oxirida bot yo'q, chunki bu Telegram'ning o'z boti. Bu istisno: qolgan hamma botlarning, sizning botingizning ham, username'i bot bilan tugaydi.",
```

`tools/tg2/t2a-texts.part.jsx`

Было:
```
Обрати внимание: «bot» в конце нет — это собственный бот Telegram.',
```
Стало:
```
Обрати внимание: «bot» в конце нет — это собственный бот Telegram. Это исключение: у всех остальных ботов, и у твоего тоже, username заканчивается на bot.',
```

`tools/tg2/t2a-texts.part.jsx`

Было:
```
Notice there’s no “bot” at the end, because it’s Telegram’s own bot.'),
```
Стало:
```
Notice there’s no “bot” at the end, because it’s Telegram’s own bot. It’s an exception: every other bot, yours too, has a username ending in bot.'),
```


## 8. Урок 1: вопрос про QR-бота имел второй честный ответ (просто прислать ссылку)

`tools/tg1/t1a-texts.part.jsx`

Было:
```
{ q: L3("Saytingiz havolasini do'stingiz telefonda tez ochsin", 'Чтобы друг быстро открыл ссылку на твой сайт в телефоне', 'Your friend should open your site link quickly on a phone')
```
Стало:
```
{ q: L3("Sinfga plakat osasiz: do'stlar telefon kamerasini tutib, saytingizni ochsin", 'Повесить в классе плакат: друзья наводят камеру телефона и открывают твой сайт', 'Hang a poster in class: friends point a phone camera at it and open your site')
```


## 9. Урок 7: что писать, если своего сайта нет; что значит https

`tools/tg4/t4a-texts.part.jsx`

Было:
```
L3("Endi saytingiz manzilini yozing. Git darslarida qilgan saytingiz bo'lsa, o'shani yozing.",
        'Теперь напиши адрес своего сайта. Если есть сайт с уроков Git, напиши его.',
        'Now type your website address. If you have the site from the Git lessons, use that one.')
```
Стало:
```
L3("Endi saytingiz manzilini yozing. Git darslarida qilgan saytingiz bo'lsa, o'shani yozing. Sayt bo'lmasa, klub saytini yozing: robotklub nuqta uz, boshida https bilan.",
        'Теперь напиши адрес своего сайта. Если есть сайт с уроков Git, напиши его. А если сайта нет, напиши адрес сайта клуба: robotklub точка uz, с https в начале.',
        'Now type your website address. If you have the site from the Git lessons, use that one. If you don’t have a site, type the club’s: robotklub dot uz, with https at the start.')
```

`tools/tg4/t4a-texts.part.jsx`

Было:
```
L3("Endi sayt manzilini yuboramiz. Diqqat qiling: manzil https bilan boshlanadi.",
        'Теперь отправляем адрес сайта. Обрати внимание: адрес начинается с https.',
        'Now we send the website address. Notice: the address starts with https.')
```
Стало:
```
L3("Endi sayt manzilini yuboramiz. Diqqat qiling: manzil https bilan boshlanadi. Https, ya'ni himoyalangan sayt degani. Telegram faqat shunday saytni ochadi.",
        'Теперь отправляем адрес сайта. Обрати внимание: адрес начинается с https. Это значит, что сайт защищённый. Telegram открывает только такие сайты.',
        'Now we send the website address. Notice: the address starts with https. It means the site is secure. Telegram only opens sites like that.')
```


## 10. Урок 8: разбор ошибки «ответы и кнопки — в конструкторе», хотя кнопку-сайт ставили в BotFather

`tools/tg4/t4b-texts.part.jsx`

Было:
```
bf: L3("Unday emas: buni konstruktor qiladi, javoblar va tugmalar u yerda.", 'Не так: это делает конструктор, ответы и кнопки там.', 'Not quite: the builder does this; replies and buttons live there.'),
      kons: L3("Unday emas: buni BotFather qiladi, u botning tashqi ko'rinishini sozlaydi.", 'Не так: это делает BotFather, он настраивает внешний вид бота.', 'Not quite: BotFather does this; it sets up how the bot looks.')
```
Стало:
```
bf: L3("Unday emas: buni konstruktor qiladi. Konstruktorda javoblar, chat pastidagi tugmalar va postlar.", 'Не так: это делает конструктор. В конструкторе — ответы, кнопки внизу чата и посты.', 'Not quite: the builder does this. The builder has replies, the buttons at the bottom of the chat and posts.'),
      kons: L3("Unday emas: buni BotFather qiladi. U botning ko'rinishini sozlaydi: tavsif, rasm, Menyudagi buyruqlar va sayt tugmasi.", 'Не так: это делает BotFather. Он настраивает вид бота: описание, картинку, список команд в «Меню» и кнопку-сайт.', 'Not quite: BotFather does this. It sets up how the bot looks: description, picture, the command list in Menu and the website button.')
```


## 11. Команда расписания: в уроке 2 — /raspisanie и /schedule, дальше везде jadval

`tools/tg1/t1b-texts.part.jsx`

Было:
```
const CMD_J = L3('/jadval', '/raspisanie', '/schedule');
```
Стало:
```
const CMD_J = L3('/jadval', '/jadval', '/jadval');
```

`tools/tg1/t1b-texts.part.jsx`

Было:
```
/help — помощь\n/raspisanie — расписание'
```
Стало:
```
/help — помощь\n/jadval — расписание'
```

`tools/tg1/t1b-texts.part.jsx`

Было:
```
/help: help\n/schedule: class times'
```
Стало:
```
/help: help\n/jadval: class times'
```

`tools/tg1/t1b-texts.part.jsx`

Было:
```
btnLabel: L3('/jadval, Jadval', '/raspisanie, Расписание', '/schedule, Schedule')
```
Стало:
```
btnLabel: L3('/jadval, Jadval', '/jadval, Расписание', '/jadval, Schedule')
```

`tools/tg1/t1b-texts.part.jsx`

Было:
```
'Выбираем из списка команду расписания. Бот прислал расписание занятий.',
        'We pick the schedule command from the list. The bot sent the class times.')
```
Стало:
```
'Выбираем из списка команду jadval, то есть «расписание». Бот прислал расписание занятий.',
        'We pick the jadval command, which means schedule, from the list. The bot sent the class times.')
```


## 12. Урок 3: разбор ошибки ника называл сразу все правила, в том числе не пройденные

`tools/tg2/t2a-texts.part.jsx`

Было:
```
      bad: L3("BotFather qabul qilmadi. Tekshiring: faqat lotin harflari, raqam va pastki chiziq, bo'sh joysiz, kamida beshta belgi, birinchisi harf.", 'BotFather не принял. Проверь: только латинские буквы, цифры и подчёркивание, без пробелов, не меньше пяти знаков, первый — буква.', 'BotFather didn’t accept it. Check: only Latin letters, digits and underscores, no spaces, at least five characters, starting with a letter.'),
```
Стало:
```
      bad: L3("BotFather qabul qilmadi. Tekshiring: faqat lotin harflari, raqam va pastki chiziq, bo'sh joysiz.", 'BotFather не принял. Проверь: только латинские буквы, цифры и подчёркивание, без пробелов.', 'BotFather didn’t accept it. Check: only Latin letters, digits and underscores, no spaces.'),
      len: L3("BotFather qabul qilmadi: username juda qisqa. Kamida beshta belgi bo'lsin.", 'BotFather не принял: username слишком короткий. Нужно хотя бы пять знаков.', 'BotFather didn’t accept it: the username is too short. It needs at least five characters.'),
      long: L3("BotFather qabul qilmadi: username juda uzun. Qisqaroq yozing.", 'BotFather не принял: username слишком длинный. Напиши короче.', 'BotFather didn’t accept it: the username is too long. Make it shorter.'),
      first: L3("BotFather qabul qilmadi: username harf bilan boshlanishi kerak, raqam yoki pastki chiziq bilan emas.", 'BotFather не принял: username должен начинаться с буквы, а не с цифры или подчёркивания.', 'BotFather didn’t accept it: a username must start with a letter, not a digit or underscore.'),
```


## 13. Урок 5: итог «бот ничего не говорит», а друг только что получил приветствие

`tools/tg3/t3a-texts.part.jsx`

Было:
```
L3("Lekin botimiz hali hech narsa demaydi. Keyingi darsda Custom Commands orqali unga birinchi javoblarni o'rgatamiz!",
        'Но наш бот пока ничего не говорит. На следующем уроке научим его первым ответам через Custom Commands!',
        'But our bot still doesn’t say anything. In the next lesson we’ll teach it its first replies with Custom Commands!')
```
Стало:
```
L3("Lekin buyruqlarga botimiz hali javob bermaydi. Keyingi darsda Custom Commands orqali unga birinchi javoblarni o'rgatamiz!",
        'Но на команды наш бот пока не отвечает. На следующем уроке научим его первым ответам через Custom Commands!',
        'But our bot doesn’t answer commands yet. In the next lesson we’ll teach it its first replies with Custom Commands!')
```


## 14. Урок 8: загадка «narx без черты» не вела к разгадке «кнопка»

`tools/tg4/t4b-texts.part.jsx`

Было:
```
L3("Do'stingiz botga narx deb yozdi, qiya chiziqsiz. Bot esa jim. Siz nima deb o'ylaysiz: unga qanday yordam beramiz?",
        'Друг написал боту narx, без косой черты. А бот молчит. Как думаешь: как ему помочь?',
        'Your friend wrote narx to the bot, with no slash. The bot is silent. What do you think: how can we help?')
```
Стало:
```
L3("Do'stingiz narxni bilmoqchi, lekin buyruqni eslay olmadi. Botga narx deb yozdi, qiya chiziqsiz. Bot esa jim. Siz nima deb o'ylaysiz: unga qanday yordam beramiz?",
        'Друг хотел узнать цены, но не вспомнил команду. Написал боту narx, без косой черты. А бот молчит. Как думаешь: как ему помочь?',
        'Your friend wanted the prices but couldn’t remember the command. They wrote narx to the bot, with no slash. The bot is silent. What do you think: how can we help?')
```

`tools/tg4/t4b-texts.part.jsx`

Было:
```
Endi bilamiz: unday emas! Pastdagi tugmani bosasiz, so'z o'zi ketadi.",
```
Стало:
```
Endi bilamiz: unday emas! Pastdagi tugmani bosasiz, so'z o'zi ketadi. Hech narsani eslab qolish shart emas.",
```

`tools/tg4/t4b-texts.part.jsx`

Было:
```
Теперь мы знаем: это не так! Жмёшь кнопку внизу, и слово уходит само.',
```
Стало:
```
Теперь мы знаем: это не так! Жмёшь кнопку внизу, и слово уходит само. Ничего не нужно помнить.',
```

`tools/tg4/t4b-texts.part.jsx`

Было:
```
You tap a button at the bottom, and the word is sent by itself.') },
```
Стало:
```
You tap a button at the bottom, and the word is sent by itself. Nothing to remember.') },
```


## 15. Кнопки Manybot на английском: под надписью — серый перевод (в английском уроке нет)

`tools/tg3/t3a-texts.part.jsx`

Было:
```
  { k: 'cmds', label: 'Custom Commands' },
  { k: 'post', label: 'Send New Post' },
  { k: 'menu', label: 'Config. Main Menu' },
  { k: 'set', label: 'Settings' }
```
Стало:
```
  { k: 'cmds', label: 'Custom Commands', tr: L3("O'z buyruqlari", 'Свои команды', '') },
  { k: 'post', label: 'Send New Post', tr: L3('Hammaga post', 'Пост всем', '') },
  { k: 'menu', label: 'Config. Main Menu', tr: L3('Pastki tugmalar', 'Кнопки внизу', '') },
  { k: 'set', label: 'Settings', tr: L3('Sozlamalar', 'Настройки', '') }
```

`tools/tg3/t3b-texts.part.jsx`

Было:
```
const PANEL = [{ k: 'cmds', label: 'Custom Commands' }, { k: 'post', label: 'Send New Post' }, { k: 'menu', label: 'Config. Main Menu' }, { k: 'set', label: 'Settings' }];
```
Стало:
```
const PANEL = [{ k: 'cmds', label: 'Custom Commands', tr: L3("O'z buyruqlari", 'Свои команды', '') }, { k: 'post', label: 'Send New Post', tr: L3('Hammaga post', 'Пост всем', '') }, { k: 'menu', label: 'Config. Main Menu', tr: L3('Pastki tugmalar', 'Кнопки внизу', '') }, { k: 'set', label: 'Settings', tr: L3('Sozlamalar', 'Настройки', '') }];
```

`tools/tg4/t4b-texts.part.jsx`

Было:
```
const PANEL = [{ k: 'cmds', label: 'Custom Commands' }, { k: 'post', label: 'Send New Post' }, { k: 'menu', label: 'Config. Main Menu' }, { k: 'set', label: 'Settings' }];
```
Стало:
```
const PANEL = [{ k: 'cmds', label: 'Custom Commands', tr: L3("O'z buyruqlari", 'Свои команды', '') }, { k: 'post', label: 'Send New Post', tr: L3('Hammaga post', 'Пост всем', '') }, { k: 'menu', label: 'Config. Main Menu', tr: L3('Pastki tugmalar', 'Кнопки внизу', '') }, { k: 'set', label: 'Settings', tr: L3('Sozlamalar', 'Настройки', '') }];
```

`tools/tg3/t3b-texts.part.jsx`

Было:
```
const SAVE_KB = [{ k: 'save', label: 'Save' }];
```
Стало:
```
const SAVE_KB = [{ k: 'save', label: 'Save', tr: L3('Saqlash', 'Сохранить', '') }];
```

`tools/tg3/t3b-texts.part.jsx`

Было:
```
const CMD_KB = [{ k: 'create', label: 'Create Command' }, { k: 'back', label: '« Back' }];
```
Стало:
```
const CMD_KB = [{ k: 'create', label: 'Create Command', tr: L3('Buyruq yaratish', 'Создать команду', '') }, { k: 'back', label: '« Back', tr: L3('Orqaga', 'Назад', '') }];
```

`tools/tg4/t4b-texts.part.jsx`

Было:
```
const MENU_KB = [{ k: 'add', label: 'Add Menu Item' }, { k: 'back', label: '« Back' }];
```
Стало:
```
const MENU_KB = [{ k: 'add', label: 'Add Menu Item', tr: L3("Tugma qo'shish", 'Добавить кнопку', '') }, { k: 'back', label: '« Back', tr: L3('Orqaga', 'Назад', '') }];
```

`tools/tg4/t4b-texts.part.jsx`

Было:
```
const SEND_KB = [{ k: 'send', label: 'Send' }, { k: 'cancel', label: 'Cancel' }];
```
Стало:
```
const SEND_KB = [{ k: 'send', label: 'Send', tr: L3('Yuborish', 'Отправить', '') }, { k: 'cancel', label: 'Cancel', tr: L3('Bekor qilish', 'Отмена', '') }];
```


## Код

- `tools/tg2/t2a-screens.jsx` (S6): причина ошибки ника — `bad` (знаки), `len` (короче пяти), `long` (длиннее 32), `first` (не с буквы); BotFather отвечает прежним «Sorry, this username is invalid».
- `tools/tg2/t2b-screens.jsx` (S2): под каждой кнопкой команды — серый перевод `UI.cmdTr`.
- `tools/tg1/tg-kit.jsx`: кнопка клавиатуры показывает `tr` мелкой серой строкой под надписью; `tg1.css`.
