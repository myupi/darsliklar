Редактор узбекского · Область: Урок 41 JS «Таймер setTimeout» (`lessons/javascript/24q1-tajmery.jsx`, n: 24, часть 1), шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к `urok-41/01-metodist.md` v1. Без агентов, кратко.

## 1. Ответы методисту
1. **META** — «41-dars. Taymer: setTimeout».
2. **Время** — «millisekund», «soniya»; числа словами («uch ming millisekund — uch soniya»).

## 2. Замечания
1. **H2:** первая фраза — мост 40 дословно; вторая — «setTimeout funksiyani keyinroq ishga tushiradi.»; конец — «Konsolda qaysi tartibda chiqadi?».
2. **«Taymer»** — слово курса для фишки; «budilnik» — только в образе жизни (S1 `help[2]`).
3. **S3 R2 `quotedFn`** — правдив в нашем движке (строку не выполняем); текст без «браузер выполнит строку».
4. **«xato», «chaqiruv», «ya'ni»** — нет.

## 3. Тексты

### META, UI, OUT
```
META.lessonTitle → L3("41-dars. Taymer: setTimeout", 'Урок 41. Таймер setTimeout', 'Lesson 41. The setTimeout timer')
UI.next → L3("setInterval va teskari sanoq", 'setInterval и обратный отсчёт', 'setInterval and the countdown')
UI.time → L3("Vaqt", 'Время', 'Time')
UI.timers → L3("Taymerlar", 'Таймеры', 'Timers')
UI.waiting → L3("kutyapti", 'ждёт', 'waiting') · UI.fired → L3("ishladi", 'сработал', 'fired') · UI.noFn → L3("funksiya yo'q", 'нет функции', 'no function')
UI.codeDone → L3("Kod tugadi · taymer kutyapti", 'Код закончился · таймер ждёт', 'Code finished · timer waiting')
UI.numToo → L3("Qo'shtirnoqdagi son ham ishladi, lekin son qo'shtirnoqsiz yoziladi", 'Число в кавычках тоже сработало, но число пишут без кавычек', 'A number in quotes worked too, but numbers are written without quotes')
OUT.opening → L3("Sandiq ochilmoqda...", 'Сундук открывается...', 'The chest is opening...') · OUT.wait → L3("Kuting!", 'Жди!', 'Wait!') · OUT.prize → L3("50 tanga!", '50 монет!', '50 coins!')
OUT.hello → L3("Salom", 'Привет', 'Hello') · OUT.last → L3("Oxirgi qator", 'Последняя строка', 'Last line')
OUT.waitBtn → L3("Kuting...", 'Подожди...', 'Wait...') · OUT.sec3 → L3("3 soniya...", '3 секунды...', '3 seconds...')
OUT.secret → `Sir: ${secret}` / `Секрет: ${secret}` / `Secret: ${secret}`
```

### H2
```
C.h2.say[0] → L3("Kompyuter kutishni biladimi? setTimeout funksiyani keyinroq ishga tushiradi. Men unga uch ming millisekund berdim — bu uch soniya. Konsolda qaysi tartibda chiqadi?",
 'Умеет ли компьютер ждать? setTimeout запускает функцию позже. Я дал ему три тысячи миллисекунд — это три секунды. В каком порядке всё появится в консоли?',
 'Can the computer wait? setTimeout runs a function later. I gave it three thousand milliseconds: that’s three seconds. In what order will things show up in the console?')
C.h2.right → L3("Topdingiz: «Kuting!» oldin, sovg'a — keyin.", 'Верно: сначала «Жди!», приз — потом.', 'Right: “Wait!” first, the prize after.')
C.h2.wrong → L3("Oldin «Kuting!», uch soniyadan keyin — sovg'a.", 'Сначала «Жди!», через три секунды — приз.', 'First “Wait!”, and three seconds later, the prize.')
C.h2.say[1] → L3("«Kuting!» birinchi chiqdi! Men dastur uch soniya kutib, keyin davom etadi, deb o'ylagandim.", '«Жди!» вышло первым! А я думал, программа подождёт три секунды и потом пойдёт дальше.', '“Wait!” came out first! I thought the program would wait three seconds and then carry on.')
C.h2.askDone → L3("Topishmoq: setTimeout butun kodni to'xtatib turadimi?", 'Загадка: setTimeout останавливает весь код?', 'Riddle: does setTimeout pause all the code?')
```

### S1
```
C.s1.say → L3("Keling, vaqt chizig'ida kuzatamiz.", 'Последим по полосе времени.', 'Let’s watch it on the time strip.')
C.s1.riddle → L3("Mana! setTimeout kodni to'xtatmaydi. U taymer qo'yadi-yu, kod darrov davom etadi. Uch soniya o'tgach, taymer funksiyani bir marta ishga tushiradi.",
 'Вот! setTimeout не останавливает код. Он ставит таймер, а код сразу идёт дальше. Через три секунды таймер один раз запускает функцию.',
 'There! setTimeout doesn’t stop the code. It sets a timer, and the code goes straight on. After three seconds, the timer runs the function once.')
C.s1.steps[0] → L3("Ming millisekund — bir soniya, besh yuz — yarim soniya.", 'Тысяча миллисекунд — одна секунда, пятьсот — полсекунды.', 'A thousand milliseconds is one second; five hundred is half a second.')
C.s1.steps[1] → L3("Qavs qo'ysak, funksiya darrov ishlab ketdi — taymerga esa hech narsa qolmadi. Xuddi tugma bosilishini kutishdagidek: funksiya nomi bilan, qavssiz beriladi.", 'Со скобками функция сработала сразу — а таймеру ничего не осталось. Как при ожидании нажатия: функцию отдают по имени, без скобок.', 'With brackets, the function ran at once, and nothing was left for the timer. Just like waiting for a click: you hand a function over by name, without brackets.')
C.s1.help[0] → L3("Vaqt chizig'i va konsolga qarang: nima qachon chiqdi?", 'Смотри на полосу времени и консоль: что когда вышло?', 'Look at the time strip and the console: what came out when?')
C.s1.help[1] → L3("setTimeout taymer qo'yadi va kod davom etadi. Vaqt o'tgach, funksiya bir marta ishlaydi.", 'setTimeout ставит таймер, и код идёт дальше. Когда время пройдёт, функция сработает один раз.', 'setTimeout sets a timer and the code carries on. When the time is up, the function runs once.')
C.s1.help[2] → L3("Hayotda: plitaga budilnik qo'yasiz-u, uy vazifasini qilasiz — plita yonida turmaysiz.", 'В жизни: ставишь таймер на плите и делаешь уроки, а не стоишь у плиты.', 'In real life: you set a timer on the stove and do your homework instead of standing by the stove.')
```

### S2
```
C.s2.say → L3("Endi siz ayting: qaysi tartibda chiqadi?", 'Теперь ты скажи: в каком порядке?', 'Now you say: in what order?')
C.s2.rounds[0].no.order → L3("Kim birinchi qo'yilgani emas, qaysi taymer qisqaroqligi muhim.", 'Важно не кто поставлен первым, а какой таймер короче.', 'What matters isn’t which was set first, but which timer is shorter.')
C.s2.rounds[0].no.same → L3("Vaqtlar har xil — bir vaqtda emas.", 'Время разное — не одновременно.', 'The times are different, so not at the same moment.')
C.s2.rounds[0].no.one → L3("Ikkala taymer ham ishlaydi.", 'Срабатывают оба таймера.', 'Both timers fire.')
C.s2.rounds[1].no.first → L3("Nol millisekund ham kutish: avval kod oxirigacha ishlaydi, keyin taymer.", 'Ноль миллисекунд — тоже ожидание: сначала код доходит до конца, потом таймер.', 'Zero milliseconds is still a wait: first the code runs to the end, then the timer.')
C.s2.rounds[1].no.lost → L3("Taymer yo'qolmaydi — kod tugagach ishlaydi.", 'Таймер не пропадает — срабатывает, когда код закончится.', 'The timer doesn’t vanish: it fires when the code is done.')
C.s2.rounds[1].no.err → L3("Qizil xabar yo'q: nol — to'g'ri vaqt.", 'Красного нет: ноль — нормальное время.', 'No red message: zero is a fine time.')
C.s2.rounds[2].no.later → L3("Qavs bor — funksiya darrov ishladi, taymer kutmadi.", 'Есть скобки — функция сработала сразу, таймер не ждал.', 'There are brackets, so the function ran at once without waiting for the timer.')
C.s2.rounds[2].no.none → L3("Qavs bilan funksiya baribir ishlaydi — faqat darrov.", 'Со скобками функция всё равно срабатывает — только сразу.', 'With brackets the function still runs, just right away.')
C.s2.rounds[2].no.err → L3("Qizil xabar yo'q: funksiya bor, u shunchaki erta ishladi.", 'Красного нет: функция есть, она просто сработала рано.', 'No red message: the function exists; it just ran early.')
C.s2.twinNo → L3("Vaqt chizig'iga qarang.", 'Посмотри на полосу времени.', 'Look at the time strip.')
C.s2.hints → R1: L3("Qaysi taymer qisqaroq?", 'Какой таймер короче?', 'Which timer is shorter?') / L3("Vaqt chizig'ida qaysi biri oldinroq turibdi?", 'Какой из них раньше на полосе времени?', 'Which one is earlier on the time strip?')
            R2: L3("Taymer kod tugashidan oldin ishlay oladimi?", 'Может ли таймер сработать раньше, чем закончится код?', 'Can a timer fire before the code is done?') / L3("Nol millisekund bo'lsa ham, kod qayerda turadi?", 'Даже при нуле миллисекунд — где в это время код?', 'Even with zero milliseconds, where is the code at that point?')
            R3: L3("Funksiya nomidan keyin nima turibdi?", 'Что стоит после имени функции?', 'What comes after the function name?') / L3("Qavs bilan funksiya qachon ishlaydi?", 'Когда срабатывает функция со скобками?', 'When does a function with brackets run?')
C.s2.ok → L3("Taymerlarning tartibini bilasiz!", 'Ты знаешь порядок таймеров!', 'You know the order of timers!')
```

### S3
```
C.s3.say → L3("Endi navbat sizda! Sandiqni kechiktirib ochamiz.", 'Теперь ты! Откроем сундук с задержкой.', 'Your turn! Let’s open the chest with a delay.')
C.s3.rounds[0].goal → L3("Kerak: sandiq ikki soniyadan keyin ochilsin", 'Нужно: сундук откроется через две секунды', 'Goal: the chest opens after two seconds')
C.s3.rounds[0].ask → L3("Vaqtni yozing", 'Впиши время', 'Type the time')
C.s3.rounds[0].msgs.seconds → L3("Juda tez ochildi: bu ikki millisekund. Vaqt millisekundda yoziladi.", 'Открылся слишком быстро: это две миллисекунды. Время пишут в миллисекундах.', 'It opened too fast: that’s two milliseconds. Time is written in milliseconds.')
C.s3.rounds[0].msgs.tooLong → L3("Juda uzoq kutildi — chiziqqa qarang. Bir soniyada necha millisekund?", 'Ждали слишком долго — посмотри на полосу. Сколько миллисекунд в секунде?', 'It waited too long. Look at the strip. How many milliseconds are in a second?')
C.s3.rounds[0].msgs.unit → L3("Bu yerga faqat son yoziladi, so'zsiz.", 'Сюда пишут только число, без слов.', 'Only a number goes here, no words.')
C.s3.rounds[0].hints → L3("Bir soniya necha millisekund?", 'Сколько миллисекунд в одной секунде?', 'How many milliseconds are in one second?') / L3("Ikki soniya-chi?", 'А в двух секундах?', 'And in two seconds?')
C.s3.rounds[1].goal → L3("Kerak: ikki soniyadan keyin openChest ishlasin", 'Нужно: через две секунды сработает openChest', 'Goal: openChest runs after two seconds')
C.s3.rounds[1].ask → L3("Taymerga funksiyani bering", 'Отдай таймеру функцию', 'Give the timer the function')
C.s3.rounds[1].msgs.parens41 → L3("Qavs bilan funksiya darrov ishladi — taymerga hech narsa qolmadi.", 'Со скобками функция сработала сразу — таймеру ничего не осталось.', 'With brackets the function ran at once, so nothing was left for the timer.')
C.s3.rounds[1].msgs.quotedFn → L3("Qo'shtirnoq ichida — matn, funksiya emas: taymer ishladi, lekin hech narsa bo'lmadi.", 'В кавычках — текст, а не функция: таймер сработал, но ничего не случилось.', 'In quotes it’s text, not a function: the timer fired, but nothing happened.')
C.s3.rounds[1].hints → L3("Taymer qaysi funksiyani ishga tushirsin?", 'Какую функцию должен запустить таймер?', 'Which function should the timer run?') / L3("Tugma bosilishini kutganda funksiyani qanday bergan edik?", 'Как мы отдавали функцию, когда ждали нажатия?', 'How did we hand over the function when we waited for a click?')
C.s3.rounds[2].goal → L3("Kerak: bir yarim soniyadan keyin maslahat chiqsin", 'Нужно: через полторы секунды появится подсказка', 'Goal: the hint appears after one and a half seconds')
C.s3.rounds[2].ask → L3("Taymer qatorini to'liq yozing", 'Напиши строку таймера целиком', 'Write the whole timer line')
C.s3.rounds[2].msgs.caseST → L3("Bunday buyruq yo'q — harflar katta-kichikligiga qarang, qizil xabar.", 'Такой команды нет — посмотри на большие и маленькие буквы — красное.', 'There’s no such command. Check the capital and small letters. It’s red.')
C.s3.rounds[2].msgs.swap → L3("Vaqt o'tdi, lekin hech narsa bo'lmadi: birinchi funksiya, keyin vaqt.", 'Время прошло, но ничего не случилось: сначала функция, потом время.', 'The time passed, but nothing happened: the function goes first, then the time.')
C.s3.rounds[2].msgs.wrongTime → L3("Maslahat boshqa vaqtda chiqdi — chiziqqa qarang.", 'Подсказка вышла в другое время — посмотри на полосу.', 'The hint came out at a different time. Look at the strip.')
C.s3.rounds[2].msgs.noTime → L3("Vaqt yozilmagan — maslahat deyarli darrov chiqdi.", 'Время не задано — подсказка вышла почти сразу.', 'No time is given, so the hint came out almost at once.')
C.s3.rounds[2].hints → L3("Qaysi buyruq, qaysi funksiya, qancha vaqt?", 'Какая команда, какая функция, сколько времени?', 'Which command, which function, how much time?') / L3("Bir yarim soniya — necha millisekund? Funksiya va vaqt qaysi tartibda?", 'Полторы секунды — сколько миллисекунд? В каком порядке функция и время?', 'One and a half seconds is how many milliseconds? In what order do the function and the time go?')
C.s3.rounds[2].hint3 → образец `setTimeout(ring, 2500);`
C.s3.ok → L3("Sandiq ham, maslahat ham o'z vaqtida!", 'И сундук, и подсказка — вовремя!', 'The chest and the hint both arrive on time!')
```

### S4
```
C.s4.say → L3("Taymer sahifani qanday o'zgartiradi? Uchta misol.", 'Как таймер меняет страницу? Три примера.', 'How does a timer change the page? Three examples.')
C.s4.steps[0] → L3("Bosish — darrov «Ochilmoqda», ikki soniyadan keyin — tasodifiy sovg'a.", 'Нажатие — сразу «Открывается», через две секунды — случайный приз.', 'A click shows “Opening” at once, and two seconds later, a random prize.')
C.s4.steps[1] → L3("Uch soniyadan keyin maslahatga class qo'shildi — u ko'rindi.", 'Через три секунды подсказке добавили class — она появилась.', 'After three seconds the hint got a class, and it appeared.')
C.s4.steps[2] → L3("Uch, ikki, bir — uchta taymer bilan. Ishlayapti, lekin qatorlar ko'p.", 'Три, два, один — тремя таймерами. Работает, но строк много.', 'Three, two, one, with three timers. It works, but that’s a lot of lines.')
C.s4.help[0] → L3("Sahifa qachon o'zgardi?", 'Когда изменилась страница?', 'When did the page change?')
C.s4.help[1] → L3("Taymer sahifani keyinroq o'zgartiradi — bosishdan keyin yoki o'zi.", 'Таймер меняет страницу позже — после нажатия или сам.', 'A timer changes the page later, after a click or on its own.')
C.s4.help[2] → L3("Hayotda: darrov emas, biroz kutib ochiladigan sovg'a qutisi.", 'В жизни: коробка с подарком, которая открывается не сразу, а немного погодя.', 'In real life: a gift box that opens not right away, but after a moment.')
```

### S5
```
C.s5.say → L3("Salyut yig'amiz: bosgandan uch soniya o'tib.", 'Соберём салют: через три секунды после нажатия.', 'Let’s build fireworks: three seconds after the click.')
C.s5.goal → L3("Kerak: bosilgach uch soniyadan keyin salyut", 'Нужно: салют через три секунды после нажатия', 'Goal: fireworks three seconds after the click')
C.s5.ask → L3("Buyruq, funksiya va vaqtni yig'ing", 'Собери команду, функцию и время', 'Build the command, the function and the time')
C.s5.msgs.listener → L3("Bu buyruq bosishni kutadi, vaqtni emas.", 'Эта команда ждёт нажатия, а не времени.', 'That command waits for a click, not for time.')
C.s5.hints → L3("Kim kutadi, kimni ishga tushiradi, qancha kutadi?", 'Кто ждёт, кого запускает, сколько ждёт?', 'Who waits, who does it run, and how long does it wait?') / L3("Uch soniya — necha millisekund? Funksiya qavslimi?", 'Три секунды — сколько миллисекунд? Функция со скобками?', 'Three seconds is how many milliseconds? Does the function have brackets?')
C.s5.ok → L3("Salyut o'z vaqtida!", 'Салют — вовремя!', 'Fireworks, right on time!')
```
`caseST`, `parens41`, `quotedFn`, `seconds` — тексты S3.

### S6
```
C.s6.say → L3("Uchta taymer buzilgan. Vaqt chizig'iga qarang!", 'Три таймера сломаны. Смотри на полосу времени!', 'Three timers are broken. Look at the time strip!')
C.s6.rounds[0].why → L3("Qavs funksiyani darrov ishlatadi. Taymerga funksiyaning nomi beriladi.", 'Скобки запускают функцию сразу. Таймеру отдают имя функции.', 'Brackets run the function at once. You give the timer the function’s name.')
C.s6.rounds[1].why → L3("JavaScript harflarni farqlaydi: setTimeout — T katta harf bilan.", 'JavaScript различает буквы: setTimeout — с большой T.', 'JavaScript tells letters apart: setTimeout has a capital T.')
C.s6.rounds[2].why → L3("Avval funksiya, keyin vaqt. Aks holda taymer ishlaydi, lekin funksiyasi yo'q.", 'Сначала функция, потом время. Иначе таймер срабатывает, а функции у него нет.', 'Function first, then time. Otherwise the timer fires but has no function.')
C.s6.hints → R1: L3("Sovg'a qachon chiqdi?", 'Когда вышел приз?', 'When did the prize come out?') / L3("Funksiya nomidan keyin nima ortiqcha?", 'Что лишнее после имени функции?', 'What’s extra after the function name?')
            R2: L3("Qizil xabar nima deyapti?", 'Что говорит красное сообщение?', 'What does the red message say?') / L3("Buyruq nomini harfma-harf solishtiring.", 'Сравни имя команды буква за буквой.', 'Compare the command name letter by letter.')
            R3: L3("Taymerlar ro'yxati nima deyapti?", 'Что говорит список таймеров?', 'What does the timer list say?') / L3("Qavs ichida birinchi nima turishi kerak?", 'Что должно стоять в скобках первым?', 'What should come first inside the brackets?')
C.s6.ok → L3("Uchala taymer ishlayapti!", 'Все три таймера работают!', 'All three timers work!')
```

### S7
```
C.s7.say → L3("Endi o'z taymeringiz — namunasiz! Kartochkani tanlang.", 'Теперь свой таймер — без образца! Выбери карточку.', 'Now your own timer, no example! Pick a card.')
C.s7.cards → «Sandiq» / «Сундук» / “Chest”; «Svetofor» / «Светофор» / “Traffic light”; «Sirli xabar» / «Тайное послание» / “Secret message”
C.s7.cardGoal[0] → L3("Kerak: bosilgach ikki soniyadan keyin tasodifiy sovg'a", 'Нужно: через две секунды после нажатия — случайный приз', 'Goal: a random prize two seconds after the click')
C.s7.cardGoal[1] → L3("Kerak: bosilgach uch soniyadan keyin chiroq yashil", 'Нужно: через три секунды после нажатия свет зелёный', 'Goal: the light turns green three seconds after the click')
C.s7.cardGoal[2] → L3("Kerak: bosilgach bir yarim soniyadan keyin sirli xabar", 'Нужно: через полторы секунды после нажатия — тайное послание', 'Goal: a secret message one and a half seconds after the click')
C.s7.check → ☐ L3("darrov — «Kuting...»", 'сразу — «Подожди...»', 'at once: “Wait...”') · ☐ L3("kerakli vaqtdan keyin — natija", 'через нужное время — результат', 'after the right time: the result') · ☐ L3("bir marta", 'один раз', 'once') · ☐ L3("vaqt kartochkadagidek", 'время как на карточке', 'the time matches the card')
C.s7.msgs.noLater → L3("Taymer ishladi, lekin later sahifani o'zgartirmadi.", 'Таймер сработал, но later не изменила страницу.', 'The timer fired, but later didn’t change the page.')
C.s7.hints[0] → L3("Keyinroq nima bo'lishi kerak va qachon?", 'Что должно случиться позже и когда?', 'What should happen later, and when?')
C.s7.hints[1] → L3("later ichida sahifani nima o'zgartiradi? go ichida taymerni qanday qo'yasiz?", 'Что меняет страницу внутри later? Как поставить таймер внутри go?', 'What changes the page inside later? How do you set the timer inside go?')
C.s7.ok → L3("Taymeringiz o'z vaqtida ishlayapti!", 'Твой таймер срабатывает вовремя!', 'Your timer fires right on time!')
```
Остальные причины — тексты S3; `empty`, `syntax8`, `notDef7`, `other8`, `hints[2]` — как в Уроке 40.

### E1
```
C.e1.roles.st → L3("setTimeout(funksiya, ms) — bir marta, keyinroq", 'setTimeout(функция, мс) — один раз, позже', 'setTimeout(function, ms): once, later')
C.e1.roles.ms → L3("1000 ms — bir soniya", '1000 мс — одна секунда', '1000 ms: one second')
C.e1.roles.go → L3("kod kutmaydi — davom etadi", 'код не ждёт — идёт дальше', 'the code doesn’t wait; it carries on')
C.e1.roles.name → L3("funksiya — qavssiz", 'функция — без скобок', 'the function goes without brackets')
C.e1.say.riddle → L3("setTimeout butun kodni to'xtatadi, deb o'ylagandim. Kod kutmas ekan — taymer o'zi kutadi.", 'Я думал, setTimeout останавливает весь код. А код не ждёт — ждёт сам таймер.', 'I thought setTimeout stops all the code. The code doesn’t wait; the timer does.')
C.e1.say.st → L3("setTimeout funksiyani nomi bilan oladi va vaqt o'tgach bir marta ishga tushiradi. Vaqt — millisekundda.", 'setTimeout получает функцию по имени и запускает её один раз, когда пройдёт время. Время — в миллисекундах.', 'setTimeout takes a function by name and runs it once when the time is up. Time is in milliseconds.')
C.e1.say.own → L3("Mana sizning taymeringiz.", 'Вот твой таймер.', 'Here’s your timer.')
C.e1.say.ownKodi → L3("Mana mening sandig'im.", 'А вот мой сундук.', 'And here’s my chest.')
C.e1.say.bridge → L3("Uch, ikki, bir uchun uchta taymer qo'ydik — qatorlar ko'p. Bir marta emas, har soniyada takrorlansa-chi — masalan, o'n, to'qqiz, sakkiz…? Buni keyingi darsda sanab ko'ramiz!",
 'Для «три, два, один» мы поставили три таймера — строк много. А если повторять не один раз, а каждую секунду — например, десять, девять, восемь…? Посчитаем в следующем уроке!',
 'For three, two, one we set three timers: lots of lines. What if it repeats every second instead of once, like ten, nine, eight…? We’ll count it down next lesson!')
```
Внизу печатно «Keyingi dars: setInterval va teskari sanoq».

## 4. Правки на подтверждение
- **A** — H2: вторая фраза и конец (п. 2.1).
- **B** — S3 R2 `quotedFn` без слов о выполнении строки браузером (п. 2.3).
- **C** — `UI.numToo` для `"2000"` в S3 R1.
- **D** — мост E1: концовка «Buni keyingi darsda sanab ko'ramiz!»; `UI.next` Урока 42 «setInterval va teskari sanoq» / «setInterval и обратный отсчёт» / “setInterval and the countdown” (RU = `_course.js` n: 24, часть 2).

## 5. Сверка с Уроком 40
1. Первая фраза H2 = вопрос моста 40/03 п. 3.5 дословно.
2. META = `UI.next` 40.
3. Вторая фраза и конец H2, концовка моста, зачин S7 — не повторяют 31–40.
