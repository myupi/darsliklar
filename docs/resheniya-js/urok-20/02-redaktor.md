Агент: редактор узбекского · Область: Урок 20 JS «Перебор массива циклом» (`lessons/javascript/11q2-cikly.jsx`, n: 11, часть k: 2), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1
Файлы (прочитаны, ничего не менял):
- черновик методиста `docs/resheniya-js/urok-20/01-metodist.md` — целиком: H2, S1–S7, E2, payload, движок, допущения, 11 вопросов;
- `docs/resheniya-js/urok-17/03-metodist-podtverzhdenie.md`, точечно: тексты `noFn`, `gtEq`, `typo2`, `noProp2`, `noInv`, `idxWord`, правило вещи для `grow`;
- мой `docs/resheniya-js/urok-17/02-redaktor.md`, точечно: формат H2 / E2, `call`, `noName`, обороты H2 и E2;
- `docs/resheniya-js/urok-16/02-redaktor.md`, точечно: `round`, `curly`, `noBracket`, `noClose`, `comma`, `syntax1`, `noQuote`;
- `docs/resheniya-js/urok-18/02-redaktor.md`, точечно: `hidden`.

Слова Урока 19 взяты из моего `urok-19/02`. Решение `urok-19/03` ещё пишется, расхождения сверим отдельным разделом.

Языки: uz/ru/en · Итог: тексты готовы. Восемь правок трогают механику, данные или ключи (раздел 4: A–H), их подтверждает методист.

**Охват:**
- экраны: H2, S1–S7, E2; `UI`, `JE_UI`, `OUT`;
- показы S1 и S4: все остановки и помощь 1-2-3;
- S2: все `no` трёх раундов, `why`, три `twin.why`, `riddle`, подсказки;
- S3: все причины R1 (20) и R2 (17);
- S5: все ключи таблицы промахов;
- S6: `fixNo`, «не та строка», `why` трёх раундов;
- S7: все 22 группы причин;
- E2: плашки, восемь реплик, «Keyingi dars».

**Не проверено:**
- как голос v4 turbo читает «inv, kvadrat qavsda i», «plyus teng», «ko'pi bilan inv.length» внутри узбекской фразы. Это покажет только прогон с сервисом озвучки;
- вывод `tekshir.mjs`: исходника урока ещё нет, прогнать после сборки.

## 1. Ответы на вопросы методиста

**1. «Перебор» — «massivni aylanib chiqish».**
- Глагол на весь урок — «aylanib chiqadi»; в названии — «Massivni sikl bilan aylanib chiqish», как в `UI.next` Урока 19.
- Слово продолжает «aylanish» (круг): сикл делает круг на каждую ячейку.
- Термин вводится в S1 `steps[1]` определением, без «ya'ni»: «hamma narsalarni shunday birma-bir o'tishni massivni aylanib chiqish deyishadi».
- «birma-bir» служит наречием рядом с термином, отдельным термином не становится.

**2. `inv[i]` — «inv, kvadrat qavsda i»**, как «inv, kvadrat qavsda inv.length» в Уроке 17.
- RU «inv с индексом i», EN “inv at index i” — как у методиста.
- «Вещь этого круга» — «shu aylanishdagi narsa».

**3. Условия в речи, без аффикса к коду.**
- `i < inv.length`:
  - смысл: «i narsalar sonidan kichik»;
  - где нужно назвать код: «shartda kichik belgisi va inv.length».
- `i <= inv.length` — «i ko'pi bilan inv.length». «ko'pi bilan» берёт основной падеж, аффикс не нужен. Это слово Урока 12, «kichik yoki teng» не звучит.
- «inv.length dan kichik» и «inv.length gacha» не используются.

**4. `i + 1`, `+=`, «копить».**
- `i + 1` — «i plyus bir», смысл: «odamlar uchun raqam indeksdan bitta ko'p». Аффикс стоит у «indeks», а «i ga bir qo'shamiz» не годится: аффикс к коду.
- `total += prices[i]` — «total plyus teng prices, kvadrat qavsda i»; смысл: «yig'ilganiga shu aylanishdagi narx qo'shiladi». «plyus teng» — запись Урока 19 («i plyus teng ikki»).
- «копить» — «yig'ib borish», «копилка» — «jamg'arma»; в образе помощи — «pul qutichasi».
- «cho'chqacha» не беру: для части семей образ свиньи нежелателен.

**5. Номер и индекс:** «odamlar uchun raqam birdan, indeks noldan» — подходит; рядом с экраном игры — «o'yinchi uchun raqam». У индекса порядковых слов нет. У круга они допустимы («to'rtinchi aylanish»): круг — не индекс.

**6. «Лишний круг» — «ortiqcha aylanish».**

**7. Зачины.** Не повторяю обороты Уроков 13–19, в том числе свои из Урока 19: «Hisobim to'g'rimi?», «Men ham beshni sanab qo'ygandim», «Uf, shoshib qolibman», «…unutib qo'yibman», «Bopladingiz / Xuddi o'zi / Ana endi», «Topildi / Shu yerda / Ha, shunisi», «sinab ko'ramiz».
- H2 `say[0]` открывается «O'tgan darsdagi fikrni davom ettiramiz…», вопрос — **«Siz qaysi javobga ovoz berasiz?»**.
- `right`: **«Topqirligingizga gap yo'q!»**.
- `wrong`: **«Kodning fikri boshqacha ekan!»** — верно при любом неверном выборе.
- S2 `riddle`: **«Mana, qoqilgan joyim!»**.
- `no.kodi`: **«Men ham ikkita narsa kutgandim!»**.
- E2 `riddle`: **«Yodimda, … deb o'ylagandim. Aslida oxirgi katakdan keyingi joyga ham mo'ralagan ekanman!»**.
- Мостик кончается **«Javobi keyingi darsda!»**.

**8. `OUT` и карточки.**
- Вещи — из `OUT` Уроков 16–18: qilich, qalqon, eliksir, kalit, xarita, olma.
- Подписи: «Jami: », «Oxirgisi: ».
- Карточки «Jamoa / Menyu / Pleylist» подходят.
- Лавка — «do'kon», как в Уроке 15.

**9. Название Урока 21:** «Obyektlar: xususiyatlarni nuqta bilan olish».
- «nuqta orqali xususiyatlar» — калька, без глагола фраза не держится.
- RU и EN — как у методиста.
- В мостике нет слов «obyekt» и «xususiyat».

**10. Образы.** Подходят:
- S1 — журнал учителя: «sinf jurnali, o'qituvchi ismlarni tartib bilan o'qiydi»;
- S4 — копилка: «pul qutichasi».

**11. Аффиксы.** Подходят: «inv massividagi», «total qutisiga», «prices massividan», «i qutisi sikldan keyin yo'q». Ещё два оборота, где аффикс стоит у узбекского слова: «console.log qatorini», «total qutisida». Без аффикса к коду пишутся «i siz», «totalda», «console.log ni».

## 2. Замечания к замыслу

1. **«sikl qutisi» черновика → «hisoblagich» / «i qutisi»**, как в моём Уроке 19. Правка C.
2. **E2 `own` черновика повторяет строй `own` Урока 17** («bitta narsa qo'shildi, kod esa o'sha-o'sha»). Даю новый: «Ro'yxatga yana bitta element tushdi: siklga tegmadik, yangi qator esa o'zi paydo bo'ldi».
3. **H2 `say[1]` и S2 `say` черновика почти дословно повторяют Уроки 17 и 19** («Xotiraga qarang: … uzuq chiziqli»; «Endi siz taxmin qilasiz! Birinchi kod mening topishmog'im»). Переписаны.
4. **«uzunlik» в речи нет**: S7 `say` черновика («при любой длине») → «ro'yxatda nechta element bo'lsa ham».
5. **S3 R2 `glue`:** «вышло «01» вместо «1»» правда только для первой строки (дальше «11», «21»). В тексте — «birinchi qatorda».
6. **В черновике у некоторых ключей S3 R1, S6, S7 нет текста, есть только имя:** `name`, `syntax`, `wrong`, `few`, `arrName`, `empty1–3`, `noName` S7. Тексты дописаны в разделе 3.
7. **RU без рода ученика:**
   - «Теперь сам!» (S7) → «Дальше — твоя работа, образца нет»;
   - мостик E2 — «Справились!» (множественное число);
   - разборы — в настоящем времени или безличные.
8. **Слово, вещь и число ученика не звучат ни в одном ключе.** Числа в речи — из кодов экранов, словами. `sayHide` не нужен.
9. **Риски длины на 360×640:**
   - `C.s3.rounds[0].goal` и `C.s5.goal` — две строки;
   - `C.s7.checklist[1]` и `[2]` на uz длиннее ru примерно на 15%;
   - H2 `askDone` на uz — две строки;
   - E2 `roles.sum` — две строки.
10. **Новые слова** (draft, требуют валидации узбекским методистом курса): massivni aylanib chiqish; birma-bir; ortiqcha aylanish; odamlar / o'yinchi uchun raqam; plyus teng (у `+=` с индексом); yig'ib borish; jamg'arma; pul qutichasi; sinf jurnali; nosozlik; mo'ralamoq; ovoz bermoq (о выборе ответа); do'kon savati.

## 3. Тексты

Узбекский написан первым. RU — на «ты», без рода ученика, EN — на “you”.

### UI, JE_UI и OUT
```
UI.next → L3("Obyektlar: xususiyatlarni nuqta bilan olish", 'Объекты: свойства через точку', 'Objects: properties with a dot')
UI.colI → L3('i', 'i', 'i')
UI.colCond → L3('shart', 'условие', 'condition')
UI.colVal → печатно из кода экрана: `inv[i]`, `dice[i]`, `prices[i]` …     // правка D
UI.colOut → L3('konsol', 'вывод', 'output')
UI.runBag → L3('Sumka', 'Сумка', 'Bag')
UI.runPrices → L3('Narxlar', 'Цены', 'Prices')          // правка A
UI.runList → L3("Ro'yxat", 'Список', 'List')            // правка A
UI.nItems → L3('{n} ta narsa', 'вещей: {n}', '{n} things')
UI.nPrices → L3('{n} ta narx', 'цен: {n}', '{n} prices')
UI.nElems → L3('{n} ta element', 'элементов: {n}', '{n} elements')
UI.nextLesson, UI.unchecked, UI.twinNext, UI.mem, UI.memEmpty, UI.conEmpty, UI.expected, UI.got, UI.finish, UI.run, UI.err — как в Уроке 11.
JE_UI.iter, JE_UI.loopStop, JE_UI.more — как в Уроке 19 («{n}-aylanish», «Sikl to'xtatildi: mingdan ortiq aylanish», «… yana {n} qator»).
OUT.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')
OUT.sword / shield / potion / key / map / apple — как в Уроках 16–18 (qilich, qalqon, eliksir, kalit, xarita, olma)
OUT.cube / OUT.car — как в Уроке 17 (образец S7)
OUT.total → L3('Jami: ', 'Итого: ', 'Total: ')     // как в Уроке 17
OUT.last → L3('Oxirgisi: ', 'Последняя: ', 'Last: ')     // как в Уроке 17
```

### H2 — «Угадай, что выведет код»
```
C.h2.eyebrow → L3("Hamma narsalar bo'ylab", 'По всем вещам', 'Through every thing')
C.h2.ask → L3('Taxmin qiling: konsolda nima chiqadi?', 'Угадай: что появится в консоли?', 'Guess: what will the console show?')
C.h2.askDone → L3("Topishmoq: i <= inv.length bo'lsa, sikl hamma narsalarni roppa-rosa aylanib chiqadimi?", 'Загадка: i <= inv.length — ровно по всем вещам?', 'Riddle: does i <= inv.length go through exactly every thing?')
C.h2.opts — печатно, мини-консоли 2×2 (вещи из OUT): 0 qilich / qalqon / eliksir · 1 qilich / qalqon / eliksir / undefined · 2 0 / 1 / 2 / 3 · 3 OUT.redErr
C.h2.right → L3("Topqirligingizga gap yo'q!", 'Вот это догадка!', 'What a guess!')
C.h2.wrong → L3("Kodning fikri boshqacha ekan!", 'А у кода своё мнение!', 'The code had other ideas!')
C.h2.say[0] → L3("Salom! O'tgan darsdagi fikrni davom ettiramiz: i nol, bir, ikki bo'lib boradi, xuddi indekslardek. Demak, i sumka kataklarini birma-bir aylanib chiqa oladi! Sikl tanasiga inv, kvadrat qavsda i deb yozdim. Endi necha marta aylanadi? Narsa uchta, inv.length ham uch. Shuning uchun shartni shunday yozdim: i ko'pi bilan inv.length. Konsolda roppa-rosa uchta narsa chiqadi. Siz qaysi javobga ovoz berasiz?",
 'Привет! Продолжим мысль прошлого урока: i идёт ноль, один, два — совсем как индексы. Значит, i может пройти по ячейкам сумки одну за другой! В тело цикла я написал inv с индексом i. А сколько кругов? Вещей три, и inv.length тоже три. Поэтому условие я написал так: i меньше или равно inv.length. В консоли выйдут ровно три вещи. А ты за какой ответ?',
 'Hi! Let’s carry on with last lesson’s idea: i goes zero, one, two, just like indexes. So i can go through the bag’s cells one by one! In the loop body I wrote inv at index i. And how many rounds? There are three things, and inv.length is three too. So I wrote the condition like this: i less than or equal to inv.length. Exactly three things will come out. Which answer do you vote for?')
C.h2.say[1] → L3("Uchta narsa chiqdi… ortidan esa undefined?! Xotirada uzuq chiziqli katak paydo bo'ldi: to'rtinchi aylanishda i uch edi, indeksi uch bo'lgan katak esa yo'q. Ortiqcha aylanish qayerdan keldi? Shu darsda aniqlaymiz va istalgan sumkadagi hamma narsalarni roppa-rosa aylanib chiqishni o'rganamiz.",
 'Три вещи вышли… а за ними undefined?! В «Памяти» появилась пунктирная ячейка: в четвёртом круге i был три, а ячейки с индексом три нет. Откуда лишний круг? Разберёмся на этом уроке и научимся проходить ровно по всем вещам любой сумки.',
 'Three things came out… and then undefined?! A dotted cell appeared in Memory: in the fourth round i was three, and there’s no cell with index three. Where did the extra round come from? We’ll find out this lesson and learn to go through exactly every thing in any bag.')
```

### S1 — показ «i идёт по индексам»
```
C.s1.eyebrow → L3("i katakdan katakka", 'i идёт по ячейкам', 'i goes cell by cell')
C.s1.ask → L3("Kuzatib turing: i va yonayotgan katak", 'Следи за i и горящей ячейкой', 'Watch i and the lit cell')
C.s1.askDone → L3("i — shu aylanishdagi indeks, inv[i] — shu aylanishdagi narsa", 'i — индекс этого круга, inv[i] — вещь этого круга', 'i is this round’s index, inv[i] is this round’s thing')
C.s1.say → L3("Oldin sikl sumka bo'ylab qanday yurishini ko'ramiz. i qutisiga va kataklarga qarab turing.",
 'Сначала посмотрим, как цикл проходит по сумке. Следи за коробкой i и за ячейками.',
 'First let’s see how the loop moves through the bag. Watch the i box and the cells.')
C.s1.steps[0] → L3("Qarang: i nol, indeksi nol bo'lgan katak ham yonyapti. inv, kvadrat qavsda i — sikl shu aylanishda yetib kelgan narsa.",
 'Смотри: i — ноль, и горит ячейка с индексом ноль. inv с индексом i — вещь, до которой цикл дошёл в этом круге.',
 'Look: i is zero, and the cell with index zero lights up. inv at index i is the thing the loop has reached this round.')
C.s1.steps[1] → L3("Har aylanishda i bittaga oshadi, sikl esa kataklarni birma-bir o'tadi: qalqon, keyin eliksir. Hamma narsalarni shunday birma-bir o'tishni massivni aylanib chiqish deyishadi.",
 'Круг за кругом i растёт на один, и цикл проходит ячейки одну за другой: щит, потом зелье. Пройти так по всем вещам называется перебором массива.',
 'Each round i goes up by one, and the loop passes the cells one by one: the shield, then the potion. Going through every thing like this is called looping through an array.')
C.s1.steps[2] → L3("Qahramon yana ikkita narsa topdi, chiqqani esa yana uchta. Uchni men qo'lda yozganman. length haqidagi darsda oxirgi narsa bilan ham xuddi shunday muammo bo'lgandi.",
 'Герой нашёл ещё две вещи, а вышли опять три. Тройку я вписал руками. В уроке про length с последней вещью была та же беда.',
 'The hero found two more things, but only three came out again. I typed the three by hand. In the lesson about length, we had the same trouble with the last thing.')
C.s1.steps[3] → L3("Aylanishlar sonini length sanasin. Shartda kichik belgisi va inv.length turibdi: i narsalar sonidan kichik. Narsa beshta, aylanish ham beshta. Sumka o'zgarsa ham, kodga tegish shart emas.",
 'Пусть число кругов считает length. В условии знак «меньше» и inv.length: i меньше числа вещей. Вещей пять — и кругов пять. Сумка изменится — код трогать не придётся.',
 'Let length count the rounds. The condition has the less-than sign and inv.length: i is less than the number of things. Five things, five rounds. If the bag changes, you don’t have to touch the code.')
C.s1.help[0] → L3("i qutisiga va yonayotgan katakka qarang: uning indeksi qanday?", 'Смотри на коробку i и на горящую ячейку: какой у неё индекс?', 'Look at the i box and the lit cell: what’s its index?')
C.s1.help[1] → L3("Har aylanishda i — shu katakning indeksi, inv, kvadrat qavsda i — undagi narsa. i narsalar sonidan kichik bo'lsa, aylanish narsa qancha bo'lsa, shuncha bo'ladi.", 'Каждый круг i — индекс текущей ячейки, inv с индексом i — вещь в ней. Условие «i меньше inv.length» даёт столько кругов, сколько вещей.', 'Each round, i is the index of the current cell, and inv at index i is the thing in it. With i less than inv.length, there are as many rounds as things.')
C.s1.help[2] → L3("Hayotda ham shunday: sinf jurnalini eslang. O'qituvchi ismlarni tartib bilan o'qiydi, birinchisidan oxirgisigacha. Boshqa sinfda o'quvchi ko'proq bo'lsa ham, ro'yxat tugaguncha o'qiyveradi.", 'В жизни так же: вспомни классный журнал. Учитель читает имена по порядку, от первого до последнего. В другом классе учеников больше — он просто читает, пока список не кончится.', 'Same in life: think of a class register. The teacher reads the names in order, first to last. If another class has more students, he just keeps reading until the list ends.')
```

### S2 — «Что выведет консоль?»
```
C.s2.eyebrow → L3("Har aylanishda nima?", 'Что в каждом круге?', 'What each round prints')
C.s2.ask → L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?')
C.s2.say → L3("Navbat sizda: taxmin qiling! Birinchi kodda yana mening topishmog'im, faqat sumka boshqacha.", 'Твой ход: угадывай! В первом коде снова моя загадка, только сумка другая.', 'Your move: guess! The first code is my riddle again, just with a different bag.')
C.s2.right → [L3('Ofarin!', 'Отлично!', 'Bravo!'), L3("Gap yo'q!", 'Без вопросов!', 'No doubt about it!'), L3('Mana bu javob!', 'Вот это ответ!', 'Now that’s an answer!')]
C.s2.riddle → L3("Mana, qoqilgan joyim! length narsalarni birdan sanaydi, indekslar esa noldan boshlanadi. i ko'pi bilan inv.length bo'lsa, i narsalar soniga yetib boradi. Bunday indeksli katak esa yo'q: u oxirgi katakdan keyin turadi. Ortiqcha aylanish ham, undefined ham shundan. Hamma kataklarni roppa-rosa aylanib chiqish uchun shart shunday: i narsalar sonidan kichik.",
 'Вот где я споткнулся! length считает вещи с одного, а индексы начинаются с нуля. При «меньше или равно» i доходит до самого числа вещей, а ячейки с таким индексом нет — она после последней. Отсюда лишний круг и undefined. Чтобы пройти ровно по всем ячейкам, условие такое: i меньше inv.length.',
 'So that’s where I tripped! length counts things from one, but indexes start at zero. With less than or equal, i reaches the number of things itself, and there’s no cell with that index: it’s after the last one. That’s where the extra round and the undefined come from. To go through exactly every cell, the condition is: i less than inv.length.')

// R1 — разгадка (верный 2)
C.s2.rounds[0].no.kodi → L3("Men ham ikkita narsa kutgandim! Lekin bu yerda inv.length ikki. i ikki bo'lganda, ikki ko'pi bilan ikkimi? Ha, true: uchinchi aylanish bor. Indeksi ikki bo'lgan katak yo'q, shuning uchun undefined chiqdi.", 'Я тоже ждал две вещи! Но inv.length здесь два. При i два: «два меньше или равно двум»? Да, true — третий круг есть. Ячейки с индексом два нет, поэтому вышел undefined.', 'I expected two things too! But here inv.length is two. When i is two: is two at most two? Yes, true: there’s a third round. There’s no cell with index two, so undefined came out.')
C.s2.rounds[0].no.fromOne → L3("i noldan boshlanadi: birinchi aylanishda inv, kvadrat qavsda nol chiqadi, bu olma.", 'i начинается с нуля: в первом круге выходит inv с индексом ноль — яблоко.', 'i starts at zero: the first round prints inv at index zero, the apple.')
C.s2.rounds[0].no.err → L3("Qizil xabar yo'q: oxirgi katakdan keyingi joy jimgina undefined beradi.", 'Красной ошибки нет: место после последней ячейки молча даёт undefined.', 'There’s no red error: the spot after the last cell quietly gives undefined.')
C.s2.rounds[0].why → L3("Narsa ikkita, i esa nol, bir, ikki: uch marta aylandi. Uchinchi aylanish oxirgi katakdan keyingi joyni so'radi: undefined.", 'Вещей две, а i — ноль, один, два: три круга. Третий спросил место после последней ячейки — undefined.', 'Two things, but i went zero, one, two: three rounds. The third asked for the spot after the last cell: undefined.')
C.s2.rounds[0].twin.why → L3("Son ikkita, i esa nol, bir, ikki. Uchinchi aylanish oxirgi katakdan keyingi joyni so'radi: undefined.", 'Чисел два, а i — ноль, один, два. Третий круг спросил место после последней ячейки — undefined.', 'Two numbers, but i went zero, one, two. The third round asked for the spot after the last cell: undefined.')

// R2 — с единицы (верный 0)
C.s2.rounds[1].no.all → L3("Boshlanish let i teng bir. Indeksi nol bo'lgan katak o'tkazib yuborildi, qilich chiqmaydi.", 'Начало — let i равно один. Ячейка с индексом ноль пропущена, меч не выходит.', 'The start is let i equal one. The cell with index zero is skipped, so the sword doesn’t come out.')
C.s2.rounds[1].no.edge → L3("i uch bo'lganda, uch uchdan kichikmi? Yo'q, false. Ortiqcha aylanish yo'q.", 'При i три: «три меньше трёх»? Нет, false. Лишнего круга нет.', 'When i is three: is three less than three? No, false. There’s no extra round.')
C.s2.rounds[1].no.first2 → L3("Sikl indeks birdan boshlab oxirgi katakkacha bordi: qalqon va eliksir chiqdi.", 'Цикл начал с индекса один и дошёл до последней ячейки: вышли щит и зелье.', 'The loop started at index one and went to the last cell: the shield and the potion came out.')
C.s2.rounds[1].why → L3("Birdan boshladik va birinchi narsani yo'qotdik. Massivni aylanib chiqish noldan boshlanadi.", 'Начали с единицы — и потеряли первую вещь. Перебор начинают с нуля.', 'We started at one and lost the first thing. Looping through an array starts at zero.')
C.s2.rounds[1].twin.why → L3("Indeks birdan boshlandi: indeksi nol bo'lgan katakdagi uch chiqmadi.", 'Начали с индекса один — тройка из ячейки с индексом ноль не вышла.', 'It started at index one: the three in the cell with index zero didn’t come out.')

// R3 — номер или вещь (верный 1)
C.s2.rounds[2].no.fromOne → L3("i noldan boshlanadi: birinchi bo'lib nol chiqadi.", 'i начинается с нуля — первым выходит ноль.', 'i starts at zero: zero comes out first.')
C.s2.rounds[2].no.item → L3("console.log ichida faqat i turibdi: inv ham, kvadrat qavslar ham yo'q. Shuning uchun narsalar emas, raqamlar chiqadi.", 'В console.log стоит само i, без inv и квадратных скобок: выходят номера, а не вещи.', 'Inside console.log there’s just i: no inv and no square brackets. So numbers come out, not things.')
C.s2.rounds[2].no.once → L3("console.log jingalak qavslar ichida turibdi: u har aylanishda ishlaydi.", 'console.log стоит внутри фигурных скобок — он срабатывает каждый круг.', 'console.log is inside the curly brackets: it runs every round.')
C.s2.rounds[2].why → L3("i — indeks: nol, bir, ikki. Narsaning o'zi — inv, kvadrat qavsda i.", 'i — индекс: ноль, один, два. Сама вещь — inv с индексом i.', 'i is the index: zero, one, two. The thing itself is inv at index i.')
C.s2.rounds[2].twin.why → L3("Bu yerda console.log ichida prizes, kvadrat qavsda i: sovrinlarning o'zi chiqadi.", 'Здесь в console.log — prizes с индексом i: выходят сами призы.', 'Here console.log has prizes at index i: the prizes themselves come out.')

C.s2.hints[0] → L3("i qaysi indeksdan boshlanadi? Qaysi indeksgacha boradi?", 'С какого индекса начинается i? До какого доходит?', 'Which index does i start at? Which one does it reach?')
C.s2.hints[1] → L3("Indekslar noldan to narsalar sonidan bitta kamgacha. i narsalar sonidan kichik bo'lsa, sikl roppa-rosa oxirgi katakdan keyin to'xtaydi. i — raqam, inv, kvadrat qavsda i — narsa.", 'Индексы — от нуля до «вещей минус один». «Меньше inv.length» останавливает цикл ровно после последней ячейки. i — номер, inv с индексом i — вещь.', 'Indexes go from zero to one less than the number of things. Less than inv.length stops the loop right after the last cell. i is the number, inv at index i is the thing.')
C.s2.hint3 → L3("Jadval bo'yicha yuring: har aylanishda nima chiqdi va shart qachon false bo'ldi?", 'Пройди по таблице: что выходит в каждом круге и когда условие стало false?', 'Go through the table: what came out each round, and when did the condition become false?')
C.s2.ok → L3("Uddaladingiz! Endi har bir aylanishda nima chiqishini oldindan aytasiz.", 'Получилось! Теперь ты заранее знаешь, что выйдет в каждом круге.', 'You did it! Now you can tell in advance what each round prints.')     // правка B
```

### S3 — «Экран сумки»
```
C.s3.eyebrow → L3('Sumka ekrani', 'Экран сумки', 'The bag screen')
C.s3.say → L3("Endi navbat sizga! O'yinga «Sumkada nima bor?» ekrani kerak. Narsa qancha bo'lsa ham, u hammasini ko'rsatsin.", 'Теперь ты! Игре нужен экран «Что в сумке?». Пусть он покажет все вещи, сколько бы их ни было.', 'Your turn! The game needs a “What’s in the bag?” screen. Let it show every thing, however many there are.')
C.s3.msgs.cyr → CYR_JS (вне кавычек)

// R1 — условие
C.s3.rounds[0].ph → L3('shart', 'условие', 'condition')
C.s3.rounds[0].ask → L3("Sikl hamma narsalarni roppa-rosa aylanib chiqsin", 'Пусть цикл пройдёт ровно по всем вещам', 'Make the loop go through exactly every thing')
C.s3.rounds[0].goal → L3("Kerak: sumkadagi hamma narsalar, bitta ham undefined yo'q", 'Нужно: все вещи сумки — и ни одного undefined', 'Goal: every thing in the bag, and not one undefined')
C.s3.rounds[0].right → L3("Roppa-rosa hamma narsalar: ikki narsali sumkada ham, olti narsali sumkada ham!", 'Ровно по всем вещам — и в сумке из двух, и из шести!', 'Exactly every thing, in a bag of two and in a bag of six!')
C.s3.rounds[0].hints[0] → L3("Sumkada nechta narsa bor? Oxirgisining indeksi qanday?", 'Сколько вещей в сумке? Какой индекс у последней?', 'How many things are in the bag? What’s the last one’s index?')
C.s3.rounds[0].hints[1] → L3("Indekslar noldan to narsalar sonidan bitta kamgacha. i narsalar sonidan kichik bo'lsin: bu sonni sumkaning o'zidan so'rang.", 'Индексы от нуля до «вещей минус один». i меньше числа вещей — спроси его у сумки.', 'Indexes go from zero to one less than the number of things. i less than the number of things: ask the bag itself for it.')
C.s3.rounds[0].hints[2] → L3("Namunaga qarang: boshqa quti va boshqa massiv.", 'Посмотри на образец: другая коробка и другой массив.', 'Look at the example: a different box and a different array.')
C.s3.rounds[0].example → 'j < cups.length'
C.s3.rounds[0].msgs.empty → L3("Bo'sh joyga shart yozing.", 'Впиши условие в пропуск.', 'Type a condition into the gap.')
C.s3.rounds[0].msgs.whole → = Урок 19 C.s4.rounds[1].msgs.whole
C.s3.rounds[0].msgs.call → = Урок 17 C.s3.rounds[0].msgs.call
C.s3.rounds[0].msgs.gtEq → = Урок 17 gtEq (urok-17/03, п. 4)
C.s3.rounds[0].msgs.assign → = Урок 19 C.s4.rounds[1].msgs.assign
C.s3.rounds[0].msgs.noI → = Урок 19 C.s4.rounds[1].msgs.noI
C.s3.rounds[0].msgs.noName → = Урок 17 C.s3.rounds[0].msgs.noName
C.s3.rounds[0].msgs.typo2 / noProp2 → = Урок 17 S3 R2 (urok-17/03, п. 4), дословно
C.s3.rounds[0].msgs.noLen → L3("Shartga narsalar soni kerak. Uni sumkaning o'zidan so'rang.", 'Условию нужно число вещей. Спроси его у сумки.', 'The condition needs the number of things. Ask the bag itself.')
C.s3.rounds[0].msgs.noFn → = Урок 17 noFn (urok-17/03, п. 4), дословно
C.s3.rounds[0].msgs.name → L3("JavaScript bunday so'zni bilmaydi. Shartda i, solishtirish belgisi va narsalar soni bo'ladi.", 'Такого слова JavaScript не знает. В условии — i, знак сравнения и число вещей.', 'JavaScript doesn’t know that word. The condition has i, a comparison sign and the number of things.')
C.s3.rounds[0].msgs.syntax → L3("JavaScript shartni tushunmadi. Chapda i, keyin solishtirish belgisi, keyin narsalar soni.", 'JavaScript не понял условие. Слева i, потом знак сравнения, потом число вещей.', 'JavaScript didn’t understand the condition. i on the left, then a comparison sign, then the number of things.')
C.s3.rounds[0].msgs.forever → = Урок 19 C.s4.rounds[1].msgs.forever
C.s3.rounds[0].msgs.never → = Урок 19 C.s4.rounds[1].msgs.never
C.s3.rounds[0].msgs.byHand → L3("Aylanishlar soni qo'lda yozilgan, sumkalarda esa narsa har xil. Aylanish narsa qancha bo'lsa, shuncha bo'lsin: sonni length bilan so'rang.", 'Число кругов вписано руками, а вещей в разных сумках разное число. Пусть кругов будет столько, сколько вещей: спроси length.', 'The number of rounds is typed by hand, but bags hold different numbers of things. Make the rounds match the things: ask length.')
C.s3.rounds[0].msgs.lte → L3("Ortiqcha aylanish: i narsalar soniga yetib bordi, bunday indeksli katak esa yo'q, undefined chiqdi. Topishmoq esingizdami?", 'Лишний круг: i дошёл до числа вещей, а ячейки с таким индексом нет — undefined. Помнишь загадку?', 'An extra round: i reached the number of things, and there’s no cell with that index, so undefined came out. Remember the riddle?')
C.s3.rounds[0].msgs.short1 → L3("Oxirgi narsa chiqmadi: sikl bitta aylanish oldin tugadi.", 'Последняя вещь не вышла: цикл кончился на круг раньше.', 'The last thing didn’t come out: the loop ended one round early.')
C.s3.rounds[0].msgs.count → L3("Aylanishlar soni narsalar soniga teng emas. Jadvalga qarang.", 'Кругов не столько, сколько вещей. Посмотри на таблицу.', 'The rounds don’t match the number of things. Look at the table.')
C.s3.rounds[0].msgs.other → L3("Konsolda boshqa natija. «Kerak» kartochkasiga qarang.", 'В консоли другой результат. Посмотри на карточку «Нужно».', 'The console shows something else. Check the Goal card.')

// R2 — строка с номером
C.s3.rounds[1].say → L3("O'yinchiga raqamlar bilan qulayroq. Faqat odamlar birdan sanaydi.", 'Игроку удобнее с номерами. Только люди считают с одного.', 'Numbers make it easier for the player. Only, people count from one.')
C.s3.rounds[1].ph → L3('nima chiqsin', 'что вывести', 'what to print')
C.s3.rounds[1].ask → L3("Har bir narsaning birdan boshlangan raqami bo'lsin", 'Пусть у каждой вещи будет номер с единицы', 'Give each thing a number starting from one')
C.s3.rounds[1].goal → L3("Kerak: «1. qilich» · «2. qalqon» · «3. eliksir» · «4. kalit»", 'Нужно: «1. меч» · «2. щит» · «3. зелье» · «4. ключ»', 'Goal: “1. sword” · “2. shield” · “3. potion” · “4. key”')
C.s3.rounds[1].msgs.empty → L3("console.log qavsiga nima chiqishini yozing.", 'Впиши в скобки console.log, что выводить.', 'Type what to print into console.log’s brackets.')
C.s3.rounds[1].msgs.whole2 → L3("Qator allaqachon bor. Faqat console.log qavsi ichidagini yozing.", 'Строка уже есть. Впиши только то, что стоит в скобках console.log.', 'The line is already there. Type only what goes inside console.log’s brackets.')
C.s3.rounds[1].msgs.literal → L3("Bu qo'lda yozilgan matn: har aylanishda bir xil narsa chiqadi. Raqam ham, narsa ham i orqali olinsin.", 'Это текст, написанный руками: каждый круг выходит одно и то же. Номер и вещь пусть берутся из i.', 'That’s text typed by hand: every round prints the same thing. Let the number and the thing come from i.')
C.s3.rounds[1].msgs.wholeArr → L3("Har aylanishda butun sumka chiqdi. Bitta narsa kerak: inv, kvadrat qavsda i.", 'Каждый круг вышла вся сумка. Нужна одна вещь — inv с индексом i.', 'The whole bag came out every round. You need one thing: inv at index i.')
C.s3.rounds[1].msgs.syntax → L3("JavaScript qatorni tushunmadi. Shaklini tekshiring: raqam, qo'shtirnoqdagi nuqta va bo'sh joy, narsa — hammasi plyus bilan ulanadi.", 'JavaScript не понял строку. Проверь вид: номер, точка с пробелом в кавычках, вещь — всё через плюс.', 'JavaScript didn’t understand the line. Check its shape: the number, a dot and a space in quotes, the thing, all joined with plus.')
C.s3.rounds[1].msgs.name → L3("Bunday quti yo'q. Sumka nomi inv, hisoblagich esa i.", 'Такой коробки нет. Сумка — inv, счётчик — i.', 'There’s no such box. The bag is inv, and the counter is i.')
C.s3.rounds[1].msgs.fromZero → L3("Raqamlar noldan boshlandi: i — bu indeks. Odamlar uchun raqam indeksdan bitta ko'p: i plyus bir.", 'Номера начались с нуля: i — это индекс. Людям нужен номер с единицы: i плюс один.', 'The numbers started at zero: i is the index. The number for people is one more than the index: i plus one.')
C.s3.rounds[1].msgs.glue → L3("Son matnga yopishib qoldi: birinchi qatorda bir o'rniga «01» chiqdi. Raqam — i plyus bir, uni oddiy qavsga oling.", 'Номер склеился с текстом: в первой строке вышло «01» вместо «1». Номер — i плюс один, возьми его в круглые скобки.', 'The number got glued to the text: the first line shows “01” instead of “1”. The number is i plus one; put it in round brackets.')
C.s3.rounds[1].msgs.shift → L3("Narsalar surilib ketdi: birinchi bo'lib ikkinchi narsa chiqdi, oxirida esa undefined. Raqam — i plyus bir, narsa esa oddiygina inv, kvadrat qavsda i.", 'Вещи сдвинулись: первой вышла вторая, а в конце undefined. Номер — i плюс один, а вещь — просто inv с индексом i.', 'The things shifted: the second thing came out first, and undefined at the end. The number is i plus one, but the thing is just inv at index i.')
C.s3.rounds[1].msgs.idxOnly → L3("Narsa o'rniga indeks chiqdi. Narsa — inv, kvadrat qavsda i.", 'Вместо вещи вышел индекс. Вещь — inv с индексом i.', 'The index came out instead of the thing. The thing is inv at index i.')
C.s3.rounds[1].msgs.noNum → L3("Narsalar chiqdi, raqamlar esa yo'q.", 'Вещи вышли, а номеров нет.', 'The things came out, but there are no numbers.')
C.s3.rounds[1].msgs.format → L3("Oz qoldi! Qatorni «Kerak» bilan solishtiring: raqamdan keyin nuqta va bo'sh joy.", 'Почти! Сравни строку с «Нужно»: точка и пробел после номера.', 'Almost! Compare the line with the Goal: a dot and a space after the number.')
C.s3.rounds[1].msgs.und → L3("undefined chiqdi: bunday katak yo'q. Qaysi katakni so'rayotganingizni tekshiring.", 'Вышел undefined: такой ячейки нет. Проверь, какую ячейку ты просишь.', 'undefined came out: there’s no such cell. Check which cell you’re asking for.')
C.s3.rounds[1].msgs.hidden → = Урок 18 C.s8.msgs.hidden, дословно («Boshqa sumka bilan sinab ko'rdik: kerakli javob chiqmadi. Jadvalga qarang.»)
C.s3.rounds[1].msgs.other → = C.s3.rounds[0].msgs.other
C.s3.rounds[1].hints[0] → L3("O'yinchi uchun birinchi narsaning raqami qanday? Indeksi-chi?", 'Какой номер у первой вещи для игрока? А какой у неё индекс?', 'What number does the first thing have for the player? And its index?')
C.s3.rounds[1].hints[1] → L3("Odamlar uchun raqam — i plyus bir, oddiy qavsda. Keyin nuqta va bo'sh joyli matn, keyin narsa: inv, kvadrat qavsda i.", 'Номер для людей — i плюс один, в круглых скобках. Потом текст с точкой и пробелом, потом вещь — inv с индексом i.', 'The number for people is i plus one, in round brackets. Then text with a dot and a space, then the thing: inv at index i.')
C.s3.rounds[1].hints[2] → L3("Namunaga qarang: boshqa nom va raqamdan keyin boshqa belgi.", 'Посмотри на образец: другое имя и другой знак после номера.', 'Look at the example: a different name and a different sign after the number.')
C.s3.rounds[1].example → '(j + 1) + ") " + cups[j]'
C.s3.ok → L3("Sumka ekrani tayyor: hamma narsalar tartib bilan va odamlar uchun raqamlar bilan, narsa qancha bo'lsa ham.", 'Экран сумки готов: все вещи по порядку, с номерами для людей, сколько бы вещей ни было.', 'The bag screen is ready: every thing in order, numbered for people, however many there are.')
```

### S4 — показ «Копим в цикле»
```
C.s4.eyebrow → L3("Sikl ichida yig'amiz", 'Копим в цикле', 'Adding up in a loop')
C.s4.ask → L3("Kuzatib turing: total qanday o'zgaradi?", 'Следи: как меняется total?', 'Keep watching: how does total change?')
C.s4.askDone → L3("total = 0 sikldan oldin, total += prices[i] ichida, natija } dan keyin", 'total = 0 — до цикла, total += prices[i] — внутри, итог — после }', 'total = 0 before the loop, total += prices[i] inside, the result after }')     // печатно
C.s4.say → L3("Yangi joy — do'kon! Qahramon to'rtta narsa sotib olmoqchi. Hammasiga necha tanga kerak? Buni sikl hisoblasin.", 'Новое место — лавка! Герой хочет купить четыре вещи. Сколько монет нужно на всё? Пусть посчитает цикл.', 'New place: the shop! The hero wants to buy four things. How many coins for all of them? Let the loop work it out.')
C.s4.steps[0] → L3("Oldin bo'sh jamg'arma: total teng nol. U sikldan oldin turadi. Aks holda har aylanishda jamg'arma yana noldan boshlanardi.", 'Сначала пустая копилка: total равно ноль. Она стоит до цикла — иначе каждый круг начинался бы с нуля.', 'First, empty savings: total equals zero. It comes before the loop; otherwise every round would start from zero again.')
C.s4.steps[1] → L3("Har aylanishda total plyus teng shu aylanishdagi narx: yig'ilgan tangalarga prices, kvadrat qavsda i qo'shiladi.", 'Каждый круг total плюс равно цена этого круга: к накопленному прибавляется prices с индексом i.', 'Each round, total plus equals this round’s price: prices at index i is added to what’s been saved.')
C.s4.steps[2] → L3("To'rtala narx qo'shildi: ellik. console.log jingalak qavsdan keyin turibdi, shuning uchun natijani bir marta chiqaradi.", 'Все четыре цены сложились: пятьдесят. console.log стоит после фигурной скобки, поэтому выводит итог один раз.', 'All four prices added up: fifty. console.log comes after the curly bracket, so it prints the result once.')
C.s4.steps[3] → L3("console.log qatorini qavs ichiga ko'chirsak-chi? U har aylanishda ishlaydi: jamg'arma qanday o'sayotgani ko'rinadi. Natija uchun esa bir marta kerak, qavsdan keyin.", 'А если перенести console.log внутрь скобок? Он сработает каждый круг — видно, как копилка растёт. А для итога нужен один раз — после скобки.', 'What if we move the console.log line inside the brackets? It runs every round, so you can see the savings grow. For the result, you need it once, after the bracket.')
C.s4.help[0] → L3("total qutisiga qarang: har aylanishda qanday o'zgaryapti?", 'Смотри на коробку total: как она меняется каждый круг?', 'Look at the total box: how does it change each round?')
C.s4.help[1] → L3("Sikldan oldin total nol. Sikl ichida plyus teng shu katakdagi narxni qo'shadi. Sikldan keyin total qutisida hamma narxlar yig'indisi turadi.", 'До цикла total — ноль. В цикле плюс равно добавляет цену текущей ячейки. После цикла в total — сумма всех.', 'Before the loop, total is zero. Inside the loop, plus equals adds the price in the current cell. After the loop, the total box holds the sum of all the prices.')
C.s4.help[2] → L3("Hayotda ham shunday: pul qutichasini eslang. Boshida u bo'sh, har kuni bor pulga yana tanga solasiz. Hammasini esa bir marta, oxirida sanaysiz.", 'В жизни так же: копилка. Сначала пустая, каждый день кладёшь монеты к тем, что уже есть. А пересчитываешь всё один раз — в конце.', 'Same in life: a money box. At first it’s empty; every day you add coins to what’s there. And you count it all once, at the end.')
```

### S5 — «Корзина лавки»
```
C.s5.eyebrow → L3("Do'kon savati", 'Корзина лавки', 'The shop basket')
C.s5.ask → L3("Hamma narxlarni qo'shadigan qatorni yig'ing", 'Собери строку, которая складывает все цены', 'Build the line that adds up all the prices')
C.s5.goal → L3("Kerak: «Jami: 50», har qanday narxlarda ham to'g'ri", 'Нужно: «Итого: 50» — и верно для любых цен', 'Goal: “Total: 50”, and right for any prices')
C.s5.say → L3("Do'kon savati: narxlar boshqa, ular nechta bo'lishi ham noma'lum. Summani yig'ib boradigan qatorni bo'lakchalardan yig'ing.", 'Корзина лавки: цены другие, и их может быть сколько угодно. Собери строку, которая копит сумму.', 'The shop basket: different prices, and there could be any number of them. Build the line that keeps adding up the sum.')
C.s5.msgs.swap → L3("Oldin qaysi qutiga yig'ishimiz yoziladi: total.", 'Сначала коробка, в которую копим, — total.', 'First comes the box we add into: total.')
C.s5.msgs.p1 → L3("Narxlarni qaysi qutiga yig'amiz?", 'Куда складываем цены? В какую коробку?', 'Which box do we add the prices into?')
C.s5.msgs.assignOnly → L3("Bitta tenglik belgisi qiymatni qaytadan soladi: total qutisida faqat oxirgi narx qoladi.", 'Один знак равно кладёт заново: в total останется только последняя цена.', 'A single equals sign puts the value in fresh: only the last price stays in total.')
C.s5.msgs.plusOnly → L3("Plyus faqat hisoblaydi, total qutisiga hech narsa solmaydi: unda nol qoladi.", 'Плюс только считает, а в total ничего не кладёт: total останется ноль.', 'Plus only calculates; it puts nothing into total, so total stays zero.')
C.s5.msgs.p2 → L3("Yig'ilganiga qo'shadigan belgi kerak.", 'Нужен знак, который добавляет к тому, что уже накоплено.', 'You need the sign that adds to what’s already saved.')
C.s5.msgs.wholeArr → L3("Bu butun narxlar javoni. Shu aylanishdagi katakdan bitta narx kerak.", 'Это вся полка цен. Нужна одна цена — из ячейки этого круга.', 'That’s the whole shelf of prices. You need one price, from this round’s cell.')
C.s5.msgs.idx → L3("i — katak raqami, narx emas. Indeksi i bo'lgan katakdagi narx kerak.", 'i — номер ячейки, а не цена. Нужна цена в ячейке с индексом i.', 'i is the cell number, not a price. You need the price in the cell with index i.')
C.s5.msgs.len → L3("Bu narxlar soni, narx emas. Shu aylanishdagi narx kerak.", 'Это число цен, а не цена. Нужна цена этого круга.', 'That’s how many prices there are, not a price. You need this round’s price.')
C.s5.msgs.p3 → L3("Bu aylanishda nima qo'shiladi?", 'Что добавить в этом круге?', 'What gets added this round?')
C.s5.hintLit → L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.')     // как в Уроке 19
C.s5.hints[0] → L3("Nimani yig'amiz? Har aylanishda nima qo'shiladi?", 'Что копим? Что добавляем каждый круг?', 'What are we adding up? What gets added each round?')
C.s5.hints[1] → L3("total qutisi, plyus teng belgisi, shu aylanishdagi narx: prices, kvadrat qavsda i.", 'Коробка total, знак плюс равно, цена этого круга — prices с индексом i.', 'The total box, the plus equals sign, this round’s price: prices at index i.')
C.s5.hints[2] → L3("Namunaga qarang: boshqa nomlar.", 'Посмотри на образец: другие имена.', 'Look at the example: different names.')
C.s5.example → 'score += points[k];'
C.s5.ok → L3("Summa o'zi hisoblanyapti: uchta narxda ham, bittada ham, beshtada ham.", 'Сумма считается сама — для трёх цен, для одной и для пяти.', 'The sum works itself out: for three prices, for one and for five.')
```

### S6 — «Найди и почини»
```
C.s6.eyebrow → L3("Topib tuzating", 'Найди и почини', 'Find and fix')
C.s6.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s6.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s6.say → L3("Yangi versiyani yukladim, uchta kodda nosozlik chiqdi. Sumka ekrani va do'kon kodlaridan buzuq qatorlarni topib, tuzatib bering.", 'Я залил новую версию — и в трёх кодах поломка. Найди сломанные строки в экране сумки и в лавке и почини.', 'I uploaded a new version, and three codes broke. Find the broken lines in the bag screen and shop code, and fix them.')

// R1 — строка 5, ReferenceError
C.s6.rounds[0].goal → L3("Kerak: qilich · qalqon · eliksir · «Oxirgisi: eliksir»", 'Нужно: меч · щит · зелье · «Последняя: зелье»', 'Goal: sword · shield · potion · “Last: potion”')
C.s6.r1say → L3("Narsalar chiqdi, keyin esa konsol qizarib ketdi. Qizil xabarda qaysi qator raqami turibdi?", 'Вещи вышли, а потом консоль покраснела. Какой номер строки в красном сообщении?', 'The things came out, then the console turned red. Which line number is in the red message?')
C.s6.rounds[0].fixNo.still → L3("Konsol yana qizardi: sikldan keyin i qutisi umuman yo'q.", 'Консоль снова красная: коробки i после цикла нет вообще.', 'The console is red again: after the loop there’s no i box at all.')
C.s6.rounds[0].fixNo.edge → L3("Indeksi length bo'lgan katak oxirgi katakdan keyin turadi: undefined. Oxirgisining indeksi bitta kam.", 'Ячейка с индексом length — после последней: undefined. Индекс последней на один меньше.', 'The cell with index length comes after the last one: undefined. The last one’s index is one less.')
C.s6.rounds[0].arrOk → L3("Sumka joyida: uchta narsa.", 'Сумка в порядке: три вещи.', 'The bag is fine: three things.')
C.s6.rounds[0].loopOk → L3("Sikl joyida: uchala narsa chiqdi.", 'Цикл в порядке: все три вещи вышли.', 'The loop is fine: all three things came out.')
C.s6.rounds[0].bodyOk → L3("Bu qator to'g'ri: har aylanishda bitta narsani chiqaradi.", 'Эта строка верна: каждый круг выводит вещь.', 'This line is right: it prints one thing each round.')
C.s6.rounds[0].wrong → L3("Bu qator joyida: u sikl tanasini yopadi. Qizil xabar qaysi qatorni ko'rsatyapti?", 'Эта строка в порядке: она закрывает тело цикла. Какую строку называет красное сообщение?', 'This line is fine: it closes the loop body. Which line does the red message point to?')     // строка 4
C.s6.rounds[0].why → L3("i qutisi faqat sikl ichida yashaydi: jingalak qavsdan keyin u yo'q. Oxirgi narsani olishda i ishlatilmaydi: inv, kvadrat qavsda inv.length minus bir.", 'Коробка i живёт только внутри цикла: после фигурной скобки её нет. Последнюю вещь берут без i: inv с индексом inv.length минус один.', 'The i box only lives inside the loop: after the curly bracket it’s gone. You get the last thing without i: inv at index inv.length minus one.')
C.s6.rounds[0].hint1 → L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?')
C.s6.rounds[0].hint2 → L3("i qutisi qayerda yashaydi? Jingalak qavsdan keyin u bormi?", 'Где живёт коробка i? Есть ли она после фигурной скобки?', 'Where does the i box live? Is it still there after the curly bracket?')

// R2 — строка 2, лишний круг
C.s6.rounds[1].goal → L3("Kerak: «1. olma» · «2. kalit» · «3. xarita»", 'Нужно: «1. яблоко» · «2. ключ» · «3. карта»', 'Goal: “1. apple” · “2. key” · “3. map”')
C.s6.r2say → L3("Sumka ekranida undefined bilan ortiqcha qator bor. Qizil xabar yo'q. Nosozlik qayerda?", 'На экране сумки лишняя строка с undefined. Красной ошибки нет. Где поломка?', 'The bag screen has an extra line with undefined. No red error. Where’s the bug?')
C.s6.rounds[1].fixNo.more → L3("Endi ortiqcha aylanish ikkita.", 'Теперь лишних кругов два.', 'Now there are two extra rounds.')
C.s6.rounds[1].fixNo.from1 → L3("Birinchi narsa yo'qoldi, undefined esa qoldi.", 'Первая вещь пропала, а undefined остался.', 'The first thing disappeared, but the undefined stayed.')
C.s6.rounds[1].arrOk → = C.s6.rounds[0].arrOk
C.s6.rounds[1].bodyOk → L3("Bu qator to'g'ri: raqam birdan, narsa indeks bo'yicha.", 'Эта строка верна: номер с единицы, вещь по индексу.', 'This line is right: the number from one, the thing by index.')
C.s6.rounds[1].wrong → L3("Bu qator joyida: u sikl tanasini yopadi. Sikl necha marta aylanyapti?", 'Эта строка в порядке: она закрывает тело цикла. Сколько кругов делает цикл?', 'This line is fine: it closes the loop body. How many rounds does the loop make?')     // строка 4
C.s6.rounds[1].why → L3("i ko'pi bilan inv.length bo'lsa, i uchgacha boradi, indeksi uch bo'lgan katak esa yo'q. Hamma narsalarni roppa-rosa aylanib chiqish uchun: i narsalar sonidan kichik.", 'Меньше или равно — и i доходит до трёх, а ячейки с индексом три нет. Ровно по всем вещам — i меньше inv.length.', 'With i at most inv.length, i reaches three, and there’s no cell with index three. To go through exactly every thing: i less than inv.length.')
C.s6.rounds[1].hint1 → L3("Sikl necha marta aylanyapti? Shartga qarang.", 'Сколько кругов делает цикл? Посмотри на условие.', 'How many rounds does the loop make? Look at the condition.')
C.s6.rounds[1].hint2 → L3("Oxirgi narsaning indeksi ikki. i qaysi songacha boradi?", 'Индекс последней вещи — два. До какого числа дойдёт i?', 'The last thing’s index is two. How far does i go?')

// R3 — строка 4, осталась последняя цена
C.s6.rounds[2].goal → L3("Kerak: «Jami: 35»", 'Нужно: «Итого: 35»', 'Goal: “Total: 35”')
C.s6.r3say → L3("Uchta narsa yigirma tangadan qimmatroq turadi. Buzuq qatorni toping.", 'Три вещи стоят дороже, чем двадцать. Найди сломанную строку.', 'Three things cost more than twenty. Find the broken line.')
C.s6.rounds[2].fixNo.plus → L3("Plyus faqat hisobladi, total qutisiga hech narsa solmadi: unda nol qolaverdi.", 'Плюс только посчитал, а в total ничего не положил — там так и остался ноль.', 'Plus only calculated; it put nothing into total, so zero stayed there.')
C.s6.rounds[2].fixNo.idx → L3("Narxlar emas, katak raqamlari qo'shildi: nol, bir, ikki.", 'Сложились номера ячеек — ноль, один, два, — а не цены.', 'The cell numbers got added, zero, one, two, not the prices.')
C.s6.rounds[2].arrOk → L3("Narxlar joyida.", 'Цены в порядке.', 'The prices are fine.')
C.s6.rounds[2].startOk → L3("Boshida nol — to'g'ri: yig'ish bo'sh jamg'armadan boshlanadi.", 'Ноль в начале — верно: копить начинают с пустой копилки.', 'Zero at the start is right: you start saving with an empty box.')
C.s6.rounds[2].loopOk → L3("Sikl uchala narxni aylanib chiqdi: xotiraga qarang.", 'Цикл прошёл по всем трём ценам — посмотри в «Память».', 'The loop went through all three prices: look at Memory.')
C.s6.rounds[2].wrong → L3("Bu qator joyida: u sikl tanasini yopadi. total har aylanishda qanday o'zgaryapti?", 'Эта строка в порядке: она закрывает тело цикла. Как меняется total каждый круг?', 'This line is fine: it closes the loop body. How does total change each round?')     // строка 5
C.s6.rounds[2].msgOk → L3("Qavsdan keyingi qator jamini bir marta chiqaradi — to'g'ri.", 'Строка после скобки выводит total один раз — верно.', 'The line after the bracket prints the total once: that’s right.')
C.s6.rounds[2].why → L3("Bitta tenglik belgisi har aylanishda total qutisiga eski narx o'rniga yangisini soladi: oxirgisi, yigirma qoldi. Plyus teng esa yig'ilganiga qo'shadi.", 'Один знак равно каждый круг кладёт в total новую цену вместо старой — осталась последняя, двадцать. Плюс равно добавляет к накопленному.', 'A single equals sign puts a new price into total every round instead of the old one, so the last one, twenty, stayed. Plus equals adds to what’s been saved.')
C.s6.rounds[2].hint1 → L3("Xotiraga qarang: total har aylanishda qanday o'zgaryapti?", 'Посмотри в «Память»: как меняется total каждый круг?', 'Look at Memory: how does total change each round?')
C.s6.rounds[2].hint2 → L3("Qaytadan soladimi yoki qo'shadimi? Qaysi belgi qo'shadi?", 'Кладёт заново или добавляет? Какой знак добавляет?', 'Does it put in fresh or add on? Which sign adds?')

C.s6.hint3Line, C.s6.hint3 → как в Уроке 19
C.s6.right → [L3('Tutib oldingiz!', 'Попалась!', 'Caught it!'), L3('Mana u!', 'Вот она!', 'There it is!'), L3("Ko'rib qoldingiz!", 'Есть!', 'Got it!')]
C.s6.ok → L3("Tuzatildi! Sumka ekrani ortiqcha qatorsiz, do'kon esa to'g'ri summa bilan.", 'Починено! Экран сумки без лишней строки, а лавка с верной суммой.', 'Fixed! The bag screen has no extra line, and the shop has the right total.')
```

### S7 — «Свой список»
```
C.s7.eyebrow → L3("O'z ro'yxatingiz", 'Свой список', 'Your own list')
C.s7.ask → L3("Ro'yxat tuzing va uni raqamlar bilan chiqaring", 'Составь список и выведи его с номерами', 'Make a list and print it with numbers')
C.s7.cards → [L3('Jamoa', 'Команда', 'Team'), L3('Menyu', 'Меню', 'Menu'), L3('Pleylist', 'Плейлист', 'Playlist')]
C.s7.ph1 → L3('elementlar', 'элементы', 'elements')
C.s7.ph2 → L3('shart', 'условие', 'condition')
C.s7.ph3 → L3('nima chiqsin', 'что вывести', 'what to print')
C.s7.say → L3("Bu safar ro'yxatni o'zingiz tuzasiz! Qanday ro'yxat bo'lishini tanlang, unga kamida uchta o'z elementingizni soling va raqamlar bilan chiqaring. Ro'yxatda nechta element bo'lsa ham, kod ishlasin. Namuna yo'q.",
 'Дальше — твоя работа, образца нет! Выбери, что за список, положи в него не меньше трёх своих элементов и выведи их с номерами. Код должен работать, сколько бы элементов ни было.',
 'This time you make the list yourself! Pick what kind of list it is, put at least three of your own elements in it, and print them with numbers. The code should work however many elements there are. No example.')
C.s7.checklist[0] → L3("Ro'yxatda kamida uchta element", 'В списке не меньше трёх элементов', 'At least three elements in the list')
C.s7.checklist[1] → L3("Aylanish element qancha bo'lsa, shuncha (length sanaydi)", 'Кругов столько, сколько элементов (считает length)', 'As many rounds as elements (length counts)')
C.s7.checklist[2] → L3("Qatorlar «1. …», «2. …»: birdan raqam va element", 'Строки «1. …», «2. …»: номер с единицы и элемент', 'Lines “1. …”, “2. …”: a number from one and the element')
C.s7.checklist[3] → L3("Qizil xabar ham, undefined ham yo'q", 'Нет красной ошибки и нет undefined', 'No red error and no undefined')
C.s7.msgs.empty1 → L3("Birinchi qatorga ro'yxat elementlarini yozing.", 'Впиши элементы списка в первую строку.', 'Type the list’s elements into line one.')
C.s7.msgs.empty2 → L3("Bo'sh joyga shart yozing.", 'Впиши условие в пропуск.', 'Type a condition into the gap.')
C.s7.msgs.empty3 → L3("console.log qavsiga nima chiqishini yozing.", 'Впиши в скобки console.log, что выводить.', 'Type what to print into console.log’s brackets.')
C.s7.msgs.cyr → CYR_JS (во всех полях, вне кавычек)
C.s7.msgs.round / curly / noBracket / noClose → = Урок 16 C.s8.msgs.*, дословно
C.s7.msgs.whole → = Урок 19 C.s4.rounds[1].msgs.whole
C.s7.msgs.assign → = Урок 19 C.s4.rounds[1].msgs.assign
C.s7.msgs.gtEq → = Урок 17 gtEq
C.s7.msgs.call → = Урок 17 C.s3.rounds[0].msgs.call
C.s7.msgs.noName → L3("length qaysi massivniki? Oldin ro'yxat nomini, keyin nuqta va length so'zini yozing.", 'Чей это length? Сначала имя списка, потом точка и length.', 'Whose length is it? First the list’s name, then a dot and length.')
C.s7.msgs.noI → = Урок 19 C.s4.rounds[1].msgs.noI
C.s7.msgs.literal3 → L3("Bu qo'lda yozilgan matn: har aylanishda bir xil narsa chiqadi. Raqam ham, element ham i orqali olinsin.", 'Это текст, написанный руками: каждый круг выходит одно и то же. Номер и элемент пусть берутся из i.', 'That’s text typed by hand: every round prints the same thing. Let the number and the element come from i.')
C.s7.msgs.wholeArr3 → L3("Har aylanishda butun ro'yxat chiqdi. Bitta element kerak: indeksi i bo'lgani.", 'Каждый круг вышел весь список. Нужен один элемент — с индексом i.', 'The whole list came out every round. You need one element: the one at index i.')
C.s7.msgs.apos / comma / syntax1 / noQuote → = Урок 16 C.s8.msgs.* (urok-16/03, п. 3), дословно
C.s7.msgs.syntax → L3("JavaScript siklni tushunmadi. Shartni va console.log qavsi ichini tekshiring.", 'JavaScript не понял цикл. Проверь условие и то, что в скобках console.log.', 'JavaScript didn’t understand the loop. Check the condition and what’s inside console.log’s brackets.')
C.s7.msgs.few → L3("Ro'yxatda kamida uchta element bo'lsin.", 'Положи в список не меньше трёх элементов.', 'Put at least three elements in the list.')
C.s7.msgs.noFn → = Урок 17 noFn, дословно
C.s7.msgs.idxWord → = Урок 16 C.s8.msgs.idxWord, дословно
C.s7.msgs.arrName → L3("Bunday nom yo'q. Ro'yxat birinchi qatordagi nom bilan ataladi, hisoblagich esa i.", 'Такого имени нет. Список называется так, как в первой строке, а счётчик — i.', 'There’s no such name. The list is called what it’s called in line one, and the counter is i.')
C.s7.msgs.forever → = Урок 19 C.s4.rounds[1].msgs.forever
C.s7.msgs.typo2 / noProp2 → = Урок 17, дословно
C.s7.msgs.never → = Урок 19 C.s4.rounds[1].msgs.never
C.s7.msgs.byHand → L3("Aylanishlar soni qo'lda yozilgan, ro'yxatlarda esa element soni har xil. Aylanish element qancha bo'lsa, shuncha bo'lsin: sonni length bilan so'rang.", 'Число кругов вписано руками, а элементов в разных списках разное число. Пусть кругов будет столько, сколько элементов: спроси length.', 'The number of rounds is typed by hand, but lists hold different numbers of elements. Make the rounds match the elements: ask length.')
C.s7.msgs.lte → L3("Ortiqcha aylanish: i elementlar soniga yetib bordi, bunday indeksli katak esa yo'q, undefined chiqdi.", 'Лишний круг: i дошёл до числа элементов, а ячейки с таким индексом нет — undefined.', 'An extra round: i reached the number of elements, and there’s no cell with that index, so undefined came out.')
C.s7.msgs.short1 → L3("Oxirgi element chiqmadi: sikl bitta aylanish oldin tugadi.", 'Последний элемент не вышел: цикл кончился на круг раньше.', 'The last element didn’t come out: the loop ended one round early.')
C.s7.msgs.count → L3("Aylanishlar soni elementlar soniga teng emas. Jadvalga qarang.", 'Кругов не столько, сколько элементов. Посмотри на таблицу.', 'The rounds don’t match the number of elements. Look at the table.')
C.s7.msgs.fromZero / glue / shift / idxOnly / noNum / format / und → тексты C.s3.rounds[1].msgs.* с заменой «narsa» → «element», «вещь» → «элемент», “thing” → “element”, «inv» → «ro'yxat nomi»:
  fromZero → L3("Raqamlar noldan boshlandi: i — bu indeks. Odamlar uchun raqam indeksdan bitta ko'p: i plyus bir.", 'Номера начались с нуля: i — это индекс. Людям нужен номер с единицы: i плюс один.', 'The numbers started at zero: i is the index. The number for people is one more than the index: i plus one.')
  glue → L3("Son matnga yopishib qoldi: birinchi qatorda bir o'rniga «01» chiqdi. Raqam — i plyus bir, uni oddiy qavsga oling.", 'Номер склеился с текстом: в первой строке вышло «01» вместо «1». Номер — i плюс один, возьми его в круглые скобки.', 'The number got glued to the text: the first line shows “01” instead of “1”. The number is i plus one; put it in round brackets.')
  shift → L3("Elementlar surilib ketdi: birinchi bo'lib ikkinchisi chiqdi, oxirida esa undefined. Raqam — i plyus bir, element esa indeksi i bo'lgani.", 'Элементы сдвинулись: первым вышел второй, а в конце undefined. Номер — i плюс один, а элемент — с индексом i.', 'The elements shifted: the second came out first, and undefined at the end. The number is i plus one, but the element is the one at index i.')
  idxOnly → L3("Element o'rniga indeks chiqdi. Element — ro'yxat nomi, kvadrat qavsda i.", 'Вместо элемента вышел индекс. Элемент — имя списка с индексом i.', 'The index came out instead of the element. The element is the list’s name at index i.')
  noNum → L3("Elementlar chiqdi, raqamlar esa yo'q.", 'Элементы вышли, а номеров нет.', 'The elements came out, but there are no numbers.')
  format → = C.s3.rounds[1].msgs.format
  und → = C.s3.rounds[1].msgs.und
C.s7.msgs.hidden → L3("Boshqa ro'yxat bilan sinab ko'rdik: kerakli javob chiqmadi. Jadvalga qarang.", 'Мы проверили с другим списком — вышло не то. Посмотри на таблицу.', 'We tried another list, and the right answer didn’t come out. Look at the table.')
C.s7.msgs.other → = C.s3.rounds[0].msgs.other
C.s7.hints[0] → L3("Oldin elementlar kvadrat qavsda. Keyin: sikl qachongacha aylanadi? Har aylanishda nima chiqadi?", 'Сначала элементы в квадратных скобках. Потом: до каких пор крутится цикл? Что выводить каждый круг?', 'First the elements in square brackets. Then: how long does the loop keep going? What prints each round?')
C.s7.hints[1] → L3("Shart: i elementlar sonidan kichik. console.log ichida: oddiy qavsda i plyus bir, nuqta va bo'sh joyli matn, indeksi i bo'lgan element.", 'Условие — i меньше длины списка. В console.log — номер i плюс один в скобках, текст с точкой и пробелом, элемент с индексом i.', 'The condition: i less than the number of elements. In console.log: i plus one in round brackets, text with a dot and a space, the element at index i.')
C.s7.hints[2] → L3("Namunaga qarang: boshqa ro'yxat va boshqa belgi. Uni o'z ro'yxatingizga moslang.", 'Посмотри на образец: другой список и другой знак. Подгони его под свой список.', 'Look at the example: a different list and a different sign. Adapt it to your list.')
C.s7.example → 'let toys = [cube, car];' (из OUT, в кавычках) · 'for (let j = 0; j < toys.length; j++)' · 'console.log((j + 1) + ") " + toys[j]);'
C.s7.ok → L3("Ro'yxatingiz tayyor: raqamlar ham, elementlar ham o'zi chiqadi, nechta bo'lsa ham!", 'Твой список готов: номера и элементы выходят сами, сколько бы их ни было!', 'Your list is ready: the numbers and elements come out by themselves, however many there are!')
```

### E2 — итог
```
C.e2.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e2.ask → L3('Massivni sikl bilan aylanib chiqish', 'Перебор массива циклом', 'Looping through an array')
C.e2.roles.loop → L3("for (let i = 0; i < inv.length; i++): hamma kataklar bo'ylab, nechta bo'lsa ham", 'for (let i = 0; i < inv.length; i++) — по всем ячейкам, сколько бы их ни было', 'for (let i = 0; i < inv.length; i++): through every cell, however many')
C.e2.roles.item → L3("inv[i]: shu aylanishdagi narsa; i — indeks; odamlar uchun raqam — i + 1", 'inv[i] — вещь этого круга; i — индекс; номер для людей — i + 1', 'inv[i]: this round’s thing; i is the index; the number for people is i + 1')
C.e2.roles.edge → L3("i <= inv.length: ortiqcha aylanish, undefined", 'i <= inv.length — лишний круг: undefined', 'i <= inv.length: an extra round, undefined')
C.e2.roles.sum → L3("total += prices[i]: sikl ichida yig'amiz, natija } dan keyin", 'total += prices[i] — копим в цикле, итог — после }', 'total += prices[i]: add up in the loop, the result after }')
C.e2.say[k:'riddle'] → L3("Yodimda, men «ko'pi bilan inv.length» hamma narsalarni roppa-rosa aylanib chiqadi, deb o'ylagandim. Aslida oxirgi katakdan keyingi joyga ham mo'ralagan ekanman! Indekslar narsalar sonidan bitta oldin tugaydi.",
 'Я ведь думал, что «меньше или равно inv.length» проходит ровно по всем вещам. А на деле я заглянул и за последнюю ячейку! Индексы кончаются на один раньше, чем число вещей.',
 'I really thought at most inv.length went through exactly every thing. Actually, I was peeking past the last cell too! Indexes end one before the number of things.')
C.e2.say[k:'loop'] → L3("Sikl noldan boshlanadi va i narsalar sonidan kichik ekan, aylanaveradi. Sumka qanday bo'lsa ham, u hamma kataklarni roppa-rosa aylanib chiqadi.", 'Цикл начинается с нуля и крутится, пока i меньше числа вещей. Какой бы ни была сумка, он пройдёт ровно по всем ячейкам.', 'The loop starts at zero and keeps going while i is less than the number of things. Whatever the bag, it goes through exactly every cell.')
C.e2.say[k:'item'] → L3("Har aylanishda i — indeks, inv, kvadrat qavsda i — shu aylanishdagi narsa. Odamlar uchun raqam — i plyus bir.", 'Каждый круг i — индекс, inv с индексом i — вещь этого круга. Номер для людей — i плюс один.', 'Each round, i is the index, and inv at index i is this round’s thing. The number for people is i plus one.')
C.e2.say[k:'edge'] → L3("Ko'pi bilan inv.length deb yozsangiz, ortiqcha aylanish bo'ladi va oxirida undefined chiqadi.", 'Напишешь «меньше или равно inv.length» — будет лишний круг и undefined в конце.', 'Write at most inv.length, and you get an extra round with undefined at the end.')
C.e2.say[k:'sum'] → L3("Yig'ish uchun total sikldan oldin nol bo'ladi, sikl ichida plyus teng bilan narx qo'shiladi, natija esa jingalak qavsdan keyin bir marta chiqadi.", 'Чтобы копить, total до цикла — ноль, в цикле плюс равно добавляет цену, а итог выходит один раз — после фигурной скобки.', 'To add up, total is zero before the loop, plus equals adds a price inside the loop, and the result prints once, after the curly bracket.')
C.e2.say[k:'own'] → L3("Mana, sizning ro'yxatingiz. Unga yana bitta element tushdi: siklga tegmadik, yangi qator esa o'zi paydo bo'ldi.", 'А вот твой список. В него попал ещё один элемент: цикл мы не трогали, а новая строка появилась сама.', 'And here’s your list. One more element landed in it: we didn’t touch the loop, and a new line appeared by itself.')
C.e2.say[k:'ownKodi'] → L3("Mana, mening menyum. Unga yana bitta narsa tushdi: siklga tegmadik, yangi qator esa o'zi paydo bo'ldi.", 'А вот моё меню. В него попала ещё одна вещь: цикл мы не трогали, а новая строка появилась сама.', 'And here’s my menu. One more thing landed in it: we didn’t touch the loop, and a new line appeared by itself.')
C.e2.say[k:null] → L3("Uddaladik! Endi o'yin istalgan sumkani aylanib chiqa oladi. Lekin sumkada hozircha faqat nomlar bor. Qilichning esa kuchi bor, eliksir qancha davolashi bor, qahramonning ismi, joni va tangalari bor. Bularning hammasini alohida massivlarda saqlash noqulay. Bitta narsa haqidagi ko'p ma'lumotni bitta qutida qanday saqlaymiz? Javobi keyingi darsda!",
 'Справились! Теперь игра пройдёт по любой сумке. Но в сумке пока только названия. А у меча есть сила, у зелья — сколько оно лечит, у героя — имя, жизни и монеты. Хранить всё это в разных массивах неудобно. Как хранить в одной коробке много сведений об одной вещи? Ответ — на следующем уроке!',
 'We did it! Now the game can go through any bag. But the bag only holds names so far. The sword has strength, the potion has how much it heals, the hero has a name, lives and coins. Keeping all that in separate arrays is awkward. How do we keep lots of information about one thing in a single box? The answer is next lesson!')
```
`UI.nextLesson` + `UI.next` = «Obyektlar: xususiyatlarni nuqta bilan olish» — печатно. В голосе мостика нет слов «obyekt» и «xususiyat».

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. Подписи таблиц прогонов по экрану.**
- В черновике есть только `UI.runBag`, а прогоны S5 — это цены, S7 — список ученика.
- Добавить `UI.runPrices` («Narxlar») и `UI.runList` («Ro'yxat»).
- Счётчики: `UI.nItems`, `UI.nPrices`, `UI.nElems`. В RU форма «вещей: {n}» снимает выбор окончания.

**B. Ключ `C.s2.ok`** — итог после трёх раундов Predict, как `C.s3.ok` в моём Уроке 19.

**C. Коробка `i` — «hisoblagich» / «i qutisi»**, как в моём Уроке 19, а не «sikl qutisi» черновика. Если `urok-19/03` выберет другое, править S3 R2 `name` и S7 `arrName`.

**D. Заголовок столбца значения в таблице кругов** — печатно из кода экрана (`inv[i]`, `dice[i]`, `prices[i]`), не перевод. Остальные столбцы — `UI.colI`, `UI.colCond`, `UI.colOut`, как в Уроке 19.

**E. Тексты ключей, у которых в черновике было только имя:**
- S3 R1: `name`, `syntax`;
- S6: `rounds[0].wrong`, `rounds[1].wrong`, `rounds[2].wrong`;
- S7: `empty1–3`, `noName`, `syntax`, `few`, `arrName`, `hidden` («ro'yxat»).

Условия срабатывания прежние.

**F. S3 R2 и S7 `glue`** — текст говорит «в первой строке вышло «01»». Это правда при любом склеивании номера с текстом: дальше выходят «11», «21». Условие ключа не меняется, проверить только, что первая строка видимого прогона начинается с «01».

**G. E2 `own` / `ownKodi`** — новый строй, чтобы не повторять `own` Урока 17. Запасная программа — «меню» (`menu`), отсюда «Mana, mening menyum».

**H. Проверить исполнителю по всему уроку:**
- нет аффикса к коду: не встречаются «i ga», «i ni», «i siz», «totalda», «console.log ni», «inv.length dan», «inv.length gacha». Можно: «i qutisi», «total qutisida», «console.log qatorini»;
- `<` в речи — смыслом «narsalar sonidan kichik» или «kichik belgisi»; `<=` — «ko'pi bilan inv.length»; «kichik yoki teng» не звучит;
- `+=` — «plyus teng», `i + 1` — «i plyus bir»;
- «aylanib chiqish» — перебор, «aylanish» — круг, «ortiqcha aylanish» — лишний круг;
- «uzunlik» нет нигде; «cho'chqacha» нет;
- числа в речи — словами, `{n}` — только в печатных `UI.n*`, `JE_UI.iter`, `JE_UI.more`;
- RU без рода ученика: «Справились», «Получилось», настоящее время в разборах;
- вещи RU- и EN-урока — из `OUT`, в коде, вариантах, целях и образцах тоже;
- слово, вещь и число ученика не звучат ни в одном ключе S3 и S7;
- в мостике E2 нет «obyekt» и «xususiyat».

## 5. Сверка с решением Урока 19

Сверил тексты Урока 20 (разделы 1–4 выше) с `docs/resheniya-js/urok-19/03-metodist-podtverzhdenie.md`, прочитанным целиком. Главное `urok-19/03` подтверждает: слова Урока 19, метки и строки движка, «darsimiz», «ko'pi bilan», `hintLit` сборки. Сверка нашла два текста S7, которые неправдивы на этом экране; ниже они заменены. Поправка уточняет ещё два условия срабатывания.

### 5.1. Что меняется в текстах Урока 20

**1. S7 `format` — свой текст вместо ссылки на `C.s3.rounds[1].msgs.format`.**
- В S7 нет карточки «Kerak»: там чек-лист, образца нет. Поэтому «Qatorni «Kerak» bilan solishtiring» на этом экране неправда.
- Ошибка того же рода, что `values` и `text` в S8 Урока 19.
- Было: `= C.s3.rounds[1].msgs.format`.
- Стало:
```
C.s7.msgs.format → L3("Oz qoldi! Raqamdan keyin nuqta va bo'sh joy bo'lsin.", 'Почти! После номера — точка и пробел.', 'Almost! After the number: a dot and a space.')
```

**2. S7 `other` — свой текст вместо ссылки на `C.s3.rounds[0].msgs.other`** (««Kerak» kartochkasiga qarang»). Причина та же, что в п. 1.
- Было: `= C.s3.rounds[0].msgs.other`.
- Стало:
```
C.s7.msgs.other → L3("Konsolda kutilgan natija chiqmadi. Qatorlar «1. …», «2. …» ko'rinishida bo'lsin: birdan raqam, nuqta, bo'sh joy va element.", 'В консоли не то. Строки должны быть вида «1. …», «2. …»: номер с единицы, точка, пробел и элемент.', 'The console doesn’t show what’s expected. The lines should look like “1. …”, “2. …”: a number from one, a dot, a space and the element.')
```

**3. RU без рода ученика — замен нет.**
- Проверил все русские строки Урока 20 на «сам», «готов», «справился» и прошедшее время второго лица.
- Формы с родом есть только у Коди: «я написал», «я залил», «я ведь думал».
- У ученика их нет: «Теперь ты!», «А ты за какой ответ?», «Получилось!», «Проверь, какую ячейку ты просишь», «Дальше — твоя работа», «Справились!».

Других расхождений с `urok-19/03` в текстах Урока 20 нет.

### 5.2. Ключи Урока 19, которые Урок 20 берёт ссылкой (подтверждены `urok-19/03`)

| Ключ Урока 20 | Ссылка | Текст uz (дословно по `urok-19/02`, раздел 3) |
|---|---|---|
| `C.s3.rounds[0].msgs.whole`, `C.s7.msgs.whole` | Урок 19 `C.s4.rounds[1].msgs.whole` | «Bu yerga faqat shart yoziladi: boshlanish ham, qadam ham allaqachon bor.» |
| `C.s3.rounds[0].msgs.assign`, `C.s7.msgs.assign` | Урок 19 `C.s4.rounds[1].msgs.assign` | «Bitta tenglik belgisi i qutisiga qiymat soladi…» |
| `C.s3.rounds[0].msgs.noI`, `C.s7.msgs.noI` | Урок 19 `C.s4.rounds[1].msgs.noI` | «Shart i haqida so'rashi kerak: u qaysi songacha o'sadi?» |
| `C.s3.rounds[0].msgs.forever`, `C.s7.msgs.forever` | Урок 19 `C.s4.rounds[1].msgs.forever` | «Sikl mingdan ortiq aylandi, shuning uchun darsimiz uni to'xtatdi…» |
| `C.s3.rounds[0].msgs.never`, `C.s7.msgs.never` | Урок 19 `C.s4.rounds[1].msgs.never` | «Shart boshidanoq false: birorta ham aylanish bo'lmadi.» |
| `C.s5.hintLit` | Урок 19 `C.s6.hintLit` (правка H) | «Yonib turgan bo'lakchani bosing.» |
| `JE_UI.iter`, `JE_UI.loopStop`, `JE_UI.more` | Урок 19, правки A, B | «{n}-aylanish», «Sikl to'xtatildi: mingdan ortiq aylanish», «… yana {n} qator» |
| `UI.colI`, `UI.colCond`, `UI.colOut` | Урок 19, правка D | «i», «shart», «konsol» |
| `C.s6.hint3Line`, `C.s6.hint3` | Урок 19 (= Урок 11) | — |

**`assign` здесь можно брать ссылкой.** В Уроке 19 у S8 свой `assign` («qutiga», без имени `i`): там ученик может назвать счётчик иначе. В Уроке 20 начало `let i = 0` стоит в коде и в S3 R1, и в S7. Счётчик всегда `i`, поэтому текст S4 R2 Урока 19 правдив.

Свой S8 `assign` Урока 19 и новый ключ `text` в Урок 20 не переносятся. Вывод S7 разбирается своими ключами по виду строк (`fromZero` … `und`), с новым `other` из п. 5.1.

### 5.3. Уточнения к разделу 4 Урока 20

- **Правка C закрыта.** `urok-19/03` подтвердил «hisoblagich» и «i qutisi». Тексты `C.s3.rounds[1].msgs.name` и `C.s7.msgs.arrName` остаются как есть.
- **Новая правка I — `whole` срабатывает и при `let`**, как в S4 R2 Урока 19 (`urok-19/03`, п. 2).
  - S3 R1, причина 3: «в `v` есть `;`, `for`, `++` или `let`».
  - S7, причина 4: то же для ¤2.
  - Без этого на `let i = 0 < inv.length` прозвучали бы `assign` или `syntax`: правда, но не о том.
- **Новая правка J — `why: 'steps'` → `other`**, как в Уроке 19 (`urok-19/03`, п. 2).
  - В S3 и S7 остановка — всегда `why: 'loop'`: сумки до шести вещей, предел шагов недостижим.
  - Если `why: 'steps'` всё же придёт, это `other`. В S7 — новый текст из п. 5.1.
- **Правка H, пункт про «Kerak».** Добавить в проверку: в S7 нет ни одного текста со словами «Kerak» / «Нужно» / “Goal”. Карточка цели есть в S3, S5 и S6, а в S7 её нет.
- **Правки A, B, D, E, F, G без изменений.** Механика Урока 19, на которую они опираются (таблица кругов, остановка, `JE_UI.*`, `C.s3.ok` после Predict, `ownKodi`), подтверждена в `urok-19/03`, п. 1.
