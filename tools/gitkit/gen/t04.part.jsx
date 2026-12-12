// Тексты урока 4 — дословно из docs/resheniya-git/urok-04/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "4-dars. Versiyani saqlaymiz: add va commit",
  "ru": "Урок 4. Сохраняем версию: add и commit",
  "en": "Lesson 4. Saving a version: add and commit"
 },
 "ui": {
  "next": {
   "uz": "Tarix: log va diff",
   "ru": "История: log и diff",
   "en": "History: log and diff"
  },
  "folder": {
   "uz": "Papka",
   "ru": "Папка",
   "en": "Folder"
  },
  "stage": {
   "uz": "Tayyorlov",
   "ru": "Подготовка",
   "en": "Staging"
  },
  "history": {
   "uz": "Tarix",
   "ru": "История",
   "en": "History"
  },
  "change": {
   "uz": "O'zgartirish",
   "ru": "Изменить",
   "en": "Make a change"
  }
 },
 "h2": {
  "say": [
   {
    "uz": "Fayllar qizil edi. Ularni saqlash uchun commit qilish kerak, buni bilaman! Men git commit, minus m va nomni yozdim. Nima bo'ladi deb o'ylaysiz?",
    "ru": "Файлы были красные. Чтобы их сохранить, нужен commit, это я знаю! Я написал git commit, минус m и подпись. Как думаешь, что будет?",
    "en": "The files were red. To save them you make a commit, I know that! I typed git commit, minus m and a message. What do you think will happen?"
   },
   {
    "uz": "Voy, Git hech narsa saqlamadi! Lekin men baribir shunday o'ylayman: commit hamma fayllarni o'zi saqlashi kerak. Nimaga saqlamadi ekan? Javobini dars oxirida topamiz.",
    "ru": "Ой, Git ничего не сохранил! Но я всё равно думаю: commit должен сам сохранять все файлы. Почему же не сохранил? Ответ найдём в конце урока.",
    "en": "Oh, Git didn’t save anything! But I still think commit should save all the files by itself. So why didn’t it? We’ll find out at the end of the lesson."
   }
  ],
  "opts": [
   {
    "uz": "Tarixda doiracha paydo bo'ladi",
    "ru": "В истории появится кружок",
    "en": "A circle appears in the history"
   },
   {
    "uz": "Git: hech narsa qo'shilmagan, fayllar kuzatilmayapti",
    "ru": "Git: ничего не добавлено, файлы не отслеживаются",
    "en": "Git: nothing added, files untracked"
   },
   {
    "uz": "Fayllar o'chib ketadi",
    "ru": "Файлы удалятся",
    "en": "The files get deleted"
   },
   {
    "uz": "Qizil fatal xabari",
    "ru": "Красное сообщение fatal",
    "en": "A red fatal message"
   }
  ],
  "askDone": {
   "uz": "Topishmoq: commit hamma fayllarni o'zi saqlaydimi?",
   "ru": "Загадка: commit сам сохраняет все файлы?",
   "en": "Riddle: does commit save all the files by itself?"
  }
 },
 "s1": {
  "steps": [
   {
    "uz": "Saqlash ikki qadamdan iborat. Birinchisi git add. U faylni tayyorlov qutisiga soladi. Tayyorlov qutisi, ya'ni versiyaga kiradigan fayllar turgan joy degani. Qarang, index.html yashil bo'ldi.",
    "ru": "Сохранение — это два шага. Первый — git add. Он кладёт файл в подготовку. Подготовка — это место, где лежат файлы для будущей версии. Смотри, index.html стал зелёным.",
    "en": "Saving takes two steps. The first is git add. It puts a file into the staging area, the place for files that will go into the version. Look, index.html turned green."
   },
   {
    "uz": "Hamma fayllarni bittalab qo'shish shart emas. git add, bo'sh joy va nuqta: nuqta hozirgi papkadagi hamma narsa degani.",
    "ru": "Добавлять все файлы по одному не нужно. git add, пробел и точка: точка значит всё в текущей папке.",
    "en": "You don’t have to add every file one by one. git add, space, dot: the dot means everything in the current folder."
   },
   {
    "uz": "Ikkinchi qadam git commit. Minus m dan keyin qo'shtirnoq ichida nom yoziladi. Git tayyorlov qutisini suratga oldi: Tarix chizig'ida birinchi doiracha!",
    "ru": "Второй шаг — git commit. После минус m в кавычках пишут подпись. Git сфотографировал подготовку: на линии истории первый кружок!",
    "en": "The second step is git commit. After minus m you write the message in quotes. Git took a snapshot of the staging area: the first circle on the history line!"
   },
   {
    "uz": "Endi git status nima deydi? Hech narsa o'zgarmagan, hammasi saqlangan. Tayyorlov qutisi yana bo'sh.",
    "ru": "Что теперь скажет git status? Ничего не изменилось, всё сохранено. Подготовка снова пустая.",
    "en": "What does git status say now? Nothing has changed; everything is saved. The staging area is empty again."
   }
  ],
  "help": [
   {
    "uz": "Uchta qismga qarang: Papka, Tayyorlov va Tarix.",
    "ru": "Смотри на три зоны: Папка, Подготовка и История.",
    "en": "Look at the three zones: Folder, Staging and History."
   },
   {
    "uz": "add faylni tayyorlov qutisiga soladi. commit qutidagini versiya qilib saqlaydi.",
    "ru": "add кладёт файл в подготовку. commit сохраняет подготовленное как версию.",
    "en": "add puts a file into staging. commit saves what’s staged as a version."
   },
   {
    "uz": "Pochta posilkasiga o'xshaydi: oldin narsalarni qutiga solasiz, keyin yopib, ustiga yozasiz.",
    "ru": "Как посылка: сначала кладёшь вещи в коробку, потом заклеиваешь и подписываешь.",
    "en": "Like a parcel: first you put things in the box, then you seal it and write on it."
   }
  ]
 },
 "s2": {
  "say": {
   "uz": "Qani, o'ylab ko'ring: endi nima bo'ladi?",
   "ru": "Ну-ка, подумай: что будет теперь?",
   "en": "Go on, think: what happens now?"
  },
  "no": {
   "R1": {
    "uz": "Unday emas: add faqat ko'rsatilgan faylni soladi. Qolganlari qizilligicha qoladi.",
    "ru": "Не так: add кладёт только указанный файл. Остальные остаются красными.",
    "en": "Not quite: add only puts in the file you named. The rest stay red."
   },
   "R2": {
    "uz": "Oz qoldi! Versiyaga faqat tayyorlov qutisidagi fayl kiradi.",
    "ru": "Почти! В версию попадает только то, что в подготовке.",
    "en": "Almost! Only what’s in staging goes into the version."
   },
   "R3": {
    "uz": "Unday emas: faylni o'zgartirdik, Git buni darrov sezadi va qizil bilan modified deb ko'rsatadi.",
    "ru": "Не так: мы изменили файл, Git сразу это замечает и показывает красным modified.",
    "en": "Not quite: we changed the file, Git notices straight away and shows it in red as modified."
   }
  },
  "twin": {
   "uz": "Minus m ni unutsangiz, Git nom uchun alohida muharrir ochadi. Shuning uchun biz har doim minus m yozamiz.",
   "ru": "Если забыть минус m, Git откроет отдельный редактор для подписи. Поэтому мы всегда пишем минус m.",
   "en": "If you forget minus m, Git opens a separate editor for the message. That’s why we always write minus m."
  }
 },
 "s3": {
  "ask": {
   "R2": {
    "uz": "Versiyani nom bilan saqlang",
    "ru": "Сохрани версию с подписью",
    "en": "Save the version with a message"
   },
   "R3": {
    "uz": "style.css o'zgardi. Yangi versiyani saqlang",
    "ru": "style.css изменился. Сохрани новую версию",
    "en": "style.css changed. Save the new version"
   },
   "R1": {
    "uz": "Hamma fayllarni tayyorlov qutisiga soling",
    "ru": "Положи все файлы в подготовку",
    "en": "Put all the files into staging"
   }
  },
  "why": {
   "noM": {
    "uz": "Oz qoldi! Nomdan oldin minus m kerak, aks holda Git uni fayl nomi deb o'ylaydi.",
    "ru": "Почти! Перед подписью нужен минус m, иначе Git думает, что это имя файла.",
    "en": "Almost! You need minus m before the message, or Git thinks it’s a file name."
   },
   "noQuotes": {
    "uz": "Nom bir necha so'zdan iborat. Uni qo'shtirnoq ichiga oling.",
    "ru": "Подпись из нескольких слов. Возьми её в кавычки.",
    "en": "The message has several words. Put it in quotes."
   },
   "emptyMsg": {
    "uz": "Qo'shtirnoq ichi bo'sh. Git nomsiz commit qilmaydi.",
    "ru": "В кавычках пусто. Без подписи Git commit не сделает.",
    "en": "The quotes are empty. Git won’t commit without a message."
   },
   "noAdd": {
    "uz": "Tayyorlov qutisi bo'sh. Oldin git add qiling.",
    "ru": "Подготовка пустая. Сначала сделай git add.",
    "en": "Staging is empty. Do git add first."
   },
   "addNothing": {
    "uz": "git add qaysi faylni solishni bilmadi. Fayl nomini yoki nuqta yozing.",
    "ru": "git add не знает, какой файл класть. Напиши имя файла или точку.",
    "en": "git add doesn’t know which file to add. Write a file name or a dot."
   },
   "glued": {
    "uz": "add va nuqta orasida bo'sh joy kerak.",
    "ru": "Между add и точкой нужен пробел.",
    "en": "You need a space between add and the dot."
   }
  },
  "right": {
   "uz": "Barakalla! Yangi doiracha Tarixda.",
   "ru": "Молодец! Новый кружок в истории.",
   "en": "Well done! A new circle in the history."
  }
 },
 "s4": {
  "steps": [
   {
    "uz": "Endi saytga menyu qo'shamiz. Qarang, index.html qizarib ketdi: Git o'zgarishni sezdi.",
    "ru": "Теперь добавим на сайт меню. Смотри, index.html покраснел: Git заметил изменение.",
    "en": "Now let’s add a menu to the site. Look, index.html turned red: Git noticed the change."
   },
   {
    "uz": "Keyin add: fayl yashil bo'ldi. Keyin commit: Add menu nomi bilan ikkinchi doiracha.",
    "ru": "Потом add: файл позеленел. Потом commit: второй кружок с подписью Add menu.",
    "en": "Then add: the file turns green. Then commit: a second circle with the message Add menu."
   },
   {
    "uz": "Rangni o'zgartirdik, yana o'sha uch qadam. Mana, uchinchi doiracha.",
    "ru": "Поменяли цвет — снова те же три шага. Вот третий кружок.",
    "en": "We changed the colour, and it’s the same three steps again. Here’s the third circle."
   },
   {
    "uz": "Eslab qoling: o'zgartirdik, add, commit. Dasturchilar kun bo'yi shu ritmda ishlaydi.",
    "ru": "Запомни: изменил, add, commit. Программисты весь день работают в этом ритме.",
    "en": "Remember: change, add, commit. Programmers work in this rhythm all day."
   }
  ]
 },
 "s5": {
  "say": {
   "uz": "Saytga «Aloqa» bo'limini qo'shmoqchiman. Qatorlar aralashib ketibdi. Ularni o'qchalar bilan to'g'ri tartibga qo'ying.",
   "ru": "Хочу добавить раздел «Контакты». Строки перемешались. Расставь их стрелками в правильном порядке.",
   "en": "I want to add a Contact section. The lines got mixed up. Put them in the right order with the arrows."
  },
  "why": {
   "commitFirst": {
    "uz": "commit tayyorlov qutisi bo'sh paytda ishladi: hech narsa saqlanmadi.",
    "ru": "commit сработал, когда подготовка была пустой: ничего не сохранилось.",
    "en": "commit ran while staging was empty: nothing was saved."
   },
   "addFirst": {
    "uz": "Fayl hali o'zgarmagan paytda add qilindi. Qo'shadigan narsa yo'q edi.",
    "ru": "add сделали до изменения. Добавлять было нечего.",
    "en": "add ran before the change. There was nothing to add."
   },
   "statusEnd": {
    "uz": "Oxirgi status hammasi saqlanganini ko'rsatishi kerak, shuning uchun u eng oxirida turadi.",
    "ru": "Последний status должен показать, что всё сохранено, поэтому он в самом конце.",
    "en": "The last status should show that everything is saved, so it goes at the very end."
   }
  }
 },
 "s6": {
  "say": {
   "uz": "Men ham saqlamoqchi bo'ldim, lekin bir qator ishlamadi. Qaysi biri? Bosib, tuzating.",
   "ru": "Я тоже пытался сохранить, но одна строка не сработала. Какая? Нажми и исправь.",
   "en": "I tried to save too, but one line didn’t work. Which one? Tap it and fix it."
  },
  "why": {
   "R1": {
    "uz": "Nomdan oldin minus m tushib qolibdi.",
    "ru": "Перед подписью пропал минус m.",
    "en": "The minus m before the message is missing."
   },
   "R2": {
    "uz": "add nimani solishni bilmaydi: nuqta yoki fayl nomi kerak.",
    "ru": "add не знает, что класть: нужна точка или имя файла.",
    "en": "add doesn’t know what to add: it needs a dot or a file name."
   },
   "R3": {
    "uz": "Buyruq nomida bitta harf yetishmayapti.",
    "ru": "В названии команды не хватает буквы.",
    "en": "The command name is missing a letter."
   },
   "below": {
    "uz": "Bu qator to'g'ri. Muammo tepada.",
    "ru": "Эта строка верная. Проблема выше.",
    "en": "This line is right. The problem is higher up."
   }
  }
 },
 "s7": {
  "say": {
   "uz": "Endi o'zingiz: saytga bitta narsa qo'shing va uni yaxshi nom bilan saqlang.",
   "ru": "Теперь сам: добавь на сайт одну вещь и сохрани её с хорошей подписью.",
   "en": "Now on your own: add one thing to the site and save it with a good message."
  },
  "check": [
   {
    "uz": "Fayl tayyorlov qutisida",
    "ru": "Файл в подготовке",
    "en": "The file is staged"
   },
   {
    "uz": "Commit nom bilan qilindi",
    "ru": "Commit сделан с подписью",
    "en": "Commit made with a message"
   },
   {
    "uz": "Nom nima o'zgarganini aytadi",
    "ru": "Подпись говорит, что изменилось",
    "en": "The message says what changed"
   },
   {
    "uz": "Status: hammasi saqlangan",
    "ru": "Status: всё сохранено",
    "en": "Status: everything saved"
   }
  ],
  "why": {
   "weakMsg": {
    "uz": "Oz qoldi! Nom juda umumiy. Nima qo'shilganini yozing.",
    "ru": "Почти! Подпись слишком общая. Напиши, что добавилось.",
    "en": "Almost! The message is too general. Say what was added."
   }
  },
  "right": {
   "uz": "Ajoyib! Bu versiyani o'zingiz saqladingiz.",
   "ru": "Отлично! Эту версию ты сохранил сам.",
   "en": "Great! You saved this version yourself."
  }
 },
 "e2": {
  "say": [
   {
    "uz": "Darsning boshida men commit hamma fayllarni o'zi saqlaydi degan edim. Endi bilamiz: unday emas. Commit faqat tayyorlov qutisidagini saqlaydi. Quti bo'sh bo'lsa, saqlaydigan narsa yo'q.",
    "ru": "В начале урока я сказал, что commit сам сохраняет все файлы. Теперь знаем: это не так. Commit сохраняет только то, что в подготовке. Если она пустая, сохранять нечего.",
    "en": "At the start I said commit saves all the files by itself. Now we know that’s not true. Commit saves only what’s in staging. If it’s empty, there’s nothing to save."
   },
   {
    "uz": "Demak, o'zgartirdik, add, commit. Doirachalar ko'payib boryapti. Kim, qachon va nimani o'zgartirganini qanday ko'ramiz? Keyingi darsda!",
    "ru": "Итак: изменил, add, commit. Кружков становится всё больше. Как посмотреть, кто, когда и что поменял? На следующем уроке!",
    "en": "So: change, add, commit. The circles keep adding up. How do we see who changed what and when? In the next lesson!"
   }
  ],
  "roles": [
   {
    "uz": "add — tayyorlov qutisiga",
    "ru": "add — tayyorlov qutisiga",
    "en": "add — tayyorlov qutisiga",
    "one": true
   },
   {
    "uz": "commit -m — versiya va nom",
    "ru": "commit -m — versiya va nom",
    "en": "commit -m — versiya va nom",
    "one": true
   },
   {
    "uz": "status — nima o'zgardi",
    "ru": "status — nima o'zgardi",
    "en": "status — nima o'zgardi",
    "one": true
   },
   {
    "uz": "o'zgartir → add → commit",
    "ru": "o'zgartir → add → commit",
    "en": "o'zgartir → add → commit",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: Tarix: log va diff",
   "ru": "Следующий урок: История: log и diff",
   "en": "Next lesson: History: log and diff"
  }
 }
};
