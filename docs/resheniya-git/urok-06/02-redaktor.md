Редактор узбекского · Область: Урок 6 «Спасаем испорченный файл: restore», шаг 2 «В0»
Запуск: 11.12.2026 · Без агентов. Правила — `/uzbekcha`.

## 1. Слова
- restore — «tiklash»: «git restore faylni tiklaydi». «--staged» — «minus minus staged».
- «навсегда» — «butunlay», «qaytarib bo'lmaydi»; выделять голосом один раз (S2, S4), не пугать.

## 2. Замечания (A–C)
- **A.** H2: загадка Коди «restore Tarixni o'chiradi», ответ в E2.
- **B.** S7: при `lostGood` — не стыдить; «Hechqisi yo'q, bu mashq. Qaytadan bosing».
- **C.** S8: утверждения короткие, глагол в конце.

## 3. Тексты (uz / ru / en)

**META:** «6-dars. Buzilgan faylni qutqaramiz: restore» / «Урок 6. Спасаем испорченный файл: restore» / “Lesson 6. Rescuing a broken file: restore”
**UI.next:** «Branch: switch -c va switch main» / «Ветки: switch -c и switch main» / “Branches: switch -c and switch main”
**UI:** again «Qaytadan» / «Заново» / “Start again”

**H2.say[0]:** «Saytim hali ham oppoq: stil ulanadigan qator o'chib ketgan. Faylni tiklaydigan buyruq bor: git restore. Men yozdim. Nima bo'ladi deb o'ylaysiz?» / «Мой сайт всё ещё белый: строка, подключающая стили, удалена. Есть команда, которая восстанавливает файл: git restore. Я написал. Как думаешь, что будет?» / “My site is still white: the line that links the styles was deleted. There’s a command that restores a file: git restore. I typed it. What do you think will happen?”
**H2.opts:** «Fayl oxirgi commitdagidek bo'ladi» / «Файл станет как в последнем commit» / “The file goes back to the last commit” · «Fayl o'chib ketadi» / «Файл удалится» / “The file gets deleted” · «Oxirgi commit yo'qoladi» / «Пропадёт последний commit» / “The last commit disappears” · «Hech narsa bo'lmaydi» / «Ничего не будет» / “Nothing happens”
**H2.say[1]:** «Sayt yana rangli! Lekin men qo'rqyapman: restore Tarixni ham o'chirgandir, oxirgi doiracha yo'qolgandir. Shundaymi? Javobini dars oxirida topamiz.» / «Сайт снова цветной! Но я боюсь: restore, наверное, стёр и историю — последний кружок пропал. Так? Ответ найдём в конце урока.» / “The site has colour again! But I’m worried: restore probably erased the history too, and the last circle is gone. Is that right? We’ll find out at the end of the lesson.”
**H2.askDone:** «Topishmoq: restore Tarixni o'chiradimi?» / «Загадка: restore стирает историю?» / “Riddle: does restore erase the history?”

**S1.steps[0]:** «git restore faylni tiklaydi. Qarang: oxirgi doirachadan faylning nusxasi uchib chiqib, joyiga o'tirdi.» / «git restore восстанавливает файл. Смотри: из последнего кружка вылетела копия файла и встала на место.» / “git restore restores the file. Look: a copy of the file flew out of the last circle and dropped into place.”
**S1.steps[1]:** «Sayt yana chiroyli. git status esa hammasi saqlanganini aytyapti.» / «Сайт снова красивый. А git status говорит, что всё сохранено.» / “The site looks good again. And git status says everything is saved.”
**S1.steps[2]:** «Endi Tarixga qarang. Doirachalar o'sha-o'sha, to'rttasi ham joyida. restore faqat faylni oxirgi saqlangan holatga qaytardi.» / «Теперь посмотри на историю. Кружки те же, все четыре на месте. restore только вернул файл к последнему сохранению.» / “Now look at the history. The circles are the same; all four are still there. restore only took the file back to the last save.”
**S1.help:** «Faylga va Tarix doirachalariga qarang: nima o'zgardi, nima o'zgarmadi?» / «Смотри на файл и на кружки истории: что изменилось, а что нет?» / “Look at the file and the history circles: what changed and what didn’t?” · «restore faylni oxirgi commitdan oladi. Tarix joyida qoladi.» / «restore берёт файл из последнего commit. История остаётся.» / “restore takes the file from the last commit. The history stays.” · «O'yinda oxirgi saqlangan joydan qayta boshlashga o'xshaydi.» / «Как в игре загрузить последнее сохранение.» / “Like loading your last save in a game.”

**S2.say:** «Qani, o'ylab ko'ring.» / «Ну-ка, подумай.» / “Go on, think.”
**S2.no.R1:** «Unday emas: restore Tarixga tegmaydi. Doirachalar o'sha to'rttasi.» / «Не так: restore историю не трогает. Кружков те же четыре.» / “Not quite: restore doesn’t touch the history. It’s the same four circles.”
**S2.no.R2:** «Oz qoldi! restore butun faylni qaytaradi. Saqlanmagan hamma narsa, yaxshisi ham, yo'qoladi.» / «Почти! restore возвращает весь файл. Всё несохранённое пропадёт, и хорошее тоже.» / “Almost! restore brings back the whole file. Everything unsaved is lost, the good parts too.”
**S2.no.R3:** «Unday emas: fayl o'zgarmagan bo'lsa, tiklaydigan narsa ham yo'q.» / «Не так: если файл не менялся, восстанавливать нечего.» / “Not quite: if the file didn’t change, there’s nothing to restore.”
**S2.twin:** «Boshqa fayldagi o'zgarish joyida qoladi: restore faqat ko'rsatilgan faylni tiklaydi.» / «Изменение в другом файле останется: restore восстанавливает только указанный файл.» / “The change in the other file stays: restore only restores the file you name.”

**S3.ask.R1:** «index.html faylini avvalgi holiga qaytaring» / «Верни index.html как было» / “Get index.html back to how it was” · **R2:** «Ikkala faylni ham tiklang» / «Восстанови оба файла» / “Restore both files”
**S3.why:** noPath «restore qaysi faylni tiklashni bilmadi. Fayl nomini yoki nuqta yozing.» / «restore не знает, какой файл восстановить. Напиши имя файла или точку.» / “restore doesn’t know which file to restore. Write a file name or a dot.” · pathspec «Bunday fayl yo'q. Nomini status javobidan tekshiring.» / «Такого файла нет. Сверь имя с ответом status.» / “There’s no such file. Check the name against the status answer.” · oldWay «Bu ham ishlaydi, bu eski usul. Hozir buning uchun restore bor.» / «Это тоже сработает, это старый способ. Сейчас для этого есть restore.» / “That works too; it’s the old way. Now there’s restore for this.” · reset «Bu boshqa buyruq. Faylni tiklash uchun restore kerak.» / «Это другая команда. Чтобы восстановить файл, нужен restore.» / “That’s a different command. To restore a file, you need restore.”
**S3.right:** «Barakalla! Fayl bir zumda tiklandi.» / «Молодец! Файл восстановлен за секунду.» / “Well done! The file is restored in a second.”

**S4.steps[0]:** «Eslab qoling: restore saqlanmagan o'zgarishni butunlay o'chiradi. Shuning uchun oldin status va diff bilan tekshiramiz.» / «Запомни: restore стирает несохранённые правки навсегда. Поэтому сначала проверяем status и diff.» / “Remember: restore erases unsaved changes for good. So we check status and diff first.”
**S4.steps[1]:** «Boshqa holat: buzuq fayl add qilingan, u yashil. restore hech narsani qaytarmadi.» / «Другой случай: сломанный файл уже в add, он зелёный. restore ничего не вернул.» / “Another case: the broken file was already added, it's green. restore brought nothing back.”
**S4.steps[2]:** «Oldin uni qutidan chiqaramiz: git restore, minus minus staged. Fayl yana qizil. Endi oddiy restore uni tiklaydi.» / «Сначала вынем его из подготовки: git restore, минус минус staged. Файл снова красный. Теперь обычный restore его восстановит.» / “First we take it out of staging: git restore, minus minus staged. The file is red again. Now a plain restore brings it back.”

**S5.say:** «Har bir holatda nima qilish kerak? To'g'ri yo'lni tanlang.» / «Что делать в каждом случае? Выбери правильный путь.» / “What should you do in each case? Choose the right path.”
**S5.no.R1:** «Unday emas: buzuq faylni saqlab qo'yish kerak emas. Uni restore bilan tiklaymiz.» / «Не так: сломанный файл сохранять не надо. Его восстанавливают через restore.» / “Not quite: you don’t save a broken file. You restore it with restore.”
**S5.no.R2:** «Oz qoldi! Yaxshi o'zgarishni tiklasangiz, u yo'qoladi. Uni saqlash kerak: add va commit.» / «Почти! Если восстановить хорошую правку, она пропадёт. Её нужно сохранить: add и commit.» / “Almost! If you restore a good change, it’s lost. Save it instead: add and commit.”
**S5.no.R3:** «Oz qoldi! Fayl tayyorlov qutisida. Oldin minus minus staged bilan chiqaring, keyin tiklang.» / «Почти! Файл в подготовке. Сначала вынь его через минус минус staged, потом восстанови.» / “Almost! The file is staged. First take it out with minus minus staged, then restore it.”

**S6.say:** «Men ham tiklamoqchi bo'ldim, lekin chiqmadi. Qaysi qator? Bosib, tuzating.» / «Я тоже хотел восстановить, но не вышло. Какая строка? Нажми и исправь.» / “I tried to restore too, but it didn’t work. Which line? Tap it and fix it.”
**S6.why:** R1 «Qaysi faylni tiklash kerakligi yozilmagan.» / «Не написано, какой файл восстановить.» / “It doesn’t say which file to restore.” · R2 «Fayl nomida harf tushib qolibdi.» / «В имени файла пропала буква.» / “A letter is missing from the file name.” · R3 «Buzilgan fayl index.html, bu yerda esa boshqa fayl tiklanyapti.» / «Сломан index.html, а здесь восстанавливают другой файл.» / “index.html is the broken one, but this restores a different file.”

**S7.say:** «Endi qutqaruv operatsiyasi! index.html faylida menyu yo'qolgan, bu yomon. style.css faylida esa tugma rangi yangi va chiroyli. Yaxshisini saqlang, yomonini tiklang.» / «А теперь спасательная операция! В index.html пропало меню — это плохо. А в style.css новый цвет кнопки — красивый. Хорошее сохрани, плохое восстанови.» / “Now for a rescue mission! In index.html the menu is gone, which is bad. In style.css the button has a nice new colour. Save the good, restore the bad.”
**S7.check:** «index.html tiklandi» / «index.html восстановлен» / “index.html restored” · «Yangi rang commit bilan saqlandi» / «Новый цвет сохранён в commit» / “The new colour is saved in a commit” · «Status: hammasi saqlangan» / «Status: всё сохранено» / “Status: everything saved”
**S7.why:** lostGood «Hechqisi yo'q, bu mashq! Nuqta bilan hamma fayl tiklandi, yaxshi rang ham ketdi. «Qaytadan» tugmasini bosing va faqat index.html faylini tiklang.» / «Ничего, это тренировка! С точкой восстановились все файлы, и хороший цвет пропал. Нажми «Заново» и восстанови только index.html.» / “No problem, it’s practice! The dot restored every file, so the good colour is gone too. Tap Start again and restore only index.html.” · savedBad «Oz qoldi! Buzuq menyu ham versiyaga kirib qoldi. index.html faylini tiklang va yangi commit qiling.» / «Почти! Сломанное меню тоже попало в версию. Восстанови index.html и сделай новый commit.» / “Almost! The broken menu got into the version too. Restore index.html and make a new commit.”
**S7.right:** «Ajoyib! Yaxshisi saqlandi, yomoni tiklandi. Haqiqiy dasturchidek ishladingiz.» / «Отлично! Хорошее сохранено, плохое восстановлено. Ты работал как настоящий программист.» / “Great! The good is saved and the bad is restored. You worked like a real programmer.”

**S8.say:** «Qani, o'zingizni sinab ko'ring: gap to'g'rimi yoki yo'q?» / «Ну-ка, проверь себя: верно или нет?» / “Let’s test yourself: true or false?”
**S8.items:** «restore Tarixni o'chiradi» / «restore стирает историю» / “restore erases the history” (нет) · «restore saqlanmagan o'zgarishni butunlay yo'qotadi» / «restore навсегда стирает несохранённые правки» / “restore erases unsaved changes for good” (да) · «restore faylni oxirgi commitdagi holatga qaytaradi» / «restore возвращает файл к последнему commit» / “restore takes the file back to the last commit” (да) · «Tiklangan fayl yashil bo'ladi» / «Восстановленный файл становится зелёным» / “A restored file turns green” (нет) · «Tiklashdan oldin diff bilan qarash foydali» / «Перед восстановлением полезно посмотреть diff» / “It helps to check diff before restoring” (да)

**E2.say[0]:** «Darsning boshida men restore Tarixni o'chiradi deb qo'rqqan edim. Endi bilamiz: unday emas. Doirachalar joyida qoldi, restore faqat faylni oxirgi saqlangan holatiga qaytardi.» / «В начале урока я боялся, что restore сотрёт историю. Теперь знаем: это не так. Кружки остались на месте, restore только вернул файл к последнему сохранению.» / “At the start I was afraid restore would erase the history. Now we know it doesn’t. The circles stayed put; restore only took the file back to its last save.”
**E2.say[1]:** «Demak, yaxshisini saqlaymiz, yomonini tiklaymiz, oldin esa diff bilan qaraymiz. Endi bir savol: ishlab turgan saytga umuman tegmasdan, yangi dizaynni sinab ko'rsa bo'ladimi? Keyingi darsda!» / «Итак: хорошее сохраняем, плохое восстанавливаем, а сначала смотрим diff. А теперь вопрос: можно ли попробовать новый дизайн, вообще не трогая рабочий сайт? На следующем уроке!» / “So: save the good, restore the bad, and check diff first. Now a question: can you try a new design without touching the working site at all? In the next lesson!”
**E2.roles:** «restore fayl — tiklaydi» · «restore . — hammasini» · «oldin diff» · «--staged — qutidan chiqaradi» (ru/en — тот же смысл)
**E2.eyebrow:** «Keyingi dars: Branch: switch -c va switch main» / «Следующий урок: Ветки: switch -c и switch main» / “Next lesson: Branches: switch -c and switch main”

## 4. Итог
passed — правки A–C предлагаю принять.
