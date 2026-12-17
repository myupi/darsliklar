Редактор узбекского · Область: Урок 12 «clone и pull: дома и в школе», шаг 2 «В0»
Запуск: 11.12.2026 · Без агентов. Правила — `/uzbekcha`.

## 1. Слова
- clone — термин «clone» звучит по-английски; «klonlash» не говорим. Первый раз: «clone, ya'ni to'liq nusxa olish degani».
- pull — «pull, ya'ni tortib olish degani»; в речи можно «olib kelish».
- «Uy» / «Maktab» — подписи вкладок.
- «rejected» — в речи «Git qabul qilmadi».
- «--no-edit» — «minus minus no edit».

## 2. Замечания (A–C)
- **A.** H2: загадка Коди «kompyuterlar o'zi yangilanadi»; ответ в E2.
- **B.** S5: rejected — «Git maktabdagi ishingizni asrayapti», без «xato».
- **C.** Настройку `pull.rebase false` в речи не расшифровывать: «bir marta sozlab qo'yamiz, pull birlashtirish qilsin».

## 3. Тексты (uz / ru / en)

**META:** «12-dars. clone va pull: uyda va maktabda» / «Урок 12. clone и pull: дома и в школе» / “Lesson 12. clone and pull: at home and at school”
**UI.next:** «Pull Request: GitHub saytida branch va birlashtirish» / «Pull Request: ветка на GitHub и слияние» / “Pull Request: a branch on GitHub and merging”
**UI:** home «Uy» / «Дом» / “Home” · school «Maktab» / «Школа» / “School”

**H2.say[0]:** «Men maktabdaman. Bu kompyuterda saytim yo'q, papkalar bo'm-bo'sh. Lekin sayt GitHub saytida turibdi-ku! git clone va manzilni yozdim. Nima paydo bo'ladi deb o'ylaysiz?» / «Я в школе. На этом компьютере моего сайта нет, папки пустые. Но сайт ведь лежит на GitHub! Я написал git clone и адрес. Как думаешь, что появится?» / “I’m at school. My site isn’t on this computer; the folders are empty. But the site is on GitHub! I typed git clone and the address. What do you think will appear?”
**H2.opts:** «Butun tarixi bilan sayt papkasi» / «Папка сайта со всей историей» / “The site folder with its whole history” · «Faqat index.html» / «Только index.html» / “Only index.html” · «Bo'sh papka» / «Пустая папка» / “An empty folder” · «Sayt brauzerda ochiladi» / «Сайт откроется в браузере» / “The site opens in the browser”
**H2.say[1]:** «Zo'r, saytim maktabda ham bor! Endi rejam shunday: shu yerda o'zgartiraman va push qilaman. Uyga borsam, uydagi kompyuterda ham sayt o'zi yangilangan bo'ladi. To'g'rimi? Javobini dars oxirida topamiz.» / «Здорово, мой сайт есть и в школе! План такой: поменяю здесь и сделаю push. Приду домой — а на домашнем компьютере сайт уже сам обновился. Так? Ответ найдём в конце урока.» / “Great, my site is at school too! Here’s my plan: I’ll change it here and push. When I get home, the site on my home computer will have updated by itself. Right? We’ll find out at the end of the lesson.”
**H2.askDone:** «Topishmoq: uydagi kompyuter o'zi yangilanadimi?» / «Загадка: домашний компьютер обновится сам?» / “Riddle: will the home computer update by itself?”

**S1.steps[0]:** «Yashil Code tugmasidan https bilan boshlanadigan manzilni nusxalab, git clone'dan keyin qo'yamiz. Clone, ya'ni to'liq nusxa olish degani.» / «С зелёной кнопки Code копируем адрес, который начинается с https, и вставляем после git clone. Clone — это полная копия.» / “From the green Code button we copy the address that starts with https and paste it after git clone. Clone means making a full copy.”
**S1.steps[1]:** «Mana, sayt papkasi paydo bo'ldi. Ichiga kirib, tarixni ko'ramiz: hamma commit joyida, xuddi uydagidek.» / «Вот появилась папка сайта. Заходим внутрь и смотрим историю: все commit на месте, как дома.» / “There’s the site folder. We go inside and look at the history: every commit is there, just like at home.”
**S1.steps[2]:** «Diqqat: GitHub manzili ham o'zi saqlangan, origin allaqachon bor. remote add shart emas.» / «Внимание: адрес GitHub тоже сохранился сам, origin уже есть. remote add не нужен.» / “Note: the GitHub address was saved automatically too; origin is already there. No need for remote add.”
**S1.help:** «Maktab kompyuteridagi papkaga va tarixga qarang.» / «Смотри на папку и историю на школьном компьютере.» / “Look at the folder and the history on the school computer.” · «clone repozitoriyni butun tarixi bilan ko'chiradi va manzilni eslab qoladi.» / «clone копирует репозиторий со всей историей и запоминает адрес.» / “clone copies the repository with its whole history and remembers the address.” · «Sevimli o'yinni yangi telefonga saqlangan joylari bilan birga yuklab olishga o'xshaydi.» / «Как скачать любимую игру на новый телефон вместе с сохранениями.» / “Like downloading your favourite game onto a new phone, saves and all.”

**S2.steps[0]:** «Maktabda yangi abzas qo'shdik: add, commit, push. GitHub'da yangi doiracha chiqdi. Ketishdan oldin GitHub'dan chiqamiz: Sign out.» / «В школе добавили абзац: add, commit, push. На GitHub появился новый кружок. Перед уходом выходим из GitHub: Sign out.» / “At school we added a paragraph: add, commit, push. A new circle appeared on GitHub. Before leaving, we sign out of GitHub.”
**S2.steps[1]:** «Endi uyga qaytdik. Qarang: uydagi saytda yangi abzas yo'q, Tarixda ham o'sha doiracha yo'q.» / «Теперь вернулись домой. Смотри: на домашнем сайте нового абзаца нет, и в истории этого кружка нет.» / “Now we’re back home. Look: the home site doesn’t have the new paragraph, and that circle isn’t in the history either.”
**S2.steps[2]:** «git pull yozamiz. Pull, ya'ni tortib olish degani. Doiracha GitHub tomondan uyga uchib keldi, sayt yangilandi.» / «Пишем git pull. Pull — значит «подтянуть». Кружок прилетел с GitHub домой, сайт обновился.» / “We type git pull. Pull means to fetch it down. The circle flew home from GitHub, and the site updated.”

**S3.say:** «Qani, o'ylab ko'ring.» / «Ну-ка, подумай.» / “Go on, think.”
**S3.no.R1:** «Unday emas: clone manzilni o'zi eslab qoladi. origin allaqachon bor.» / «Не так: clone сам запоминает адрес. origin уже есть.» / “Not quite: clone remembers the address itself. origin is already there.”
**S3.no.R2:** «Hechqisi yo'q! Uydagi kompyuter o'zi hech narsa olmaydi. pull qilinmaguncha sayt eski.» / «Почти! Домашний компьютер сам ничего не берёт. Пока нет pull, сайт старый.» / “Almost! The home computer doesn’t take anything by itself. Until you pull, the site is the old one.”
**S3.no.R3:** «Unday emas: GitHub saytida siz hali olmagan commit bor. Git uni yo'qotmaslik uchun push ni qabul qilmaydi.» / «Не так: на GitHub есть commit, которого у тебя ещё нет. Чтобы его не потерять, Git push не примет.» / “Not quite: GitHub has a commit you don’t have yet. So it isn’t lost, Git won’t accept the push.”

**S4.ask.R1:** «Saytni maktab kompyuteriga ko'chirib oling» / «Скачай сайт на школьный компьютер» / “Copy the site onto the school computer” · **R2:** «Sayt papkasiga kiring» / «Зайди в папку сайта» / “Go into the site folder” · **R3:** «Maktabdagi o'zgarishlarni uyga olib keling» / «Забери изменения со школы домой» / “Bring the school changes home”
**S4.why:** noUrl «Qayerdan nusxalashni yozing: GitHub manzilini qo'ying.» / «Напиши, откуда копировать: вставь адрес GitHub.» / “Say where to copy from: paste the GitHub address.” · badUrl «GitHub bunday repozitoriyni topmadi. Manzilni nusxalash tugmasi bilan oling.» / «GitHub не нашёл такой репозиторий. Возьми адрес кнопкой «Копировать».» / “GitHub couldn’t find that repository. Get the address with the Copy button.” · notRepo «Siz hali sayt papkasida emassiz. Oldin cd bilan kiring.» / «Ты ещё не в папке сайта. Сначала зайди через cd.» / “You’re not in the site folder yet. Go in with cd first.” · cloneAgain «Bu kompyuterda sayt allaqachon bor. Yangilash uchun pull kifoya.» / «На этом компьютере сайт уже есть. Чтобы обновить, хватит pull.» / “The site is already on this computer. pull is enough to update it.”

**S5.steps[0]:** «Uyda pull qilishni unutib, futer qo'shdik va commit qildik. push… Git qabul qilmadi!» / «Дома забыли про pull, добавили футер и сделали commit. push… Git не принял!» / “At home we forgot to pull, added a footer and committed. push… Git refused!”
**S5.steps[1]:** «Qo'rqmang: GitHub'da maktabdagi commit bor, bizda yo'q. Git o'sha ishni asrayapti.» / «Не бойся: на GitHub есть школьный commit, а у нас его нет. Git бережёт ту работу.» / “Don't worry: GitHub has the school commit, and we don't. Git is protecting that work.”
**S5.steps[2]:** «Bir marta sozlaymiz: pull birlashtirsin. Keyin git pull, minus minus no edit: shunda muharrir ochilmaydi. Ikki tarix birlashdi.» / «Один раз настраиваем: pull пусть сливает. Потом git pull, минус минус no edit: тогда редактор не откроется. Две истории слились.» / “We set it once: pull should merge. Then git pull, minus minus no edit: that way the editor doesn’t open. The two histories merged.”
**S5.steps[3]:** «Endi push o'tdi. Ishni pull bilan boshlasangiz, bunday kam bo'ladi.» / «Теперь push прошёл. Начинай работу с pull — и такое будет редко.» / “Now push went through. Start work with pull, and this will rarely happen.”

**S6.say:** «Maktabdagi bir kun. Qatorlarni to'g'ri tartibga qo'ying: ishni boshlashdan oldin nima qilinadi?» / «Один день в школе. Расставь строки по порядку: что делают перед началом работы?» / “A day at school. Put the lines in order: what do you do before you start work?”
**S6.why:** pullLast «push qabul qilinmadi: pull eng oxirida qolib ketibdi. U boshida bo'lishi kerak.» / «push не приняли: pull оказался в самом конце. Он должен быть в начале.» / “The push wasn’t accepted: pull ended up at the very end. It should come first.” · pushBeforeCommit «push saqlashdan oldin ishladi: yuboradigan narsa yo'q edi.» / «push сработал до сохранения: отправлять было нечего.» / “push ran before saving: there was nothing to send.”

**S7.say:** «Men ham ikki kompyuterda ishladim, lekin bir qator ishlamadi. Qaysi biri? Bosib, tuzating.» / «Я тоже работал на двух компьютерах, но одна строка не сработала. Какая? Нажми и исправь.» / “I worked on two computers too, but one line didn’t work. Which one? Tap it and fix it.”
**S7.why:** R1 «pull to'g'ri, lekin terminal sayt papkasida emas. Birinchi qator sayt papkasiga kirishi kerak edi.» / «pull верный, но терминал не в папке сайта. Первая строка должна была зайти в папку сайта.» / “The pull is right, but the terminal isn’t in the site folder. The first line should have gone into it.” · R2 «clone so'zidan keyin manzil yo'q.» / «После clone нет адреса.» / “There’s no address after clone.” · R3 «GitHub saytida yangi commit bor. Oldin pull qilish kerak.» / «На GitHub есть новый commit. Сначала нужен pull.» / “GitHub has a new commit. You need to pull first.”

**S8.say:** «Endi o'zingiz: maktab kompyuterida saytni oling. Pastdagi tugma bilan yangilik qo'shing, masalan Yangilik qo'shish: u index.html fayliga yoziladi. Uni saqlab, yuboring va Sign out qiling. Keyin uyga qaytib, yangilikni olib keling.» / «Теперь сам: на школьном компьютере скачай сайт. Добавь новинку кнопкой внизу, например «Добавить новость»: она запишется в index.html. Сохрани, отправь и сделай Sign out. Потом вернись домой и забери новинку.» / “Now on your own: get the site on the school computer. Add something with a button below, for example Add news: it goes into index.html. Save it, send it and sign out. Then go home and bring the update over.”
**S8.check:** «Maktabda clone qilindi» / «В школе сделан clone» / “Cloned at school” · «Push qilindi» / «Push выполнен» / “Pushed” · «Uyda pull qilindi» / «Дома сделан pull» / “Pulled at home” · «Ikkala kompyuterda ham yangilik bor» / «Новинка есть на обоих компьютерах» / “The update is on both computers”
**S8.right:** «Ajoyib! Endi saytingiz ustida istalgan kompyuterda ishlay olasiz.» / «Отлично! Теперь ты можешь работать над сайтом на любом компьютере.» / “Great! Now you can work on your site from any computer.”

**E2.say[0]:** «Darsning boshida men uydagi kompyuter o'zi yangilanadi degan edim. Endi bilamiz: unday emas. Kompyuterlar o'zi gaplashmaydi. Yangilik uyga faqat git pull bilan keladi.» / «В начале урока я думал, что домашний компьютер обновится сам. Теперь знаем: это не так. Компьютеры сами не общаются. Новое приходит домой только через git pull.» / “At the start I thought the home computer would update by itself. Now we know it doesn’t. Computers don’t talk to each other on their own. Updates come home only through git pull.”
**E2.say[1]:** «Demak: yangi kompyuterda bir marta clone, ishdan oldin pull, keyin push. Do'stim yordam bermoqchi: uning o'zgarishini qanday tekshiraman? Keyingi darsda!» / «Итак: на новом компьютере один раз clone, перед работой pull, после — push. Друг хочет помочь: как проверить его правку? На следующем уроке!» / “So: clone once on a new computer, pull before work, push after. My friend wants to help: how do I check his change? In the next lesson!”
**E2.roles:** «clone — bir marta» · «pull — ishdan oldin» · «push — ishdan keyin» · «rejected → avval pull» (ru/en — тот же смысл)
**E2.eyebrow:** «Keyingi dars: Pull Request: GitHub saytida branch va birlashtirish» / «Следующий урок: Pull Request: ветка на GitHub и слияние» / “Next lesson: Pull Request: a branch on GitHub and merging”

## 4. Итог
passed — правки A–C предлагаю принять.
