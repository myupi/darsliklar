// Тексты урока 5 — дословно из docs/resheniya-git/urok-05/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "5-dars. Tarix: log va diff",
  "ru": "Урок 5. История: log и diff",
  "en": "Lesson 5. History: log and diff"
 },
 "ui": {
  "next": {
   "uz": "Buzilgan faylni qutqaramiz: restore",
   "ru": "Спасаем испорченный файл: restore",
   "en": "Rescuing a broken file: restore"
  }
 },
 "s1": {
  "say": [
   {
    "uz": "Kecha saytimda nimanidir o'zgartirdim, lekin aynan nimani, eslay olmayapman. Sayt qandaydir boshqacha. Git ham index.html o'zgarganini aytyapti.",
    "ru": "Вчера я что-то поменял на сайте, но что именно — не помню. Сайт какой-то не такой. И Git говорит, что index.html изменился.",
    "en": "Yesterday I changed something on my site, but I can’t remember what exactly. The site looks off. And Git says index.html has changed."
   },
   {
    "uz": "Mayli, eski va yangi faylni yonma-yon ochib, qatorma-qator ko'z bilan solishtiraman. Boshqa yo'li yo'q-ku, to'g'rimi? Javobini dars oxirida topamiz.",
    "ru": "Ладно, открою старый и новый файл рядом и сравню строку за строкой глазами. Другого способа ведь нет, так? Ответ найдём в конце урока.",
    "en": "Fine, I’ll open the old and new file side by side and compare them line by line by eye. There’s no other way, right? We’ll find out at the end of the lesson."
   }
  ],
  "askDone": {
   "uz": "Topishmoq: o'zgarishni faqat ko'z bilan topish mumkinmi?",
   "ru": "Загадка: изменения можно найти только глазами?",
   "en": "Riddle: can you only find changes by eye?"
  }
 },
 "s2": {
  "steps": [
   {
    "uz": "git log har bir commit haqida to'liq yozadi: raqami, muallifi, sanasi va nomi. Uzun ro'yxatdan q harfi bilan chiqasiz.",
    "ru": "git log пишет о каждом commit всё: номер, автора, дату и подпись. Из длинного списка выходят клавишей q.",
    "en": "git log shows each commit in full: number, author, date and message. You leave a long list with the q key."
   },
   {
    "uz": "Qisqasi: git log minus minus oneline. Har bir commit bitta qatorda. Eng yangisi tepada.",
    "ru": "Короче: git log минус минус oneline. Каждый commit в одну строку. Самый новый — сверху.",
    "en": "Shorter: git log minus minus oneline. Each commit on one line. The newest is at the top."
   },
   {
    "uz": "Tepadagi HEAD yozuviga qarang. HEAD, ya'ni «siz shu yerdasiz» belgisi degani: u main bilan birga hozir qayerda turganimizni ko'rsatadi. Tarix bitta: chiziqda yangisi o'ngda, terminalda tepada.",
    "ru": "Смотри на надпись HEAD сверху. HEAD — это значок «ты здесь»: вместе с main он показывает, где мы сейчас. История одна: на линии новое справа, в терминале — сверху.",
    "en": "Look at HEAD at the top. HEAD is the “you are here” mark: together with main it shows where we are now. One history: on the line the newest is on the right, in the terminal at the top."
   }
  ],
  "help": [
   {
    "uz": "Terminaldagi qatorlarga va Tarix doirachalariga qarang: har bir qator bitta doiracha.",
    "ru": "Смотри на строки в терминале и кружки истории: каждая строка — один кружок.",
    "en": "Look at the terminal lines and the history circles: each line is one circle."
   },
   {
    "uz": "git log tarixni yangisidan eskisiga qarab o'qiydi.",
    "ru": "git log читает историю от новой к старой.",
    "en": "git log reads the history from newest to oldest."
   },
   {
    "uz": "Yangiliklar lentasiga o'xshaydi: eng yangisi tepada.",
    "ru": "Как лента новостей: самое свежее сверху.",
    "en": "Like a news feed: the latest is at the top."
   }
  ]
 },
 "s3": {
  "say": {
   "uz": "Qani, o'ylab ko'ring.",
   "ru": "Ну-ка, подумай.",
   "en": "Go on, think."
  },
  "no": {
   "R1": {
    "uz": "Unday emas: oneline har bir commitni bitta qatorga yozadi. Commit to'rtta, qator ham to'rtta.",
    "ru": "Не так: oneline пишет каждый commit в одну строку. Commit четыре — и строк четыре.",
    "en": "Not quite: oneline puts each commit on one line. Four commits, four lines."
   },
   "R2": {
    "uz": "Hechqisi yo'q! Terminalda eng yangisi tepada turadi.",
    "ru": "Почти! В терминале самое новое сверху.",
    "en": "Almost! In the terminal the newest is at the top."
   },
   "R3": {
    "uz": "Unday emas: HEAD hozir turgan joyimizni ko'rsatadi, ya'ni main branchning oxirgi versiyasini.",
    "ru": "Не так: HEAD показывает, где мы сейчас: последнюю версию ветки main.",
    "en": "Not quite: HEAD shows where we are right now, the latest version of the main branch."
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "Qisqa log'da har bir commit bitta qator egallaydi.",
     "ru": "В коротком log каждый commit занимает одну строку.",
     "en": "In the short log each commit takes one line."
    }
   ],
   "R2": [
    {
     "uz": "log eng yangi versiyadan boshlanadi.",
     "ru": "log начинается с самой новой версии.",
     "en": "log starts with the newest version."
    }
   ],
   "R3": [
    {
     "uz": "HEAD hozir qayerda turganingizni ko'rsatadi.",
     "ru": "HEAD показывает, где ты сейчас стоишь.",
     "en": "HEAD shows where you are now."
    }
   ]
  }
 },
 "s4": {
  "ask": {
   "R2": {
    "uz": "To'liq tarixni ko'rsating",
    "ru": "Покажи полную историю",
    "en": "Show the full history"
   },
   "R2q": {
    "uz": "Oxirgi commit muallifi qaysi qatorda yozilgan? Shu qatorni bosing.",
    "ru": "В какой строке записан автор последнего commit? Нажми её.",
    "en": "Which line shows the author of the latest commit? Tap it."
   },
   "R1": {
    "uz": "Tarixni qisqa qilib ko'rsating",
    "ru": "Покажи историю коротко",
    "en": "Show the history in short"
   }
  },
  "why": {
   "online": {
    "uz": "Oz qoldi! So'zda bitta harf ortiqcha: oneline, ya'ni bir qator.",
    "ru": "Почти! В слове лишняя буква: oneline — «одна строка».",
    "en": "Almost! There’s an extra letter: oneline, as in one line."
   },
   "oneDash": {
    "uz": "Oneline oldida ikkita minus kerak.",
    "ru": "Перед oneline нужны два минуса.",
    "en": "oneline needs two minus signs in front."
   },
   "space": {
    "uz": "Minuslar bilan so'z o'rtasida bo'sh joy bo'lmaydi.",
    "ru": "Между минусами и словом пробела нет.",
    "en": "There’s no space between the minus signs and the word."
   }
  }
 },
 "s5": {
  "say": {
   "uz": "Rangni qaysi commitda o'zgartirgan edim? Tarixdan toping va o'sha qatorni bosing.",
   "ru": "В каком commit я поменял цвет? Найди в истории и нажми эту строку.",
   "en": "In which commit did I change the colour? Find it in the history and tap that line."
  },
  "no": {
   "first": [
    {
     "uz": "Unday emas: bu eng birinchi versiya, rang hali o'zgarmagan.",
     "ru": "Не так: это самая первая версия, цвет ещё не меняли.",
     "en": "Not quite: that’s the very first version; the colour hadn’t changed yet."
    },
    {
     "uz": "Oz qoldi! Bu commitda menyu qo'shilgan. Nomlarni o'qing.",
     "ru": "Почти! В этом commit добавили меню. Читай подписи.",
     "en": "Almost! That commit added the menu. Read the messages."
    },
    {
     "uz": "Bu eng oxirgisi, unda «Aloqa» qo'shilgan.",
     "ru": "Это последний, в нём добавили «Контакты».",
     "en": "That’s the latest; it added Contact."
    }
   ]
  },
  "right": {
   "uz": "Topdingiz! Nom yaxshi bo'lsa, kerakli versiya bir zumda topiladi.",
   "ru": "Нашёл! Когда подпись хорошая, нужная версия находится мгновенно.",
   "en": "Found it! With a good message, the right version turns up in a second."
  },
  "hints": {
   "R1": [
    {
     "uz": "Muallif Author so'zi bilan boshlanadigan qatorda yozilgan.",
     "ru": "Автор записан в строке, которая начинается со слова Author.",
     "en": "The author is on the line that starts with the word Author."
    },
    {
     "uz": "Oxirgi commit eng tepada turadi: eng yuqoridagi Author qatori kerak.",
     "ru": "Последний commit стоит сверху: нужна самая верхняя строка Author.",
     "en": "The latest commit is on top: you need the topmost Author line."
    }
   ],
   "R2": [
    {
     "uz": "Nomlar inglizcha: colour rang degani.",
     "ru": "Подписи по-английски: colour значит «цвет».",
     "en": "Look at the messages: which one is about colour?"
    },
    {
     "uz": "Change colour yozilgan qatorni toping.",
     "ru": "Найди строку с подписью Change colour.",
     "en": "Find the line that says Change colour."
    }
   ]
  }
 },
 "s6": {
  "steps": [
   {
    "uz": "Endi o'zgarishni ko'ramiz. Men sarlavhani o'zgartirdim, fayl qizarib ketdi. git diff yozamiz.",
    "ru": "Теперь посмотрим на само изменение. Я поменял заголовок, файл покраснел. Пишем git diff.",
    "en": "Now let’s see the change itself. I changed the heading, and the file turned red. We type git diff."
   },
   {
    "uz": "Minus belgili qizil qator olib tashlangan, plyus belgili yashil qator qo'shilgan. Mana, eski salom o'rniga yangisi turibdi.",
    "ru": "Красная строка с минусом убрана, зелёная с плюсом — добавлена. Вот, вместо старого приветствия — новое.",
    "en": "The red line with a minus was removed; the green line with a plus was added. Here, the new greeting replaced the old one."
   },
   {
    "uz": "Diqqat qiling: git diff faqat hali add qilinmagan o'zgarishni ko'rsatadi. add qilsak, diff bo'sh qoladi. Tayyorlov qutisidagini ko'rish uchun minus minus staged qo'shiladi.",
    "ru": "Внимание: git diff показывает только то, что ещё не добавлено через add. После add diff пустой. Чтобы увидеть подготовленное, добавляют минус минус staged.",
    "en": "Note: git diff only shows changes that haven’t been added yet. After add, diff is empty. To see what’s staged, you add minus minus staged."
   }
  ]
 },
 "s7": {
  "say": {
   "uz": "Qani, diff nima ko'rsatadi deb o'ylaysiz?",
   "ru": "Ну-ка, как думаешь, что покажет diff?",
   "en": "Go on, what do you think diff will show?"
  },
  "no": {
   "R1": {
    "uz": "Hechqisi yo'q! Qiymat almashganda eski qator minus bilan, yangisi plyus bilan chiqadi.",
    "ru": "Почти! Когда значение меняется, старая строка идёт с минусом, новая — с плюсом.",
    "en": "Almost! When a value changes, the old line shows with a minus and the new one with a plus."
   },
   "R2": {
    "uz": "Unday emas: o'zgarish bor, lekin u allaqachon tayyorlov qutisida. Oddiy diff uni ko'rsatmaydi.",
    "ru": "Не так: изменение есть, но оно уже в подготовке. Обычный diff его не показывает.",
    "en": "Not quite: the change is there, but it’s already staged. Plain diff doesn’t show it."
   }
  },
  "twin": {
   "uz": "Qator o'chirilsa, faqat minus belgili qator bo'ladi.",
   "ru": "Если строку удалили, будет только строка с минусом.",
   "en": "If a line is deleted, there’s only a line with a minus."
  },
  "hints": {
   "R1": [
    {
     "uz": "Minus oldin nima bo'lganini, plyus endi nima borligini ko'rsatadi.",
     "ru": "Минус показывает, что было, а плюс, что стало.",
     "en": "Minus shows what was there, plus shows what is there now."
    }
   ],
   "R2": [
    {
     "uz": "diff papkani quti bilan solishtiradi. O'zgarish esa hozir qayerda?",
     "ru": "diff сравнивает папку с коробкой. А где сейчас изменение?",
     "en": "diff compares the folder with the box. And where is the change now?"
    }
   ]
  }
 },
 "s8": {
  "say": [
   {
    "uz": "Voy, saytim oppoq bo'lib qoldi: ranglar ham, shriftlar ham yo'q! Kim buzdi ekan? Git index.html o'zgarganini aytyapti. diff bilan tekshirib ko'ring.",
    "ru": "Ой, мой сайт стал совсем белым: ни цветов, ни шрифтов! Кто же сломал? Git говорит, что index.html изменился. Проверь через diff.",
    "en": "Oh, my site went all white: no colours, no fonts! Who broke it? Git says index.html changed. Check with diff."
   }
  ],
  "ask": {
   "uz": "Saytni buzgan qatorni bosing",
   "ru": "Нажми строку, которая сломала сайт",
   "en": "Tap the line that broke the site"
  },
  "no": {
   "other": {
    "uz": "Bu qator o'zgarmagan, u shunchaki yonida ko'rsatilgan. Minus yoki plyus belgili qatorga qarang.",
    "ru": "Эта строка не менялась, её просто показали рядом. Смотри на строки с минусом или плюсом.",
    "en": "This line didn’t change; it’s just shown nearby. Look at the lines with a minus or a plus."
   }
  },
  "right": {
   "uz": "Topdingiz! Stil ulanadigan qator o'chib ketgan, shuning uchun sayt oppoq bo'lgan.",
   "ru": "Нашёл! Удалили строку, которая подключает стили, поэтому сайт стал белым.",
   "en": "You found it! The line that links the styles was deleted, so the site went white."
  }
 },
 "e1": {
  "say": [
   {
    "uz": "Darsning boshida men fayllarni ko'z bilan solishtiraman degan edim. Endi bilamiz: shart emas. git diff o'zi ko'rsatdi: nima olib tashlangan, nima qo'shilgan.",
    "ru": "В начале урока я собирался сравнивать файлы глазами. Теперь знаем: не нужно. git diff сам показал, что убрали и что добавили.",
    "en": "At the start I was going to compare the files by eye. Now we know there’s no need. git diff showed by itself what was removed and what was added."
   },
   {
    "uz": "Demak, log tarixni ko'rsatadi, eng yangisi tepada. diff esa o'zgarishni ko'rsatadi. Buzuq qatorni topdik. Faylni qanday qilib eski holiga qaytaramiz? Keyingi darsda!",
    "ru": "Итак: log показывает историю, новое сверху, а diff показывает изменения. Сломанную строку нашли. Как вернуть файл как было? На следующем уроке!",
    "en": "So: log shows the history, newest at the top, and diff shows the changes. We found the broken line. How do we get the file back to how it was? In the next lesson!"
   }
  ],
  "roles": [
   {
    "uz": "log --oneline — qisqa tarix",
    "ru": "log --oneline — qisqa tarix",
    "en": "log --oneline — qisqa tarix",
    "one": true
   },
   {
    "uz": "eng yangisi tepada",
    "ru": "eng yangisi tepada",
    "en": "eng yangisi tepada",
    "one": true
   },
   {
    "uz": "diff — nima o'zgardi",
    "ru": "diff — nima o'zgardi",
    "en": "diff — nima o'zgardi",
    "one": true
   },
   {
    "uz": "minus — olib tashlandi, plyus — qo'shildi",
    "ru": "minus — olib tashlandi, plyus — qo'shildi",
    "en": "minus — olib tashlandi, plyus — qo'shildi",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: Buzilgan faylni qutqaramiz: restore",
   "ru": "Следующий урок: Спасаем испорченный файл: restore",
   "en": "Next lesson: Rescuing a broken file: restore"
  }
 }
};
