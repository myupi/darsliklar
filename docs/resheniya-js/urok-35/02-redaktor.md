Редактор узбекского · Область: Урок 35 JS «Поиск: find» (`lessons/javascript/20q1-poisk-i-filtraciya.jsx`, n: 20, часть k: 1), шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к черновику методиста v1 (`docs/resheniya-js/urok-35/01-metodist.md`) **с его «Поправками» П1–П8** (они заменяют указанные места черновика). Написано в основной сессии без агентов (решение заказчика 07.12.2026), поэтому кратко: ключи, которых нет ниже, — как в черновике.

**Прочитано:** `urok-35/01` целиком; `urok-34/02` (разделы 3–5), `urok-34/03`; решения прошлых уроков по ссылкам черновика.

## 1. Ответы на вопросы методиста

1. **Термин** — «tekshiruvchi funksiya» / «функция-проверка» / “check function”: естественно. «ya'ni» в уроке один раз — S1 запуск 1, на «tekshiruvchi funksiya».
2. **«javob»** — да, по решению Урока 15 это ответ функции; «javob true» — ответ функции-проверки, не спорит. Про то, что отдаёт сам `find`, «javob» не говорим: «find narsani beradi / topilganni qaytaradi».
3. **Глагол** — «topadi» (результат), «qidiradi» — процесс; в таблице «topildi» и «so'ralmadi» (Урок 12).
4. **`OUT`** — п. 3, блок OUT. Вещи в коде — на языке урока.
5. **META** «35-dars. Qidiruv: find» — годится. **`UI.next` Урока 36** — «Mosini ajratib olamiz: filter» / «Фильтрация: filter» / “Filtering: filter”. «Saralash» не беру: в обиходе это и «сортировка», а сортировку курс не учит.
6. **Мост E1** — «Mos kelganlarning hammasini qanday yig'ib olamiz?» — естественно. Концовку «Keyingi darsda ko'ramiz!» меняю: она стоит в мосте Урока 33. Беру «Javobi — keyingi darsda!».
7. **Вторая фраза H2** «Bo'ladi — buning uchun find buyrug'i bor.» — естественна, не повторяет Уроки 32–34. Конец H2 «Taxmin qiling!» был в Уроке 33 — меняю на «Qani, topib ko'ring: konsolda nima chiqadi?».

## 2. Замечания (неправда на части ввода, расхождения)

1. **S3 R2 `parens`** — «вызвалась без вещи: item пуст». На `isKey(bag[1])` вещь есть, а красное другое («true is not a function»). Текст общий: «funksiya shu yerning o'zida chaqirildi, find esa funksiya o'rniga uning javobini oldi — qizil xato».
2. **S7 `parens`** — имя функции пишет ученик: текст без имени (как `called34`).
3. **S7 `noReturn35`** до запуска отвергло бы `const ok = item => item.price <= coins` в ¤1. Условие: в ¤1 нет `return` **и** во всём коде нет `=>`.
4. **S7 `alwaysFirst`** «функция всем отвечает true» — неправда, если она ответила true первой вещи, но не всем. Текст: «funksiya birinchi narsadayoq true dedi».
5. **S3 R3 `flip`** — добавить `res == undefined` и `res === null`? Нет: `res === null` при отсутствии даёт false → else → «Kalit yo'q», а при наличии тоже false → «Kalit yo'q». Это не «наоборот» — свой ключ `nullEq`: «find topa olmasa, null emas, undefined beradi — shart hech qachon true bo'lmaydi». `res == undefined` — к `flip`.
6. **S3 R1 `noQuote`** — срабатывает на любое слово без кавычек после `===`, которое даёт ReferenceError; слово не называем («qo'shtirnoqsiz so'z — quti nomi»).
7. **S1 `riddle`** — «H2» не звучит; и не «o'tgan safar»: H2 был только что. «Hozirgina olma boshida turgan edi».
8. **S1 (П4)** — «find, как forEach, вызывает функцию для каждого» неправда: `find` останавливается. Фраза: «find ham forEach kabi funksiyani elementlar uchun navbatma-navbat chaqiradi» + «farqi — javobni tinglaydi va birinchi true da to'xtaydi» (это и есть разгадка, поэтому в S1 вторую часть — только после запуска 2).
9. **S6 R2 `msgOk2`** — красное на строке 2 правда только для `isKey()` без аргумента (R2 так и задан). Годится.
10. **S2 R2 вывод объекта** — в консоли Chrome `{name: 'olma', price: 5}` с одинарными кавычками; мини-консоль рисовать так же (как в Уроке 22).
11. **«chaqiruv»** не используем; столбец таблицы — `UI.callNo` «Nechanchi marta» (34/03 п. 4.5).
12. **Голос знаков:** `<` «kichik», `>` «katta», `>=` «kamida», `===` «teng»; «uchta teng belgisi» — словами.

## 3. Тексты

### META, UI, OUT
```
META.lessonTitle → L3("35-dars. Qidiruv: find", 'Урок 35. Поиск: find', 'Lesson 35. Search: find')
UI.next → L3("Mosini ajratib olamiz: filter", 'Фильтрация: filter', 'Filtering: filter')
UI.checkTable → L3("Tekshiruv", 'Проверка', 'Check')
UI.callNo — Урок 34 ("Nechanchi marta")
UI.itemCol → L3("Element", 'Элемент', 'Element')
UI.ansCol → L3("Javob", 'Ответ', 'Answer')
UI.found → L3("topildi", 'найдено', 'found')
UI.unchecked — Урок 12 ("so'ralmadi")
UI.truthy — Урок 12 ("true kabi")
OUT.items → uz: olma, qalqon, kalit, qilich, non · ru: яблоко, щит, ключ, меч, хлеб · en: apple, shield, key, sword, bread
OUT.names → Madina/Маша/Mia, Vali/Ваня/Ben, Sardor/Саша/Sam, Ali/Аня/Amy (скрытые — Урок 33 `OUT.hidden4`)
OUT.enter → L3("Kirish", 'Войти', 'Enter')
OUT.namePh — Урок 28 ("Ism")
OUT.hello → L3("Salom, {n}!", 'Привет, {n}!', 'Hi, {n}!')   // {n} — имя из массива, печатно
OUT.notFound → L3("Topilmadi", 'Не найден', 'Not found')
OUT.noKey → L3("Kalit yo'q", 'Ключа нет', 'No key')
OUT.foundPre → L3("Topildi: ", 'Найдено: ', 'Found: ')
OUT.search → L3("Qidirish", 'Искать', 'Search')
OUT.noMoney → L3("Pul yetmaydi", 'Денег не хватает', 'Not enough money')
OUT.winnerPre → L3("G'olib: ", 'Победитель: ', 'Winner: ')
OUT.noWinner → L3("Hali g'olib yo'q", 'Победителя пока нет', 'No winner yet')
OUT.noFriend → L3("Bunday do'st yo'q", 'Такого друга нет', 'No such friend')
```

### H2
```
C.h2.say[0] → L3("Massivdan to'g'ridan-to'g'ri «menga mos keladiganini topib ber» deb so'rasa bo'ladimi? Bo'ladi — buning uchun find buyrug'i bor. Menga lavkadagi arzon narsalar kerak. find buyrug'iga tekshiruvchi funksiyani berdim: u narx ellikdan kichikmi, deb so'raydi. Qani, topib ko'ring: konsolda nima chiqadi?",
 'А можно ли прямо попросить массив: «найди мне тот, что подходит»? Можно — для этого есть find. Мне нужны дешёвые вещи из лавки. Я отдал find функцию-проверку: она спрашивает, меньше ли цена пятидесяти. Ну-ка, угадай: что выведет консоль?',
 'Can we just ask the array: “find me the one that fits”? We can: that’s what find is for. I need the cheap things from the shop. I gave find a check function: it asks whether the price is less than fifty. Go on, guess: what will the console show?')
C.h2.right → L3("Topdingiz: faqat olma.", 'Верно: только яблоко.', 'Right: just the apple.')
C.h2.wrong → L3("Konsolda bitta narsa chiqdi — olma.", 'В консоли одна вещь — яблоко.', 'The console shows one thing: the apple.')
C.h2.say[1] → L3("Faqat olma! Kalit ham arzon-ku. Demak, find faqat birinchi narsaga qaraydi — qolganlarini tekshirmaydi ham. Shunday-a?",
 'Только яблоко! А ключ ведь тоже дешёвый. Значит, find смотрит только первую вещь — остальные даже не проверяет. Так ведь?',
 'Just the apple! But the key is cheap too. So find only looks at the first thing; it doesn’t even check the rest. Right?')
C.h2.askDone → L3("Topishmoq: find faqat birinchi narsaga qaraydimi?", 'Загадка: find смотрит только первую вещь?', 'Riddle: does find only look at the first thing?')
```

### S1 — показ
```
C.s1.say → L3("Keling, find ichkarisiga qaraymiz. Tekshiruv jadvali va Xotirani kuzating.", 'Заглянем внутрь find. Следи за таблицей «Проверка» и «Памятью».', 'Let’s look inside find. Watch the Check table and Memory.')
C.s1.steps[0] → L3("Bu tekshiruvchi funksiya, ya'ni javobi son emas, true yoki false bo'lgan funksiya. Shart nima desa, return o'shani qaytaradi: olma ellikdan arzon — true, qalqon qimmat — false.",
 'Это функция-проверка — так называют функцию, которая отвечает не числом, а true или false. Что скажет условие, то return и вернёт: яблоко дешевле пятидесяти — true, щит дорогой — false.',
 'This is a check function: a function whose answer isn’t a number but true or false. Whatever the condition says, return gives back: the apple costs less than fifty, true; the shield is expensive, false.')
C.s1.steps[1] → L3("find ham forEach kabi funksiyani elementlar uchun navbatma-navbat chaqiradi va elementni parametrga soladi. Birinchi qalqon: javob false. find keyingisiga o'tdi.",
 'find, как и forEach, вызывает функцию для элементов по очереди и кладёт элемент в параметр. Первый — щит: ответ false. find пошёл к следующему.',
 'Like forEach, find calls the function for the elements one by one and puts the element in the parameter. First the shield: the answer is false. find moved on to the next one.')
C.s1.riddle → L3("Ana gap qayerda ekan! find faqat birinchisiga qaramadi: qalqondan boshladi, false eshitdi — keyingisiga o'tdi. Olmada true eshitib, to'xtadi. Kalitdan hatto so'ramadi ham. Hozirgina olma boshida turgan edi — shuning uchun find darrov to'xtagan.",
 'Вот оно что! find смотрел не только первую: начал со щита, услышал false — пошёл дальше. На яблоке услышал true и остановился. Ключ он даже не спросил. А только что яблоко стояло первым — поэтому find сразу и остановился.',
 'So that’s it! find didn’t only look at the first one: it started with the shield, heard false, and moved on. At the apple it heard true and stopped. It didn’t even ask the key. Just now the apple was first, so find stopped right away.')
C.s1.steps[2] → L3("Topilgan narsa butunligicha res qutisiga o'tdi — nomi ham, narxi ham.", 'Найденная вещь целиком перешла в коробку res — с именем и ценой.', 'The thing it found moved into the res box whole, with its name and price.')
C.s1.steps[3] → L3("Endi bepul narsani qidiramiz. Hech kim true demadi — find undefined qaytaradi. Bu xato emas, shunchaki «topilmadi».",
 'Теперь ищем бесплатную вещь. Никто не сказал true — find вернул undefined. Это не ошибка, просто «не найдено».',
 'Now we look for a free thing. Nobody said true, so find gave back undefined. That’s not an error, just “not found”.')
C.s1.help[0] → L3("Tekshiruv jadvaliga qarang: birinchi yashil qator qayerda?", 'Посмотри в «Проверку»: где первая зелёная строка?', 'Look at the Check table: where is the first green row?')
C.s1.help[1] → L3("find har bir narsani navbat bilan tekshiruvchi funksiyaga beradi va birinchi true javobida to'xtaydi. Hech kim true demasa — undefined.", 'find по очереди отдаёт каждую вещь функции-проверке и останавливается на первом ответе true. Никто не сказал true — undefined.', 'find hands each thing to the check function in turn and stops at the first true answer. If nobody says true, it’s undefined.')
C.s1.help[2] → L3("Hayotda: sinfda kimda quvvatlagich borligini so'rab chiqasiz. Birinchi «ha» degan beradi — qolganlardan endi so'ramaysiz.", 'В жизни: спрашиваешь в классе, у кого есть зарядка. Первый, кто сказал «да», её даёт — остальных уже не спрашиваешь.', 'In real life: you ask around the class who has a charger. The first one who says “yes” gives it to you, and you stop asking the rest.')
```
Слово «xato» здесь — не про ответ ученика, а «это не ошибка» про undefined; допустимо (как в Уроке 16 про `undefined`). Если правило «xato в речи нет» строгое — заменить «Bu xato emas» на «Qizil xabar yo'q».
→ **Беру строгий вариант:** `C.s1.steps[3]` uz «… find undefined qaytaradi. Qizil xabar yo'q — shunchaki «topilmadi».» / ru «… find вернул undefined. Красного нет — просто «не найдено».» / en “… find gave back undefined. No red message, just “not found”.”

### S2 — что выведет консоль
```
C.s2.say → L3("Endi siz oldindan ayting: find nima beradi?", 'Теперь скажи заранее: что отдаст find?', 'Now you tell me first: what will find give back?')
C.s2.ask → L3("Konsol nima chiqarishini tanlang", 'Выбери, что выведет консоль', 'Pick what the console will show')
C.s2.rounds[0].no.all → L3("find bitta narsa beradi — true degan birinchisini.", 'find отдаёт одну вещь — первую, о которой услышал true.', 'find gives back one thing: the first one it heard true about.')
C.s2.rounds[0].no.firstEl → L3("Non false dedi — find keyingisiga o'tdi.", 'Хлеб ответил false — find пошёл дальше.', 'The bread said false, so find moved on.')
C.s2.rounds[0].no.ans → L3("find funksiyaning javobini emas, narsaning o'zini beradi.", 'find отдаёт саму вещь, а не ответ функции.', 'find gives back the thing itself, not the function’s answer.')
C.s2.rounds[0].hints[0] → L3("find qaysi narsadan boshlaydi va qachon to'xtaydi?", 'С какой вещи find начинает и когда останавливается?', 'Which thing does find start with, and when does it stop?')
C.s2.rounds[0].hints[1] → L3("Kim birinchi bo'lib true deydi?", 'Кто первым ответит true?', 'Who will be the first to say true?')
C.s2.rounds[0].twin.why → L3("Bu safar mosi uchinchi o'rinda turibdi — find unga yetib borib to'xtadi.", 'В этот раз подходящая стоит третьей — find дошёл до неё и остановился.', 'This time the match is third, and find went as far as it and stopped.')
C.s2.rounds[1].no.ans → L3("true — funksiyaning javobi. find esa true eshitgan narsasining o'zini beradi.", 'true — это ответ функции. А find отдаёт саму вещь, о которой услышал true.', 'true is the function’s answer. find gives back the thing it heard true about.')
C.s2.rounds[1].no.nameOnly → L3("find narsani butunligicha beradi. Faqat nomi kerak bo'lsa, res.name deb yoziladi.", 'find отдаёт вещь целиком. Только имя — это уже res.name.', 'find gives back the whole thing. Just the name would be res.name.')
C.s2.rounds[1].no.idx → L3("find narsaning o'rnini emas, o'zini beradi.", 'find отдаёт саму вещь, а не её место.', 'find gives back the thing itself, not its place.')
C.s2.rounds[1].why → L3("Narsa butunligicha qutiga o'tdi — nomi ham, narxi ham.", 'Вещь целиком перешла в коробку — с именем и ценой.', 'The whole thing moved into the box, name and price.')
C.s2.rounds[1].twin.why → L3("Sonlar massivida element — sonning o'zi. find yuzdan katta birinchi sonni berdi.", 'В массиве чисел элемент — само число. find отдал первое число больше ста.', 'In an array of numbers, the element is the number itself. find gave back the first number bigger than a hundred.')
C.s2.rounds[2].no.ansF → L3("false deb funksiya javob bergan. find esa hech narsa topmadi — undefined.", 'false отвечала функция. А сам find ничего не нашёл — undefined.', 'The function answered false. find itself found nothing: undefined.')
C.s2.rounds[2].no.err → L3("Qizil xabar yo'q: «topilmadi» — bu xato emas.", 'Красного нет: «не найдено» — это не ошибка.', 'No red message: “not found” isn’t an error.')
C.s2.rounds[2].no.last → L3("Qalqon sakson turadi — yuzdan arzon, javob false.", 'Щит стоит восемьдесят — дешевле ста, ответ false.', 'The shield costs eighty, less than a hundred, so the answer is false.')
C.s2.rounds[2].twin.why → L3("res qutisida undefined turibdi — shuning uchun tenglik true chiqdi.", 'В коробке res лежит undefined — поэтому сравнение вышло true.', 'The res box holds undefined, so the comparison came out true.')
C.s2.twinNo → L3("Tekshiruv jadvali va Xotiraga qarang.", 'Посмотри в «Проверку» и «Память».', 'Look at the Check table and Memory.')
C.s2.hint3 — Урок 29 (C.s2.hint3)
C.s2.ok → L3("Endi find nima berishini oldindan bilasiz!", 'Теперь ты заранее знаешь, что отдаст find!', 'Now you know in advance what find will give back!')
```
`C.s2.rounds[2].no.err` uz «bu xato emas» → по строгому правилу: «Qizil xabar yo'q: «topilmadi» degani buzilish emas.» / ru и en без изменений.

### S3 — Fill
```
C.s3.say → L3("Endi navbat sizda! Bitta bo'sh joy — va find kerakli narsani topishi kerak.", 'Теперь ты! Одно пустое место — и find должен найти то, что нужно.', 'Your turn! One empty spot, and find has to find the right thing.')
// R1
C.s3.rounds[0].goal → L3("Kerak: find kalitni topsin", 'Нужно: find находит ключ', 'Goal: find finds the key')
C.s3.rounds[0].ask → L3("Tekshiruvchi funksiya nimani so'rashini yozing", 'Впиши, что спрашивает функция-проверка', 'Type what the check function asks')
C.s3.rounds[0].msgs.whole35 → L3("Bu yerga faqat savol yoziladi: return va qavslar allaqachon bor.", 'Сюда — только вопрос: return и скобки уже есть.', 'Only the question goes here: return and the brackets are already there.')
C.s3.rounds[0].msgs.assign35 → L3("Bitta teng belgisi yozib qo'yadi: birinchi narsa topilib, kalitga aylanib qoldi. So'rash uchun uchta teng belgisi kerak.", 'Один знак равно записывает: первая вещь нашлась и превратилась в ключ. Чтобы спросить, нужны три знака равно.', 'A single equals sign writes: the first thing was found and turned into the key. To ask, you need three equals signs.')
C.s3.rounds[0].msgs.gtEq — Урок 12
C.s3.rounds[0].msgs.noItem → L3("find narsani item qutisiga soladi. Uning nomi — item, nuqta, name.", 'find кладёт вещь в коробку item. Её имя — item, точка, name.', 'find puts the thing in the item box. Its name is item, dot, name.')
C.s3.rounds[0].msgs.noQuote → L3("Qo'shtirnoqsiz so'z — quti nomi, bunday quti esa yo'q — qizil xabar. Matn qo'shtirnoq ichida yoziladi.", 'Слово без кавычек — имя коробки, а такой коробки нет — красное. Текст пишут в кавычках.', 'A word without quotes is a box name, and there’s no such box, so it’s red. Text goes in quotes.')
C.s3.rounds[0].msgs.wholeObj → L3("item — narsaning o'zi, matn emas: u hech qachon «kalit» so'ziga teng bo'lmaydi. Uning nomini solishtiring.", 'item — вещь целиком, а не текст: она никогда не равна слову «ключ». Сравни её имя.', 'item is the whole thing, not text: it’s never equal to the word “key”. Compare its name.')
C.s3.rounds[0].msgs.arrName → L3("bag — butun sumka. Tekshiruvchi funksiya bitta narsaga qaraydi — item ga.", 'bag — вся сумка. Функция-проверка смотрит на одну вещь — на item.', 'bag is the whole bag. The check function looks at one thing: item.')
C.s3.rounds[0].msgs.alwaysTrue → L3("Har bir narsaga javob true — find birinchisini oldi.", 'Каждой вещи ответ true — find взял первую.', 'Every thing gets true, so find took the first one.')
C.s3.rounds[0].msgs.alwaysFalse → L3("Hech kimga true yo'q — find hech narsa topmadi.", 'Никому не true — find ничего не нашёл.', 'Nobody gets true, so find found nothing.')
C.s3.rounds[0].msgs.table35 → L3("Boshqa narsa topildi. Jadvalga qarang.", 'Нашлось не то. Посмотри на таблицу.', 'The wrong thing was found. Look at the table.')
C.s3.rounds[0].msgs.hidden35 → L3("Boshqa sumkada tekshirib ko'rdik — noto'g'ri narsa chiqdi. Jadvalga qarang.", 'Мы проверили на другой сумке — вышло не то. Посмотри на таблицу.', 'We tried another bag, and the wrong thing came out. Look at the table.')
C.s3.rounds[0].hints[0] → L3("find narsani qaysi qutiga soladi — va undan nimani so'rash kerak?", 'В какую коробку find кладёт вещь — и о чём её спросить?', 'Which box does find put the thing in, and what should you ask about it?')
C.s3.rounds[0].hints[1] → L3("Narsaning nomi qayerda turadi? Uni «kalit» bilan qaysi belgi bilan solishtiramiz?", 'Где у вещи лежит имя? Каким знаком сравнить его с «ключ»?', 'Where does the thing keep its name? Which sign compares it with “key”?')
C.s3.rounds[0].hint3 → образец `return p.city === "Toshkent";` (ru «Москва», en “London”)
// R2
C.s3.rounds[1].goal → = C.s3.rounds[0].goal
C.s3.rounds[1].ask → L3("find ga qaysi funksiyani berishni yozing", 'Впиши, какую функцию отдать find', 'Type which function to give find')
C.s3.rounds[1].msgs.parens → L3("Funksiya nomidan keyin qavs bor: u shu yerning o'zida chaqirildi, find esa funksiya o'rniga uning javobini oldi — qizil xabar. find funksiyani nomi bilan, qavssiz oladi.", 'После имени функции стоят скобки: она вызвалась прямо здесь, и find получил не функцию, а её ответ — красное. find берёт функцию по имени, без скобок.', 'There are brackets after the function name: it was called right here, and find got its answer instead of the function, so it’s red. find takes a function by name, without brackets.')
C.s3.rounds[1].msgs.quoted → L3("Qo'shtirnoq ichida — shunchaki matn, funksiya emas — qizil xabar.", 'В кавычках — просто текст, а не функция — красное.', 'In quotes it’s just text, not a function, so it’s red.')
C.s3.rounds[1].msgs.caseFn → = Урок 34 caseFn34
C.s3.rounds[1].msgs.otherFn → L3("Bu funksiya boshqa narsani so'raydi — boshqa narsa topildi.", 'Эта функция спрашивает о другом — нашлась другая вещь.', 'This function asks about something else, so a different thing was found.')
C.s3.rounds[1].msgs.notFn → L3("Bu yerga tekshiruvchi funksiya kerak, bu esa funksiya emas — qizil xabar.", 'Здесь нужна функция-проверка, а это не функция — красное.', 'This needs a check function, and that isn’t a function, so it’s red.')
C.s3.rounds[1].hints[0] → L3("forEach funksiyani qanday olgan edi — qavs bilanmi yoki qavssizmi?", 'Как forEach получал функцию — со скобками или без?', 'How did forEach get its function: with brackets or without?')
C.s3.rounds[1].hints[1] → L3("Ikki funksiyadan qaysi biri kalit haqida so'raydi? Uni nomi bilan qanday beramiz?", 'Какая из двух функций спрашивает про ключ? Как отдать её по имени?', 'Which of the two functions asks about the key? How do you give it by name?')
C.s3.rounds[1].hint3 → образец `team.find(isRich)`
// R3
C.s3.rounds[2].goal → L3("Kerak: kalit bo'lsa — nomi, bo'lmasa — «Kalit yo'q», qizil xabarsiz", 'Нужно: ключ есть — его имя, нет — «Ключа нет», без красного', 'Goal: if there’s a key, its name; if not, “No key”, with no red message')
C.s3.rounds[2].ask → L3("Topildimi, degan shartni yozing", 'Впиши условие «нашлось ли»', 'Type the “was it found” condition')
C.s3.rounds[2].msgs.whole35b → L3("Bu yerga faqat shart yoziladi: if va qavslar allaqachon bor.", 'Сюда — только условие: if и скобки уже есть.', 'Only the condition goes here: if and the brackets are already there.')
C.s3.rounds[2].msgs.assign — Урок 10
C.s3.rounds[2].msgs.flip → L3("Teskarisi chiqdi: kalit bor — «Kalit yo'q» yozildi, kalit yo'q — qizil xabar.", 'Получилось наоборот: ключ есть — пишет «Ключа нет», ключа нет — красное.', 'It came out backwards: with a key it says “No key”, without one it’s red.')
C.s3.rounds[2].msgs.readFirst → L3("Hech narsa topilmasa, res da undefined turadi, undan name ni o'qib bo'lmaydi — qizil xabar. Qutining o'zini tekshiring.", 'Когда ничего не нашлось, в res лежит undefined, и читать у него name нельзя — красное. Проверь саму коробку.', 'When nothing is found, res holds undefined, and you can’t read name from it, so it’s red. Check the box itself.')
C.s3.rounds[2].msgs.nullCmp → L3("find topa olmasa, null emas, undefined beradi — shuning uchun shart o'tib ketdi va qizil xabar chiqdi.", 'Не найдя, find отдаёт undefined, а не null — поэтому условие прошло, и вышло красное.', 'When find finds nothing, it gives undefined, not null, so the condition passed and you got red.')
C.s3.rounds[2].msgs.nullEq → L3("find topa olmasa, null emas, undefined beradi — bu shart hech qachon true bo'lmaydi.", 'Не найдя, find отдаёт undefined, а не null — это условие никогда не будет true.', 'When find finds nothing, it gives undefined, not null, so this condition is never true.')
C.s3.rounds[2].msgs.isTrue → L3("find true emas, narsani beradi — shart har doim false.", 'find отдаёт вещь, а не true — условие всегда false.', 'find gives back a thing, not true, so the condition is always false.')
C.s3.rounds[2].msgs.table35 → = C.s3.rounds[0].msgs.table35
C.s3.rounds[2].hints[0] → L3("Kalit yo'q bo'lsa, res da nima turadi?", 'Что лежит в res, когда ключа нет?', 'What’s in res when there’s no key?')
C.s3.rounds[2].hints[1] → L3("res da nimadir borligini qaysi shart bilan so'raymiz?", 'Каким условием спросить, что в res что-то есть?', 'Which condition asks whether res holds something?')
C.s3.rounds[2].hint3 → образец `if (hero) { … }`
C.s3.ok → L3("find qidiradi, siz esa topildimi-yo'qmi, tekshirasiz!", 'find ищет, а ты проверяешь, нашлось ли!', 'find searches, and you check whether it found anything!')
```

### S4 — показ
```
C.s4.say → L3("O'zimiz yozgan qidiruv bilan find ni solishtiramiz.", 'Сравним самодельный поиск и find.', 'Let’s compare a homemade search with find.')
C.s4.steps[0] → L3("forEach oxirigacha yurdi: qilichni topdi-yu, to'xtamadi. Oxirgi mos narsa — qalqon — birinchisining ustidan yozildi.", 'forEach дошёл до конца: нашёл меч — и не остановился. Последняя подходящая вещь, щит, записалась поверх первой.', 'forEach went all the way to the end: it found the sword and didn’t stop. The last match, the shield, was written over the first.')
C.s4.steps[1] → L3("find birinchisini topdi va shu zahoti to'xtadi. Kod ham qisqaroq.", 'find нашёл первую и сразу остановился. И код короче.', 'find found the first one and stopped right away. And the code is shorter.')
C.s4.steps[2] → L3("Sonlar massivida item — sonning o'zi. find yuzdan katta birinchi sonni topdi.", 'В массиве чисел item — само число. find нашёл первое число больше ста.', 'In an array of numbers, item is the number itself. find found the first number bigger than a hundred.')
C.s4.help[0] → L3("forEach kimni topdi, find kimni topdi — solishtiring.", 'Сравни, кого нашёл forEach и кого нашёл find.', 'Compare who forEach found and who find found.')
C.s4.help[1] → L3("forEach oxirigacha yuradi va qutining ustidan yozadi, find esa birinchi true da to'xtaydi.", 'forEach идёт до конца и перезаписывает коробку, а find останавливается на первом true.', 'forEach goes to the end and overwrites the box; find stops at the first true.')
C.s4.help[2] → L3("Hayotda: avtobusda birinchi bo'sh joyni qidirasiz — birinchisiga o'tirasiz, salon oxirigacha bormaysiz.", 'В жизни: ищешь первое свободное место в автобусе — садишься на первое, а не идёшь до конца салона.', 'In real life: you look for the first free seat on the bus. You sit in the first one and don’t walk to the back.')
```

### S5 — сборка «Kirish»
```
C.s5.say → L3("Kirish tugmasini yig'amiz: ism yozilsa, o'yinchi topilsin.", 'Соберём кнопку входа: напечатали имя — игрок нашёлся.', 'Let’s build the login button: type a name and the player is found.')
C.s5.goal → L3("Kerak: ism yozib «Kirish» bosilsa — salom, bunday o'yinchi bo'lmasa — «Topilmadi»", 'Нужно: напечатал имя и нажал «Войти» — привет, такого игрока нет — «Не найден»', 'Goal: type a name and press “Enter”: a greeting, or “Not found” if there’s no such player')
C.s5.ask → L3("Ism bo'yicha kirishni yig'ing", 'Собери вход по имени', 'Build the login by name')
C.s5.msgs.byHand35 → L3("Ism qo'lda yozilgan — nima yozilsa ham, faqat bitta o'yinchi topiladi. Maydonning value si bilan solishtiring.", 'Имя записано руками — что ни напечатай, найдётся один и тот же игрок. Сравнивай с value поля.', 'The name is typed in by hand, so whatever you type, the same player is found. Compare with the field’s value.')
C.s5.msgs.wholeObj → L3("p — o'yinchining o'zi, u hech qachon maydondagi matnga teng bo'lmaydi. Uning nomini solishtiring.", 'p — игрок целиком, он никогда не равен тексту из поля. Сравни его имя.', 'p is the whole player, never equal to the text in the field. Compare their name.')
C.s5.msgs.assign35b → L3("Bitta teng belgisi: birinchi o'yinchi yozilgan ismni olib qo'yadi — va har doim o'sha topiladi.", 'Один знак равно: первый игрок получит напечатанное имя — и найдётся всегда он.', 'One equals sign: the first player gets the typed name, and they’re always the one found.')
C.s5.msgs.arrName → L3("team — butun jamoa, unda name yo'q. Bitta o'yinchiga qarang — p ga.", 'team — вся команда, у неё нет name. Смотри на одного — на p.', 'team is the whole team; it has no name. Look at one player: p.')
C.s5.msgs.parens → L3("Qavs bilan funksiya darrov, o'yinchisiz chaqiriladi — bosganda qizil xabar chiqadi.", 'Со скобками функция вызовется сразу, без игрока, — при нажатии будет красное.', 'With brackets the function is called at once, with no player, so pressing the button gives red.')
C.s5.msgs.quoted → = C.s3.rounds[1].msgs.quoted
C.s5.msgs.notFn → L3("p faqat same funksiyasi ichida yashaydi — bu yerda bunday quti yo'q.", 'p живёт только внутри функции same — здесь такой коробки нет.', 'p only lives inside the same function; there’s no such box here.')
C.s5.hints[0] → L3("Funksiya har bir o'yinchidan nimani so'raydi — va find ga nima beriladi?", 'О чём функция спрашивает каждого игрока — и что отдать find?', 'What does the function ask each player, and what goes to find?')
C.s5.hints[1] → L3("Har qanday yozilgan ism ishlashi uchun o'yinchi nomini nima bilan solishtiramiz? Funksiyani find ga qanday beramiz?", 'С чем сравнить имя игрока, чтобы работало любое напечатанное имя? Как отдать функцию find?', 'What do you compare the player’s name with so any typed name works? How do you give find the function?')
C.s5.hint3 → образец `function isMine(c) { return c.owner === ownerInp.value; }` / `cars.find(isMine)`
C.s5.hintLit — Урок 28
C.s5.ok → L3("Kirish ishlayapti — istalgan ism uchun!", 'Вход работает — для любого имени!', 'The login works for any name!')
```

### S6 — найди и почини
```
C.s6.say → L3("Uchta qidiruv buzilgan. Tekshiruv jadvali va konsolga qarang!", 'Три поиска сломаны. Смотри в «Проверку» и консоль!', 'Three searches are broken. Look at the Check table and the console!')
// R1
C.s6.rounds[0].goal → L3("Kerak: kalit topilsin", 'Нужно: ключ находится', 'Goal: the key is found')
C.s6.rounds[0].fixNo.log → L3("Konsolda true chiqdi, lekin find javob olmadi: console.log ko'rsatadi, return esa qaytaradi.", 'В консоли появился true, но find ответа не получил: console.log показывает, а return отдаёт.', 'true showed up in the console, but find got no answer: console.log shows, return gives back.')
C.s6.rounds[0].fixNo.assign → L3("Birinchi narsa kalitga aylanib qoldi — find aynan uni topdi.", 'Первая вещь превратилась в ключ — find её и нашёл.', 'The first thing turned into the key, and that’s what find found.')
C.s6.rounds[0].msgOk → L3("Bu qator to'g'ri. Jadvaldagi javoblarga qarang: funksiya find ga nima deyapti?", 'Эта строка верна. Посмотри на ответы в таблице: что функция говорит find?', 'This line is fine. Look at the answers in the table: what does the function tell find?')
C.s6.rounds[0].why → L3("return bo'lmasa, funksiya javob bermaydi — undefined. find uchun bu «yo'q»: hech kim mos kelmadi.", 'Без return функция не отвечает — undefined. Для find это «нет»: никто не подошёл.', 'Without return the function doesn’t answer: undefined. To find that means “no”: nobody fit.')
// R2
C.s6.rounds[1].fixNo.quoted → L3("Qo'shtirnoq ichida matn — yana qizil xabar.", 'В кавычках текст — снова красное.', 'Text in quotes, red again.')
C.s6.rounds[1].fixNo.direct → L3("Funksiyadan bir marta butun sumka haqida so'raldi — javob false, narsa emas.", 'Функцию спросили один раз про всю сумку — ответ false, а не вещь.', 'The function was asked once about the whole bag: the answer is false, not a thing.')
C.s6.rounds[1].msgOk2 → L3("Qizil xabar shu yerda, lekin sababi funksiya narsasiz chaqirilgan joyda.", 'Красное здесь, но причина там, где функцию вызвали без вещи.', 'The red is here, but the cause is where the function was called without a thing.')
C.s6.rounds[1].why → L3("Qavs bilan funksiya darrov, narsasiz chaqiriladi. find ga funksiyaning o'zi kerak — nomi bilan.", 'Со скобками функция вызывается сразу, без вещи. find нужна сама функция — по имени.', 'With brackets the function is called at once, without a thing. find needs the function itself, by name.')
// R3
C.s6.rounds[2].goal → L3("Kerak: kalit bo'lsa — nomi, bo'lmasa — qizil xabar yo'q", 'Нужно: ключ есть — его имя, нет — без красного', 'Goal: if there’s a key, its name; if not, no red message')
C.s6.rounds[2].fixNo.stillRead → L3("Shartning o'zi ham undefined dan name ni o'qiyapti — yana qizil xabar.", 'Само условие тоже читает name у undefined — снова красное.', 'The condition itself reads name from undefined too, red again.')
C.s6.rounds[2].fixNo.null → L3("find topa olmasa, null emas, undefined beradi — shart o'tib ketdi, qizil xabar qoldi.", 'Не найдя, find отдаёт undefined, а не null — условие прошло, красное осталось.', 'When find finds nothing, it gives undefined, not null; the condition passed and the red stayed.')
C.s6.rounds[2].why → L3("Topa olmasa, find undefined beradi. Oldin qutini tekshiring, keyin nomini o'qing.", 'Не найдя, find отдаёт undefined. Сначала проверь коробку, потом читай имя.', 'When it finds nothing, find gives undefined. Check the box first, then read the name.')
C.s6.hints → R1: L3("Funksiya find ga nima javob beryapti — jadvaldagi javobga qarang.", 'Что функция отвечает find — посмотри ответ в таблице.', 'What does the function answer find? Look at the answer in the table.') / L3("Funksiya javobini qaysi so'z qaytaradi?", 'Какое слово отдаёт ответ функции?', 'Which word gives back the function’s answer?')
            R2: L3("Qizil xabar funksiya ichida — lekin u qayerda chaqirilgan?", 'Красное в функции — но где её вызвали?', 'The red is inside the function, but where was it called?') / L3("Funksiya qanday beriladi — qavs bilanmi yoki qavssizmi?", 'Как отдают функцию — со скобками или без?', 'How is a function handed over: with brackets or without?')
            R3: L3("Kalit yo'q bo'lsa, res da nima turadi?", 'Что лежит в res, когда ключа нет?', 'What’s in res when there’s no key?') / L3("Oldin qutini qanday tekshiramiz?", 'Как сначала проверить коробку?', 'How do you check the box first?')
C.s6.hint3Line, C.s6.hint3 — Урок 25
C.s6.ok → L3("Uchala qidiruv yana topyapti!", 'Все три поиска снова находят!', 'All three searches find again!')
```

### S7 — свой поиск
```
C.s7.say → L3("Endi o'z qidiruvingiz — namunasiz! Kartochkani tanlang: find kartochkadagi narsani topishi kerak.", 'Твой поиск — без образца! Выбери карточку: find должен находить ровно то, что на ней.', 'Your own search, no example! Pick a card: find has to find exactly what’s on it.')
C.s7.cards → «Do'kon» / «Магазин» / “Shop”; «Musobaqa» / «Соревнование» / “Contest”; «Do'stlar» / «Друзья» / “Friends”
C.s7.cardGoal[0] → L3("Kerak: puling yetadigan birinchi narsa — #out da nomi, bo'lmasa «Pul yetmaydi»", 'Нужно: первая вещь, на которую хватает денег, — её имя в #out, иначе «Денег не хватает»', 'Goal: the first thing you can afford, its name in #out, otherwise “Not enough money”')
C.s7.cardGoal[1] → L3("Kerak: kamida yuz ochko to'plagan birinchi o'yinchi — «G'olib: …», bo'lmasa «Hali g'olib yo'q»", 'Нужно: первый игрок, у которого хотя бы сто очков, — «Победитель: …», иначе «Победителя пока нет»', 'Goal: the first player with at least a hundred points, “Winner: …”, otherwise “No winner yet”')
C.s7.cardGoal[2] → L3("Kerak: yozilgan ismdagi do'st — #out da shahri, bo'lmasa «Bunday do'st yo'q»", 'Нужно: друг с напечатанным именем — его город в #out, иначе «Такого друга нет»', 'Goal: the friend with the typed name, their city in #out, otherwise “No such friend”')
C.s7.check → ☐ L3("return bilan tekshiruvchi funksiya bor", 'есть функция-проверка с return', 'there’s a check function with return') · ☐ L3("qidiruv — find bilan", 'поиск — через find', 'the search uses find') · ☐ L3("kartochkadagi narsa topiladi, bo'lmasa — zaxira matn", 'находится то, что на карточке, а если нет — запасной текст', 'what’s on the card is found, or else the backup text') · ☐ L3("ikkinchi tekshiruvda ham", 'и при второй проверке тоже', 'on the second check too')
C.s7.msgs.empty1 → L3("Tekshiruvchi funksiya uchun joy bo'sh.", 'Место для функции-проверки пустое.', 'The spot for the check function is empty.')
C.s7.msgs.empty2 → L3("Qidiruv qatori uchun joy bo'sh.", 'Место для строки поиска пустое.', 'The spot for the search line is empty.')
C.s7.msgs.noFind → L3("Bu darsda shunday qidiramiz: massiv, nuqta, find va tekshiruvchi funksiya.", 'В этом уроке ищем так: массив, точка, find и функция-проверка.', 'In this lesson we search like this: array, dot, find and the check function.')
C.s7.msgs.noReturn35 → L3("Tekshiruvchi funksiyada return yo'q — u javob bermaydi, find esa hech narsa topmaydi.", 'У функции-проверки нет return — она не отвечает, и find ничего не найдёт.', 'The check function has no return, so it doesn’t answer and find finds nothing.')
C.s7.msgs.syntax8, name27, other8 — Урок 27
C.s7.msgs.notFn → L3("find funksiya o'rniga boshqa narsa oldi — qizil xabar.", 'find получил не функцию — красное.', 'find got something that isn’t a function, so it’s red.')
C.s7.msgs.parens7 → L3("Funksiya nomidan keyin qavs bor: u darrov, narsasiz chaqirildi — qizil xabar. find funksiyani nomi bilan, qavssiz oladi.", 'После имени функции скобки: она вызвалась сразу, без вещи, — красное. find берёт функцию по имени, без скобок.', 'There are brackets after the function name: it was called at once, without a thing, so it’s red. find takes a function by name, without brackets.')
C.s7.msgs.assign35 → L3("Massivdagi narsa o'zgarib qoldi: shartda bitta teng belgisi yozib qo'yadi. So'rash uchun solishtirish kerak.", 'Вещь в массиве изменилась: один знак равно в условии записывает. Чтобы спросить, нужно сравнение.', 'A thing in the array changed: one equals sign in the condition writes. To ask, you need a comparison.')
C.s7.msgs.alwaysFirst → L3("Birinchi narsa topildi, kartochkaga esa boshqasi kerak: funksiya birinchi narsadayoq true dedi.", 'Нашлась первая вещь, а по карточке нужна другая: функция сказала true уже на первой.', 'The first thing was found, but the card needs another: the function said true on the very first one.')
C.s7.msgs.none35 → L3("Hech kim mos kelmadi, mosi esa bor — funksiya nimani so'rayotganini tekshiring.", 'Никто не подошёл, а подходящий есть — проверь, о чём спрашивает функция.', 'Nobody fit, but there is a match. Check what the function asks.')
C.s7.msgs.table35 → = C.s3.rounds[0].msgs.table35
C.s7.msgs.byHand35b → L3("Ma'lumotlarni almashtirdik — noto'g'ri chiqdi: son yoki ism kodga qo'lda yozilgan. Qutidagi qiymat bilan solishtiring.", 'Мы поменяли данные — вышло не то: число или имя вписано в код руками. Сравнивай со значением коробки.', 'We changed the data and it came out wrong: a number or name is typed into the code by hand. Compare with the value in the box.')
C.s7.msgs.edge35 → L3("Roppa-rosa yuz — bu ham «kamida yuz».", 'Ровно сто — это тоже «хотя бы сто».', 'Exactly a hundred also counts as “at least a hundred”.')
C.s7.msgs.hidden35 → = C.s3.rounds[0].msgs.hidden35
C.s7.hints[0] → L3("Nimani topish kerak — va funksiya bitta narsadan buni qanday so'raydi?", 'Что нужно найти — и как функция спросит об этом одну вещь?', 'What do you need to find, and how will the function ask one thing about it?')
C.s7.hints[1] → L3("Funksiya nima qaytaradi? Uni find ga qanday beramiz va topilganni qayerga qo'yamiz?", 'Что функция возвращает? Как отдать её find и куда положить находку?', 'What does the function return? How do you give it to find, and where do you put what it finds?')
C.s7.hints[2] — Урок 28; образец — другая карточка
C.s7.ok → L3("Qidiruvingiz aynan keraklisini topyapti!", 'Твой поиск находит ровно то, что нужно!', 'Your search finds exactly what’s needed!')
```

### E1 — итог
```
C.e1.eyebrow — Урок 28
C.e1.roles.check → L3("tekshiruvchi funksiya: return item.price < 50 — javob true yoki false", 'функция-проверка: return item.price < 50 — ответ true или false', 'check function: return item.price < 50, answer true or false')
C.e1.roles.find → L3("shop.find(cheap) — true degan birinchi narsa; funksiya qavssiz", 'shop.find(cheap) — первая вещь с ответом true; функция без скобок', 'shop.find(cheap): the first thing that got true; function without brackets')
C.e1.roles.stop → L3("find tartib bilan so'raydi va birinchi true da to'xtaydi", 'find спрашивает по порядку и останавливается на первом true', 'find asks in order and stops at the first true')
C.e1.roles.none → L3("hech kim mos kelmasa — undefined; tekshiring: if (res)", 'никто не подошёл — undefined; проверяй: if (res)', 'nobody fits: undefined; check with if (res)')
C.e1.say.riddle → L3("Shoshilibman: find faqat birinchi narsaga qaraydi, deb o'ylagandim. Aslida u tartib bilan so'rab, birinchi true da to'xtagan — olma shunchaki boshida turgan ekan.",
 'Я поспешил: решил, что find смотрит только первую вещь. А он спрашивал по порядку и остановился на первом true — просто яблоко стояло первым.',
 'I was too quick: I decided find only looks at the first thing. Really it asked in order and stopped at the first true; the apple just happened to be first.')
C.e1.say.check → L3("Tekshiruvchi funksiya bitta narsaga true yoki false deb javob beradi.", 'Функция-проверка отвечает про одну вещь: true или false.', 'The check function answers about one thing: true or false.')
C.e1.say.find → L3("find bu funksiyani nomi bilan, qavssiz oladi va true degan birinchi narsani beradi.", 'find берёт эту функцию по имени, без скобок, и отдаёт первую вещь с ответом true.', 'find takes that function by name, without brackets, and gives back the first thing that got true.')
C.e1.say.stop → L3("U tartib bilan so'raydi va birinchi true da to'xtaydi — qolganlardan so'ramaydi.", 'Он спрашивает по порядку и останавливается на первом true — остальных не спрашивает.', 'It asks in order and stops at the first true, without asking the rest.')
C.e1.say.none → L3("Hech kim mos kelmasa — undefined. Shuning uchun oldin if bilan tekshiramiz, keyin o'qiymiz.", 'Никто не подошёл — undefined. Поэтому сначала проверяем через if, потом читаем.', 'If nobody fits, it’s undefined. So we check with if first, then read.')
C.e1.say.own → L3("Mana sizning qidiruvingiz: funksiya so'raydi, find esa topadi.", 'Вот твой поиск: функция спрашивает, find находит.', 'Here’s your search: the function asks, and find finds.')
C.e1.say.ownKodi → L3("Mana mening qidiruvim: puling yetadigan birinchi narsa topildi.", 'А вот мой поиск: нашлась первая вещь, на которую хватает денег.', 'And here’s my search: it found the first thing you can afford.')
C.e1.say.bridge → L3("find bitta narsani topadi — birinchi mosini. Lekin lavkada arzon narsalar ko'p bo'lsa-chi? Yoki jamoada boy o'yinchilar bir nechta bo'lsa-chi? Mos kelganlarning hammasini qanday yig'ib olamiz? Javobi — keyingi darsda!",
 'find находит одну вещь — первую подходящую. А если дешёвых вещей в лавке много? Или богатых игроков в команде несколько? Как собрать все подходящие? Ответ — в следующем уроке!',
 'find finds one thing: the first match. But what if the shop has lots of cheap things? Or the team has several rich players? How do we collect all the ones that match? The answer is in the next lesson!')
```
В голосе моста нет номера урока и слова filter. Внизу печатно `UI.nextLesson` + `UI.next`.

## 4. Правки на подтверждение методисту

- **A** — S3 R2 `parens` и S7 `parens7`: общий текст «funksiya shu yerning o'zida chaqirildi, find funksiya o'rniga javobni oldi» (п. 2.1–2.2).
- **B** — S7 `noReturn35`: условие — нет `return` в ¤1 и нет `=>` во всём коде (п. 2.3).
- **C** — S7 `alwaysFirst`: «funksiya birinchi narsadayoq true dedi» (п. 2.4).
- **D** — S3 R3: новый `nullEq` для `res === null`; `res == undefined` — к `flip` (п. 2.5).
- **E** — S3 R1 `noQuote` без названного слова (п. 2.6).
- **F** — S1: `riddle` «Hozirgina…», фраза «navbatma-navbat» вместо «для каждого» (п. 2.7–2.8); «xato» нет нигде (S1 `steps[3]`, S2 R3 `no.err` — строгий вариант).
- **G** — H2: конец «Qani, topib ko'ring: konsolda nima chiqadi?»; `say[1]` + «Shunday-a?».
- **H** — мост E1: концовка «Javobi — keyingi darsda!» (п. 1.6).
- **I** — `UI.next` Урока 36: «Mosini ajratib olamiz: filter» (п. 1.5).
- **J** — `OUT`: вещи на языке урока (яблоко / apple …).

## 5. Сверка с подтверждением Урока 34

1. **Мост E2 Урока 34 → H2.** Первая фраза `C.h2.say[0]` — вопрос моста дословно на трёх языках (34/03 п. 4.5). Вторая фраза «Bo'ladi — buning uchun find buyrug'i bor.» не повторяет вторые фразы H2 Уроков 32–34. Концовка моста Урока 35 («Javobi — keyingi darsda!») не повторяет 31–34.
2. **META = `UI.next` Урока 34** («Qidiruv: find» / «Поиск: find» / “Search: find”) + номер.
3. **Известное** (34/03 п. 4.5): `forEach(имя)`, имя без скобок, кадр с параметром, таблица `UI.callTable` / `UI.callNo` — «Tekshiruv» строится на ней; `forEach` идёт до конца (S4 запуск 1).
4. **Не учили:** анонимная функция, `=>`, индекс — не звучат, засчитываются по результату (S3 R2, S7); `break` — не звучит.
5. **Ключи 34 «годятся»** — беру `caseFn34` (S3 R2), идею `called34` (свой текст `parens`, потому что у `find` красное приходит иначе); `UI.callNo`, `UI.calledN`, `UI.paramKind`. Из «не годятся» — ни одного.
6. **Сквозные:** «ya'ni» один раз (S1 `steps[0]`); «xato» нет; «chaqiruv» нет; аффиксы не к коду («find buyrug'i», «item qutisi», «value si» — аффикс к слову «value» латиницей не клеим: заменить на «maydonning qiymati» в `byHand35` → **окончательно:** «Maydondagi qiymat bilan solishtiring.»); RU на «ты» без рода ученика; символов и квадратных скобок в голосе нет.
