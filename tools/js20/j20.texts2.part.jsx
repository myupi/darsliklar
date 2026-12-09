// Тексты Урока 35, часть 2: S3–S7 и итог (docs/resheniya-js/urok-35/02 раздел 3; ключи Уроков 10, 12, 27–28, 34 — ссылками).
tx(C, 'cyrJs', L3("Kodda kirill harflari bor. Kod lotin harflarida yoziladi.", 'В коде русские буквы. Код пишут латиницей.', 'There are Russian letters in the code. Code is written in Latin letters.'));
tx(C, 'assignC', L3("Bitta tenglik belgisi qutiga qiymat soladi, solishtirmaydi. Bu yerda solishtirish belgisi kerak.", 'Один знак равно кладёт значение в коробку, а не сравнивает. Нужен знак сравнения.', 'A single equals sign puts a value into a box instead of comparing. You need a comparison sign.'));
tx(C, 'gtEqC', L3("Bunday belgida tenglik belgisi doim ikkinchi turadi, oldida bo'sh joy bo'lmaydi. Tugmalar qatoridan oling.", 'В таком знаке знак равно всегда стоит вторым, без пробела перед ним. Возьми его из ряда клавиш.', 'In this sign, the equals sign always comes second, with no space before it. Take it from the key row.'));
tx(C, 'caseFnC', L3("Funksiya nomi boshqa harflar bilan yozilgan — bunday funksiya yo'q.", 'Имя функции написано другими буквами — такой функции нет.', 'The function name is written with different letters, so there’s no such function.'));
tx(C, 'tableC', L3("Boshqa narsa topildi. Jadvalga qarang.", 'Нашлось не то. Посмотри на таблицу.', 'The wrong thing was found. Look at the table.'));
tx(C, 'hiddenC', L3("Boshqa sumkada tekshirib ko'rdik — noto'g'ri narsa chiqdi. Jadvalga qarang.", 'Мы проверили на другой сумке — вышло не то. Посмотри на таблицу.', 'We tried another bag, and the wrong thing came out. Look at the table.'));
tx(C, 'otherC', L3("Natija kerakli emas. Jadval va konsolga qarang.", 'Вышло не то, что нужно. Посмотри на таблицу и консоль.', 'It’s not what it should be. Look at the table and the console.'));
tx(C, 'quotedC', L3("Qo'shtirnoq ichida — shunchaki matn, funksiya emas — qizil xabar.", 'В кавычках — просто текст, а не функция — красное.', 'In quotes it’s just text, not a function, so it’s red.'));
tx(C, 'parensC', L3("Funksiya nomidan keyin qavs bor: u shu yerning o'zida chaqirildi, find esa funksiya o'rniga uning javobini oldi — qizil xabar. find funksiyani nomi bilan, qavssiz oladi.", 'После имени функции стоят скобки: она вызвалась прямо здесь, и find получил не функцию, а её ответ — красное. find берёт функцию по имени, без скобок.', 'There are brackets after the function name: it was called right here, and find got its answer instead of the function, so it’s red. find takes a function by name, without brackets.'));
tx(C, 'notFnC', L3("Bu yerga tekshiruvchi funksiya kerak, bu esa funksiya emas — qizil xabar.", 'Здесь нужна функция-проверка, а это не функция — красное.', 'This needs a check function, and that isn’t a function, so it’s red.'));
tx(C, 'syntaxC', L3("JavaScript kodni tushunmadi. Qavslarni, oddiy va figuralisini, hamda qo'shtirnoqlarni tekshiring: ular juft-juft turadi.", 'JavaScript не понял код. Проверь скобки, круглые и фигурные, и кавычки: они стоят парами.', 'JavaScript couldn’t read the code. Check the brackets, round and curly, and the quotes: they come in pairs.'));

// ── S3 · впиши ──
tx(C, 's3.say', L3("Endi navbat sizda! Bitta bo'sh joy — va find kerakli narsani topishi kerak.", 'Теперь ты! Одно пустое место — и find должен найти то, что нужно.', 'Your turn! One empty spot, and find has to find the right thing.'));
tx(C, 's3.rounds[0].goal', L3("Kerak: find kalitni topsin", 'Нужно: find находит ключ', 'Goal: find finds the key'));
tx(C, 's3.rounds[0].ask', L3("Tekshiruvchi funksiya nimani so'rashini yozing", 'Впиши, что спрашивает функция-проверка', 'Type what the check function asks'));
tx(C, 's3.rounds[0].ph', L3('savol', 'вопрос', 'question'));
tx(C, 's3.rounds[0].empty', L3('Savolni yozing.', 'Впиши вопрос.', 'Type the question.'));
tx(C, 's3.rounds[0].msgs.whole35', L3("Bu yerga faqat savol yoziladi: return va qavslar allaqachon bor.", 'Сюда — только вопрос: return и скобки уже есть.', 'Only the question goes here: return and the brackets are already there.'));
tx(C, 's3.rounds[0].msgs.assign35', L3("Bitta teng belgisi yozib qo'yadi: birinchi narsa topilib, kalitga aylanib qoldi. So'rash uchun uchta teng belgisi kerak.", 'Один знак равно записывает: первая вещь нашлась и превратилась в ключ. Чтобы спросить, нужны три знака равно.', 'A single equals sign writes: the first thing was found and turned into the key. To ask, you need three equals signs.'));
tx(C, 's3.rounds[0].msgs.noItem', L3("find narsani item qutisiga soladi. Uning nomi — item, nuqta, name.", 'find кладёт вещь в коробку item. Её имя — item, точка, name.', 'find puts the thing in the item box. Its name is item, dot, name.'));
tx(C, 's3.rounds[0].msgs.noQuote', L3("Qo'shtirnoqsiz so'z — quti nomi, bunday quti esa yo'q — qizil xabar. Matn qo'shtirnoq ichida yoziladi.", 'Слово без кавычек — имя коробки, а такой коробки нет — красное. Текст пишут в кавычках.', 'A word without quotes is a box name, and there’s no such box, so it’s red. Text goes in quotes.'));
tx(C, 's3.rounds[0].msgs.wholeObj', L3("item — narsaning o'zi, matn emas: u hech qachon «kalit» so'ziga teng bo'lmaydi. Uning nomini solishtiring.", 'item — вещь целиком, а не текст: она никогда не равна слову «ключ». Сравни её имя.', 'item is the whole thing, not text: it’s never equal to the word “key”. Compare its name.'));
tx(C, 's3.rounds[0].msgs.arrName', L3("bag — butun sumka. Tekshiruvchi funksiya bitta narsaga qaraydi — item ga.", 'bag — вся сумка. Функция-проверка смотрит на одну вещь — на item.', 'bag is the whole bag. The check function looks at one thing: item.'));
tx(C, 's3.rounds[0].msgs.alwaysTrue', L3("Har bir narsaga javob true — find birinchisini oldi.", 'Каждой вещи ответ true — find взял первую.', 'Every thing gets true, so find took the first one.'));
tx(C, 's3.rounds[0].msgs.alwaysFalse', L3("Hech kimga true yo'q — find hech narsa topmadi.", 'Никому не true — find ничего не нашёл.', 'Nobody gets true, so find found nothing.'));
tx(C, 's3.rounds[0].hints[0]', L3("find narsani qaysi qutiga soladi — va undan nimani so'rash kerak?", 'В какую коробку find кладёт вещь — и о чём её спросить?', 'Which box does find put the thing in, and what should you ask about it?'));
tx(C, 's3.rounds[0].hints[1]', L3("Narsaning nomi qayerda turadi? Uni «kalit» bilan qaysi belgi bilan solishtiramiz?", 'Где у вещи лежит имя? Каким знаком сравнить его с «ключ»?', 'Where does the thing keep its name? Which sign compares it with “key”?'));
tx(C, 's3.rounds[0].example', L3('return p.city === "Toshkent";', 'return p.city === "Москва";', 'return p.city === "London";'));
tx(C, 's3.rounds[1].goal', C.s3.rounds[0].goal);
tx(C, 's3.rounds[1].ask', L3("find ga qaysi funksiyani berishni yozing", 'Впиши, какую функцию отдать find', 'Type which function to give find'));
tx(C, 's3.rounds[1].ph', L3('funksiya', 'функция', 'function'));
tx(C, 's3.rounds[1].empty', L3('Funksiya nomini yozing.', 'Впиши имя функции.', 'Type the function name.'));
tx(C, 's3.rounds[1].msgs.otherFn', L3("Bu funksiya boshqa narsani so'raydi — boshqa narsa topildi.", 'Эта функция спрашивает о другом — нашлась другая вещь.', 'This function asks about something else, so a different thing was found.'));
tx(C, 's3.rounds[1].hints[0]', L3("forEach funksiyani qanday olgan edi — qavs bilanmi yoki qavssizmi?", 'Как forEach получал функцию — со скобками или без?', 'How did forEach get its function: with brackets or without?'));
tx(C, 's3.rounds[1].hints[1]', L3("Ikki funksiyadan qaysi biri kalit haqida so'raydi? Uni nomi bilan qanday beramiz?", 'Какая из двух функций спрашивает про ключ? Как отдать её по имени?', 'Which of the two functions asks about the key? How do you give it by name?'));
tx(C, 's3.rounds[1].example', lit3('team.find(isRich)'));
tx(C, 's3.rounds[2].goal', L3("Kerak: kalit bo'lsa — nomi, bo'lmasa — «Kalit yo'q», qizil xabarsiz", 'Нужно: ключ есть — его имя, нет — «Ключа нет», без красного', 'Goal: if there’s a key, its name; if not, “No key”, with no red message'));
tx(C, 's3.rounds[2].ask', L3("Topildimi, degan shartni yozing", 'Впиши условие «нашлось ли»', 'Type the “was it found” condition'));
tx(C, 's3.rounds[2].ph', L3('shart', 'условие', 'condition'));
tx(C, 's3.rounds[2].empty', L3('Shartni yozing.', 'Впиши условие.', 'Type the condition.'));
tx(C, 's3.rounds[2].msgs.whole35b', L3("Bu yerga faqat shart yoziladi: if va qavslar allaqachon bor.", 'Сюда — только условие: if и скобки уже есть.', 'Only the condition goes here: if and the brackets are already there.'));
tx(C, 's3.rounds[2].msgs.flip', L3("Teskarisi chiqdi: kalit bor — «Kalit yo'q» yozildi, kalit yo'q — qizil xabar.", 'Получилось наоборот: ключ есть — пишет «Ключа нет», ключа нет — красное.', 'It came out backwards: with a key it says “No key”, without one it’s red.'));
tx(C, 's3.rounds[2].msgs.readFirst', L3("Hech narsa topilmasa, res da undefined turadi, undan name ni o'qib bo'lmaydi — qizil xabar. Qutining o'zini tekshiring.", 'Когда ничего не нашлось, в res лежит undefined, и читать у него name нельзя — красное. Проверь саму коробку.', 'When nothing is found, res holds undefined, and you can’t read name from it, so it’s red. Check the box itself.'));
tx(C, 's3.rounds[2].msgs.nullCmp', L3("find topa olmasa, null emas, undefined beradi — shuning uchun shart o'tib ketdi va qizil xabar chiqdi.", 'Не найдя, find отдаёт undefined, а не null — поэтому условие прошло, и вышло красное.', 'When find finds nothing, it gives undefined, not null, so the condition passed and you got red.'));
tx(C, 's3.rounds[2].msgs.nullEq', L3("find topa olmasa, null emas, undefined beradi — bu shart hech qachon true bo'lmaydi.", 'Не найдя, find отдаёт undefined, а не null — это условие никогда не будет true.', 'When find finds nothing, it gives undefined, not null, so this condition is never true.'));
tx(C, 's3.rounds[2].msgs.isTrue', L3("find true emas, narsani beradi — shart har doim false.", 'find отдаёт вещь, а не true — условие всегда false.', 'find gives back a thing, not true, so the condition is always false.'));
tx(C, 's3.rounds[2].hints[0]', L3("Kalit yo'q bo'lsa, res da nima turadi?", 'Что лежит в res, когда ключа нет?', 'What’s in res when there’s no key?'));
tx(C, 's3.rounds[2].hints[1]', L3("res da nimadir borligini qaysi shart bilan so'raymiz?", 'Каким условием спросить, что в res что-то есть?', 'Which condition asks whether res holds something?'));
tx(C, 's3.rounds[2].example', lit3('if (hero) { … }'));
tx(C, 's3.rounds[0].right', L3("Savol to'g'ri!", 'Вопрос задан верно!', 'The question works!'));
tx(C, 's3.rounds[1].right', L3("Funksiya nomi bilan — qavssiz!", 'По имени, без скобок!', 'By name, no brackets!'));
tx(C, 's3.ok', L3("find qidiradi, siz esa topildimi-yo'qmi, tekshirasiz!", 'find ищет, а ты проверяешь, нашлось ли!', 'find searches, and you check whether it found anything!'));

// ── S4 · показ: find против самодельного поиска (П5) ──
tx(C, 's4.say', L3("O'zimiz yozgan qidiruv bilan find ni solishtiramiz.", 'Сравним самодельный поиск и find.', 'Let’s compare a homemade search with find.'));
tx(C, 's4.ask', L3("Kim kimni topganiga qarang", 'Смотри, кого кто нашёл', 'See who found whom'));
tx(C, 's4.askDone', L3("find birinchi true da to'xtaydi", 'find встаёт на первом true', 'find stops at the first true'));
tx(C, 's4.steps[0]', L3("forEach oxirigacha yurdi: qilichni topdi-yu, to'xtamadi. Oxirgi mos narsa — qalqon — birinchisining ustidan yozildi.", 'forEach дошёл до конца: нашёл меч — и не остановился. Последняя подходящая вещь, щит, записалась поверх первой.', 'forEach went all the way to the end: it found the sword and didn’t stop. The last match, the shield, was written over the first.'));
tx(C, 's4.steps[1]', L3("find birinchisini topdi va shu zahoti to'xtadi. Kod ham qisqaroq.", 'find нашёл первую и сразу остановился. И код короче.', 'find found the first one and stopped right away. And the code is shorter.'));
tx(C, 's4.steps[2]', L3("Sonlar massivida item — sonning o'zi. find yuzdan katta birinchi sonni topdi.", 'В массиве чисел item — само число. find нашёл первое число больше ста.', 'In an array of numbers, item is the number itself. find found the first number bigger than a hundred.'));
tx(C, 's4.help[0]', L3("forEach kimni topdi, find kimni topdi — solishtiring.", 'Сравни, кого нашёл forEach и кого нашёл find.', 'Compare who forEach found and who find found.'));
tx(C, 's4.help[1]', L3("forEach oxirigacha yuradi va qutining ustidan yozadi, find esa birinchi true da to'xtaydi.", 'forEach идёт до конца и перезаписывает коробку, а find останавливается на первом true.', 'forEach goes to the end and overwrites the box; find stops at the first true.'));
tx(C, 's4.help[2]', L3("Hayotda: avtobusda birinchi bo'sh joyni qidirasiz — birinchisiga o'tirasiz, salon oxirigacha bormaysiz.", 'В жизни: ищешь первое свободное место в автобусе — садишься на первое, а не идёшь до конца салона.', 'In real life: you look for the first free seat on the bus. You sit in the first one and don’t walk to the back.'));

// ── S5 · «Kirish» ──
tx(C, 's5.say', L3("Kirish tugmasini yig'amiz: ism yozilsa, o'yinchi topilsin.", 'Соберём кнопку входа: напечатали имя — игрок нашёлся.', 'Let’s build the login button: type a name and the player is found.'));
tx(C, 's5.goal', L3("Kerak: ism yozib «Kirish» bosilsa — salom, bunday o'yinchi bo'lmasa — «Topilmadi»", 'Нужно: напечатал имя и нажал «Войти» — привет, такого игрока нет — «Не найден»', 'Goal: type a name and press “Enter”: a greeting, or “Not found” if there’s no such player'));
tx(C, 's5.ask', L3("Ism bo'yicha kirishni yig'ing", 'Собери вход по имени', 'Build the login by name'));
tx(C, 's5.msgs.byHand35', L3("Ism qo'lda yozilgan — nima yozilsa ham, faqat bitta o'yinchi topiladi. Maydondagi qiymat bilan solishtiring.", 'Имя записано руками — что ни напечатай, найдётся один и тот же игрок. Сравнивай с value поля.', 'The name is typed in by hand, so whatever you type, the same player is found. Compare with the field’s value.'));
tx(C, 's5.msgs.wholeObj', L3("p — o'yinchining o'zi, u hech qachon maydondagi matnga teng bo'lmaydi. Uning nomini solishtiring.", 'p — игрок целиком, он никогда не равен тексту из поля. Сравни его имя.', 'p is the whole player, never equal to the text in the field. Compare their name.'));
tx(C, 's5.msgs.assign35b', L3("Bitta teng belgisi: birinchi o'yinchi yozilgan ismni olib qo'yadi — va har doim o'sha topiladi.", 'Один знак равно: первый игрок получит напечатанное имя — и найдётся всегда он.', 'One equals sign: the first player gets the typed name, and they’re always the one found.'));
tx(C, 's5.msgs.arrName', L3("team — butun jamoa, unda name yo'q. Bitta o'yinchiga qarang — p ga.", 'team — вся команда, у неё нет name. Смотри на одного — на p.', 'team is the whole team; it has no name. Look at one player: p.'));
tx(C, 's5.msgs.parens', L3("Qavs bilan funksiya darrov, o'yinchisiz chaqiriladi — bosganda qizil xabar chiqadi.", 'Со скобками функция вызовется сразу, без игрока, — при нажатии будет красное.', 'With brackets the function is called at once, with no player, so pressing the button gives red.'));
tx(C, 's5.msgs.quoted', C.quotedC);
tx(C, 's5.msgs.notFn', L3("p faqat same funksiyasi ichida yashaydi — bu yerda bunday quti yo'q.", 'p живёт только внутри функции same — здесь такой коробки нет.', 'p only lives inside the same function; there’s no such box here.'));
tx(C, 's5.hints[0]', L3("Funksiya har bir o'yinchidan nimani so'raydi — va find ga nima beriladi?", 'О чём функция спрашивает каждого игрока — и что отдать find?', 'What does the function ask each player, and what goes to find?'));
tx(C, 's5.hints[1]', L3("Har qanday yozilgan ism ishlashi uchun o'yinchi nomini nima bilan solishtiramiz? Funksiyani find ga qanday beramiz?", 'С чем сравнить имя игрока, чтобы работало любое напечатанное имя? Как отдать функцию find?', 'What do you compare the player’s name with so any typed name works? How do you give find the function?'));
tx(C, 's5.example', lit3('function isMine(c) { return c.owner === ownerInp.value; }\ncars.find(isMine)'));
tx(C, 's5.hintLit', L3("Yonib turgan bo'lakni joyiga qo'ying.", 'Поставь подсвеченный кусочек на место.', 'Put the highlighted piece in its place.'));
tx(C, 's5.ok', L3("Kirish ishlayapti — istalgan ism uchun!", 'Вход работает — для любого имени!', 'The login works for any name!'));
tx(C, 's5.right', L3("Kirish yig'ildi!", 'Вход собран!', 'The login is built!'));

// ── S6 · найди и почини ──
tx(C, 's6.say', L3("Uchta qidiruv buzilgan. Tekshiruv jadvali va konsolga qarang!", 'Три поиска сломаны. Смотри в «Проверку» и консоль!', 'Three searches are broken. Look at the Check table and the console!'));
tx(C, 's6.ask', L3("Ishlamayotgan qatorni toping", 'Найди неверную строку', 'Find the wrong line'));
tx(C, 's6.askFix', L3("Qatorni tuzating", 'Исправь строку', 'Fix the line'));
tx(C, 's6.rounds[0].goal', L3("Kerak: kalit topilsin", 'Нужно: ключ находится', 'Goal: the key is found'));
tx(C, 's6.rounds[0].fixNo.log', L3("Konsolda true chiqdi, lekin find javob olmadi: console.log ko'rsatadi, return esa qaytaradi.", 'В консоли появился true, но find ответа не получил: console.log показывает, а return отдаёт.', 'true showed up in the console, but find got no answer: console.log shows, return gives back.'));
tx(C, 's6.rounds[0].fixNo.assign', L3("Birinchi narsa kalitga aylanib qoldi — find aynan uni topdi.", 'Первая вещь превратилась в ключ — find её и нашёл.', 'The first thing turned into the key, and that’s what find found.'));
tx(C, 's6.rounds[0].msgOk', L3("Bu qator to'g'ri. Jadvaldagi javoblarga qarang: funksiya find ga nima deyapti?", 'Эта строка верна. Посмотри на ответы в таблице: что функция говорит find?', 'This line is fine. Look at the answers in the table: what does the function tell find?'));
tx(C, 's6.rounds[0].why', L3("return bo'lmasa, funksiya javob bermaydi — undefined. find uchun bu «yo'q»: hech kim mos kelmadi.", 'Без return функция не отвечает — undefined. Для find это «нет»: никто не подошёл.', 'Without return the function doesn’t answer: undefined. To find that means “no”: nobody fit.'));
tx(C, 's6.rounds[0].hint1', L3("Funksiya find ga nima javob beryapti — jadvaldagi javobga qarang.", 'Что функция отвечает find — посмотри ответ в таблице.', 'What does the function answer find? Look at the answer in the table.'));
tx(C, 's6.rounds[0].hint2', L3("Funksiya javobini qaysi so'z qaytaradi?", 'Какое слово отдаёт ответ функции?', 'Which word gives back the function’s answer?'));
tx(C, 's6.rounds[0].right', L3("Javob keldi!", 'Ответ пошёл!', 'The answer is coming!'));
tx(C, 's6.rounds[1].goal', C.s6.rounds[0].goal);
tx(C, 's6.rounds[1].fixNo.quoted', L3("Qo'shtirnoq ichida matn — yana qizil xabar.", 'В кавычках текст — снова красное.', 'Text in quotes, red again.'));
tx(C, 's6.rounds[1].fixNo.direct', L3("Funksiyadan bir marta butun sumka haqida so'raldi — javob false, narsa emas.", 'Функцию спросили один раз про всю сумку — ответ false, а не вещь.', 'The function was asked once about the whole bag: the answer is false, not a thing.'));
tx(C, 's6.rounds[1].msgOk', L3("Bu qator to'g'ri.", 'Эта строка верна.', 'This line is fine.'));
tx(C, 's6.rounds[1].msgOk2', L3("Qizil xabar shu yerda, lekin sababi funksiya narsasiz chaqirilgan joyda.", 'Красное здесь, но причина там, где функцию вызвали без вещи.', 'The red is here, but the cause is where the function was called without a thing.'));
tx(C, 's6.rounds[1].why', L3("Qavs bilan funksiya darrov, narsasiz chaqiriladi. find ga funksiyaning o'zi kerak — nomi bilan.", 'Со скобками функция вызывается сразу, без вещи. find нужна сама функция — по имени.', 'With brackets the function is called at once, without a thing. find needs the function itself, by name.'));
tx(C, 's6.rounds[1].hint1', L3("Qizil xabar funksiya ichida — lekin u qayerda chaqirilgan?", 'Красное в функции — но где её вызвали?', 'The red is inside the function, but where was it called?'));
tx(C, 's6.rounds[1].hint2', L3("Funksiya qanday beriladi — qavs bilanmi yoki qavssizmi?", 'Как отдают функцию — со скобками или без?', 'How is a function handed over: with brackets or without?'));
tx(C, 's6.rounds[1].right', L3("Qavs ketdi!", 'Скобки ушли!', 'The brackets are gone!'));
tx(C, 's6.rounds[2].goal', L3("Kerak: kalit bo'lsa — nomi, bo'lmasa — qizil xabar yo'q", 'Нужно: ключ есть — его имя, нет — без красного', 'Goal: if there’s a key, its name; if not, no red message'));
tx(C, 's6.rounds[2].fixNo.stillRead', L3("Shartning o'zi ham undefined dan name ni o'qiyapti — yana qizil xabar.", 'Само условие тоже читает name у undefined — снова красное.', 'The condition itself reads name from undefined too, red again.'));
tx(C, 's6.rounds[2].fixNo.null', L3("find topa olmasa, null emas, undefined beradi — shart o'tib ketdi, qizil xabar qoldi.", 'Не найдя, find отдаёт undefined, а не null — условие прошло, красное осталось.', 'When find finds nothing, it gives undefined, not null; the condition passed and the red stayed.'));
tx(C, 's6.rounds[2].msgOk', C.s6.rounds[0].msgOk);
tx(C, 's6.rounds[2].why', L3("Topa olmasa, find undefined beradi. Oldin qutini tekshiring, keyin nomini o'qing.", 'Не найдя, find отдаёт undefined. Сначала проверь коробку, потом читай имя.', 'When it finds nothing, find gives undefined. Check the box first, then read the name.'));
tx(C, 's6.rounds[2].hint1', L3("Kalit yo'q bo'lsa, res da nima turadi?", 'Что лежит в res, когда ключа нет?', 'What’s in res when there’s no key?'));
tx(C, 's6.rounds[2].hint2', L3("Oldin qutini qanday tekshiramiz?", 'Как сначала проверить коробку?', 'How do you check the box first?'));
tx(C, 's6.rounds[2].right', L3("Qizil xabarsiz!", 'Без красного!', 'No red!'));
tx(C, 's6.hint3Line', L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.'));
tx(C, 's6.hint3', L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.'));
tx(C, 's6.ok', L3("Uchala qidiruv yana topyapti!", 'Все три поиска снова находят!', 'All three searches find again!'));

// ── S7 · свой поиск ──
tx(C, 's7.say', L3("Endi o'z qidiruvingiz — namunasiz! Kartochkani tanlang: find kartochkadagi narsani topishi kerak.", 'Твой поиск — без образца! Выбери карточку: find должен находить ровно то, что на ней.', 'Your own search, no example! Pick a card: find has to find exactly what’s on it.'));
tx(C, 's7.ask', L3("Kartochkani tanlang va qidiruvni yozing", 'Выбери карточку и напиши поиск', 'Pick a card and write the search'));
tx(C, 's7.cards[0]', L3("Do'kon", 'Магазин', 'Shop'));
tx(C, 's7.cards[1]', L3('Musobaqa', 'Соревнование', 'Contest'));
tx(C, 's7.cards[2]', L3("Do'stlar", 'Друзья', 'Friends'));
tx(C, 's7.ph[0]', L3('tekshiruv', 'проверка', 'check'));
tx(C, 's7.ph[1]', L3('qidiruv', 'поиск', 'search'));
tx(C, 's7.cardGoal[0]', L3("Kerak: puling yetadigan birinchi narsa — #out da nomi, bo'lmasa «Pul yetmaydi»", 'Нужно: первая вещь, на которую хватает денег, — её имя в #out, иначе «Денег не хватает»', 'Goal: the first thing you can afford, its name in #out, otherwise “Not enough money”'));
tx(C, 's7.cardGoal[1]', L3("Kerak: kamida yuz ochko to'plagan birinchi o'yinchi — «G'olib: …», bo'lmasa «Hali g'olib yo'q»", 'Нужно: первый игрок, у которого хотя бы сто очков, — «Победитель: …», иначе «Победителя пока нет»', 'Goal: the first player with at least a hundred points, “Winner: …”, otherwise “No winner yet”'));
tx(C, 's7.cardGoal[2]', L3("Kerak: yozilgan ismdagi do'st — #out da shahri, bo'lmasa «Bunday do'st yo'q»", 'Нужно: друг с напечатанным именем — его город в #out, иначе «Такого друга нет»', 'Goal: the friend with the typed name, their city in #out, otherwise “No such friend”'));
tx(C, "s7.checklist", [L3("return bilan tekshiruvchi funksiya bor", 'есть функция-проверка с return', 'there’s a check function with return'), L3("qidiruv — find bilan", 'поиск — через find', 'the search uses find'), L3("kartochkadagi narsa topiladi, bo'lmasa — zaxira matn", 'находится то, что на карточке, а если нет — запасной текст', 'what’s on the card is found, or else the backup text'), L3("ikkinchi tekshiruvda ham", 'и при второй проверке тоже', 'on the second check too')]);
tx(C, 's7.msgs.empty1', L3("Tekshiruvchi funksiya uchun joy bo'sh.", 'Место для функции-проверки пустое.', 'The spot for the check function is empty.'));
tx(C, 's7.msgs.empty2', L3("Qidiruv qatori uchun joy bo'sh.", 'Место для строки поиска пустое.', 'The spot for the search line is empty.'));
tx(C, 's7.msgs.noFind', L3("Bu darsda shunday qidiramiz: massiv, nuqta, find va tekshiruvchi funksiya.", 'В этом уроке ищем так: массив, точка, find и функция-проверка.', 'In this lesson we search like this: array, dot, find and the check function.'));
tx(C, 's7.msgs.noReturn35', L3("Tekshiruvchi funksiyada return yo'q — u javob bermaydi, find esa hech narsa topmaydi.", 'У функции-проверки нет return — она не отвечает, и find ничего не найдёт.', 'The check function has no return, so it doesn’t answer and find finds nothing.'));
tx(C, 's7.msgs.parens7', L3("Funksiya nomidan keyin qavs bor: u darrov, narsasiz chaqirildi — qizil xabar. find funksiyani nomi bilan, qavssiz oladi.", 'После имени функции скобки: она вызвалась сразу, без вещи, — красное. find берёт функцию по имени, без скобок.', 'There are brackets after the function name: it was called at once, without a thing, so it’s red. find takes a function by name, without brackets.'));
tx(C, 's7.msgs.assign35', L3("Massivdagi narsa o'zgarib qoldi: shartda bitta teng belgisi yozib qo'yadi. So'rash uchun solishtirish kerak.", 'Вещь в массиве изменилась: один знак равно в условии записывает. Чтобы спросить, нужно сравнение.', 'A thing in the array changed: one equals sign in the condition writes. To ask, you need a comparison.'));
tx(C, 's7.msgs.alwaysFirst', L3("Birinchi narsa topildi, kartochkaga esa boshqasi kerak: funksiya birinchi narsadayoq true dedi.", 'Нашлась первая вещь, а по карточке нужна другая: функция сказала true уже на первой.', 'The first thing was found, but the card needs another: the function said true on the very first one.'));
tx(C, 's7.msgs.none35', L3("Hech kim mos kelmadi, mosi esa bor — funksiya nimani so'rayotganini tekshiring.", 'Никто не подошёл, а подходящий есть — проверь, о чём спрашивает функция.', 'Nobody fit, but there is a match. Check what the function asks.'));
tx(C, 's7.msgs.byHand35b', L3("Ma'lumotlarni almashtirdik — noto'g'ri chiqdi: son yoki ism kodga qo'lda yozilgan. Qutidagi qiymat bilan solishtiring.", 'Мы поменяли данные — вышло не то: число или имя вписано в код руками. Сравнивай со значением коробки.', 'We changed the data and it came out wrong: a number or name is typed into the code by hand. Compare with the value in the box.'));
tx(C, 's7.msgs.edge35', L3("Roppa-rosa yuz — bu ham «kamida yuz».", 'Ровно сто — это тоже «хотя бы сто».', 'Exactly a hundred also counts as “at least a hundred”.'));
tx(C, 's7.msgs.other8', L3("Natija kartochkadagidek emas. To'rtta «tayyor» shartini birma-bir tekshiring.", 'Получилось не как на карточке. Проверь четыре условия «готово» по одному.', 'The result doesn’t match the card. Check the four “done” conditions one by one.'));
tx(C, 's7.hints[0]', L3("Nimani topish kerak — va funksiya bitta narsadan buni qanday so'raydi?", 'Что нужно найти — и как функция спросит об этом одну вещь?', 'What do you need to find, and how will the function ask one thing about it?'));
tx(C, 's7.hints[1]', L3("Funksiya nima qaytaradi? Uni find ga qanday beramiz va topilganni qayerga qo'yamiz?", 'Что функция возвращает? Как отдать её find и куда положить находку?', 'What does the function return? How do you give it to find, and where do you put what it finds?'));
tx(C, 's7.hints[2]', L3("Namuna boshqa kartochka uchun yozilgan. Undan o'z kartochkangizga kerakli qismini oling.", 'Образец — для другой карточки. Возьми из него то, что нужно твоей.', 'The example is for a different card. Take from it what yours needs.'));
tx(C, 's7.ok', L3("Qidiruvingiz aynan keraklisini topyapti!", 'Твой поиск находит ровно то, что нужно!', 'Your search finds exactly what’s needed!'));

// ── E1 · итог ──
tx(C, 'e1.ask', L3("Hammasini birga ko'ring", 'Посмотри на всё вместе', 'See it all together'));
tx(C, 'e1.roles.check', L3("tekshiruvchi funksiya: return item.price < 50 — javob true yoki false", 'функция-проверка: return item.price < 50 — ответ true или false', 'check function: return item.price < 50, answer true or false'));
tx(C, 'e1.roles.find', L3("shop.find(cheap) — true degan birinchi narsa; funksiya qavssiz", 'shop.find(cheap) — первая вещь с ответом true; функция без скобок', 'shop.find(cheap): the first thing that got true; function without brackets'));
tx(C, 'e1.roles.stop', L3("find tartib bilan so'raydi va birinchi true da to'xtaydi", 'find спрашивает по порядку и останавливается на первом true', 'find asks in order and stops at the first true'));
tx(C, 'e1.roles.none', L3("hech kim mos kelmasa — undefined; tekshiring: if (res)", 'никто не подошёл — undefined; проверяй: if (res)', 'nobody fits: undefined; check with if (res)'));
tx(C, 'e1.say.riddle', L3("Shoshilibman: find faqat birinchi narsaga qaraydi, deb o'ylagandim. Aslida u tartib bilan so'rab, birinchi true da to'xtagan — olma shunchaki boshida turgan ekan.",
  'Я поспешил: решил, что find смотрит только первую вещь. А он спрашивал по порядку и остановился на первом true — просто яблоко стояло первым.',
  'I was too quick: I decided find only looks at the first thing. Really it asked in order and stopped at the first true; the apple just happened to be first.'));
tx(C, 'e1.say.check', L3("Tekshiruvchi funksiya bitta narsaga true yoki false deb javob beradi.", 'Функция-проверка отвечает про одну вещь: true или false.', 'The check function answers about one thing: true or false.'));
tx(C, 'e1.say.find', L3("find bu funksiyani nomi bilan, qavssiz oladi va true degan birinchi narsani beradi.", 'find берёт эту функцию по имени, без скобок, и отдаёт первую вещь с ответом true.', 'find takes that function by name, without brackets, and gives back the first thing that got true.'));
tx(C, 'e1.say.stop', L3("U tartib bilan so'raydi va birinchi true da to'xtaydi — qolganlardan so'ramaydi.", 'Он спрашивает по порядку и останавливается на первом true — остальных не спрашивает.', 'It asks in order and stops at the first true, without asking the rest.'));
tx(C, 'e1.say.none', L3("Hech kim mos kelmasa — undefined. Shuning uchun oldin if bilan tekshiramiz, keyin o'qiymiz.", 'Никто не подошёл — undefined. Поэтому сначала проверяем через if, потом читаем.', 'If nobody fits, it’s undefined. So we check with if first, then read.'));
tx(C, 'e1.say.own', L3("Mana sizning qidiruvingiz: funksiya so'raydi, find esa topadi.", 'Вот твой поиск: функция спрашивает, find находит.', 'Here’s your search: the function asks, and find finds.'));
tx(C, 'e1.say.ownKodi', L3("Mana mening qidiruvim: puling yetadigan birinchi narsa topildi.", 'А вот мой поиск: нашлась первая вещь, на которую хватает денег.', 'And here’s my search: it found the first thing you can afford.'));
tx(C, 'e1.say.bridge', L3("find bitta narsani topadi — birinchi mosini. Lekin lavkada arzon narsalar ko'p bo'lsa-chi? Yoki jamoada boy o'yinchilar bir nechta bo'lsa-chi? Mos kelganlarning hammasini qanday yig'ib olamiz? Javobi — keyingi darsda!",
  'find находит одну вещь — первую подходящую. А если дешёвых вещей в лавке много? Или богатых игроков в команде несколько? Как собрать все подходящие? Ответ — в следующем уроке!',
  'find finds one thing: the first match. But what if the shop has lots of cheap things? Or the team has several rich players? How do we collect all the ones that match? The answer is in the next lesson!'));
