// Решение методиста 03 (главнее) и общие куски поверх авто-текстов из 02-redaktor.md (раздел 3). Тексты — дословно.
tx(UI, 'lenLabel', L3('length', 'length', 'length'));
tx(JEX, 'iter', L3('{n}-aylanish', 'круг {n}', 'round {n}'));
tx(JEX, 'loopStop', L3("Sikl to'xtatildi: mingdan ortiq aylanish", 'Цикл остановлен: больше тысячи кругов', 'Loop stopped: more than a thousand rounds'));
tx(JEX, 'more', L3('… yana {n} qator', '… ещё строк: {n}', '… {n} more lines'));
// OUT: вещи Уроков 16–18, образец S7 (как в Уроке 17)
tx(OUT, 'sword', L3('qilich', 'меч', 'sword'));
tx(OUT, 'shield', L3('qalqon', 'щит', 'shield'));
tx(OUT, 'potion', L3('eliksir', 'зелье', 'potion'));
tx(OUT, 'key', L3('kalit', 'ключ', 'key'));
tx(OUT, 'map', L3('xarita', 'карта', 'map'));
tx(OUT, 'apple', L3('olma', 'яблоко', 'apple'));
tx(OUT, 'cube', L3('kubik', 'кубик', 'block'));
tx(OUT, 'car', L3('mashina', 'машинка', 'car'));

// Образцы третьей ступени (02, раздел 3): ни один не совпадает с ответом урока.
tx(C, 's3.rounds[0].example', L3('j < cups.length', 'j < cups.length', 'j < cups.length'));
tx(C, 's3.rounds[1].example', L3('(j + 1) + ") " + cups[j]', '(j + 1) + ") " + cups[j]', '(j + 1) + ") " + cups[j]'));
tx(C, 's5.example', L3('score += points[k];', 'score += points[k];', 'score += points[k];'));
tx(C, 's7.example', ((fn) => L3(fn('uz'), fn('ru'), fn('en')))((l) => ['let toys = ["' + OUT.cube[l] + '", "' + OUT.car[l] + '"];', 'for (let j = 0; j < toys.length; j++) {', '  console.log((j + 1) + ") " + toys[j]);', '}'].join('\n')));

// S3 R1: ссылки на причины прежних уроков (дословно)
tx(C, 's3.rounds[0].msgs.whole', L3("Bu yerga faqat shart yoziladi: boshlanish ham, qadam ham allaqachon bor.", 'Сюда — только условие: начало и шаг уже есть.', 'Only the condition goes here: the start and the step are already there.'));
tx(C, 's3.rounds[0].msgs.assign', L3("Bitta tenglik belgisi i qutisiga qiymat soladi, solishtirmaydi. Bu yerda solishtirish belgisi kerak.", 'Один знак равно кладёт значение в i, а не сравнивает. Нужен знак сравнения.', 'A single equals sign puts a value into i; it doesn’t compare. You need a comparison sign here.'));
tx(C, 's3.rounds[0].msgs.noI', L3("Shartda i bo'lishi kerak: u qaysi songacha o'sadi?", 'Условие должно спрашивать про i: до какого числа он растёт?', 'The condition has to ask about i: how high does it grow?'));
tx(C, 's3.rounds[0].msgs.forever', L3("Sikl mingdan ortiq aylandi, shuning uchun darsimiz uni to'xtatdi. Shart qachon false bo'lishini tekshiring.", 'Цикл сделал больше тысячи кругов, и наш урок его остановил. Проверь, когда условие станет false.', 'The loop went round more than a thousand times, so our lesson stopped it. Check when the condition becomes false.'));
tx(C, 's3.rounds[0].msgs.never', L3("Shart boshidanoq false: birorta ham aylanish bo'lmadi.", 'Условие false с самого начала — ни одного круга.', 'The condition is false from the very start: not a single round.'));
tx(C, 's3.rounds[0].msgs.gtEq', L3("Solishtirish belgisining qismlari o'rin almashgan: tenglik belgisi doim oxirida yoziladi.", 'В знаке сравнения части поменялись местами: знак равно всегда пишут последним.', 'The parts of the comparison sign have swapped places: the equals sign always goes last.'));
tx(C, 's3.rounds[0].msgs.call', L3("length so'zidan keyin oddiy qavslar kerak emas: u funksiya emas, massiv o'zi haqida biladigan son.", 'После length круглые скобки не нужны: это не функция, а число, которое массив знает о себе.', 'You don’t need round brackets after length: it isn’t a function, it’s a number the array knows about itself.'));
tx(C, 's3.rounds[0].msgs.noName', L3("length qaysi massivniki? Oldin massiv nomini, keyin nuqta va length so'zini yozing.", 'Чей это length? Сначала имя массива, потом точка и length.', 'Whose length is it? First the array’s name, then a dot and length.'));
tx(C, 's3.rounds[0].msgs.noFn', L3("JavaScript bunday so'zni bilmaydi. Elementlar sonini massivning o'zi biladi: nom, nuqta va length.", 'Такого слова в JavaScript нет. Число элементов знает сам массив: имя, точка, length.', 'JavaScript doesn’t know that word. The array itself knows the number of elements: name, dot, length.'));
tx(C, 's3.rounds[0].msgs.typo2', L3("Hisobga qarang: shartda undefined chiqdi, massivda bunday so'z yo'q. length so'zini harfma-harf tekshiring: faqat kichik lotin harflari.",
  'Посмотри в «Расчёт»: в условии вышло undefined, такого слова у массива нет. Проверь слово length буква за буквой, только маленькие латинские буквы.',
  'Look at the Calculation: undefined came out in the condition, because an array has no such word. Check the word length letter by letter, small English letters only.'));
tx(C, 's3.rounds[0].msgs.noProp2', L3("Hisobga qarang: shartda undefined chiqdi, massivda bunday so'z yo'q. Elementlar sonini length so'zi biladi.",
  'Посмотри в «Расчёт»: в условии вышло undefined, такого слова у массива нет. Число элементов знает слово length.',
  'Look at the Calculation: undefined came out in the condition, because an array has no such word. The word that knows the number of elements is length.'));
// НОВОЕ (нет в 02; для редактора): знак сравнения с пробелом внутри — текст Урока 19 (S4 R2), здесь у условий S3 R1 и S7
tx(C, 's3.rounds[0].msgs.signGap', L3("Solishtirish belgisi yaxlit yoziladi: ichida bo'sh joy bo'lmaydi.", 'Знак сравнения пишется слитно, без пробела внутри.', 'A comparison sign is written as one piece, with no space inside.'));
// S3 R2
tx(C, 's3.rounds[1].msgs.hidden', L3("Boshqa sumka bilan sinab ko'rdik: kerakli javob chiqmadi. Jadvalga qarang.", 'Мы проверили с другой сумкой — вышло не то. Посмотри на таблицу.', 'We tried another bag, and the right answer didn’t come out. Look at the table.'));
tx(C, 's3.rounds[1].msgs.other', C.s3.rounds[0].msgs.other);
tx(C, 's5.hintLit', L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.'));
// S6
tx(C, 's6.rounds[1].arrOk', C.s6.rounds[0].arrOk);
tx(C, 's6.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's6.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
// S7: ссылки на прежние уроки (дословно)
tx(C, 's7.msgs.round', L3("Massiv oddiy qavslarda emas, kvadrat qavslarda yoziladi.", 'Массив пишут не в круглых, а в квадратных скобках.', 'An array goes in square brackets, not round ones.'));
tx(C, 's7.msgs.curly', L3("Massiv jingalak qavslarda emas, kvadrat qavslarda yoziladi.", 'Массив пишут не в фигурных, а в квадратных скобках.', 'An array goes in square brackets, not curly ones.'));
tx(C, 's7.msgs.noBracket', L3("Massiv kvadrat qavs bilan boshlanadi.", 'Массив начинается с квадратной скобки.', 'An array starts with a square bracket.'));
tx(C, 's7.msgs.noClose', L3("Massivni kvadrat qavs bilan yoping.", 'Закрой массив квадратной скобкой.', 'Close the array with a square bracket.'));
tx(C, 's7.msgs.apos', L3("So'zdagi apostrof yakka tirnoq bilan bir xil belgi, shuning uchun JavaScript matn shu yerda tugadi deb o'yladi. Elementlarni darsdagi kodlardagidek qo'shtirnoqqa oling.",
  'Апостроф в слове — тот же знак, что одинарная кавычка, и JavaScript решил, что текст здесь закончился. Возьми элементы в такие же кавычки, как в коде урока.',
  'The apostrophe in the word is the same mark as a single quote, so JavaScript thought the text ended there. Put the elements in the same quotes as the lesson’s code.'));
tx(C, 's7.msgs.comma', L3("Elementlar o'rtasida vergul yo'q. Konsoldagi qizil xabar ham birinchi qatorni ko'rsatyapti.", 'Между элементами нет запятой. Красное сообщение в консоли тоже указывает на первую строку.', 'There’s no comma between the elements. The red message in the console points to line one too.'));
tx(C, 's7.msgs.syntax1', L3("Konsolda qizil xabar chiqdi: JavaScript massivni tushunmadi. Shaklini tekshiring: kvadrat qavs, qo'shtirnoqdagi elementlar vergul bilan, yana kvadrat qavs.", 'В консоли красное сообщение: JavaScript не понял массив. Проверь вид: квадратная скобка, элементы в кавычках через запятую, снова квадратная скобка.', 'There’s a red message in the console: JavaScript didn’t understand the array. Check its shape: a square bracket, elements in quotes with commas, another square bracket.'));
tx(C, 's7.msgs.noQuote', L3("Qo'shtirnoqsiz element quti nomi bo'lib qoladi, bunday quti esa yo'q. Matnni qo'shtirnoqda yozing.", 'Элемент без кавычек — это имя коробки, а такой коробки нет. Текст пиши в кавычках.', 'An element without quotes is a box name, and there’s no such box. Put text in quotes.'));
['whole', 'assign', 'gtEq', 'call', 'noI', 'noFn', 'forever', 'never', 'typo2', 'noProp2', 'signGap'].forEach((k) => { C.s7.msgs[k] = C.s3.rounds[0].msgs[k]; });
// 03, п. 4: новый ключ S7 вместо idxWord Урока 16 — совет звал бы «raqam bilan», а здесь нужен i
tx(C, 's7.msgs.idxWord3', L3("Kvadrat qavs ichida JavaScript bilmaydigan so'z turibdi. Bu yerga shu aylanishdagi indeks kerak: hisoblagich i.", 'В квадратных скобках слово, которого JavaScript не знает. Здесь нужен индекс этого круга — счётчик i.', 'There’s a word JavaScript doesn’t know inside the square brackets. This needs this round’s index: the counter i.'));
// 02, раздел 5.1: свои format и other у S7 (карточки «Kerak» там нет)
tx(C, 's7.msgs.format', L3("Oz qoldi! Raqamdan keyin nuqta va bo'sh joy bo'lsin.", 'Почти! После номера — точка и пробел.', 'Almost! After the number: a dot and a space.'));
tx(C, 's7.msgs.other', L3("Konsolda kutilgan natija chiqmadi. Qatorlar «1. …», «2. …» ko'rinishida bo'lsin: birdan raqam, nuqta, bo'sh joy va element.", 'В консоли не то. Строки должны быть вида «1. …», «2. …»: номер с единицы, точка, пробел и элемент.', 'The console doesn’t show what’s expected. The lines should look like “1. …”, “2. …”: a number from one, a dot, a space and the element.'));
// S7: «и» — те же тексты, что у S3 R2 (02, раздел 3: с заменой narsa → element)
tx(C, 's7.msgs.und', C.s3.rounds[1].msgs.und);
// НОВОЕ (нет в 02; для редактора): строгая проверка S7 — условие без length (текст S3 R1 `noLen` с заменой «sumka» → «ro'yxat», «narsa» → «element»)
tx(C, 's7.msgs.noLen', L3("Bu darsda shartni elementlar soni bilan yozamiz. Uni ro'yxatning o'zidan so'rang.", 'В этом уроке условие строим на числе элементов. Спроси его у списка.', 'In this lesson the condition is built on the number of elements. Ask the list itself.'));
UI.kinds = C.s7.cards;
// S7 без полосы «Hisob»: ссылка на неё в typo2 / noProp2 убрана (правка по оценке 05.12.2026)
tx(C, 's7.msgs.typo2', L3("Shartda undefined chiqdi, massivda bunday so'z yo'q. length so'zini harfma-harf tekshiring: faqat kichik lotin harflari.",
  'В условии вышло undefined, такого слова у массива нет. Проверь слово length буква за буквой, только маленькие латинские буквы.',
  'In the condition undefined came out, because an array has no such word. Check the word length letter by letter, small English letters only.'));
tx(C, 's7.msgs.noProp2', L3("Shartda undefined chiqdi, massivda bunday so'z yo'q. Elementlar sonini length so'zi biladi.",
  'В условии вышло undefined, такого слова у массива нет. Число элементов знает слово length.',
  'In the condition undefined came out, because an array has no such word. The word that knows the number of elements is length.'));
// S7: не закрыта кавычка — своя причина (раньше говорили про запятую)
tx(C, 's7.msgs.noEndQuote', L3("Qo'shtirnoq yopilmagan: har bir element ochilgan va yopilgan qo'shtirnoq orasida turishi kerak.",
  'Не закрыта кавычка: каждый элемент должен стоять между открывающей и закрывающей кавычкой.',
  'A quote isn’t closed: each element has to sit between an opening and a closing quote.'));
