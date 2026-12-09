// Тексты Урока 40, часть 2: S3–S7 и итог (docs/resheniya-js/urok-40/02 раздел 3 с правками 03; ключи, которых в 02 нет, дописаны по образцу Урока 39).
tx(C, 'cyrJs', L3("Kodda kirill harflari bor. Kod lotin harflarida yoziladi.", 'В коде русские буквы. Код пишут латиницей.', 'There are Russian letters in the code. Code is written in Latin letters.'));
tx(C, 'syntaxC', L3("JavaScript kodni tushunmadi. Qavslarni, oddiy, kvadrat va figuralisini, hamda qo'shtirnoqlarni tekshiring: ular juft-juft turadi.", 'JavaScript не понял код. Проверь скобки, круглые, квадратные и фигурные, и кавычки: они стоят парами.', 'JavaScript couldn’t read the code. Check the brackets, round, square and curly, and the quotes: they come in pairs.'));
tx(C, 'otherC', L3("Boshqacha chiqdi. Yuz martalik chiziqqa qarang: kimlar chiqdi?", 'Вышло не то. Посмотри на полосу «100 раз»: кто выпал?', 'Something else came out. Look at the “100 times” strip: who came up?'));
const M = {
  mathCase: L3("Math katta harf bilan yoziladi — qizil xabar.", 'Math пишется с большой буквы — красное.', 'Math starts with a capital letter, so it’s red.'),
  caseF39: L3("Bunday buyruq yo'q — harflar katta-kichikligi boshqa, qizil xabar.", 'Такой команды нет — регистр букв другой — красное.', 'There’s no such command: the capital letters are different, so it’s red.'),
  typo2: L3("Bunday quti yo'q — qizil xabar. Quti nomini harfma-harf tekshiring.", 'Такой коробки нет — красное. Проверь имя коробки буква за буквой.', 'There’s no such box, so it’s red. Check the box name letter by letter.'),
  call: L3("length so'zidan keyin oddiy qavslar kerak emas: u funksiya emas, massiv o'zi haqida biladigan son.", 'После length круглые скобки не нужны: это не функция, а число, которое массив знает о себе.', 'You don’t need round brackets after length: it isn’t a function, it’s a number the array knows about itself.'),
  nan40: L3("random dan keyin qavslar yo'q: buyruqning o'zi son emas, shuning uchun undefined chiqdi.", 'После random нет скобок: сама команда — не число, поэтому вышел undefined.', 'There are no brackets after random: the command itself isn’t a number, so undefined came out.'),
  idxOnly: L3("Son chiqyapti — bu indeks. Massivdan shu indeksdagi narsani oling.", 'Выходит число — это индекс. Возьми из массива то, что на этом индексе.', 'A number comes out: that’s the index. Take what’s at that index in the array.'),
  noFloor40: L3("Doim undefined — indeks kasr. Pastga yaxlitlash kerak.", 'Всегда undefined — индекс дробный. Нужно округлить вниз.', 'Always undefined: the index is a fraction. You need to round down.'),
  plus1: L3("undefined chiqdi, birinchisi esa yo'q — massivda bitta qo'shish kerak emas.", 'Вышел undefined, а первого нет — у массива плюс один не нужен.', 'undefined came out and the first one is missing: an array doesn’t need plus one.'),
  undefIn: L3("undefined chiqyapti — bo'sh katak indeksi ham tushyapti.", 'Выпадает undefined — попадает и индекс пустой ячейки.', 'undefined comes out: the index of an empty cell comes up too.'),
  byHand40: L3("Massivni almashtirdik — noto'g'ri chiqdi: son qo'lda yozilgan. Massiv o'zi nechtaligini aytsin.", 'Мы поменяли массив — вышло не то: число вписано руками. Пусть массив сам скажет, сколько в нём.', 'We changed the array and it came out wrong: the number is typed by hand. Let the array say how many it has.'),
  constOut: L3("Har safar bir xil rang — tasodif yo'q.", 'Каждый раз один цвет — случайности нет.', 'The same color every time, so there’s no chance in it.'),
  quoted40: L3("Qo'shtirnoq ichida — matn, rang emas: fon o'zgarmadi.", 'В кавычках — текст, а не цвет: фон не изменился.', 'In quotes it’s text, not a color, so the background didn’t change.'),
  noProp40: L3("Bunday xususiyat yo'q — undefined chiqdi. Nomni harfma-harf tekshiring.", 'Такого свойства нет — вышел undefined. Проверь имя буква за буквой.', 'There’s no such property, so undefined came out. Check the name letter by letter.'),
  notNum40: L3("Bu yerga son kerak: massivning o'zi emas, uning uzunligi.", 'Сюда нужно число: не сам массив, а его длина.', 'A number goes here: not the array itself, but its length.'),
  notDef7: L3("Bunday quti yo'q — qizil xabar. Koddagi nomlarga qarang.", 'Такой коробки нет — красное. Посмотри на имена в коде.', 'There’s no such box, so it’s red. Check the names in the code.')
};
const put = (path, keys) => keys.forEach((k) => tx(C, path + '.msgs.' + k, M[k]));
const other = C.otherC;
// ── S3 · впиши ──
tx(C, 's3.say', L3("Endi navbat sizda! Rang o'yinini yasaymiz.", 'Теперь ты! Сделаем игру цветов.', 'Your turn! Let’s make the color game.'));
tx(C, 's3.rounds[0].goal', L3("Kerak: istalgan rangning indeksi", 'Нужно: индекс любого цвета', 'Goal: the index of any color'));
tx(C, 's3.rounds[0].ask', L3("random nechaga ko'paytirilishini yozing", 'Впиши, на что умножить random', 'Type what to multiply random by'));
tx(C, 's3.rounds[0].ph', L3('son', 'число', 'number'));
tx(C, 's3.rounds[0].empty', L3("Ko'paytiruvchini yozing.", 'Впиши множитель.', 'Type the multiplier.'));
tx(C, 's3.rounds[0].msgs.whole40', L3("Bu yerga faqat ko'paytiruvchi: qolgani allaqachon bor.", 'Сюда — только множитель: остальное уже есть.', 'Only the multiplier goes here: the rest is already there.'));
tx(C, 's3.rounds[0].msgs.byHand40', M.byHand40);
tx(C, 's3.rounds[0].msgs.undefIn', M.undefIn);
tx(C, 's3.rounds[0].msgs.short40', L3("Oxirgi rang hech chiqmayapti — chiziqqa qarang.", 'Последний цвет не выпадает — посмотри на полосу.', 'The last color never comes up. Look at the strip.'));
tx(C, 's3.rounds[0].msgs.noArr40', L3("length massivda bo'ladi: oldin massiv nomi, keyin nuqta.", 'length бывает у массива: сначала имя массива, потом точка.', 'length belongs to an array: first the array’s name, then a dot.'));
tx(C, 's3.rounds[0].msgs.call', M.call);
tx(C, 's3.rounds[0].msgs.typo2', M.typo2);
tx(C, 's3.rounds[0].msgs.noProp40', M.noProp40);
tx(C, 's3.rounds[0].msgs.notNum40', M.notNum40);
tx(C, 's3.rounds[0].msgs.other', other);
tx(C, 's3.rounds[0].hints[0]', L3("Ranglar nechta? Kim buni biladi?", 'Сколько цветов? Кто это знает?', 'How many colors are there? Who knows that?'));
tx(C, 's3.rounds[0].hints[1]', L3("Massivning uzunligini qanday o'qiymiz?", 'Как прочитать длину массива?', 'How do you read an array’s length?'));
tx(C, 's3.rounds[0].example', L3('colors.length', 'colors.length', 'colors.length'));
tx(C, 's3.rounds[0].right', L3("Indeks tayyor — istalgan rang chiqadi!", 'Индекс готов — выпадает любой цвет!', 'The index is ready: any color can come up!'));
tx(C, 's3.rounds[1].goal', L3("Kerak: tasodifiy qahramonning o'zi", 'Нужно: сам случайный герой', 'Goal: the random hero themselves'));
tx(C, 's3.rounds[1].ask', L3("Tasodifiy tanlovni to'liq yozing", 'Напиши случайный выбор целиком', 'Write the whole random pick'));
tx(C, 's3.rounds[1].ph', L3('kod', 'код', 'code'));
tx(C, 's3.rounds[1].empty', L3("Butun ifodani yozing.", 'Впиши всё выражение.', 'Type the whole expression.'));
put('s3.rounds[1]', ['mathCase', 'caseF39', 'typo2', 'call', 'noProp40', 'idxOnly', 'noFloor40', 'plus1', 'undefIn', 'byHand40']);
tx(C, 's3.rounds[1].msgs.nan', M.nan40);
tx(C, 's3.rounds[1].msgs.short40', L3("Ba'zi qahramonlar hech chiqmayapti — chiziqqa qarang.", 'Некоторые герои не выпадают — посмотри на полосу.', 'Some heroes never come up. Look at the strip.'));
tx(C, 's3.rounds[1].msgs.other', other);
tx(C, 's3.rounds[1].hints[0]', L3("Oldin indeks, keyin massivdan narsa. Ikkalasi bitta qatorda bo'lsa-chi?", 'Сначала индекс, потом вещь из массива. А если это одной строкой?', 'First the index, then the item from the array. What if it’s all on one line?'));
tx(C, 's3.rounds[1].hints[1]', L3("Kvadrat qavs ichiga nima yoziladi?", 'Что пишется в квадратных скобках?', 'What goes inside the square brackets?'));
tx(C, 's3.rounds[1].example', lit3('songs[Math.floor(Math.random() * songs.length)]'));
tx(C, 's3.rounds[1].right', L3("Tasodifiy qahramon tayyor!", 'Случайный герой готов!', 'The random hero is ready!'));
tx(C, 's3.rounds[2].goal', L3("Kerak: har bosishda tasodifiy fon rangi", 'Нужно: при каждом нажатии случайный цвет фона', 'Goal: a random background color on every click'));
tx(C, 's3.rounds[2].ask', L3("Fonga nima qo'yilishini yozing", 'Впиши, что поставить в фон', 'Type what goes into the background'));
tx(C, 's3.rounds[2].ph', L3('kod', 'код', 'code'));
tx(C, 's3.rounds[2].empty', L3("Butun ifodani yozing.", 'Впиши всё выражение.', 'Type the whole expression.'));
put('s3.rounds[2]', ['mathCase', 'caseF39', 'typo2', 'call', 'noProp40', 'idxOnly', 'noFloor40', 'plus1', 'undefIn', 'byHand40', 'constOut', 'quoted40']);
tx(C, 's3.rounds[2].msgs.nan', M.nan40);
tx(C, 's3.rounds[2].msgs.short40', L3("Ba'zi ranglar hech chiqmayapti — chiziqqa qarang.", 'Некоторые цвета не выпадают — посмотри на полосу.', 'Some colors never come up. Look at the strip.'));
tx(C, 's3.rounds[2].msgs.other', other);
tx(C, 's3.rounds[2].hints[0]', L3("Ranglar qayerda? Indeksni qanday yasaymiz?", 'Где цвета? Как сделать индекс?', 'Where are the colors? How do we make the index?'));
tx(C, 's3.rounds[2].hints[1]', L3("Massivdan indeks bo'yicha qanday olamiz?", 'Как взять из массива по индексу?', 'How do you take something from an array by index?'));
tx(C, 's3.rounds[2].example', lit3('songs[Math.floor(Math.random() * songs.length)]'));
tx(C, 's3.rounds[2].right', L3("Fon har safar yangi rangda!", 'Фон каждый раз нового цвета!', 'A new background color every time!'));
tx(C, 's3.ok', L3("Rang o'yini ishlayapti!", 'Игра цветов работает!', 'The color game works!'));

// ── S4 · показ ──
tx(C, 's4.say', L3("Tasodifdan o'yin yasaymiz! Uchta misol.", 'Сделаем игры из случайности! Три примера.', 'Let’s make games from chance! Three examples.'));
tx(C, 's4.ask', L3("Sahifaga, konsolga va chiziqqa qarang", 'Смотри на страницу, консоль и полосу', 'Watch the page, the console and the strip'));
tx(C, 's4.askDone', L3("Tasodifiy element va if — mana o'yin", 'Случайный элемент и if — вот и игра', 'A random element plus if makes a game'));
tx(C, 's4.steps[0]', L3("Kim boshlaydi? Bosish — va sahifada tasodifiy ism.", 'Кто начинает? Нажатие — и на странице случайное имя.', 'Who goes first? A click, and a random name on the page.'));
tx(C, 's4.steps[1]', L3("Tosh, qaychi, qog'oz: siz tanlaysiz, Kodi tasodifan tanlaydi, if esa g'olibni aytadi.", 'Камень, ножницы, бумага: ты выбираешь, Коди выбирает случайно, а if называет победителя.', 'Rock, paper, scissors: you choose, Kodi picks at random, and if names the winner.'));
tx(C, 's4.steps[2]', L3("Oltin sandiq — o'ndan bir ehtimol.", 'Золотой сундук — шанс один из десяти.', 'The golden chest is a one-in-ten chance.'));
tx(C, 's4.steps[3]', L3("Yigirma bosishda ikki marta chiqdi.", 'За двадцать нажатий выпал дважды.', 'In twenty clicks it came up twice.'));
tx(C, 's4.help[0]', L3("Sahifada nima yozilyapti?", 'Что пишет страница?', 'What does the page say?'));
tx(C, 's4.help[1]', L3("Tasodifiy element va if — mana sizga o'yin.", 'Случайный элемент и if — вот и игра.', 'A random element plus if, and there’s your game.'));
tx(C, 's4.help[2]', L3("Hayotda: stol o'yinida kartalar dastasidan bittasini olasiz.", 'В жизни: в настольной игре тянешь карту из колоды.', 'In real life: in a board game you draw a card from the deck.'));

// ── S5 · «Rang o'yini» ──
tx(C, 's5.say', L3("Rang o'yinini yig'amiz.", 'Соберём игру цветов.', 'Let’s build the color game.'));
tx(C, 's5.goal', L3("Kerak: har bosishda massivdagi istalgan rang", 'Нужно: при каждом нажатии любой цвет из массива', 'Goal: any color from the array on every click'));
tx(C, 's5.ask', L3("Buyruq, ko'paytiruvchi va rangni yig'ing", 'Собери команду, множитель и цвет', 'Build the command, the multiplier and the color'));
tx(C, 's5.msgs.notMath', L3("Bu buyruq yaxlitlamaydi — indeks kasr bo'lib qoladi.", 'Эта команда не округляет — индекс остаётся дробным.', 'That command doesn’t round, so the index stays a fraction.'));
tx(C, 's5.msgs.caseF39', M.caseF39);
tx(C, 's5.msgs.byHand40', L3("To'rtni qo'lda yozdik: massiv o'ssa, oxirgi ranglar chiqmaydi. Massiv o'zi aytsin.", 'Четыре вписали руками: если массив вырастет, последние цвета не выпадут. Пусть массив сам скажет.', 'We typed four by hand: if the array grows, the last colors won’t come up. Let the array say it.'));
tx(C, 's5.msgs.undefIn', M.undefIn);
tx(C, 's5.msgs.idxOnly', L3("Fonga indeksning o'zi tushdi — son rang emas. Massivdan rangni oling.", 'В фон попал сам индекс — число не цвет. Возьми цвет из массива.', 'The index itself went into the background: a number isn’t a color. Take the color from the array.'));
tx(C, 's5.msgs.quoted40', M.quoted40);
tx(C, 's5.hints[0]', L3("Qaysi buyruq yaxlitlaydi, nechaga ko'paytiramiz, fonga nima qo'yamiz?", 'Какая команда округляет, на что умножаем, что ставим в фон?', 'Which command rounds, what do we multiply by, and what goes into the background?'));
tx(C, 's5.hints[1]', L3("Massiv o'sib ketsa ham ishlashi uchun nima yozamiz?", 'Что написать, чтобы работало, даже если массив вырастет?', 'What do we write so it still works if the array grows?'));
tx(C, 's5.hints[2]', L3("Indeks qutisi — i. Rangni massivdan shu indeks bo'yicha oling.", 'Коробка с индексом — i. Цвет берут из массива по этому индексу.', 'The index box is i. Take the color from the array by that index.'));
tx(C, 's5.hintLit', L3("Yonib turgan bo'lakni joyiga qo'ying.", 'Поставь подсвеченный кусочек на место.', 'Put the highlighted piece in place.'));
tx(C, 's5.example', lit3('Math.floor(Math.random() * colors.length)'));
tx(C, 's5.ok', L3("Fon har safar yangi rangda!", 'Фон каждый раз нового цвета!', 'A new background color every time!'));
tx(C, 's5.right', L3("Rang o'yini yig'ildi!", 'Игра цветов собрана!', 'The color game is built!'));

// ── S6 · найди и почини ──
tx(C, 's6.say', L3("Uchta o'yin buzilgan. Chiziq va konsolga qarang!", 'Три игры сломаны. Смотри на полосу и в консоль!', 'Three games are broken. Look at the strip and the console!'));
tx(C, 's6.ask', L3("Ishlamayotgan qatorni toping", 'Найди неверную строку', 'Find the wrong line'));
tx(C, 's6.askFix', L3("Qatorni tuzating", 'Исправь строку', 'Fix the line'));
tx(C, 's6.msgOk', L3("Bu qator to'g'ri. Chiziq va konsolga qarang: qaysi qatorda muammo?", 'Эта строка верна. Посмотри на полосу и консоль: в какой строке проблема?', 'This line is fine. Look at the strip and the console: which line has the problem?'));
tx(C, 's6.rounds[0].goal', L3("Kerak: massivdagi istalgan rang", 'Нужно: любой цвет из массива', 'Goal: any color from the array'));
tx(C, 's6.rounds[0].why', L3("Massivda indekslar noldan: bitta qo'shilsa, birinchisi yo'qoladi, oxirida bo'sh katak paydo bo'ladi.", 'У массива индексы с нуля: плюс один — и первый пропадает, а в конце появляется пустая ячейка.', 'Array indexes start at zero: add one, and the first disappears while an empty cell appears at the end.'));
tx(C, 's6.rounds[0].hint1', L3("Chiziqda kim yo'q va nima ortiqcha?", 'Кого нет на полосе и что лишнее?', 'Who’s missing from the strip, and what’s extra?'));
tx(C, 's6.rounds[0].hint2', L3("Massivning birinchi indeksi qancha?", 'Какой первый индекс у массива?', 'What’s an array’s first index?'));
tx(C, 's6.rounds[0].right', L3("Birinchi rang qaytdi, undefined yo'qoldi!", 'Первый цвет вернулся, undefined пропал!', 'The first color is back and undefined is gone!'));
tx(C, 's6.rounds[0].fixNo.minus', L3("Minus bir — endi -1 indeks chiqadi, o'rnida undefined. Ortiqcha bittani olib tashlash kerak.", 'Минус один — теперь выпадает индекс -1, а вместо него undefined. Лишний плюс один надо убрать.', 'Minus one: now index -1 comes up, and it’s undefined. The extra plus one has to go.'));
tx(C, 's6.rounds[0].fixNo.inner', L3("Bitta qavs ichiga ko'chdi — baribir uchinchi indeks chiqadi, bo'sh katak.", 'Плюс один переехал в скобки — всё равно выпадает индекс три, пустая ячейка.', 'Plus one moved inside the brackets: index three still comes up, an empty cell.'));
tx(C, 's6.rounds[1].goal', L3("Kerak: massivdagi istalgan rang", 'Нужно: любой цвет из массива', 'Goal: any color from the array'));
tx(C, 's6.rounds[1].why', L3("Indeks butun bo'lishi kerak — floor kasr qismini tashlaydi.", 'Индекс должен быть целым — floor отбрасывает дробную часть.', 'An index has to be whole: floor drops the fraction part.'));
tx(C, 's6.rounds[1].hint1', L3("Hisobda indeks qanday chiqdi?", 'Каким вышел индекс в «Расчёте»?', 'What did the index come out as in Calculation?'));
tx(C, 's6.rounds[1].hint2', L3("Kasrni qaysi buyruq butunga aylantiradi?", 'Какая команда делает из дроби целое?', 'Which command turns a fraction into a whole number?'));
tx(C, 's6.rounds[1].right', L3("Indeks butun bo'ldi — ranglar chiqyapti!", 'Индекс стал целым — цвета выпадают!', 'The index is whole now, and colors come up!'));
tx(C, 's6.rounds[1].fixNo.outer', L3("Faqat random yaxlitlandi — doim nol: bitta rang chiqadi. floor butun ifodani o'rashi kerak.", 'Округлили только random — всегда ноль: выходит один цвет. floor должен обнять всё выражение.', 'Only random was rounded, so it’s always zero: one color. floor has to wrap the whole expression.'));
tx(C, 's6.rounds[1].fixNo.ceil', L3("ceil tepaga yaxlitlaydi: indekslar bittaga suriladi — yana undefined chiqadi.", 'ceil округляет вверх: индексы сдвигаются на один — снова выходит undefined.', 'ceil rounds up: the indexes shift by one, and undefined comes out again.'));
tx(C, 's6.rounds[2].goal', L3("Kerak: massivdagi istalgan rang", 'Нужно: любой цвет из массива', 'Goal: any color from the array'));
tx(C, 's6.rounds[2].why', L3("length — xususiyat, buyruq emas: qavssiz yoziladi.", 'length — свойство, а не команда: пишется без скобок.', 'length is a property, not a command, so it has no brackets.'));
tx(C, 's6.rounds[2].hint1', L3("Qizil xabar nima deyapti?", 'Что говорит красное сообщение?', 'What does the red message say?'));
tx(C, 's6.rounds[2].hint2', L3("length dan keyin qavs kerakmi?", 'Нужны ли скобки после length?', 'Does length need brackets after it?'));
tx(C, 's6.rounds[2].right', L3("Qizil xabar yo'qoldi!", 'Красное исчезло!', 'The red message is gone!'));
tx(C, 's6.rounds[2].fixNo.cap', L3("length kichik harf bilan yoziladi: Length — boshqa so'z, undefined chiqadi.", 'length пишется с маленькой: Length — другое слово, выходит undefined.', 'length is lowercase: Length is another word, and undefined comes out.'));
tx(C, 's6.rounds[2].fixNo.size', L3("Massivda size yo'q — undefined chiqadi. Uzunlik — length.", 'У массива нет size — выходит undefined. Длина — это length.', 'An array has no size, so undefined comes out. The length is length.'));
tx(C, 's6.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
tx(C, 's6.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's6.ok', L3("Uchala o'yin ishlayapti!", 'Все три игры работают!', 'All three games work!'));

// ── S7 · своя мини-игра ──
tx(C, 's7.say', L3("Endi o'z mini-o'yiningiz — namunasiz! Kartochkani tanlang.", 'Теперь своя мини-игра — без образца! Выбери карточку.', 'Now your own mini-game, no example! Pick a card.'));
tx(C, 's7.ask', L3("Kartochkani tanlang va tanlovni yozing", 'Выбери карточку и напиши выбор', 'Pick a card and write the pick'));
tx(C, 's7.cards[0]', L3("Kim boshlaydi?", 'Кто начинает?', 'Who goes first?'));
tx(C, 's7.cards[1]', L3("Rang o'yini", 'Игра цветов', 'Color game'));
tx(C, 's7.cards[2]', L3("Bashorat", 'Предсказание', 'Fortune'));
tx(C, 's7.ph', L3('kod', 'код', 'code'));
tx(C, 's7.cardGoal[0]', L3("Kerak: bosilganda tasodifiy qahramon", 'Нужно: по нажатию случайный герой', 'Goal: a random hero on each click'));
tx(C, 's7.cardGoal[1]', L3("Kerak: bosilganda tasodifiy fon rangi", 'Нужно: по нажатию случайный цвет фона', 'Goal: a random background color on each click'));
tx(C, 's7.cardGoal[2]', L3("Kerak: bosilganda tasodifiy javob", 'Нужно: по нажатию случайный ответ', 'Goal: a random answer on each click'));
tx(C, 's7.checklist', [L3("faqat massivdagi narsalar", 'только то, что в массиве', 'only things from the array'), L3("hammasi chiqishi mumkin", 'может выпасть любое', 'any of them can come up'), L3("undefined yo'q", 'нет undefined', 'no undefined'), L3("massiv o'ssa ham ishlaydi", 'работает, даже если массив вырос', 'it still works if the array grows')]);
tx(C, 's7.msgs.empty', L3("Ifoda uchun joy bo'sh.", 'Место для выражения пустое.', 'The spot for the expression is empty.'));
tx(C, 's7.msgs.cyrJs', C.cyrJs);
tx(C, 's7.msgs.syntax8', C.syntaxC);
tx(C, 's7.msgs.other8', other);
['mathCase', 'caseF39', 'notDef7', 'call', 'noProp40', 'idxOnly', 'noFloor40', 'plus1', 'undefIn', 'quoted40'].forEach((k) => tx(C, 's7.msgs.' + k, M[k]));
tx(C, 's7.msgs.nan', M.nan40);
tx(C, 's7.msgs.constOut', L3("Har safar bir xil narsa — tasodif yo'q.", 'Каждый раз одно и то же — случайности нет.', 'The same thing every time, so there’s no chance in it.'));
tx(C, 's7.msgs.short40', L3("Ba'zi narsalar hech chiqmayapti — chiziqqa qarang.", 'Что-то никогда не выпадает — посмотри на полосу.', 'Something never comes up. Look at the strip.'));
tx(C, 's7.msgs.byHand40', L3("Massiv o'sganda ishlamay qoldi: son qo'lda yozilgan. Massiv o'zi nechtaligini aytsin.", 'Когда массив вырос, не сработало: число вписано руками. Пусть массив сам скажет, сколько в нём.', 'It broke when the array grew: the number is typed by hand. Let the array say how many it has.'));
tx(C, 's7.hints[0]', L3("Tanlov qaysi massivdan bo'ladi?", 'Из какого массива выбор?', 'Which array is the pick from?'));
tx(C, 's7.hints[1]', L3("Indeksni qanday yasaysiz va massivdan qanday olasiz?", 'Как сделаешь индекс и как возьмёшь из массива?', 'How will you make the index, and how will you take from the array?'));
tx(C, 's7.hints[2]', L3("Namunadagi massiv boshqa kartochka uchun. Formulani oling, nomni o'zgartiring.", 'Массив в образце — для другой карточки. Возьми формулу и поменяй имя.', 'The array in the example is for another card. Take the formula and change the name.'));
tx(C, 's7.example[0]', lit3('colors[Math.floor(Math.random() * colors.length)]'));
tx(C, 's7.example[1]', lit3('heroes[Math.floor(Math.random() * heroes.length)]'));
tx(C, 's7.example[2]', lit3('heroes[Math.floor(Math.random() * heroes.length)]'));
tx(C, 's7.ok', L3("Mini-o'yiningiz tayyor!", 'Твоя мини-игра готова!', 'Your mini-game is ready!'));

// ── E2 · итог ──
tx(C, 'e2.ask', L3("Hammasini birga ko'ring", 'Посмотри на всё вместе', 'See it all together'));
tx(C, 'e2.roles.pick', L3("arr[Math.floor(Math.random() * arr.length)] — istalgan element", 'arr[Math.floor(Math.random() * arr.length)] — любой элемент', 'arr[Math.floor(Math.random() * arr.length)]: any element'));
tx(C, 'e2.roles.zero', L3("bitta qo'shilmaydi — indekslar noldan", 'без плюс одного — индексы с нуля', 'no plus one: indexes start at zero'));
tx(C, 'e2.roles.len', L3("arr.length — qo'lda son emas", 'arr.length — не число руками', 'arr.length, not a number by hand'));
tx(C, 'e2.roles.chance', L3("Math.random() < 0.1 — kamdan-kam ehtimol", 'Math.random() < 0.1 — редкий шанс', 'Math.random() < 0.1: a rare chance'));
tx(C, 'e2.say.riddle', L3("Massivga ham bitta qo'shish kerak, deb o'ylagandim. Kerak emas ekan: indekslar noldan boshlanadi.", 'Я думал, у массива тоже нужен плюс один. Не нужен: индексы начинаются с нуля.', 'I thought an array needs plus one too. It doesn’t: indexes start at zero.'));
tx(C, 'e2.say.pick', L3("Massiv uzunligiga ko'paytirib, pastga yaxlitlaymiz — istalgan element chiqadi, massiv o'ssa ham.", 'Умножаем на длину массива и округляем вниз — выпадает любой элемент, даже когда массив растёт.', 'Multiply by the array’s length and round down, and any element can come up, even when the array grows.'));
tx(C, 'e2.say.own', L3("Mana sizning mini-o'yiningiz.", 'Вот твоя мини-игра.', 'Here’s your mini-game.'));
tx(C, 'e2.say.ownKodi', L3("Mana mening bashoratim.", 'А вот моё предсказание.', 'And here’s my fortune game.'));
tx(C, 'e2.say.bridge', L3("Hozircha sovg'a darrov chiqyapti. Uni darrov emas, uch soniyadan keyin ko'rsatsak-chi — sirli bo'lsin? Kompyuter kutishni biladimi? Keyingi dars — vaqt haqida!",
  'Пока приз выпадает сразу. А если показать его не сразу, а через три секунды — для интриги? Умеет ли компьютер ждать? Следующий урок — про время!',
  'Right now the prize appears at once. What if we show it not right away, but after three seconds, for suspense? Can the computer wait? Next lesson is about time!'));
