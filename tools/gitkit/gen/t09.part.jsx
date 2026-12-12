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
    "ru": "В прошлый раз остался вопрос: что будет, если обе ветки поменяли одну строку? Вот, проверим. На main заголовок «Kodi sayti», а на ветке sarlavha — «Kodi olami». Сливаем…",
    "en": "Last time we had a question: what if both branches change the same line? Let’s test it. On main the heading is Kodi sayti, and on the sarlavha branch it’s Kodi olami. Merging…"
   },
   {
    "uz": "Voy! Git qizil konflikt yozuvini chiqardi, saytimda esa g'alati belgilar paydo bo'ldi. Git saytimni buzdi! Endi hammasini o'chirib, qaytadan yozishga to'g'ri keladi, shundaymi? Javobini dars oxirida topamiz.",
    "ru": "Ой! Git выдал красную надпись CONFLICT, а на сайте появились странные значки. Git сломал мой сайт! Теперь придётся всё стереть и писать заново, так? Ответ найдём в конце урока.",
    "en": "Oh no! Git printed a red CONFLICT message, and strange symbols appeared on my site. Git broke my site! Now I’ll have to delete everything and write it again, right? We’ll find out at the end of the lesson."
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
    "uz": "Avval git status. Git aytyapti: index.html faylini ikkala branch ham o'zgartirgan. Terminal boshida esa merging so'zi: birlashtirish hali tugamagan.",
    "ru": "Сначала git status. Git говорит: index.html изменили обе ветки. А в начале строки слово MERGING: слияние ещё не закончено.",
    "en": "First, git status. Git says both branches changed index.html. And the start of the line says MERGING: the merge isn’t finished yet."
   },
   {
    "uz": "Faylni ochamiz. Kichik belgilar qatoridan keyin bizdagi versiya, ya'ni main ustidagisi: Kodi sayti. Tenglik belgilari ikkalasini ajratib turadi.",
    "ru": "Откроем файл. После строки со знаками «меньше» идёт наша версия, то есть с main: «Kodi sayti». Знаки «равно» разделяют их.",
    "en": "Let’s open the file. After the line of less-than signs comes our version, the one on main: Kodi sayti. The equals signs separate the two."
   },
   {
    "uz": "Katta belgilar qatorigacha kelayotgan versiya, sarlavha degan branch tomondan: Kodi olami.",
    "ru": "До строки со знаками «больше» — входящая версия, с ветки sarlavha: «Kodi olami».",
    "en": "Up to the line of greater-than signs is the incoming version, from the sarlavha branch: Kodi olami."
   },
   {
    "uz": "Nimaga aynan shu yerda? Chunki ikkala branch bitta qatorni o'zgartirdi. Futer faqat bitta joyda o'zgargan edi, uni Git o'zi birlashtirdi. Konflikt, ya'ni to'qnashuv degani: Git qaysi birini qoldirishni bilmaydi va sizdan so'raydi.",
    "ru": "Почему именно здесь? Потому что обе ветки поменяли одну строку. Футер менялся только в одном месте — его Git слил сам. Конфликт — это столкновение: Git не знает, что оставить, и спрашивает тебя.",
    "en": "Why right here? Because both branches changed the same line. The footer changed in only one place, so Git merged it by itself. A conflict is a clash: Git doesn’t know which one to keep, so it asks you."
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
    "uz": "Unday emas: bizdagi versiya tepada, kichik belgilar bilan tenglik belgilari orasida.",
    "ru": "Не так: наша версия сверху, между знаками «меньше» и знаками «равно».",
    "en": "Not quite: our version is on top, between the less-than signs and the equals signs."
   },
   "R2": {
    "uz": "Oz qoldi! Git belgilarni o'zi o'chirmaydi. Ular saytda ham ko'rinib qoladi.",
    "ru": "Почти! Git сам метки не уберёт. Они так и останутся на сайте.",
    "en": "Almost! Git won’t remove the markers by itself. They’ll stay on the site too."
   },
   "R3": {
    "uz": "Unday emas: o'zgarishlar har xil qatorlarda bo'lsa, Git ularni o'zi birlashtiradi. Konflikt faqat bitta qator ikki xil bo'lsa chiqadi.",
    "ru": "Не так: если правки в разных строках, Git сливает их сам. Конфликт бывает, только когда одна строка стала разной.",
    "en": "Not quite: if the changes are on different lines, Git merges them itself. A conflict only happens when the same line differs."
   }
  }
 },
 "s4": {
  "say": {
   "uz": "Mijozimiz yangi nomni tanladi: Kodi olami. Tepadagi tugmalardan birini bosib, konfliktni hal qiling.",
   "ru": "Клиент выбрал новое имя — «Kodi olami». Нажми одну из кнопок сверху и реши конфликт.",
   "en": "The client chose the new name, Kodi olami. Tap one of the buttons at the top and resolve the conflict."
  },
  "ask": {
   "uz": "Kodi olami nomi qoladigan tugmani bosing",
   "ru": "Нажми кнопку, после которой останется «Kodi olami»",
   "en": "Tap the button that keeps Kodi olami"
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
   "ru": "Отлично! Метки исчезли, на сайте «Kodi olami».",
   "en": "Great! The markers are gone, and the site says Kodi olami."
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
    "uz": "Minus m siz Git nom uchun muharrir ochardi. Nomni minus m bilan bering.",
    "ru": "Без минус m Git открыл бы редактор для подписи. Дай подпись через минус m.",
    "en": "Without minus m, Git would open an editor for the message. Give it with minus m."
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
   "ru": "Теперь решаем без кнопок, руками. Должно остаться «Robototexnika klubi». Нажимай лишние строки, чтобы удалить их.",
   "en": "Now let’s resolve it by hand, without buttons. Robototexnika klubi should stay. Tap the extra lines to delete them."
  },
  "no": {
   "keep": {
    "uz": "Oz qoldi! Bu kerakli qator edi. Qaytarish bilan joyiga qo'ying.",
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
  }
 },
 "s8": {
  "say": {
   "uz": "Endi o'zingiz: rang bo'yicha konflikt. Buyurtmani o'qing va konfliktni oxirigacha hal qiling.",
   "ru": "Теперь сам: конфликт из-за цвета. Прочитай заказ и реши конфликт до конца.",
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
   "ru": "Отлично! Ты сам решил конфликт от начала до конца.",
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
    "uz": "Bilasizmi? Birlashtirishni butunlay bekor qilish ham mumkin: git merge, minus minus abort. Hammasi avvalgidek bo'ladi. Endi bir savol: saytim faqat shu kompyuterda. Kompyuter buzilsa-chi? Do'stlar uni qanday ko'radi? Keyingi darsda!",
    "ru": "Знаешь? Слияние можно и совсем отменить: git merge, минус минус abort. Всё станет как было. А теперь вопрос: мой сайт есть только на этом компьютере. А если компьютер сломается? Как его увидят друзья? На следующем уроке!",
    "en": "Did you know? You can also cancel a merge completely: git merge, minus minus abort. Everything goes back to how it was. Now a question: my site lives only on this computer. What if the computer breaks? How will my friends see it? In the next lesson!"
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
