Редактор узбекского · Область: Урок 5 «История: log и diff», шаг 2 «В0»
Запуск: 11.12.2026 · Без агентов. Правила — `/uzbekcha`.

## 1. Слова
- «--oneline» в речи — «minus minus oneline»; «HEAD» — «hed»; «q» — «q harfi».
- `-` / `+` в речи — словами: «minus belgili qator», «plyus belgili qator».
- Пример с чатом в помощи S2 спорный (в чате новое снизу) — заменить: «Kundalikning eng oxirgi yozuvi birinchi sahifada turganga o'xshaydi» тоже путано. Берём: «Yangiliklar lentasiga o'xshaydi: eng yangisi tepada».

## 2. Замечания (A–C)
- **A.** S1: загадка — Коди собирается сравнивать глазами; ответ в E1.
- **B.** S8: удалённую строку `link` в речи называть «stil ulanadigan qator», без чтения кода.
- **C.** Слово «xato» нет; «buzuq qator» — про код, можно.

## 3. Тексты (uz / ru / en)

**META:** «5-dars. Tarix: log va diff» / «Урок 5. История: log и diff» / “Lesson 5. History: log and diff”
**UI.next:** «Buzilgan faylni qutqaramiz: restore» / «Спасаем испорченный файл: restore» / “Rescuing a broken file: restore”

**S1.say[0]:** «Kecha saytimda nimanidir o'zgartirdim, lekin aynan nimani, eslay olmayapman. Sayt qandaydir boshqacha. Git ham index.html o'zgarganini aytyapti.» / «Вчера я что-то поменял на сайте, но что именно — не помню. Сайт какой-то не такой. И Git говорит, что index.html изменился.» / “Yesterday I changed something on my site, but I can’t remember what exactly. The site looks off. And Git says index.html has changed.”
**S1.say[1]:** «Mayli, eski va yangi faylni yonma-yon ochib, qatorma-qator ko'z bilan solishtiraman. Boshqa yo'li yo'q-ku, to'g'rimi? Javobini dars oxirida topamiz.» / «Ладно, открою старый и новый файл рядом и сравню строку за строкой глазами. Другого способа ведь нет, так? Ответ найдём в конце урока.» / “Fine, I’ll open the old and new file side by side and compare them line by line by eye. There’s no other way, right? We’ll find out at the end of the lesson.”
**S1.askDone:** «Topishmoq: o'zgarishni faqat ko'z bilan topish mumkinmi?» / «Загадка: изменения можно найти только глазами?» / “Riddle: can you only find changes by eye?”

**S2.steps[0]:** «Avval tarixni ko'ramiz. git log har bir commit haqida to'liq yozadi: raqami, muallifi, sanasi va nomi. Ro'yxat uzun bo'lsa, u varaqlanadi, chiqish uchun q harfini bosasiz.» / «Сначала посмотрим историю. git log пишет о каждом commit полностью: номер, автора, дату и подпись. Если список длинный, он листается, а выйти — клавиша q.» / “First, let’s look at the history. git log shows each commit in full: its number, author, date and message. If the list is long, it scrolls; press q to quit.”
**S2.steps[1]:** «Qisqaroq qilsa bo'ladi: git log, minus minus oneline. Har bir commit bitta qatorda: qisqa raqami va nomi. Diqqat: eng yangisi tepada.» / «Можно короче: git log, минус минус oneline. Каждый commit в одну строку: короткий номер и подпись. Внимание: самый новый — сверху.» / “You can make it shorter: git log, minus minus oneline. Each commit on one line: a short number and the message. Note: the newest is at the top.”
**S2.steps[2]:** «Eng tepadagi qatorda hed va main yozuvi bor. Bu hozir qayerda turganimizni ko'rsatadi. Tarix chizig'ida yangisi o'ngda, terminalda esa tepada: tarix bitta, faqat ko'rinishi boshqa.» / «В верхней строке есть надпись HEAD и main. Она показывает, где мы сейчас. На линии истории новое справа, а в терминале сверху: история одна, просто вид разный.» / “The top line says HEAD and main. That shows where we are now. On the history line the newest is on the right, in the terminal it’s at the top: one history, just shown differently.”
**S2.help:** «Terminaldagi qatorlarga va Tarix doirachalariga qarang: har bir qator bitta doiracha.» / «Смотри на строки в терминале и кружки истории: каждая строка — один кружок.» / “Look at the terminal lines and the history circles: each line is one circle.” · «git log tarixni yangisidan eskisiga qarab o'qiydi.» / «git log читает историю от новой к старой.» / “git log reads the history from newest to oldest.” · «Yangiliklar lentasiga o'xshaydi: eng yangisi tepada.» / «Как лента новостей: самое свежее сверху.» / “Like a news feed: the latest is at the top.”

**S3.say:** «Qani, o'ylab ko'ring.» / «Ну-ка, подумай.» / “Go on, think.”
**S3.no.R1:** «Unday emas: oneline har bir commitni bitta qatorga yozadi. Commit to'rtta, qator ham to'rtta.» / «Не так: oneline пишет каждый commit в одну строку. Commit четыре — и строк четыре.» / “Not quite: oneline puts each commit on one line. Four commits, four lines.”
**S3.no.R2:** «Oz qoldi! Terminalda eng yangisi tepada turadi.» / «Почти! В терминале самое новое сверху.» / “Almost! In the terminal the newest is at the top.”
**S3.no.R3:** «Unday emas: hed hozir turgan joyimizni ko'rsatadi, ya'ni main branchning oxirgi versiyasini.» / «Не так: HEAD показывает, где мы сейчас, — последнюю версию ветки main.» / “Not quite: HEAD shows where we are right now, the latest version of the main branch.”

**S4.ask.R1:** «Tarixni qisqa qilib ko'rsating» / «Покажи историю коротко» / “Show the history in short” · **R2:** «To'liq tarixni ko'rsating» / «Покажи полную историю» / “Show the full history” · **R2q:** «Oxirgi commit muallifi qaysi qatorda yozilgan? Shu qatorni bosing.» / «В какой строке записан автор последнего commit? Нажми её.» / “Which line shows the author of the latest commit? Tap it.”
**S4.why:** online «Oz qoldi! So'zda bitta harf ortiqcha: oneline, ya'ni bir qator.» / «Почти! В слове лишняя буква: oneline — «одна строка».» / “Almost! There’s an extra letter: oneline, as in one line.” · oneDash «Oneline oldida ikkita minus kerak.» / «Перед oneline нужны два минуса.» / “oneline needs two minus signs in front.” · space «Minuslar bilan so'z orasida bo'sh joy bo'lmaydi.» / «Между минусами и словом пробела нет.» / “There’s no space between the minus signs and the word.”

**S5.say:** «Rangni qaysi commitda o'zgartirgan edim? Tarixdan toping va o'sha qatorni bosing.» / «В каком commit я поменял цвет? Найди в истории и нажми эту строку.» / “In which commit did I change the colour? Find it in the history and tap that line.”
**S5.no.first:** «Unday emas: bu eng birinchi versiya, rang hali o'zgarmagan.» / «Не так: это самая первая версия, цвет ещё не меняли.» / “Not quite: that’s the very first version; the colour hadn’t changed yet.” · menu «Oz qoldi! Bu commitda menyu qo'shilgan. Nomlarni o'qing.» / «Почти! В этом commit добавили меню. Читай подписи.» / “Almost! That commit added the menu. Read the messages.” · contacts «Bu eng oxirgisi, unda «Aloqa» qo'shilgan.» / «Это последний, в нём добавили «Контакты».» / “That’s the latest; it added Contact.”
**S5.right:** «Topdingiz! Nom yaxshi bo'lsa, kerakli versiya bir zumda topiladi.» / «Нашёл! Когда подпись хорошая, нужная версия находится мгновенно.» / “Found it! With a good message, the right version turns up in a second.”

**S6.steps[0]:** «Endi o'zgarishni ko'ramiz. Men sarlavhani o'zgartirdim, fayl qizarib ketdi. git diff yozamiz.» / «Теперь посмотрим на само изменение. Я поменял заголовок, файл покраснел. Пишем git diff.» / “Now let’s see the change itself. I changed the heading, and the file turned red. We type git diff.”
**S6.steps[1]:** «Minus belgili qizil qator olib tashlangan, plyus belgili yashil qator qo'shilgan. Mana, eski salom o'rniga yangisi turibdi.» / «Красная строка с минусом убрана, зелёная с плюсом — добавлена. Вот, вместо старого приветствия — новое.» / “The red line with a minus was removed; the green line with a plus was added. Here, the new greeting replaced the old one.”
**S6.steps[2]:** «Diqqat: git diff faqat hali add qilinmagan o'zgarishni ko'rsatadi. add qilsak, diff bo'sh qoladi. Tayyorlov qutisidagini ko'rish uchun minus minus staged qo'shiladi.» / «Внимание: git diff показывает только то, что ещё не добавлено через add. После add diff пустой. Чтобы увидеть подготовленное, добавляют минус минус staged.» / “Note: git diff only shows changes that haven’t been added yet. After add, diff is empty. To see what’s staged, you add minus minus staged.”

**S7.say:** «Qani, diff nima ko'rsatadi deb o'ylaysiz?» / «Ну-ка, как думаешь, что покажет diff?» / “Go on, what do you think diff will show?”
**S7.no.R1:** «Oz qoldi! Qiymat almashganda eski qator minus bilan, yangisi plyus bilan chiqadi.» / «Почти! Когда значение меняется, старая строка идёт с минусом, новая — с плюсом.» / “Almost! When a value changes, the old line shows with a minus and the new one with a plus.”
**S7.no.R2:** «Unday emas: o'zgarish bor, lekin u allaqachon tayyorlov qutisida. Oddiy diff uni ko'rsatmaydi.» / «Не так: изменение есть, но оно уже в подготовке. Обычный diff его не показывает.» / “Not quite: the change is there, but it’s already staged. Plain diff doesn’t show it.”
**S7.twin:** «Qator o'chirilsa, faqat minus belgili qator bo'ladi.» / «Если строку удалили, будет только строка с минусом.» / “If a line is deleted, there’s only a line with a minus.”

**S8.say[0]:** «Voy, saytim oppoq bo'lib qoldi: ranglar ham, shriftlar ham yo'q! Kim buzdi ekan? Git index.html o'zgarganini aytyapti. diff bilan tekshirib ko'ring.» / «Ой, мой сайт стал совсем белым: ни цветов, ни шрифтов! Кто же сломал? Git говорит, что index.html изменился. Проверь через diff.» / “Oh, my site went all white: no colours, no fonts! Who broke it? Git says index.html changed. Check with diff.”
**S8.ask:** «Saytni buzgan qatorni bosing» / «Нажми строку, которая сломала сайт» / “Tap the line that broke the site”
**S8.no.other:** «Bu qator o'zgarmagan, u shunchaki yonida ko'rsatilgan. Minus yoki plyus belgili qatorga qarang.» / «Эта строка не менялась, её просто показали рядом. Смотри на строки с минусом или плюсом.» / “This line didn’t change; it’s just shown nearby. Look at the lines with a minus or a plus.”
**S8.right:** «Topdingiz! Stil ulanadigan qator o'chib ketgan, shuning uchun sayt oppoq bo'lgan.» / «Нашёл! Удалили строку, которая подключает стили, поэтому сайт стал белым.» / “You found it! The line that links the styles was deleted, so the site went white.”

**E1.say[0]:** «Darsning boshida men fayllarni ko'z bilan solishtiraman degan edim. Endi bilamiz: shart emas. git diff o'zi ko'rsatdi: nima olib tashlangan, nima qo'shilgan.» / «В начале урока я собирался сравнивать файлы глазами. Теперь знаем: не нужно. git diff сам показал, что убрали и что добавили.» / “At the start I was going to compare the files by eye. Now we know there’s no need. git diff showed by itself what was removed and what was added.”
**E1.say[1]:** «Demak, log tarixni ko'rsatadi, eng yangisi tepada. diff esa o'zgarishni ko'rsatadi. Buzuq qatorni topdik. Faylni qanday qilib eski holiga qaytaramiz? Keyingi darsda!» / «Итак: log показывает историю, новое сверху, а diff показывает изменения. Сломанную строку нашли. Как вернуть файл как было? На следующем уроке!» / “So: log shows the history, newest at the top, and diff shows the changes. We found the broken line. How do we get the file back to how it was? In the next lesson!”
**E1.roles:** «log --oneline — qisqa tarix» · «eng yangisi tepada» · «diff — nima o'zgardi» · «minus — olib tashlandi, plyus — qo'shildi» (ru/en — тот же смысл)
**E1.eyebrow:** «Keyingi dars: Buzilgan faylni qutqaramiz: restore» / «Следующий урок: Спасаем испорченный файл: restore» / “Next lesson: Rescuing a broken file: restore”

## 4. Итог
passed — правки A–C предлагаю принять, помощь S2 — по п. 1.
