Редактор узбекского · Область: Урок 36 JS «Фильтрация: filter» (`lessons/javascript/20q2-poisk-i-filtraciya.jsx`, n: 20, часть k: 2), шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к черновику методиста v1 (`docs/resheniya-js/urok-36/01-metodist.md`) **с его «Поправками» П9–П13**. Написано в основной сессии без агентов (решение заказчика 07.12.2026), кратко: ключи, которых нет ниже, — как в черновике.

**Прочитано:** `urok-36/01` целиком; `urok-35/02`, `urok-35/03` (п. 3.5); `urok-34/03` п. 4.5.

## 1. Ответы на вопросы методиста

1. **META** — «36-dars. Mosini ajratib olamiz: filter» (= `UI.next` Урока 35, 35/03). «Saralash» не беру: и «сортировка». «Filtrlash» — тоже можно, но тогда слово filter дважды.
2. **Таблица:** «olindi» — отобранным, естественно; «yangi massiv»; у исходного рамка «o'zgarmadi» — да.
3. **«bo'sh massiv», «uzunligi nol»** — естественно; в голосе «uzunligi nolga teng».
4. **`OUT`** — раздел 3.
5. **Мост E2** — естественно, слово map в голосе не звучит. Концовку «Keyingi darsda ko'ramiz!» меняю (Урок 33). `UI.next` Урока 37 — «Massivdan yangi massiv: map» / «Преобразование массива: map» / “Transforming an array: map”; RU = `_course.js` n: 21.
6. **H2 `say[0]`** — первая фраза = мост E1 Урока 35 дословно; вторую и конец меняю (п. 2.1).

## 2. Замечания

1. **H2:** «O'tgan dars shu savol bilan tugagandi» почти дословно повторяет вторые фразы H2 Уроков 32–33; «Taxmin qiling!» — Урок 33. Новая вторая фраза: «Men filter degan buyruqni sinab ko'rdim.»; конец — «Nima deb o'ylaysiz?».
2. **S6 R2 `fixNo.null`** — текста нет. `rich === null` → false → снова тихо: «filter null ham bermaydi: hech kim mos kelmasa, bo'sh massiv beradi».
3. **S7 `noReturn35`** ссылкой не годится — в тексте find (35/03 п. 3.5). Свой `noReturn36` с тем же условием (нет `return` в ¤1 и нет `=>` во всём коде).
4. **S7 `parens`** — свой общий `parens36`, без имени функции и без find.
5. **S3 R1 `findOne36`** — на скрытой команде без богатых `find` даёт `undefined`, и `rich.length` даёт красное. Причина выбирается по вводу на видимом прогоне — там `undefined` в консоли, текст правдив. Годится.
6. **S5 место 2 `push`** — `heroes.push(isStrong)` даёт число 4, на странице «undefined ta kuchli qahramon». Текст «push функцию в героев добавит, а не отберёт» правдив.
7. **E2 `riddle`** — «Я решил, что…» по форме повторяет E1 Урока 35 («Я поспешил: решил…»). Новый зачин: «Filter hech narsa qilmaydi, degandim — noto'g'ri ekan».
8. **`noItem36`, `wholeObj36`, `arrName`** — свои тексты (тексты Урока 35 про find, item, kalit — 35/03 п. 3.5).
9. **«Kuchlilar»** — слово из `OUT`, на языке урока. Числа в голосе — словами («ellik», «yuz»).
10. **«xato»** нет; «chaqiruv» нет; «ya'ni» — нет (новых терминов, требующих толкования, нет: filter — по-английски «сито», одной фразой S1 без «ya'ni»: «filter — inglizcha «elak» degani»).

## 3. Тексты

### META, UI, OUT
```
META.lessonTitle → L3("36-dars. Mosini ajratib olamiz: filter", 'Урок 36. Фильтрация: filter', 'Lesson 36. Filtering: filter')
UI.next → L3("Massivdan yangi massiv: map", 'Преобразование массива: map', 'Transforming an array: map')
UI.checkTable, UI.itemCol, UI.ansCol, UI.callNo — Урок 35
UI.taken → L3("olindi", 'взято', 'taken')
UI.same → L3("o'zgarmadi", 'не изменился', 'unchanged')
UI.result → L3("natija", 'результат', 'result')   // пунктирная коробка без имени в H2
OUT.items, OUT.names — Урок 35
OUT.strongTitle → L3("Kuchlilar", 'Сильные', 'The strong ones')
OUT.strongCount → L3("{n} ta kuchli qahramon", 'Сильных героев: {n}', '{n} strong heroes')
OUT.noFree → L3("Tekin narsa yo'q", 'Бесплатных вещей нет', 'No free things')
OUT.nothing → L3("Hech narsa yo'q", 'Ничего нет', 'Nothing here')
OUT.noMedal → L3("Hali medal yo'q", 'Медалей пока нет', 'No medals yet')
OUT.remove → L3("Chiqarish", 'Убрать', 'Remove')
OUT.noRich → L3("Boy o'yinchi yo'q", 'Богатых игроков нет', 'No rich players')
```
`OUT.strongCount` в коде S5 — `strong.length + " ta kuchli qahramon"` (uz); ru — `"Сильных героев: " + strong.length`, en — `strong.length + " strong heroes"`: место ▢3 в RU стоит после текста — исполнителю строить строку 6 по языку.

### H2
```
C.h2.say[0] → L3("Mos kelganlarning hammasini qanday yig'ib olamiz? Men filter degan buyruqni sinab ko'rdim. Lavkada faqat arzon narsalar qolsin, dedim. Endi lavkada nechta narsa bor? Nima deb o'ylaysiz?",
 'Как собрать все подходящие? Я попробовал команду filter. Решил: пусть в лавке останутся только дешёвые вещи. Сколько теперь вещей в лавке? Как думаешь?',
 'How do we collect all the ones that match? I tried a command called filter. I wanted only the cheap things left in the shop. How many things are in the shop now? What do you think?')
C.h2.right → L3("Topdingiz: hamon uchta.", 'Верно: по-прежнему три.', 'Right: still three.')
C.h2.wrong → L3("Lavkada hamon uchta narsa.", 'В лавке всё ещё три вещи.', 'The shop still has three things.')
C.h2.say[1] → L3("Uchta! Lavka o'zgarmadi. Demak, filter hech narsa qilmas ekan — bekorga yozibman.",
 'Три! Лавка не изменилась. Значит, filter ничего не делает — зря я его написал.',
 'Three! The shop didn’t change. So filter does nothing; I wrote it for nothing.')
C.h2.askDone → L3("Topishmoq: filter hech narsa qilmaydimi?", 'Загадка: filter ничего не делает?', 'Riddle: does filter do nothing?')
```

### S1 — показ
```
C.s1.say → L3("Keling, filter nima qilganini ko'ramiz. Xotiradagi qutilarni kuzating.", 'Посмотрим, что сделал filter. Следи за коробками в «Памяти».', 'Let’s see what filter did. Watch the boxes in Memory.')
C.s1.steps[0] → L3("filter — inglizcha «elak» degani. U ham tekshiruvchi funksiyadan so'raydi, lekin to'xtamaydi: har bir narsani tekshirib chiqadi.",
 'filter — по-английски «сито». Он тоже спрашивает функцию-проверку, но не останавливается: проверяет каждую вещь.',
 'filter means a sieve. It also asks the check function, but it doesn’t stop: it checks every thing.')
C.s1.riddle → L3("Ana gap qayerda! filter ishlagan: har bir narsadan so'radi, moslarini yangi massivga yig'di. Lavkaga esa tegmaydi. Men o'sha yangi massivni hech qayerga saqlamagan ekanman.",
 'Вот оно что! filter работал: спросил каждую вещь и сложил подходящие в новый массив. А лавку он не трогает. Я просто никуда не сохранил этот новый массив.',
 'So that’s it! filter did work: it asked every thing and gathered the matches into a new array. It doesn’t touch the shop. I just never saved that new array anywhere.')
C.s1.steps[1] → L3("Endi bepul narsalarni yig'amiz. Hech kim mos kelmadi — bo'sh massiv, uzunligi nolga teng. find bunday paytda undefined bergan edi.",
 'Теперь собираем бесплатные вещи. Никто не подошёл — пустой массив, длина ноль. find в таком случае давал undefined.',
 'Now we gather the free things. Nobody fits: an empty array, length zero. In that case find gave undefined.')
C.s1.steps[2] → L3("find bitta narsa beradi. filter esa massiv beradi — hatto bittasi mos kelsa ham. Massivda name yo'q: oldin indeks, keyin name.",
 'find отдаёт одну вещь. А filter — массив, даже если подошла одна. У массива нет name: сначала индекс, потом name.',
 'find gives back one thing. filter gives back an array, even if only one fits. An array has no name: first the index, then name.')
C.s1.help[0] → L3("Xotiradagi shop va arzon qutilarini solishtiring.", 'Сравни коробки shop и arzon в «Памяти».', 'Compare the shop and arzon boxes in Memory.')
C.s1.help[1] → L3("filter har bir narsadan so'raydi va moslarini yangi massivga soladi. Eskisi o'zgarmaydi — shuning uchun natijani qutiga qo'yish kerak.", 'filter спрашивает каждую вещь и складывает подходящие в новый массив. Старый не меняется — поэтому результат надо положить в коробку.', 'filter asks every thing and puts the matches in a new array. The old one doesn’t change, so the result has to go in a box.')
C.s1.help[2] → L3("Hayotda: savatdan pishgan olmalarni yangi idishga terasiz. Savat qanday bo'lsa, shunday qoladi, pishganlari esa idishda.", 'В жизни: выбираешь из корзины спелые яблоки в новую миску. Корзина какой была, такой и осталась, а спелые — в миске.', 'In real life: you pick the ripe apples out of a basket into a new bowl. The basket stays as it was, and the ripe ones are in the bowl.')
```
В RU и EN коробки в коде — `arzon` (имя коробки в коде латиницей одно на всех языках, как в черновике); в речи — «коробка arzon».

### S2 — что выведет консоль
```
C.s2.say → L3("Endi siz ayting: filter nima beradi?", 'Теперь ты скажи: что отдаст filter?', 'Now you say: what will filter give back?')
C.s2.ask — Урок 35
C.s2.rounds[0].no.findLike → L3("Bitta — bu find. filter true degan hammasini oladi.", 'Один — это find. filter берёт всех, о ком услышал true.', 'One is find. filter takes everyone it heard true about.')
C.s2.rounds[0].no.all → L3("To'rtta — butun jamoa. Hammasi ham mos kelmadi.", 'Четыре — вся команда. Подошли не все.', 'Four is the whole team. Not all of them fit.')
C.s2.rounds[0].no.ans → L3("filter funksiyaning javobini emas, massivni beradi.", 'filter отдаёт массив, а не ответ функции.', 'filter gives back an array, not the function’s answer.')
C.s2.rounds[0].hints[0] → L3("Jadvalda nechta qator «olindi» bo'ldi?", 'Сколько строк в таблице «взято»?', 'How many rows in the table say “taken”?')
C.s2.rounds[0].hints[1] → L3("filter birinchisida to'xtaydimi yoki hammasidan so'raydimi?", 'filter останавливается на первом или спрашивает всех?', 'Does filter stop at the first one or ask everyone?')
C.s2.rounds[0].twin.why → L3("Bu safar uchta o'yinchi true dedi — yangi massivda uchta.", 'В этот раз true сказали трое — в новом массиве трое.', 'This time three players said true, so the new array has three.')
C.s2.rounds[1].no.cut → L3("filter team ga tegmaydi — unda hamon hamma bor.", 'team filter не трогает — в нём по-прежнему все.', 'filter doesn’t touch team; everyone is still in it.')
C.s2.rounds[1].no.zero → L3("Nol — bo'sh massivniki. team esa o'zgarmadi.", 'Ноль — у пустого массива. А team не изменился.', 'Zero is for an empty array. team didn’t change.')
C.s2.rounds[1].no.err → L3("Qizil xabar yo'q: team joyida turibdi.", 'Красного нет: team на месте.', 'No red message: team is right there.')
C.s2.rounds[1].twin.why → L3("filter hech narsa topmadi, lekin lavkaga baribir tegmadi.", 'filter ничего не нашёл, но лавку всё равно не тронул.', 'filter found nothing, but it still didn’t touch the shop.')
C.s2.rounds[2].no.findLike → L3("Ism find bergan narsada bo'lardi. Massivda name yo'q.", 'Имя было бы у того, что отдал find. У массива нет name.', 'A name would be on what find gave back. An array has no name.')
C.s2.rounds[2].no.err → L3("Qizil xabar yo'q: massivda bunday xususiyat shunchaki yo'q — undefined.", 'Красного нет: у массива просто нет такого свойства — undefined.', 'No red message: the array just doesn’t have that property, so it’s undefined.')
C.s2.rounds[2].no.names → L3("filter ismlarni yig'maydi — narsalarni butunligicha beradi.", 'filter не собирает имена — он отдаёт вещи целиком.', 'filter doesn’t collect names; it gives back whole things.')
C.s2.rounds[2].twin.why → L3("Indeks bilan oldin narsani oldik, keyin uning nomini.", 'По индексу сначала взяли вещь, потом её имя.', 'With the index we took the thing first, then its name.')
C.s2.twinNo → L3("Tekshiruv jadvali va Xotiraga qarang.", 'Посмотри в «Проверку» и «Память».', 'Look at the Check table and Memory.')
C.s2.hint3 — Урок 29
C.s2.ok → L3("Endi filter nima berishini bilasiz!", 'Теперь ты знаешь, что отдаёт filter!', 'Now you know what filter gives back!')
```

### S3 — Fill
```
C.s3.say → L3("Endi navbat sizda! Boy o'yinchilarni yig'amiz.", 'Теперь ты! Соберём богатых игроков.', 'Your turn! Let’s gather the rich players.')
// R1
C.s3.rounds[0].goal → L3("Kerak: boy o'yinchilarning hammasi — konsolda ularning soni", 'Нужно: все богатые игроки — в консоли их число', 'Goal: all the rich players, with their number in the console')
C.s3.rounds[0].ask → L3("Mos kelganlarning hammasini yig'adigan buyruqni yozing", 'Впиши команду, которая отбирает всех подходящих', 'Type the command that picks out all the matches')
C.s3.rounds[0].msgs.whole36 → L3("Bu yerga faqat buyruq nomi yoziladi: nuqta va qavslar allaqachon bor.", 'Сюда — только имя команды: точка и скобки уже есть.', 'Only the command name goes here: the dot and brackets are already there.')
C.s3.rounds[0].msgs.findOne36 → L3("find bitta o'yinchini berdi — unda length yo'q, undefined chiqdi. Hammasi kerak.", 'find отдал одного игрока — у него нет length, вышло undefined. Нужны все.', 'find gave back one player, who has no length, so it’s undefined. You need all of them.')
C.s3.rounds[0].msgs.caseF → L3("Bunday buyruq yo'q — harflar katta-kichikligi boshqa.", 'Такой команды нет — регистр букв другой.', 'There’s no such command: the capital letters are different.')
C.s3.rounds[0].msgs.forEachUndef → L3("forEach hech narsa qaytarmaydi — undefined, undan length ni o'qib bo'lmaydi — qizil xabar.", 'forEach ничего не отдаёт — undefined, и length у него не прочитать — красное.', 'forEach gives nothing back: undefined, and you can’t read length from it, so it’s red.')
C.s3.rounds[0].msgs.arrCmd36 → L3("Bu buyruq massivni o'zgartiradi, mos kelganlarni ajratib olmaydi.", 'Эта команда меняет массив, а не отбирает подходящих.', 'This command changes the array; it doesn’t pick out the matches.')
C.s3.rounds[0].msgs.noMethod36 → L3("Massivda bunday buyruq yo'q.", 'У массива нет такой команды.', 'Arrays don’t have that command.')
C.s3.rounds[0].msgs.table36 → L3("Boshqa natija chiqdi. Jadvalga qarang.", 'Вышло не то. Посмотри на таблицу.', 'A different result came out. Look at the table.')
C.s3.rounds[0].hints[0] → L3("find bittasini bergan edi. Hammasini qaysi buyruq beradi?", 'find давал одного. Какая команда даёт всех?', 'find gave one. Which command gives all of them?')
C.s3.rounds[0].hints[1] → L3("Moslarni yangi massivga ajratib oladigan buyruq qanday ataladi?", 'Как называется команда, которая отбирает подходящих в новый массив?', 'What’s the command that picks the matches into a new array?')
C.s3.rounds[0].hint3 → образец `let fresh = fruits.filter(isRipe);`
// R2
C.s3.rounds[1].goal → L3("Kerak: rich ichida kamida yuz tangasi bor o'yinchilar", 'Нужно: в rich — игроки, у которых хотя бы сто монет', 'Goal: rich holds the players with at least a hundred coins')
C.s3.rounds[1].ask → L3("Tekshiruvchi funksiya nimani so'rashini yozing", 'Впиши, что спрашивает функция-проверка', 'Type what the check function asks')
C.s3.rounds[1].msgs.whole35 — Урок 35 (текст общий: «faqat savol, return va qavslar bor»)
C.s3.rounds[1].msgs.assign36 → L3("Bitta teng belgisi yozib qo'yadi: hammada yuz tanga bo'lib qoldi — va hamma mos keldi. team esa buzildi.", 'Один знак равно записывает: у всех стало сто монет — и подошли все. А team испорчен.', 'One equals sign writes: everyone now has a hundred coins, so everyone fit. And team is ruined.')
C.s3.rounds[1].msgs.gtEq — Урок 12
C.s3.rounds[1].msgs.noItem36 → L3("filter o'yinchini p qutisiga soladi. Uning tangalari — p, nuqta, coins.", 'filter кладёт игрока в коробку p. Его монеты — p, точка, coins.', 'filter puts the player in the p box. Their coins are p, dot, coins.')
C.s3.rounds[1].msgs.arrName36 → L3("team — butun jamoa. Tekshiruvchi funksiya bitta o'yinchiga qaraydi — p ga.", 'team — вся команда. Функция-проверка смотрит на одного игрока — на p.', 'team is the whole team. The check function looks at one player: p.')
C.s3.rounds[1].msgs.wholeObj36 → L3("p — o'yinchining o'zi, tangalar soni emas.", 'p — игрок целиком, а не число монет.', 'p is the whole player, not the number of coins.')
C.s3.rounds[1].msgs.edge36 → L3("Roppa-rosa yuz — bu ham «kamida yuz».", 'Ровно сто — это тоже «хотя бы сто».', 'Exactly a hundred also counts as “at least a hundred”.')
C.s3.rounds[1].msgs.table36 → = C.s3.rounds[0].msgs.table36
C.s3.rounds[1].msgs.hidden36 → L3("Boshqa jamoada tekshirib ko'rdik — noto'g'ri chiqdi. Jadvalga qarang.", 'Мы проверили на другой команде — вышло не то. Посмотри на таблицу.', 'We tried another team, and it came out wrong. Look at the table.')
C.s3.rounds[1].hints[0] → L3("Bitta o'yinchidan nimani so'raymiz?", 'О чём спросить одного игрока?', 'What do we ask one player?')
C.s3.rounds[1].hints[1] → L3("O'yinchining tangalari qayerda? «Kamida» qaysi belgi bilan yoziladi?", 'Где у игрока монеты? Каким знаком пишется «хотя бы»?', 'Where are the player’s coins? Which sign means “at least”?')
C.s3.rounds[1].hint3 → образец `return h.power >= 50;`
// R3
C.s3.rounds[2].goal → L3("Kerak: konsolda boylarning soni", 'Нужно: в консоли число богатых', 'Goal: the number of rich players in the console')
C.s3.rounds[2].ask → L3("Konsolga nimani chiqarishni yozing", 'Впиши, что вывести в консоль', 'Type what to print to the console')
C.s3.rounds[2].msgs.origLen → L3("Bu butun jamoa — team o'zgarmagan.", 'Это вся команда — team не изменился.', 'That’s the whole team; team didn’t change.')
C.s3.rounds[2].msgs.wholeArr → L3("Massiv butunligicha chiqdi, son esa kerak.", 'Вышел массив целиком, а нужно число.', 'The whole array came out, but you need a number.')
C.s3.rounds[2].msgs.noArr36 → L3("length massivda bo'ladi: rich, nuqta, length.", 'length — у массива: rich, точка, length.', 'length belongs to an array: rich, dot, length.')
C.s3.rounds[2].msgs.typo2, call — Урок 20
C.s3.rounds[2].msgs.noName36 → L3("Massivda name yo'q — undefined.", 'У массива нет name — undefined.', 'An array has no name, so it’s undefined.')
C.s3.rounds[2].msgs.table36 → = C.s3.rounds[0].msgs.table36
C.s3.rounds[2].hints[0] → L3("Ajratib olingan o'yinchilar qayerda turibdi?", 'Где лежат отобранные игроки?', 'Where are the picked players?')
C.s3.rounds[2].hints[1] → L3("Massivda nechta element borligini qanday bilamiz?", 'Как узнать, сколько элементов в массиве?', 'How do you find out how many elements an array has?')
C.s3.rounds[2].hint3 → образец `console.log(fresh.length);`
C.s3.ok → L3("Hammasini ajratib oldingiz va sanadingiz!", 'Отобрал всех и посчитал!', 'You picked them all out and counted them!')
```

### S4 — показ
```
C.s4.say → L3("Ajratib olinganlar bilan nima qilsa bo'ladi? Uchta misol.", 'Что делать с отобранными? Три примера.', 'What can you do with the picked ones? Three examples.')
C.s4.steps[0] → L3("filter ajratib oldi, forEach esa har birini sahifaga chiqaryapti — hisoblagichsiz.", 'filter отобрал, а forEach выводит каждого на страницу — без счётчика.', 'filter picked them out, and forEach puts each one on the page, with no counter.')
C.s4.steps[1] → L3("Valini yangi ro'yxatdan chiqarib qo'ydik: teng emas, deb so'radik. Jamoaning o'ziga esa tegilmadi.", 'Ваню убрали из нового списка: спросили «не равно». А саму команду не тронули.', 'We left Ben out of the new list: we asked “not equal”. The team itself wasn’t touched.')
C.s4.steps[2] → L3("Hech narsa topilmasa, massiv bo'sh — uzunligi nolga teng. Buni tekshirib, sahifaga xabar yozamiz.", 'Если ничего не нашлось, массив пустой — длина ноль. Проверяем это и пишем на странице сообщение.', 'If nothing is found, the array is empty, length zero. We check for that and write a message on the page.')
C.s4.help[0] → L3("Narsalar qayerda paydo bo'ldi va team ga nima bo'ldi?", 'Где появились вещи и что стало с team?', 'Where did the things appear, and what happened to team?')
C.s4.help[1] → L3("Ajratib olinganlar yangi massivda turadi: ularni forEach bilan chiqarsa, sanasa, bo'shmi-yo'qmi tekshirsa bo'ladi.", 'Отобранные лежат в новом массиве: их можно вывести через forEach, посчитать, проверить на пустоту.', 'The picked ones sit in a new array: you can print them with forEach, count them, check whether it’s empty.')
C.s4.help[2] → L3("Hayotda: sinf ro'yxatidan sayohatga boradiganlarni alohida yozib oldingiz — sinf ro'yxati butunligicha qoldi.", 'В жизни: из списка класса выписал тех, кто идёт в поход, — список класса остался целым.', 'In real life: you copied out of the class list the people going on the trip, and the class list stayed whole.')
```
`steps[1]` — имя из `OUT` (Vali / Ваня / Ben), печатный код на языке урока.

### S5 — сборка «Kuchlilar»
```
C.s5.say → L3("Kuchli qahramonlarni ajratib, sahifada sanaymiz.", 'Отберём сильных героев и посчитаем их на странице.', 'Let’s pick out the strong heroes and count them on the page.')
C.s5.goal → L3("Kerak: sahifada kuchi ellikdan katta qahramonlar soni", 'Нужно: на странице число героев с силой больше пятидесяти', 'Goal: the number of heroes with power over fifty, on the page')
C.s5.ask → L3("Ajratish va sanashni yig'ing", 'Собери отбор и счётчик', 'Build the picking and the counter')
C.s5.msgs.assign36 → L3("Bitta teng belgisi: hammaning kuchi ellik bo'lib qoladi — va hamma mos keladi.", 'Один знак равно: у всех станет пятьдесят — и подойдут все.', 'One equals sign: everyone’s power becomes fifty, and everyone fits.')
C.s5.msgs.noItem36 → L3("power oldida h yo'q — bunday quti yo'q, qizil xabar.", 'power без h — такой коробки нет — красное.', 'power without h: there’s no such box, so it’s red.')
C.s5.msgs.arrName36 → L3("heroes — hamma qahramonlar, ularda power yo'q. Bittasiga qarang — h ga.", 'heroes — все герои, у них нет power. Смотри на одного — на h.', 'heroes is all the heroes; they have no power. Look at one: h.')
C.s5.msgs.findOne36 → L3("find bitta qahramon beradi — unda length yo'q.", 'find даст одного героя — у него нет length.', 'find gives one hero, who has no length.')
C.s5.msgs.arrCmd36 → L3("push funksiyani qahramonlar qatoriga qo'shib qo'yadi, ajratib olmaydi.", 'push добавит функцию к героям, а не отберёт.', 'push adds the function to the heroes; it doesn’t pick any out.')
C.s5.msgs.origLen → L3("Bu hamma qahramonlar — heroes o'zgarmagan.", 'Это все герои — heroes не изменился.', 'That’s all the heroes; heroes didn’t change.')
C.s5.msgs.noName36 → L3("Massivda name yo'q — sahifada undefined chiqadi.", 'У массива нет name — на странице будет undefined.', 'An array has no name, so the page will show undefined.')
C.s5.hints[0] → L3("Qahramondan nimani so'raymiz, qaysi buyruq bilan ajratamiz va nimani sanaymiz?", 'Что спросить у героя, какой командой отобрать и что посчитать?', 'What do we ask a hero, which command picks them out, and what do we count?')
C.s5.hints[1] → L3("Qahramonning kuchi qayerda? Hammasini qaysi buyruq ajratadi? Elementlar sonini qanday bilamiz?", 'Где у героя сила? Какая команда отбирает всех? Как узнать число элементов?', 'Where is the hero’s power? Which command picks out all of them? How do you find the number of elements?')
C.s5.hint3 → образец `return c.speed > 100;` / `cars.filter(isFast)` / `fast.length`
C.s5.hintLit — Урок 28
C.s5.ok → L3("Kuchlilar ajratildi va sanaldi!", 'Сильные отобраны и посчитаны!', 'The strong ones are picked out and counted!')
```

### S6 — найди и почини
```
C.s6.say → L3("Uchta ajratish buzilgan. Konsol va Xotiraga qarang!", 'Три отбора сломаны. Смотри в консоль и «Память»!', 'Three filters are broken. Look at the console and Memory!')
// R1
C.s6.rounds[0].goal → L3("Kerak: boylarning soni", 'Нужно: число богатых', 'Goal: the number of rich players')
C.s6.rounds[0].fixNo.all → L3("Bu butun jamoa — to'rtta.", 'Это вся команда — четверо.', 'That’s the whole team: four.')
C.s6.rounds[0].fixNo.find → L3("Bitta o'yinchi — unda length yo'q.", 'Один игрок — у него нет length.', 'One player, who has no length.')
C.s6.rounds[0].msgOk3 → L3("Qizil xabar shu yerda, lekin rich yuqoriroqda paydo bo'lishi kerak edi.", 'Здесь красное, но rich должен был появиться выше.', 'The red is here, but rich should have appeared higher up.')
C.s6.rounds[0].why → L3("filter yangi massiv beradi — uni qutiga qo'yish kerak. team massivining o'zini u o'zgartirmaydi.", 'filter отдаёт новый массив — его нужно положить в коробку. Сам team он не меняет.', 'filter gives back a new array, and it has to go in a box. It doesn’t change team itself.')
// R2
C.s6.rounds[1].goal → L3("Kerak: boy yo'q bo'lsa — xabar", 'Нужно: богатых нет — сообщение', 'Goal: a message when there are no rich players')
C.s6.rounds[1].fixNo.null → L3("filter null ham bermaydi: hech kim mos kelmasa, bo'sh massiv beradi — yana jim.", 'filter и null не отдаёт: никто не подошёл — пустой массив, — снова тихо.', 'filter doesn’t give null either: if nobody fits, it’s an empty array, so it’s quiet again.')
C.s6.rounds[1].fixNo.lenUndef → L3("Bo'sh massivning uzunligi nolga teng, undefined emas.", 'У пустого массива длина — ноль, а не undefined.', 'An empty array’s length is zero, not undefined.')
C.s6.rounds[1].why → L3("filter hech qachon undefined bermaydi: hech kim mos kelmasa — bo'sh massiv, uzunligi nol.", 'filter никогда не отдаёт undefined: никто не подошёл — пустой массив, длина ноль.', 'filter never gives undefined: if nobody fits, it’s an empty array, length zero.')
// R3
C.s6.rounds[2].goal → L3("Kerak: birinchi boy o'yinchining ismi", 'Нужно: имя первого богатого игрока', 'Goal: the first rich player’s name')
C.s6.rounds[2].fixNo.team → L3("Bu jamoadagi birinchi o'yinchi — u boy emas.", 'Это первый в команде — он не богатый.', 'That’s the first player on the team, and they’re not rich.')
C.s6.rounds[2].fixNo.idx1 → L3("Indekslar noldan boshlanadi — bu ikkinchi boy o'yinchi.", 'Индексы с нуля — это второй богатый.', 'Indexes start at zero: that’s the second rich player.')
C.s6.rounds[2].why → L3("rich — massiv. Oldin indeks bilan o'yinchini olamiz, keyin uning ismini.", 'rich — массив. Сначала по индексу берём игрока, потом его имя.', 'rich is an array. First we take the player by index, then their name.')
C.s6.hints → R1: L3("rich qutisi qayerda paydo bo'ldi?", 'Где появилась коробка rich?', 'Where did the rich box appear?') / L3("filter bergan narsani qayerga qo'yamiz?", 'Куда положить то, что отдал filter?', 'Where do we put what filter gave back?')
            R2: L3("Hech kim mos kelmasa, filter nima beradi?", 'Что отдаёт filter, когда никто не подошёл?', 'What does filter give back when nobody fits?') / L3("Massiv bo'shligini qanday so'raymiz?", 'Как спросить, что массив пустой?', 'How do we ask whether the array is empty?')
            R3: L3("rich — bitta narsami yoki massivmi?", 'rich — одна вещь или массив?', 'Is rich one thing or an array?') / L3("Massivning birinchi elementini qanday olamiz?", 'Как достать первый элемент массива?', 'How do you get the first element of an array?')
C.s6.hint3Line, C.s6.hint3 — Урок 25
C.s6.ok → L3("Uchala ajratish ishlayapti!", 'Все три отбора работают!', 'All three filters work!')
```

### S7 — свой отбор
```
C.s7.say → L3("Endi o'z ajratishingiz — namunasiz! Kartochkani tanlang.", 'Твой отбор — без образца! Выбери карточку.', 'Your own filter, no example! Pick a card.')
C.s7.cards → «Do'kon» / «Магазин» / “Shop”; «Jamoa» / «Команда» / “Team”; «Medallar» / «Медали» / “Medals”
C.s7.cardGoal[0] → L3("Kerak: puling yetadigan hamma narsalar ro'yxatda, bo'lmasa «Hech narsa yo'q»", 'Нужно: все вещи, на которые хватает денег, — в списке, иначе «Ничего нет»', 'Goal: everything you can afford, in the list, otherwise “Nothing here”')
C.s7.cardGoal[1] → L3("Kerak: «Chiqarish» bosilsa — yozilgan ismdan boshqa hamma o'yinchilar ro'yxatda", 'Нужно: нажали «Убрать» — в списке все, кроме игрока с напечатанным именем', 'Goal: press “Remove”, and the list shows every player except the one whose name you typed')
C.s7.cardGoal[2] → L3("Kerak: kamida yuz ochko to'plaganlar ro'yxatda, bo'lmasa «Hali medal yo'q»", 'Нужно: все, у кого хотя бы сто очков, — в списке, иначе «Медалей пока нет»', 'Goal: everyone with at least a hundred points, in the list, otherwise “No medals yet”')
C.s7.check → ☐ L3("return bilan tekshiruvchi funksiya bor", 'есть функция-проверка с return', 'there’s a check function with return') · ☐ L3("ajratish — filter bilan", 'отбор — через filter', 'the picking uses filter') · ☐ L3("ro'yxatda aynan kartochkadagilar, asl massiv o'zgarmagan", 'в списке ровно те, что на карточке, исходный массив не изменился', 'the list has exactly the ones on the card, and the original array is unchanged') · ☐ L3("ikkinchi tekshiruvda ham", 'и при второй проверке тоже', 'on the second check too')
C.s7.msgs.empty1, empty2 — Урок 35
C.s7.msgs.findOne36b → L3("find bittasini topadi, kartochkaga esa mos kelganlarning hammasi kerak.", 'find найдёт одного, а на карточке — все подходящие.', 'find finds one, but the card needs all the matches.')
C.s7.msgs.noFilter → L3("Bu darsda shunday ajratamiz: massiv, nuqta, filter va tekshiruvchi funksiya.", 'В этом уроке отбираем так: массив, точка, filter и функция-проверка.', 'In this lesson we pick like this: array, dot, filter and the check function.')
C.s7.msgs.arrCmd36 → = C.s3.rounds[0].msgs.arrCmd36
C.s7.msgs.noReturn36 → L3("Tekshiruvchi funksiyada return yo'q — u javob bermaydi, va hech kim olinmaydi.", 'У функции-проверки нет return — она не отвечает, и никто не попадёт в отбор.', 'The check function has no return, so it doesn’t answer and nobody gets picked.')
C.s7.msgs.syntax8, name27, other8 — Урок 27
C.s7.msgs.notFn → L3("filter funksiya o'rniga boshqa narsa oldi — qizil xabar.", 'filter получил не функцию — красное.', 'filter got something that isn’t a function, so it’s red.')
C.s7.msgs.parens36 → L3("Funksiya nomidan keyin qavs bor: u darrov chaqirildi, filter esa funksiya o'rniga uning javobini oldi — qizil xabar. Funksiya nomi bilan, qavssiz beriladi.", 'После имени функции скобки: она вызвалась сразу, и filter получил не функцию, а её ответ — красное. Функцию отдают по имени, без скобок.', 'There are brackets after the function name: it was called at once, and filter got its answer instead of the function, so it’s red. A function is handed over by name, without brackets.')
C.s7.msgs.assign36b → L3("Ajratishingiz asl massivni buzib qo'ydi: bitta teng belgisi yozib qo'yadi.", 'Твой отбор испортил исходный массив: один знак равно записывает.', 'Your filter ruined the original array: one equals sign writes.')
C.s7.msgs.allIn → L3("Hamma olindi — funksiya hammaga true dedi.", 'Взяли всех — функция всем сказала true.', 'Everyone was taken: the function said true to all.')
C.s7.msgs.noneIn → L3("Hech kim olinmadi, mosi esa bor — funksiya nimani so'rayotganini tekshiring.", 'Никого не взяли, а подходящие есть — проверь, о чём спрашивает функция.', 'Nobody was taken, but there are matches. Check what the function asks.')
C.s7.msgs.flipJamoa → L3("Faqat yozilgan ism qoldi — u esa aynan chiqib ketishi kerak edi. «Teng emas» kerak.", 'Остался только напечатанный — а он как раз должен уйти. Нужно «не равно».', 'Only the typed name is left, and that’s exactly the one that should go. You need “not equal”.')
C.s7.msgs.table36 → = C.s3.rounds[0].msgs.table36
C.s7.msgs.byHand36 → L3("Ma'lumotlarni almashtirdik — noto'g'ri chiqdi: son yoki ism kodga qo'lda yozilgan. Qutidagi yoki maydondagi qiymat bilan solishtiring.", 'Мы поменяли данные — вышло не то: число или имя вписано в код руками. Сравнивай со значением коробки или поля.', 'We changed the data and it came out wrong: a number or name is typed into the code by hand. Compare with the value in the box or the field.')
C.s7.msgs.edge36 → = C.s3.rounds[1].msgs.edge36
C.s7.msgs.hidden36 → L3("Boshqa ma'lumotda tekshirib ko'rdik — noto'g'ri chiqdi. Jadvalga qarang.", 'Мы проверили на других данных — вышло не то. Посмотри на таблицу.', 'We tried other data, and it came out wrong. Look at the table.')
C.s7.hints[0] → L3("Yangi massivga kim tushishi kerak — bittasidan nimani so'raymiz?", 'Кто должен попасть в новый массив — что спросить у одного?', 'Who should go into the new array? What do we ask one of them?')
C.s7.hints[1] → L3("Funksiya nima qaytaradi? Qaysi buyruq bilan ajratamiz va natijani qayerga qo'yamiz?", 'Что функция возвращает? Какой командой отобрать и куда положить результат?', 'What does the function return? Which command picks them out, and where does the result go?')
C.s7.hints[2] — Урок 28; образец — другая карточка
C.s7.ok → L3("Ajratishingiz aynan keraklilarni olyapti!", 'Твой отбор берёт ровно тех, кто нужен!', 'Your filter takes exactly the ones you need!')
```

### E2 — итог
```
C.e2.eyebrow — Урок 28
C.e2.roles.filter → L3("team.filter(isRich) — true deganlarning hammasi, yangi massivda", 'team.filter(isRich) — все с ответом true, в новом массиве', 'team.filter(isRich): all that got true, in a new array')
C.e2.roles.same → L3("asl massiv o'zgarmaydi — natijani qutiga qo'ying", 'исходный массив не меняется — результат клади в коробку', 'the original array doesn’t change; put the result in a box')
C.e2.roles.empty → L3("hech kim mos kelmasa — bo'sh massiv, length 0", 'никто не подошёл — пустой массив, length 0', 'nobody fits: an empty array, length 0')
C.e2.roles.vs → L3("find — bitta narsa yoki undefined; filter — massiv: rich[0].name, rich.length", 'find — одна вещь или undefined; filter — массив: rich[0].name, rich.length', 'find: one thing or undefined; filter: an array, rich[0].name, rich.length')
C.e2.say.riddle → L3("Filter hech narsa qilmaydi, degandim — noto'g'ri ekan. U moslarini yangi massivga yig'gan, men esa uni hech qayerga saqlamagan edim.",
 'Я говорил, что filter ничего не делает, — а это неправда. Он сложил подходящие в новый массив, а я его просто никуда не сохранил.',
 'I said filter does nothing, and that wasn’t true. It gathered the matches into a new array, and I just never saved it anywhere.')
C.e2.say.filter → L3("filter har bir narsadan so'raydi va true deganlarning hammasini yangi massivga yig'adi.", 'filter спрашивает каждую вещь и собирает всех с ответом true в новый массив.', 'filter asks every thing and gathers all the ones that got true into a new array.')
C.e2.say.same → L3("Asl massiv o'zgarmaydi — natijani qutiga qo'yish kerak.", 'Исходный массив не меняется — результат нужно положить в коробку.', 'The original array doesn’t change, so the result has to go in a box.')
C.e2.say.empty → L3("Hech kim mos kelmasa, undefined emas, bo'sh massiv chiqadi — uzunligi nolga teng.", 'Если никто не подошёл, выходит не undefined, а пустой массив — длина ноль.', 'If nobody fits, you get not undefined but an empty array, length zero.')
C.e2.say.vs → L3("find bitta narsa beradi, filter esa massiv. Massivdan ism olish uchun oldin indeks kerak.", 'find отдаёт одну вещь, а filter — массив. Чтобы взять имя из массива, сначала нужен индекс.', 'find gives one thing, filter gives an array. To get a name out of an array, you need an index first.')
C.e2.say.own → L3("Mana sizning ajratishingiz: funksiya so'raydi, filter yig'adi.", 'Вот твой отбор: функция спрашивает, filter собирает.', 'Here’s your filter: the function asks, and filter gathers.')
C.e2.say.ownKodi → L3("Mana mening ajratishim: kamida yuz ochko to'plaganlar ro'yxatda.", 'А вот мой отбор: в списке все, у кого хотя бы сто очков.', 'And here’s my filter: everyone with at least a hundred points is in the list.')
C.e2.say.bridge → L3("filter mos kelganlarni tanladi, lekin ularning o'zi o'zgarmadi. Agar har bir narsadan yangi narsa kerak bo'lsa-chi? Masalan, faqat ismlar ro'yxati yoki har bir narx ikki baravar. Massivdan yangi ma'lumotni qanday olamiz? Keyingi darsda shuni o'rganamiz!",
 'filter отобрал подходящие, но сами они не изменились. А если из каждой вещи нужно что-то новое? Например, только список имён или каждая цена вдвое больше. Как получить из массива новые данные? Этому научимся в следующем уроке!',
 'filter picked the matching ones, but they themselves didn’t change. What if we need something new from each item? Like just a list of names, or every price doubled. How do we get new data out of an array? That’s what we’ll learn next lesson!')
```
В голосе моста нет номера урока и слова map. Внизу печатно `UI.nextLesson` + `UI.next`.

## 4. Правки на подтверждение методисту

- **A** — H2: вторая фраза «Men filter degan buyruqni sinab ko'rdim.», конец «Nima deb o'ylaysiz?» (п. 2.1).
- **B** — S6 R2 `fixNo.null` — текст раздела 3 (п. 2.2).
- **C** — S7: свои `noReturn36` (условие — нет `return` в ¤1 и нет `=>` в коде) и `parens36` (общий) (п. 2.3–2.4).
- **D** — свои `noItem36`, `wholeObj36`, `arrName36` (S3 R2 и S5) (п. 2.8).
- **E** — E2 `riddle` с новым зачином; концовка моста «Keyingi darsda shuni o'rganamiz!» (п. 2.7, 1.5).
- **F** — META «36-dars. Mosini ajratib olamiz: filter»; `UI.next` Урока 37 «Massivdan yangi massiv: map» (п. 1.1, 1.5).
- **G** — S1 `steps[0]`: «filter — inglizcha «elak» degani» без «ya'ni» (п. 2.10).
- **H** — `OUT.strongCount` — строка 6 S5 строится по языку (раздел 3, OUT).

## 5. Сверка с подтверждением Урока 35

1. **Мост E1 Урока 35 → H2.** Первая фраза `C.h2.say[0]` — вопрос моста дословно на трёх языках (35/03 п. 3.5): «Mos kelganlarning hammasini qanday yig'ib olamiz?» / «Как собрать все подходящие?» / “How do we collect all the ones that match?”. Вторая фраза не повторяет вторые фразы H2 Уроков 32–35.
2. **META = `UI.next` Урока 35** + номер.
3. **Известное:** функция-проверка, `find` (первый, «so'ralmadi», `undefined`, `if (res)`), «Tekshiruv» (те же столбцы), `forEach(имя)` (S4 запуск 1, S7 печатный вывод).
4. **Не учили:** анонимная функция, `=>`, индекс-параметр, `map`, цепочки — не звучат.
5. **Ключи 35:** беру дословно `quoted`, `notFn` (S3 — нет, у меня свой `notFn` S7 про filter), `caseFn`, `gtEq`, `whole35`, `empty1`/`empty2`, `UI.checkTable`/`itemCol`/`ansCol`/`callNo`. Из «не годятся» — ни одного; `noItem`, `wholeObj`, `arrName`, `noReturn35`, `parens` — свои тексты Урока 36.
6. **Концовки мостов:** 31 «Buni keyingi darsda bilib olamiz!», 32 «Bu haqda keyingi darsda!», 33 «Keyingi darsda ko'ramiz!», 34 «Keyingi dars aynan shu haqda!», 35 «Javobi — keyingi darsda!», 36 «Keyingi darsda shuni o'rganamiz!» — все разные.
7. **Сквозные:** «ya'ni» нет; «xato» нет; «chaqiruv» нет; аффиксы не к коду (в S6 R1 `why` — «team massivining o'zini», аффикс к узбекскому слову); RU на «ты» без рода ученика; символов и квадратных скобок в голосе нет.
