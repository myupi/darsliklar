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
    "uz": "GitHub sahifasida yashil Code tugmasi bor. HTTPS manzilini nusxalaymiz va git clone so'zidan keyin qo'yamiz. Clone, ya'ni to'liq nusxa olish degani.",
    "ru": "На странице GitHub есть зелёная кнопка Code. Копируем адрес HTTPS и вставляем после git clone. Clone — это полная копия.",
    "en": "On the GitHub page there’s a green Code button. We copy the HTTPS address and paste it after git clone. Clone means making a full copy."
   },
   {
    "uz": "Mana, sayt papkasi paydo bo'ldi. Ichiga kirib, tarixni ko'ramiz: hamma commit joyida, xuddi uydagidek.",
    "ru": "Вот появилась папка сайта. Заходим внутрь и смотрим историю: все commit на месте, как дома.",
    "en": "There’s the site folder. We go inside and look at the history: every commit is there, just like at home."
   },
   {
    "uz": "Diqqat: GitHub manzili ham o'zi saqlangan, origin allaqachon bor. remote add shart emas.",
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
    "uz": "Maktabda yangi abzas qo'shdik: add, commit, push. GitHub tomonda yangi doiracha paydo bo'ldi.",
    "ru": "В школе добавили новый абзац: add, commit, push. На стороне GitHub появился новый кружок.",
    "en": "At school we added a new paragraph: add, commit, push. A new circle appeared on the GitHub side."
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
    "uz": "Oz qoldi! Uydagi kompyuter o'zi hech narsa olmaydi. pull qilinmaguncha sayt eski.",
    "ru": "Почти! Домашний компьютер сам ничего не берёт. Пока нет pull, сайт старый.",
    "en": "Almost! The home computer doesn’t take anything by itself. Until you pull, the site is the old one."
   },
   "R3": {
    "uz": "Unday emas: GitHub saytida siz hali olmagan commit bor. Git uni yo'qotmaslik uchun push ni qabul qilmaydi.",
    "ru": "Не так: на GitHub есть commit, которого у тебя ещё нет. Чтобы его не потерять, Git push не примет.",
    "en": "Not quite: GitHub has a commit you don’t have yet. So it isn’t lost, Git won’t accept the push."
   }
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
    "uz": "Endi boshqa holat. Uyda pull qilishni unutib, darrov futer qo'shdik va commit qildik. push… Git qabul qilmadi!",
    "ru": "Теперь другой случай. Дома забыли сделать pull, сразу добавили футер и сделали commit. push… Git не принял!",
    "en": "Now another case. At home we forgot to pull, added a footer straight away and committed. push… Git didn’t accept it!"
   },
   {
    "uz": "Qo'rqmang, bu buzilish emas. GitHub saytida maktabdagi commit bor, bizda esa yo'q. Git maktabdagi ishingizni asrayapti.",
    "ru": "Не бойся, это не поломка. На GitHub есть школьный commit, а у нас его нет. Git бережёт твою школьную работу.",
    "en": "Don’t worry, nothing’s broken. GitHub has the school commit, and we don’t. Git is protecting your school work."
   },
   {
    "uz": "Bir marta sozlab qo'yamiz: pull birlashtirish qilsin. Keyin git pull, minus minus no edit. Ikki tarix birlashdi, mana, ikki strelkali doiracha.",
    "ru": "Один раз настроим, чтобы pull делал слияние. Потом git pull, минус минус no-edit. Две истории соединились — вот кружок с двумя стрелками.",
    "en": "We set it once so pull does a merge. Then git pull, minus minus no-edit. The two histories joined: here’s a circle with two arrows."
   },
   {
    "uz": "Endi push qabul qilindi. Eslab qoling: ishni boshlashdan oldin pull qilsangiz, bunday holat kam bo'ladi.",
    "ru": "Теперь push принят. Запомни: если делать pull перед началом работы, такое бывает редко.",
    "en": "Now the push is accepted. Remember: if you pull before you start work, this rarely happens."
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
    "uz": "push qabul qilinmadi: pull eng oxirida qolib ketibdi. U boshida bo'lishi kerak.",
    "ru": "push не приняли: pull оказался в самом конце. Он должен быть в начале.",
    "en": "The push wasn’t accepted: pull ended up at the very end. It should come first."
   },
   "pushBeforeCommit": {
    "uz": "push saqlashdan oldin ishladi: yuboradigan narsa yo'q edi.",
    "ru": "push сработал до сохранения: отправлять было нечего.",
    "en": "push ran before saving: there was nothing to send."
   }
  }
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
   "uz": "Endi o'zingiz: maktab kompyuterida saytni oling, yangilik qo'shing va yuboring. Keyin uyga qaytib, yangilikni olib keling.",
   "ru": "Теперь сам: на школьном компьютере скачай сайт, добавь новинку и отправь. Потом вернись домой и забери новинку.",
   "en": "Now on your own: get the site on the school computer, add something new and send it. Then go home and bring the update over."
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
  }
 },
 "e2": {
  "say": [
   {
    "uz": "Darsning boshida men uydagi kompyuter o'zi yangilanadi degan edim. Endi bilamiz: unday emas. Kompyuterlar o'zi gaplashmaydi. Yangilik uyga faqat git pull bilan keladi.",
    "ru": "В начале урока я думал, что домашний компьютер обновится сам. Теперь знаем: это не так. Компьютеры сами не общаются. Новое приходит домой только через git pull.",
    "en": "At the start I thought the home computer would update by itself. Now we know it doesn’t. Computers don’t talk to each other on their own. Updates come home only through git pull."
   },
   {
    "uz": "Demak, yangi kompyuterda bir marta clone, ishdan oldin pull, ishdan keyin push. Endi do'stim saytimga yordam bermoqchi. Uning o'zgarishini saytga qo'shishdan oldin qanday tekshiraman? Keyingi darsda!",
    "ru": "Итак: на новом компьютере один раз clone, перед работой pull, после работы push. А теперь мой друг хочет помочь с сайтом. Как проверить его правку, прежде чем она попадёт на сайт? На следующем уроке!",
    "en": "So: clone once on a new computer, pull before work, push after work. Now my friend wants to help with my site. How do I check his change before it goes onto the site? In the next lesson!"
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
