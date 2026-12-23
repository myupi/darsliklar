// Тексты урока 9 — дословно из docs/resheniya-git/urok-09/02-redaktor.md (tools/gitkit/texts.mjs).
const TX = {
 "meta": {
  "uz": "9-dars. Konflikt: o'qiymiz va hal qilamiz",
  "ru": "Урок 9. Конфликт: прочитать и решить",
  "en": "Lesson 9. Conflict: read it and resolve it"
 },
 "ui": {
  "next": {
   "uz": "GitHub: repozitoriy, kirish va push",
   "ru": "GitHub: репозиторий, вход и push",
   "en": "GitHub: repository, sign-in and push"
  },
  "undo": {
   "uz": "Qaytarish",
   "ru": "Вернуть",
   "en": "Undo"
  }
 },
 "s1": {
  "say": [
   {
    "uz": "O'tgan safar savol qoldi: ikkala branch ham bitta qatorni o'zgartirsa nima bo'ladi? Mana, sinab ko'ramiz. main ustida sarlavha Kodi sayti, sarlavha degan branch ustida esa Kodi olami. Birlashtiramiz…",
    "ru": "В прошлый раз остался вопрос: что будет, если обе ветки поменяли одну строку? Вот, проверим. На main заголовок «Сайт Коди», а на ветке sarlavha — «Мир Коди». Сливаем…",
    "en": "Last time we had a question: what if both branches change the same line? Let’s test it. On main the heading is Kodi's site, and on the sarlavha branch it’s Kodi's world. Merging…"
   },
   {
    "uz": "Voy! Git CONFLICT deb yozdi, saytimda g'alati belgilar chiqdi. Git saytimni buzdi! Endi hammasini qaytadan yozamanmi? Javobini dars oxirida topamiz.",
    "ru": "Ой! Git написал CONFLICT, а на сайте появились странные значки. Git сломал мой сайт! Теперь всё писать заново? Ответ найдём в конце урока.",
    "en": "Oh no! Git wrote CONFLICT, and strange symbols appeared on my site. Git broke my site! Do I write it all again? We’ll find out at the end of the lesson."
   }
  ],
  "askDone": {
   "uz": "Topishmoq: konflikt saytni buzadimi?",
   "ru": "Загадка: конфликт ломает сайт?",
   "en": "Riddle: does a conflict break the site?"
  }
 },
 "s2": {
  "steps": [
   {
    "uz": "git status: index.html'ni ikkala branch o'zgartirgan. Buyruq qatorida, qavs ichida MERGING so'zi chiqdi: birlashtirish hali tugamagan.",
    "ru": "git status: index.html изменили обе ветки. В строке команды, в скобках, появилось слово MERGING: слияние ещё не закончено.",
    "en": "git status: both branches changed index.html. In the command line, in brackets, the word MERGING appeared: the merge isn't finished."
   },
   {
    "uz": "Faylda kichik belgilardan keyin bizning versiya, main'dagi: Kodi sayti. Tenglik belgilari ajratib turadi.",
    "ru": "В файле после знаков «меньше» наша версия, с main: «Сайт Коди». Знаки «равно» разделяют.",
    "en": "In the file, after the less-than signs is our version, from main: Kodi's site. The equals signs separate them."
   },
   {
    "uz": "Katta belgilar qatorigacha kelayotgan versiya, sarlavha degan branch tomondan: Kodi olami.",
    "ru": "До строки со знаками «больше» — входящая версия, с ветки sarlavha: «Мир Коди».",
    "en": "Up to the line of greater-than signs is the incoming version, from the sarlavha branch: Kodi's world."
   },
   {
    "uz": "Ikkala branch bitta qatorni o'zgartirdi, futerni esa Git o'zi birlashtirdi. Konflikt, ya'ni to'qnashuv degani: Git qaysi birini qoldirishni bilmaydi va sizdan so'raydi.",
    "ru": "Обе ветки поменяли одну строку, а футер Git слил сам. Конфликт, то есть столкновение: Git не знает, что оставить, и спрашивает тебя.",
    "en": "Both branches changed the same line, and Git merged the footer by itself. A conflict, that is, a clash: Git doesn't know which to keep, so it asks you."
   }
  ],
  "help": [
   {
    "uz": "Uchta belgi qatoriga va ikki rangga qarang.",
    "ru": "Смотри на три строки-метки и на два цвета.",
    "en": "Look at the three marker lines and the two colours."
   },
   {
    "uz": "Git ikki versiyani ko'rsatadi va qaysi biri qolishini sizdan so'raydi.",
    "ru": "Git показывает обе версии и спрашивает, какую оставить.",
    "en": "Git shows both versions and asks which one to keep."
   },
   {
    "uz": "Daftarning bitta katagiga ikki kishi yozgan: o'qituvchi qaysi birini qoldirishni so'raydi.",
    "ru": "В одной клетке тетради написали двое — учитель спрашивает, что оставить.",
    "en": "Two people wrote in the same box of a notebook: the teacher asks which to keep."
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
    "uz": "Unday emas: bizdagi versiya tepada, kichik belgilar bilan tenglik belgilari o'rtasida.",
    "ru": "Не так: наша версия сверху, между знаками «меньше» и знаками «равно».",
    "en": "Not quite: our version is on top, between the less-than signs and the equals signs."
   },
   "R2": {
    "uz": "Oz qoldi! Git belgilarni o'zi o'chirmaydi. Ular saytda ham ko'rinib qoladi.",
    "ru": "Почти! Git сам метки не уберёт. Они так и останутся на сайте.",
    "en": "Almost! Git won’t remove the markers by itself. They’ll stay on the site too."
   },
   "R3": {
    "uz": "Unday emas: uzoq qatorlardagi o'zgarishlarni Git o'zi birlashtiradi. Konflikt bitta qator yoki yonma-yon qatorlar o'zgarganda chiqadi.",
    "ru": "Не так: правки в далёких строках Git сливает сам. Конфликт бывает, когда поменяли одну строку или соседние.",
    "en": "Not quite: Git merges changes on lines far apart by itself. A conflict happens when the same line or lines next to each other change."
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "HEAD siz turgan branch degani.",
     "ru": "HEAD значит «ветка, на которой ты стоишь».",
     "en": "HEAD means the branch you are on."
    }
   ],
   "R2": [
    {
     "uz": "Git uchun bu belgilar fayldagi oddiy matn.",
     "ru": "Для Git эти метки просто текст в файле.",
     "en": "To Git these markers are just text in the file."
    }
   ],
   "R3": [
    {
     "uz": "Ikki branch bitta joyni o'zgartirdimi yoki har xil joylarnimi?",
     "ru": "Ветки поменяли одно и то же место или разные?",
     "en": "Did the branches change the same place or different places?"
    }
   ]
  }
 },
 "s4": {
  "say": {
   "uz": "Mijozimiz yangi nomni tanladi: Kodi olami. Tepadagi tugmalardan birini bosib, konfliktni hal qiling.",
   "ru": "Клиент выбрал новое имя — «Мир Коди». Нажми одну из кнопок сверху и реши конфликт.",
   "en": "The client chose the new name, Kodi's world. Tap one of the buttons at the top and resolve the conflict."
  },
  "ask": {
   "uz": "Kodi olami nomi qoladigan tugmani bosing",
   "ru": "Нажми кнопку, после которой останется «Мир Коди»",
   "en": "Tap the button that keeps Kodi's world"
  },
  "no": {
   "current": [
    {
     "uz": "Hechqisi yo'q! Bu hozirgi versiyani qoldirdi: eski nom. Qaytarish tugmasini bosib, yana tanlang.",
     "ru": "Ничего! Так осталась текущая версия — старое имя. Нажми «Вернуть» и выбери снова.",
     "en": "No problem! That kept the current version, the old name. Tap Undo and choose again."
    },
    {
     "uz": "Oz qoldi! Endi saytda ikkala sarlavha ham bor. Faqat kelayotganini qoldiring.",
     "ru": "Почти! Теперь на сайте оба заголовка. Оставь только входящий.",
     "en": "Almost! Now the site has both headings. Keep only the incoming one."
    }
   ]
  },
  "right": {
   "uz": "Ajoyib! Belgilar ketdi, saytda Kodi olami.",
   "ru": "Отлично! Метки исчезли, на сайте «Мир Коди».",
   "en": "Great! The markers are gone, and the site says Kodi's world."
  }
 },
 "s5": {
  "ask": {
   "R2": {
    "uz": "Birlashtirishni yakunlang",
    "ru": "Заверши слияние",
    "en": "Finish the merge"
   },
   "R1": {
    "uz": "Gitga konflikt hal bo'lganini ayting",
    "ru": "Скажи Git, что конфликт решён",
    "en": "Tell Git the conflict is resolved"
   }
  },
  "why": {
   "commitFirst": {
    "uz": "Git hali ruxsat bermadi: fayl hal qilinmagan deb turibdi. Oldin add qiling.",
    "ru": "Git пока не пускает: файл считается нерешённым. Сначала сделай add.",
    "en": "Git won’t allow it yet: it still sees the file as unresolved. Do add first."
   },
   "noM": {
    "uz": "Minus m siz Git nom uchun muharrir ochardi. Nomni minus m bilan bering. Muharrir ochilib qolsa, VS Code'da faylni saqlab, yoping.",
    "ru": "Без минус m Git открыл бы редактор для подписи. Дай подпись через минус m. Если редактор открылся, сохрани файл в VS Code и закрой его.",
    "en": "Without minus m, Git would open an editor for the message. Give it with minus m. If the editor opens, save the file in VS Code and close it."
   }
  },
  "right": {
   "uz": "Barakalla! Terminal boshida yana main, Tarixda esa ikki strelkali doiracha.",
   "ru": "Молодец! В начале строки снова main, а в истории — кружок с двумя стрелками.",
   "en": "Well done! The line starts with main again, and the history has a circle with two arrows."
  }
 },
 "s6": {
  "say": {
   "uz": "Endi tugmasiz, qo'lda hal qilamiz. Robototexnika klubi qolishi kerak. Ortiqcha qatorlarni bosib, o'chiring.",
   "ru": "Теперь решаем без кнопок, руками. Должно остаться «Клуб робототехники». Нажимай лишние строки, чтобы удалить их.",
   "en": "Now let’s resolve it by hand, without buttons. Robotics club should stay. Tap the extra lines to delete them."
  },
  "no": {
   "keep": {
    "uz": "Hechqisi yo'q! Bu kerakli qator edi. Qaytarish bilan joyiga qo'ying.",
    "ru": "Почти! Это была нужная строка. Верни её кнопкой «Вернуть».",
    "en": "Almost! That was the line we need. Put it back with Undo."
   }
  },
  "right": {
   "uz": "Zo'r! Faylda faqat bitta kerakli qator qoldi. Belgilar ham, ortiqcha nom ham yo'q.",
   "ru": "Здорово! В файле осталась одна нужная строка. Ни меток, ни лишнего имени.",
   "en": "Awesome! Only the line we need is left. No markers and no extra name."
  }
 },
 "s7": {
  "say": {
   "uz": "Men ham konflikt hal qildim, lekin nimadir chala qoldi. Topib, tuzating.",
   "ru": "Я тоже решал конфликт, но что-то осталось недоделанным. Найди и исправь.",
   "en": "I resolved a conflict too, but something was left unfinished. Find it and fix it."
  },
  "why": {
   "R1": {
    "uz": "Saytda chiziq ko'rinyapti: faylda tenglik belgilari qolib ketibdi.",
    "ru": "На сайте видна черта: в файле остались знаки «равно».",
    "en": "There’s a line showing on the site: the equals signs were left in the file."
   },
   "R2": {
    "uz": "Fayl nomida harf tushib qolibdi.",
    "ru": "В имени файла пропала буква.",
    "en": "A letter is missing from the file name."
   },
   "R3": {
    "uz": "Nom yo'q: minus m kerak.",
    "ru": "Нет подписи — нужен минус m.",
    "en": "There’s no message: you need minus m."
   }
  },
  "hints": {
   "R1": [
    {
     "uz": "O'ngdagi saytga qarang: u yerda nima ortiqcha?",
     "ru": "Посмотри на сайт справа: что на нём лишнее?",
     "en": "Look at the site on the right: what doesn't belong there?"
    },
    {
     "uz": "Faylda tenglik belgilaridan iborat qator qolgan. O'shani bosing.",
     "ru": "В файле осталась строка из знаков «равно». Нажми её.",
     "en": "A line of equals signs is left in the file. Tap it."
    }
   ]
  }
 },
 "s8": {
  "say": {
   "uz": "Endi o'zingiz: rang bo'yicha konflikt. Buyurtmani o'qing va konfliktni oxirigacha hal qiling.",
   "ru": "Теперь твоя очередь: конфликт из-за цвета. Прочитай заказ и реши конфликт до конца.",
   "en": "Now on your own: a conflict over colour. Read the order and resolve the conflict all the way."
  },
  "order": {
   "uz": "Mijoz yashil rangni tanladi",
   "ru": "Клиент выбрал зелёный",
   "en": "The client chose green"
  },
  "check": [
   {
    "uz": "Belgilar qolmadi",
    "ru": "Меток не осталось",
    "en": "No markers left"
   },
   {
    "uz": "Yashil rang qoldi",
    "ru": "Остался зелёный",
    "en": "Green is kept"
   },
   {
    "uz": "Fayl add qilindi",
    "ru": "Файл добавлен",
    "en": "The file is added"
   },
   {
    "uz": "Birlashtirish yakunlandi",
    "ru": "Слияние завершено",
    "en": "The merge is finished"
   }
  ],
  "right": {
   "uz": "Ajoyib! Konfliktni boshidan oxirigacha o'zingiz hal qildingiz.",
   "ru": "Отлично! Конфликт решён от начала до конца.",
   "en": "Great! You resolved the conflict from start to finish yourself."
  }
 },
 "e1": {
  "say": [
   {
    "uz": "Darsning boshida men konflikt saytni buzdi deb qo'rqib ketgan edim. Endi bilamiz: unday emas. Git shunchaki so'radi: qaysi versiya qolsin? Biz tanladik, belgilarni o'chirdik, add va commit qildik.",
    "ru": "В начале урока я испугался, что конфликт сломал сайт. Теперь знаем: это не так. Git просто спросил, какую версию оставить. Мы выбрали, убрали метки, сделали add и commit.",
    "en": "At the start I was scared the conflict had broken the site. Now we know it hadn’t. Git just asked which version to keep. We chose, removed the markers, and did add and commit."
   },
   {
    "uz": "Bilasizmi? Birlashtirishni bekor qilsa ham bo'ladi: git merge, minus minus abort. Saytim esa faqat shu kompyuterda. Kompyuter buzilsa-chi? Keyingi darsda!",
    "ru": "Знаешь? Слияние можно и отменить: git merge, минус минус abort. А мой сайт есть только на этом компьютере. А если он сломается? На следующем уроке!",
    "en": "Did you know? You can also cancel a merge: git merge, minus minus abort. But my site lives only on this computer. What if it breaks? In the next lesson!"
   }
  ],
  "roles": [
   {
    "uz": "belgilar — ikki versiya chegarasi",
    "ru": "belgilar — ikki versiya chegarasi",
    "en": "belgilar — ikki versiya chegarasi",
    "one": true
   },
   {
    "uz": "kerakligini qoldiring",
    "ru": "kerakligini qoldiring",
    "en": "kerakligini qoldiring",
    "one": true
   },
   {
    "uz": "add — hal qilindi",
    "ru": "add — hal qilindi",
    "en": "add — hal qilindi",
    "one": true
   },
   {
    "uz": "commit — yakunlandi",
    "ru": "commit — yakunlandi",
    "en": "commit — yakunlandi",
    "one": true
   }
  ],
  "eyebrow": {
   "uz": "Keyingi dars: GitHub: repozitoriy, kirish va push",
   "ru": "Следующий урок: GitHub: репозиторий, вход и push",
   "en": "Next lesson: GitHub: repository, sign-in and push"
  }
 }
};
