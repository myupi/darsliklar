// Правки решения методиста 03 и раздела 5 редактора поверх авто-текстов из 02-redaktor.md (раздел 3). Тексты — дословно.
// Вещи Урока 16 (строки OUT; в кодах экранов — на языке урока) и самоцветы близнецов
tx(OUT, 'sword', L3('qilich', 'меч', 'sword'));
tx(OUT, 'shield', L3('qalqon', 'щит', 'shield'));
tx(OUT, 'potion', L3('eliksir', 'зелье', 'potion'));
tx(OUT, 'key', L3('kalit', 'ключ', 'key'));
tx(OUT, 'map', L3('xarita', 'карта', 'map'));
tx(OUT, 'apple', L3('olma', 'яблоко', 'apple'));
tx(OUT, 'ruby', L3('yoqut', 'рубин', 'ruby'));
tx(OUT, 'emerald', L3('zumrad', 'изумруд', 'emerald'));
tx(OUT, 'diamond', L3('olmos', 'алмаз', 'diamond'));
// Подписи Урока 17
tx(OUT, 'count', L3('Sumkada: ', 'В сумке: ', 'In the bag: '));
tx(OUT, 'lastFound', L3('Oxirgi topilgan: ', 'Последняя находка: ', 'Last found: '));
tx(OUT, 'last', L3('Oxirgisi: ', 'Последняя: ', 'Last: '));
tx(OUT, 'total', L3('Jami: ', 'Всего: ', 'Total: '));
// 02, раздел 5.2: зачин S1 не повторяет H2 Урока 17; RU без рода ученика
tx(C, 's1.say', L3("Salom! O'tgan darsni savol bilan tugatgandik: qahramon narsa topsa, uni o'yin davomida sumkaga qanday qo'yamiz? Hozir men buni mana bunday qilaman. Qani, ishga tushiring!",
 'Привет! Прошлый урок мы закончили вопросом: герой нашёл вещь — как положить её в сумку прямо во время игры? Вот как я делаю сейчас. Ну-ка, запусти!',
 'Hi! We ended last lesson with a question: when the hero finds a thing, how do we put it in the bag during the game? Here’s how I do it right now. Go on, run it!'));
tx(C, 's1.riddle', L3("Lekin massivning ikkita yordamchisi borligini bilib oldim. push narsani sumkaning oxiriga qo'yadi, pop esa oxirgi narsani olib chiqadi. Faqat pop bilan bir muammo bor: u narsani axlatga tashlaydi, keyin uni qaytarib bo'lmaydi. Demak, qahramon eshikni kalit bilan ochsa, o'yin qaysi narsa ishlatilganini ayta olmaydi. Siz bunga qo'shilasizmi? Dars davomida tekshiramiz.",
 'Но я узнал, что у массива есть два помощника. push кладёт вещь в конец сумки, а pop вынимает последнюю. Только с pop беда: он выбрасывает вещь в мусор, и вернуть её уже нельзя. Значит, если герой открыл дверь ключом, игра не сможет сказать, какую вещь он использовал. Как думаешь, так и есть? Проверим по ходу урока.',
 'But I’ve learned that an array has two helpers. push puts a thing at the end of the bag, and pop takes out the last one. There’s just one problem with pop: it throws the thing in the bin, and you can’t get it back. So if the hero opens a door with a key, the game can’t say which thing was used. Do you agree? We’ll check during the lesson.'));
// Пометка под S4: без «pop'ga» и «ya'ni»
tx(C, 's4.steps[0]', L3("pop oxirgi narsani, kalitni olib chiqdi. Qavslar bo'sh: pop funksiyasiga nimani olishni aytish shart emas, u doim oxirgisini oladi. length ham o'zi uch bo'ldi.",
 'pop вынул последнюю вещь — ключ. Скобки пустые: pop не нужно говорить, что брать, он всегда берёт последнюю. И length сам стал три.',
 'pop took out the last thing: the key. The brackets are empty: you don’t have to tell pop what to take, it always takes the last one. And length became three by itself.'));
// Пометка под S5: «funksiyalariga», «funksiyasini»
tx(C, 's5.hints[1]', L3("push oxiriga qo'yadi, pop oxirgisini olib chiqib qaytaradi. pop qavsida nima turgani muhim emas. const push va pop funksiyalariga xalaqit bermaydi.",
 'push кладёт в конец, pop вынимает последнюю и отдаёт её. Что стоит в скобках pop, неважно. const не мешает push и pop.',
 'push puts things at the end; pop takes out the last one and gives it back. What’s in pop’s brackets doesn’t matter. const doesn’t stop push and pop.'));
tx(C, 's5.ok', L3("Ajoyib! Endi push bilan pop funksiyasini adashtirmaysiz.", 'Отлично! Теперь push и pop не перепутаешь.', 'Great! Now you won’t mix up push and pop.'));
// S3 R1: скрытый прогон тоже меняет сумку — текст S8 (03, п. 4)
tx(C, 's3.rounds[0].msgs.hidden', L3("Boshqa sumka bilan sinab ko'rdik: kerakli javob chiqmadi. Jadvalga qarang.", 'Мы проверили с другой сумкой — вышло не то. Посмотри на таблицу.', 'We tried another bag, and the right answer didn’t come out. Look at the table.'));
tx(C, 's8.msgs.hidden', C.s3.rounds[0].msgs.hidden);
// S3 R2: примеры третьей ступени (R1 — pets.push("baliq"))
tx(C, 's3.rounds[1].example', 'pets[pets.length - 1]');
// S3 R2: ссылки на Урок 17 и общие причины
tx(C, 's3.rounds[1].msgs.name', C.s3.rounds[0].msgs.name);
tx(C, 's3.rounds[1].msgs.dupText', L3("«Oxirgi topilgan: » matni kodda allaqachon bor. Faqat undan keyin turadigan narsani yozing.",
 'Текст «Последняя находка: » уже есть в коде. Впиши только то, что встанет после него.',
 'The text “Last found: ” is already in the code. Type only what goes after it.'));
tx(C, 's3.rounds[1].msgs.typo', L3("Hisobga qarang: massivda bunday so'z yo'q, u undefined berdi. length so'zini harfma-harf tekshiring: faqat kichik lotin harflari.",
 'Посмотри в «Расчёт»: такого слова у массива нет, оно дало undefined. Проверь слово length буква за буквой, только маленькие латинские буквы.',
 'Look at the Calculation: an array has no such word, so it gave undefined. Check the word length letter by letter, small English letters only.'));
tx(C, 's3.rounds[1].msgs.noProp', L3("Hisobga qarang: massivda bunday so'z yo'q, u undefined berdi. Elementlar sonini length so'zi biladi.",
 'Посмотри в «Расчёт»: такого слова у массива нет, оно дало undefined. Число элементов знает слово length.',
 'Look at the Calculation: an array has no such word, so it gave undefined. The word that knows the number of elements is length.'));
// 03, п. 4: byName и und — новые тексты
tx(C, 's3.rounds[1].msgs.byName', L3("Kvadrat qavsga narsa emas, katak raqami yoziladi. Oxirgi katakning raqamini length hisoblasin.",
 'В квадратные скобки пишут не вещь, а номер ячейки. Пусть номер последней посчитает length.',
 'Square brackets take a cell number, not a thing. Let length work out the last cell’s number.'));
tx(C, 's3.rounds[1].msgs.und', L3("undefined chiqdi: sumkada bunday katak yo'q. Oxirgi narsaning indeksi narsalar sonidan bitta kam.",
 'Вышло undefined: такой ячейки в сумке нет. Индекс последней вещи на один меньше, чем вещей.',
 'undefined came out: the bag has no such cell. The last thing’s index is one less than the number of things.'));
// S6: общий текст четвёртого промаха (03, п. 4)
tx(C, 's6.hintLit', L3("Bitta qator o'z joyiga qo'yildi. Qolganlarini davom ettiring.", 'Одна строка встала на место. Продолжай с остальными.', 'One line is in place now. Carry on with the rest.'));
// S7: третья ступень — как в Уроке 11 (и Уроке 17)
tx(C, 's7.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's7.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
// S8: ссылки на Урок 16 и причины раздела 5.4
tx(C, 's3.rounds[1].msgs.call', L3("length so'zidan keyin oddiy qavslar kerak emas: u funksiya emas.", 'После length круглые скобки не нужны: это не функция.', 'You don’t need round brackets after length: it isn’t a function.'));
tx(C, 's3.rounds[1].msgs.idxNotItem', L3("Oxirgi katakning indeksi chiqdi, sizga esa narsaning o'zi kerak. Uni kvadrat qavsga qo'ying.", 'Вышел индекс последней ячейки, а нужна сама вещь. Поставь его в квадратные скобки.', 'The last cell’s index came out, but you need the thing itself. Put it in square brackets.'));
tx(C, 's3.rounds[1].msgs.neg', L3("Kvadrat qavsda oxiridan sanash yo'q: minus bir undefined beradi. Oxirgisining indeksi narsalar sonidan bitta kam.", 'Счёта с конца в квадратных скобках нет: минус один даёт undefined. Индекс последней на один меньше, чем вещей.', 'Square brackets don’t count from the end: minus one gives undefined. The last one’s index is one less than the number of things.'));
tx(C, 's3.rounds[1].msgs.noName', L3("length qaysi massivniki? Oldin massiv nomini, keyin nuqta va length so'zini yozing.", 'Чей это length? Сначала имя массива, потом точка и length.', 'Whose length is it? First the array’s name, then a dot and length.'));
tx(C, 's3.rounds[1].msgs.noFn', L3("JavaScript bunday so'zni bilmaydi. Elementlar sonini massivning o'zi biladi: nom, nuqta va length.", 'Такого слова в JavaScript нет. Число элементов знает сам массив: имя, точка, length.', 'JavaScript doesn’t know that word. The array itself knows the number of elements: name, dot, length.'));
tx(C, 's8.msgs.apos', L3("So'zdagi apostrof yakka tirnoq bilan bir xil belgi, shuning uchun JavaScript matn shu yerda tugadi deb o'yladi. Narsalarni darsdagi kodlardagidek qo'shtirnoqqa oling.",
  'Апостроф в слове — тот же знак, что одинарная кавычка, и JavaScript решил, что текст здесь закончился. Возьми вещи в такие же кавычки, как в коде урока.',
  'The apostrophe in the word is the same mark as a single quote, so JavaScript thought the text ended there. Put the things in the same quotes as the lesson’s code.'));
tx(C, 's8.msgs.idxWord', L3("Kvadrat qavsga so'z emas, katak raqami yoziladi. Uni raqam bilan yozing.",
 'В квадратные скобки пишут не слово, а номер ячейки. Напиши его цифрами.',
 'The square brackets take a cell number, not a word. Write it in digits.'));
tx(C, 's8.msgs.roundBr', L3("Oddiy qavslar funksiyani chaqiradi, sumka esa funksiya emas. Sumka nomidan keyin nuqta va funksiya nomi keladi: pop yoki push.",
 'Круглые скобки вызывают функцию, а сумка — не функция. После имени сумки идут точка и имя функции: pop или push.',
 'Round brackets call a function, and the bag isn’t a function. After the bag’s name come a dot and the function’s name: pop or push.'));
tx(C, 's8.msgs.wholeArr', L3("used qutisiga butun sumka tushdi. Sizga faqat oxirgi narsa kerak, uni pop olib chiqadi.",
 'В used попала вся сумка. Нужна только последняя вещь — её вынимает pop.',
 'The whole bag went into used. You need only the last thing, and pop is what takes it out.'));
tx(C, 's8.msgs.literal', L3("Bu qo'lda yozilgan matn. Oxirgi narsani sumkaning o'zidan pop bilan oling.",
 'Это текст, написанный руками. Возьми последнюю вещь из самой сумки — через pop.',
 'That’s text typed by hand. Take the last thing from the bag itself, with pop.'));
tx(C, 's8.msgs.noDot', L3("Bu funksiya qaysi massivniki? Oldin sumka nomini, keyin nuqta va funksiya nomini yozing.",
 'Чья это функция? Сначала имя сумки, потом точка и имя функции.',
 'Whose function is it? First the bag’s name, then a dot and the function’s name.'));
// E1: вместо own, если программы ученика нет (02, раздел 5.5)
tx(C, 'e1.ownKodi', L3("Mana, mening sumkam: ishlatilgan narsa chiqib ketdi, topilma oxiriga tushdi.",
 'А вот моя сумка: использованное ушло, находка легла в конец.',
 'And here’s my bag: the used thing left, and the find went to the end.'));
// Правки по независимой оценке (05.12.2026): новые причины
tx(C, 's3.rounds[1].msgs.popTook', L3("pop oxirgi narsani ko'rsatmadi, sumkadan olib chiqib qo'ydi. Bu yerda unga faqat qarash kerak.", 'pop не показал последнюю вещь, а вынул её из сумки. Здесь на неё нужно только посмотреть.', 'pop didn’t just show the last thing, it took it out of the bag. Here you only need to look at it.'));
tx(C, 's3.rounds[0].msgs.notEnd', L3("Xarita sumkaning oxiriga tushmadi. Oxiriga push qo'yadi.", 'Карта легла не в конец сумки. В конец кладёт push.', 'The map didn’t land at the end of the bag. push is what puts it at the end.'));
tx(C, 's8.msgs.sameThing', L3("Bu narsa sumkada oldin ham bor edi. Yangisini qo'ying.", 'Эта вещь уже лежала в сумке. Положи новую, а не ту же.', 'That thing was already in the bag. Put in a new one.'));
tx(C, 's8.msgs.dupHead', L3("«let used» qatorda allaqachon yozilgan. Maydonga faqat tenglik belgisidan keyin turadigan qismni yozing.", '«let used» в строке уже написано. Впиши только то, что стоит после знака равно.', '“let used” is already written in the line. Type only what comes after the equals sign.'));
tx(C, 's8.msgs.noArg', L3("pop qavslari bo'sh bo'ladi: u nimani olishni o'zi biladi.", 'Скобки у pop пустые: он сам знает, что вынуть.', 'The brackets after pop stay empty: it knows by itself what to take out.'));
