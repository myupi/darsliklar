// Тексты Урока 36, часть 2: S3–S7 и итог (docs/resheniya-js/urok-36/02 раздел 3; ключи Уроков 12, 20, 25, 27–29, 35 — ссылками или копиями).
tx(C, 'cyrJs', L3("Kodda kirill harflari bor. Kod lotin harflarida yoziladi.", 'В коде русские буквы. Код пишут латиницей.', 'There are Russian letters in the code. Code is written in Latin letters.'));
tx(C, 'gtEqC', L3("Bunday belgida tenglik belgisi doim ikkinchi turadi, oldida bo'sh joy bo'lmaydi. Tugmalar qatoridan oling.", 'В таком знаке знак равно всегда стоит вторым, без пробела перед ним. Возьми его из ряда клавиш.', 'In this sign, the equals sign always comes second, with no space before it. Take it from the key row.'));
tx(C, 'tableC', L3("Boshqa natija chiqdi. Jadvalga qarang.", 'Вышло не то. Посмотри на таблицу.', 'A different result came out. Look at the table.'));
tx(C, 'hiddenC', L3("Boshqa jamoada tekshirib ko'rdik — noto'g'ri chiqdi. Jadvalga qarang.", 'Мы проверили на другой команде — вышло не то. Посмотри на таблицу.', 'We tried another team, and it came out wrong. Look at the table.'));
tx(C, 'otherC', L3("Natija kerakli emas. Jadval va konsolga qarang.", 'Вышло не то, что нужно. Посмотри на таблицу и консоль.', 'It’s not what it should be. Look at the table and the console.'));
tx(C, 'syntaxC', L3("JavaScript kodni tushunmadi. Qavslarni, oddiy va figuralisini, hamda qo'shtirnoqlarni tekshiring: ular juft-juft turadi.", 'JavaScript не понял код. Проверь скобки, круглые и фигурные, и кавычки: они стоят парами.', 'JavaScript couldn’t read the code. Check the brackets, round and curly, and the quotes: they come in pairs.'));
tx(C, 'notFnC', L3("filter funksiya o'rniga boshqa narsa oldi — qizil xabar.", 'filter получил не функцию — красное.', 'filter got something that isn’t a function, so it’s red.'));

// ── S3 · впиши ──
tx(C, 's3.say', L3("Endi navbat sizda! Boy o'yinchilarni yig'amiz.", 'Теперь ты! Соберём богатых игроков.', 'Your turn! Let’s gather the rich players.'));
tx(C, 's3.rounds[0].goal', L3("Kerak: boy o'yinchilarning hammasi — konsolda ularning soni", 'Нужно: все богатые игроки — в консоли их число', 'Goal: all the rich players, with their number in the console'));
tx(C, 's3.rounds[0].ask', L3("Mos kelganlarning hammasini yig'adigan buyruqni yozing", 'Впиши команду, которая отбирает всех подходящих', 'Type the command that picks out all the matches'));
tx(C, 's3.rounds[0].ph', L3('buyruq', 'команда', 'command'));
tx(C, 's3.rounds[0].empty', L3('Buyruq nomini yozing.', 'Впиши имя команды.', 'Type the command name.'));
tx(C, 's3.rounds[0].msgs.whole36', L3("Bu yerga faqat buyruq nomi yoziladi: nuqta va qavslar allaqachon bor.", 'Сюда — только имя команды: точка и скобки уже есть.', 'Only the command name goes here: the dot and brackets are already there.'));
tx(C, 's3.rounds[0].msgs.findOne36', L3("find bitta o'yinchini berdi — unda length yo'q, undefined chiqdi. Hammasi kerak.", 'find отдал одного игрока — у него нет length, вышло undefined. Нужны все.', 'find gave back one player, who has no length, so it’s undefined. You need all of them.'));
tx(C, 's3.rounds[0].msgs.caseF', L3("Bunday buyruq yo'q — harflar katta-kichikligi boshqa.", 'Такой команды нет — регистр букв другой.', 'There’s no such command: the capital letters are different.'));
tx(C, 's3.rounds[0].msgs.forEachUndef', L3("forEach hech narsa qaytarmaydi — undefined, undan length ni o'qib bo'lmaydi — qizil xabar.", 'forEach ничего не отдаёт — undefined, и length у него не прочитать — красное.', 'forEach gives nothing back: undefined, and you can’t read length from it, so it’s red.'));
tx(C, 's3.rounds[0].msgs.arrCmd36', L3("Bu buyruq massivni o'zgartiradi, mos kelganlarni ajratib olmaydi.", 'Эта команда меняет массив, а не отбирает подходящих.', 'This command changes the array; it doesn’t pick out the matches.'));
tx(C, 's3.rounds[0].msgs.noMethod36', L3("Massivda bunday buyruq yo'q.", 'У массива нет такой команды.', 'Arrays don’t have that command.'));
tx(C, 's3.rounds[0].msgs.table36', C.tableC);
tx(C, 's3.rounds[0].hints[0]', L3("find bittasini bergan edi. Hammasini qaysi buyruq beradi?", 'find давал одного. Какая команда даёт всех?', 'find gave one. Which command gives all of them?'));
tx(C, 's3.rounds[0].hints[1]', L3("Moslarni yangi massivga ajratib oladigan buyruq qanday ataladi?", 'Как называется команда, которая отбирает подходящих в новый массив?', 'What’s the command that picks the matches into a new array?'));
tx(C, 's3.rounds[0].example', lit3('let fresh = fruits.filter(isRipe);'));
tx(C, 's3.rounds[0].right', L3("Buyruq to'g'ri!", 'Команда верная!', 'The command works!'));
tx(C, 's3.rounds[1].goal', L3("Kerak: rich ichida kamida yuz tangasi bor o'yinchilar", 'Нужно: в rich — игроки, у которых хотя бы сто монет', 'Goal: rich holds the players with at least a hundred coins'));
tx(C, 's3.rounds[1].ask', L3("Tekshiruvchi funksiya nimani so'rashini yozing", 'Впиши, что спрашивает функция-проверка', 'Type what the check function asks'));
tx(C, 's3.rounds[1].ph', L3('savol', 'вопрос', 'question'));
tx(C, 's3.rounds[1].empty', L3('Savolni yozing.', 'Впиши вопрос.', 'Type the question.'));
tx(C, 's3.rounds[1].msgs.whole35', L3("Bu yerga faqat savol yoziladi: return va qavslar allaqachon bor.", 'Сюда — только вопрос: return и скобки уже есть.', 'Only the question goes here: return and the brackets are already there.'));
tx(C, 's3.rounds[1].msgs.assign36', L3("Bitta teng belgisi yozib qo'yadi: hammada yuz tanga bo'lib qoldi — va hamma mos keldi. team esa buzildi.", 'Один знак равно записывает: у всех стало сто монет — и подошли все. А team испорчен.', 'One equals sign writes: everyone now has a hundred coins, so everyone fit. And team is ruined.'));
tx(C, 's3.rounds[1].msgs.noItem36', L3("filter o'yinchini p qutisiga soladi. Uning tangalari — p, nuqta, coins.", 'filter кладёт игрока в коробку p. Его монеты — p, точка, coins.', 'filter puts the player in the p box. Their coins are p, dot, coins.'));
tx(C, 's3.rounds[1].msgs.arrName36', L3("team — butun jamoa. Tekshiruvchi funksiya bitta o'yinchiga qaraydi — p ga.", 'team — вся команда. Функция-проверка смотрит на одного игрока — на p.', 'team is the whole team. The check function looks at one player: p.'));
tx(C, 's3.rounds[1].msgs.wholeObj36', L3("p — o'yinchining o'zi, tangalar soni emas.", 'p — игрок целиком, а не число монет.', 'p is the whole player, not the number of coins.'));
tx(C, 's3.rounds[1].msgs.edge36', L3("Roppa-rosa yuz — bu ham «kamida yuz».", 'Ровно сто — это тоже «хотя бы сто».', 'Exactly a hundred also counts as “at least a hundred”.'));
tx(C, 's3.rounds[1].msgs.table36', C.tableC);
tx(C, 's3.rounds[1].msgs.hidden36', C.hiddenC);
tx(C, 's3.rounds[1].hints[0]', L3("Bitta o'yinchidan nimani so'raymiz?", 'О чём спросить одного игрока?', 'What do we ask one player?'));
tx(C, 's3.rounds[1].hints[1]', L3("O'yinchining tangalari qayerda? «Kamida» qaysi belgi bilan yoziladi?", 'Где у игрока монеты? Каким знаком пишется «хотя бы»?', 'Where are the player’s coins? Which sign means “at least”?'));
tx(C, 's3.rounds[1].example', lit3('return h.power >= 50;'));
tx(C, 's3.rounds[1].right', L3("Savol to'g'ri!", 'Вопрос задан верно!', 'The question works!'));
tx(C, 's3.rounds[2].goal', L3("Kerak: konsolda boylarning soni", 'Нужно: в консоли число богатых', 'Goal: the number of rich players in the console'));
tx(C, 's3.rounds[2].ask', L3("Konsolga nimani chiqarishni yozing", 'Впиши, что вывести в консоль', 'Type what to print to the console'));
tx(C, 's3.rounds[2].ph', L3('nima', 'что', 'what'));
tx(C, 's3.rounds[2].empty', L3('Nimani chiqarishni yozing.', 'Впиши, что вывести.', 'Type what to print.'));
tx(C, 's3.rounds[2].msgs.origLen', L3("Bu butun jamoa — team o'zgarmagan.", 'Это вся команда — team не изменился.', 'That’s the whole team; team didn’t change.'));
tx(C, 's3.rounds[2].msgs.wholeArr', L3("Massiv butunligicha chiqdi, son esa kerak.", 'Вышел массив целиком, а нужно число.', 'The whole array came out, but you need a number.'));
tx(C, 's3.rounds[2].msgs.noArr36', L3("length massivda bo'ladi: rich, nuqta, length.", 'length — у массива: rich, точка, length.', 'length belongs to an array: rich, dot, length.'));
tx(C, 's3.rounds[2].msgs.typo3', L3("Konsolda undefined chiqdi, massivda bunday so'z yo'q. length so'zini harfma-harf tekshiring: faqat kichik lotin harflari.", 'В консоли вышло undefined, такого слова у массива нет. Проверь слово length буква за буквой, только маленькие латинские буквы.', 'The console shows undefined, because an array has no such word. Check the word length letter by letter, small English letters only.'));
tx(C, 's3.rounds[2].msgs.call', L3("length so'zidan keyin oddiy qavslar kerak emas: u funksiya emas, massiv o'zi haqida biladigan son.", 'После length круглые скобки не нужны: это не функция, а число, которое массив знает о себе.', 'You don’t need round brackets after length: it isn’t a function, it’s a number the array knows about itself.'));
tx(C, 's3.rounds[2].msgs.noName36', L3("Massivda name yo'q — undefined.", 'У массива нет name — undefined.', 'An array has no name, so it’s undefined.'));
tx(C, 's3.rounds[2].msgs.table36', C.tableC);
tx(C, 's3.rounds[2].hints[0]', L3("Ajratib olingan o'yinchilar qayerda turibdi?", 'Где лежат отобранные игроки?', 'Where are the picked players?'));
tx(C, 's3.rounds[2].hints[1]', L3("Massivda nechta element borligini qanday bilamiz?", 'Как узнать, сколько элементов в массиве?', 'How do you find out how many elements an array has?'));
tx(C, 's3.rounds[2].example', lit3('console.log(fresh.length);'));
tx(C, 's3.rounds[2].right', L3("Son chiqdi!", 'Число вышло!', 'The number is out!'));
tx(C, 's3.ok', L3("Hammasini ajratib oldingiz va sanadingiz!", 'Отобрал всех и посчитал!', 'You picked them all out and counted them!'));

// ── S4 · показ ──
tx(C, 's4.say', L3("Ajratib olinganlar bilan nima qilsa bo'ladi? Uchta misol.", 'Что делать с отобранными? Три примера.', 'What can you do with the picked ones? Three examples.'));
tx(C, 's4.ask', L3("Narsalar qayerda paydo bo'lganiga qarang", 'Смотри, где появились вещи', 'See where the things appeared'));
tx(C, 's4.askDone', L3("Ajratilganlar yangi massivda turadi", 'Отобранные лежат в новом массиве', 'The picked ones sit in a new array'));
tx(C, 's4.steps[0]', L3("filter ajratib oldi, forEach esa har birini sahifaga chiqaryapti — hisoblagichsiz.", 'filter отобрал, а forEach выводит каждого на страницу — без счётчика.', 'filter picked them out, and forEach puts each one on the page, with no counter.'));
tx(C, 's4.steps[1]', L3("Valini yangi ro'yxatdan chiqarib qo'ydik: teng emas, deb so'radik. Jamoaning o'ziga esa tegilmadi.", 'Ваню убрали из нового списка: спросили «не равно». А саму команду не тронули.', 'We left Ben out of the new list: we asked “not equal”. The team itself wasn’t touched.'));
tx(C, 's4.steps[2]', L3("Hech narsa topilmasa, massiv bo'sh — uzunligi nolga teng. Buni tekshirib, sahifaga xabar yozamiz.", 'Если ничего не нашлось, массив пустой — длина ноль. Проверяем это и пишем на странице сообщение.', 'If nothing is found, the array is empty, length zero. We check for that and write a message on the page.'));
tx(C, 's4.help[0]', L3("Narsalar qayerda paydo bo'ldi va team ga nima bo'ldi?", 'Где появились вещи и что стало с team?', 'Where did the things appear, and what happened to team?'));
tx(C, 's4.help[1]', L3("Ajratib olinganlar yangi massivda turadi: ularni forEach bilan chiqarsa, sanasa, bo'shmi-yo'qmi tekshirsa bo'ladi.", 'Отобранные лежат в новом массиве: их можно вывести через forEach, посчитать, проверить на пустоту.', 'The picked ones sit in a new array: you can print them with forEach, count them, check whether it’s empty.'));
tx(C, 's4.help[2]', L3("Hayotda: sinf ro'yxatidan sayohatga boradiganlarni alohida yozib oldingiz — sinf ro'yxati butunligicha qoldi.", 'В жизни: из списка класса выписал тех, кто идёт в поход, — список класса остался целым.', 'In real life: you copied out of the class list the people going on the trip, and the class list stayed whole.'));

// ── S5 · «Kuchlilar» ──
tx(C, 's5.say', L3("Kuchli qahramonlarni ajratib, sahifada sanaymiz.", 'Отберём сильных героев и посчитаем их на странице.', 'Let’s pick out the strong heroes and count them on the page.'));
tx(C, 's5.goal', L3("Kerak: sahifada kuchi ellikdan katta qahramonlar soni", 'Нужно: на странице число героев с силой больше пятидесяти', 'Goal: the number of heroes with power over fifty, on the page'));
tx(C, 's5.ask', L3("Ajratish va sanashni yig'ing", 'Собери отбор и счётчик', 'Build the picking and the counter'));
tx(C, 's5.msgs.assign36', L3("Bitta teng belgisi: hammaning kuchi ellik bo'lib qoladi — va hamma mos keladi.", 'Один знак равно: у всех станет пятьдесят — и подойдут все.', 'One equals sign: everyone’s power becomes fifty, and everyone fits.'));
tx(C, 's5.msgs.noItem36', L3("power oldida h yo'q — bunday quti yo'q, qizil xabar.", 'power без h — такой коробки нет — красное.', 'power without h: there’s no such box, so it’s red.'));
tx(C, 's5.msgs.arrName36', L3("heroes — hamma qahramonlar, ularda power yo'q. Bittasiga qarang — h ga.", 'heroes — все герои, у них нет power. Смотри на одного — на h.', 'heroes is all the heroes; they have no power. Look at one: h.'));
tx(C, 's5.msgs.findOne36', L3("find bitta qahramon beradi — unda length yo'q.", 'find даст одного героя — у него нет length.', 'find gives one hero, who has no length.'));
tx(C, 's5.msgs.arrCmd36', L3("push funksiyani qahramonlar qatoriga qo'shib qo'yadi, ajratib olmaydi.", 'push добавит функцию к героям, а не отберёт.', 'push adds the function to the heroes; it doesn’t pick any out.'));
tx(C, 's5.msgs.origLen', L3("Bu hamma qahramonlar — heroes o'zgarmagan.", 'Это все герои — heroes не изменился.', 'That’s all the heroes; heroes didn’t change.'));
tx(C, 's5.msgs.noName36', L3("Massivda name yo'q — sahifada undefined chiqadi.", 'У массива нет name — на странице будет undefined.', 'An array has no name, so the page will show undefined.'));
tx(C, 's5.hints[0]', L3("Qahramondan nimani so'raymiz, qaysi buyruq bilan ajratamiz va nimani sanaymiz?", 'Что спросить у героя, какой командой отобрать и что посчитать?', 'What do we ask a hero, which command picks them out, and what do we count?'));
tx(C, 's5.hints[1]', L3("Qahramonning kuchi qayerda? Hammasini qaysi buyruq ajratadi? Elementlar sonini qanday bilamiz?", 'Где у героя сила? Какая команда отбирает всех? Как узнать число элементов?', 'Where is the hero’s power? Which command picks out all of them? How do you find the number of elements?'));
tx(C, 's5.example', lit3('return c.speed > 100;\ncars.filter(isFast)\nfast.length'));
tx(C, 's5.hintLit', L3("Yonib turgan bo'lakni joyiga qo'ying.", 'Поставь подсвеченный кусочек на место.', 'Put the highlighted piece in its place.'));
tx(C, 's5.ok', L3("Kuchlilar ajratildi va sanaldi!", 'Сильные отобраны и посчитаны!', 'The strong ones are picked out and counted!'));
tx(C, 's5.right', L3("Ajratish yig'ildi!", 'Отбор собран!', 'The picking is built!'));

// ── S6 · найди и почини ──
tx(C, 's6.say', L3("Uchta ajratish buzilgan. Konsol va Xotiraga qarang!", 'Три отбора сломаны. Смотри в консоль и «Память»!', 'Three filters are broken. Look at the console and Memory!'));
tx(C, 's6.ask', L3("Ishlamayotgan qatorni toping", 'Найди неверную строку', 'Find the wrong line'));
tx(C, 's6.askFix', L3("Qatorni tuzating", 'Исправь строку', 'Fix the line'));
tx(C, 's6.rounds[0].goal', L3("Kerak: boylarning soni", 'Нужно: число богатых', 'Goal: the number of rich players'));
tx(C, 's6.rounds[0].fixNo.all', L3("Bu butun jamoa — uchta.", 'Это вся команда — трое.', 'That’s the whole team: three.'));
tx(C, 's6.rounds[0].fixNo.find', L3("Bitta o'yinchi — unda length yo'q.", 'Один игрок — у него нет length.', 'One player, who has no length.'));
tx(C, 's6.rounds[0].msgOk', L3("Bu qator to'g'ri. Konsol va Xotiraga qarang: rich qutisi qayerda?", 'Эта строка верна. Посмотри в консоль и «Память»: где коробка rich?', 'This line is fine. Look at the console and Memory: where is the rich box?'));
tx(C, 's6.rounds[0].msgOk3', L3("Qizil xabar shu yerda, lekin rich yuqoriroqda paydo bo'lishi kerak edi.", 'Здесь красное, но rich должен был появиться выше.', 'The red is here, but rich should have appeared higher up.'));
tx(C, 's6.rounds[0].why', L3("filter yangi massiv beradi — uni qutiga qo'yish kerak. team massivining o'zini u o'zgartirmaydi.", 'filter отдаёт новый массив — его нужно положить в коробку. Сам team он не меняет.', 'filter gives back a new array, and it has to go in a box. It doesn’t change team itself.'));
tx(C, 's6.rounds[0].hint1', L3("rich qutisi qayerda paydo bo'ldi?", 'Где появилась коробка rich?', 'Where did the rich box appear?'));
tx(C, 's6.rounds[0].hint2', L3("filter bergan narsani qayerga qo'yamiz?", 'Куда положить то, что отдал filter?', 'Where do we put what filter gave back?'));
tx(C, 's6.rounds[0].right', L3("rich paydo bo'ldi!", 'rich появился!', 'rich has appeared!'));
tx(C, 's6.rounds[1].goal', L3("Kerak: boy yo'q bo'lsa — xabar", 'Нужно: богатых нет — сообщение', 'Goal: a message when there are no rich players'));
tx(C, 's6.rounds[1].fixNo.null', L3("filter null ham bermaydi: hech kim mos kelmasa, bo'sh massiv beradi — yana jim.", 'filter и null не отдаёт: никто не подошёл — пустой массив, — снова тихо.', 'filter doesn’t give null either: if nobody fits, it’s an empty array, so it’s quiet again.'));
tx(C, 's6.rounds[1].fixNo.lenUndef', L3("Bo'sh massivning uzunligi nolga teng, undefined emas.", 'У пустого массива длина — ноль, а не undefined.', 'An empty array’s length is zero, not undefined.'));
tx(C, 's6.rounds[1].msgOk', L3("Bu qator to'g'ri. Konsol jim — shartga qarang.", 'Эта строка верна. Консоль молчит — посмотри на условие.', 'This line is fine. The console is quiet, so look at the condition.'));
tx(C, 's6.rounds[1].why', L3("filter hech qachon undefined bermaydi: hech kim mos kelmasa — bo'sh massiv, uzunligi nol.", 'filter никогда не отдаёт undefined: никто не подошёл — пустой массив, длина ноль.', 'filter never gives undefined: if nobody fits, it’s an empty array, length zero.'));
tx(C, 's6.rounds[1].hint1', L3("Hech kim mos kelmasa, filter nima beradi?", 'Что отдаёт filter, когда никто не подошёл?', 'What does filter give back when nobody fits?'));
tx(C, 's6.rounds[1].hint2', L3("Massiv bo'shligini qanday so'raymiz?", 'Как спросить, что массив пустой?', 'How do we ask whether the array is empty?'));
tx(C, 's6.rounds[1].right', L3("Xabar chiqdi!", 'Сообщение вышло!', 'The message is out!'));
tx(C, 's6.rounds[2].goal', L3("Kerak: birinchi boy o'yinchining ismi", 'Нужно: имя первого богатого игрока', 'Goal: the first rich player’s name'));
tx(C, 's6.rounds[2].fixNo.team', L3("Bu jamoadagi birinchi o'yinchi — u boy emas.", 'Это первый в команде — он не богатый.', 'That’s the first player on the team, and they’re not rich.'));
tx(C, 's6.rounds[2].fixNo.idx1', L3("Indekslar noldan boshlanadi — bu ikkinchi boy o'yinchi.", 'Индексы с нуля — это второй богатый.', 'Indexes start at zero: that’s the second rich player.'));
tx(C, 's6.rounds[2].msgOk', L3("Bu qator to'g'ri. Konsolda nima chiqdi — shunga qarang.", 'Эта строка верна. Посмотри, что вышло в консоли.', 'This line is fine. Look at what came out in the console.'));
tx(C, 's6.rounds[2].why', L3("rich — massiv. Oldin indeks bilan o'yinchini olamiz, keyin uning ismini.", 'rich — массив. Сначала по индексу берём игрока, потом его имя.', 'rich is an array. First we take the player by index, then their name.'));
tx(C, 's6.rounds[2].hint1', L3("rich — bitta narsami yoki massivmi?", 'rich — одна вещь или массив?', 'Is rich one thing or an array?'));
tx(C, 's6.rounds[2].hint2', L3("Massivning birinchi elementini qanday olamiz?", 'Как достать первый элемент массива?', 'How do you get the first element of an array?'));
tx(C, 's6.rounds[2].right', L3("Ism chiqdi!", 'Имя вышло!', 'The name is out!'));
tx(C, 's6.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
tx(C, 's6.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's6.ok', L3("Uchala ajratish ishlayapti!", 'Все три отбора работают!', 'All three filters work!'));

// ── S7 · свой отбор ──
tx(C, 's7.say', L3("Endi o'z ajratishingiz — namunasiz! Kartochkani tanlang.", 'Твой отбор — без образца! Выбери карточку.', 'Your own filter, no example! Pick a card.'));
tx(C, 's7.ask', L3("Kartochkani tanlang va ajratishni yozing", 'Выбери карточку и напиши отбор', 'Pick a card and write the filter'));
tx(C, 's7.cards[0]', L3("Do'kon", 'Магазин', 'Shop'));
tx(C, 's7.cards[1]', L3('Jamoa', 'Команда', 'Team'));
tx(C, 's7.cards[2]', L3('Medallar', 'Медали', 'Medals'));
tx(C, 's7.ph[0]', L3('tekshiruv', 'проверка', 'check'));
tx(C, 's7.ph[1]', L3('ajratish', 'отбор', 'filter'));
tx(C, 's7.cardGoal[0]', L3("Kerak: puling yetadigan hamma narsalar ro'yxatda, bo'lmasa «Hech narsa yo'q»", 'Нужно: все вещи, на которые хватает денег, — в списке, иначе «Ничего нет»', 'Goal: everything you can afford, in the list, otherwise “Nothing here”'));
tx(C, 's7.cardGoal[1]', L3("Kerak: «Chiqarish» bosilsa — yozilgan ismdan boshqa hamma o'yinchilar ro'yxatda", 'Нужно: нажали «Убрать» — в списке все, кроме игрока с напечатанным именем', 'Goal: press “Remove”, and the list shows every player except the one whose name you typed'));
tx(C, 's7.cardGoal[2]', L3("Kerak: kamida yuz ochko to'plaganlar ro'yxatda, bo'lmasa «Hali medal yo'q»", 'Нужно: все, у кого хотя бы сто очков, — в списке, иначе «Медалей пока нет»', 'Goal: everyone with at least a hundred points, in the list, otherwise “No medals yet”'));
tx(C, 's7.checklist', [L3("return bilan tekshiruvchi funksiya bor", 'есть функция-проверка с return', 'there’s a check function with return'), L3("ajratish — filter bilan", 'отбор — через filter', 'the picking uses filter'), L3("ro'yxatda aynan kartochkadagilar, asl massiv o'zgarmagan", 'в списке ровно те, что на карточке, исходный массив не изменился', 'the list has exactly the ones on the card, and the original array is unchanged'), L3("ikkinchi tekshiruvda ham", 'и при второй проверке тоже', 'on the second check too')]);
tx(C, 's7.msgs.empty1', L3("Tekshiruvchi funksiya uchun joy bo'sh.", 'Место для функции-проверки пустое.', 'The spot for the check function is empty.'));
tx(C, 's7.msgs.empty2', L3("Ajratish qatori uchun joy bo'sh.", 'Место для строки отбора пустое.', 'The spot for the filter line is empty.'));
tx(C, 's7.msgs.cyrJs', C.cyrJs);
tx(C, 's7.msgs.findOne36b', L3("find bittasini topadi, kartochkada esa mos kelganlarning hammasi kerak.", 'find найдёт одного, а на карточке — все подходящие.', 'find finds one, but the card needs all the matches.'));
tx(C, 's7.msgs.noFilter', L3("Bu darsda shunday ajratamiz: massiv, nuqta, filter va tekshiruvchi funksiya.", 'В этом уроке отбираем так: массив, точка, filter и функция-проверка.', 'In this lesson we pick like this: array, dot, filter and the check function.'));
tx(C, 's7.msgs.arrCmd36', C.s3.rounds[0].msgs.arrCmd36);
tx(C, 's7.msgs.noReturn36', L3("Tekshiruvchi funksiyada return yo'q — u javob bermaydi, va hech kim olinmaydi.", 'У функции-проверки нет return — она не отвечает, и никто не попадёт в отбор.', 'The check function has no return, so it doesn’t answer and nobody gets picked.'));
tx(C, 's7.msgs.syntax8', C.syntaxC);
tx(C, 's7.msgs.name27', L3("Kodda noma'lum so'z bor: u qutining ham, funksiyaning ham nomi emas. Yozilishini tekshiring: harflar, katta-kichik harflar va qo'shtirnoqlar.", 'В коде есть незнакомое слово: это не имя ни коробки, ни функции. Проверь, как оно написано: буквы, регистр и кавычки.', 'There’s a word in the code that is neither a box nor a function name. Check how it’s written: letters, capitals and quotes.'));
tx(C, 's7.msgs.notFn', C.notFnC);
tx(C, 's7.msgs.parens36', L3("Funksiya nomidan keyin qavs bor: u darrov chaqirildi, filter esa funksiya o'rniga uning javobini oldi — qizil xabar. Funksiya nomi bilan, qavssiz beriladi.", 'После имени функции скобки: она вызвалась сразу, и filter получил не функцию, а её ответ — красное. Функцию отдают по имени, без скобок.', 'There are brackets after the function name: it was called at once, and filter got its answer instead of the function, so it’s red. A function is handed over by name, without brackets.'));
tx(C, 's7.msgs.other8', L3("Natija kartochkadagidek emas. To'rtta «tayyor» shartini birma-bir tekshiring.", 'Получилось не как на карточке. Проверь четыре условия «готово» по одному.', 'The result doesn’t match the card. Check the four “done” conditions one by one.'));
tx(C, 's7.msgs.assign36b', L3("Ajratishingiz asl massivni buzib qo'ydi: bitta teng belgisi yozib qo'yadi.", 'Твой отбор испортил исходный массив: один знак равно записывает.', 'Your filter ruined the original array: one equals sign writes.'));
tx(C, 's7.msgs.allIn', L3("Hamma olindi — funksiya hammaga true dedi.", 'Взяли всех — функция всем сказала true.', 'Everyone was taken: the function said true to all.'));
tx(C, 's7.msgs.noneIn', L3("Hech kim olinmadi, mosi esa bor — funksiya nimani so'rayotganini tekshiring.", 'Никого не взяли, а подходящие есть — проверь, о чём спрашивает функция.', 'Nobody was taken, but there are matches. Check what the function asks.'));
tx(C, 's7.msgs.flipJamoa', L3("Faqat yozilgan ism qoldi — u esa aynan chiqib ketishi kerak edi. «Teng emas» kerak.", 'Остался только напечатанный — а он как раз должен уйти. Нужно «не равно».', 'Only the typed name is left, and that’s exactly the one that should go. You need “not equal”.'));
tx(C, 's7.msgs.table36', C.tableC);
tx(C, 's7.msgs.byHand36', L3("Ma'lumotlarni almashtirdik — noto'g'ri chiqdi: son yoki ism kodga qo'lda yozilgan. Qutidagi yoki maydondagi qiymat bilan solishtiring.", 'Мы поменяли данные — вышло не то: число или имя вписано в код руками. Сравнивай со значением коробки или поля.', 'We changed the data and it came out wrong: a number or name is typed into the code by hand. Compare with the value in the box or the field.'));
tx(C, 's7.msgs.edge36', C.s3.rounds[1].msgs.edge36);
tx(C, 's7.msgs.hidden36', L3("Boshqa ma'lumotda tekshirib ko'rdik — noto'g'ri chiqdi. Jadvalga qarang.", 'Мы проверили на других данных — вышло не то. Посмотри на таблицу.', 'We tried other data, and it came out wrong. Look at the table.'));
tx(C, 's7.hints[0]', L3("Yangi massivga kim tushishi kerak — bittasidan nimani so'raymiz?", 'Кто должен попасть в новый массив — что спросить у одного?', 'Who should go into the new array? What do we ask one of them?'));
tx(C, 's7.hints[1]', L3("Funksiya nima qaytaradi? Qaysi buyruq bilan ajratamiz va natijani qayerga qo'yamiz?", 'Что функция возвращает? Какой командой отобрать и куда положить результат?', 'What does the function return? Which command picks them out, and where does the result go?'));
tx(C, 's7.hints[2]', L3("Namuna boshqa kartochka uchun yozilgan. Undan o'z kartochkangizga kerakli qismini oling.", 'Образец — для другой карточки. Возьми из него то, что нужно твоей.', 'The example is for a different card. Take from it what yours needs.'));
tx(C, 's7.example[0]', lit3('function isMedal(p) { return p.score >= 100; }\nlet res = players.filter(isMedal);'));
tx(C, 's7.example[1]', lit3('function afford(item) { return item.price <= coins; }\nlet res = shop.filter(afford);'));
tx(C, 's7.example[2]', lit3('function afford(item) { return item.price <= coins; }\nlet res = shop.filter(afford);'));
tx(C, 's7.ok', L3("Ajratishingiz aynan keraklilarni olyapti!", 'Твой отбор берёт ровно тех, кто нужен!', 'Your filter takes exactly the ones you need!'));

// ── E2 · итог ──
tx(C, 'e2.ask', L3("Hammasini birga ko'ring", 'Посмотри на всё вместе', 'See it all together'));
tx(C, 'e2.roles.filter', L3("team.filter(isRich) — true deganlarning hammasi, yangi massivda", 'team.filter(isRich) — все с ответом true, в новом массиве', 'team.filter(isRich): all that got true, in a new array'));
tx(C, 'e2.roles.same', L3("asl massiv o'zgarmaydi — natijani qutiga qo'ying", 'исходный массив не меняется — результат клади в коробку', 'the original array doesn’t change; put the result in a box'));
tx(C, 'e2.roles.empty', L3("hech kim mos kelmasa — bo'sh massiv, length 0", 'никто не подошёл — пустой массив, length 0', 'nobody fits: an empty array, length 0'));
tx(C, 'e2.roles.vs', L3("find — bitta narsa yoki undefined; filter — massiv: rich[0].name, rich.length", 'find — одна вещь или undefined; filter — массив: rich[0].name, rich.length', 'find: one thing or undefined; filter: an array, rich[0].name, rich.length'));
tx(C, 'e2.say.riddle', L3("Filter hech narsa qilmaydi, degandim — noto'g'ri ekan. U moslarini yangi massivga yig'gan, men esa uni hech qayerga saqlamagan edim.",
  'Я говорил, что filter ничего не делает, — а это неправда. Он сложил подходящие в новый массив, а я его просто никуда не сохранил.',
  'I said filter does nothing, and that wasn’t true. It gathered the matches into a new array, and I just never saved it anywhere.'));
tx(C, 'e2.say.filter', L3("filter har bir narsadan so'raydi va true deganlarning hammasini yangi massivga yig'adi.", 'filter спрашивает каждую вещь и собирает всех с ответом true в новый массив.', 'filter asks every thing and gathers all the ones that got true into a new array.'));
tx(C, 'e2.say.same', L3("Asl massiv o'zgarmaydi — natijani qutiga qo'yish kerak.", 'Исходный массив не меняется — результат нужно положить в коробку.', 'The original array doesn’t change, so the result has to go in a box.'));
tx(C, 'e2.say.empty', L3("Hech kim mos kelmasa, undefined emas, bo'sh massiv chiqadi — uzunligi nolga teng.", 'Если никто не подошёл, выходит не undefined, а пустой массив — длина ноль.', 'If nobody fits, you get not undefined but an empty array, length zero.'));
tx(C, 'e2.say.vs', L3("find bitta narsa beradi, filter esa massiv. Massivdan ism olish uchun oldin indeks kerak.", 'find отдаёт одну вещь, а filter — массив. Чтобы взять имя из массива, сначала нужен индекс.', 'find gives one thing, filter gives an array. To get a name out of an array, you need an index first.'));
tx(C, 'e2.say.own', L3("Mana sizning ajratishingiz: funksiya so'raydi, filter yig'adi.", 'Вот твой отбор: функция спрашивает, filter собирает.', 'Here’s your filter: the function asks, and filter gathers.'));
tx(C, 'e2.say.ownKodi', L3("Mana mening ajratishim: kamida yuz ochko to'plaganlar ro'yxatda.", 'А вот мой отбор: в списке все, у кого хотя бы сто очков.', 'And here’s my filter: everyone with at least a hundred points is in the list.'));
tx(C, 'e2.say.bridge', L3("filter mos kelganlarni tanladi, lekin ularning o'zi o'zgarmadi. Agar har bir narsadan yangi narsa kerak bo'lsa-chi? Masalan, faqat ismlar ro'yxati yoki har bir narx ikki baravar. Massivdan yangi ma'lumotni qanday olamiz? Keyingi darsda shuni o'rganamiz!",
  'filter отобрал подходящие, но сами они не изменились. А если из каждой вещи нужно что-то новое? Например, только список имён или каждая цена вдвое больше. Как получить из массива новые данные? Этому научимся в следующем уроке!',
  'filter picked the matching ones, but they themselves didn’t change. What if we need something new from each item? Like just a list of names, or every price doubled. How do we get new data out of an array? That’s what we’ll learn next lesson!'));
tx(C, 's5.hints[2]', L3("Namunaga qarang va shunga o'xshash yig'ing.", 'Посмотри на образец и собери так же.', 'Look at the example and build it the same way.'));
tx(C, 's7.msgs.edge36b', L3("Narxi roppa-rosa tangangizga teng narsa ham olinadi. Bu yerga «<» emas, «<=» kerak. Jadvalga qarang.", 'Вещь, которая стоит ровно столько, сколько у тебя монет, тоже можно купить. Нужно «меньше или столько же», а не просто «меньше». Посмотри на таблицу.', 'An item that costs exactly as many coins as you have can be bought too. Use “at most”, not just “less than”. Look at the table.'));
tx(C, 's7.msgs.noStore36', L3("Natija qutiga tushmadi. filter yangi massiv beradi — uni res nomli qutiga soling.", "Результат никуда не попал. filter отдаёт новый массив — положи его в коробку с именем res.", "The result went nowhere. filter returns a new array, so put it into a box called res."))
