// Тексты урока 12 — дословно из docs/resheniya-git/urok-12/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "12-dars. clone va pull: uyda va maktabda",
  "ru": "Урок 12. clone и pull: дома и в школе",
  "en": "Lesson 12. clone and pull: at home and at school"
 },
 "ui": {
  "next": {
   "uz": "Pull Request: GitHub saytida branch va birlashtirish",
   "ru": "Pull Request: ветка на GitHub и слияние",
   "en": "Pull Request: a branch on GitHub and merging"
  },
  "home": {
   "uz": "Uy",
   "ru": "Дом",
   "en": "Home"
  },
  "school": {
   "uz": "Maktab",
   "ru": "Школа",
   "en": "School"
  }
 },
 "h2": {
  "say": [
   {
    "uz": "Men maktabdaman. Bu kompyuterda saytim yo'q, papkalar bo'm-bo'sh. Lekin sayt GitHub saytida turibdi-ku! git clone va manzilni yozdim. Nima paydo bo'ladi deb o'ylaysiz?",
    "ru": "Я в школе. На этом компьютере моего сайта нет, папки пустые. Но сайт ведь лежит на GitHub! Я написал git clone и адрес. Как думаешь, что появится?",
    "en": "I’m at school. My site isn’t on this computer; the folders are empty. But the site is on GitHub! I typed git clone and the address. What do you think will appear?"
   },
   {
    "uz": "Zo'r, saytim maktabda ham bor! Endi rejam shunday: shu yerda o'zgartiraman va push qilaman. Uyga borsam, uydagi kompyuterda ham sayt o'zi yangilangan bo'ladi. To'g'rimi? Javobini dars oxirida topamiz.",
    "ru": "Здорово, мой сайт есть и в школе! План такой: поменяю здесь и сделаю push. Приду домой — а на домашнем компьютере сайт уже сам обновился. Так? Ответ найдём в конце урока.",
    "en": "Great, my site is at school too! Here’s my plan: I’ll change it here and push. When I get home, the site on my home computer will have updated by itself. Right? We’ll find out at the end of the lesson."
   }
  ],
  "opts": [
   {
    "uz": "Butun tarixi bilan sayt papkasi",
    "ru": "Папка сайта со всей историей",
    "en": "The site folder with its whole history"
   },
   {
    "uz": "Faqat index.html",
    "ru": "Только index.html",
    "en": "Only index.html"
   },
   {
    "uz": "Bo'sh papka",
    "ru": "Пустая папка",
    "en": "An empty folder"
   },
   {
    "uz": "Sayt brauzerda ochiladi",
    "ru": "Сайт откроется в браузере",
    "en": "The site opens in the browser"
   }
  ],
  "askDone": {
   "uz": "Topishmoq: uydagi kompyuter o'zi yangilanadimi?",
   "ru": "Загадка: домашний компьютер обновится сам?",
   "en": "Riddle: will the home computer update by itself?"
  }
 },
 "s1": {
  "steps": [
   {
    "uz": "Yashil Code tugmasidan https bilan boshlanadigan manzilni nusxalab, git clone'dan keyin qo'yamiz. Clone, ya'ni to'liq nusxa olish degani.",
    "ru": "С зелёной кнопки Code копируем адрес, который начинается с https, и вставляем после git clone. Clone — это полная копия.",
    "en": "From the green Code button we copy the address that starts with https and paste it after git clone. Clone means making a full copy."
   },
   {
    "uz": "Mana, sayt papkasi paydo bo'ldi. Ichiga kirib, tarixni ko'ramiz: hamma commit joyida, xuddi uydagidek.",
    "ru": "Вот появилась папка сайта. Заходим внутрь и смотрим историю: все commit на месте, как дома.",
    "en": "There’s the site folder. We go inside and look at the history: every commit is there, just like at home."
   },
   {
    "uz": "Diqqat qiling: GitHub manzili ham o'zi saqlangan, origin allaqachon bor. remote add shart emas.",
    "ru": "Внимание: адрес GitHub тоже сохранился сам, origin уже есть. remote add не нужен.",
    "en": "Note: the GitHub address was saved automatically too; origin is already there. No need for remote add."
   }
  ],
  "help": [
   {
    "uz": "Maktab kompyuteridagi papkaga va tarixga qarang.",
    "ru": "Смотри на папку и историю на школьном компьютере.",
    "en": "Look at the folder and the history on the school computer."
   },
   {
    "uz": "clone repozitoriyni butun tarixi bilan ko'chiradi va manzilni eslab qoladi.",
    "ru": "clone копирует репозиторий со всей историей и запоминает адрес.",
    "en": "clone copies the repository with its whole history and remembers the address."
   },
   {
    "uz": "Sevimli o'yinni yangi telefonga saqlangan joylari bilan birga yuklab olishga o'xshaydi.",
    "ru": "Как скачать любимую игру на новый телефон вместе с сохранениями.",
    "en": "Like downloading your favourite game onto a new phone, saves and all."
   }
  ]
 },
 "s2": {
  "steps": [
   {
    "uz": "Maktabda yangi abzas qo'shdik: add, commit, push. GitHub'da yangi doiracha chiqdi. Ketishdan oldin GitHub'dan chiqamiz: Sign out.",
    "ru": "В школе добавили абзац: add, commit, push. На GitHub появился новый кружок. Перед уходом выходим из GitHub: Sign out.",
    "en": "At school we added a paragraph: add, commit, push. A new circle appeared on GitHub. Before leaving, we sign out of GitHub."
   },
   {
    "uz": "Endi uyga qaytdik. Qarang: uydagi saytda yangi abzas yo'q, Tarixda ham o'sha doiracha yo'q.",
    "ru": "Теперь вернулись домой. Смотри: на домашнем сайте нового абзаца нет, и в истории этого кружка нет.",
    "en": "Now we’re back home. Look: the home site doesn’t have the new paragraph, and that circle isn’t in the history either."
   },
   {
    "uz": "git pull yozamiz. Pull, ya'ni tortib olish degani. Doiracha GitHub tomondan uyga uchib keldi, sayt yangilandi.",
    "ru": "Пишем git pull. Pull — значит «подтянуть». Кружок прилетел с GitHub домой, сайт обновился.",
    "en": "We type git pull. Pull means to fetch it down. The circle flew home from GitHub, and the site updated."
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
    "uz": "Unday emas: clone manzilni o'zi eslab qoladi. origin allaqachon bor.",
    "ru": "Не так: clone сам запоминает адрес. origin уже есть.",
    "en": "Not quite: clone remembers the address itself. origin is already there."
   },
   "R2": {
    "uz": "Hechqisi yo'q! Uydagi kompyuter o'zi hech narsa olmaydi. pull qilinmaguncha sayt eski.",
    "ru": "Почти! Домашний компьютер сам ничего не берёт. Пока нет pull, сайт старый.",
    "en": "Almost! The home computer doesn’t take anything by itself. Until you pull, the site is the old one."
   },
   "R3": {
    "uz": "Unday emas: GitHub saytida siz hali olmagan commit bor. Git uni yo'qotmaslik uchun push ni qabul qilmaydi.",
    "ru": "Не так: на GitHub есть commit, которого у тебя ещё нет. Чтобы его не потерять, Git push не примет.",
    "en": "Not quite: GitHub has a commit you don’t have yet. So it isn’t lost, Git won’t accept the push."
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "clone hamma narsani oladi. GitHub manzilini ham olarmikan?",
     "ru": "clone забирает всё. А адрес GitHub он тоже запоминает?",
     "en": "clone takes everything. Does it also remember the GitHub address?"
    }
   ],
   "R2": [
    {
     "uz": "Yangilik GitHub'da turibdi. Uni uyga kim olib keladi?",
     "ru": "Новинка лежит на GitHub. Кто принесёт её домой?",
     "en": "The new part is on GitHub. Who brings it home?"
    }
   ],
   "R3": [
    {
     "uz": "GitHub'da uydagi kompyuterda yo'q commit bor.",
     "ru": "На GitHub есть commit, которого дома нет.",
     "en": "GitHub has a commit that home does not have."
    }
   ]
  }
 },
 "s4": {
  "ask": {
   "R2": {
    "uz": "Sayt papkasiga kiring",
    "ru": "Зайди в папку сайта",
    "en": "Go into the site folder"
   },
   "R3": {
    "uz": "Maktabdagi o'zgarishlarni uyga olib keling",
    "ru": "Забери изменения со школы домой",
    "en": "Bring the school changes home"
   },
   "R1": {
    "uz": "Saytni maktab kompyuteriga ko'chirib oling",
    "ru": "Скачай сайт на школьный компьютер",
    "en": "Copy the site onto the school computer"
   }
  },
  "why": {
   "noUrl": {
    "uz": "Qayerdan nusxalashni yozing: GitHub manzilini qo'ying.",
    "ru": "Напиши, откуда копировать: вставь адрес GitHub.",
    "en": "Say where to copy from: paste the GitHub address."
   },
   "badUrl": {
    "uz": "GitHub bunday repozitoriyni topmadi. Manzilni nusxalash tugmasi bilan oling.",
    "ru": "GitHub не нашёл такой репозиторий. Возьми адрес кнопкой «Копировать».",
    "en": "GitHub couldn’t find that repository. Get the address with the Copy button."
   },
   "notRepo": {
    "uz": "Siz hali sayt papkasida emassiz. Oldin cd bilan kiring.",
    "ru": "Ты ещё не в папке сайта. Сначала зайди через cd.",
    "en": "You’re not in the site folder yet. Go in with cd first."
   },
   "cloneAgain": {
    "uz": "Bu kompyuterda sayt allaqachon bor. Yangilash uchun pull kifoya.",
    "ru": "На этом компьютере сайт уже есть. Чтобы обновить, хватит pull.",
    "en": "The site is already on this computer. pull is enough to update it."
   }
  }
 },
 "s5": {
  "steps": [
   {
    "uz": "Uyda pull qilishni unutib, futer qo'shdik va commit qildik. push… Git qabul qilmadi!",
    "ru": "Дома забыли про pull, добавили футер и сделали commit. push… Git не принял!",
    "en": "At home we forgot to pull, added a footer and committed. push… Git refused!"
   },
   {
    "uz": "Qo'rqmang: GitHub'da maktabdagi commit bor, bizda yo'q. Git o'sha ishni asrayapti.",
    "ru": "Не бойся: на GitHub есть школьный commit, а у нас его нет. Git бережёт ту работу.",
    "en": "Don't worry: GitHub has the school commit, and we don't. Git is protecting that work."
   },
   {
    "uz": "Bir marta sozlaymiz: pull birlashtirsin. Keyin git pull, minus minus no edit: shunda muharrir ochilmaydi. Ikki tarix birlashdi.",
    "ru": "Один раз настраиваем: pull пусть сливает. Потом git pull, минус минус no edit: тогда редактор не откроется. Две истории слились.",
    "en": "We set it once: pull should merge. Then git pull, minus minus no edit: that way the editor doesn’t open. The two histories merged."
   },
   {
    "uz": "Endi push o'tdi. Ishni pull bilan boshlasangiz, bunday kam bo'ladi.",
    "ru": "Теперь push прошёл. Начинай работу с pull — и такое будет редко.",
    "en": "Now push went through. Start work with pull, and this will rarely happen."
   }
  ]
 },
 "s6": {
  "say": {
   "uz": "Maktabdagi bir kun. Qatorlarni to'g'ri tartibga qo'ying: ishni boshlashdan oldin nima qilinadi?",
   "ru": "Один день в школе. Расставь строки по порядку: что делают перед началом работы?",
   "en": "A day at school. Put the lines in order: what do you do before you start work?"
  },
  "why": {
   "pullLast": {
    "uz": "Ish kunini pull bilan boshlaymiz: oldin yangilikni olamiz, keyin o'zgartiramiz.",
    "ru": "День начинают с pull: сначала забираем новое, потом меняем.",
    "en": "Start the day with pull: first get the new changes, then make yours."
   },
   "pushBeforeCommit": {
    "uz": "push saqlashdan oldin ishladi: yuboradigan narsa yo'q edi.",
    "ru": "push сработал до сохранения: отправлять было нечего.",
    "en": "push ran before saving: there was nothing to send."
   }
  },
  "hints": [
   {
    "uz": "Kecha boshqa kompyuterda ishlagan bo'lsak, kunni nimadan boshlaymiz?",
    "ru": "Если вчера работали на другом компьютере, с чего начать день?",
    "en": "If we worked on another computer yesterday, how do we start the day?"
   },
   {
    "uz": "pull, o'zgarish, add, commit, push.",
    "ru": "pull, правка, add, commit, push.",
    "en": "pull, the change, add, commit, push."
   }
  ]
 },
 "s7": {
  "say": {
   "uz": "Men ham ikki kompyuterda ishladim, lekin bir qator ishlamadi. Qaysi biri? Bosib, tuzating.",
   "ru": "Я тоже работал на двух компьютерах, но одна строка не сработала. Какая? Нажми и исправь.",
   "en": "I worked on two computers too, but one line didn’t work. Which one? Tap it and fix it."
  },
  "why": {
   "R1": {
    "uz": "pull to'g'ri, lekin terminal sayt papkasida emas. Birinchi qator sayt papkasiga kirishi kerak edi.",
    "ru": "pull верный, но терминал не в папке сайта. Первая строка должна была зайти в папку сайта.",
    "en": "The pull is right, but the terminal isn’t in the site folder. The first line should have gone into it."
   },
   "R2": {
    "uz": "clone so'zidan keyin manzil yo'q.",
    "ru": "После clone нет адреса.",
    "en": "There’s no address after clone."
   },
   "R3": {
    "uz": "GitHub saytida yangi commit bor. Oldin pull qilish kerak.",
    "ru": "На GitHub есть новый commit. Сначала нужен pull.",
    "en": "GitHub has a new commit. You need to pull first."
   }
  }
 },
 "s8": {
  "say": {
   "uz": "Endi o'zingiz: maktab kompyuterida saytni oling. Pastdagi tugma bilan yangilik qo'shing, masalan Yangilik qo'shish: u index.html fayliga yoziladi. Uni saqlab, yuboring va Sign out qiling. Keyin uyga qaytib, yangilikni olib keling.",
   "ru": "Теперь твоя очередь: на школьном компьютере скачай сайт. Добавь новинку кнопкой внизу, например «Добавить новость»: она запишется в index.html. Сохрани, отправь и сделай Sign out. Потом вернись домой и забери новинку.",
   "en": "Now on your own: get the site on the school computer. Add something with a button below, for example Add news: it goes into index.html. Save it, send it and sign out. Then go home and bring the update over."
  },
  "check": [
   {
    "uz": "Maktabda clone qilindi",
    "ru": "В школе сделан clone",
    "en": "Cloned at school"
   },
   {
    "uz": "Push qilindi",
    "ru": "Push выполнен",
    "en": "Pushed"
   },
   {
    "uz": "Uyda pull qilindi",
    "ru": "Дома сделан pull",
    "en": "Pulled at home"
   },
   {
    "uz": "Ikkala kompyuterda ham yangilik bor",
    "ru": "Новинка есть на обоих компьютерах",
    "en": "The update is on both computers"
   }
  ],
  "right": {
   "uz": "Ajoyib! Endi saytingiz ustida istalgan kompyuterda ishlay olasiz.",
   "ru": "Отлично! Теперь ты можешь работать над сайтом на любом компьютере.",
   "en": "Great! Now you can work on your site from any computer."
  },
  "hints": [
   {
    "uz": "Maktab kompyuterida sayt hali yo'q. Uni qaysi buyruq olib keladi?",
    "ru": "На школьном компьютере сайта ещё нет. Какая команда его скачает?",
    "en": "The school computer has no site yet. Which command downloads it?"
   },
   {
    "uz": "Maktabda clone, cd, yangilik, add, commit, push. Uyda esa pull.",
    "ru": "В школе clone, cd, новинка, add, commit, push. А дома pull.",
    "en": "At school: clone, cd, something new, add, commit, push. At home: pull."
   }
  ]
 },
 "e2": {
  "say": [
   {
    "uz": "Darsning boshida men uydagi kompyuter o'zi yangilanadi degan edim. Endi bilamiz: unday emas. Kompyuterlar o'zi gaplashmaydi. Yangilik uyga faqat git pull bilan keladi.",
    "ru": "В начале урока я думал, что домашний компьютер обновится сам. Теперь знаем: это не так. Компьютеры сами не общаются. Новое приходит домой только через git pull.",
    "en": "At the start I thought the home computer would update by itself. Now we know it doesn’t. Computers don’t talk to each other on their own. Updates come home only through git pull."
   },
   {
    "uz": "Demak: yangi kompyuterda bir marta clone, ishdan oldin pull, keyin push. Do'stim yordam bermoqchi: uning o'zgarishini qanday tekshiraman? Keyingi darsda!",
    "ru": "Итак: на новом компьютере один раз clone, перед работой pull, после — push. Друг хочет помочь: как проверить его правку? На следующем уроке!",
    "en": "So: clone once on a new computer, pull before work, push after. My friend wants to help: how do I check his change? In the next lesson!"
   }
  ],
  "roles": [
   {
    "uz": "clone — bir marta",
    "ru": "clone — bir marta",
    "en": "clone — bir marta",
    "one": true
   },
   {
    "uz": "pull — ishdan oldin",
    "ru": "pull — ishdan oldin",
    "en": "pull — ishdan oldin",
    "one": true
   },
   {
    "uz": "push — ishdan keyin",
    "ru": "push — ishdan keyin",
    "en": "push — ishdan keyin",
    "one": true
   },
   {
    "uz": "rejected → avval pull",
    "ru": "rejected → avval pull",
    "en": "rejected → avval pull",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: Pull Request: GitHub saytida branch va birlashtirish",
   "ru": "Следующий урок: Pull Request: ветка на GitHub и слияние",
   "en": "Next lesson: Pull Request: a branch on GitHub and merging"
  }
 }
};
