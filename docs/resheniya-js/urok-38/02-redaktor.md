Редактор узбекского · Область: Урок 38 JS «Шаблонные строки» (`lessons/javascript/22-shablonnye-stroki.jsx`, n: 22), шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к `urok-38/01-metodist.md` v1. Без агентов, кратко: ключи, которых нет ниже, — как в черновике.

## 1. Ответы методисту
1. **Обратная кавычка** — «teskari qo'shtirnoq» / «обратная кавычка» / “backtick”. На экране — знак `` ` `` рядом.
2. **META** — «38-dars. Shablon stringlar»; «string» — слово курса (Урок 3).
3. **`${…}` в речи** — «dollar belgisi va figurali qavs» / «знак доллара и фигурные скобки» / “a dollar sign and curly braces”; коротко — «qolip» нет, говорю «qo'yish joyi» / «место вставки» / “slot”.

## 2. Замечания
1. **H2:** первая фраза — мост Урока 37 дословно; вторая — «Men pluslarsiz yozib ko'rdim.»; конец — «Qani, o'ylab ko'ring!».
2. **Глобальное `name`** — пустая строка: в S3 R2 `noObj38` («name oldida hero yo'q») правдив; печатный вывод — «Salom, !» в тексте не называю.
3. **«ta»** после числа в шаблоне (uz) — `${count} ta` с пробелом; в RU/EN строки свои (`OUT`).
4. **«xato», «chaqiruv», «ya'ni»** — нет; аффиксы не к коду.

## 3. Тексты

### META, UI, OUT
```
META.lessonTitle → L3("38-dars. Shablon stringlar", 'Урок 38. Шаблонные строки', 'Lesson 38. Template strings')
UI.next → L3("Tasodifiy sonlar: Math.random va Math.floor", 'Случайные числа: Math.random и Math.floor', 'Random numbers: Math.random and Math.floor')
UI.plusToo → L3("Plyus bilan ham ishlaydi, lekin shablon qisqaroq", 'С плюсом тоже работает, но шаблон короче', 'Pluses work too, but a template is shorter')
UI.slot → L3("qo'yish joyi", 'место вставки', 'slot')
OUT.hello → L3("Salom, {n}! Sizda {c} tanga.", 'Привет, {n}! У тебя {c} монет.', 'Hi, {n}! You have {c} coins.')
OUT.check → L3("Siz {k} ta {t} oldingiz: {s} tanga", 'Куплено: {t}, {k} шт., {s} монет', 'You bought {k} {t}: {s} coins')
OUT.item → L3("Qilich", 'Меч', 'Sword')
OUT.profile → L3("{n} · {l}-daraja · {c} tanga", '{n} · уровень {l} · {c} монет', '{n} · level {l} · {c} coins')
OUT.receipt → L3("{k} ta {t} = {s} tanga", '{t}: {k} шт. = {s} монет', '{k} {t} = {s} coins')
OUT.greet → L3("Tug'ilgan kuning bilan, {n}! Endi {a} yoshdasan", 'С днём рождения, {n}! Тебе уже {a}', 'Happy birthday, {n}! You’re {a} now')
```
Строки `OUT` — образцы для кода страницы на языке урока; в шаблоне ученика `{n}` и т. п. — его `${…}`.

### H2
```
C.h2.say[0] → L3("Qutini to'g'ridan-to'g'ri matn ichiga, pluslarsiz qo'yib bo'lmaydimi? Men pluslarsiz yozib ko'rdim: qutilar nomini dollar belgisi va figurali qavs ichiga qo'ydim. Konsolda nima chiqadi? Qani, o'ylab ko'ring!",
 'А можно вставить коробку прямо в текст, без плюсов? Я попробовал без плюсов: имена коробок поставил в знак доллара и фигурные скобки. Что выйдет в консоли? Ну-ка, подумай!',
 'Can we put a box right inside the text, without pluses? I tried it without pluses: I put the box names inside a dollar sign and curly braces. What comes out in the console? Go on, think about it!')
C.h2.right → L3("Topdingiz: matn qanday bo'lsa, shunday chiqdi.", 'Верно: текст вышел как есть.', 'Right: the text came out as it is.')
C.h2.wrong → L3("Konsolda matn qanday yozilgan bo'lsa, shunday chiqdi.", 'В консоли текст вышел ровно как написан.', 'The console shows the text exactly as written.')
C.h2.say[1] → L3("Ism ham, son ham qo'yilmadi! Dollar belgisi shundoq turibdi. Nega ishlamadi?", 'Ни имя, ни число не вставились! Знак доллара так и стоит. Почему не сработало?', 'Neither the name nor the number went in! The dollar sign is just sitting there. Why didn’t it work?')
C.h2.askDone → L3("Topishmoq: qo'yish joyi har qanday qo'shtirnoqda ishlaydimi?", 'Загадка: место вставки работает в любых кавычках?', 'Riddle: does a slot work in any quotes?')
```

### S1
```
C.s1.say → L3("Keling, bitta narsani o'zgartiramiz — qo'shtirnoqni.", 'Давай поменяем одно — кавычки.', 'Let’s change one thing: the quotes.')
C.s1.riddle → L3("Mana! Endi Vali ham, ellik ham joyida. Qo'yish joyi faqat teskari qo'shtirnoq ichida ishlaydi. Oddiy qo'shtirnoqda dollar belgisi — oddiy harf, xolos.",
 'Вот! Теперь и Ваня, и пятьдесят на месте. Место вставки работает только в обратных кавычках. В обычных кавычках знак доллара — просто символ.',
 'There! Now Ben and fifty are both in place. A slot only works inside backticks. In ordinary quotes, a dollar sign is just a character.')
C.s1.steps[0] → L3("Plyus bilan va shablon bilan — natija bir xil. Shablonda plyus ham, ortiqcha qo'shtirnoq ham yo'q.", 'С плюсом и шаблоном — результат одинаковый. В шаблоне нет ни плюсов, ни лишних кавычек.', 'With pluses and with a template, the result is the same. The template has no pluses and no extra quotes.')
C.s1.steps[1] → L3("Qo'yish joyiga hisob ham yozsa bo'ladi: yuzdan tangalarni ayirdik. Obyektning xususiyati ham sig'adi.", 'В место вставки можно написать и расчёт: из ста вычли монеты. И свойство объекта тоже помещается.', 'You can put a calculation in a slot too: we took the coins away from a hundred. An object’s property fits as well.')
C.s1.help[0] → L3("Qo'shtirnoqlarga va konsolga qarang.", 'Смотри на кавычки и консоль.', 'Look at the quotes and the console.')
C.s1.help[1] → L3("Teskari qo'shtirnoq ichida qo'yish joyi qiymat bilan almashadi. Oddiy qo'shtirnoqda — yo'q.", 'В обратных кавычках место вставки заменяется значением. В обычных — нет.', 'Inside backticks, a slot is replaced by the value. In ordinary quotes, it isn’t.')
C.s1.help[2] → L3("Hayotda: bo'sh kataklari bor blanka. «Ism» katagiga ismni yozasiz — tayyor.", 'В жизни: бланк с пустыми клетками. Вписываешь имя в клетку «Имя» — готово.', 'In real life: a form with empty boxes. You write your name in the “Name” box, and it’s done.')
```

### S2
```
C.s2.say → L3("Endi siz ayting: konsolda nima chiqadi?", 'Теперь ты скажи: что выйдет в консоли?', 'Now you say: what comes out in the console?')
C.s2.rounds[0].no.space → L3("Qo'yish joylari orasida bo'sh joy yo'q — so'zlar yopishib ketadi.", 'Между местами вставки нет пробела — слова слипаются.', 'There’s no space between the slots, so the words stick together.')
C.s2.rounds[0].no.raw → L3("Bu teskari qo'shtirnoq — qo'yish joylari ishlaydi.", 'Это обратные кавычки — места вставки работают.', 'These are backticks, so the slots work.')
C.s2.rounds[0].no.err → L3("Qizil xabar yo'q: ikkala quti ham bor.", 'Красного нет: обе коробки есть.', 'No red message: both boxes exist.')
C.s2.rounds[0].twin.why → L3("Son va «ta» orasida bo'sh joy yo'q edi.", 'Между числом и текстом не было пробела.', 'There was no space between the number and the text.')
C.s2.rounds[1].no.text → L3("Qo'yish joyi ichida JavaScript hisoblaydi — matn emas.", 'Внутри места вставки JavaScript считает — это не текст.', 'Inside a slot, JavaScript calculates; it isn’t text.')
C.s2.rounds[1].no.glue → L3("Bu yerda ikkalasi ham son — ko'paytiriladi.", 'Здесь оба — числа, они умножаются.', 'Both are numbers here, so they multiply.')
C.s2.rounds[1].no.raw → L3("Teskari qo'shtirnoq — qo'yish joyi ishlaydi.", 'Обратные кавычки — место вставки работает.', 'Backticks, so the slot works.')
C.s2.rounds[1].twin.why → L3("Ellikka o'n qo'shildi — oltmish.", 'К пятидесяти прибавили десять — шестьдесят.', 'Ten was added to fifty: sixty.')
C.s2.rounds[2].no.works → L3("Bu bittalik qo'shtirnoq — qo'yish joyi ishlamaydi.", 'Это одинарные кавычки — место вставки не работает.', 'These are single quotes, so the slot doesn’t work.')
C.s2.rounds[2].no.err → L3("Qizil xabar yo'q: bu shunchaki matn.", 'Красного нет: это просто текст.', 'No red message: it’s just text.')
C.s2.rounds[2].no.empty → L3("Hech narsa o'chmaydi: matn qanday bo'lsa, shunday chiqadi.", 'Ничего не пропадает: текст выходит как есть.', 'Nothing disappears: the text comes out as it is.')
C.s2.rounds[2].twin.why → L3("Oddiy qo'shtirnoqda ham qo'yish joyi ishlamaydi.", 'В обычных кавычках место вставки тоже не работает.', 'A slot doesn’t work in ordinary quotes either.')
C.s2.twinNo → L3("Qo'shtirnoq turiga va Hisobga qarang.", 'Посмотри на вид кавычек и «Расчёт».', 'Look at the kind of quotes and at Calculation.')
C.s2.hints → R1: L3("Qo'yish joylari orasida nima bor?", 'Что между местами вставки?', 'What’s between the slots?') / L3("Bo'sh joyni kim qo'yadi?", 'Кто ставит пробел?', 'Who puts in the space?')
            R2: L3("Qo'yish joyi ichida nima yozilgan?", 'Что написано внутри места вставки?', 'What’s written inside the slot?') / L3("JavaScript buni matn deb oladimi yoki hisoblaydimi?", 'JavaScript берёт это как текст или считает?', 'Does JavaScript treat it as text, or calculate it?')
            R3: L3("Qanday qo'shtirnoq turibdi?", 'Какие стоят кавычки?', 'What kind of quotes are there?') / L3("Qo'yish joyi qaysi qo'shtirnoqda ishlaydi?", 'В каких кавычках работает место вставки?', 'Which quotes make a slot work?')
C.s2.ok → L3("Qo'yish joyining sirini bilasiz!", 'Теперь ты знаешь секрет места вставки!', 'Now you know the secret of the slot!')
```

### S3
```
C.s3.say → L3("Endi navbat sizda! O'yinchi kartochkasini yozamiz.", 'Теперь ты! Напишем карточку игрока.', 'Your turn! Let’s write the player card.')
C.s3.keys → `` ` `` · `${` · `}` · `"` · `+`
C.s3.rounds[0].goal → L3("Kerak: konsolda tangalar soni", 'Нужно: в консоли число монет', 'Goal: the number of coins in the console')
C.s3.rounds[0].ask → L3("Qo'yish joyiga qutini yozing", 'Впиши коробку в место вставки', 'Type the box into the slot')
C.s3.rounds[0].msgs.whole38 → L3("Dollar belgisi va qavslar allaqachon bor — faqat quti nomi.", 'Доллар и скобки уже есть — только имя коробки.', 'The dollar sign and braces are already there: just the box name.')
C.s3.rounds[0].msgs.quoted38 → L3("Qo'shtirnoq ichida — bu matn, quti emas.", 'В кавычках — это текст, а не коробка.', 'In quotes, that’s text, not a box.')
C.s3.rounds[0].msgs.byHand38 → L3("Tangalar o'zgardi — noto'g'ri chiqdi: son qo'lda yozilgan.", 'Монеты поменялись — вышло не то: число вписано руками.', 'The coins changed and it came out wrong: the number is typed by hand.')
C.s3.rounds[0].msgs.notDef → L3("Bunday quti yo'q — qizil xabar. Xotiradagi nomga qarang.", 'Такой коробки нет — красное. Посмотри на имя в «Памяти».', 'There’s no such box, so it’s red. Check the name in Memory.')
C.s3.rounds[0].hints → L3("Tangalar qaysi qutida?", 'В какой коробке монеты?', 'Which box holds the coins?') / L3("Qo'yish joyiga qutining nomi yoziladi — qo'shtirnoqsiz.", 'В место вставки пишут имя коробки — без кавычек.', 'A slot takes the box’s name, without quotes.')
C.s3.rounds[1].goal → L3("Kerak: qahramonning ismi va kuchi", 'Нужно: имя и сила героя', 'Goal: the hero’s name and power')
C.s3.rounds[1].ask → L3("Birinchi qo'yish joyiga nima kerakligini yozing", 'Впиши, что нужно в первое место вставки', 'Type what goes into the first slot')
C.s3.rounds[1].msgs.wholeObj38 → L3("hero — qahramonning o'zi: «object Object» chiqdi. Uning ismi kerak.", 'hero — герой целиком: вышло «object Object». Нужно его имя.', 'hero is the whole hero, so “object Object” came out. You need its name.')
C.s3.rounds[1].msgs.noObj38 → L3("name oldida hero yo'q — ism chiqmadi.", 'Перед name нет hero — имя не вышло.', 'There’s no hero before name, so the name didn’t come out.')
C.s3.rounds[1].hints → L3("Ikkinchi qo'yish joyida nima yozilgan?", 'Что написано во втором месте вставки?', 'What’s written in the second slot?') / L3("Obyektdan xususiyatni qanday olamiz?", 'Как взять свойство у объекта?', 'How do you get a property from an object?')
C.s3.rounds[1].hint3 → образец `` `${pet.name} — ${pet.age}` `` (другой объект)
C.s3.rounds[2].goal → L3("Kerak: «Salom, Vali! Sizda 50 tanga.» — qutilardan", 'Нужно: «Привет, Ваня! У тебя 50 монет.» — из коробок', 'Goal: “Hi, Ben! You have 50 coins.” built from the boxes')
C.s3.rounds[2].ask → L3("Butun matnni shablon bilan yozing", 'Напиши весь текст шаблоном', 'Write the whole text as a template')
C.s3.rounds[2].msgs.plainQuotes → L3("Oddiy qo'shtirnoq — qo'yish joylari matn bo'lib chiqdi. Teskari qo'shtirnoq kerak.", 'Обычные кавычки — места вставки вышли текстом. Нужны обратные кавычки.', 'Ordinary quotes, so the slots came out as text. You need backticks.')
C.s3.rounds[2].msgs.noDollar → L3("Figurali qavs bor, dollar belgisi yo'q — qavslar matn bo'lib chiqdi.", 'Фигурные скобки есть, знака доллара нет — скобки вышли текстом.', 'There are curly braces but no dollar sign, so the braces came out as text.')
C.s3.rounds[2].msgs.dollarNoBrace → L3("Dollar belgisi bor, figurali qavs yo'q — quti nomi matn bo'lib chiqdi.", 'Знак доллара есть, фигурных скобок нет — имя коробки вышло текстом.', 'There’s a dollar sign but no curly braces, so the box name came out as text.')
C.s3.rounds[2].msgs.space38 → L3("Deyarli! Bo'sh joylarni tekshiring.", 'Почти! Проверь пробелы.', 'Almost! Check the spaces.')
C.s3.rounds[2].msgs.unclosed38 → L3("Teskari qo'shtirnoq yopilmagan — qizil xabar, hech bir qator ishlamadi.", 'Обратная кавычка не закрыта — красное, ни одна строка не сработала.', 'The backtick isn’t closed, so it’s red and no line ran.')
C.s3.rounds[2].msgs.textDiff → L3("Matn boshqacha chiqdi. Kerakli matn bilan solishtiring.", 'Текст вышел другой. Сравни с тем, что нужно.', 'The text came out different. Compare it with the goal.')
C.s3.rounds[2].hints → L3("Qaysi qo'shtirnoq qo'yish joyini ishlatadi?", 'Какие кавычки заставляют работать место вставки?', 'Which quotes make a slot work?') / L3("Ism va tangalar qaysi qutilarda? Har biri o'z qo'yish joyida bo'lsin.", 'В каких коробках имя и монеты? Каждой — своё место вставки.', 'Which boxes hold the name and the coins? Give each one its own slot.')
C.s3.rounds[2].hint3 → образец `` `Salom, ${pet}! Sizda ${age} yosh.` `` (другие коробки и текст)
C.s3.ok → L3("Kartochka pluslarsiz tayyor!", 'Карточка готова — без плюсов!', 'The card is ready, no pluses!')
```

### S4
```
C.s4.say → L3("Shablon qayerlarda asqotadi? Uchta misol.", 'Где пригодится шаблон? Три примера.', 'Where does a template come in handy? Three examples.')
C.s4.steps[0] → L3("Shablon sahifaga ham yoziladi: qahramonning ismi va kuchi — bitta qatorda.", 'Шаблон пишется и на страницу: имя и сила героя — одной строкой.', 'A template goes on the page too: the hero’s name and power on one line.')
C.s4.steps[1] → L3("O'tgan darsdagi tablo — endi pluslarsiz. Funksiya shablonni qaytaradi, map yig'adi.", 'Табло из прошлого урока — теперь без плюсов. Функция возвращает шаблон, map собирает.', 'Last lesson’s scoreboard, now without pluses. The function returns a template, and map gathers.')
C.s4.steps[2] → L3("Qo'yish joyi ichida JavaScript o'z qoidasi bilan hisoblaydi: matnga son qo'shilsa — yopishadi, son songa — qo'shiladi.", 'Внутри места вставки JavaScript считает по своим правилам: текст и число — склеиваются, число и число — складываются.', 'Inside a slot, JavaScript calculates by its usual rules: text and a number stick together, two numbers add up.')
C.s4.help[0] → L3("Sahifada, tabloda va konsolda nima chiqdi?", 'Что вышло на странице, на табло и в консоли?', 'What came out on the page, the scoreboard and the console?')
C.s4.help[1] → L3("Shablon — oddiy string: uni qutiga, sahifaga, funksiyaning javobiga qo'ysa bo'ladi.", 'Шаблон — обычная строка: его можно положить в коробку, на страницу, в ответ функции.', 'A template is an ordinary string: you can put it in a box, on the page, or in a function’s answer.')
C.s4.help[2] → L3("Hayotda: tayyor matnli otkritka, faqat ism yoziladigan joyi bo'sh.", 'В жизни: открытка с готовым текстом, пустое только место для имени.', 'In real life: a card with the text already printed, with only the space for a name left blank.')
```

### S5
```
C.s5.say → L3("Do'kon cheki: nima olindi va qancha turadi.", 'Чек лавки: что купили и сколько стоит.', 'The shop receipt: what was bought and what it costs.')
C.s5.goal → L3("Kerak: sahifada xarid soni, narsa va jami narx", 'Нужно: на странице сколько купили, что и общая цена', 'Goal: how many, what, and the total price on the page')
C.s5.ask → L3("Qo'shtirnoq va ikki qo'yish joyini yig'ing", 'Собери кавычки и два места вставки', 'Build the quotes and two slots')
C.s5.msgs.plainQuotes → = C.s3.rounds[2].msgs.plainQuotes
C.s5.msgs.quoted38 → L3("Qo'shtirnoq ichida — matn: sahifada so'zning o'zi chiqdi.", 'В кавычках — текст: на странице вышло само слово.', 'In quotes it’s text, so the word itself came out on the page.')
C.s5.msgs.noProp38 → L3("Narsada bunday xususiyat yo'q — undefined. Son alohida qutida.", 'У вещи нет такого свойства — undefined. Число в отдельной коробке.', 'The item has no such property, so it’s undefined. The number is in a separate box.')
C.s5.msgs.plus38 → L3("Narx va son qo'shildi. Jami narx uchun ko'paytirish kerak.", 'Цена и количество сложились. Для общей цены нужно умножить.', 'The price and the count were added. For the total, you multiply.')
C.s5.msgs.noObj38b → L3("price oldida item yo'q — bunday quti yo'q, qizil xabar.", 'price без item — такой коробки нет — красное.', 'price without item: there’s no such box, so it’s red.')
C.s5.hints → L3("Qaysi qo'shtirnoq, qaysi quti, qanday hisob?", 'Какие кавычки, какая коробка, какой расчёт?', 'Which quotes, which box, which calculation?') / L3("Qo'yish joyi qaysi qo'shtirnoqda ishlaydi? Son qaysi qutida? Jami narxni qanday topamiz?", 'В каких кавычках работает место вставки? В какой коробке количество? Как найти общую цену?', 'Which quotes make slots work? Which box holds the count? How do we find the total?')
C.s5.ok → L3("Chek tayyor!", 'Чек готов!', 'The receipt is ready!')
```

### S6
```
C.s6.say → L3("Uchta shablon buzilgan. Konsolga qarang!", 'Три шаблона сломаны. Смотри в консоль!', 'Three templates are broken. Look at the console!')
C.s6.rounds[0].why → L3("Qo'yish joyi faqat teskari qo'shtirnoqda ishlaydi.", 'Место вставки работает только в обратных кавычках.', 'A slot only works inside backticks.')
C.s6.rounds[1].why → L3("Teskari qo'shtirnoq ochilsa, yopilishi ham kerak — aks holda JavaScript butun kodni o'qiy olmaydi.", 'Открытую обратную кавычку нужно закрыть — иначе JavaScript не может прочитать весь код.', 'An opened backtick must be closed, or JavaScript can’t read the code at all.')
C.s6.rounds[2].why → L3("Dollar belgisisiz figurali qavslar — oddiy matn.", 'Без знака доллара фигурные скобки — обычный текст.', 'Without a dollar sign, curly braces are just text.')
C.s6.hints → R1: L3("Konsolda dollar belgisi nega ko'rinyapti?", 'Почему в консоли виден знак доллара?', 'Why is the dollar sign showing in the console?') / L3("Qaysi qo'shtirnoq qo'yish joyini ishlatadi?", 'Какие кавычки заставляют работать место вставки?', 'Which quotes make a slot work?')
            R2: L3("Qizil xabar nima deyapti?", 'Что говорит красное сообщение?', 'What does the red message say?') / L3("Teskari qo'shtirnoq qayerda yopiladi?", 'Где закрывается обратная кавычка?', 'Where does the backtick close?')
            R3: L3("Konsolda qavslar nega ko'rinyapti?", 'Почему в консоли видны скобки?', 'Why are the braces showing in the console?') / L3("Qo'yish joyi qaysi belgidan boshlanadi?", 'С какого знака начинается место вставки?', 'Which sign starts a slot?')
C.s6.ok → L3("Uchala shablon ishlayapti!", 'Все три шаблона работают!', 'All three templates work!')
```

### S7
```
C.s7.say → L3("Endi o'z kartochkangiz — namunasiz! Birini tanlang.", 'Теперь своя карточка — без образца! Выбери одну.', 'Now your own card, no example! Pick one.')
C.s7.cards → «Profil» / «Профиль» / “Profile”; «Chek» / «Чек» / “Receipt”; «Tabrik» / «Поздравление» / “Greeting”
C.s7.check → ☐ L3("teskari qo'shtirnoq", 'обратные кавычки', 'backticks') · ☐ L3("har bir quti — o'z qo'yish joyida", 'каждая коробка — в своём месте вставки', 'each box in its own slot') · ☐ L3("matn kartochkadagidek", 'текст как на карточке', 'the text matches the card') · ☐ L3("ikkinchi tekshiruvda ham", 'и при второй проверке тоже', 'on the second check too')
C.s7.msgs.plainQuotes7 → L3("Oddiy qo'shtirnoq — qo'yish joylari ishlamaydi.", 'Обычные кавычки — места вставки не сработают.', 'Ordinary quotes, so the slots won’t work.')
C.s7.msgs.noInsert → L3("Hammasi qo'lda yozilgan. Qiymatlarni qutilardan oling — qo'yish joyi bilan.", 'Всё вписано руками. Бери значения из коробок — местами вставки.', 'Everything is typed by hand. Take the values from the boxes, using slots.')
C.s7.msgs.notDef7 → L3("Bunday quti yo'q — qizil xabar. Koddagi nomlarga qarang.", 'Такой коробки нет — красное. Посмотри на имена в коде.', 'There’s no such box, so it’s red. Check the names in the code.')
C.s7.msgs.textDiff7 → L3("Matn kartochkadagidan boshqacha. Har bir so'z va belgini solishtiring.", 'Текст отличается от карточки. Сравни каждое слово и знак.', 'The text differs from the card. Compare every word and sign.')
C.s7.msgs.byHand38 → L3("Ma'lumotlarni almashtirdik — noto'g'ri chiqdi: qiymat qo'lda yozilgan.", 'Мы поменяли данные — вышло не то: значение вписано руками.', 'We changed the data and it came out wrong: a value is typed by hand.')
C.s7.msgs.hidden38 → L3("Boshqa ma'lumotda tekshirib ko'rdik — noto'g'ri chiqdi.", 'Мы проверили на других данных — вышло не то.', 'We tried other data, and it came out wrong.')
C.s7.hints[0] → L3("Kartochkadagi matnning qaysi qismi qutilardan keladi?", 'Какие части текста на карточке берутся из коробок?', 'Which parts of the card’s text come from boxes?')
C.s7.hints[1] → L3("Qaysi qo'shtirnoq kerak? Har bir qiymat qaysi xususiyatda?", 'Какие нужны кавычки? В каком свойстве каждое значение?', 'Which quotes do you need? Which property holds each value?')
C.s7.ok → L3("Kartochka o'z-o'zidan to'ldi!", 'Карточка заполнилась сама!', 'The card filled itself in!')
```
`noDollar`, `dollarNoBrace`, `wholeObj38`, `space38`, `unclosed38` — тексты S3; `empty`, `syntax8`, `other8`, `hints[2]` — как в Уроке 37.

### E2
```
C.e2.roles.tick → L3("teskari qo'shtirnoq — shablon string", 'обратные кавычки — шаблонная строка', 'backticks: a template string')
C.e2.roles.slot → L3("${quti} — qiymat qo'yiladi", '${коробка} — вставляется значение', '${box}: the value goes in')
C.e2.roles.expr → L3("ichida — har qanday hisob va xususiyat", 'внутри — любой расчёт и свойство', 'inside: any calculation or property')
C.e2.roles.plain → L3("oddiy qo'shtirnoqda — oddiy matn", 'в обычных кавычках — просто текст', 'in ordinary quotes: just text')
C.e2.say.riddle → L3("Qo'yish joyi istalgan qo'shtirnoqda ishlaydi, deb o'ylagandim. Faqat teskari qo'shtirnoqda ishlar ekan.", 'Я думал, место вставки работает в любых кавычках. А оно работает только в обратных.', 'I thought a slot works in any quotes. It only works in backticks.')
C.e2.say.slot → L3("Teskari qo'shtirnoq ichida dollar belgisi va figurali qavs — qo'yish joyi: unga quti, hisob yoki xususiyat yoziladi.", 'В обратных кавычках знак доллара и фигурные скобки — место вставки: туда пишут коробку, расчёт или свойство.', 'Inside backticks, a dollar sign and curly braces make a slot: you put a box, a calculation or a property there.')
C.e2.say.plus → L3("Pluslar ham ishlaydi, lekin shablon qisqaroq va bo'sh joy kam yo'qoladi.", 'Плюсы тоже работают, но шаблон короче, и пробелы реже теряются.', 'Pluses work too, but a template is shorter and spaces get lost less often.')
C.e2.say.own → L3("Mana sizning kartochkangiz — qiymatlar qutilardan.", 'Вот твоя карточка — значения из коробок.', 'Here’s your card, with values from the boxes.')
C.e2.say.ownKodi → L3("Mana mening kartochkam: profil.", 'А вот моя карточка: профиль.', 'And here’s my card: a profile.')
C.e2.say.bridge → L3("Kartochkadagi hamma narsani biz oldindan yozib qo'ydik. O'yinda esa sandiqdan har safar boshqa sovg'a chiqsin. Kompyuter o'zi son tanlay oladimi — har safar boshqasini? Keyingi darsda kompyuterga son tanlatamiz!",
 'Всё на карточке мы написали заранее. А в игре пусть из сундука каждый раз выпадает новый приз. Может ли компьютер сам выбрать число — каждый раз другое? В следующем уроке компьютер выберет число сам!',
 'We wrote everything on the card in advance. But in a game, a chest should drop a different prize each time. Can the computer pick a number by itself, a different one each time? Next lesson, the computer picks a number itself!')
```

## 4. Правки на подтверждение
- **A** — H2: вторая фраза и конец (п. 2.1).
- **B** — термины «teskari qo'shtirnoq», «qo'yish joyi» (`UI.slot`).
- **C** — `OUT` с полями `{n}`, `{c}`… — образцы строк на языке урока.
- **D** — мост: концовка «Keyingi darsda kompyuterga son tanlatamiz!»; `UI.next` Урока 39 «Tasodifiy sonlar: Math.random va Math.floor» / «Случайные числа: Math.random и Math.floor» / “Random numbers: Math.random and Math.floor” (RU = `_course.js` n: 23, часть 1).

## 5. Сверка с Уроком 37
1. Первая фраза H2 = вопрос моста 37/03 п. 3.5 дословно.
2. META = `UI.next` 37.
3. Вторая фраза и конец H2, концовка моста — не повторяют 31–37.
4. Зачин S7 «Endi o'z kartochkangiz…» не повторяет S7 Урока 37 («Endi o'zingiz yozasiz…»).
