// Тексты урока 13 — дословно из docs/resheniya-git/urok-13/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "13-dars. Pull Request: GitHub saytida branch va birlashtirish",
  "ru": "Урок 13. Pull Request: ветка на GitHub и слияние",
  "en": "Lesson 13. Pull Request: a branch on GitHub and merging"
 },
 "ui": {
  "next": {
   "uz": "Vercel: GitHub'dagi sayt bir bosishda internetda",
   "ru": "Vercel: сайт из GitHub одним нажатием",
   "en": "Vercel: your GitHub site online in one click"
  },
  "comment": {
   "uz": "Izoh",
   "ru": "Комментарий",
   "en": "Comment"
  }
 },
 "s1": {
  "say": [
   {
    "uz": "Hammuallif sinfdoshim saytimga galereya qo'shmoqchi. U branchini GitHub'ga yubordi. Qarang, sariq yozuv chiqdi: Compare and pull request.",
    "ru": "Одноклассник, соавтор проекта, хочет добавить галерею. Он отправил ветку на GitHub. Смотри, жёлтая полоса: Compare and pull request.",
    "en": "My classmate, a collaborator, wants to add a gallery. He sent his branch to GitHub. Look, a yellow bar: Compare and pull request."
   },
   {
    "uz": "Pull request… Bu git pull buyrug'ining o'zi-ku, faqat inglizcha! Demak, galereya saytimga o'zi tushib keladi, hech narsa bosmasam ham bo'ladi. Shundaymi? Javobini dars oxirida topamiz.",
    "ru": "Pull request… Это же git pull, только на английском! Значит, галерея сама попадёт на мой сайт, можно ничего не нажимать. Так? Ответ найдём в конце урока.",
    "en": "Pull request… That’s just git pull in English! So the gallery will land on my site by itself, and I don’t need to tap anything. Right? We’ll find out at the end of the lesson."
   }
  ],
  "askDone": {
   "uz": "Topishmoq: Pull Request o'zgarishni o'zi qo'shadimi?",
   "ru": "Загадка: Pull Request сам добавляет изменения?",
   "en": "Riddle: does a Pull Request add the change by itself?"
  }
 },
 "s2": {
  "steps": [
   {
    "uz": "Sinfdoshim galereya degan branch ochdi, commit qildi va uni GitHub'ga yubordi.",
    "ru": "Одноклассник открыл ветку galereya, сделал commit и отправил её на GitHub.",
    "en": "My classmate opened a galereya branch, committed and sent it to GitHub."
   },
   {
    "uz": "GitHub sariq yozuvda taklif qilyapti: Compare and pull request. Bosamiz.",
    "ru": "GitHub предлагает жёлтой надписью: Compare and pull request. Жмём.",
    "en": "GitHub suggests it in yellow: Compare and pull request. We press it."
   },
   {
    "uz": "Qayerga: main, qayerdan: galereya. Sarlavha va izoh yozamiz.",
    "ru": "Куда — main, откуда — galereya. Пишем заголовок и комментарий.",
    "en": "Where to: main, where from: galereya. We write a title and a comment."
   },
   {
    "uz": "Mana, so'rov ochildi: Open. Pull Request, ya'ni ko'rib chiqib qo'shish so'rovi degani. Hozircha hech narsa birlashmadi.",
    "ru": "Вот, запрос открыт: Open. Pull Request — это просьба посмотреть и добавить. Пока ничего не слилось.",
    "en": "There, the request is open: Open. A Pull Request is a request to review and add. Nothing has merged yet."
   }
  ],
  "help": [
   {
    "uz": "Qayerga va qayerdan degan nomlarga, o'rtasidagi strelkaga qarang.",
    "ru": "Смотри на «куда» и «откуда» и на стрелку между ними.",
    "en": "Look at the where-to and where-from names and the arrow between them."
   },
   {
    "uz": "Pull Request bir branchni boshqasiga qo'shishni so'raydi, lekin hali hech narsani birlashtirmaydi.",
    "ru": "Pull Request просит влить одну ветку в другую, но пока ничего не сливает.",
    "en": "A Pull Request asks to merge one branch into another, but doesn’t merge anything yet."
   },
   {
    "uz": "Inshoni o'qituvchiga tekshirishga berishga o'xshaydi: u darrov jurnalga yozilmaydi.",
    "ru": "Как сдать сочинение учителю на проверку: в журнал оно сразу не попадает.",
    "en": "Like handing your essay to the teacher to check: it doesn’t go straight into the gradebook."
   }
  ]
 },
 "s3": {
  "steps": [
   {
    "uz": "Files changed: yashil qatorlar qo'shilgan, xuddi diff'dagidek. Galereya va uchta rasm.",
    "ru": "Files changed: зелёные строки добавлены, как в diff. Галерея и три фото.",
    "en": "Files changed: green lines are added, like in diff. A gallery and three photos."
   },
   {
    "uz": "Izoh qoldiraman: rasmlarga alt yozing. Sinfdoshim yangi commit qilib, yana push qildi: so'rovda ikkinchi commit. Yangi so'rov kerak emas.",
    "ru": "Оставляю комментарий: допиши alt к фото. Одноклассник сделал новый commit и снова push: в запросе второй commit. Новый запрос не нужен.",
    "en": "I leave a comment: add alt to the photos. My classmate made a new commit and pushed again: a second commit in the request. No new request needed."
   },
   {
    "uz": "Merge pull request, keyin Confirm merge. Belgi binafsha: Merged.",
    "ru": "Merge pull request, потом Confirm merge. Значок фиолетовый: Merged.",
    "en": "Merge pull request, then Confirm merge. The badge is purple: Merged."
   },
   {
    "uz": "Bu GitHub'da bo'ldi. Uyga galereyani olish uchun main'da git pull qilamiz.",
    "ru": "Это было на GitHub. Чтобы получить галерею дома, на main делаем git pull.",
    "en": "That happened on GitHub. To get the gallery at home, we run git pull on main."
   }
  ]
 },
 "s4": {
  "say": {
   "uz": "Qani, o'ylab ko'ring.",
   "ru": "Ну-ка, подумай.",
   "en": "Go on, think."
  },
  "no": {
   "R1": {
    "uz": "Unday emas: so'rov ochilgani hali birlashtirildi degani emas. Sayt eski.",
    "ru": "Не так: открытый запрос — ещё не слияние. Сайт старый.",
    "en": "Not quite: an open request isn’t a merge yet. The site is the old one."
   },
   "R2": {
    "uz": "Oz qoldi! Shu branchga yangi commit push qilinsa, so'rov o'zi yangilanadi.",
    "ru": "Почти! Если в ту же ветку отправить новый commit, запрос обновится сам.",
    "en": "Almost! If you push a new commit to the same branch, the request updates by itself."
   },
   "R3": {
    "uz": "Unday emas: birlashtirish GitHub saytida bo'ldi. Uydagi kompyuter pull qilinmaguncha eski.",
    "ru": "Не так: слияние было на GitHub. Домашний компьютер старый, пока нет pull.",
    "en": "Not quite: the merge happened on GitHub. The home computer stays old until you pull."
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "So'rov hali iltimos, xolos. Merge bosilganmi?",
     "ru": "Запрос пока только просьба. Нажимали ли Merge?",
     "en": "The request is only a request so far. Was Merge clicked?"
    }
   ],
   "R2": [
    {
     "uz": "So'rov bitta commit'ga emas, butun branchga bog'langan.",
     "ru": "Запрос связан со всей веткой, а не с одним commit.",
     "en": "The request is tied to the whole branch, not to one commit."
    }
   ],
   "R3": [
    {
     "uz": "Merge GitHub'da bo'ldi. Uydagi kompyuter buni biladimi?",
     "ru": "Merge был на GitHub. Знает ли об этом домашний компьютер?",
     "en": "The merge was on GitHub. Does the home computer know about it?"
    }
   ]
  }
 },
 "s5": {
  "ask": {
   "R2": {
    "uz": "Branchni GitHub saytiga yuboring",
    "ru": "Отправь ветку на GitHub",
    "en": "Send the branch to GitHub"
   },
   "R3": {
    "uz": "Birlashtirilgan saytni uyga olib keling",
    "ru": "Забери слитый сайт домой",
    "en": "Bring the merged site home"
   },
   "R1": {
    "uz": "Menyu uchun yangi branch oching, nomi menyu",
    "ru": "Создай новую ветку для меню, имя — menyu",
    "en": "Make a new branch for the menu, named menyu"
   }
  },
  "why": {
   "pushMain": {
    "uz": "Siz main degan branchni yubordingiz. So'rovda solishtiradigan narsa qolmaydi. O'z branchingizni yuboring.",
    "ru": "На GitHub ушла ветка main. В запросе нечего будет сравнивать. Отправь свою ветку.",
    "en": "You pushed main. The request would have nothing to compare. Push your own branch."
   },
   "noBranchName": {
    "uz": "origin so'zidan keyin branch nomini yozing.",
    "ru": "После origin напиши имя ветки.",
    "en": "Write the branch name after origin."
   },
   "notMain": {
    "uz": "Siz hali menyu ustidasiz. Oldin main ustiga o'ting.",
    "ru": "Ты ещё на menyu. Сначала перейди на main.",
    "en": "You’re still on menyu. Switch to main first."
   }
  }
 },
 "s6": {
  "say": {
   "uz": "Galereya bilan butun yo'lni bosib o'tdik. Endi kartochkalarni to'g'ri tartibga qo'ying: terminal qayerda, GitHub qayerda?",
   "ru": "Мы прошли весь путь с галереей. Теперь расставь карточки по порядку: где терминал, где GitHub?",
   "en": "We went through the whole path with the gallery. Now put the cards in order: which are the terminal, which are GitHub?"
  },
  "why": {
   "prBeforePush": {
    "uz": "So'rov branch yuborilmasdan oldin ochilmoqchi bo'ldi: GitHub hali uni bilmaydi.",
    "ru": "Запрос пытались открыть до push: GitHub ещё не знает эту ветку.",
    "en": "The request was opened before the push: GitHub doesn’t know that branch yet."
   },
   "pullBeforeMerge": {
    "uz": "pull birlashtirishdan oldin bo'ldi: uyga olib keladigan yangi narsa yo'q edi.",
    "ru": "pull был до слияния: домой приносить было нечего.",
    "en": "The pull came before the merge: there was nothing new to bring home."
   }
  },
  "hints": [
   {
    "uz": "So'rovni faqat GitHub'ga yuborilgan branch uchun ochish mumkin.",
    "ru": "Запрос открывают только для ветки, которая уже на GitHub.",
    "en": "A request can be opened only for a branch that is already on GitHub."
   },
   {
    "uz": "Branch, commit, push, so'rov, Merge va oxirida pull.",
    "ru": "Ветка, commit, push, запрос, Merge и в конце pull.",
    "en": "A branch, commit, push, the request, Merge, and pull at the end."
   }
  ]
 },
 "s7": {
  "say": {
   "uz": "Bu yerda uch kishi so'rov bilan adashibdi. Har birida nimani tuzatish kerak?",
   "ru": "Тут трое запутались с запросом. Что исправить у каждого?",
   "en": "Here, three people got mixed up with a request. What needs fixing in each case?"
  },
  "why": {
   "R1": {
    "uz": "Branch emas, main yuborilgan. So'rovda ko'rsatadigan narsa yo'q.",
    "ru": "Отправили не ветку, а main. В запросе нечего показать.",
    "en": "They pushed main, not the branch. The request has nothing to show."
   },
   "R2": {
    "uz": "Tuzatish uchun yangi so'rov shart emas: o'sha branchga commit va push kifoya.",
    "ru": "Для правки новый запрос не нужен: хватит commit и push в ту же ветку.",
    "en": "You don’t need a new request for a fix: a commit and push to the same branch is enough."
   },
   "R3": {
    "uz": "GitHub saytida birlashtirildi, uyda esa pull qilinmagan.",
    "ru": "Слили на GitHub, а дома не сделали pull.",
    "en": "It was merged on GitHub, but nobody pulled at home."
   }
  }
 },
 "s8": {
  "say": {
   "uz": "Endi o'zingiz: o'z o'zgarishingizni so'rov orqali saytga qo'shing. Men ham tekshirib, izoh qoldiraman.",
   "ru": "Теперь твоя очередь: добавь свою правку на сайт через запрос. Я тоже проверю и оставлю комментарий.",
   "en": "Now on your own: add your change to the site through a request. I’ll review it and leave a comment too."
  },
  "kodi": {
   "uz": "Bitta so'zni o'zgartiring, keyin birlashtiramiz.",
   "ru": "Поменяй одно слово, и сольём.",
   "en": "Change one word, and then we’ll merge."
  },
  "check": [
   {
    "uz": "Branch ochildi",
    "ru": "Ветка создана",
    "en": "Branch made"
   },
   {
    "uz": "So'rov ochildi",
    "ru": "Запрос открыт",
    "en": "Request opened"
   },
   {
    "uz": "Izohga ko'ra tuzatildi",
    "ru": "Исправлено по комментарию",
    "en": "Fixed after the comment"
   },
   {
    "uz": "Birlashtirildi",
    "ru": "Слито",
    "en": "Merged"
   },
   {
    "uz": "Uyda pull qilindi",
    "ru": "Дома сделан pull",
    "en": "Pulled at home"
   }
  ],
  "right": {
   "uz": "Ajoyib! Haqiqiy jamoa kabi ishladingiz: so'rov, tekshiruv, birlashtirish.",
   "ru": "Отлично! Всё как в настоящей команде: запрос, проверка, слияние.",
   "en": "Great! You worked like a real team: request, review, merge."
  },
  "hints": [
   {
    "uz": "Oldin o'z branchingizni yarating, keyin pastdagi tugma bilan yangilik qo'shing.",
    "ru": "Сначала создай свою ветку, потом добавь новинку кнопкой внизу.",
    "en": "First create your own branch, then add something new with a button below."
   },
   {
    "uz": "push'dan keyin so'rov oching. Izohga yangi commit bilan javob bering, keyin Merge.",
    "ru": "После push открой запрос. На комментарий ответь новым commit, потом Merge.",
    "en": "After push, open a request. Answer the comment with a new commit, then Merge."
   }
  ]
 },
 "e1": {
  "say": [
   {
    "uz": "Darsning boshida men Pull Request bu git pull, o'zgarish o'zi qo'shiladi degan edim. Endi bilamiz: unday emas. Bu so'rov: ko'rib chiqing va qo'shing. Merge bosilmaguncha hech narsa birlashmaydi.",
    "ru": "В начале урока я думал, что Pull Request — это git pull и изменения добавятся сами. Теперь знаем: это не так. Это просьба: посмотри и влей. Пока не нажали Merge, ничего не сливается.",
    "en": "At the start I thought a Pull Request was git pull and the change would add itself. Now we know that’s not true. It’s a request: review it and merge it. Nothing is merged until someone taps Merge."
   },
   {
    "uz": "Demak, branch va push, so'rov, tekshiruv va izoh, tuzatish o'sha branchga, birlashtirish, uyda pull. Siz endi butun yo'lni bilasiz! Keyingi darsda sayt so'rovdagi o'zgarishni hammadan oldin qanday ko'rsatishini bilib olamiz.",
    "ru": "Итак: ветка и push, запрос, проверка и комментарий, правка в ту же ветку, слияние, дома pull. Теперь ты знаешь весь путь! На следующем уроке узнаем, как сайт показывает правку из запроса раньше, чем её увидят все.",
    "en": "So: branch and push, request, review and comment, fix on the same branch, merge, pull at home. Now you know the whole path! In the next lesson we’ll see how a site shows a change from a request before everyone else sees it."
   }
  ],
  "roles": [
   {
    "uz": "branch va push",
    "ru": "branch va push",
    "en": "branch va push",
    "one": true
   },
   {
    "uz": "Pull Request — so'rov",
    "ru": "Pull Request — so'rov",
    "en": "Pull Request — so'rov",
    "one": true
   },
   {
    "uz": "izoh → o'sha branchga commit",
    "ru": "izoh → o'sha branchga commit",
    "en": "izoh → o'sha branchga commit",
    "one": true
   },
   {
    "uz": "Merge, keyin uyda pull",
    "ru": "Merge, keyin uyda pull",
    "en": "Merge, keyin uyda pull",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: Vercel: GitHub'dagi sayt bir bosishda internetda",
   "ru": "Следующий урок: Vercel: сайт из GitHub одним нажатием",
   "en": "Next lesson: Vercel: your GitHub site online in one click"
  }
 }
};
