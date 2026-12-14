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
    "uz": "Sinfdoshim saytimga galereya qo'shmoqchi. U o'z branchini GitHub saytiga yubordi. Qarang, sahifada sariq yozuv paydo bo'ldi: Compare and pull request.",
    "ru": "Одноклассник хочет добавить на мой сайт галерею. Он отправил свою ветку на GitHub. Смотри, на странице появилась жёлтая полоса: Compare & pull request.",
    "en": "My classmate wants to add a gallery to my site. He sent his branch to GitHub. Look, a yellow bar appeared on the page: Compare & pull request."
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
    "uz": "Avval sinfdoshim nima qilganini ko'ramiz. U galereya degan branch ochdi, commit qildi va bu branchni GitHub saytiga yubordi.",
    "ru": "Сначала посмотрим, что сделал одноклассник. Он создал ветку galereya, сделал commit и отправил эту ветку на GitHub.",
    "en": "First let’s see what my classmate did. He made a branch called galereya, committed, and sent that branch to GitHub."
   },
   {
    "uz": "GitHub yangi branchni ko'rdi va sariq yozuvda taklif qilyapti: Compare and pull request. Bosamiz.",
    "ru": "GitHub увидел новую ветку и предлагает в жёлтой полосе: Compare & pull request. Нажимаем.",
    "en": "GitHub saw the new branch and offers it in the yellow bar: Compare & pull request. We tap it."
   },
   {
    "uz": "Tepada ikkita nom: qayerga, ya'ni main, va qayerdan, ya'ni galereya. Sarlavha va qisqa izoh yozamiz.",
    "ru": "Сверху два имени: куда — main, и откуда — galereya. Пишем заголовок и короткое описание.",
    "en": "At the top there are two names: where to, main, and where from, galereya. We write a title and a short description."
   },
   {
    "uz": "Create pull request. Mana, so'rov ochildi, yashil Open belgisi bor. Pull Request, ya'ni ko'rib chiqib qo'shish so'rovi degani. Hozircha hech narsa birlashmadi.",
    "ru": "Create pull request. Вот, запрос открыт, есть зелёная метка Open. Pull Request — это просьба посмотреть и влить. Пока ничего не слито.",
    "en": "Create pull request. There, the request is open, with a green Open label. A Pull Request is a request to review and merge. Nothing has been merged yet."
   }
  ],
  "help": [
   {
    "uz": "Qayerga va qayerdan degan nomlarga, orasidagi strelkaga qarang.",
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
    "uz": "Files changed bo'limini ochamiz. Yashil qatorlar qo'shilgan, xuddi diff buyrug'idagidek. Galereya bo'limi va uchta rasm.",
    "ru": "Открываем Files changed. Зелёные строки — добавленные, как в diff. Раздел галереи и три картинки.",
    "en": "We open Files changed. The green lines are added ones, just like in diff. A gallery section and three pictures."
   },
   {
    "uz": "Men izoh qoldiraman: rasmlarga alt yozing. Sinfdoshim shu branch ustida yangi commit qilib, yana push qildi. Qarang: so'rovda ikkinchi commit paydo bo'ldi. Yangi so'rov kerak emas.",
    "ru": "Я оставляю комментарий: добавь alt к картинкам. Одноклассник сделал новый commit в той же ветке и снова push. Смотри: в запросе появился второй commit. Новый запрос не нужен.",
    "en": "I leave a comment: add alt to the pictures. My classmate made a new commit on the same branch and pushed again. Look: a second commit appeared in the request. No new request needed."
   },
   {
    "uz": "Endi hammasi joyida. Merge pull request, keyin Confirm merge. Belgi binafsha rangga o'zgardi: Merged. Tarixda ikki strelkali doiracha.",
    "ru": "Теперь всё в порядке. Merge pull request, потом Confirm merge. Метка стала фиолетовой: Merged. В истории — кружок с двумя стрелками.",
    "en": "Now everything’s fine. Merge pull request, then Confirm merge. The label turned purple: Merged. The history shows a circle with two arrows."
   },
   {
    "uz": "Lekin bu GitHub saytida bo'ldi. Uydagi kompyuterga galereyani olib kelish uchun main ustiga o'tib, git pull qilamiz.",
    "ru": "Но это случилось на GitHub. Чтобы галерея пришла на домашний компьютер, встаём на main и делаем git pull.",
    "en": "But that happened on GitHub. To bring the gallery to the home computer, we switch to main and do git pull."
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
    "uz": "O'zgarishingiz uchun branch oching",
    "ru": "Создай ветку для своей правки",
    "en": "Make a branch for your change"
   }
  },
  "why": {
   "pushMain": {
    "uz": "Siz main degan branchni yubordingiz. So'rovda solishtiradigan narsa qolmaydi. O'z branchingizni yuboring.",
    "ru": "Ты отправил main. В запросе нечего будет сравнивать. Отправь свою ветку.",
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
  }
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
   "ru": "Теперь сам: добавь свою правку на сайт через запрос. Я тоже проверю и оставлю комментарий.",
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
   "ru": "Отлично! Ты работал как настоящая команда: запрос, проверка, слияние.",
   "en": "Great! You worked like a real team: request, review, merge."
  }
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
