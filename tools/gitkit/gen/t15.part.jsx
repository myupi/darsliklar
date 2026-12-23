// Тексты урока 15 — дословно из docs/resheniya-git/urok-15/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "15-dars. Yakuniy loyiha: GitHub Pages saytidagi portfolio",
  "ru": "Урок 15. Финальный проект: портфолио на GitHub Pages",
  "en": "Lesson 15. Final project: a portfolio on GitHub Pages"
 },
 "ui": {
  "station": {
   "uz": "Bekat",
   "ru": "Станция",
   "en": "Stop"
  },
  "map": {
   "uz": "Yo'l xaritasi",
   "ru": "Карта пути",
   "en": "Route map"
  }
 },
 "h2": {
  "say": [
   {
    "uz": "Mana, bo'm-bo'sh portfolio papkasi. Bugun unda o'z portfolio saytingizni yaratamiz va internetga chiqaramiz. Lekin avval: Git bu papkani kuzatishi uchun nimadan boshlaymiz?",
    "ru": "Вот пустая папка portfolio. Сегодня сделаем в ней твой сайт-портфолио и выложим в интернет. Но сначала: с чего начать, чтобы Git следил за этой папкой?",
    "en": "Here’s an empty portfolio folder. Today we’ll build your portfolio site in it and put it online. But first: how do we start so Git watches this folder?"
   },
   {
    "uz": "To'g'ri boshlash: git init. Lekin rostini aytsam, men o'ylayman: Git faqat katta kompaniyalardagi dasturchilarga kerak. Menga, oddiy o'quvchiga, nimaga kerak? Javobini dars oxirida topamiz.",
    "ru": "Правильное начало — git init. Но, честно говоря, я думаю: Git нужен только программистам больших компаний. Зачем он мне, обычному школьнику? Ответ найдём в конце урока.",
    "en": "The right start is git init. But honestly, I think Git is only for programmers at big companies. Why would I, an ordinary student, need it? We’ll find out at the end of the lesson."
   }
  ],
  "opts": [
   {
    "uz": "git init",
    "ru": "git init",
    "en": "git init",
    "one": true
   },
   {
    "uz": "git commit",
    "ru": "git commit",
    "en": "git commit",
    "one": true
   },
   {
    "uz": "git push",
    "ru": "git push",
    "en": "git push",
    "one": true
   },
   {
    "uz": "git pull",
    "ru": "git pull",
    "en": "git pull",
    "one": true
   }
  ],
  "askDone": {
   "uz": "Topishmoq: Git faqat katta kompaniyalar uchunmi?",
   "ru": "Загадка: Git только для больших компаний?",
   "en": "Riddle: is Git only for big companies?"
  }
 },
 "s1": {
  "say": {
   "uz": "Bu bizning yo'l xaritamiz. Yettita bekat: papka, saqlash, qutqarish, tajriba, konflikt, internet va jamoa. Har bekatda saytingiz bir qadam o'sadi. Oxirida esa o'zingizning havolangiz bo'ladi!",
   "ru": "Это наша карта пути. Семь станций: папка, сохранение, спасение, эксперимент, конфликт, интернет и команда. На каждой станции сайт вырастает на шаг. А в конце у тебя будет своя ссылка!",
   "en": "This is our route map. Seven stops: folder, saving, rescue, experiment, conflict, internet and team. At each stop your site grows a step. And at the end you’ll have your own link!"
  },
  "help": [
   {
    "uz": "Bekatlar va ularning belgilariga qarang.",
    "ru": "Смотри на станции и их значки.",
    "en": "Look at the stops and their icons."
   },
   {
    "uz": "Har bekat kursdagi bitta mavzu, faqat yangi vaziyatda.",
    "ru": "Каждая станция — одна тема курса, но в новой ситуации.",
    "en": "Each stop is one course topic, just in a new situation."
   },
   {
    "uz": "Haqiqiy loyiha ham shunday yo'ldan o'tadi: papkadan havolagacha.",
    "ru": "Настоящий проект проходит такой же путь: от папки до ссылки.",
    "en": "A real project travels the same road: from a folder to a link."
   }
  ]
 },
 "s2": {
  "ask": {
   "R2": {
    "uz": "Git bu papkani kuzatsin",
    "ru": "Пусть Git следит за папкой",
    "en": "Make Git watch this folder"
   },
   "R1": {
    "uz": "portfolio papkasiga kiring",
    "ru": "Зайди в папку portfolio",
    "en": "Go into the portfolio folder"
   }
  },
  "say": {
   "uz": "Birinchi bekat: papka. Terminal hozir ish stolida, ya'ni Desktop papkasida.",
   "ru": "Первая станция — папка. Терминал сейчас на рабочем столе, в папке Desktop.",
   "en": "First stop: the folder. The terminal is on the desktop right now, in the Desktop folder."
  },
  "hints": {
   "R1": [
    {
     "uz": "Daraxtga qarang: papkaning nomi nima?",
     "ru": "Посмотри на дерево: как называется папка?",
     "en": "Look at the tree: what is the folder called?"
    },
    {
     "uz": "Papkaga cd va uning nomi bilan kiramiz.",
     "ru": "В папку входят командой cd и её именем.",
     "en": "You go into a folder with cd and its name."
    }
   ],
   "R2": [
    {
     "uz": "Git papkani kuzatishni qaysi buyruqdan boshlaydi?",
     "ru": "С какой команды Git начинает следить за папкой?",
     "en": "Which command makes Git start watching a folder?"
    },
    {
     "uz": "git so'zidan keyin init deb yozing.",
     "ru": "После слова git напиши init.",
     "en": "After the word git, type init."
    }
   ]
  }
 },
 "s3": {
  "say": {
   "uz": "Ikkinchi bekat: saqlash. Birinchi sahifa tayyor, uni Tarixga qo'shamiz.",
   "ru": "Вторая станция — сохранение. Первая страница готова, добавим её в историю.",
   "en": "Second stop: saving. The first page is ready; let’s add it to the history."
  },
  "ask": {
   "R2": {
    "uz": "Nom bilan saqlang",
    "ru": "Сохрани с подписью",
    "en": "Save it with a message"
   },
   "R1": {
    "uz": "Faylni tayyorlov qutisiga qo'ying",
    "ru": "Положи файл в подготовку",
    "en": "Put the file into staging"
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "commit'dan oldin fayllar qayerga tushadi?",
     "ru": "Куда попадают файлы перед commit?",
     "en": "Where do the files go before a commit?"
    },
    {
     "uz": "git add va nuqta yozing.",
     "ru": "Напиши git add и точку.",
     "en": "Type git add and a dot."
    }
   ],
   "R2": [
    {
     "uz": "Endi versiyani saqlaymiz. Unga nom ham kerak.",
     "ru": "Теперь сохраняем версию. Ей нужна и подпись.",
     "en": "Now we save the version. It needs a message too."
    },
    {
     "uz": "git commit, keyin -m va qo'shtirnoq ichida nom.",
     "ru": "git commit, потом -m и подпись в кавычках.",
     "en": "git commit, then -m and a message in quotes."
    }
   ]
  }
 },
 "s4": {
  "say": {
   "uz": "Uchinchi bekat: qutqarish. Mushugim klaviatura ustidan yurib o'tdi! index.html faylida tushunarsiz harflar. Oldin nima o'zgarganini ko'ramiz.",
   "ru": "Третья станция — спасение. Мой кот прошёлся по клавиатуре! В index.html каша из букв. Сначала посмотрим, что изменилось.",
   "en": "Third stop: rescue. My cat walked across the keyboard! index.html is full of gibberish. First let’s see what changed."
  },
  "ask": {
   "R2": {
    "uz": "Faylni saqlangan holatiga qaytaring",
    "ru": "Верни файл к сохранённому виду",
    "en": "Bring the file back to its saved state"
   },
   "R1": {
    "uz": "O'zgarishni ko'rsatadigan buyruqni tanlang",
    "ru": "Выбери команду, которая покажет изменения",
    "en": "Choose the command that shows the changes"
   }
  },
  "right": {
   "uz": "Qutqarildi! Mushukning izi ham qolmadi.",
   "ru": "Спасено! От кота и следа не осталось.",
   "en": "Rescued! Not a trace of the cat left."
  },
  "hints": {
   "R1": [
    {
     "uz": "Qaysi buyruq minus va plyus qatorlarni ko'rsatadi?",
     "ru": "Какая команда показывает строки с минусом и плюсом?",
     "en": "Which command shows the minus and plus lines?"
    },
    {
     "uz": "git so'zidan keyin diff deb yozing.",
     "ru": "После слова git напиши diff.",
     "en": "After the word git, type diff."
    }
   ],
   "R2": [
    {
     "uz": "Buzuq o'zgarish saqlanmagan. Uni nima bilan bekor qilamiz?",
     "ru": "Плохая правка не сохранена. Чем её отменить?",
     "en": "The bad change is not saved. How do we undo it?"
    },
    {
     "uz": "git restore va fayl nomini yozing.",
     "ru": "Напиши git restore и имя файла.",
     "en": "Type git restore and the file name."
    }
   ]
  }
 },
 "s5": {
  "say": {
   "uz": "To'rtinchi bekat: tajriba. Qora mavzuni sinab ko'ramiz, lekin ishlab turgan saytni buzmasdan. Qatorlarni tartibga qo'ying.",
   "ru": "Четвёртая станция — эксперимент. Попробуем тёмную тему, не ломая рабочий сайт. Расставь строки по порядку.",
   "en": "Fourth stop: experiment. Let’s try a dark theme without breaking the working site. Put the lines in order."
  },
  "why": {
   "mergeHere": {
    "uz": "merge hali qora-tema ustida turganda yozildi. Oldin main ustiga o'tish kerak.",
    "ru": "merge написали, ещё стоя на qora-tema. Сначала нужно перейти на main.",
    "en": "merge was typed while still on qora-tema. You need to switch to main first."
   },
   "noAdd": {
    "uz": "commit tayyorlov qutisi bo'sh paytda ishladi.",
    "ru": "commit сработал при пустой подготовке.",
    "en": "commit ran while staging was empty."
   }
  },
  "hints": [
   {
    "uz": "Tajribani main ustida qilmaymiz. Oldin nima kerak?",
    "ru": "Эксперимент делают не на main. Что нужно сначала?",
    "en": "We don't experiment on main. What do we need first?"
   },
   {
    "uz": "Yangi branch, add, commit, main'ga qaytish va merge.",
    "ru": "Новая ветка, add, commit, назад на main и merge.",
    "en": "A new branch, add, commit, back to main, and merge."
   }
  ]
 },
 "s6": {
  "say": {
   "uz": "Beshinchi bekat: konflikt. Ikkala branch ham sarlavhani o'zgartiribdi. Mening loyihalarim degan nom qolishi kerak.",
   "ru": "Пятая станция — конфликт. Обе ветки поменяли заголовок. Должно остаться «Мои проекты».",
   "en": "Fifth stop: conflict. Both branches changed the heading. The name My projects should stay."
  },
  "ask": {
   "R2": {
    "uz": "Gitga hal bo'lganini ayting",
    "ru": "Скажи Git, что решено",
    "en": "Tell Git it’s resolved"
   },
   "R3": {
    "uz": "Birlashtirishni yakunlang",
    "ru": "Заверши слияние",
    "en": "Finish the merge"
   },
   "R1": {
    "uz": "Kerakli versiyani qoldiradigan tugmani bosing",
    "ru": "Нажми кнопку, которая оставит нужную версию",
    "en": "Tap the button that keeps the right version"
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "Topshiriqni o'qing: qaysi sarlavha qolishi kerak?",
     "ru": "Прочитай задание: какой заголовок должен остаться?",
     "en": "Read the task: which title should stay?"
    },
    {
     "uz": "U tepada, hozirgi versiyada: Accept Current Change.",
     "ru": "Он сверху, в текущей версии: Accept Current Change.",
     "en": "It is on top, in the current version: Accept Current Change."
    }
   ],
   "R2": [
    {
     "uz": "Fayl tayyor. Buni Git'ga aytish kerak.",
     "ru": "Файл готов. Об этом нужно сказать Git.",
     "en": "The file is ready. Git has to be told."
    },
    {
     "uz": "Faylni qutiga soladigan buyruqni yozing.",
     "ru": "Напиши команду, которая кладёт файл в коробку.",
     "en": "Type the command that puts the file into the box."
    }
   ],
   "R3": [
    {
     "uz": "Birlashtirish hali tugamadi: versiya saqlanmagan.",
     "ru": "Слияние ещё не закончено: версия не сохранена.",
     "en": "The merge isn't finished yet: the version isn't saved."
    },
    {
     "uz": "git commit, keyin -m va qo'shtirnoq ichida nom.",
     "ru": "git commit, потом -m и подпись в кавычках.",
     "en": "git commit, then -m and a message in quotes."
    }
   ]
  }
 },
 "s7": {
  "say": {
   "uz": "Oltinchi bekat: internet. GitHub saytida repozitoriy ochamiz, saytni yuboramiz va Pages xizmatini yoqamiz.",
   "ru": "Шестая станция — интернет. Создаём репозиторий на GitHub, отправляем сайт и включаем Pages.",
   "en": "Sixth stop: the internet. We create a repository on GitHub, send the site and turn on Pages."
  },
  "right": {
   "uz": "Mana u! Portfolio saytingiz endi internetda, havolasi ham bor.",
   "ru": "Вот он! Твой сайт-портфолио теперь в интернете, и у него есть ссылка.",
   "en": "There it is! Your portfolio site is online now, and it has a link."
  }
 },
 "s8": {
  "say": {
   "uz": "Yettinchi bekat: jamoa. Do'stingiz saytingizga aloqa bo'limini qo'shmoqchi va so'rov yubordi.",
   "ru": "Седьмая станция — команда. Друг хочет добавить на твой сайт раздел контактов и прислал запрос.",
   "en": "Seventh stop: the team. Your friend wants to add a contact section to your site and sent a request."
  },
  "no": {
   "R1": [
    {
     "uz": "Bu bo'limda o'zgargan qatorlar yo'q. Files changed bo'limini oching.",
     "ru": "В этом разделе нет изменённых строк. Открой Files changed.",
     "en": "That section doesn’t show the changed lines. Open Files changed."
    },
    {
     "uz": "Yangi so'rov shart emas: do'stingizning commiti o'sha so'rovda.",
     "ru": "Новый запрос не нужен: commit друга уже в том же запросе.",
     "en": "No new request needed: your friend’s commit is already in the same request."
    },
    {
     "uz": "GitHub saytida birlashtirildi. Uyga olib kelish uchun pull kerak.",
     "ru": "Слили на GitHub. Чтобы забрать домой, нужен pull.",
     "en": "It was merged on GitHub. To bring it home you need pull."
    }
   ]
  },
  "hints": {
   "R1": [
    {
     "uz": "So'rovning qaysi bo'limi o'zgargan fayllarni ko'rsatadi?",
     "ru": "Какая вкладка запроса показывает изменённые файлы?",
     "en": "Which tab of the request shows the changed files?"
    }
   ],
   "R2": [
    {
     "uz": "Do'st o'sha branchga yana commit yubordi. So'rov buni ko'radimi?",
     "ru": "Друг отправил ещё один commit в ту же ветку. Видит ли это запрос?",
     "en": "The friend pushed one more commit to the same branch. Does the request see it?"
    }
   ],
   "R3": [
    {
     "uz": "Yangilik GitHub'da, kompyuterda esa yo'q.",
     "ru": "Новое есть на GitHub, а на компьютере его нет.",
     "en": "The new part is on GitHub but not on the computer."
    }
   ]
  }
 },
 "s9": {
  "say": {
   "uz": "Endi katta sinov: men vaziyat aytaman, siz kerakli buyruqni tanlaysiz.",
   "ru": "Теперь большая проверка: я называю ситуацию, ты выбираешь команду.",
   "en": "Now the big check: I describe a situation, you choose the command."
  },
  "cases": [
   {
    "uz": "Maktabdagi yangi kompyuter, sayt yo'q",
    "ru": "Новый компьютер в школе, сайта нет",
    "en": "A new computer at school, no site"
   },
   {
    "uz": "Saqladim, lekin GitHub saytida ko'rinmayapti",
    "ru": "Сохранил, но на GitHub не видно",
    "en": "I saved, but it doesn’t show on GitHub"
   },
   {
    "uz": "Git push ni qabul qilmadi",
    "ru": "Git не принял push",
    "en": "Git rejected the push"
   },
   {
    "uz": "Saytni buzmasdan g'oyani sinamoqchiman",
    "ru": "Хочу попробовать идею, не ломая сайт",
    "en": "I want to try an idea without breaking the site"
   },
   {
    "uz": "Qanday versiyalar borligini ko'rmoqchiman",
    "ru": "Хочу увидеть, какие версии уже есть",
    "en": "I want to see which versions exist"
   }
  ],
  "no": {
   "clone": {
    "uz": "Bu buyruq butun loyihani yangi kompyuterga ko'chiradi. Bu yerda boshqa narsa kerak.",
    "ru": "Эта команда копирует весь проект на новый компьютер. Здесь нужно другое.",
    "en": "This command copies the whole project to a new computer. Something else is needed here."
   },
   "push": {
    "uz": "Bu buyruq saqlangan versiyalarni GitHub saytiga yuboradi. Bu yerda boshqa narsa kerak.",
    "ru": "Эта команда отправляет сохранённые версии на GitHub. Здесь нужно другое.",
    "en": "This command sends saved versions to GitHub. Something else is needed here."
   },
   "pull": {
    "uz": "Bu buyruq GitHub saytidagi yangilikni olib keladi. Bu yerda boshqa narsa kerak.",
    "ru": "Эта команда забирает новое с GitHub. Здесь нужно другое.",
    "en": "This command brings the new changes from GitHub. Something else is needed here."
   },
   "switch": {
    "uz": "Bu buyruq yangi branch ochadi. Bu yerda boshqa narsa kerak.",
    "ru": "Эта команда создаёт новую ветку. Здесь нужно другое.",
    "en": "This command makes a new branch. Something else is needed here."
   },
   "log": {
    "uz": "Bu buyruq Tarixni ko'rsatadi. Bu yerda boshqa narsa kerak.",
    "ru": "Эта команда показывает историю. Здесь нужно другое.",
    "en": "This command shows the history. Something else is needed here."
   },
   "restore": {
    "uz": "Bu buyruq faylni saqlangan holatiga qaytaradi. Bu yerda boshqa narsa kerak.",
    "ru": "Эта команда возвращает файл к сохранённому виду. Здесь нужно другое.",
    "en": "This command brings a file back to its saved state. Something else is needed here."
   }
  },
  "hints": [
   {
    "uz": "Ish qayoqqa boryapti: GitHub'gami, GitHub'danmi yoki kompyuterda qoladimi?",
    "ru": "Куда идёт работа: на GitHub, с GitHub или остаётся на компьютере?",
    "en": "Which way does the work go: to GitHub, from GitHub, or does it stay on the computer?"
   }
  ]
 },
 "s10": {
  "say": {
   "uz": "Oxirgi vazifa. Endi buyruqlarni aytmayman. Portfolioga to'rtinchi kartochkani qo'shing: pastdagi tugmalardan birini bosing, masalan O'yin, u index.html fayliga yangi loyiha kartochkasini yozadi. Keyin uni internetdagi saytda chiqaring. Butun yo'l sizning qo'lingizda!",
   "ru": "Последнее задание. Команды я больше не подсказываю. Добавь в портфолио четвёртую карточку: нажми одну из кнопок внизу, например «Игра», она допишет в index.html карточку нового проекта. Потом выведи её на сайт в интернете. Весь путь — в твоих руках!",
   "en": "The last task. I won’t tell you the commands anymore. Add a fourth card to the portfolio: press one of the buttons below, for example Game, and it writes a new project card into index.html. Then get it onto the site online. The whole path is in your hands!"
  },
  "check": [
   {
    "uz": "O'zgarish nom bilan saqlandi",
    "ru": "Изменение сохранено с подписью",
    "en": "The change is saved with a message"
   },
   {
    "uz": "GitHub saytiga yuborildi",
    "ru": "Отправлено на GitHub",
    "en": "Sent to GitHub"
   },
   {
    "uz": "Havola kartochkani ko'rsatyapti",
    "ru": "Ссылка показывает карточку",
    "en": "The link shows the card"
   }
  ],
  "right": {
   "uz": "Bravo! Butun yo'lni o'zingiz bosib o'tdingiz.",
   "ru": "Браво! Весь путь пройден, и всё это твоя работа.",
   "en": "Bravo! You walked the whole path yourself."
  },
  "hints": [
   {
    "uz": "Yo'l o'sha: yangilik, quti, versiya, GitHub.",
    "ru": "Путь тот же: новинка, коробка, версия, GitHub.",
    "en": "The same path: something new, the box, a version, GitHub."
   },
   {
    "uz": "Pastdagi tugma, keyin add, nomi bilan commit va push.",
    "ru": "Кнопка внизу, потом add, commit с подписью и push.",
    "en": "A button below, then add, commit with a message, and push."
   }
  ]
 },
 "e2": {
  "say": [
   {
    "uz": "Darsning boshida men Git faqat katta kompaniyalar uchun degan edim. Endi bilamiz: unday emas. Siz o'zingiz versiyalarni saqlaysiz, buzilgan faylni qutqarasiz, g'oyani branch ustida sinaysiz, do'st bilan birga ishlaysiz va saytingiz internetda turibdi.",
    "ru": "В начале урока я сказал, что Git — только для больших компаний. Теперь знаем: это не так. Ты сам сохраняешь версии, спасаешь испорченный файл, пробуешь идеи в ветке, работаешь вместе с другом, и твой сайт есть в интернете.",
    "en": "At the start I said Git was only for big companies. Now we know that’s not true. You save versions yourself, rescue a broken file, try ideas on a branch, work with a friend, and your site is online."
   },
   {
    "uz": "Bu havolani ota-onangizga, do'stlaringizga yuboring: bu birinchi haqiqiy portfolio saytingiz! Keyingi kursda esa Telegram-bot yaratasiz.",
    "ru": "Отправь эту ссылку родителям и друзьям: это твой первый настоящий сайт-портфолио! А на следующем курсе ты создашь Telegram-бота.",
    "en": "Send this link to your parents and friends: it’s your first real portfolio site! In the next course you’ll make a Telegram bot."
   }
  ],
  "roles": [
   {
    "uz": "papka va init",
    "ru": "papka va init",
    "en": "papka va init",
    "one": true
   },
   {
    "uz": "add va commit",
    "ru": "add va commit",
    "en": "add va commit",
    "one": true
   },
   {
    "uz": "diff va restore",
    "ru": "diff va restore",
    "en": "diff va restore",
    "one": true
   },
   {
    "uz": "branch va merge",
    "ru": "branch va merge",
    "en": "branch va merge",
    "one": true
   },
   {
    "uz": "konflikt",
    "ru": "konflikt",
    "en": "konflikt",
    "one": true
   },
   {
    "uz": "push va Pages",
    "ru": "push va Pages",
    "en": "push va Pages",
    "one": true
   },
   {
    "uz": "so'rov va pull",
    "ru": "so'rov va pull",
    "en": "so'rov va pull",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Kurs tugadi: Git va GitHub",
   "ru": "Курс пройден: Git и GitHub",
   "en": "Course complete: Git and GitHub"
  }
 }
};
