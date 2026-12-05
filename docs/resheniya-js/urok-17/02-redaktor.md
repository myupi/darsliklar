Агент: редактор узбекского · Область: Урок 17 JS «length и последний элемент» (`lessons/javascript/09q2-massivy.jsx`, n: 9, часть k: 2), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1
Файлы (прочитаны, ничего не менял):
- черновик методиста `docs/resheniya-js/urok-17/01-metodist.md` — целиком (H2, S1–S7, E2, payload, движок, допущения, 12 вопросов);
- окончательное решение Урока 16 `docs/resheniya-js/urok-16/03-metodist-podtverzhdenie.md` — целиком (ключи `log`, `byName`, `noInv`, `apos`, `noIdx`, `idxWord`, правка `arrType`);
- мой `urok-16/02-redaktor.md` (в контексте): слова massiv / element / narsa / katak / indeks, «kvadrat qavslar», `OUT`, зачины Урока 16;
- `docs/resheniya-js/urok-15/02-redaktor.md` — формат H2 (`askDone`, мини-консоли `opts`, `right` / `wrong`, `say[0]` / `say[1]`) и E2 (плашки, `say[k]`, мостик); правки A, I, J того же файла;
- слова и зачины Уроков 13–15, навык `/uzbekcha` — из прежней работы, не перечитывал.

Языки: uz/ru/en · Итог: тексты готовы, нужны решения методиста. Пять правок трогают данные или механику (раздел 4: B, C, D, E, G). Они на подтверждение методисту, остальные — уточнения ключей.

**Охват.**
- Экраны: H2, S1–S7, E2; `UI`, `OUT`.
- H2: `opts` мини-консолями, `right` / `wrong`, `askDone`.
- S1 и S4: все остановки показов и помощь 1-2-3.
- S2: все `no` трёх раундов, `why`, три `twin.why`, `riddle`, подсказки и `hint3`.
- S3: все причины R1 (15) и R2 (16).
- S5: все ключи таблицы промахов.
- S6: `fixNo`, «не та строка» и `why` трёх раундов.
- S7: все 22 причины, плюс `literal` и `roundBr` из правки E.
- E2: плашки, семь реплик, «Keyingi dars».

**Не проверено:**
- как голос v4 turbo читает «inv.length» (точка внутри слова), «lenght», «undefined» внутри узбекской фразы. Это покажет только прогон с сервисом озвучки;
- вывод `tekshir.mjs`: исходника урока ещё нет, прогнать после сборки.

## 1. Ответы на вопросы методиста

**1. Как назвать length.**
- **В речи:** слово остаётся «length», смысл — «elementlar soni».
- **Ввод — один раз, S1 `steps[2]`:** «length inglizchada «uzunlik» degani, massivda esa u nechta element borligini bildiradi».
- **«uzunlik» дальше не повторяю.** Методист прав: у ученика это слово про сантиметры, а нам нужно «сколько штук».
- **Число вещей:** в сюжете — «narsalar soni», в правиле — «elementlar soni».
- **Подпись в «Памяти» — «length: 4» на всех языках** (раздел 4, A). Ученик пишет `inv.length` и рядом с ячейками видит то же слово. Это имя из кода, как имя коробки `inv`, а не подпись типа. Поэтому оно не спорит с правкой `arrType` Урока 16, где «massiv» — слово языка урока.

**2. Как читать `inv.length` и `- 1`.**
- `inv.length` в тексте реплики пишется как в коде, так же как «console.log» в Уроках 13–15. Читать «inv nuqta length» не нужно: на экране то же самое, а «nuqta» в голосе разрывает слово.
- `- 1` — **«minus bir»**. Так говорят на уроках математики («besh minus bir — to'rt»), и это короче «ayirish bir».
- Арифметика вслух: «inv.length to'rt, minus bir, uch». Запятые, а не тире: тире уходит в голос точкой.
- **Формула на весь урок, без аффикса к коду:** **«Oxirgi narsaning indeksi narsalar sonidan bitta kam.»** Аффикс встаёт к узбекскому «soni», а не к «length» («length'dan» не появляется).
- Чтение `inv[inv.length - 1]` целиком: **«inv, kvadrat qavsda inv.length minus bir»**, продолжение оборота Урока 16 «inv, kvadrat qavsda nol».
- `inv[inv.length]` — «inv, kvadrat qavsda inv.length».
- RU — «inv с индексом inv.length минус один», EN — “inv at index inv.length minus one”.

**3. Разводящая фраза** «Narsa to'rtta, oxirgisining indeksi esa uch.» — принимаю. Она продолжает фразу Урока 16 «Kalit to'rtinchi narsa, uning indeksi esa uch».
- Где звучит: S2 `riddle`; R2 `why` в своём размере («Narsa oltita, oxirgisining indeksi esa besh» — нет, там короче, см. текст); плашка `last` — печатный вариант формулы.

**4. «Не функция, скобки не нужны»:** «length so'zidan keyin oddiy qavslar kerak emas: u funksiya emas, uni chaqirmaymiz». Аффикс — к «so'z». В S1 полная форма, дальше короткая: «u funksiya emas».

**5. «За краем».** «massiv chetidan tashqarida» не беру: «chet» в речи 11-летнего — «край дороги, обочина», а «tashqarida» — «на улице». Беру образ, который ученик видит в «Памяти»:
- **«oxirgi katakdan keyin»** — пунктирная ячейка-призрак стоит сразу после последней;
- в паре с формулой Урока 16: «oxirgi katakdan keyin, bunday katak yo'q, u yerda undefined»;
- нового «ya'ni» у undefined нет.

**6. «Последний».**
- **«oxirgi element»** — в правиле и на плашках, **«oxirgi narsa»** — в сюжете, как «element» / «narsa» в Уроке 16;
- «oxirgisi» — когда вещь уже названа;
- «предпоследняя» (`minus2`) — **«oxirgisidan oldingi narsa»**. «oxiridan bitta oldingi» длиннее и звучит как «за одну до конца».

**7. Загадка и признания.** Смысл методиста «промахнулся на одну ячейку» передаю образом «шагнул на ячейку дальше». Уже были: «Eshitdim…», «Aytishlaricha…», «Nima deysiz, to'g'ri aytyapmanmi?», «Sizningcha-chi?», «Siz ham shunday deysizmi?», «Siz nima deysiz?», «Ishonchim komil edi», «Mana, qayerda adashgan ekanman!», «Voy, men odamlardek…», «Sanoqda yanglishibman!», «Mening javobim ham shu edi!». Новые обороты:
- **H2 `say[0]`:** «Javobini topdim!» — Коди отвечает на свой же вопрос из мостика Урока 16. Концовка «Siz-chi, qaysi javobni tanlaysiz?»;
- **H2 `say[1]`:** «Bitta katak o'tib ketibman shekilli…» — догадка, ещё не признание;
- **H2 `right` / `wrong`:** «Sezgir ekansiz!» / «Bu gal ikkalamiz ham adashdik!»;
- **S2 `riddle`:** «Ana, gap nimada ekan!»;
- **E2 `riddle`:** «Bor-yo'g'i bitta katakka oshib ketibman!».

**8. Строки `OUT`.** Все подходят. Решения:
- RU `OUT.last` — **«Последняя: »** (к «вещь»), как «Первая: » в Уроке 16;
- уровни: Sahro, Daryo, Qasr, Vulqon, Orol — без апострофа;
- карточки S7: «Javon» / «Savat» / «Ryukzak». «ryukzak» — обычное слово в речи школьника Узбекистана, оставляю;
- хранилище в речи — **«ombor»**: «Endi ombor sizniki!». «saqlash joyi» длинно, а «quti» нельзя — это коробка-переменная курса.

**9. Название Урока 18:** «Massivlarni o'zgartirish: push va pop» / «Изменение массивов: push и pop» / “Changing arrays: push and pop”.
- Множественное число — как у Урока 16 «Massivlar va indekslar».
- Строка печатная; в мостике слов push и pop нет.

**10. Образы помощи.**
- **S1 — галерея телефона, а не корзина магазина.**
  - Корзина: «savat» уже стоит на карточке S7 (там это корзина-хранилище), получилось бы два разных «savat».
  - Галерея: у каждого ученика в телефоне написано «128 ta rasm», новое фото — и число само стало 129. Мысль «считать самому не нужно» та же.
- **S4 — очередь** («navbat») подходит: «Oxirgisi — beshinchi» верно, пока никто не подошёл, а «oxirgisi — navbat oxirida turgan odam» — всегда.

**11. «kamida beshta narsa bo'lsa»** — слово Урока 12, подходит для `goal`, `late`, `exact` и подсказки 2. Знак — «katta yoki teng belgisi».

**12. Аффиксы:**
- подходят: «levels massividan», «undefined chiqdi», «length so'zi», «length so'zidan keyin»;
- «inv massivining uzunligi» не беру (см. п. 1) → «inv massividagi narsalar soni»;
- «uzunlik besh, ayirish bir — to'rt» → «besh minus bir, to'rt»; полным предложением — «Besh minus bir to'rt bo'ladi»;
- «length» стоит подлежащим без аффикса: «length to'rt», «Uni length hisoblasin», «length narsalarni birdan sanaydi».

## 2. Замечания к замыслу

1. **S2 R2, близнец `stars = [3, 7, 5, 9, 4]`: `twin.why` говорит неправду.** Фраза «Пять — это length, а не элемент» неверна: 5 стоит в массиве на месте с индексом два. Ученик, выбравший «5» как «середину», услышит ложь. Предлагаю заменить 5 в массиве (раздел 4, B), и тогда фраза верна.
2. **E2: запасная программа и `grow` дают дубль.** Запасная программа `["olma", "kalit", "xarita"]`, а `grow` дописывает `OUT.apple`. Получится два яблока, и «последняя вещь» будет та же, что в начале массива. Смена последней вещи станет незаметной (раздел 4, C).
3. **S7: образец `toys = ["top", "kubik"]`.** «top» без апострофа по-узбекски — не «мяч» (мяч — «to'p»), а апостроф в элементах запрещён. Нужна другая вещь (раздел 4, D).
4. **S7: причины `cntHand` / `lastHand` врут на текстовой строке.** На `"kubik"` в ¤3 (видимый прогон верный, скрытый нет) `lastHand` скажет «индекс вписан руками», а индекса там нет. Предлагаю `literal` и `roundBr` из S8 Урока 16 (раздел 4, E).
5. **RU — без рода ученика.** «а код ты не трогал» (E2 `own`) → «а код остался прежним». «Заметил!» в похвалах S6 → «В яблочко!». В S3, S6, S7 прошедшего времени второго лица нет.
6. **Не повторяю дословно соседние уроки:**
   - S6 R3 `msgOk` не берёт текст `doorOk` Урока 16 («unga shunchaki navbat kelmadi: shart false bo'ldi»);
   - S6 R3 `why` не берёт «bunday buzilishni sezmay qolish oson» (S5 Урока 16);
   - мостик кончается «Keyingi dars aynan shu haqda!», а не «Keyingi darsda bilib olamiz!» (15) или «Buni keyingi darsda ochamiz!» (16).
7. **Повторы в уроке разнесены:**
   - похвалы: Sezgir ekansiz (H2) → Juda soz / Mana shu / To'g'ri payqadingiz (S2) → Ajoyib (S2 `ok`) → Zo'r (S3 R1) → Barakalla (S3 `ok`) → Ha, mana shu / Sezdingiz / Shunisi (S6) → Ombor tayyor (S7) → Barakalla (E2);
   - зачины разборов: Qarang, Hechqisi yo'q, Shoshilmang, Gap … da emas, … -ku;
   - «Endi navbat sizga!» — один раз (S3), «Diqqat qiling» в уроке нет.
8. **Слово ученика нигде не звучит.** S7 не называет ни вещь, ни число ученика. `{n}` в S3 R2 `early` берётся из фиксированного набора прогонов (3 или 4), это не ввод. `sayHide` не нужен.
9. **Риски длины на 360×640:**
   - `C.s3.rounds[0].goal`: uz 52 знака, ru 49 — две строки;
   - `C.s6.rounds[0].goal` с двумя строками консоли — две строки на всех языках;
   - `C.s7.checklist[2]`: uz длиннее ru примерно на 15%;
   - ряд «ячейки + призрак + length: 5» в H2 — риск ширины, не текста. «length: 4» короче прежнего «uzunligi: 4».
10. **Новые слова** (draft, требуют валидации узбекским методистом курса): elementlar soni; oxirgi element / oxirgi narsa; oxirgisidan oldingi; oxirgi katakdan keyin; ombor; qahramon paneli; ogohlantirish; sovrin; galereya; harfma-harf.

## 3. Тексты

Узбекский написан первым. RU — на «ты», без рода ученика, EN — на “you”. Вещи в RU- и EN-речи и в коде — `OUT`-слова своего языка (Урок 16, правка B).

### UI и OUT
```
UI.lenLabel → L3('length', 'length', 'length')          // JE_UI.len через Object.assign; на экране «length: 4» (правка A)
UI.arrType — как в Уроке 16: L3('massiv', 'массив', 'array')
UI.next → L3("Massivlarni o'zgartirish: push va pop", 'Изменение массивов: push и pop', 'Changing arrays: push and pop')
UI.runBag → L3('Sumka', 'Сумка', 'Bag')                  // первый столбец RunTable S3, RunTable2 S4
UI.runLv → L3('Darajalar', 'Уровни', 'Levels')           // RunTable S5
UI.runStore → L3('Ombor', 'Хранилище', 'Storage')        // RunTable S7
UI.nItems → L3('{n} ta narsa', 'вещей: {n}', 'items: {n}')     // строки таблиц S3, S4, S7 ({n} — размер прогона)
UI.nLevels → L3('{n} ta daraja', 'уровней: {n}', 'levels: {n}') // строки таблицы S5
UI.nextLesson, UI.unchecked, UI.twinNext, UI.mem, UI.memEmpty, UI.conEmpty, UI.expected, UI.got, UI.finish, UI.run, UI.err — как в Уроке 11.
```
```
OUT.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')
// вещи и самоцветы — как в Уроке 16: sword, shield, potion, key, map, apple, ruby, emerald, diamond
// новые подписи консоли
OUT.count → L3('Sumkada: ', 'В сумке: ', 'In the bag: ')
OUT.full → L3("Sumka to'la!", 'Сумка полна!', 'The bag is full!')
OUT.game → L3("O'yin davom etadi", 'Игра продолжается', 'The game goes on')
OUT.lastFound → L3('Oxirgi topilgan: ', 'Последняя находка: ', 'Last found: ')
OUT.level → L3('Oxirgi daraja: ', 'Последний уровень: ', 'Last level: ')
OUT.total → L3('Jami: ', 'Всего: ', 'Total: ')
OUT.last → L3('Oxirgisi: ', 'Последняя: ', 'Last: ')
// уровни S5 (без апострофа)
OUT.desert → L3('Sahro', 'Пустыня', 'Desert')
OUT.river → L3('Daryo', 'Река', 'River')
OUT.castle → L3('Qasr', 'Замок', 'Castle')
OUT.volcano → L3('Vulqon', 'Вулкан', 'Volcano')
OUT.island → L3('Orol', 'Остров', 'Island')
// образец третьей ступени S7 (правка D)
OUT.cube → L3('kubik', 'кубик', 'block')
OUT.car → L3('mashina', 'машинка', 'car')
```

### H2 — «Угадай, что выведет код»
```
C.h2.eyebrow → L3('Oxirgi narsa qayerda?', 'Где последняя вещь?', 'Where’s the last thing?')
C.h2.ask → L3('Taxmin qiling: konsolda qaysi ikki qator chiqadi?', 'Угадай: какие две строки появятся в консоли?', 'Guess: which two lines will the console show?')
C.h2.askDone → L3("Topishmoq: oxirgi narsa inv[inv.length] bo'ladimi?", 'Загадка: последняя вещь — inv[inv.length]?', 'Riddle: is the last thing inv[inv.length]?')
C.h2.opts (вещь — из OUT языка урока; на телефоне мини-консоли 2×2):
  0 ['4', 'kalit']        · ['4', 'ключ']        · ['4', 'key']          // kodi
  1 ['3', 'kalit']        · ['3', 'ключ']        · ['3', 'key']          // lenIdx
  2 ['4', 'undefined']    · ['4', 'undefined']   · ['4', 'undefined']    // верный, a = 2
  3 OUT.redErr
C.h2.right → L3('Sezgir ekansiz!', 'Вот это чутьё!', 'Good instinct!')
C.h2.wrong → L3('Bu gal ikkalamiz ham adashdik!', 'Похоже, мы оба промахнулись!', 'Looks like we both missed!')
C.h2.say[0] → L3("Salom! O'tgan dars oxirida so'radim: sumkada nechta narsa borligini va oxirgisi qaysi ekanini qanday bilamiz? Javobini topdim! Esingizdami, Chrome massiv oldida qavs ichida to'rtni ko'rsatgandi? Massiv o'zida nechta narsa borligini biladi. Buni so'rash uchun massiv nomi, nuqta va length so'zini yozamiz. Narsa to'rtta, demak, oxirgisi to'rtinchi: inv, kvadrat qavsda inv.length! Konsolda to'rt va kalit chiqadi. Siz-chi, qaysi javobni tanlaysiz?",
 'Привет! В конце прошлого урока я спросил: как узнать, сколько вещей в сумке и какая последняя? Я нашёл ответ! Помнишь четвёрку в скобках, которую Chrome показал перед массивом? Массив сам знает, сколько в нём вещей. Чтобы спросить, пишут имя массива, точку и слово length. Вещей четыре — значит, последняя четвёртая: inv с индексом inv.length! В консоли будут четыре и ключ. А ты какой ответ выберешь?',
 'Hi! At the end of last lesson I asked: how do we find out how many things are in the bag and which one is last? I’ve found the answer! Remember the four in brackets that Chrome showed before the array? An array knows how many things it holds. To ask, you write the array’s name, a dot and the word length. There are four things, so the last one is the fourth: inv at index inv.length! The console will show four and the key. Which answer do you pick?')
C.h2.say[1] → L3("To'rt, to'g'ri chiqdi. Ikkinchi qatorda esa undefined?! Xotiraga qarang: men indeksi to'rt bo'lgan katakni so'rabman, u esa uzuq chiziqli, bunday katak yo'q. Axir kalit oxirgi, to'rtinchi narsa-ku! Bitta katak o'tib ketibman shekilli… Bu darsda nega shunday bo'lganini bilib olamiz va har qanday sumkadan oxirgi narsani olishni o'rganamiz.",
 'Четыре — верно. А во второй строке undefined?! Смотри в «Память»: я спросил ячейку с индексом четыре, а она пунктирная, такой нет. Но ключ ведь последний, четвёртый! Похоже, я проскочил на одну ячейку… На этом уроке узнаем, почему так вышло, и научимся доставать последнюю вещь из сумки любого размера.',
 'Four, that’s right. But undefined on the second line?! Look at Memory: I asked for the cell with index four, and it’s dotted: there’s no such cell. But the key is the last thing, the fourth! Looks like I overshot by one cell… In this lesson we’ll find out why, and learn to get the last thing out of a bag of any size.')
```

### S1 — показ «length — сколько элементов»
```
C.s1.eyebrow → L3('length nimani biladi?', 'Что знает length', 'What length knows')
C.s1.ask → L3("Kuzatib turing: length nimani ko'rsatadi?", 'Следи: что показывает length?', 'Keep watching: what does length show?')
C.s1.askDone → L3('inv.length: massivdagi elementlar soni', 'inv.length — сколько элементов в массиве', 'inv.length: how many elements the array has')
C.s1.say → L3("Oldin shu so'z bilan tanishib olaylik: length. U sumka haqida nimani biladi? Kuzatib turing.",
 'Сначала разберёмся с этим словом — length. Что оно знает о сумке? Следи.',
 'First, let’s get to know this word: length. What does it know about the bag? Keep watching.')
C.s1.steps[0] → L3("Xotiraga qarang: kataklar yonida yangi yozuv paydo bo'ldi. O'tgan darsda uni yashirib turgandim. Massiv o'zida nechta element borligini biladi.",
 'Смотри в «Память»: рядом с ячейками новая надпись. На прошлом уроке я её прятал. Массив сам знает, сколько в нём элементов.',
 'Look at Memory: there’s a new label next to the cells. Last lesson I kept it hidden. An array knows how many elements it has.')
C.s1.steps[1] → L3("Chrome ham buni biladi: massiv oldida qavs ichida turgan to'rt aynan shu son.",
 'Chrome это тоже знает: четвёрка в скобках перед массивом — то же самое число.',
 'Chrome knows it too: the four in brackets before the array is that same number.')
C.s1.steps[2] → L3("Kodda bu sonni shunday so'raymiz: massiv nomi, nuqta va length so'zi. length inglizchada «uzunlik» degani, massivda esa u nechta element borligini bildiradi. length so'zidan keyin oddiy qavslar kerak emas: u funksiya emas, uni chaqirmaymiz. Bu massiv o'zi haqida biladigan son. To'rt chiqdi, demak, sumkada to'rtta narsa.",
 'А в коде это число спрашивают так: имя массива, точка и слово length. По-английски length — это «длина», а у массива оно значит, сколько в нём элементов. Круглые скобки после length не нужны: это не функция, её не вызывают. Это число, которое массив знает о себе. Вышло четыре — в сумке четыре вещи.',
 'In code, you ask for this number like this: the array’s name, a dot and the word length. For an array, length means how many elements it has. You don’t put round brackets after length: it isn’t a function, so you don’t call it. It’s a number the array knows about itself. It came out as four, so there are four things in the bag.')
C.s1.steps[3] → L3("Qahramon yana ikkita narsa topdi. Uchinchi qator o'sha-o'sha, javob esa olti. JavaScript har safar narsalarni o'zi qaytadan sanaydi, qo'lda sanash shart emas.",
 'Герой нашёл ещё две вещи. Третья строка та же, а ответ — шесть. JavaScript сам пересчитывает вещи при каждом запуске, считать руками не нужно.',
 'The hero found two more things. Line three is the same, but the answer is six. JavaScript counts the things again by itself every time, so you don’t have to count by hand.')
C.s1.help[0] → L3("Xotirada kataklar yonidagi yozuvga va koddagi uchinchi qatorga qarang.", 'Смотри на надпись рядом с ячейками в «Памяти» и на третью строку кода.', 'Look at the label next to the cells in Memory and at line three of the code.')
C.s1.help[1] → L3("inv.length inv massivida nechta element borligini bildiradi. Massiv nomi, nuqta va length yoziladi, qavssiz. Sumka o'zgarsa, son ham o'zi o'zgaradi.", 'inv.length — сколько элементов в массиве inv. Пишут имя массива, точку и length, без скобок. Сумка меняется — число меняется само.', 'inv.length is how many elements the inv array has. You write the array’s name, a dot and length, with no brackets. When the bag changes, the number changes by itself.')
C.s1.help[2] → L3("Hayotda ham shunday: telefoningizdagi galereyani eslang. U yerda nechta rasm borligi yozib turiladi. Yangi rasm olsangiz, son o'zi bittaga oshadi, siz sanamaysiz.", 'В жизни так же: вспомни галерею в телефоне. Там написано, сколько в ней фото. Сделаешь новое — число само станет на одно больше, считать не нужно.', 'Same in life: think of the gallery on your phone. It shows how many photos are in it. Take a new one, and the number goes up by one on its own; you don’t count.')
```

### S2 — «Что выведет консоль?»
```
C.s2.eyebrow → L3('Konsol nima deydi?', 'Что скажет консоль?', 'What will the console say?')
C.s2.ask → L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?')
C.s2.say → L3("Endi siz taxmin qilasiz: konsol nimani ko'rsatadi? Birinchi kod mening topishmog'im, faqat bitta kichik o'zgarish bilan.",
 'Теперь угадываешь ты: что покажет консоль? Первый код — моя загадка, только с одной маленькой правкой.',
 'Now you guess: what will the console show? The first code is my riddle, with just one small change.')
C.s2.right → [L3('Juda soz!', 'Отлично!', 'Very nice!'), L3('Mana shu!', 'Вот оно!', 'That’s it!'), L3("To'g'ri payqadingiz!", 'Верно подмечено!', 'Well spotted!')]
C.s2.riddle → L3("Ana, gap nimada ekan! length narsalarni biz sanagandek birdan sanaydi: bir, ikki, uch, to'rt. Indekslar esa noldan boshlanadi: nol, bir, ikki, uch. Shuning uchun oxirgi narsaning indeksi narsalar sonidan bitta kam. Narsa to'rtta, oxirgisining indeksi esa uch. Topishmoqdagi yozuv indeksi to'rt bo'lgan katakni so'radi. U oxirgi katakdan keyin, bunday katak yo'q, shuning uchun undefined chiqdi. Oxirgi narsa: inv, kvadrat qavsda inv.length minus bir.",
 'Вот оно что! length считает вещи так, как считаем мы, — с одного: один, два, три, четыре. А индексы начинаются с нуля: ноль, один, два, три. Поэтому индекс последней вещи на один меньше, чем вещей. Вещей четыре, а индекс последней — три. Запись из загадки спросила ячейку с индексом четыре. Она после последней ячейки, такой нет, поэтому вышло undefined. Последняя вещь — inv с индексом inv.length минус один.',
 'So that’s what it is! length counts things the way we do, from one: one, two, three, four. But indexes start at zero: zero, one, two, three. That’s why the last thing’s index is one less than the number of things. There are four things, but the last one’s index is three. The riddle asked for the cell with index four. That’s after the last cell, there’s no such cell, so undefined came out. The last thing is inv at index inv.length minus one.')

// R1 — разгадка (opts: OUT.potion · 'undefined' · OUT.key · '3'; верный 2)
C.s2.rounds[0].no.lenIsLast → L3("Bu yerda inv.length to'rt. To'rt minus bir uch bo'ladi, indeksi uch bo'lgan katakda esa eliksir emas, kalit turibdi.", 'Здесь inv.length — четыре. Четыре минус один — три, а в ячейке с индексом три лежит ключ, а не зелье.', 'Here inv.length is four. Four minus one is three, and the cell with index three holds the key, not the potion.')
C.s2.rounds[0].no.edge → L3("Minus bir bizni massiv ichiga qaytaradi: indeksi uch bo'lgan katak bor, unda kalit.", 'Минус один возвращает нас внутрь массива: ячейка с индексом три есть, в ней ключ.', 'Minus one brings us back inside the array: the cell with index three exists, and the key is in it.')
C.s2.rounds[0].no.idx → L3("Uch bu indeks. Kvadrat qavslar katakda turgan narsani oladi.", 'Три — это индекс. Квадратные скобки достают то, что лежит в ячейке.', 'Three is the index. Square brackets take out what’s in the cell.')
C.s2.rounds[0].why → L3("inv.length to'rt, minus bir, uch. Indeksi uch bo'lgan katakda kalit turibdi, u oxirgi narsa.", 'inv.length — четыре, минус один — три. В ячейке с индексом три — ключ, последняя вещь.', 'inv.length is four, minus one is three. The cell with index three holds the key, the last thing.')
C.s2.rounds[0].twin.why → L3("Massivda uchta element, uch minus bir, ikki. Indeksi ikki bo'lgan katakda olmos.", 'В массиве три элемента, три минус один — два. В ячейке с индексом два — алмаз.', 'The array has three elements, three minus one is two. The cell with index two holds the diamond.')

// R2 — шесть вещей (opts: OUT.map · OUT.potion · '6' · 'undefined'; верный 0)
C.s2.rounds[1].no.same3 → L3("O'tgan kodda indeks uch chiqqandi, chunki narsalar to'rtta edi. Bu yerda ular oltita: olti minus bir, besh. Indeksi besh bo'lgan katakda xarita.", 'В прошлом коде вышел индекс три, потому что вещей было четыре. Здесь их шесть: шесть минус один — пять. В ячейке с индексом пять — карта.', 'In the last code the index came out as three because there were four things. Here there are six: six minus one is five. The cell with index five holds the map.')
C.s2.rounds[1].no.len → L3("Olti bu narsalar soni. Kvadrat qavslar esa indeksi besh bo'lgan katakdagi narsani oladi.", 'Шесть — это сколько вещей. А квадратные скобки достают вещь из ячейки с индексом пять.', 'Six is how many things there are. The square brackets take the thing from the cell with index five.')
C.s2.rounds[1].no.edge → L3("Indeksi besh bo'lgan katak bor, u oxirgisi. undefined minus birsiz chiqardi.", 'Ячейка с индексом пять есть, она последняя. undefined вышел бы без минус одного.', 'The cell with index five exists; it’s the last one. undefined would come out without the minus one.')
C.s2.rounds[1].why → L3("Kod o'sha, sumka esa kattaroq. inv.length olti, minus bir, besh, indeksi besh bo'lgan katakda xarita. Yozuv sumkaga o'zi moslashdi.", 'Код тот же, а сумка больше. inv.length — шесть, минус один — пять, и в ячейке с индексом пять — карта. Запись сама подстроилась под сумку.', 'Same code, bigger bag. inv.length is six, minus one is five, and the cell with index five holds the map. The code fitted itself to the bag.')
C.s2.rounds[1].twin.why → L3("Sonlar beshta, besh minus bir, to'rt. Indeksi to'rt bo'lgan katakda to'rt soni turibdi. Besh esa sonlar soni, element emas.", 'Чисел пять, пять минус один — четыре. В ячейке с индексом четыре — число четыре. А пять — это сколько чисел, а не элемент.', 'There are five numbers, five minus one is four. The cell with index four holds the number four. Five is how many numbers there are, not an element.')     // верно только с правкой B

// R3 — номер или вещь (opts: OUT.potion · '2' · '3' · 'undefined'; верный 1)
C.s2.rounds[2].no.item → L3("Kvadrat qavslar yo'q, demak, massivdan narsa olinmaydi. Uch minus bir shunchaki ikki soni.", 'Квадратных скобок нет, значит, вещь из массива не берётся. Три минус один — просто число два.', 'There are no square brackets, so no thing is taken from the array. Three minus one is just the number two.')
C.s2.rounds[2].no.len → L3("inv.length uch, lekin kodda yana minus bir bor.", 'inv.length — три, но в коде есть ещё минус один.', 'inv.length is three, but the code has a minus one too.')
C.s2.rounds[2].no.und → L3("undefined yo'q katakni so'raganda chiqadi. Bu yerda katak so'ralmayapti, shunchaki hisoblanyapti: uch minus bir.", 'undefined бывает, когда просят ячейку, которой нет. Здесь ячейку не просят, просто считают: три минус один.', 'undefined comes out when you ask for a cell that isn’t there. Here no cell is asked for; it’s just a sum: three minus one.')
C.s2.rounds[2].why → L3("inv.length minus bir oxirgi katakning indeksi: ikki. Narsaning o'zini olish uchun bu son kvadrat qavsga qo'yiladi.", 'inv.length минус один — индекс последней ячейки, два. Чтобы получить саму вещь, этот номер ставят в квадратные скобки.', 'inv.length minus one is the last cell’s index: two. To get the thing itself, you put that number in square brackets.')
C.s2.rounds[2].twin.why → L3("Sovrinlar to'rtta, to'rt minus bir, uch. Bu indeks, sovrin emas: kvadrat qavslar yo'q.", 'Призов четыре, четыре минус один — три. Это индекс, а не приз: квадратных скобок нет.', 'There are four prizes, four minus one is three. That’s an index, not a prize: there are no square brackets.')

C.s2.hints[0] → L3("Massivda nechta narsa bor? Oxirgisining indeksi nechchi?", 'Сколько вещей в массиве? А какой индекс у последней?', 'How many things are in the array? And what’s the last one’s index?')
C.s2.hints[1] → L3("length elementlarni birdan sanaydi, indekslar noldan boshlanadi. Shuning uchun oxirgisining indeksi narsalar sonidan bitta kam. Narsa faqat son kvadrat qavsda tursa chiqadi.", 'length считает элементы с одного, индексы начинаются с нуля. Поэтому индекс последнего на один меньше, чем вещей. Вещь выходит, только если номер стоит в квадратных скобках.', 'length counts elements from one, and indexes start at zero. So the last one’s index is one less than the number of things. A thing comes out only if the number is in square brackets.')
C.s2.hint3 → L3("Tepada narsalar sanog'i, pastda indekslar. Oxirgi narsaning ustida nima turganiga qarang.", 'Сверху — счёт вещей, снизу — индексы. Посмотри, что стоит над последней вещью.', 'On top is the count of things, below are the indexes. Look at what’s above the last thing.')
C.s2.ok → L3("Ajoyib! Endi length bilan indeksni adashtirmaysiz: oxirgi narsaning indeksi narsalar sonidan bitta kam.", 'Здорово! Теперь length и индекс не перепутаешь: индекс последней вещи на один меньше, чем вещей.', 'Great! Now you won’t mix up length and the index: the last thing’s index is one less than the number of things.')     // правка F
```

### S3 — «Панель считает сама»
```
C.s3.eyebrow → L3("Panel o'zi sanaydi", 'Панель считает сама', 'The panel counts by itself')
C.s3.say → L3("Endi navbat sizga! O'yinimda qahramon paneli bor. Hozircha u sumka haqida hech narsa bilmaydi, uni o'rgating.",
 'Теперь твоя очередь! В моей игре есть панель героя. Пока она ничего не знает о сумке — научи её.',
 'Your turn! My game has a hero panel. Right now it knows nothing about the bag, so teach it.')
C.s3.msgs.cyr → CYR_JS (общий курса, кириллица только вне кавычек)

// R1 — console.log("Sumkada: " + ¤);
C.s3.rounds[0].ph → L3('kod', 'код', 'code')
C.s3.rounds[0].ask → L3("Panel sumkadagi narsalarni o'zi sanasin", 'Пусть панель сама посчитает вещи в сумке', 'Let the panel count the things in the bag by itself')
C.s3.rounds[0].goal → L3("Kerak: «Sumkada: 4», son sumka bilan birga o'zgarsin", 'Нужно: «В сумке: 4» — и число меняется вместе с сумкой', 'Goal: “In the bag: 4”, and the number changes with the bag')
C.s3.rounds[0].right → L3("Zo'r! Panel o'zi sanayapti: to'rtta narsa bo'lsa to'rt, oltita bo'lsa olti.", 'Супер! Панель считает сама: четыре вещи — четыре, шесть — шесть.', 'Awesome! The panel counts by itself: four things give four, six give six.')
C.s3.rounds[0].hints[0] → L3("Sumkada nechta narsa borligini kim yaxshi biladi? Sumkaning o'zidan so'rang.", 'Кто лучше всех знает, сколько вещей в сумке? Спроси у самой сумки.', 'Who knows best how many things are in the bag? Ask the bag itself.')
C.s3.rounds[0].hints[1] → L3("Massiv nomi, nuqta va length so'zi, qavssiz.", 'Имя массива, точка и слово length — без скобок.', 'The array’s name, a dot and the word length, with no brackets.')
C.s3.rounds[0].hints[2] → L3("Namunaga qarang: u boshqa massivdagi elementlar sonini oladi.", 'Посмотри на образец: он берёт число элементов другого массива.', 'Look at the example: it gets the number of elements in a different array.')
C.s3.rounds[0].example → 'pets.length'
C.s3.rounds[0].msgs.empty → L3("Bo'sh joyga kod yozing.", 'Впиши код в пропуск.', 'Type some code into the gap.')
C.s3.rounds[0].msgs.whole → L3("Bu qator kodda allaqachon bor. Faqat matndan keyin turadigan narsani yozing.", 'Эта строка уже есть в коде. Впиши только то, что встанет после текста.', 'That line is already in the code. Type only what goes after the text.')
C.s3.rounds[0].msgs.call → L3("length so'zidan keyin oddiy qavslar kerak emas: u funksiya emas, massiv o'zi haqida biladigan son.", 'После length круглые скобки не нужны: это не функция, а число, которое массив знает о себе.', 'You don’t need round brackets after length: it isn’t a function, it’s a number the array knows about itself.')
C.s3.rounds[0].msgs.byHand → L3("Koddagi son o'zi o'zgarmaydi, o'yinda esa sumka o'zgarib turadi. Narsalarni JavaScript o'zi sanasin. Pastdagi jadvalga qarang.", 'Число в коде само не меняется, а сумка в игре меняется. Пусть JavaScript считает вещи сам. Посмотри на таблицу внизу.', 'A number in the code doesn’t change by itself, but the bag in the game keeps changing. Let JavaScript count the things. Look at the table below.')
C.s3.rounds[0].msgs.noName → L3("length qaysi massivniki? Oldin massiv nomini, keyin nuqta va length so'zini yozing.", 'Чей это length? Сначала имя массива, потом точка и length.', 'Whose length is it? First the array’s name, then a dot and length.')
C.s3.rounds[0].msgs.item → L3("Kvadrat qavslar katakdagi narsani oladi. Sizga esa narsalar soni kerak.", 'Квадратные скобки достают вещь из ячейки. А нужно число вещей.', 'Square brackets take a thing out of a cell. You need the number of things.')
C.s3.rounds[0].msgs.minus → L3("Minus bir oxirgi narsaning indeksi uchun kerak. Bu yerda narsalar sonining o'zi kerak.", 'Минус один нужен для индекса последней вещи. А здесь нужно само число вещей.', 'Minus one is for the last thing’s index. Here you need the number of things itself.')
C.s3.rounds[0].msgs.wholeArr → L3("Butun sumka chiqib qoldi. Sizga narsalar emas, ularning soni kerak.", 'Вышла вся сумка. Нужны не вещи, а их число.', 'The whole bag came out. You need how many things there are, not the things.')
C.s3.rounds[0].msgs.typo → L3("undefined chiqdi: massivda bunday so'z yo'q. length so'zini harfma-harf tekshiring: faqat kichik lotin harflari.", 'Вышло undefined: такого слова у массива нет. Проверь слово length буква за буквой, только маленькие латинские буквы.', 'undefined came out: an array has no such word. Check the word length letter by letter, small English letters only.')
C.s3.rounds[0].msgs.noProp → L3("undefined chiqdi: massivda bunday so'z yo'q. Elementlar sonini length so'zi biladi.", 'Вышло undefined: такого слова у массива нет. Число элементов знает слово length.', 'undefined came out: an array has no such word. The word that knows the number of elements is length.')
C.s3.rounds[0].msgs.name → L3("Bunday quti yo'q. Sumkaning nomi inv.", 'Такой коробки нет. Сумка называется inv.', 'There’s no such box. The bag is called inv.')
C.s3.rounds[0].msgs.syntax → L3("JavaScript yozganingizni tushunmadi. Massiv nomi, nuqta va length: boshqa hech narsa kerak emas.", 'JavaScript не понял запись. Имя массива, точка и length — больше ничего не нужно.', 'JavaScript didn’t understand what you wrote. The array’s name, a dot and length: nothing else is needed.')
C.s3.rounds[0].msgs.hidden → L3("Bu sumka bilan to'g'ri, boshqasi bilan esa yo'q. Jadvalga qarang.", 'С этой сумкой верно, а с другой — нет. Посмотри на таблицу.', 'It’s right with this bag, but not with another. Look at the table.')
C.s3.rounds[0].msgs.other → L3("Narsalar soni chiqmadi. «Kerak» kartochkasiga qarang.", 'Вышло не число вещей. Посмотри на карточку «Нужно».', 'That’s not the number of things. Check the Goal card.')

// R2 — if (¤) { … }
C.s3.rounds[1].say → L3("Sumkada beshta joy bor. Sumka to'lganda o'yin ogohlantirsin.", 'В сумке пять мест. Пусть игра предупреждает, когда сумка полна.', 'The bag has five spaces. Let the game warn you when the bag is full.')
C.s3.rounds[1].ph → L3('shart', 'условие', 'condition')
C.s3.rounds[1].ask → L3("Shart sumka to'lganini tekshirsin", 'Пусть условие проверит, полна ли сумка', 'Let the condition check whether the bag is full')
C.s3.rounds[1].goal → L3("Kerak: sumkada kamida beshta narsa bo'lsa, «Sumka to'la!»", 'Нужно: если в сумке пять вещей или больше — «Сумка полна!»', 'Goal: if the bag has at least five things, “The bag is full!”')
C.s3.rounds[1].hints[0] → L3("Sumkada nechta narsa bor? Uni qaysi son bilan solishtiramiz?", 'Сколько вещей в сумке? С каким числом его сравнить?', 'How many things are in the bag? Which number do we compare it with?')
C.s3.rounds[1].hints[1] → L3("Chapda sumkadagi narsalar soni, keyin solishtirish belgisi va besh. «Kamida besh» degani: katta yoki teng belgisi.", 'Слева — число вещей сумки, потом знак сравнения и пять. «Пять или больше» — это знак «больше или равно».', 'On the left, the number of things in the bag, then a comparison sign and five. “At least five” means the greater-than-or-equal sign.')
C.s3.rounds[1].hints[2] → L3("Namunaga qarang: unda boshqa massiv va boshqa son.", 'Посмотри на образец: в нём другой массив и другое число.', 'Look at the example: it has a different array and a different number.')
C.s3.rounds[1].example → 'cups.length >= 3'
C.s3.rounds[1].msgs.empty → L3("Shart qavslari ichiga shart yozing.", 'Впиши условие в скобки.', 'Type a condition inside the brackets.')
C.s3.rounds[1].msgs.whole2 → L3("Bu qator kodda allaqachon bor. Faqat shart qavslari ichida turadigan narsani yozing.", 'Эта строка уже есть в коде. Впиши только то, что стоит в скобках условия.', 'That line is already in the code. Type only what goes inside the condition’s brackets.')
C.s3.rounds[1].msgs.call → = C.s3.rounds[0].msgs.call
C.s3.rounds[1].msgs.assign → L3("Bitta tenglik belgisi qiymatni joyiga qo'yadi, solishtirmaydi. Bu yerda solishtirish belgisi kerak.", 'Один знак равно кладёт значение, а не сравнивает. Здесь нужен знак сравнения.', 'A single equals sign sets a value; it doesn’t compare. You need a comparison sign here.')
C.s3.rounds[1].msgs.noLen → L3("Shartga sumkadagi narsalar soni kerak. Uni sumkaning o'zidan so'rang.", 'Условию нужно число вещей в сумке. Спроси его у самой сумки.', 'The condition needs the number of things in the bag. Ask the bag itself.')
C.s3.rounds[1].msgs.noName → = C.s3.rounds[0].msgs.noName
C.s3.rounds[1].msgs.typo → = C.s3.rounds[0].msgs.typo
C.s3.rounds[1].msgs.noProp → = C.s3.rounds[0].msgs.noProp
C.s3.rounds[1].msgs.name → = C.s3.rounds[0].msgs.name
C.s3.rounds[1].msgs.syntax2 → L3("JavaScript shartni tushunmadi. Chapda narsalar soni, keyin solishtirish belgisi va son.", 'JavaScript не понял условие. Слева число вещей, потом знак сравнения и число.', 'JavaScript didn’t understand the condition. On the left, the number of things, then a comparison sign and a number.')
C.s3.rounds[1].msgs.early → L3("Ogohlantirish sumkada {n} ta narsa bo'lganda chiqdi, sumka esa hali to'la emas.", 'Предупреждение вышло, когда вещей было {n}, а сумка ещё не полна.', 'The warning came out with {n} things, but the bag isn’t full yet.')     // {n} — из прогонов (3 или 4)
C.s3.rounds[1].msgs.late → L3("Roppa-rosa beshta narsa: sumka allaqachon to'la, ogohlantirish esa yo'q. Besh ham hisobga kiradi.", 'Ровно пять вещей — сумка уже полна, а предупреждения нет. Пять тоже считается.', 'Exactly five things: the bag is already full, but there’s no warning. Five counts too.')
C.s3.rounds[1].msgs.exact → L3("Beshta narsa bilan chiqdi, yettitasi bilan chiqmadi. Kamida beshta bo'lsa, chiqishi kerak.", 'С пятью вещами вышло, а с семью — нет. Нужно «пять или больше».', 'It came out with five things but not with seven. It should come out for at least five.')
C.s3.rounds[1].msgs.never → L3("Ogohlantirish hech qaysi sumkada chiqmadi. Solishtirish belgisi va sonni tekshiring.", 'Предупреждения нет ни с какой сумкой. Проверь знак сравнения и число.', 'The warning didn’t come out for any bag. Check the comparison sign and the number.')
C.s3.rounds[1].msgs.other2 → L3("Konsolda boshqa natija. «Kerak» kartochkasiga qarang.", 'В консоли другой результат. Посмотри на карточку «Нужно».', 'The console shows something else. Check the Goal card.')

C.s3.ok → L3("Barakalla! length oddiy son: uni matnga yopishtirsa ham, shartda solishtirsa ham bo'ladi. O'yin har qanday sumkani o'zi tekshiradi.",
 'Ура! length — обычное число: его можно склеить с текстом и сравнить в условии. И сумку любого размера игра проверит сама.',
 'Hooray! length is an ordinary number: you can join it to text and compare it in a condition. And the game checks a bag of any size by itself.')
```

### S4 — показ «Последняя вещь в меняющейся сумке»
```
C.s4.eyebrow → L3('Oxirgi topilgan', 'Последняя находка', 'Last found')
C.s4.ask → L3("Kuzatib turing: oxirgi topilgan narsa to'g'ri chiqadimi?", 'Следи: правильно ли выйдет последняя находка?', 'Keep watching: will the last find come out right?')
C.s4.askDone → L3("Oxirgi narsa: inv[inv.length - 1], sumka qanday bo'lmasin", 'Последняя вещь — inv[inv.length - 1], какой бы ни была сумка', 'The last thing is inv[inv.length - 1], whatever the bag')
C.s4.say → L3("Qahramon xarita topdi, sumkada endi beshta narsa. «Oxirgi topilgan» qatorini esa narsalar to'rtta bo'lganda yozgandim. Qani, u nimani ko'rsatarkin?",
 'Герой нашёл карту — в сумке пять вещей. А строку «последняя находка» я писал, когда их было четыре. Посмотрим, что она покажет.',
 'The hero found a map, so there are five things in the bag. But I wrote the “last found” line when there were four. Let’s see what it shows.')
C.s4.steps[0] → L3("Konsol aytyapti: oxirgi topilgan narsa kalit. Lekin oxirida xarita turibdi-ku! Uchni men narsalar to'rtta bo'lganda qo'lda yozgandim. Sumka kattalashdi, koddagi son esa o'sha-o'sha.",
 'Консоль говорит: последняя находка — ключ. А последней лежит карта! Тройку я вписал руками, когда вещей было четыре. Сумка выросла, а число в коде — нет.',
 'The console says the last find is the key. But the map is at the end! I typed the three by hand when there were four things. The bag grew, but the number in the code didn’t.')
C.s4.steps[1] → L3("Endi JavaScript o'zi hisoblasin. inv.length besh, minus bir, to'rt, indeksi to'rt bo'lgan katakda xarita.",
 'А теперь пусть JavaScript посчитает сам. inv.length — пять, минус один — четыре, и в ячейке с индексом четыре — карта.',
 'Now let JavaScript work it out. inv.length is five, minus one is four, and the cell with index four holds the map.')
C.s4.steps[2] → L3("Har xil sumkalarda tekshiramiz. Uch faqat to'rtta narsali sumkaga to'g'ri keladi: ikkitasida undefined chiqadi, beshta va oltitasida boshqa narsa. inv.length minus bir esa har safar oxirgisiga tushadi.",
 'Проверим на разных сумках. Тройка верна только для сумки из четырёх вещей: с двумя выходит undefined, с пятью и шестью — не та вещь. А inv.length минус один каждый раз попадает в последнюю.',
 'Let’s test different bags. Three is right only for a bag of four things: with two you get undefined, with five or six the wrong thing. inv.length minus one hits the last thing every time.')
C.s4.steps[3] → L3("Demak, sumka o'zgarishi mumkin bo'lsa, oxirgi narsaning indeksi qo'lda yozilmaydi. Uni length hisoblaydi.",
 'Итак: если сумка может меняться, индекс последней вещи руками не пишут. Его считает length.',
 'So: if the bag can change, you don’t type the last thing’s index by hand. length works it out.')
C.s4.help[0] → L3("Qaysi katak yonayotganiga va qaysi biri oxirgi ekaniga qarang. Pastdagi jadvalga ham: qayerda qizil?", 'Смотри, какая ячейка горит и какая последняя. И на таблицу внизу: где красное?', 'Look at which cell lights up and which one is last. And at the table below: where’s the red?')
C.s4.help[1] → L3("Qo'lda yozilgan son sumka o'zgarganda o'zgarmaydi. inv.length qiymatini esa JavaScript har safar qaytadan hisoblaydi. Shuning uchun inv.length minus bir doim oxirgi katakning indeksi bo'ladi.", 'Число, вписанное руками, не меняется, когда меняется сумка. А inv.length JavaScript считает заново при каждом запуске. Поэтому inv.length минус один — всегда индекс последней ячейки.', 'A number typed by hand doesn’t change when the bag changes. But JavaScript works out inv.length again on every run. That’s why inv.length minus one is always the last cell’s index.')
C.s4.help[2] → L3("Hayotda ham shunday: kassadagi navbatni eslang. «Oxirgisi beshinchi» degan gap birov kelguncha to'g'ri. «Oxirgisi navbat oxirida turgan odam» degan gap esa doim to'g'ri.", 'В жизни так же: вспомни очередь в кассу. «Последний — пятый» верно, пока никто не подошёл. А «последний — тот, кто стоит в конце» верно всегда.', 'Same in life: think of a queue at the checkout. “The last one is fifth” is true until someone else joins. “The last one is whoever stands at the end” is always true.')
```

### S5 — «Последний уровень»
```
C.s5.eyebrow → L3('Oxirgi daraja', 'Последний уровень', 'The last level')
C.s5.ask → L3("Oxirgi darajani oladigan yozuvni yig'ing", 'Собери, как достать последний уровень', 'Build the code that gets the last level')
C.s5.goal → L3("Kerak: oxirgi o'tilgan daraja, darajalar nechta bo'lmasin", 'Нужно: последний пройденный уровень — при любом числе уровней', 'Goal: the last level played, however many levels there are')
C.s5.say → L3("Yangi vazifa: o'yin bosib o'tilgan darajalarni eslab qoladi. Qahramon nechta daraja o'tmasin, ekranda oxirgisi chiqsin. Yozuvni bo'lakchalardan yig'ing.",
 'Новая задача: игра помнит пройденные уровни. На экране должен быть последний, сколько бы уровней герой ни прошёл. Собери запись из кусочков.',
 'New task: the game remembers the levels you’ve played. The screen should show the last one, however many levels the hero has passed. Build the code from the pieces.')
C.s5.msgs.otherArr → L3("Bu kodda inv sumkasi yo'q. Darajalar levels massivida turibdi.", 'Сумки inv в этом коде нет. Уровни лежат в массиве levels.', 'There’s no inv bag in this code. The levels are in the levels array.')
C.s5.msgs.p1 → L3("Oldin darajani qaysi massivdan olishimizni yozing: uning nomini.", 'Сначала имя массива, из которого берём уровень.', 'First, the name of the array we take the level from.')
C.s5.msgs.p2 → L3("Nomdan keyin kvadrat qavs keladi: ichida indeks bo'ladi.", 'После имени — квадратная скобка: в ней будет индекс.', 'After the name comes a square bracket: the index goes inside.')
C.s5.msgs.handNum → L3("Qo'lda yozilgan indeks faqat bitta ro'yxatga mos keladi. Uni length hisoblasin.", 'Индекс руками подойдёт только одному списку. Пусть его посчитает length.', 'An index typed by hand fits only one list. Let length work it out.')
C.s5.msgs.call → L3("length so'zidan keyin oddiy qavslar kerak emas: u funksiya emas.", 'После length круглые скобки не нужны: это не функция.', 'You don’t need round brackets after length: it isn’t a function.')
C.s5.msgs.early → L3("Kvadrat qavs ichi hali bo'sh. Darajalar sonidan boshlang.", 'Внутри квадратных скобок пока пусто. Начни с числа уровней.', 'There’s nothing inside the square brackets yet. Start with the number of levels.')
C.s5.msgs.p3 → L3("Bu yerga indeks kerak. Darajalar sonidan boshlang.", 'Здесь нужен индекс. Начни с числа уровней.', 'An index goes here. Start with the number of levels.')
C.s5.msgs.plus → L3("Qo'shish belgisi yanada uzoqqa olib ketadi: u yerda katak yo'q.", 'Плюс уведёт ещё дальше: там ячеек нет.', 'A plus takes you even further: there are no cells there.')
C.s5.msgs.edgeClose → L3("Hozir yopsangiz, indeksi darajalar soniga teng katak chiqadi. U oxirgi katakdan keyin, bunday katak yo'q: undefined. Topishmoqni eslang.", 'Если закрыть сейчас, выйдет ячейка с индексом, равным числу уровней. Она после последней ячейки, такой нет — undefined. Вспомни загадку.', 'If you close it now, you get the cell whose index equals the number of levels. It’s after the last cell, there’s no such cell: undefined. Remember the riddle.')
C.s5.msgs.p4 → L3("Oxirgi darajaning indeksi darajalar sonidan bitta kam. Qaysi belgi kamaytiradi?", 'Индекс последнего уровня на один меньше, чем уровней. Какой знак уменьшает?', 'The last level’s index is one less than the number of levels. Which sign makes a number smaller?')
C.s5.msgs.zero → L3("Nolni ayirsangiz, hech narsa o'zgarmaydi: yana oxirgi katakdan keyin chiqib qolasiz.", 'Минус ноль ничего не меняет — снова окажешься после последней ячейки.', 'Taking away zero changes nothing: you end up after the last cell again.')
C.s5.msgs.p5 → L3("Oxirgi darajaning indeksi darajalar sonidan nechtaga kam?", 'Насколько индекс последнего уровня меньше числа уровней?', 'How much smaller is the last level’s index than the number of levels?')
C.s5.msgs.close → L3("Indeks tayyor, kvadrat qavsni yoping.", 'Индекс готов — закрой квадратную скобку.', 'The index is ready, so close the square bracket.')
C.s5.hintLit → L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.')
C.s5.hints[0] → L3("Ro'yxatda nechta daraja bor? Oxirgisining indeksi nechchi?", 'Сколько уровней в списке? Какой индекс у последнего?', 'How many levels are in the list? What’s the last one’s index?')
C.s5.hints[1] → L3("Oxirgi element: massiv nomi, kvadrat qavslar, ichida elementlar soni minus bir.", 'Последний элемент: имя массива, квадратные скобки, в них число элементов минус один.', 'The last element: the array’s name, square brackets, and inside them the number of elements minus one.')
C.s5.hints[2] → L3("Namunaga qarang: boshqa massiv, yozilishi esa bir xil.", 'Посмотри на образец: массив другой, а записано так же.', 'Look at the example: a different array, written the same way.')
C.s5.example → 'let cars = ["A", "B"];   ·   console.log(cars[cars.length - 1]);'
C.s5.ok → L3("Oxirgi daraja topildi: uchta darajada ham, beshtasida ham, bittasida ham. Yozuv bitta, har qanday ro'yxatda ishlaydi.",
 'Последний уровень найден — и при трёх, и при пяти, и при одном. Запись одна, а работает для любого списка.',
 'The last level is found: with three, with five and with just one. One piece of code works for any list.')
```

### S6 — «Найди и почини»
```
C.s6.eyebrow → L3('Panelni tuzating', 'Почини панель', 'Fix the panel')
C.s6.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s6.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s6.say → L3("Panelim uch joydan ishdan chiqibdi. Har bir kodda buzuq qatorni toping-da, tuzating.",
 'Моя панель сломалась в трёх местах. В каждом коде найди сломанную строку и почини.',
 'My panel has broken in three places. In each code, find the broken line and fix it.')

// R1 — строка 2, inv.length() → TypeError
C.s6.rounds[0].goal → L3("Kerak: «Sumkada: 3» · «Oxirgisi: eliksir»", 'Нужно: «В сумке: 3» · «Последняя: зелье»', 'Goal: “In the bag: 3” · “Last: potion”')
C.s6.r1say → L3("Konsol qizarib ketdi. Qizil xabar qaysi qatorni ko'rsatyapti, o'qing-chi.", 'Консоль покраснела. Прочитай, какую строку называет красное сообщение.', 'The console turned red. Read which line the red message points to.')
C.s6.rounds[0].fixNo.case → L3("Katta L bilan bu boshqa so'z, massivda u yo'q, shuning uchun undefined chiqdi. length kichik harflar bilan yoziladi.", 'Большая L — это уже другое слово, у массива его нет, вот и undefined. length пишут маленькими буквами.', 'With a capital L it’s a different word that the array doesn’t have, so undefined came out. length is written in small letters.')
C.s6.rounds[0].fixNo.len → L3("JavaScript bunday so'zni bilmaydi. Elementlar sonini massivning o'zi biladi: nom, nuqta va length.", 'Такого слова в JavaScript нет. Число элементов знает сам массив: имя, точка, length.', 'JavaScript doesn’t know that word. The array itself knows the number of elements: name, dot, length.')
C.s6.rounds[0].arrOk → L3("Sumka joyida: uchta narsa, vergul bilan.", 'Сумка в порядке: три вещи через запятую.', 'The bag is fine: three things with commas.')
C.s6.rounds[0].belowRt → L3("Bu qatorga navbat yetmadi: ikkinchi qatorda qizil xabar chiqdi.", 'До этой строки очередь не дошла: на второй строке красная ошибка.', 'This line never got its turn: there’s a red error on line two.')
C.s6.rounds[0].why → L3("length funksiya emas, bu massiv o'zi haqida biladigan son. U qavssiz yoziladi. Oddiy qavslar faqat funksiyani chaqirish uchun.", 'length — не функция, а число, которое массив знает о себе. Его пишут без скобок. Круглые скобки — только для вызова функции.', 'length isn’t a function, it’s a number the array knows about itself. It’s written with no brackets. Round brackets are only for calling a function.')
C.s6.rounds[0].hint1 → L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?')
C.s6.rounds[0].hint2 → L3("length so'zidan keyin nima turibdi? U kerakmi?", 'Что стоит сразу после length? Нужно ли это?', 'What comes right after length? Is it needed?')

// R2 — строка 3, inv[inv.length] → undefined
C.s6.rounds[1].goal → L3("Kerak: «Sumkada: 4» · «Oxirgisi: kalit»", 'Нужно: «В сумке: 4» · «Последняя: ключ»', 'Goal: “In the bag: 4” · “Last: key”')
C.s6.r2say → L3("Narsa to'rtta, oxirgisi esa undefined. Qizil xabar yo'q. Buzilish qayerda?", 'Вещей четыре, а последняя — undefined. Красной ошибки нет. Где поломка?', 'There are four things, but the last one is undefined. No red error. Where’s the bug?')
C.s6.rounds[1].fixNo.plus → L3("Qo'shish belgisi yanada uzoqqa olib ketadi. Oxirgi narsaning indeksi narsalar sonidan bitta kam.", 'Плюс уводит ещё дальше. Индекс последней вещи на один меньше, чем вещей.', 'A plus takes you even further. The last thing’s index is one less than the number of things.')
C.s6.rounds[1].fixNo.minus2 → L3("Minus ikki oxirgisidan oldingi narsani oladi. Oxirgisining indeksi narsalar sonidan bitta kam.", 'Минус два — это предпоследняя вещь. Индекс последней на один меньше, чем вещей.', 'Minus two gets the second-to-last thing. The last one’s index is one less than the number of things.')
C.s6.rounds[1].arrOk → L3("Sumka joyida: to'rtta narsa, kalit oxirgisi.", 'Сумка в порядке: четыре вещи, ключ последний.', 'The bag is fine: four things, and the key is last.')
C.s6.rounds[1].lenOk → L3("Bu qator to'g'ri aytdi: to'rt. Muammo oxirgi narsani oladigan qatorda.", 'Эта строка честно сказала: четыре. Беда там, где берут последнюю вещь.', 'This line told the truth: four. The trouble is where the last thing is taken.')
C.s6.rounds[1].why → L3("Narsa to'rtta, indekslar esa noldan uchgacha. inv, kvadrat qavsda inv.length indeksi to'rt bo'lgan katakni so'raydi, u oxirgi katakdan keyin. Oxirgisi: inv.length minus bir.", 'Вещей четыре, а индексы — от нуля до трёх. inv с индексом inv.length спрашивает ячейку с индексом четыре, а она после последней. Последняя — inv.length минус один.', 'There are four things, and the indexes go from zero to three. inv at index inv.length asks for the cell with index four, which is after the last cell. The last one is inv.length minus one.')
C.s6.rounds[1].hint1 → L3("Oxirida qaysi narsa chiqishi kerak? Uni qaysi qator oladi?", 'Какая вещь должна выйти последней? Какая строка её достаёт?', 'Which thing should come out as the last? Which line takes it?')
C.s6.rounds[1].hint2 → L3("Narsa nechta va oxirgisining indeksi nechchi? Kvadrat qavsdagisi bilan solishtiring.", 'Сколько вещей и какой индекс у последней? Сравни с тем, что в квадратных скобках.', 'How many things are there, and what’s the last one’s index? Compare with what’s in the square brackets.')

// R3 — строка 2, inv.lenght >= 5 → false
C.s6.rounds[2].goal → L3("Kerak: «Sumka to'la!» · «O'yin davom etadi»", 'Нужно: «Сумка полна!» · «Игра продолжается»', 'Goal: “The bag is full!” · “The game goes on”')
C.s6.r3say → L3("Sumkada beshta narsa, ogohlantirish esa yo'q. Konsol ham qizarmadi. Buzuq qatorni toping.", 'В сумке пять вещей, а предупреждения нет. И консоль не красная. Найди сломанную строку.', 'There are five things in the bag, but no warning. And the console isn’t red. Find the broken line.')
C.s6.rounds[2].fixNo.sign → L3("Gap belgida emas. inv.lenght undefined beradi, shart yana false.", 'Дело не в знаке. inv.lenght даёт undefined, и условие снова false.', 'It’s not the sign. inv.lenght gives undefined, so the condition is false again.')
C.s6.rounds[2].fixNo.call → L3("length so'zidan keyin oddiy qavslar kerak emas: konsol qizarib ketdi.", 'После length круглые скобки не нужны — консоль покраснела.', 'You don’t need round brackets after length: the console turned red.')
C.s6.rounds[2].arrOk → L3("Sumkada beshta narsa, u to'la. Unda shart nimaga false berdi?", 'В сумке пять вещей — она полна. Почему же условие дало false?', 'There are five things in the bag, so it’s full. Then why did the condition give false?')
C.s6.rounds[2].msgOk → L3("Bu qator to'g'ri, faqat shart false bo'lgani uchun bajarilmadi.", 'Эта строка в порядке, просто условие дало false, и до неё не дошло.', 'This line is fine; it just didn’t run because the condition was false.')
C.s6.rounds[2].wrong → L3("Bu qator joyida. Hisobga qarang: shart nimaga aylandi?", 'Эта строка в порядке. Посмотри в «Расчёт»: во что превратилось условие?', 'This line is fine. Look at the Calculation: what did the condition turn into?')     // строки 4, 5
C.s6.rounds[2].why → L3("Harflar o'rni almashib qolgan: lenght. Massivda bunday so'z yo'q, JavaScript indamay undefined beradi, shart esa false bo'ladi. Qizil xabar chiqmaydi, shuning uchun bunday harf almashuvini payqamay qolish oson. Hisob qatoriga qarang.", 'Буквы перепутались: lenght. Такого слова у массива нет, JavaScript молча даёт undefined, и условие — false. Красной ошибки нет, поэтому такую перестановку букв легко не заметить. Смотри в «Расчёт».', 'Two letters swapped places: lenght. The array has no such word, so JavaScript quietly gives undefined and the condition is false. No red error comes up, so a swap like this is easy to miss. Look at the Calculation.')
C.s6.rounds[2].hint1 → L3("Hisobga qarang: shart nimaga aylandi?", 'Посмотри в «Расчёт»: во что превратилось условие?', 'Look at the Calculation: what did the condition turn into?')
C.s6.rounds[2].hint2 → L3("Nuqtadan keyingi so'zni harfma-harf o'qing.", 'Прочитай слово после точки буква за буквой.', 'Read the word after the dot letter by letter.')

C.s6.hint3Line, C.s6.hint3 → как в Уроке 11 («Yonib turgan qatorni bosing.» / «Yonib turgan tuzatishni tanlang.»)
C.s6.right → [L3('Ha, mana shu!', 'Да, вот эта!', 'Yes, this one!'), L3('Sezdingiz!', 'В яблочко!', 'You spotted it!'), L3('Shunisi!', 'Она и есть!', 'This is it!')]
C.s6.ok → L3("Panel yana to'g'ri gapiryapti: narsalar soni ham, oxirgisi ham, ogohlantirish ham joyida.",
 'Панель снова говорит правду: и число вещей, и последняя, и предупреждение на месте.',
 'The panel tells the truth again: the number of things, the last one and the warning are all in place.')
```

### S7 — «Своё хранилище»
```
C.s7.eyebrow → L3("O'z omboringiz", 'Своё хранилище', 'Your own storage')
C.s7.ask → L3("Ombor yarating: narsalar soni va oxirgisi o'zi chiqsin", 'Создай хранилище: пусть число вещей и последняя выходят сами', 'Create a storage where the number of things and the last one come out by themselves')
C.s7.cards → [L3('Javon', 'Полка', 'Shelf'), L3('Savat', 'Корзина', 'Basket'), L3('Ryukzak', 'Рюкзак', 'Backpack')]     // shelf, basket, pack
C.s7.ph1 → L3('massiv', 'массив', 'array')
C.s7.ph2 → L3('son', 'число', 'number')
C.s7.ph3 → L3('element', 'элемент', 'element')
C.s7.say → L3("Endi ombor sizniki! Unga o'z narsalaringizni soling, kamida uchta. O'yin narsalar nechtaligini o'zi aytsin va oxirgisini ko'rsatsin. Narsalar ko'paysa ham, kod ishlayversin. Bu safar namuna yo'q.",
 'Теперь хранилище твоё! Положи в него свои вещи, не меньше трёх. Пусть игра сама скажет, сколько их, и покажет последнюю. Код должен работать, даже если вещей станет больше. Образца нет.',
 'Now the storage is yours! Put your own things in it, at least three. Let the game say how many there are and show the last one. The code should keep working even if there are more things. No example this time.')
C.s7.checklist[0] → L3("Massivda kamida uchta element", 'В массиве не меньше трёх элементов', 'At least three elements in the array')
C.s7.checklist[1] → L3("«Jami:» qatoridagi sonni length sanaydi", 'В строке «Всего:» число считает length', 'In the “Total:” line, length does the counting')
C.s7.checklist[2] → L3("«Oxirgisi:» qatorida oxirgi narsa, length orqali olingan", 'В строке «Последняя:» — последняя вещь, взятая через length', 'The “Last:” line shows the last thing, taken using length')
C.s7.checklist[3] → L3("Konsolda qizil xabar ham, undefined ham yo'q", 'В консоли нет ни красной ошибки, ни undefined', 'No red error and no undefined in the console')
C.s7.msgs.empty1 → L3("Birinchi qatorga massiv yozing.", 'Впиши массив в первую строку.', 'Type an array into line one.')
C.s7.msgs.empty2 → L3("Ikkinchi qatorga narsalar sonini oladigan kod yozing.", 'Впиши во вторую строку код, который узнаёт число вещей.', 'Type the code that gets the number of things into line two.')
C.s7.msgs.empty3 → L3("Uchinchi qatorga oxirgi narsani oladigan kod yozing.", 'Впиши в третью строку код, который достаёт последнюю вещь.', 'Type the code that gets the last thing into line three.')
C.s7.msgs.cyr → CYR_JS (вне кавычек)
C.s7.msgs.round → L3("Massiv oddiy qavslarda emas, kvadrat qavslarda yoziladi.", 'Массив пишут не в круглых, а в квадратных скобках.', 'An array goes in square brackets, not round ones.')
C.s7.msgs.curly → L3("Massiv jingalak qavslarda emas, kvadrat qavslarda yoziladi.", 'Массив пишут не в фигурных, а в квадратных скобках.', 'An array goes in square brackets, not curly ones.')
C.s7.msgs.noBracket → L3("Massiv kvadrat qavs bilan boshlanadi.", 'Массив начинается с квадратной скобки.', 'An array starts with a square bracket.')
C.s7.msgs.noClose → L3("Massivni kvadrat qavs bilan yoping.", 'Закрой массив квадратной скобкой.', 'Close the array with a square bracket.')
C.s7.msgs.call → = C.s3.rounds[0].msgs.call
C.s7.msgs.noName → L3("length qaysi massivniki? Oldin ombor nomini, keyin nuqta va length so'zini yozing.", 'Чей это length? Сначала имя хранилища, потом точка и length.', 'Whose length is it? First the storage’s name, then a dot and length.')
C.s7.msgs.roundBr → L3("Oddiy qavslar funksiyani chaqiradi. Katak raqami kvadrat qavsda yoziladi.", 'Круглые скобки вызывают функцию. Номер ячейки пишут в квадратных скобках.', 'Round brackets call a function. The cell number goes in square brackets.')     // правка E
C.s7.msgs.literal → L3("Bu qo'lda yozilgan matn. Narsani ombordan indeks bilan oling.", 'Это текст, написанный руками. Достань вещь из хранилища по индексу.', 'That’s text typed by hand. Take the thing out of the storage by its index.')     // правка E
C.s7.msgs.apos → = C.s8.msgs.apos Урока 16 (дословно)
C.s7.msgs.comma → L3("Narsalar o'rtasida vergul yo'q. Konsoldagi qizil xabar ham birinchi qatorni ko'rsatyapti.", 'Между вещами нет запятой. Красное сообщение в консоли тоже указывает на первую строку.', 'There’s no comma between the things. The red message in the console points to line one too.')
C.s7.msgs.syntax1 → L3("Konsolda qizil xabar chiqdi: JavaScript massivni tushunmadi. Shaklini tekshiring: kvadrat qavs, qo'shtirnoqdagi narsalar vergul bilan, yana kvadrat qavs.", 'В консоли красное сообщение: JavaScript не понял массив. Проверь вид: квадратная скобка, вещи в кавычках через запятую, снова квадратная скобка.', 'There’s a red message in the console: JavaScript didn’t understand the array. Check its shape: a square bracket, things in quotes with commas, another square bracket.')
C.s7.msgs.syntax → L3("Konsolda qizil xabar chiqdi: JavaScript pastdagi qatorni tushunmadi. Tekshiring: ombor nomi, nuqta va length.", 'В консоли красное сообщение: JavaScript не понял нижнюю строку. Проверь: имя хранилища, точка и length.', 'There’s a red message in the console: JavaScript didn’t understand a line below. Check: the storage’s name, a dot and length.')
C.s7.msgs.noQuote → L3("Qo'shtirnoqsiz narsa quti nomi bo'lib qoladi, bunday quti esa yo'q. Matnni qo'shtirnoqda yozing.", 'Вещь без кавычек — это имя коробки, а такой коробки нет. Текст пиши в кавычках.', 'A thing without quotes is a box name, and there’s no such box. Put text in quotes.')
C.s7.msgs.few → L3("Omborda uchtadan kam narsa bor.", 'В хранилище меньше трёх вещей.', 'There are fewer than three things in the storage.')
C.s7.msgs.arrName → L3("Omborning nomi birinchi qatordagidek bo'ladi.", 'Хранилище зовут так, как в первой строке.', 'The storage is called what it says on line one.')
C.s7.msgs.wholeArr → L3("«Jami» qatoriga narsalarning o'zi chiqdi. Sizga ularning soni kerak.", 'В «Всего» вышли сами вещи. Нужно их число.', 'The things themselves came out in “Total”. You need how many there are.')
C.s7.msgs.neg → L3("Kvadrat qavsda oxiridan sanash yo'q: minus bir undefined beradi. Oxirgisining indeksi narsalar sonidan bitta kam.", 'Счёта с конца в квадратных скобках нет: минус один даёт undefined. Индекс последней на один меньше, чем вещей.', 'Square brackets don’t count from the end: minus one gives undefined. The last one’s index is one less than the number of things.')
C.s7.msgs.edge → L3("Indeksi narsalar soniga teng katak yo'q, u oxirgi katakdan keyin. Topishmoqni eslang: oxirgisining indeksi bittaga kam.", 'Ячейки с индексом, равным числу вещей, нет — она после последней. Вспомни загадку: индекс последней на один меньше.', 'There’s no cell whose index equals the number of things: it’s after the last cell. Remember the riddle: the last one’s index is one less.')
C.s7.msgs.typo → = C.s3.rounds[0].msgs.typo
C.s7.msgs.noProp → = C.s3.rounds[0].msgs.noProp
C.s7.msgs.idxNotItem → L3("Oxirgi katakning indeksi chiqdi, sizga esa narsaning o'zi kerak. Uni kvadrat qavsga qo'ying.", 'Вышел индекс последней ячейки, а нужна сама вещь. Поставь его в квадратные скобки.', 'The last cell’s index came out, but you need the thing itself. Put it in square brackets.')
C.s7.msgs.und → L3("Bitta qatorda undefined chiqdi. Qaysi katakni so'rayotganingizni tekshiring.", 'В одной строке вышло undefined. Проверь, какую ячейку ты просишь.', 'One line came out as undefined. Check which cell you’re asking for.')
C.s7.msgs.cnt → L3("«Jami» qatorida narsalar soni emas. Uni omborning o'zidan so'rang.", 'В «Всего» не число вещей. Спроси его у самого хранилища.', 'The “Total” line isn’t the number of things. Ask the storage itself.')
C.s7.msgs.notLast → L3("Oxirgi narsa chiqmadi. Indeksni narsalar sonidan hisoblang.", 'Вышла не последняя вещь. Посчитай индекс от числа вещей.', 'That’s not the last thing. Work out the index from the number of things.')
C.s7.msgs.cntHand → L3("Boshqa ombor bilan sinab ko'rdik: son o'zgarmadi, u qo'lda yozilgan. Narsalarni length sanasin.", 'Мы проверили с другим хранилищем: число не поменялось, оно вписано руками. Пусть считает length.', 'We tried another storage: the number didn’t change, because it’s typed by hand. Let length do the counting.')
C.s7.msgs.lastHand → L3("Boshqa ombor bilan sinab ko'rdik: boshqa narsa chiqdi. Indeks qo'lda yozilgan va o'zgarmaydi, uni length hisoblasin.", 'Мы проверили с другим хранилищем: вышло не то. Индекс вписан руками и не меняется — пусть его считает length.', 'We tried another storage, and the wrong thing came out. The index is typed by hand and doesn’t change, so let length work it out.')
C.s7.msgs.hidden → L3("Boshqa ombor bilan sinab ko'rdik: kerakli javob chiqmadi. Jadvalga qarang.", 'Мы проверили с другим хранилищем — вышло не то. Посмотри на таблицу.', 'We tried another storage, and the right answer didn’t come out. Look at the table.')
C.s7.msgs.other → L3("Konsolda boshqa narsa chiqdi. Uchala qatorni tekshiring: tepada massiv, pastda narsalar soni va oxirgi narsa.", 'В консоли вышло другое. Проверь все три строки: наверху массив, ниже — число вещей и последняя вещь.', 'Something else came out. Check all three lines: the array at the top, then the number of things and the last thing.')
C.s7.hints[0] → L3("Oldin narsalarni kvadrat qavslar ichiga soling. Keyin ombordan nechta narsa borligini so'rang va oxirgisini oling.", 'Сначала положи вещи в квадратные скобки. Потом спроси у хранилища, сколько в нём вещей, и возьми последнюю.', 'First put the things inside square brackets. Then ask the storage how many things it has, and take the last one.')
C.s7.hints[1] → L3("Narsalar soni: nom, nuqta va length. Oxirgisi: kvadrat qavsda length minus bir.", 'Число вещей — имя, точка, length. Последняя — length минус один в квадратных скобках.', 'The number of things: name, dot, length. The last one: length minus one in square brackets.')
C.s7.hints[2] → L3("Namunaga qarang: boshqa massiv, yozilishi esa bir xil. O'zingiznikini tanlagan omboringiz uchun yozing.", 'Посмотри на образец: массив другой, а записано так же. Свой напиши для выбранного хранилища.', 'Look at the example: a different array, written the same way. Write yours for the storage you picked.')
C.s7.example → L3('let toys = ["kubik", "mashina"];   ·   console.log(toys.length);   ·   console.log(toys[toys.length - 1]);', 'let toys = ["кубик", "машинка"];   ·   …', 'let toys = ["block", "car"];   ·   …')     // правка D
C.s7.ok → L3("Ombor tayyor: narsalar soni ham, oxirgisi ham o'zi chiqadi, narsalar nechta bo'lmasin!",
 'Хранилище готово: и число вещей, и последняя выходят сами, сколько бы вещей ни было!',
 'Your storage is ready: the number of things and the last one come out by themselves, however many things there are!')
```

### E2 — итог
```
C.e2.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e2.ask → L3('length va oxirgi element', 'length и последний элемент', 'length and the last element')
C.e2.roles.len → L3("inv.length: elementlar soni, qavssiz, JavaScript o'zi sanaydi", 'inv.length — сколько элементов; без скобок, JavaScript считает сам', 'inv.length: how many elements; no brackets, JavaScript counts by itself')
C.e2.roles.last → L3("inv[inv.length - 1]: oxirgi element, indeksi narsalar sonidan bitta kam", 'inv[inv.length - 1] — последний элемент: индекс на один меньше length', 'inv[inv.length - 1]: the last element; its index is one less than length')
C.e2.roles.edge → L3("inv[inv.length]: oxirgi katakdan keyin, undefined", 'inv[inv.length] — после последней ячейки: undefined', 'inv[inv.length]: after the last cell, undefined')
C.e2.roles.use → L3("length oddiy son: matnda, hisobda, shartda", 'length — обычное число: в тексте, в расчёте, в условии', 'length is an ordinary number: in text, in a sum, in a condition')
C.e2.say[k:'riddle'] → L3("Topishmoqda men oxirgi narsani inv, kvadrat qavsda inv.length deb tanlagandim. Bor-yo'g'i bitta katakka oshib ketibman! length birdan sanaydi, indekslar esa noldan boshlanadi. Shuning uchun oxirgisi: inv.length minus bir.",
 'В загадке я выбрал последней вещью inv с индексом inv.length. Перескочил всего на одну ячейку! length считает с одного, а индексы начинаются с нуля. Поэтому последняя — inv.length минус один.',
 'In the riddle I picked inv at index inv.length as the last thing. I overshot by just one cell! length counts from one, but indexes start at zero. That’s why the last one is inv.length minus one.')
C.e2.say[k:'len'] → L3("inv.length massivda nechta element borligini aytadi. U qavssiz yoziladi, sonni esa JavaScript har safar o'zi sanaydi.",
 'inv.length говорит, сколько элементов в массиве. Его пишут без скобок, а число JavaScript каждый раз считает сам.',
 'inv.length tells you how many elements the array has. It’s written with no brackets, and JavaScript counts the number itself every time.')
C.e2.say[k:'last'] → L3("Oxirgi elementning indeksi elementlar sonidan bitta kam. Shuning uchun uni inv, kvadrat qavsda inv.length minus bir deb olamiz.",
 'Индекс последнего элемента на один меньше, чем элементов. Поэтому его берут как inv с индексом inv.length минус один.',
 'The last element’s index is one less than the number of elements. That’s why we take it as inv at index inv.length minus one.')
C.e2.say[k:'edge'] → L3("Minus birni unutsangiz, oxirgi katakdan keyingi joyni so'raysiz. Bunday katak yo'q, u yerda undefined, qizil xabar esa chiqmaydi.",
 'Забудешь минус один — спросишь место после последней ячейки. Такой ячейки нет, там undefined, а красной ошибки не будет.',
 'Forget the minus one, and you ask for the spot after the last cell. There’s no such cell, it’s undefined there, and no red error comes up.')
C.e2.say[k:'use'] → L3("length oddiy son: uni matnga yopishtirsa ham, minus bir qilsa ham, shartda solishtirsa ham bo'ladi.",
 'length — обычное число: его можно склеить с текстом, отнять от него один или сравнить в условии.',
 'length is an ordinary number: you can join it to text, take one away from it or compare it in a condition.')
C.e2.say[k:'own'] → L3("Mana, sizning omboringiz. Qarang: bitta narsa qo'shildi, kod esa o'sha-o'sha. Narsalar soni ham, oxirgisi ham o'zi yangilandi.",
 'А вот твоё хранилище. Смотри: добавилась вещь, а код остался прежним. Число вещей и последняя обновились сами.',
 'And here’s your storage. Look: a thing was added, but the code stayed the same. The number of things and the last one updated by themselves.')
C.e2.say[k:null] → L3("Barakalla! Endi o'yin sumkada nechta narsa borligini ham, oxirgisi qaysi ekanini ham doim biladi. Lekin hozircha sumkani kodda qo'lda o'zgartiryapmiz. O'yinda esa qahramon narsa topsa, u o'zi sumkaning oxiriga tushishi kerak. Eliksirni ichsa, u sumkadan yo'qolishi kerak. Narsalarni o'yin davomida qanday qo'shamiz va olib tashlaymiz? Keyingi dars aynan shu haqda!",
 'Ура! Теперь игра всегда знает, сколько вещей в сумке и какая последняя. Но пока сумку мы меняем в коде руками. А в игре герой находит вещь — и она должна сама лечь в конец сумки. Выпил зелье — и оно должно исчезнуть. Как добавлять и убирать вещи прямо во время игры? Об этом — следующий урок!',
 'Hooray! Now the game always knows how many things are in the bag and which one is last. But so far we change the bag by hand in the code. In the game, when the hero finds a thing, it should drop into the end of the bag by itself. Drink a potion, and it should disappear. How do we add and remove things during the game? That’s exactly what the next lesson is about!')
```
`UI.nextLesson` + `UI.next` = «Massivlarni o'zgartirish: push va pop» — печатно. В голосе слов push и pop нет.

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. Подпись длины в «Памяти» — «length: 4» на всех языках.** `Object.assign(JE_UI, { len: UI.lenLabel })`. Если `JE_UI.len` — шаблон с числом, то шаблон 'length: {n}'. Причина — раздел 1, п. 1: ученик видит рядом с ячейками то же слово, что пишет в коде.

**B. S2 R2, близнец: массив `[3, 7, 6, 9, 4]` вместо `[3, 7, 5, 9, 4]`.**
- Варианты прежние: 5 · 9 · 4 (верный) · undefined.
- Тогда 5 — только «число элементов», и `twin.why` («Besh esa sonlar soni, element emas») правдив.
- Если массив не менять, последнюю фразу `twin.why` надо убрать: 5 стоит в массиве на месте с индексом два.

**C. E2: запасная программа — `[shield, key, map]` (из `OUT` своего языка) вместо `["olma", "kalit", "xarita"]`.** `grow` дописывает `OUT.apple`. С прежней запасной программой в массиве стало бы два яблока, и смена последней вещи не была бы видна.

**D. S7: образец третьей ступени — `toys = ["kubik", "mashina"]`** (ru «кубик», «машинка», en “block”, “car”) вместо `["top", "kubik"]`. «top» по-узбекски не «мяч», а «to'p» с апострофом в элементах запрещено.

**E. S7: две причины из S8 Урока 16.**
- Где стоят в порядке: после п. 5 (`noName`) черновика, до SyntaxError.
  - `roundBr` — в ¤2 или ¤3 есть `A(`. Сейчас `A(0)` даст `TypeError … is not a function` и уйдёт в `other`.
  - `literal` — ¤2 или ¤3 начинается с кавычки или `` ` ``. Сейчас `"kubik"` в ¤3 на видимом прогоне даёт верную строку и уходит в `lastHand`, а тот говорит «индекс вписан руками», хотя индекса нет.
- Кроме того, `cntHand` / `lastHand` срабатывают, только если в поле нет кавычки.

**F. S2: ключ `C.s2.ok`** — итог после трёх раундов, как `C.s3.ok` в Уроке 16. Если Predict этого урока без `ok`, ключ не нужен.

**G. Подписи таблиц прогонов:** `UI.runBag`, `UI.runLv`, `UI.runStore` (первый столбец) и строки `UI.nItems`, `UI.nLevels` с `{n}` — размер прогона из фиксированного набора. В RU «вещей: {n}» снимает выбор формы «вещи / вещей».

**H. Ключи по раундам S3** — `rounds[i].ph / ask / goal / right / hints / example / msgs`, плюс `rounds[1].say`, как в S4 Урока 16. Общие тексты (`call`, `noName`, `typo`, `noProp`, `name`) R2 и S7 берут ссылкой на R1.

**I. Проверить исполнителю по всему уроку:**
- у «length» в узбекском нет аффикса: «length so'zidan», «narsalar sonidan bitta kam»; «length'dan», «length'i» не встречаются;
- «uzunlik» звучит только в S1 `steps[2]`;
- арифметика вслух — запятыми («to'rt, minus bir, uch»), без тире;
- у индекса нет порядковых слов (правило Урока 16);
- «предпоследняя» — «oxirgisidan oldingi»;
- RU — без прошедшего времени второго лица; «круглые скобки» в RU, «oddiy qavslar» в uz;
- вещи в RU- и EN-уроке — из `OUT` своего языка, в коде, вариантах и образцах тоже;
- слово, вещь и число ученика не звучат ни в одном ключе S7 и E2.
