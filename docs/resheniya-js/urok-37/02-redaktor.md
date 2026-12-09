Редактор узбекского · Область: Урок 37 JS «Преобразование массива: map» (`lessons/javascript/21-preobrazovanie-massiva.jsx`, n: 21), шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к черновику `urok-37/01-metodist.md` v1. Без агентов, кратко: ключи, которых нет ниже, — как в черновике.

## 1. Ответы методисту
1. **META** — «37-dars. Massivdan yangi massiv: map» (= `UI.next` Урока 36).
2. **«har biridan yangisini yasaydi»** — естественно; в речи чередую с «har birining o'rniga javobni qo'yadi».
3. **Мост E2** — концовка «Bu — keyingi darsning mavzusi!» (не 31–36).
4. **`OUT`** — «so'm» / «сум» / «coins».

## 2. Замечания
1. **H2:** первая фраза — мост E2 Урока 36 дословно. Вторая — «Har biridan yangisini yasaydigan buyruq bor — map.» (не повторяет H2 32–36), конец — «Qaysi javobni tanlaysiz?».
2. **S3 R1 `filterLike`** — правдив только когда функция отдаёт непустую строку (у `getName` так). Текст общий: «filter o'yinchilarni butunligicha oldi — ismlar emas».
3. **S6 R3** — ошибка на строке 2, а правка на строке 1: `below` Урока 33 годится дословно? Нет — в тексте «olib tashlash». Свой `belowMap`.
4. **«xato», «chaqiruv», «ya'ni»** — нет. Аффиксы — к узбекским словам («team massivi», «prices massivi»).

## 3. Тексты

### META, UI, OUT
```
META.lessonTitle → L3("37-dars. Massivdan yangi massiv: map", 'Урок 37. Преобразование массива: map', 'Lesson 37. Transforming an array: map')
UI.next → L3("Shablon stringlar", 'Шаблонные строки', 'Template strings')
UI.checkTable, itemCol, ansCol, callNo — Урок 35; UI.same, UI.result — Урок 36
UI.newArr → L3("yangi massiv", 'новый массив', 'new array')
OUT.names — Урок 35; OUT.som → L3("so'm", 'сум', 'coins')
OUT.heroes → Ali / Bek / Zuhra; Аня / Боря / Зоя; Ali / Ben / Zoe
```

### H2
```
C.h2.say[0] → L3("Massivdan yangi ma'lumotni qanday olamiz? Har biridan yangisini yasaydigan buyruq bor — map. Men unga boylarni tekshiradigan funksiyani berdim. Konsolga nima chiqadi? Qaysi javobni tanlaysiz?",
 'Как получить из массива новые данные? Есть команда, которая из каждого делает новое, — map. Я дал ей функцию, которая проверяет богатых. Что появится в консоли? Какой ответ выберешь?',
 'How do we get new data out of an array? There’s a command that makes something new from each one: map. I gave it the function that checks for rich players. What shows up in the console? Which answer do you pick?')
C.h2.right → L3("Topdingiz: to'rtta true va false.", 'Верно: четыре true и false.', 'Right: four trues and falses.')
C.h2.wrong → L3("Konsolda to'rtta javob: true va false.", 'В консоли четыре ответа: true и false.', 'The console shows four answers: true and false.')
C.h2.say[1] → L3("Boylar o'rniga true va false chiqdi! Men map ham filter kabi tanlaydi, deb o'ylagandim.", 'Вместо богатых — true и false! А я думал, map выбирает, как filter.', 'Instead of the rich players, it’s true and false! I thought map picks, like filter.')
C.h2.askDone → L3("Topishmoq: map ham tanlaydimi?", 'Загадка: map тоже выбирает?', 'Riddle: does map pick too?')
```

### S1
```
C.s1.say → L3("Keling, map nima qilganini jadvalda ko'ramiz.", 'Посмотрим в таблице, что сделал map.', 'Let’s see in the table what map did.')
C.s1.riddle → L3("Mana gap nimada! map hech kimni tanlamaydi. U har bir o'yinchini funksiyaga beradi va uning o'rniga javobni qo'yadi. Funksiya true yoki false aytdi — yangi massivda ham shular. O'yinchi to'rtta — javob ham to'rtta.",
 'Вот в чём дело! map никого не выбирает. Он отдаёт каждого игрока функции и ставит на его место ответ. Функция сказала true или false — в новом массиве они и есть. Игроков четыре — ответов тоже четыре.',
 'That’s it! map doesn’t pick anyone. It gives each player to the function and puts the answer in that player’s place. The function said true or false, so that’s what the new array holds. Four players, four answers.')
C.s1.steps[0] → L3("Endi funksiya o'yinchining ismini qaytaradi. map har biridan ism yasadi: to'rtta ism. team massivi esa joyida.", 'Теперь функция возвращает имя игрока. map сделал из каждого имя: четыре имени. А team на месте.', 'Now the function returns the player’s name. map made a name from each: four names. And team is still there.')
C.s1.steps[1] → L3("Chegirma! Har bir narx ikki baravar. Yangi massivda yangi narxlar, eskisi o'zgarmadi.", 'Распродажа! Каждая цена вдвое. В новом массиве новые цены, старый не изменился.', 'A sale! Every price doubled. The new array has new prices; the old one didn’t change.')
C.s1.help[0] → L3("Ikki qutini va jadvalni solishtiring: nechta qator, nechta katak?", 'Сравни две коробки и таблицу: сколько строк, сколько ячеек?', 'Compare the two boxes and the table: how many rows, how many cells?')
C.s1.help[1] → L3("map yangi massiv beradi: uzunligi o'sha-o'sha, har bir o'rinda — funksiyaning javobi. Eskisi o'zgarmaydi.", 'map отдаёт новый массив: длина та же, на каждом месте — ответ функции. Старый не меняется.', 'map gives a new array: same length, and in each place the function’s answer. The old one doesn’t change.')
C.s1.help[2] → L3("Hayotda: tarjimon har bir so'zga bitta so'z topadi. So'zlar soni o'sha-o'sha, faqat har biri yangi.", 'В жизни: переводчик на каждое слово подбирает слово. Слов столько же, только каждое новое.', 'In real life: a translator finds a word for each word. Same number of words, just each one new.')
```

### S2
```
C.s2.say → L3("Endi siz ayting: map nima beradi?", 'Теперь ты скажи: что отдаст map?', 'Now you say: what will map give back?')
C.s2.rounds[0].no.picked → L3("Ikkita — bu filter bo'lardi. map hech kimni tashlab ketmaydi.", 'Два — это был бы filter. map никого не пропускает.', 'Two would be filter. map doesn’t leave anyone out.')
C.s2.rounds[0].no.one → L3("Bitta — bu find. map hammasidan so'raydi.", 'Один — это find. map спрашивает всех.', 'One is find. map asks everyone.')
C.s2.rounds[0].no.und → L3("map massiv beradi, massivda esa length bor.", 'map отдаёт массив, а у массива есть length.', 'map gives an array, and an array has length.')
C.s2.rounds[0].twin.why → L3("Massivda beshta element — yangisida ham beshta.", 'В массиве пять элементов — в новом тоже пять.', 'Five elements in the array, so five in the new one.')
C.s2.rounds[1].no.doubled → L3("Yangi narxlar sale massivida. prices massiviga map tegmaydi.", 'Новые цены — в sale. prices map не трогает.', 'The new prices are in sale. map doesn’t touch prices.')
C.s2.rounds[1].no.empty → L3("map hech narsani o'chirmaydi.", 'map ничего не стирает.', 'map doesn’t erase anything.')
C.s2.rounds[1].no.err → L3("Qizil xabar yo'q: prices joyida.", 'Красного нет: prices на месте.', 'No red message: prices is right there.')
C.s2.rounds[1].twin.why → L3("map ismlarni yangi massivga yig'di, team massividagi o'yinchilar o'sha-o'sha.", 'map собрал имена в новый массив, игроки в team те же.', 'map gathered the names into a new array; the players in team are the same.')
C.s2.rounds[2].no.doubled → L3("Funksiyada return yo'q — u hisoblaydi, lekin javob bermaydi.", 'В функции нет return — она считает, но не отвечает.', 'The function has no return: it calculates but doesn’t answer.')
C.s2.rounds[2].no.empty → L3("Bo'sh emas: o'rinlar uchta, lekin har birida undefined.", 'Не пустой: мест три, но на каждом undefined.', 'Not empty: three places, but each holds undefined.')
C.s2.rounds[2].no.err → L3("Qizil xabar yo'q: javobsiz funksiya undefined beradi.", 'Красного нет: функция без ответа даёт undefined.', 'No red message: a function with no answer gives undefined.')
C.s2.rounds[2].twin.why → L3("console.log ko'rsatadi, lekin javob bermaydi — massivda undefined.", 'console.log показывает, но не отвечает — в массиве undefined.', 'console.log shows, but doesn’t answer, so the array holds undefined.')
C.s2.twinNo → L3("Jadval va Xotiraga qarang.", 'Посмотри на таблицу и «Память».', 'Look at the table and Memory.')
C.s2.hints → R1: L3("Jadvalda nechta qator bor?", 'Сколько строк в таблице?', 'How many rows are in the table?') / L3("map kimnidir tashlab ketadimi?", 'map кого-нибудь пропускает?', 'Does map leave anyone out?')
            R2: L3("Yangi narxlar qaysi qutida?", 'В какой коробке новые цены?', 'Which box holds the new prices?') / L3("map eski massivni o'zgartiradimi?", 'map меняет старый массив?', 'Does map change the old array?')
            R3: L3("Funksiya nimani qaytaryapti?", 'Что функция возвращает?', 'What does the function return?') / L3("Javobsiz funksiya nima beradi?", 'Что даёт функция без ответа?', 'What does a function with no answer give?')
C.s2.ok → L3("map nima berishini endi bilasiz!", 'Теперь ты знаешь, что отдаёт map!', 'Now you know what map gives back!')
```

### S3
```
C.s3.say → L3("Endi navbat sizda! Kodiga tablo yasaymiz.", 'Теперь ты! Сделаем Коди табло.', 'Your turn! Let’s make Kodi a scoreboard.')
C.s3.rounds[0].goal → L3("Kerak: tabloda jamoadagi hamma ismlar", 'Нужно: на табло все имена команды', 'Goal: every name on the team, on the scoreboard')
C.s3.rounds[0].ask → L3("Har biridan yangisini yasaydigan buyruqni yozing", 'Впиши команду, которая из каждого делает новое', 'Type the command that makes something new from each one')
C.s3.rounds[0].msgs.whole37 → L3("Bu yerga faqat buyruq nomi: nuqta va qavslar bor.", 'Сюда — только имя команды: точка и скобки уже есть.', 'Only the command name goes here: the dot and brackets are already there.')
C.s3.rounds[0].msgs.filterLike → L3("filter o'yinchilarni butunligicha oldi — ismlar emas. Har biridan ism yasash kerak.", 'filter взял игроков целиком — не имена. Нужно из каждого сделать имя.', 'filter took the whole players, not names. You need to make a name from each one.')
C.s3.rounds[0].msgs.findLike → L3("find bitta o'yinchini berdi. Hamma ismlar kerak.", 'find отдал одного игрока. Нужны все имена.', 'find gave one player. You need all the names.')
C.s3.rounds[0].msgs.forEachUndef → L3("forEach hech narsa qaytarmaydi — qutida undefined.", 'forEach ничего не отдаёт — в коробке undefined.', 'forEach gives nothing back, so the box holds undefined.')
C.s3.rounds[0].msgs.caseM → L3("Bunday buyruq yo'q — harflar katta-kichikligi boshqa.", 'Такой команды нет — регистр букв другой.', 'There’s no such command: the capital letters are different.')
C.s3.rounds[0].msgs.noMethod37 → L3("Massivda bunday buyruq yo'q.", 'У массива нет такой команды.', 'Arrays don’t have that command.')
C.s3.rounds[0].hints → L3("filter tanlaydi. Har biridan yangisini qaysi buyruq yasaydi?", 'filter отбирает. Какая команда делает новое из каждого?', 'filter picks. Which command makes something new from each one?') / L3("Uch harfli buyruqni eslang — u yangi massiv beradi.", 'Вспомни команду из трёх букв — она отдаёт новый массив.', 'Remember the three-letter command that gives a new array.')
C.s3.rounds[1].goal → L3("Kerak: tabloda hammaning tangalari", 'Нужно: на табло монеты каждого', 'Goal: everyone’s coins on the scoreboard')
C.s3.rounds[1].ask → L3("Funksiya nimani qaytarishini yozing", 'Впиши, что возвращает функция', 'Type what the function returns')
C.s3.rounds[1].msgs.wholeObj37 → L3("p — o'yinchining o'zi: o'yinchilar butunligicha chiqdi.", 'p — игрок целиком: вышли игроки целиком.', 'p is the whole player, so whole players came out.')
C.s3.rounds[1].msgs.arrName37 → L3("team — butun jamoa, unda coins yo'q: to'rtta undefined. Bittasiga qarang — p ga.", 'team — вся команда, у неё нет coins: четыре undefined. Смотри на одного — на p.', 'team is the whole team; it has no coins, so four undefineds. Look at one: p.')
C.s3.rounds[1].msgs.noItem37 → L3("coins oldida p yo'q — bunday quti yo'q, qizil xabar.", 'coins без p — такой коробки нет — красное.', 'coins without p: there’s no such box, so it’s red.')
C.s3.rounds[1].msgs.wrongKey37 → L3("Bu boshqa xususiyat. Tangalar qayerda turibdi?", 'Это другое свойство. Где лежат монеты?', 'That’s a different property. Where are the coins?')
C.s3.rounds[1].msgs.cond37 → L3("Savol berdingiz — javob true yoki false. Tangalarning o'zi kerak.", 'Это вопрос — ответ true или false. Нужны сами монеты.', 'You asked a question, so the answer is true or false. You need the coins themselves.')
C.s3.rounds[1].msgs.byHand37 → L3("Boshqa jamoada tekshirdik — noto'g'ri chiqdi: son qo'lda yozilgan.", 'Мы проверили на другой команде — вышло не то: число вписано руками.', 'We tried another team and it came out wrong: the number is typed by hand.')
C.s3.rounds[1].hints → L3("Bitta o'yinchidan nimani olamiz?", 'Что берём у одного игрока?', 'What do we take from one player?') / L3("O'yinchi qaysi qutida, tangalar qaysi xususiyatda?", 'В какой коробке игрок, в каком свойстве монеты?', 'Which box holds the player, and which property holds the coins?')
C.s3.rounds[1].hint3 → образец `return h.power;`
C.s3.rounds[2].goal → L3("Kerak: konsolda chegirmadagi birinchi narx", 'Нужно: в консоли первая цена со скидкой', 'Goal: the first sale price in the console')
C.s3.rounds[2].ask → L3("Konsolga nimani chiqarishni yozing", 'Впиши, что вывести в консоль', 'Type what to print to the console')
C.s3.rounds[2].msgs.origArr37 → L3("Bu eski narx — prices o'zgarmagan.", 'Это старая цена — prices не изменился.', 'That’s the old price; prices didn’t change.')
C.s3.rounds[2].msgs.wholeArr → L3("Massiv butunligicha chiqdi, bitta narx kerak.", 'Вышел весь массив, а нужна одна цена.', 'The whole array came out, but you need one price.')
C.s3.rounds[2].msgs.idx1 → L3("Indekslar noldan boshlanadi — bu ikkinchi narx.", 'Индексы с нуля — это вторая цена.', 'Indexes start at zero: that’s the second price.')
C.s3.rounds[2].msgs.noIdx37 → L3("Massivda bunday xususiyat yo'q — undefined. Oldin indeks kerak.", 'У массива нет такого свойства — undefined. Сначала нужен индекс.', 'The array has no such property, so it’s undefined. You need an index first.')
C.s3.rounds[2].hints → L3("Yangi narxlar qaysi qutida?", 'В какой коробке новые цены?', 'Which box holds the new prices?') / L3("Massivning birinchi elementini qanday olamiz?", 'Как достать первый элемент массива?', 'How do you get the first element of an array?')
C.s3.ok → L3("Tablo tayyor!", 'Табло готово!', 'The scoreboard is ready!')
```

### S4
```
C.s4.say → L3("Yangi massiv bilan nima qilsa bo'ladi? Uchta misol.", 'Что делать с новым массивом? Три примера.', 'What can you do with the new array? Three examples.')
C.s4.steps[0] → L3("Ismlarni forEach sahifaga chiqaryapti — har bir ism o'z qatorida.", 'Имена выводит на страницу forEach — каждое имя на своей строке.', 'forEach puts the names on the page, each on its own line.')
C.s4.steps[1] → L3("Funksiya songa matn qo'shadi — narxlar yorliq bo'ldi.", 'Функция добавляет к числу текст — цены стали ценниками.', 'The function adds text to the number, so the prices became price tags.')
C.s4.steps[2] → L3("Oldin filter boylarni tanladi, keyin map ulardan ism yasadi. Ikki qator — ikki ish.", 'Сначала filter отобрал богатых, потом map сделал из них имена. Две строки — два дела.', 'First filter picked the rich players, then map made names from them. Two lines, two jobs.')
C.s4.help[0] → L3("Sahifada va Xotirada nima paydo bo'ldi?", 'Что появилось на странице и в «Памяти»?', 'What appeared on the page and in Memory?')
C.s4.help[1] → L3("Yangi massivni chiqarsa, yorliq qilsa, oldin filter bilan tanlab olsa bo'ladi.", 'Новый массив можно вывести, подписать, а до map — отобрать через filter.', 'You can print the new array, label it, or pick with filter before map.')
C.s4.help[2] → L3("Hayotda: oldin pishgan olmalarni tanlaysiz, keyin har biridan sharbat qilasiz.", 'В жизни: сначала выбираешь спелые яблоки, потом из каждого делаешь сок.', 'In real life: first you pick the ripe apples, then you make juice from each one.')
```

### S5
```
C.s5.say → L3("Qahramonlar tablosini yig'amiz: ism va kuch.", 'Соберём табло героев: имя и сила.', 'Let’s build the hero scoreboard: name and power.')
C.s5.goal → L3("Kerak: sahifada har bir qahramon — ism va kuch", 'Нужно: на странице каждый герой — имя и сила', 'Goal: each hero on the page, with name and power')
C.s5.ask → L3("Funksiya, buyruq va chiqarishni yig'ing", 'Собери функцию, команду и вывод', 'Build the function, the command and the output')
C.s5.msgs.arrName37 → L3("heroes — hamma qahramonlar, ularda name yo'q. Bittasiga qarang — h ga.", 'heroes — все герои, у них нет name. Смотри на одного — на h.', 'heroes is all the heroes; they have no name. Look at one: h.')
C.s5.msgs.noItem37 → L3("name oldida h yo'q — bu boshqa narsa, tabloda bo'sh joy.", 'name без h — это другое, на табло пусто.', 'name without h is something else, so the scoreboard is blank.')
C.s5.msgs.wholeObj37 → L3("h — qahramonning o'zi, tabloda «object Object» chiqadi.", 'h — герой целиком, на табло «object Object».', 'h is the whole hero, so the scoreboard shows “object Object”.')
C.s5.msgs.filterLike → L3("filter qahramonlarni butunligicha oldi — yozuvlar emas.", 'filter взял героев целиком — не надписи.', 'filter took whole heroes, not labels.')
C.s5.msgs.forEachUndef → L3("forEach hech narsa qaytarmaydi — labels da undefined, qizil xabar.", 'forEach ничего не отдаёт — в labels undefined — красное.', 'forEach gives nothing back, so labels is undefined and it’s red.')
C.s5.msgs.findLike → L3("find bitta qahramon beradi — unda forEach yo'q, qizil xabar.", 'find отдаёт одного героя — у него нет forEach — красное.', 'find gives one hero, who has no forEach, so it’s red.')
C.s5.msgs.parens37 → L3("Qavs bilan funksiya darrov chaqirildi — forEach funksiya o'rniga javobni oldi.", 'Со скобками функция вызвалась сразу — forEach получил ответ, а не функцию.', 'With brackets the function ran at once, so forEach got its answer instead of the function.')
C.s5.msgs.mapAgain → L3("label yozuv yasaydi, sahifaga qo'ymaydi — sahifa bo'sh.", 'label делает надпись, но не кладёт на страницу — страница пустая.', 'label makes a label but doesn’t put it on the page, so the page is empty.')
C.s5.hints → L3("Qahramondan nimani olamiz, qaysi buyruq yangisini yasaydi, kim sahifaga qo'yadi?", 'Что берём у героя, какая команда делает новое, кто кладёт на страницу?', 'What do we take from a hero, which command makes something new, and who puts it on the page?') / L3("Qahramon qaysi qutida? Har biridan yangisini qaysi buyruq yasaydi? Sahifaga qaysi funksiya qo'yadi?", 'В какой коробке герой? Какая команда делает новое из каждого? Какая функция кладёт на страницу?', 'Which box holds the hero? Which command makes something new from each? Which function puts it on the page?')
C.s5.ok → L3("Qahramonlar tablosi tayyor!", 'Табло героев готово!', 'The hero scoreboard is ready!')
```

### S6
```
C.s6.say → L3("Uchta map buzilgan. Konsol va Xotiraga qarang!", 'Три map сломаны. Смотри в консоль и «Память»!', 'Three maps are broken. Look at the console and Memory!')
C.s6.rounds[0].goal → L3("Kerak: ikki baravar narxlar", 'Нужно: цены вдвое', 'Goal: doubled prices')
C.s6.rounds[0].why → L3("Funksiya hisobladi, lekin javob bermadi. map javobsiz funksiyadan undefined oladi.", 'Функция посчитала, но не ответила. От функции без ответа map получает undefined.', 'The function calculated but didn’t answer. map gets undefined from a function with no answer.')
C.s6.rounds[1].goal → L3("Kerak: jamoadagi ismlar", 'Нужно: имена команды', 'Goal: the team’s names')
C.s6.rounds[1].why → L3("filter tanlaydi va elementni butunligicha beradi. Har biridan ism yasash — map ishi.", 'filter отбирает и отдаёт элемент целиком. Делать из каждого имя — работа map.', 'filter picks and gives back the whole element. Making a name from each one is map’s job.')
C.s6.rounds[2].goal → L3("Kerak: chegirmadagi narxlar soni", 'Нужно: число цен со скидкой', 'Goal: the number of sale prices')
C.s6.rounds[2].msgs.belowMap → L3("Qizil xabar shu yerda, lekin sale yuqoriroqda bo'sh qolgan.", 'Красное здесь, но sale остался пустым выше.', 'The red is here, but sale was left empty higher up.')
C.s6.rounds[2].why → L3("forEach hech narsa qaytarmaydi — sale da undefined. Yangi massivni map beradi.", 'forEach ничего не отдаёт — в sale undefined. Новый массив отдаёт map.', 'forEach gives nothing back, so sale is undefined. map is what gives a new array.')
C.s6.hints → R1: L3("Yangi massivda nima turibdi?", 'Что лежит в новом массиве?', 'What’s in the new array?') / L3("Funksiya javobni qaysi so'z bilan beradi?", 'Каким словом функция отдаёт ответ?', 'Which word makes a function give an answer?')
            R2: L3("Konsolda ismlarmi yoki o'yinchilarmi?", 'В консоли имена или игроки?', 'Is the console showing names or players?') / L3("Qaysi buyruq tanlaydi, qaysi biri yangisini yasaydi?", 'Какая команда отбирает, а какая делает новое?', 'Which command picks, and which makes something new?')
            R3: L3("sale qutisida nima bor?", 'Что в коробке sale?', 'What’s in the sale box?') / L3("Qaysi buyruq hech narsa qaytarmaydi?", 'Какая команда ничего не отдаёт?', 'Which command gives nothing back?')
C.s6.ok → L3("Uchala map ishlayapti!", 'Все три map работают!', 'All three maps work!')
```

### S7
```
C.s7.say → L3("Endi o'zingiz yozasiz — namunasiz! Kartochkani tanlang.", 'Теперь твоя очередь — без образца! Выбери карточку.', 'Now you write it yourself, no example! Pick a card.')
C.s7.cards → «Narxlar» / «Цены» / “Prices”; «Ismlar» / «Имена» / “Names”; «Ochkolar» / «Очки» / “Points”
C.s7.cardGoal[0] → L3("Kerak: tabloda har bir narx besh tangaga qimmatroq", 'Нужно: на табло каждая цена на пять монет больше', 'Goal: every price on the scoreboard is five coins higher')
C.s7.cardGoal[1] → L3("Kerak: tabloda jamoaning hamma ismlari", 'Нужно: на табло все имена команды', 'Goal: every name on the team, on the scoreboard')
C.s7.cardGoal[2] → L3("Kerak: tabloda har bir o'yinchining ochkosi ikki baravar", 'Нужно: на табло очки каждого игрока вдвое', 'Goal: every player’s points doubled on the scoreboard')
C.s7.check → ☐ L3("return bilan funksiya bor", 'есть функция с return', 'there’s a function with return') · ☐ L3("yangi massiv — map bilan", 'новый массив — через map', 'the new array uses map') · ☐ L3("har bir o'rinda kartochkadagi narsa, eski massiv o'zgarmagan", 'на каждом месте то, что на карточке, старый массив не изменился', 'each place has what the card says, and the old array is unchanged') · ☐ L3("ikkinchi tekshiruvda ham", 'и при второй проверке тоже', 'on the second check too')
C.s7.msgs.noMap37 → L3("Bu darsda yangi massivni shunday olamiz: massiv, nuqta, map va funksiya.", 'В этом уроке новый массив получаем так: массив, точка, map и функция.', 'In this lesson we get a new array like this: array, dot, map and the function.')
C.s7.msgs.filterLike7 → L3("filter tanlaydi, lekin elementlarni o'zgartirmaydi. Kartochkaga har biridan yangisi kerak.", 'filter отбирает, но не меняет элементы. На карточке нужно новое из каждого.', 'filter picks, but doesn’t change the elements. The card needs something new from each one.')
C.s7.msgs.forEachLike7 → L3("forEach hech narsa qaytarmaydi — res da undefined bo'ladi.", 'forEach ничего не отдаёт — в res будет undefined.', 'forEach gives nothing back, so res will be undefined.')
C.s7.msgs.noReturn37 → L3("Funksiyada return yo'q — yangi massivda faqat undefined bo'ladi.", 'В функции нет return — в новом массиве будет только undefined.', 'The function has no return, so the new array will hold only undefined.')
C.s7.msgs.parens37 → L3("Funksiya nomidan keyin qavs bor: u darrov chaqirildi va map funksiya o'rniga javobni oldi — qizil xabar. Funksiya nomi bilan, qavssiz beriladi.", 'После имени функции скобки: она вызвалась сразу, и map получил ответ вместо функции — красное. Функцию отдают по имени, без скобок.', 'There are brackets after the function name: it ran at once and map got its answer instead of the function, so it’s red. A function is handed over by name, without brackets.')
C.s7.msgs.notFn → L3("map funksiya o'rniga boshqa narsa oldi — qizil xabar.", 'map получил не функцию — красное.', 'map got something that isn’t a function, so it’s red.')
C.s7.msgs.allUndef → L3("Hamma o'rinda undefined — funksiya javob bermayapti.", 'На всех местах undefined — функция не отвечает.', 'Every place is undefined: the function isn’t answering.')
C.s7.msgs.sameArr → L3("Elementlar o'zgarmadi — funksiya ularni o'zicha qaytaryapti.", 'Элементы не изменились — функция возвращает их как есть.', 'The elements didn’t change: the function returns them as they are.')
C.s7.msgs.lenDiff → L3("Yangi massiv qisqaroq — bu tanlash, map esa hammasini qoldiradi.", 'Новый массив короче — это отбор, а map оставляет всех.', 'The new array is shorter: that’s picking, and map keeps everyone.')
C.s7.msgs.table37 → L3("Boshqa natija chiqdi. Jadvalga qarang.", 'Вышло не то. Посмотри на таблицу.', 'A different result came out. Look at the table.')
C.s7.msgs.byHand37 → L3("Ma'lumotlarni almashtirdik — noto'g'ri chiqdi: son yoki ism kodga qo'lda yozilgan.", 'Мы поменяли данные — вышло не то: число или имя вписано в код руками.', 'We changed the data and it came out wrong: a number or name is typed into the code by hand.')
C.s7.msgs.hidden37 → L3("Boshqa ma'lumotda tekshirib ko'rdik — noto'g'ri chiqdi. Jadvalga qarang.", 'Мы проверили на других данных — вышло не то. Посмотри на таблицу.', 'We tried other data, and it came out wrong. Look at the table.')
C.s7.hints[0] → L3("Bitta elementdan nima yasash kerak?", 'Что нужно сделать из одного элемента?', 'What do you need to make from one element?')
C.s7.hints[1] → L3("Funksiya nimani qaytaradi? Qaysi buyruq har biridan yangisini yasaydi?", 'Что функция возвращает? Какая команда делает новое из каждого?', 'What does the function return? Which command makes something new from each one?')
C.s7.ok → L3("Har bir element yangisiga aylandi!", 'Каждый элемент стал новым!', 'Every element became something new!')
```
`empty1`/`empty2`, `syntax8`, `name27`, `other8`, `hints[2]` — как в Уроке 36.

### E2
```
C.e2.roles.map → L3("prices.map(double) — yangi massiv, uzunligi o'sha-o'sha", 'prices.map(double) — новый массив той же длины', 'prices.map(double): a new array of the same length')
C.e2.roles.place → L3("har bir o'rinda — funksiyaning javobi", 'на каждом месте — ответ функции', 'in each place, the function’s answer')
C.e2.roles.same → L3("eski massiv o'zgarmaydi", 'старый массив не меняется', 'the old array doesn’t change')
C.e2.roles.vs → L3("filter tanlaydi, map o'zgartiradi", 'filter отбирает, map преобразует', 'filter picks, map transforms')
C.e2.say.riddle → L3("map ham tanlaydi, deb o'ylagandim. Yo'q ekan: u hech kimni tashlab ketmaydi, har birining o'rniga javobni qo'yadi.", 'Я думал, map тоже выбирает. А нет: он никого не пропускает, на место каждого ставит ответ.', 'I thought map picks too. It doesn’t: it leaves no one out and puts an answer in each one’s place.')
C.e2.say.map → L3("map har bir elementni funksiyaga beradi va javoblardan yangi massiv yig'adi.", 'map отдаёт функции каждый элемент и собирает из ответов новый массив.', 'map gives each element to the function and builds a new array from the answers.')
C.e2.say.same → L3("Yangi massivda elementlar o'shancha, eskisi esa o'zgarmaydi.", 'В новом массиве столько же элементов, а старый не меняется.', 'The new array has just as many elements, and the old one doesn’t change.')
C.e2.say.vs → L3("Tanlash kerak bo'lsa — filter, har biridan yangisi kerak bo'lsa — map.", 'Нужно отобрать — filter, нужно новое из каждого — map.', 'To pick, use filter; to make something new from each, use map.')
C.e2.say.own → L3("Mana sizning tablongiz: funksiya yasaydi, map yig'adi.", 'Вот твоё табло: функция делает, map собирает.', 'Here’s your scoreboard: the function makes, map gathers.')
C.e2.say.ownKodi → L3("Mana mening tablom: ochkolar ikki baravar.", 'А вот моё табло: очки вдвое.', 'And here’s my scoreboard: points doubled.')
C.e2.say.bridge → L3("Tabloda matnni plyuslar bilan yopishtirdik: ism, plyus, ikki nuqta, plyus, kuch. Plyuslar ko'p, bo'sh joy esa oson yo'qoladi. Qutini to'g'ridan-to'g'ri matn ichiga, pluslarsiz qo'yib bo'lmaydimi? Bu — keyingi darsning mavzusi!",
 'На табло мы склеивали текст плюсами: имя, плюс, двоеточие, плюс, сила. Плюсов много, а пробел легко потерять. А можно вставить коробку прямо в текст, без плюсов? Это — тема следующего урока!',
 'On the scoreboard we glued text together with pluses: name, plus, colon, plus, power. Lots of pluses, and a space is easy to lose. Can we put a box right inside the text, without pluses? That’s the topic of the next lesson!')
```
В звучащих строках вместо «+» и «:» — слова «plyus», «ikki nuqta». Внизу печатно `UI.nextLesson` + `UI.next`.

## 4. Правки на подтверждение
- **A** — H2: вторая фраза и конец (п. 2.1).
- **B** — S3 R1 `filterLike` — общий текст (п. 2.2).
- **C** — S6 R3 свой `belowMap` (п. 2.3).
- **D** — S7 `say` и `ok` без аффикса к слову map.
- **E** — мост E2: концовка «Bu — keyingi darsning mavzusi!»; `UI.next` Урока 38 «Shablon stringlar» / «Шаблонные строки» / “Template strings” (RU = `_course.js` n: 22).

## 5. Сверка с Уроком 36
1. Первая фраза H2 = вопрос моста 36/03 п. 3.5 дословно на трёх языках.
2. META = `UI.next` Урока 36.
3. Вторая фраза и конец H2 не повторяют 32–36; концовка моста не 31–36.
4. Ключи 36, взятые дословно: `caseF` → `caseM` (тот же текст), `UI.same`, `UI.result`, `typo2`, `call`, `wholeArr`.
