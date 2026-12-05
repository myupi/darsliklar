// Новые ключи и правки решения методиста 03 (раздел 4) поверх авто-текстов из 02-redaktor.md (раздел 3).
// Вещи Урока 16 и самоцветы близнецов (строки OUT, в кодах экранов — на языке урока)
tx(OUT, 'sword', L3('qilich', 'меч', 'sword'));
tx(OUT, 'shield', L3('qalqon', 'щит', 'shield'));
tx(OUT, 'potion', L3('eliksir', 'зелье', 'potion'));
tx(OUT, 'key', L3('kalit', 'ключ', 'key'));
tx(OUT, 'map', L3('xarita', 'карта', 'map'));
tx(OUT, 'apple', L3('olma', 'яблоко', 'apple'));
tx(OUT, 'ruby', L3('yoqut', 'рубин', 'ruby'));
tx(OUT, 'emerald', L3('zumrad', 'изумруд', 'emerald'));
tx(OUT, 'diamond', L3('olmos', 'алмаз', 'diamond'));
// S3 R1: новые причины
tx(C, 's3.rounds[0].msgs.dupText', L3("«Sumkada: » matni kodda allaqachon bor. Faqat undan keyin turadigan narsani yozing.",
  'Текст «В сумке: » уже есть в коде. Впиши только то, что встанет после него.',
  'The text “In the bag: ” is already in the code. Type only what goes after it.'));
tx(C, 's3.rounds[0].msgs.noInv', L3("Bu yerga sumkadagi narsalar soni kerak: massiv nomi inv, nuqta va length.",
  'Здесь нужно число вещей в сумке: имя массива inv, точка и length.',
  'This needs the number of things in the bag: the array name inv, a dot and length.'));
tx(C, 's3.rounds[0].msgs.noFn', C.s6.rounds[0].fixNo.len);
// S3 R2: ссылки на причины R1 и новые
['call', 'noName', 'noFn', 'name'].forEach((k) => { C.s3.rounds[1].msgs[k] = C.s3.rounds[0].msgs[k]; });
tx(C, 's3.rounds[1].msgs.gtEq', L3("Solishtirish belgisining qismlari o'rin almashgan: tenglik belgisi doim oxirida yoziladi.",
  'В знаке сравнения части поменялись местами: знак равно всегда пишут последним.',
  'The parts of the comparison sign have swapped places: the equals sign always goes last.'));
tx(C, 's3.rounds[1].msgs.typo2', L3("Hisobga qarang: shartda undefined chiqdi, massivda bunday so'z yo'q. length so'zini harfma-harf tekshiring: faqat kichik lotin harflari.",
  'Посмотри в «Расчёт»: в условии вышло undefined, такого слова у массива нет. Проверь слово length буква за буквой, только маленькие латинские буквы.',
  'Look at the Calculation: undefined came out in the condition, because an array has no such word. Check the word length letter by letter, small English letters only.'));
tx(C, 's3.rounds[1].msgs.noProp2', L3("Hisobga qarang: shartda undefined chiqdi, massivda bunday so'z yo'q. Elementlar sonini length so'zi biladi.",
  'Посмотри в «Расчёт»: в условии вышло undefined, такого слова у массива нет. Число элементов знает слово length.',
  'Look at the Calculation: undefined came out in the condition, because an array has no such word. The word that knows the number of elements is length.'));
tx(C, 's3.rounds[1].msgs.early', L3("Ogohlantirish sumkada {n} narsa bo'lganda chiqdi, sumka esa hali to'la emas.",
  'Предупреждение вышло, когда вещей было {n}, а сумка ещё не полна.',
  'The warning came out with {n} things, but the bag isn’t full yet.'));
// S6: третья ступень
tx(C, 's6.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's6.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
// S7: ссылки на причины S3 R1 и новые
['call', 'typo', 'noProp', 'noFn'].forEach((k) => { C.s7.msgs[k] = C.s3.rounds[0].msgs[k]; });
tx(C, 's7.msgs.apos', L3("So'zdagi apostrof yakka tirnoq bilan bir xil belgi, shuning uchun JavaScript matn shu yerda tugadi deb o'yladi. Narsalarni darsdagi kodlardagidek qo'shtirnoqqa oling.",
  'Апостроф в слове — тот же знак, что одинарная кавычка, и JavaScript решил, что текст здесь закончился. Возьми вещи в такие же кавычки, как в коде урока.',
  'The apostrophe in the word is the same mark as a single quote, so JavaScript thought the text ended there. Put the things in the same quotes as the lesson’s code.'));
tx(C, 's7.msgs.idxWord', L3("Kvadrat qavsga so'z emas, katak raqami yoziladi. Uni raqamlar bilan yozing.",
  'В квадратные скобки пишут не слово, а номер ячейки. Напиши его цифрами.',
  'The square brackets take a cell number, not a word. Write it in digits.'));
tx(C, 's7.msgs.roundBr2', L3("Oddiy qavslar funksiyani chaqiradi, ombor esa funksiya emas. Narsalar soni: ombor nomi, nuqta va length.",
  'Круглые скобки вызывают функцию, а хранилище — не функция. Число вещей — имя хранилища, точка и length.',
  'Round brackets call a function, and the storage isn’t a function. The number of things: the storage’s name, a dot and length.'));
tx(C, 's7.msgs.literal2', L3("Bu qo'lda yozilgan matn. Narsalar sonini omborning o'zidan so'rang: nom, nuqta va length.",
  'Это текст, написанный руками. Спроси число вещей у самого хранилища: имя, точка и length.',
  'That’s text typed by hand. Ask the storage itself for the number of things: name, dot and length.'));
tx(C, 's7.msgs.wholeArr3', L3("«Oxirgisi» qatoriga butun ombor chiqdi. Sizga faqat oxirgi narsa kerak.",
  'В «Последняя» вышло всё хранилище. Нужна только последняя вещь.',
  'The whole storage came out in “Last”. You need only the last thing.'));
// S7: образец третьей ступени — по строке на строку кода
tx(C, 's7.example', L3('let toys = ["kubik", "mashina"];\nconsole.log(toys.length);\nconsole.log(toys[toys.length - 1]);',
  'let toys = ["кубик", "машинка"];\nconsole.log(toys.length);\nconsole.log(toys[toys.length - 1]);',
  'let toys = ["block", "car"];\nconsole.log(toys.length);\nconsole.log(toys[toys.length - 1]);'));
// E2: вместо own, если программы ученика нет
tx(C, 'e2.ownKodi', L3("Mana, mening omborim. Qarang: bitta narsa qo'shildi, kod esa o'sha-o'sha. Narsalar soni ham, oxirgisi ham o'zi yangilandi.",
  'А вот моё хранилище. Смотри: добавилась вещь, а код остался прежним. Число вещей и последняя обновились сами.',
  'And here’s my storage. Look: a thing was added, but the code stayed the same. The number of things and the last one updated by themselves.'));
// Похвала не начинается словом заголовка плашки («Barakalla!»): правило проекта для ok.
tx(C, 's3.ok', L3("Qoyil! length oddiy son: uni matnga yopishtirsa ham, shartda solishtirsa ham bo'ladi. O'yin har qanday sumkani o'zi tekshiradi.",
 'Ура! length — обычное число: его можно склеить с текстом и сравнить в условии. И сумку любого размера игра проверит сама.',
 'Hooray! length is an ordinary number: you can join it to text and compare it in a condition. And the game checks a bag of any size by itself.'));
// Оценка 05.12.2026 (М6): «пять мест» спорило с прогоном на семь вещей — говорим о пяти вещах и больше.
tx(C, 's3.rounds[1].say', L3("Sumkada beshta yoki undan ko'p narsa bo'lsa, o'yin ogohlantirsin: sumka to'la.",
 'Пусть игра предупреждает, когда в сумке пять вещей или больше: сумка полна.',
 'Let the game warn you when the bag has five things or more: the bag is full.'));
// М3 оценки: поле целиком в кавычках (`"inv.length"`) — свой текст, а не общий «other».
tx(C, 's3.rounds[0].msgs.quoted', L3("Qo'shtirnoq ichidagi narsa oddiy matn bo'lib qoladi, kod emas. Sumkaning length'ini qo'shtirnoqsiz yozing.", 'То, что в кавычках, остаётся простым текстом, а не кодом. Пиши length сумки без кавычек.', 'Whatever is in quotes stays plain text, not code. Write the bag’s length without quotes.'));
tx(C, 's3.rounds[1].msgs.quoted', L3("Qo'shtirnoq ichidagi narsa oddiy matn bo'lib qoladi, shart emas. Shartni qo'shtirnoqsiz yozing.", 'То, что в кавычках, остаётся простым текстом, а не условием. Пиши условие без кавычек.', 'Whatever is in quotes stays plain text, not a condition. Write the condition without quotes.'));
