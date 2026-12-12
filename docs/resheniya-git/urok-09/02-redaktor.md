Редактор узбекского · Область: Урок 9 «Конфликт: прочитать и решить», шаг 2 «В0»
Запуск: 11.12.2026 · Без агентов. Правила — `/uzbekcha`.

## 1. Слова
- **konflikt** — узбекское слово, аффиксы клеятся: «konflikt bo'ldi», «konfliktni hal qilamiz». Первый раз: «konflikt, ya'ni to'qnashuv degani».
- Метки в речи — словами: «kichik belgilar qatori», «tenglik belgilari qatori», «katta belgilar qatori»; на экране — сами метки.
- «Current» — «hozirgi», «Incoming» — «kelayotgan»: в речи по-узбекски, на кнопках — как в VS Code.
- «--abort» — «minus minus abort».

## 2. Замечания (A–C)
- **A.** S1: Коди паникует и ошибается, ответ в E1; без «xato».
- **B.** S2: аналогия с тетрадью — «bitta katakka ikki kishi yozgan» понятно.
- **C.** S4: неверная кнопка — «Hechqisi yo'q, Qaytarish bilan yana tanlang».

## 3. Тексты (uz / ru / en)

**META:** «9-dars. Konflikt: o'qiymiz va hal qilamiz» / «Урок 9. Конфликт: прочитать и решить» / “Lesson 9. Conflict: read it and resolve it”
**UI.next:** «GitHub: repozitoriy, kirish va push» / «GitHub: репозиторий, вход и push» / “GitHub: repository, sign-in and push”
**UI:** undo «Qaytarish» / «Вернуть» / “Undo”

**S1.say[0]:** «O'tgan safar savol qoldi: ikkala branch ham bitta qatorni o'zgartirsa nima bo'ladi? Mana, sinab ko'ramiz. main ustida sarlavha Kodi sayti, sarlavha degan branch ustida esa Kodi olami. Birlashtiramiz…» / «В прошлый раз остался вопрос: что будет, если обе ветки поменяли одну строку? Вот, проверим. На main заголовок «Kodi sayti», а на ветке sarlavha — «Kodi olami». Сливаем…» / “Last time we had a question: what if both branches change the same line? Let’s test it. On main the heading is Kodi sayti, and on the sarlavha branch it’s Kodi olami. Merging…”
**S1.say[1]:** «Voy! Git qizil konflikt yozuvini chiqardi, saytimda esa g'alati belgilar paydo bo'ldi. Git saytimni buzdi! Endi hammasini o'chirib, qaytadan yozishga to'g'ri keladi, shundaymi? Javobini dars oxirida topamiz.» / «Ой! Git выдал красную надпись CONFLICT, а на сайте появились странные значки. Git сломал мой сайт! Теперь придётся всё стереть и писать заново, так? Ответ найдём в конце урока.» / “Oh no! Git printed a red CONFLICT message, and strange symbols appeared on my site. Git broke my site! Now I’ll have to delete everything and write it again, right? We’ll find out at the end of the lesson.”
**S1.askDone:** «Topishmoq: konflikt saytni buzadimi?» / «Загадка: конфликт ломает сайт?» / “Riddle: does a conflict break the site?”

**S2.steps[0]:** «Avval git status. Git aytyapti: index.html faylini ikkala branch ham o'zgartirgan. Terminal boshida esa merging so'zi: birlashtirish hali tugamagan.» / «Сначала git status. Git говорит: index.html изменили обе ветки. А в начале строки слово MERGING: слияние ещё не закончено.» / “First, git status. Git says both branches changed index.html. And the start of the line says MERGING: the merge isn’t finished yet.”
**S2.steps[1]:** «Faylni ochamiz. Kichik belgilar qatoridan keyin bizdagi versiya, ya'ni main ustidagisi: Kodi sayti. Tenglik belgilari ikkalasini ajratib turadi.» / «Откроем файл. После строки со знаками «меньше» идёт наша версия, то есть с main: «Kodi sayti». Знаки «равно» разделяют их.» / “Let’s open the file. After the line of less-than signs comes our version, the one on main: Kodi sayti. The equals signs separate the two.”
**S2.steps[2]:** «Katta belgilar qatorigacha kelayotgan versiya, sarlavha degan branch tomondan: Kodi olami.» / «До строки со знаками «больше» — входящая версия, с ветки sarlavha: «Kodi olami».» / “Up to the line of greater-than signs is the incoming version, from the sarlavha branch: Kodi olami.”
**S2.steps[3]:** «Nimaga aynan shu yerda? Chunki ikkala branch bitta qatorni o'zgartirdi. Futer faqat bitta joyda o'zgargan edi, uni Git o'zi birlashtirdi. Konflikt, ya'ni to'qnashuv degani: Git qaysi birini qoldirishni bilmaydi va sizdan so'raydi.» / «Почему именно здесь? Потому что обе ветки поменяли одну строку. Футер менялся только в одном месте — его Git слил сам. Конфликт — это столкновение: Git не знает, что оставить, и спрашивает тебя.» / “Why right here? Because both branches changed the same line. The footer changed in only one place, so Git merged it by itself. A conflict is a clash: Git doesn’t know which one to keep, so it asks you.”
**S2.help:** «Uchta belgi qatoriga va ikki rangga qarang.» / «Смотри на три строки-метки и на два цвета.» / “Look at the three marker lines and the two colours.” · «Git ikki versiyani ko'rsatadi va qaysi biri qolishini sizdan so'raydi.» / «Git показывает обе версии и спрашивает, какую оставить.» / “Git shows both versions and asks which one to keep.” · «Daftarning bitta katagiga ikki kishi yozgan: o'qituvchi qaysi birini qoldirishni so'raydi.» / «В одной клетке тетради написали двое — учитель спрашивает, что оставить.» / “Two people wrote in the same box of a notebook: the teacher asks which to keep.”

**S3.say:** «Qani, o'ylab ko'ring.» / «Ну-ка, подумай.» / “Go on, think.”
**S3.no.R1:** «Unday emas: bizdagi versiya tepada, kichik belgilar bilan tenglik belgilari orasida.» / «Не так: наша версия сверху, между знаками «меньше» и знаками «равно».» / “Not quite: our version is on top, between the less-than signs and the equals signs.”
**S3.no.R2:** «Oz qoldi! Git belgilarni o'zi o'chirmaydi. Ular saytda ham ko'rinib qoladi.» / «Почти! Git сам метки не уберёт. Они так и останутся на сайте.» / “Almost! Git won’t remove the markers by itself. They’ll stay on the site too.”
**S3.no.R3:** «Unday emas: o'zgarishlar har xil qatorlarda bo'lsa, Git ularni o'zi birlashtiradi. Konflikt faqat bitta qator ikki xil bo'lsa chiqadi.» / «Не так: если правки в разных строках, Git сливает их сам. Конфликт бывает, только когда одна строка стала разной.» / “Not quite: if the changes are on different lines, Git merges them itself. A conflict only happens when the same line differs.”

**S4.say:** «Mijozimiz yangi nomni tanladi: Kodi olami. Tepadagi tugmalardan birini bosib, konfliktni hal qiling.» / «Клиент выбрал новое имя — «Kodi olami». Нажми одну из кнопок сверху и реши конфликт.» / “The client chose the new name, Kodi olami. Tap one of the buttons at the top and resolve the conflict.”
**S4.ask:** «Kodi olami nomi qoladigan tugmani bosing» / «Нажми кнопку, после которой останется «Kodi olami»» / “Tap the button that keeps Kodi olami”
**S4.no.current:** «Hechqisi yo'q! Bu hozirgi versiyani qoldirdi: eski nom. Qaytarish tugmasini bosib, yana tanlang.» / «Ничего! Так осталась текущая версия — старое имя. Нажми «Вернуть» и выбери снова.» / “No problem! That kept the current version, the old name. Tap Undo and choose again.” · both «Oz qoldi! Endi saytda ikkala sarlavha ham bor. Faqat kelayotganini qoldiring.» / «Почти! Теперь на сайте оба заголовка. Оставь только входящий.» / “Almost! Now the site has both headings. Keep only the incoming one.”
**S4.right:** «Ajoyib! Belgilar ketdi, saytda Kodi olami.» / «Отлично! Метки исчезли, на сайте «Kodi olami».» / “Great! The markers are gone, and the site says Kodi olami.”

**S5.ask.R1:** «Gitga konflikt hal bo'lganini ayting» / «Скажи Git, что конфликт решён» / “Tell Git the conflict is resolved” · **R2:** «Birlashtirishni yakunlang» / «Заверши слияние» / “Finish the merge”
**S5.why:** commitFirst «Git hali ruxsat bermadi: fayl hal qilinmagan deb turibdi. Oldin add qiling.» / «Git пока не пускает: файл считается нерешённым. Сначала сделай add.» / “Git won’t allow it yet: it still sees the file as unresolved. Do add first.” · noM «Minus m siz Git nom uchun muharrir ochardi. Nomni minus m bilan bering.» / «Без минус m Git открыл бы редактор для подписи. Дай подпись через минус m.» / “Without minus m, Git would open an editor for the message. Give it with minus m.”
**S5.right:** «Barakalla! Terminal boshida yana main, Tarixda esa ikki strelkali doiracha.» / «Молодец! В начале строки снова main, а в истории — кружок с двумя стрелками.» / “Well done! The line starts with main again, and the history has a circle with two arrows.”

**S6.say:** «Endi tugmasiz, qo'lda hal qilamiz. Robototexnika klubi qolishi kerak. Ortiqcha qatorlarni bosib, o'chiring.» / «Теперь решаем без кнопок, руками. Должно остаться «Robototexnika klubi». Нажимай лишние строки, чтобы удалить их.» / “Now let’s resolve it by hand, without buttons. Robototexnika klubi should stay. Tap the extra lines to delete them.”
**S6.no.keep:** «Oz qoldi! Bu kerakli qator edi. Qaytarish bilan joyiga qo'ying.» / «Почти! Это была нужная строка. Верни её кнопкой «Вернуть».» / “Almost! That was the line we need. Put it back with Undo.”
**S6.right:** «Zo'r! Faylda faqat bitta kerakli qator qoldi. Belgilar ham, ortiqcha nom ham yo'q.» / «Здорово! В файле осталась одна нужная строка. Ни меток, ни лишнего имени.» / “Awesome! Only the line we need is left. No markers and no extra name.”

**S7.say:** «Men ham konflikt hal qildim, lekin nimadir chala qoldi. Topib, tuzating.» / «Я тоже решал конфликт, но что-то осталось недоделанным. Найди и исправь.» / “I resolved a conflict too, but something was left unfinished. Find it and fix it.”
**S7.why:** R1 «Saytda chiziq ko'rinyapti: faylda tenglik belgilari qolib ketibdi.» / «На сайте видна черта: в файле остались знаки «равно».» / “There’s a line showing on the site: the equals signs were left in the file.” · R2 «Fayl nomida harf tushib qolibdi.» / «В имени файла пропала буква.» / “A letter is missing from the file name.” · R3 «Nom yo'q: minus m kerak.» / «Нет подписи — нужен минус m.» / “There’s no message: you need minus m.”

**S8.say:** «Endi o'zingiz: rang bo'yicha konflikt. Buyurtmani o'qing va konfliktni oxirigacha hal qiling.» / «Теперь сам: конфликт из-за цвета. Прочитай заказ и реши конфликт до конца.» / “Now on your own: a conflict over colour. Read the order and resolve the conflict all the way.”
**S8.order:** «Mijoz yashil rangni tanladi» / «Клиент выбрал зелёный» / “The client chose green”
**S8.check:** «Belgilar qolmadi» / «Меток не осталось» / “No markers left” · «Yashil rang qoldi» / «Остался зелёный» / “Green is kept” · «Fayl add qilindi» / «Файл добавлен» / “The file is added” · «Birlashtirish yakunlandi» / «Слияние завершено» / “The merge is finished”
**S8.right:** «Ajoyib! Konfliktni boshidan oxirigacha o'zingiz hal qildingiz.» / «Отлично! Ты сам решил конфликт от начала до конца.» / “Great! You resolved the conflict from start to finish yourself.”

**E1.say[0]:** «Darsning boshida men konflikt saytni buzdi deb qo'rqib ketgan edim. Endi bilamiz: unday emas. Git shunchaki so'radi: qaysi versiya qolsin? Biz tanladik, belgilarni o'chirdik, add va commit qildik.» / «В начале урока я испугался, что конфликт сломал сайт. Теперь знаем: это не так. Git просто спросил, какую версию оставить. Мы выбрали, убрали метки, сделали add и commit.» / “At the start I was scared the conflict had broken the site. Now we know it hadn’t. Git just asked which version to keep. We chose, removed the markers, and did add and commit.”
**E1.say[1]:** «Bilasizmi? Birlashtirishni butunlay bekor qilish ham mumkin: git merge, minus minus abort. Hammasi avvalgidek bo'ladi. Endi bir savol: saytim faqat shu kompyuterda. Kompyuter buzilsa-chi? Do'stlar uni qanday ko'radi? Keyingi darsda!» / «Знаешь? Слияние можно и совсем отменить: git merge, минус минус abort. Всё станет как было. А теперь вопрос: мой сайт есть только на этом компьютере. А если компьютер сломается? Как его увидят друзья? На следующем уроке!» / “Did you know? You can also cancel a merge completely: git merge, minus minus abort. Everything goes back to how it was. Now a question: my site lives only on this computer. What if the computer breaks? How will my friends see it? In the next lesson!”
**E1.roles:** «belgilar — ikki versiya chegarasi» · «kerakligini qoldiring» · «add — hal qilindi» · «commit — yakunlandi» (ru/en — тот же смысл)
**E1.eyebrow:** «Keyingi dars: GitHub: repozitoriy, kirish va push» / «Следующий урок: GitHub: репозиторий, вход и push» / “Next lesson: GitHub: repository, sign-in and push”

## 4. Итог
passed — правки A–C предлагаю принять.
