Агент: редактор узбекского · Область: Урок 22 JS «Массив объектов» (`lessons/javascript/12q2-obekty.jsx`, n: 12, часть k: 2), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1

**Файлы** (прочитаны, ничего не менял):
- черновик методиста `docs/resheniya-js/urok-22/01-metodist.md` — целиком: H2, S1–S8, E2, payload, движок, допущения, 12 вопросов;
- `docs/resheniya-js/urok-21/03-metodist-podtverzhdenie.md` — целиком;
- `docs/resheniya-js/urok-20/03-metodist-podtverzhdenie.md` — точечно:
  - п. 2: «другая ошибка → `other`», `und` только при `[`, виды строк во всех прогонах;
  - п. 4: `idxWord3` и ссылки ключей;
- мои `urok-20/02` и `urok-21/02` — в контексте.

Языки: uz/ru/en · Итог: тексты готовы. Шесть текстов черновика были бы неправдой или неточны на части ввода (раздел 2, п. 1–6); в разделе 3 они заменены. Девять правок трогают механику, данные или ключи (раздел 4: A–I), их подтверждает методист.

**Охват:**
- экраны: H2, S1–S8, E2; `UI`, `OUT`;
- показы S1 и S4: все остановки и помощь 1-2-3;
- S2: все `no` трёх раундов, `why`, три `twin.why`, `riddle`, подсказки;
- S3: причины R1 (18) и R2 (18);
- S5: все ключи таблицы промахов;
- S6: пять утверждений, `why`, `no`, подсказки, `ok` / `okSome`;
- S7: `fixNo`, «не та строка» и `why` трёх раундов;
- S8: все 24 группы причин;
- E2: плашки, семь реплик, «Keyingi dars».

**Не проверено:**
- как голос v4 turbo читает «bag, kvadrat qavsda bir, nuqta name» внутри узбекской фразы. Это покажет только прогон с сервисом озвучки;
- вывод `tekshir.mjs`: исходника урока ещё нет, прогнать после сборки.

## 1. Ответы на вопросы методиста

**1. «Массив объектов» — «obyektlar massivi».** Вводится одним «ya'ni» в S1 `steps[0]`: «obyektlar massivi, ya'ni har bir katagida obyekt turgan massiv degani». Совпадает с печатным `UI.next` Урока 21.

**2. Чтение цепочки:**
- `bag[1].name` — «bag, kvadrat qavsda bir, nuqta name»;
- `team[i].coins` — «team, kvadrat qavsda i, nuqta coins».

Это продолжение «inv, kvadrat qavsda i» (Урок 20) и «hero nuqta coins» (Урок 21). RU: «bag с индексом один, точка name»; EN: “bag at index one, dot name”.

Смысловые обороты: «shu aylanishdagi qahramon», «shu aylanishdagi qahramonning tangalari», «ikkinchi katakdagi narsa».

**3. «Сначала ячейка, потом свойство» — «oldin katak, keyin xususiyat».** Держу во всём уроке, в плашке `chain` тоже.

**4. Почему `bag[2].name` даёт красное сообщение.** «undefined dan» не годится: аффикс к коду. Говорю местоимением:
- uz: «Bunday katak yo'q, u yerda undefined. undefined esa obyekt emas: undan xususiyat so'rab bo'lmaydi.»
- Отличие от Урока 17 одной фразой: «Katakning o'zi so'ralsa — jimgina undefined. Undan yana xususiyat so'ralsa — qizil xabar.»

**5. Зачины.** Не повторяю обороты Уроков 13–21, в том числе Урока 21: «Menda zo'r g'oya bor», «Shunday emasmi?», «Endi ko'rdim…», «Men ham shu javobni bosgandim», «Bugungi topishmog'im kulgili chiqdi», «Bu sirni keyingi darsda yechamiz». Новые:
- H2 `say[0]` открывается **«Va'da qilganimdek, savolga javob!»**, вопрос — **«Nima deb o'ylaysiz, konsol nimani ko'rsatadi?»**;
- H2 `say[1]` кончается **«Men haqmanmi?»**;
- `right` — **«Farosatingiz zo'r!»**;
- `wrong` — **«Hozir konsolning o'zi javob beradi!»**;
- S2 `riddle` — **«Bekorga bosh qotiribman!»**;
- E2 `riddle` — **«Maxsus sikl qidirib, ancha vaqtimni yo'qotdim-a!»**;
- мостик кончается **«Keyingi darsda ko'rishamiz!»**.

**6. Герои:** «Kodi», «Lola», «Timur» — без апострофа, подходят (ru «Коди», «Лола», «Тимур»). Подписи: `OUT.second` «Ikkinchi: » / «Второй: » / “Second: ”, `OUT.total` «Jami: » / «Итого: » / “Total: ”.

**7. Вещи внутри объектов — с большой буквы** («Qilich», «Qalqon»): это значение `name`, как имя меча в Уроке 21. Строчные в массивах Уроков 16–20 остаются там.

**8. Карточки S8:** «Uy hayvonlari» / «Garaj» / «Jamoa» подходят. Готовые объекты без апострофа:
- питомцы — Momiq 3, Bars 5 (ru Пушок, Барс; en Fluffy, Bars);
- машины — **Chaqmoq** 60, **Shamol** 90 (ru Молния, Ветер; en Lightning, Wind) — без марок;
- игроки — **Aziz** 4, **Sardor** 2 (ru Азиз, Сардор; en Aziz, Sardor);
- `OUT.newPet` для E2 — **«Mitti»** (ru «Кроха», en “Tiny”).

**9. Кнопки «верно или нет»:** «To'g'ri» / «Noto'g'ri» (ru «Верно» / «Неверно», en “True” / “False”) — печатно. В речи «noto'g'ri» об ответе ученика не звучит, реакция начинается с «Qarang».

**10. Название Урока 23:** «DOM: querySelector» на всех трёх языках — печатно, как в плане курса. Узбекские слова к нему не добавляю: и «DOM», и «querySelector» — имена из кода. В мостике обоих слов нет.

**11. Образы.** Подходят:
- S1 — школьные шкафчики: «maktabdagi shkafchalar: oldin shkafcha raqami, keyin ichidagi javon»;
- S4 — кассир: «do'kondagi kassir har bir mahsulot narxini summaga qo'shib boradi».

**12. Аффиксы.** Подходят все четыре: «team massividagi», «shu aylanishdagi qahramon», «sword obyektining narxi», «bag qutisidagi katak».
- Не пишется: «bag[1]dagi», «undefined dan», «team ga».
- Ещё допустимо: «ikkinchi katakdagi», «undan».

## 2. Замечания к замыслу

1. **Мостик E2** (замечание координатора): код на следующем уроке только **находит** заголовок, а меняет текст только в Уроке 25. В мостике — «sahifaga yetib boradi va undagi sarlavhani topadi», без «o'zgartiradi». В голосе нет ни «DOM», ни «querySelector».
2. **H2 `right` черновика** («Верно, консоль показала вещи целиком!») звучит до запуска: по ходу H2 первая фраза идёт сразу после выбора. «Konsol ko'rsatdi» к этому моменту неправда. Даю `right` без утверждения о консоли.
3. **S8 `other` — ссылка на Урок 21 неточна.** «Ro'yxatdagi to'rt shart» в экране «O'z ro'yxatingiz» читается как «условия в твоём списке». Даю свой: «To'rtta «tayyor» shartini…». Правка G.
4. **S7 R3, «не та строка» 7 → `wrong` (Урок 20).** Тексты `wrong` Урока 20 привязаны к своим раундам (сумма, номера). Даю свой.
5. **S7 R1 `fixNo.arr`:** «номер у undefined не спросишь» — с аффиксом к коду не скажешь. Даю «undan katak raqamini so'rab bo'lmaydi».
6. **RU без рода ученика.** Проверены все русские строки: формы с родом только у Коди («я хотел», «я думал», «зря я ломал голову»).
7. **Похвалы и зачины разнесены:**
   - S2: «Juda yaxshi / Aqlli javob / Hammasi to'g'ri»;
   - S3: «Endi navbat sizga!» — один раз на урок;
   - S7: «Topdingiz-ku / Mana qayerda ekan / Ko'zdan qochmadi»;
   - S7 `say`: «O'yinchilar shikoyat yozishyapti…»;
   - S7 `ok`: «O'yin yana adolatli!»;
   - S8 `ok`: «Ro'yxatingiz tirik»;
   - мостик: «Ajoyib natija!».
8. **Слово, имя и число ученика не звучат.** Имена героев, вещей и числа в речи — из кодов экранов, карточек и запасной программы, числа словами. `sayHide` не нужен.
9. **Риски длины на 360×640:**
   - H2 и S2 R1 — варианты-объекты в две строки;
   - `C.s3.rounds[1].goal` и `C.s5.goal` — две строки;
   - `C.s8.checklist[1]` и `[2]` на uz длиннее ru примерно на 15%;
   - `C.e2.roles.loop` — две строки.
10. **Новые слова** (draft, требуют валидации узбекским методистом курса): obyektlar massivi; oldin katak, keyin xususiyat; undan xususiyat so'rab bo'lmaydi; shu aylanishdagi qahramon; maxsus sikl; shkafcha; kassir; Chaqmoq, Shamol, Aziz, Sardor, Mitti; adolatli (об игре); farosat; shikoyat.

## 3. Тексты

Узбекский написан первым. RU — на «ты», без рода ученика, EN — на “you”.

### UI и OUT
```
UI.next → L3('DOM: querySelector', 'DOM: querySelector', 'DOM: querySelector')
UI.objType → как в Уроке 21 («obyekt» / «объект» / “object”)
UI.tfYes → L3("To'g'ri", 'Верно', 'True')
UI.tfNo → L3("Noto'g'ri", 'Неверно', 'False')
UI.nextLesson, UI.unchecked, UI.twinNext, UI.mem, UI.memEmpty, UI.conEmpty, UI.expected, UI.got, UI.finish, UI.run, UI.err — как в Уроке 11.
Таблица прогонов: заголовок столбца — печатно из кода (`team[1].name`, `sword.price` …), как правка D Урока 21.
OUT.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')
OUT.sword / shield / potion / key / map — с большой буквы: L3('Qilich','Меч','Sword'), L3('Qalqon','Щит','Shield'), L3('Eliksir','Зелье','Potion'), L3('Kalit','Ключ','Key'), L3('Xarita','Карта','Map')
OUT.kodi / lola / timur → L3('Kodi','Коди','Kodi'), L3('Lola','Лола','Lola'), L3('Timur','Тимур','Timur')
OUT.second → L3('Ikkinchi: ', 'Второй: ', 'Second: ')
OUT.total → L3('Jami: ', 'Итого: ', 'Total: ')
OUT.petA / petB → L3('Momiq','Пушок','Fluffy'), L3('Bars','Барс','Bars')
OUT.carA / carB → L3('Chaqmoq','Молния','Lightning'), L3('Shamol','Ветер','Wind')
OUT.plA / plB → L3('Aziz','Азиз','Aziz'), L3('Sardor','Сардор','Sardor')
OUT.newPet → L3('Mitti', 'Кроха', 'Tiny')
OUT.tale → как в Уроке 21 (образец S8 `books`)
```

### H2 — «Сумка из объектов»
```
C.h2.eyebrow → L3("Obyektlar solingan sumka", 'Сумка из объектов', 'A bag of objects')
C.h2.ask → L3('Taxmin qiling: konsolda nima chiqadi?', 'Угадай: что появится в консоли?', 'Guess: what will the console show?')
C.h2.askDone → L3("Topishmoq: obyektlar massivi uchun maxsus sikl kerakmi?", 'Загадка: для массива объектов нужен особый цикл?', 'Riddle: does an array of objects need a special loop?')
C.h2.opts — печатно, мини-консоли 2×2 (имена из OUT): 0 Qilich / Qalqon · 1 {name: 'Qilich', power: 7} / {name: 'Qalqon', power: 4} · 2 0 / 1 · 3 OUT.redErr
C.h2.right → L3("Farosatingiz zo'r!", 'Вот это чутьё!', 'Sharp thinking!')
C.h2.wrong → L3("Hozir konsolning o'zi javob beradi!", 'Сейчас консоль сама ответит!', 'The console will answer for itself!')
C.h2.say[0] → L3("Salom! Va'da qilganimdek, savolga javob! Obyekt-qutilarni massivga solishadi, xuddi narsalarni sumkaga solgandek: har bir katakda nomi va kuchi bor obyekt turadi. Sikl esa o'sha, siz bilgan for. Nima deb o'ylaysiz, konsol nimani ko'rsatadi?",
 'Привет! Как обещал — ответ на вопрос! Коробки-объекты складывают в массив, как вещи в сумку: в каждой ячейке — объект со своим названием и силой. А цикл — тот самый for, который ты уже знаешь. Как думаешь, что покажет консоль?',
 'Hi! As promised, here’s the answer! Object boxes go into an array, like things into a bag: each cell holds an object with its own name and strength. And the loop is the same for you already know. What do you think the console will show?')
C.h2.say[1] → L3("Hmm, butun obyektlar chiqdi, menga esa faqat nomlar kerak edi. Balki obyektlar massivi uchun qandaydir maxsus sikl kerakdir? Oddiy for faqat butun kataklarni chiqara olsa kerak. Men haqmanmi?",
 'Хм, вышли целые объекты, а я хотел только названия. Может, для массива объектов нужен какой-то особый цикл? Обычный for, наверное, умеет выводить только целые ячейки. Я прав?',
 'Hmm, whole objects came out, but I only wanted the names. Maybe an array of objects needs some special loop? The ordinary for can probably only print whole cells. Am I right?')
```

### S1 — показ «Ячейка, потом свойство»
```
C.s1.eyebrow → L3("Oldin katak, keyin xususiyat", 'Ячейка, потом свойство', 'Cell first, then property')
C.s1.ask → L3("Kuzatib turing: qaysi katak va qaysi nom yonadi?", 'Следи: какая ячейка и какая подпись горят?', 'Keep watching: which cell and which name light up?')
C.s1.askDone → L3("bag[1] — butun obyekt, bag[1].name — undagi xususiyat", 'bag[1] — целый объект, bag[1].name — свойство в нём', 'bag[1] is the whole object, bag[1].name is a property in it')
C.s1.say → L3("Oldin bunday sumkada nima borligini ko'ramiz. Xotiraga qarab turing.", 'Сначала посмотрим, что лежит в такой сумке. Следи за «Памятью».', 'First let’s see what’s in a bag like this. Watch Memory.')
C.s1.steps[0] → L3("Kvadrat qavslar — massiv, ichida esa vergul bilan jingalak qavslar — obyektlar. Bu obyektlar massivi, ya'ni har bir katagida obyekt turgan massiv degani. Xotirada bitta bag qutisi, har bir katakda esa nomlari yozilgan o'z obyekti.",
 'Квадратные скобки — массив, а внутри через запятую фигурные скобки — объекты. Это массив объектов, то есть массив, в каждой ячейке которого объект. В «Памяти» одна коробка bag, а в каждой ячейке — свой объект с подписями.',
 'Square brackets make an array, and inside, separated by commas, curly brackets make objects. This is an array of objects: an array with an object in every cell. Memory has one bag box, and each cell holds its own object with names written in it.')
C.s1.steps[1] → L3("bag, kvadrat qavsda bir — butun ikkinchi katak, ya'ni qalqonning butun obyekti. Konsol ham uni jingalak qavslarda ko'rsatdi.",
 'bag с индексом один — вся вторая ячейка, то есть целый объект щита. Консоль так и показала: в фигурных скобках.',
 'bag at index one is the whole second cell: the shield’s entire object. The console showed it just like that, in curly brackets.')
C.s1.steps[2] → L3("Faqat nomni olish uchun nuqta qo'shamiz: bag, kvadrat qavsda bir, nuqta name. Qadam-baqadam o'qiladi: oldin katak, keyin undagi xususiyat.",
 'Чтобы достать только название, добавляем точку: bag с индексом один, точка, name. Читается по шагам: сначала ячейка, потом свойство в ней.',
 'To take out just the name, we add a dot: bag at index one, dot, name. You read it step by step: the cell first, then the property in it.')
C.s1.steps[3] → L3("Katakdan olingan xususiyat oddiy qiymat: uni matnga yopishtirsa bo'ladi.",
 'Свойство из ячейки — обычное значение: его можно склеить с текстом.',
 'A property taken from a cell is an ordinary value: you can glue it to text.')
C.s1.help[0] → L3("Qarang: qaysi katak yonyapti va undagi qaysi nom?", 'Смотри: какая ячейка загорается и какая подпись в ней?', 'Look: which cell lights up, and which name in it?')
C.s1.help[1] → L3("Obyektlar massivi — har bir katagida obyekt turgan massiv. Kvadrat qavsdagi indeks — katak, keyin nuqta va nom — xususiyat.", 'Массив объектов — массив, в каждой ячейке которого объект. Индекс в квадратных скобках — ячейка, потом точка и имя — свойство.', 'An array of objects is an array with an object in every cell. The index in square brackets is the cell; then a dot and a name give the property.')
C.s1.help[2] → L3("Hayotda ham shunday: maktabdagi shkafchalarni eslang. Oldin shkafcha raqami, keyin ichidagi javon: kurtka, poyabzal.", 'В жизни так же: школьные шкафчики. Сначала номер шкафчика, потом полка внутри: куртка, обувь.', 'Same in life: think of school lockers. First the locker number, then the shelf inside: jacket, shoes.')
```
`steps[1]`: «ya'ni» здесь у обычных слов, а не у термина. Если исполнитель держит одно «ya'ni» на термин, заменить на «…ikkinchi katak: qalqonning butun obyekti».

### S2 — «Что выведет консоль?»
```
C.s2.eyebrow → L3("Katak va xususiyat", 'Ячейка и свойство', 'Cell and property')
C.s2.ask → L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?')
C.s2.say → L3("Navbat sizga: taxmin qiling! Birinchi kod topishmog'imni tekshiradi.", 'Угадывай ты! Первый код — проверка моей загадки.', 'Your turn to guess! The first code tests my riddle.')
C.s2.right → [L3('Juda yaxshi!', 'Очень хорошо!', 'Very good!'), L3('Aqlli javob!', 'Умный ответ!', 'Smart answer!'), L3("Hammasi to'g'ri!", 'Всё верно!', 'All correct!')]
C.s2.riddle → L3("Bekorga bosh qotiribman! Maxsus sikl kerak emas, o'sha for. Farq faqat ichida: bag, kvadrat qavsda i — butun katak, ya'ni obyekt. bag, kvadrat qavsda i, nuqta name esa undagi xususiyat.",
 'Зря я ломал голову! Особый цикл не нужен — тот же for. Разница только внутри: bag с индексом i — целая ячейка, объект, а bag с индексом i, точка name — свойство в ней.',
 'I racked my brains for nothing! No special loop is needed: it’s the same for. The only difference is inside: bag at index i is the whole cell, the object, and bag at index i, dot name, is the property in it.')

// R1 — разгадка (верный 1)
C.s2.rounds[0].no.special → L3("Sikl oddiy, qizil xabar ham yo'q: har aylanishda bag, kvadrat qavsda i — katak, nuqta name esa undagi xususiyat.", 'Цикл обычный, и красного нет: на каждом круге bag с индексом i — ячейка, а точка name — свойство в ней.', 'The loop is ordinary, and there’s no red message: each round, bag at index i is the cell, and dot name is the property in it.')
C.s2.rounds[0].no.whole → L3("Butun obyektlar oddiy bag, kvadrat qavsda i bo'lganda chiqqandi. Endi katakdan keyin nuqta name turibdi: faqat nom chiqadi.", 'Целые объекты вышли, когда было просто bag с индексом i. Теперь после ячейки стоит точка name — выйдет только название.', 'The whole objects came out when it was just bag at index i. Now there’s dot name after the cell, so only the name comes out.')
C.s2.rounds[0].no.text → L3("name qo'shtirnoqsiz: bu matn emas, xususiyat nomi. Uning qiymati chiqadi.", 'name без кавычек — не текст, а имя свойства: выходит его значение.', 'name has no quotes: it isn’t text, it’s a property name. Its value comes out.')
C.s2.rounds[0].why → L3("Har aylanishda bag, kvadrat qavsda i — navbatdagi narsa, nuqta name esa uning nomi.", 'На каждом круге bag с индексом i — очередная вещь, а точка name — её название.', 'Each round, bag at index i is the next thing, and dot name is its name.')
C.s2.rounds[0].twin.why → L3("team, kvadrat qavsda i — navbatdagi qahramon, nuqta coins esa uning tangalari.", 'team с индексом i — очередной герой, точка coins — его монеты.', 'team at index i is the next hero, and dot coins is his coins.')

// R2 — ячейки нет (верный 2)
C.s2.rounds[1].no.last → L3("Indekslar noldan boshlanadi: qalqon — bag, kvadrat qavsda bir. Indeksi ikki bo'lgan katak yo'q.", 'Индексы с нуля: щит — bag с индексом один. Ячейки с индексом два нет.', 'Indexes start at zero: the shield is bag at index one. There’s no cell with index two.')
C.s2.rounds[1].no.und → L3("bag, kvadrat qavsda ikki rostdan undefined: bunday katak yo'q. Lekin keyin nuqta name turibdi, undefined esa obyekt emas: undan xususiyat so'rab bo'lmaydi. Shuning uchun qizil xabar.", 'bag с индексом два — правда undefined, такой ячейки нет. Но дальше стоит точка name, а undefined — не объект: у него свойство не спросишь. Поэтому красное сообщение.', 'bag at index two really is undefined: there’s no such cell. But then comes dot name, and undefined isn’t an object: you can’t ask it for a property. That’s why there’s a red message.')
C.s2.rounds[1].no.first → L3("Oxiridan keyin massiv boshidan qayta boshlanmaydi: indeksi ikki bo'lgan katak shunchaki yo'q.", 'После конца массив не начинается заново: ячейки с индексом два просто нет.', 'After the end, the array doesn’t start over: there just isn’t a cell with index two.')
C.s2.rounds[1].why → L3("Katak yo'q, u yerda undefined. Undan name so'rab bo'lmaydi: qizil xabar. Katakning o'zi so'ralsa, jimgina undefined chiqadi. Undan yana xususiyat so'ralsa, qizil xabar chiqadi.", 'Ячейки нет — bag с индексом два даёт undefined, а у undefined name не спросишь: красное сообщение. Саму ячейку спросишь — тихо undefined, у неё ещё и свойство — красное.', 'There’s no cell, so it’s undefined, and you can’t ask that for name: a red message. Ask for the cell itself and you quietly get undefined. Ask it for a property too, and you get a red message.')
C.s2.rounds[1].twin.why → L3("team da ikkita katak bor" ,
 '…', '…')
```
`C.s2.rounds[1].twin.why` выше обрезан при вёрстке, и в нём аффикс к коду. Окончательный текст, затем R3 и общие ключи:
```
C.s2.rounds[1].twin.why → L3("team massivida ikkita katak bor: nol va bir. team, kvadrat qavsda ikki — undefined, undan tangalarni so'rab bo'lmaydi.", 'У team две ячейки — ноль и один. team с индексом два — undefined, а у него монеты не спросишь.', 'team has two cells: zero and one. team at index two is undefined, and you can’t ask it for coins.')

// R3 — у сумки нет свойства (верный 0)
C.s2.rounds[2].no.first3 → L3("bag — butun sumka, sumkaning o'zida name xususiyati yo'q. Nomi ichidagi har bir narsada bor.", 'bag — вся сумка, у неё самой нет свойства name. Название есть у каждой вещи внутри.', 'bag is the whole bag, and the bag itself has no name property. Each thing inside has a name.')
C.s2.rounds[2].no.all → L3("Massiv nomlarni o'zi yig'maydi. bag ning" ,
 '…', '…')
```
`C.s2.rounds[2].no.all` выше обрезан при вёрстке, и в нём аффикс к коду. Окончательные тексты R3 и общие ключи:
```
C.s2.rounds[2].no.all → L3("Massiv nomlarni o'zi yig'ib bermaydi. bag qutisining o'zida name xususiyati yo'q.", 'Массив сам не собирает названия. У bag нет свойства name.', 'An array doesn’t collect the names by itself. The bag box itself has no name property.')
C.s2.rounds[2].no.err → L3("bag qutisi bor, shuning uchun qizil xabar yo'q. Unda name xususiyati esa yo'q: undefined.", 'Коробка bag есть — значит, красного нет. А свойства name у неё нет: undefined.', 'The bag box exists, so there’s no red message. But it has no name property: undefined.')
C.s2.rounds[2].why → L3("name har bir narsada bor, sumkaning o'zida emas. Oldin katak, keyin nuqta.", 'name — у каждой вещи, а не у сумки. Сначала ячейка, потом точка.', 'name belongs to each thing, not to the bag. The cell first, then the dot.')
C.s2.rounds[2].twin.why → L3("Tangalar har bir qahramonda, jamoaning o'zida ular yo'q: undefined.", 'Монеты у каждого героя, у самой команды их нет: undefined.', 'Each hero has coins; the team itself doesn’t: undefined.')

C.s2.hints[0] → L3("Bu katakda nima bor? Bunday katak bormi? Xususiyatni kimdan so'rayapmiz: narsadanmi yoki sumkadanmi?", 'Что лежит в этой ячейке? Есть ли такая ячейка? У кого спрашиваем свойство — у вещи или у сумки?', 'What’s in this cell? Is there such a cell? Who are we asking for the property: the thing or the bag?')
C.s2.hints[1] → L3("Indeks — katak, ya'ni obyekt; nuqta — undagi xususiyat. Katak yo'q — undefined, undan xususiyat so'rab bo'lmaydi: qizil xabar.", 'Индекс — ячейка, то есть объект; точка — свойство в нём. Нет ячейки — undefined, а у него свойство не спросишь: красное сообщение.', 'The index is the cell, the object; the dot is a property in it. No cell means undefined, and you can’t ask it for a property: a red message.')
C.s2.hint3 → L3("bag ichida nechta katak borligiga va har birida qaysi nomlar yozilganiga qarang.", 'Посмотри, сколько ячеек в bag и какие подписи в каждой.', 'Look at how many cells bag has and which names are written in each.')
C.s2.ok → L3("Endi katakni ham, xususiyatni ham adashtirmay o'qiysiz.", 'Теперь ты читаешь и ячейку, и свойство без путаницы.', 'Now you read both the cell and the property without mixing them up.')
```

### S3 — «Команда»
```
C.s3.eyebrow → L3('Jamoa', 'Команда', 'The team')
C.s3.say → L3("Endi navbat sizga! O'yinda qahramonlar jamoasi bor. Undan kerakli narsani oling.", 'Теперь ты! В игре команда героев. Достань из неё нужное.', 'Your turn! The game has a team of heroes. Take out what you need.')
C.s3.msgs.cyr → CYR_JS (вне кавычек)
C.s3.msgs.hidden → L3("Boshqa jamoa bilan sinab ko'rdik: kerakli javob chiqmadi. Jadvalga qarang.", 'Мы проверили с другой командой — вышло не то. Посмотри на таблицу.', 'We tried another team, and the right answer didn’t come out. Look at the table.')
C.s3.msgs.other → L3("Konsolda boshqa natija. «Kerak» kartochkasiga qarang.", 'В консоли другой результат. Посмотри на карточку «Нужно».', 'The console shows something else. Check the Goal card.')

// R1 — имя второго героя
C.s3.rounds[0].ph → L3('qiymat', 'значение', 'value')
C.s3.rounds[0].ask → L3("Ikkinchi qahramonning ismini chiqaring", 'Выведи имя второго героя', 'Print the second hero’s name')
C.s3.rounds[0].goal → L3("Kerak: «Ikkinchi: Lola», istalgan jamoaning ikkinchi qahramoni", 'Нужно: «Второй: Лола» — второй герой любой команды', 'Goal: “Second: Lola”, the second hero of any team')
C.s3.rounds[0].right → L3("Ism jamoaning o'zidan keldi: istalgan jamoada ishlaydi.", 'Имя берётся прямо из команды — с любой командой.', 'The name comes from the team itself: it works with any team.')
C.s3.rounds[0].hints[0] → L3("Ikkinchi qahramonning ismi qayerda? Uning indeksi qanday?", 'Где лежит имя второго героя? Какой у него индекс?', 'Where is the second hero’s name? What’s his index?')
C.s3.rounds[0].hints[1] → L3("Oldin katak, keyin xususiyat: massiv nomi, kvadrat qavsdagi indeks, nuqta, xususiyat nomi.", 'Ячейка, потом свойство: имя массива, индекс в квадратных скобках, точка, имя свойства.', 'The cell, then the property: the array’s name, the index in square brackets, a dot, the property’s name.')
C.s3.rounds[0].hints[2] → L3("Namunaga qarang: boshqa massiv va boshqa xususiyat.", 'Посмотри на образец: другой массив и другое свойство.', 'Look at the example: a different array and a different property.')
C.s3.rounds[0].example → 'cats[0].age'
C.s3.rounds[0].msgs.empty → L3("Bo'sh joyga qiymat yozing.", 'Впиши значение в пропуск.', 'Type a value into the gap.')
C.s3.rounds[0].msgs.whole → = Урок 17 C.s3.rounds[0].msgs.whole
C.s3.rounds[0].msgs.dupText → L3("«Ikkinchi: » matni kodda allaqachon bor. Faqat undan keyin turadigan narsani yozing.", 'Текст «Второй: » уже есть в коде. Впиши только то, что встанет после него.', 'The text “Second: ” is already in the code. Type only what goes after it.')     // подпись своего языка (OUT.second)
C.s3.rounds[0].msgs.literal → L3("Bu qo'shtirnoqdagi matn: boshqa jamoada u o'zgarmaydi. Ismni qahramonning o'zidan oling: team, indeks, nuqta, name.", 'Это текст в кавычках: с другой командой он не поменяется. Возьми имя у самого героя: team, индекс, точка, name.', 'That’s text in quotes: with another team it won’t change. Take the name from the hero himself: team, the index, a dot, name.')
C.s3.rounds[0].msgs.call → = Урок 21 C.s4.rounds[0].msgs.call
C.s3.rounds[0].msgs.noIdx → L3("Jamoaning o'z ismi yo'q, ism har bir qahramonda. Oldin katak: team, kvadrat qavsdagi indeks, keyin nuqta va name.", 'У команды нет своего имени — имя у каждого героя. Сначала ячейка: team, индекс в квадратных скобках, потом точка и name.', 'The team has no name of its own; each hero has one. The cell first: team, the index in square brackets, then a dot and name.')
C.s3.rounds[0].msgs.wholeArr → L3("Butun jamoa chiqdi. Bitta qahramon va uning ismi kerak.", 'Вышла вся команда. Нужен один герой и его имя.', 'The whole team came out. You need one hero and his name.')
C.s3.rounds[0].msgs.wholeCell → L3("Butun qahramon chiqdi, matnga yopishganda esa u [object Object] bo'lib qoladi. Faqat ismi kerak: nuqta va name qo'shing.", 'Вышел целый герой, а склейка с текстом даёт [object Object]. Нужно только его имя: добавь точку и name.', 'The whole hero came out, and glued to text he turns into [object Object]. You need just his name: add a dot and name.')
C.s3.rounds[0].msgs.zero → L3("Birinchi qahramon chiqdi. Ikkinchisining indeksi bir.", 'Вышел первый герой. Второй — с индексом один.', 'The first hero came out. The second one has index one.')
C.s3.rounds[0].msgs.fromOne → L3("Uchinchi qahramon chiqdi. Indekslar noldan boshlanadi: ikkinchisining indeksi bir.", 'Вышел третий герой. Индексы с нуля: второй — с индексом один.', 'The third hero came out. Indexes start at zero: the second one has index one.')
C.s3.rounds[0].msgs.edge → L3("Bunday indeksli katak yo'q, u yerda undefined. Undan ism so'rab bo'lmaydi, shuning uchun qizil xabar.", 'Ячейки с таким индексом нет: у undefined имя не спросишь, поэтому красное сообщение.', 'There’s no cell with that index, so it’s undefined. You can’t ask that for a name, so there’s a red message.')
C.s3.rounds[0].msgs.wrongKey → L3("Qahramonning tangalari chiqdi, ismi esa kerak: name.", 'Вышли монеты героя, а нужно имя: name.', 'The hero’s coins came out, but you need his name: name.')
C.s3.rounds[0].msgs.typoKey → = Урок 21 C.s4.rounds[0].msgs.typoKey с заменой «hero ichida» → «qahramonda»: L3("undefined chiqdi: qahramonda bunday nomli xususiyat yo'q. Nomni harfma-harf tekshiring: kichik lotin harflari bilan.", 'Вышло undefined: у героя нет свойства с таким именем. Проверь имя буква за буквой: маленькими латинскими буквами.', 'undefined came out: the hero has no property with that name. Check the name letter by letter, in small English letters.')
C.s3.rounds[0].msgs.noProp → L3("undefined chiqdi: qahramonda bunday xususiyat yo'q. Xotiraga qarang: katakda qaysi nomlar yozilgan?", 'Вышло undefined: у героя нет такого свойства. Посмотри в «Память»: какие подписи в ячейке?', 'undefined came out: the hero has no such property. Look at Memory: which names are written in the cell?')
C.s3.rounds[0].msgs.syntax → L3("JavaScript qatorni tushunmadi. Bu yerga massiv nomi, kvadrat qavsdagi indeks, nuqta va xususiyat nomi yoziladi.", 'JavaScript не понял строку. Сюда пишут имя массива, индекс в квадратных скобках, точку и имя свойства.', 'JavaScript didn’t understand the line. The array’s name, the index in square brackets, a dot and the property’s name go here.')
C.s3.rounds[0].msgs.name → L3("Bunday quti yo'q. Qahramonlarning ismlari team ichida: team, indeks, nuqta, name.", 'Такой коробки нет. Имена героев лежат внутри team: team, индекс, точка, name.', 'There’s no such box. The heroes’ names are inside team: team, the index, a dot, name.')

// R2 — имя каждого героя
C.s3.rounds[1].say → L3("Endi butun jamoa. Ikki nuqtadan oldin shu aylanishdagi qahramonning ismi tursin.", 'А теперь — вся команда. Перед двоеточием должно стоять имя героя этого круга.', 'Now the whole team. Before the colon there should be the name of this round’s hero.')
C.s3.rounds[1].ph → L3('ism', 'имя', 'name')
C.s3.rounds[1].ask → L3("Har bir qahramonning ismini chiqaring", 'Выведи имя каждого героя', 'Print each hero’s name')
C.s3.rounds[1].goal → L3("Kerak: «Kodi: 50», «Lola: 30», «Timur: 80», istalgan jamoada", 'Нужно: «Коди: 50», «Лола: 30», «Тимур: 80» — с любой командой', 'Goal: “Kodi: 50”, “Lola: 30”, “Timur: 80”, with any team')
C.s3.rounds[1].hints[0] → L3("Bu aylanishda kimning ismi kerak?", 'Чьё имя нужно на этом круге?', 'Whose name is needed this round?')
C.s3.rounds[1].hints[1] → L3("Shu aylanishdagi qahramon — team, kvadrat qavsda i. Uning ismi nuqta orqali olinadi.", 'Герой этого круга — team с индексом i. Его имя — через точку.', 'This round’s hero is team at index i. You get his name with a dot.')
C.s3.rounds[1].hints[2] → L3("Namunaga qarang: boshqa massiv va j hisoblagichi.", 'Посмотри на образец: другой массив и счётчик j.', 'Look at the example: a different array and the counter j.')
C.s3.rounds[1].example → 'cats[j].name'
C.s3.rounds[1].msgs.empty → L3("Bo'sh joyga ism yozing.", 'Впиши имя в пропуск.', 'Type the name into the gap.')
C.s3.rounds[1].msgs.whole3 → L3("Qator allaqachon bor. Faqat ikki nuqtadan oldin turadigan narsani yozing.", 'Строка уже есть. Впиши только то, что встанет перед двоеточием.', 'The line is already there. Type only what goes before the colon.')
C.s3.rounds[1].msgs.literal2 → L3("Bu qo'shtirnoqdagi matn: har aylanishda bir xil. Ismni shu aylanishdagi qahramondan oling: team, i, nuqta, name.", 'Это текст в кавычках — на каждом круге он один и тот же. Возьми имя у героя этого круга: team, i, точка, name.', 'That’s text in quotes: it’s the same every round. Take the name from this round’s hero: team, i, a dot, name.')
C.s3.rounds[1].msgs.call → = Урок 21 C.s4.rounds[0].msgs.call
C.s3.rounds[1].msgs.noIdx → = C.s3.rounds[0].msgs.noIdx
C.s3.rounds[1].msgs.fixedIdx → L3("Har aylanishda bir xil ism chiqyapti: qavsda son turibdi. Har aylanishda o'z qahramoni bo'lsin: qavsda i kerak.", 'На каждом круге выходит одно и то же имя: в скобках стоит число. Каждый круг — свой герой: в скобках нужен i.', 'The same name comes out every round: there’s a number in the brackets. Each round needs its own hero: you need i in the brackets.')
C.s3.rounds[1].msgs.wholeCell → = C.s3.rounds[0].msgs.wholeCell
C.s3.rounds[1].msgs.idxOnly → L3("Ism emas, aylanish raqami chiqdi. Ismni katakdan oling: team, i, nuqta, name.", 'Вышел номер круга, а не имя. Имя возьми из ячейки: team, i, точка, name.', 'The round number came out, not the name. Take the name from the cell: team, i, a dot, name.')
C.s3.rounds[1].msgs.wrongKey2 → L3("Tangalar chiqdi, ikki nuqtadan oldin esa ism kerak: name.", 'Вышли монеты, а перед двоеточием нужно имя: name.', 'The coins came out, but you need the name before the colon: name.')
C.s3.rounds[1].msgs.typoKey / noProp → = C.s3.rounds[0].msgs.typoKey / noProp
C.s3.rounds[1].msgs.shift → L3("Har aylanish keyingi qahramonni olyapti, oxirgi aylanishda esa katak yo'q: qizil xabar. Shu aylanishdagi qahramon kerak: i.", 'Каждый круг берёт следующего героя, а на последнем круге ячейки уже нет — красное сообщение. Нужен герой этого круга: i.', 'Each round takes the next hero, and on the last round there’s no cell left: a red message. You need this round’s hero: i.')
C.s3.rounds[1].msgs.syntax → = C.s3.rounds[0].msgs.syntax
C.s3.rounds[1].msgs.name → = C.s3.rounds[0].msgs.name
C.s3.rounds[1].msgs.edge → = C.s3.rounds[0].msgs.edge
C.s3.ok → L3("Butun jamoa ekranda, qahramonlar nechta bo'lsa ham.", 'Вся команда на экране — сколько бы героев ни было.', 'The whole team is on screen, however many heroes there are.')
```

### S4 — показ «Менять и считать»
```
C.s4.eyebrow → L3("O'zgartirish va hisoblash", 'Менять и считать', 'Change and count')
C.s4.ask → L3("Kuzatib turing: qaysi katakda nima o'zgaradi?", 'Следи: что меняется и в какой ячейке?', 'Keep watching: what changes, and in which cell?')
C.s4.askDone → L3("team[1].coins += 20 — bitta qahramon; team.push({ … }) — yangi qahramon; sikl — hammasi", 'team[1].coins += 20 — один герой; team.push({ … }) — новый герой; цикл — все', 'team[1].coins += 20: one hero; team.push({ … }): a new hero; the loop: everyone')
C.s4.say → L3("Jamoa o'ynayapti: tangalar ko'payadi, yangi qahramonlar keladi. Kodda bu qanday ko'rinishini ko'ramiz.", 'Команда играет: монеты растут, приходят новые герои. Посмотрим, как это выглядит в коде.', 'The team is playing: coins grow, new heroes join. Let’s see what that looks like in code.')
C.s4.steps[0] → L3("Katakdagi xususiyat xuddi bitta obyektdagidek o'zgartiriladi: oldin katak, keyin nuqta. Faqat Lolaning tangalari o'zgardi, Kodida hammasi joyida.",
 'Свойство в ячейке меняют так же, как у одного объекта: сначала ячейка, потом точка. Поменялись монеты только у Лолы, у Коди всё на месте.',
 'A property in a cell changes just like in a single object: the cell first, then the dot. Only Lola’s coins changed; everything of Kodi’s stayed put.')
C.s4.steps[1] → L3("push oxiriga butun yangi obyektni qo'yadi: jingalak qavslar to'g'ridan-to'g'ri push qavsi ichida.",
 'push кладёт в конец целый новый объект — фигурные скобки прямо в скобках push.',
 'push puts a whole new object at the end: the curly brackets go right inside push’s brackets.')
C.s4.steps[2] → L3("Endi sikl: har aylanishda team, kvadrat qavsda i — navbatdagi qahramon, uning tangalari total qutisiga qo'shiladi.",
 'А теперь цикл: на каждом круге team с индексом i — очередной герой, его монеты прибавляются к total.',
 'Now the loop: each round, team at index i is the next hero, and his coins are added to the total box.')
C.s4.steps[3] → L3("Bir yuz oltmish — butun jamoaning tangalari. Oddiy massiv uchun ham o'sha sikl, faqat katakdan xususiyat olamiz.",
 'Сто шестьдесят — монеты всей команды. Тот же цикл, что для простого массива, только у ячейки берём свойство.',
 'One hundred and sixty: the whole team’s coins. The same loop as for a plain array; we just take a property from the cell.')
C.s4.help[0] → L3("Qaysi katakda qaysi juftlik o'zgarishiga va har aylanishda total qutisiga nima qo'shilishiga qarang.", 'Смотри, какая пара меняется и в какой ячейке, и что прибавляется к total на каждом круге.', 'Look at which pair changes in which cell, and what gets added to total each round.')
C.s4.help[1] → L3("team, kvadrat qavsda bir, nuqta coins plyus teng yigirma — bitta qahramonning xususiyatini o'zgartiradi. Obyektli push qahramonni oxiriga qo'shadi. Siklda team, kvadrat qavsda i, nuqta coins — shu aylanishdagi qahramonning tangalari.", 'team с индексом один, точка coins плюс равно двадцать — меняет свойство одного героя. push с объектом добавляет героя в конец. В цикле team с индексом i, точка coins — монеты героя этого круга.', 'team at index one, dot coins plus equals twenty, changes one hero’s property. push with an object adds a hero at the end. In the loop, team at index i, dot coins, is this round’s hero’s coins.')
C.s4.help[2] → L3("Hayotda ham shunday: do'kondagi kassirni eslang. U mahsulotlarni birma-bir oladi va har birining narxini summaga qo'shib boradi.", 'В жизни так же: кассир берёт товар за товаром и прибавляет его цену к сумме.', 'Same in life: a cashier takes item after item and adds each price to the total.')
```

### S5 — «Кто купит меч?»
```
C.s5.eyebrow → L3("Qilichni kim oladi?", 'Кто купит меч?', 'Who can buy the sword?')
C.s5.ask → L3("Shartni yig'ing: qahramonning tangasi qilichga yetadimi?", 'Собери условие: хватает ли герою монет на меч', 'Build the condition: does the hero have enough coins for the sword?')
C.s5.goal → L3("Kerak: «Kodi», «Timur», qilich narxi qanday bo'lsa ham", 'Нужно: «Коди», «Тимур» — и при любой цене меча', 'Goal: “Kodi”, “Timur”, at any sword price')
C.s5.say → L3("Do'kon! Qilich ellik turadi. Jamoada kimning tangasi yetishini o'yin o'zi aytsin. Shartni yig'ing.", 'Лавка! Меч стоит пятьдесят. Пусть игра сама скажет, кому из команды хватает монет. Собери условие.', 'The shop! The sword costs fifty. Let the game say for itself who on the team has enough coins. Build the condition.')
C.s5.msgs.noIdx → L3("Jamoaning o'z tangalari yo'q, tangalar har bir qahramonda. Shu aylanishdagi qahramon kerak.", 'У команды нет своих монет — монеты у каждого героя. Нужен герой этого круга.', 'The team has no coins of its own; each hero has some. You need this round’s hero.')
C.s5.msgs.wholeCell → L3("Bu butun qahramon. Uning tangalarini solishtiramiz.", 'Это весь герой. Сравниваем его монеты.', 'That’s the whole hero. We compare his coins.')
C.s5.msgs.noObj → L3("Alohida coins qutisi yo'q. Tangalar shu aylanishdagi qahramon ichida.", 'Отдельной коробки coins нет. Монеты — внутри героя этого круга.', 'There’s no separate coins box. The coins are inside this round’s hero.')
C.s5.msgs.swap → L3("Oldin qahramonda tekshiriladigan narsa yoziladi: uning tangalari.", 'Сначала то, что проверяем у героя: его монеты.', 'First comes what we check on the hero: his coins.')
C.s5.msgs.p1 → L3("Shu aylanishdagi qahramonda nimani tekshiramiz?", 'Что проверяем у героя этого круга?', 'What do we check on this round’s hero?')
C.s5.msgs.gtOnly → L3("Katta belgisi tangasi roppa-rosa yetadigan qahramonni o'tkazib yubormaydi. Bu yerda «kamida» kerak.", 'Знак «больше» не пропустит того, у кого монет ровно столько, сколько нужно. Нужно «не меньше».', 'The greater-than sign won’t let through a hero who has exactly enough coins. You need “at least”.')
C.s5.msgs.assign → L3("Bitta tenglik belgisi qiymat soladi, solishtirmaydi. Bu yerda solishtirish belgisi kerak.", 'Один знак равно кладёт значение, а не сравнивает. Нужно сравнение.', 'A single equals sign puts in a value; it doesn’t compare. You need a comparison here.')
C.s5.msgs.p2 → L3("Tanga yetadimi, shuni tekshiradigan belgi kerak.", 'Нужен знак, который проверяет: монет хватает?', 'You need the sign that checks: are there enough coins?')
C.s5.msgs.handNum → L3("Qilich narxi o'zgarishi mumkin. Uni qilichning o'zidan oling.", 'Цена меча может поменяться. Возьми её у самого меча.', 'The sword’s price can change. Take it from the sword itself.')
C.s5.msgs.wholeObj3 → L3("Bu butun qilich. Faqat uning narxi kerak.", 'Это весь меч. Нужна только его цена.', 'That’s the whole sword. You need only its price.')
C.s5.msgs.p3 → L3("Qahramon tangalarini nima bilan solishtiramiz?", 'С чем сравниваем монеты героя?', 'What do we compare the hero’s coins with?')
C.s5.hintLit → L3("Yonib turgan bo'lakchani bosing.", 'Нажми подсвеченный кусочек.', 'Tap the highlighted piece.')     // как в Уроках 19–21
C.s5.hints[0] → L3("Shu aylanishdagi qahramonda nimani tekshiramiz va nima bilan solishtiramiz?", 'Что проверяем у героя этого круга — и с чем сравниваем?', 'What do we check on this round’s hero, and what do we compare it with?')
C.s5.hints[1] → L3("Shu aylanishdagi qahramonning tangalari, «kamida» belgisi, qilich narxi — hammasi katak va nuqta orqali.", 'Монеты героя этого круга, знак «больше или равно», цена меча — всё через ячейку и точку.', 'This round’s hero’s coins, the at-least sign, the sword’s price: all through the cell and a dot.')
C.s5.hints[2] → L3("Namunaga qarang: boshqa nomlar.", 'Посмотри на образец: другие имена.', 'Look at the example: different names.')
C.s5.example → 'cats[j].age >= toy.minAge'
C.s5.ok → L3("Do'kon qilichni kim olishini o'zi biladi, narx qanday bo'lsa ham.", 'Лавка сама знает, кто купит меч, — при любой цене.', 'The shop knows by itself who can buy the sword, at any price.')
```
`gtOnly` в RU «не меньше» и `hints[1]` «больше или равно» описывают тот же знак `>=`. В RU-курсе раньше было «больше или равно», поэтому «не меньше» можно заменить на «больше или равно». Узбекское «kamida» — правило Урока 12.

### S6 — «Верно или нет»
```
C.s6.eyebrow → L3("To'g'rimi yoki yo'q?", 'Верно или нет?', 'True or false?')
C.s6.ask → L3("Har bir gapga javob bering", 'Ответь на каждое утверждение', 'Answer each statement')
C.s6.say → L3("Endi kodni ishga tushirmay o'ylab ko'ramiz. Har bir gap to'g'rimi yoki yo'qmi?", 'Теперь подумаем без запуска. Каждое утверждение — верно или нет?', 'Now let’s think without running the code. Is each statement true or false?')
C.s6.items[0].text → L3("bag[0] — butun obyekt: nomi ham, kuchi ham", 'bag[0] — целый объект: и название, и сила', 'bag[0] is the whole object: both its name and its strength')     // верно
C.s6.items[0].why → L3("Katakda butun obyekt turadi.", 'В ячейке лежит весь объект.', 'The whole object is in the cell.')
C.s6.items[1].text → L3("bag.name Qilich ni chiqaradi" ,
 '…', '…')
```
`C.s6.items[1].text` выше обрезан при вёрстке, и в нём аффикс к значению. Окончательные тексты S6:
```
C.s6.items[1].text → L3("bag.name konsolga Qilich chiqaradi", 'bag.name выведет Меч', 'bag.name will print Sword')     // неверно
C.s6.items[1].why → L3("Sumkaning o'zida name xususiyati yo'q: undefined.", 'У сумки нет свойства name: undefined.', 'The bag itself has no name property: undefined.')
C.s6.items[2].text → L3("Obyektlar massivini aylanib chiqish uchun maxsus sikl kerak", 'Чтобы пройти по массиву объектов, нужен особый цикл', 'To go through an array of objects, you need a special loop')     // неверно
C.s6.items[2].why → L3("O'sha for, ichida esa bag, kvadrat qavsda i, nuqta name.", 'Тот же for, внутри — bag с индексом i, точка name.', 'The same for, with bag at index i, dot name inside.')
C.s6.items[3].text → L3("bag[2].name qizil xabar beradi", 'bag[2].name даст красное сообщение', 'bag[2].name gives a red message')     // верно
C.s6.items[3].why → L3("Indeksi ikki bo'lgan katak yo'q, u yerda undefined. Undan name so'rab bo'lmaydi.", 'Ячейки с индексом два нет: undefined, у него name не спросишь.', 'There’s no cell with index two, so it’s undefined, and you can’t ask that for name.')
C.s6.items[4].text → L3("bag[1].power = 9 faqat qalqonning kuchini o'zgartiradi", 'bag[1].power = 9 поменяет силу только у щита', 'bag[1].power = 9 changes only the shield’s strength')     // верно
C.s6.items[4].why → L3("Bitta katakdagi bitta xususiyat o'zgaradi.", 'Меняется одно свойство в одной ячейке.', 'One property in one cell changes.')
C.s6.no → L3('Qarang.', 'Посмотри.', 'Take a look.')     // перед why после промаха
C.s6.hints[0] → L3("Xotirani ko'z oldingizga keltiring: katakda nima bor, sumkaning o'zida-chi?", 'Представь «Память»: что лежит в ячейке и что — у самой сумки?', 'Picture Memory: what’s in a cell, and what does the bag itself have?')
C.s6.hints[1] → L3("Katakda obyekt; sumkaning o'zida nomlar yo'q; katak yo'q — qizil xabar.", 'В ячейке — объект; у самой сумки подписей нет; нет ячейки — красное сообщение.', 'A cell holds an object; the bag itself has no names; no cell means a red message.')
C.s6.hint3 → L3("Gap nima haqida ekanini xotiradan toping.", 'Найди в «Памяти» то, о чём говорит утверждение.', 'Find in Memory what the statement is about.')
C.s6.ok → L3("Beshdan besh! Obyektlar massivini dasturchidek o'qiyapsiz.", 'Пять из пяти — ты читаешь массив объектов как программист!', 'Five out of five: you read an array of objects like a programmer!')
C.s6.okSome → L3("Tayyor! Belgilangan gaplarni xulosada yana ko'rib chiqing.", 'Готово! Помеченные утверждения повтори в итоге.', 'Done! Go over the marked statements again in the summary.')
```
`items[1].text` в RU и EN — вещь из `OUT` своего языка («Меч» / “Sword”), как в коде урока.

### S7 — «Найди и почини»
```
C.s7.eyebrow → L3("O'yinni tuzating", 'Почини игру', 'Fix the game')
C.s7.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s7.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s7.say → L3("O'yinchilar shikoyat yozishyapti: o'yin uch joyda g'alati ishlayapti. Har bir kodda buzuq qatorni topib, tuzatib bering.", 'Игроки пишут жалобы: игра чудит в трёх местах. Найди поломку в каждом коде и почини.', 'Players are sending complaints: the game acts strangely in three places. Find the broken line in each code and fix it.')

// R1 — тихо: целые объекты
C.s7.rounds[0].goal → L3("Kerak: «Qilich», «Qalqon»", 'Нужно: «Меч», «Щит»', 'Goal: “Sword”, “Shield”')
C.s7.r1say → L3("Nomlar kerak edi, konsol esa butun narsalarni ko'rsatdi. Qaysi qator chiqaryapti?", 'Нужны названия, а консоль показала целые вещи. Какая строка выводит?', 'We needed the names, but the console showed whole things. Which line prints?')
C.s7.rounds[0].fixNo.arr → L3("Qizil xabar: sumkada name yo'q, u yerda undefined, undan esa katak raqamini so'rab bo'lmaydi. Oldin katak, keyin nuqta.", 'Красное сообщение: у сумки нет name, там undefined, а у него номер не спросишь. Сначала ячейка, потом точка.', 'A red message: the bag has no name, so it’s undefined, and you can’t ask that for a cell number. The cell first, then the dot.')
C.s7.rounds[0].fixNo.power → L3("Kuch chiqdi, nomlar esa kerak: name.", 'Вышла сила, а нужны названия: name.', 'The strength came out, but you need the names: name.')
C.s7.rounds[0].arrOk → L3("Sumka joyida: nomi va kuchi bor ikkita narsa.", 'Сумка в порядке: две вещи с названием и силой.', 'The bag is fine: two things with a name and strength.')
C.s7.rounds[0].loopOk → L3("Sikl joyida: ikkala narsani aylanib chiqdi, ikkita obyekt chiqdi.", 'Цикл в порядке: он прошёл по обеим вещам — вышло два объекта.', 'The loop is fine: it went through both things, and two objects came out.')
C.s7.rounds[0].why → L3("bag, kvadrat qavsda i — butun narsa, obyekt. Nomi uning xususiyati: bag, kvadrat qavsda i, nuqta name.", 'bag с индексом i — вся вещь, объект. Название — её свойство: bag с индексом i, точка name.', 'bag at index i is the whole thing, the object. Its name is a property: bag at index i, dot name.')
C.s7.rounds[0].hint1 → L3("Qaysi qator chiqaryapti?", 'Какая строка печатает?', 'Which line prints?')
C.s7.rounds[0].hint2 → L3("bag, kvadrat qavsda i — butun narsa. Uning nomini qanday olasiz?", 'bag с индексом i — вся вещь. Как взять её название?', 'bag at index i is the whole thing. How do you get its name?')

// R2 — красное на лишнем круге
C.s7.rounds[1].goal → L3("Kerak: «Kodi: 50», «Lola: 30», qizil xabarsiz", 'Нужно: «Коди: 50», «Лола: 30» — без красного', 'Goal: “Kodi: 50”, “Lola: 30”, with no red message')
C.s7.r2say → L3("Ikkala qahramon chiqdi, keyin esa qizil xabar. Nosozlik qayerda?", 'Оба героя вышли, а потом — красное сообщение. Найди, где поломка.', 'Both heroes came out, and then a red message. Where’s the bug?')
C.s7.rounds[1].fixNo.more → L3("Yana qizil: shart hamon qahramon yo'q aylanishni o'tkazyapti.", 'Опять красное: условие всё ещё пускает круг, где героя нет.', 'Red again: the condition still lets in a round with no hero.')
C.s7.rounds[1].fixNo.from1 → L3("Kodi yo'qoldi, qizil xabar esa qoldi: boshlanishda gap yo'q.", 'Пропал Коди, а красное осталось: начало тут ни при чём.', 'Kodi disappeared, but the red message stayed: the start isn’t the problem.')
C.s7.rounds[1].arrOk2 → L3("Jamoa joyida: ikkita qahramon.", 'Команда в порядке: два героя.', 'The team is fine: two heroes.')
C.s7.rounds[1].msgOk6 → L3("Bu qator to'g'ri: u yo'q qahramonni halol so'radi. Ortiqcha aylanishni boshqa qator yaratdi.", 'Эта строка верна: она честно спросила героя, которого нет. Лишний круг устроила другая строка.', 'This line is right: it honestly asked for a hero who isn’t there. Another line caused the extra round.')
C.s7.rounds[1].why → L3("Indekslar nol va bir, ko'pi bilan degan shart esa indeksi ikki bo'lgan aylanishni o'tkazadi. U yerda undefined, undan name so'rab bo'lmaydi. Kichik belgisi kerak.", 'Индексы — ноль и один, а условие «меньше или равно» пускает круг с индексом два. Там undefined, у него name не спросишь. Нужно «меньше».', 'The indexes are zero and one, but at most lets in a round with index two. That’s undefined, and you can’t ask it for name. You need less than.')
C.s7.rounds[1].hint1 → L3("Nechta qahramon bor va ularning indekslari qanday? Sikl necha marta aylanyapti?", 'Сколько героев и какие у них индексы? Сколько кругов делает цикл?', 'How many heroes are there, and what are their indexes? How many rounds does the loop make?')
C.s7.rounds[1].hint2 → L3("Oxirgi indeks bir. Shart faqat qahramonlar sonidan kichik indekslarni o'tkazsin.", 'Последний индекс — один. Условие должно пускать только индексы меньше длины.', 'The last index is one. The condition should only let in indexes less than the number of heroes.')

// R3 — тихо: всё одному
C.s7.rounds[2].goal → L3("Kerak: «Kodi: 60», «Lola: 40», har biriga o'ntadan", 'Нужно: «Коди: 60», «Лола: 40» — каждому по десять', 'Goal: “Kodi: 60”, “Lola: 40”, ten each')
C.s7.r3say → L3("Bonus — har bir qahramonga o'nta tanga. Kodi esa yigirmata oldi, Lola hech narsa olmadi. Nosozlik qayerda?", 'Бонус — каждому герою по десять монет. А Коди получил двадцать, Лола — ничего. Где поломка?', 'The bonus is ten coins for each hero. But Kodi got twenty and Lola got nothing. Where’s the bug?')
C.s7.rounds[2].fixNo.one → L3("Endi hammasi Lolaga tushdi: qavsda yana bir xil son. Har aylanishda o'z qahramoni: i.", 'Теперь всё досталось Лоле: в скобках снова одно и то же число. Каждый круг — свой герой: i.', 'Now Lola got everything: the brackets still hold the same number. Each round has its own hero: i.')
C.s7.rounds[2].fixNo.set → L3("Tenglik belgisi tangalar o'rniga o'nni qo'ydi. Qo'shish kerak.", 'Знак равно положил десять вместо монет. Нужно прибавить.', 'The equals sign put ten in place of the coins. You need to add.')
C.s7.rounds[2].arrOk2 → = C.s7.rounds[1].arrOk2
C.s7.rounds[2].loopOk3 → L3("Sikl joyida: ikki aylanish, har bir qahramonga bittadan.", 'Цикл в порядке: два круга, по одному на героя.', 'The loop is fine: two rounds, one per hero.')
C.s7.rounds[2].wrong → L3("Bu qator joyida: u sikl tanasini yopadi. Har aylanishda kimning tangalari o'zgaryapti?", 'Эта строка в порядке: она закрывает тело цикла. Чьи монеты меняются на каждом круге?', 'This line is fine: it closes the loop body. Whose coins change each round?')     // строка 7, правка E
C.s7.rounds[2].msgOk3 → L3("Bu qator to'g'ri: u tangalarni halol ko'rsatdi.", 'Эта строка верна: она честно показала монеты.', 'This line is right: it honestly showed the coins.')
C.s7.rounds[2].why → L3("Qavsda nol turgandi, shuning uchun ikkala aylanish ham bonusni Kodiga berdi. Shu aylanishdagi qahramon — team, kvadrat qavsda i.", 'В скобках стоял ноль, поэтому оба круга давали бонус Коди. Герой этого круга — team с индексом i.', 'There was a zero in the brackets, so both rounds gave the bonus to Kodi. This round’s hero is team at index i.')
C.s7.rounds[2].hint1 → L3("Har aylanishda kimning tangalari o'zgaryapti?", 'Чьи монеты меняются на каждом круге?', 'Whose coins change each round?')
C.s7.rounds[2].hint2 → L3("Qavsda bir xil son emas, shu aylanishdagi qahramon bo'lishi kerak.", 'В скобках должен быть герой этого круга, а не одно и то же число.', 'The brackets should hold this round’s hero, not the same number every time.')

C.s7.below, C.s7.hint3Line, C.s7.hint3 → как в Уроке 11
C.s7.right → [L3("Topdingiz-ku!", 'Нашлась же!', 'You found it!'), L3('Mana qayerda ekan!', 'Вот где она!', 'So that’s where it was!'), L3("Ko'zdan qochmadi!", 'Не ускользнула!', 'Nothing slips past you!')]
C.s7.ok → L3("O'yin yana adolatli!", 'Игра снова честная!', 'The game is fair again!')
```

### S8 — «Свой список»
```
C.s8.eyebrow → L3("O'z ro'yxatingiz", 'Свой список', 'Your own list')
C.s8.ask → L3("Ro'yxatga o'z obyektingizni qo'shing va har birini chiqaring", 'Добавь в список свой объект и выведи каждого', 'Add your own object to the list and print each one')
C.s8.cards → [L3('Uy hayvonlari', 'Питомцы', 'Pets'), L3('Garaj', 'Гараж', 'Garage'), L3('Jamoa', 'Команда', 'Team')]
C.s8.goals → [L3("Kerak: har bir uy hayvoni «ism: yosh» ko'rinishida", 'Нужно: каждый питомец — «имя: возраст»', 'Goal: each pet as “name: age”'), L3("Kerak: har bir mashina «nom: tezlik» ko'rinishida", 'Нужно: каждая машина — «имя: скорость»', 'Goal: each car as “name: speed”'), L3("Kerak: har bir o'yinchi «ism: gollar» ko'rinishida", 'Нужно: каждый игрок — «имя: голы»', 'Goal: each player as “name: goals”')]
C.s8.ph1 → L3('yangi obyekt', 'новый объект', 'new object')
C.s8.ph2 → L3('shart', 'условие', 'condition')
C.s8.ph3 → L3('nima chiqsin', 'что вывести', 'what to print')
C.s8.say → L3("Ro'yxat sizniki, namuna yo'q! Kartochkani tanlang, ro'yxatga ismi va soni bor o'z obyektingizni qo'shing va har birini chiqaring: ism, ikki nuqta, son.",
 'Твой список, образца нет! Выбери карточку, добавь в список своего — объект с именем и числом — и выведи каждого: имя, двоеточие, число.',
 'The list is yours, no example! Pick a card, add your own object with a name and a number to the list, and print each one: the name, a colon, the number.')
C.s8.checklist[0] → L3("Yangi obyekt: name (matn) va kartochkadagi son", 'Новый объект: name (текст) и число из карточки', 'A new object: name (text) and the number from the card')
C.s8.checklist[1] → L3("Sikl hammasini aylanib chiqdi: qatorlar kataklar soniga teng", 'Цикл прошёл по всем — строк столько, сколько ячеек', 'The loop went through everyone: as many lines as cells')
C.s8.checklist[2] → L3("Har bir qator — shu aylanishdagining «ismi: soni»", 'Каждая строка — «имя: число» того, чей круг', 'Each line is “name: number” for whoever’s round it is')
C.s8.checklist[3] → L3("Qizil xabar ham, undefined ham yo'q", 'Нет красного сообщения и нет undefined', 'No red message and no undefined')
C.s8.msgs.empty1 → L3("push qavsiga yangi obyektni yozing.", 'Впиши новый объект в скобки push.', 'Type the new object into push’s brackets.')
C.s8.msgs.empty2 → L3("Bo'sh joyga shart yozing.", 'Впиши условие в пропуск.', 'Type a condition into the gap.')
C.s8.msgs.empty3 → L3("console.log qavsiga nima chiqishini yozing.", 'Впиши в скобки console.log, что выводить.', 'Type what to print into console.log’s brackets.')
C.s8.msgs.cyr → CYR_JS (во всех полях, вне кавычек)
C.s8.msgs.arrNot1 → L3("Bu yerda push ga bitta obyekt" ,
 '…', '…')
```
`C.s8.msgs.arrNot1` выше обрезан при вёрстке, и в нём аффикс к коду. Окончательные тексты S8:
```
C.s8.msgs.arrNot1 → L3("Bu yerda push qavsiga bitta obyekt qo'yiladi: jingalak qavslarda, kvadrat qavslarsiz.", 'В push здесь кладут один объект — в фигурных скобках, без квадратных.', 'Here push takes one object: in curly brackets, without square ones.')
C.s8.msgs.round / noCurly / noClose / eqNot / semiNot → = Урок 21 C.s4.rounds[1].msgs.*
C.s8.msgs.whole → = Урок 19 C.s4.rounds[1].msgs.whole
C.s8.msgs.wholeLog → L3("Bu qator allaqachon bor. Faqat console.log qavsi ichidagini yozing.", 'Эта строка уже есть. Впиши только то, что внутри скобок console.log.', 'That line is already there. Type only what goes inside console.log’s brackets.')
C.s8.msgs.assign → = Урок 19 C.s4.rounds[1].msgs.assign
C.s8.msgs.gtEq → = Урок 17 gtEq
C.s8.msgs.call → = Урок 17 C.s3.rounds[0].msgs.call (length)
C.s8.msgs.noName → = Урок 20 C.s7.msgs.noName («…ro'yxat nomini…»)
C.s8.msgs.noI → = Урок 19 C.s4.rounds[1].msgs.noI
C.s8.msgs.wholeArr3b → L3("Butun ro'yxat chiqdi. Bittasi kerak: shu aylanishdagisi.", 'Вышел весь список. Нужен один — того, чей круг.', 'The whole list came out. You need one: this round’s.')
C.s8.msgs.wholeCell3 → L3("Butun obyekt chiqdi. Uning ismi va soni kerak: nuqta orqali.", 'Вышел целый объект. Нужны его имя и число — через точку.', 'The whole object came out. You need its name and number, with a dot.')
C.s8.msgs.literal3 → L3("Bu qo'shtirnoqdagi matn: har aylanishda bir xil. Ism va sonni shu aylanishdagi obyektdan oling.", 'Это текст в кавычках — на каждом круге одно и то же. Возьми имя и число у объекта этого круга.', 'That’s text in quotes: the same every round. Take the name and number from this round’s object.')
C.s8.msgs.fixedIdx3 → L3("Qavsda son turibdi: har aylanishda bir xil obyekt. Shu aylanishdagi obyekt kerak: i.", 'В скобках число — на каждом круге один и тот же объект. Нужен объект этого круга: i.', 'There’s a number in the brackets: the same object every round. You need this round’s object: i.')
C.s8.msgs.noIdx3 → L3("Ro'yxatning o'z ismi va soni yo'q, ular har bir obyektda. Oldin katak: ro'yxat nomi, i, keyin nuqta.", 'У списка нет своего имени и числа — они у каждого объекта. Сначала ячейка: имя списка, i, потом точка.', 'The list has no name or number of its own; each object has them. The cell first: the list’s name, i, then a dot.')
C.s8.msgs.noObj3 → L3("Alohida quti yo'q: son obyekt ichida. Shu aylanishdagi obyekt — ro'yxat nomi, i, nuqta.", 'Отдельной коробки нет: число лежит внутри объекта. Объект этого круга — имя списка, i, точка.', 'There’s no separate box: the number is inside the object. This round’s object: the list’s name, i, a dot.')
C.s8.msgs.apos → = Урок 16 C.s8.msgs.apos, дословно
C.s8.msgs.comma / syntax1 → = Урок 21 C.s4.rounds[1].msgs.comma / syntax
C.s8.msgs.syntax → L3("JavaScript qatorni tushunmadi. Shartni va console.log qavsi ichini tekshiring.", 'JavaScript не понял строку. Проверь условие и то, что в скобках console.log.', 'JavaScript didn’t understand the line. Check the condition and what’s inside console.log’s brackets.')
C.s8.msgs.noQuote → = Урок 21 C.s4.rounds[1].msgs.noQuote
C.s8.msgs.noFn → = Урок 17 noFn
C.s8.msgs.arrName → = Урок 20 C.s7.msgs.arrName
C.s8.msgs.lte3 → L3("Shart ortiqcha aylanishni o'tkazyapti: indeksi length bo'lgan katak yo'q, u yerda undefined, undan xususiyat so'rab bo'lmaydi. Kichik belgisi kerak.", 'Условие пускает лишний круг: ячейки с индексом length нет, у undefined свойство не спросишь. Нужно «меньше».', 'The condition lets in an extra round: there’s no cell with index length, so it’s undefined, and you can’t ask that for a property. You need less than.')
C.s8.msgs.edge3 → L3("Sikl yo'q katakka yetib bordi: u yerda undefined, undan xususiyat so'rab bo'lmaydi. Shartni va indeksni tekshiring.", 'Цикл дошёл до ячейки, которой нет: у undefined свойство не спросишь. Проверь условие и индекс.', 'The loop reached a cell that isn’t there: it’s undefined, and you can’t ask that for a property. Check the condition and the index.')
C.s8.msgs.typo2 / noProp2 → = Урок 17, дословно
C.s8.msgs.forever / never → = Урок 19 C.s4.rounds[1].msgs.*
C.s8.msgs.needName → L3("Yangi obyektda qo'shtirnoqdagi matnli name xususiyati bo'lishi kerak.", 'В новом объекте нужно свойство name с текстом в кавычках.', 'The new object needs a name property with text in quotes.')
C.s8.msgs.needNum2 → L3("Yangi obyektda kartochkadagi sonli xususiyat bo'lishi kerak, boshqalaridagidek.", 'В новом объекте нужно числовое свойство из карточки — как у остальных.', 'The new object needs the number property from the card, like the others.')
C.s8.msgs.byHand → = Урок 20 C.s7.msgs.byHand
C.s8.msgs.short1 → = Урок 20 C.s7.msgs.short1
C.s8.msgs.count → = Урок 20 C.s7.msgs.count
C.s8.msgs.typoKey3 → L3("undefined chiqdi: obyektlarda bunday nomli xususiyat yo'q. Nomni harfma-harf tekshiring.", 'Вышло undefined: у объектов нет свойства с таким именем. Проверь имя буква за буквой.', 'undefined came out: the objects have no property with that name. Check the name letter by letter.')
C.s8.msgs.format → L3("Ism ham, son ham joyida, yozuvi esa boshqacha: ism, ikki nuqta va bo'sh joy, son.", 'Имя и число на месте, но запись не та: имя, двоеточие с пробелом, число.', 'The name and number are there, but the format is off: the name, a colon and a space, the number.')
C.s8.msgs.hidden → = Урок 20 C.s7.msgs.hidden («Boshqa ro'yxat bilan sinab ko'rdik…»)
C.s8.msgs.other → L3("Konsolda kutilgan natija chiqmadi. To'rtta «tayyor» shartini birma-bir tekshiring.", 'В консоли не то. Проверь четыре условия «готово» по одному.', 'The console doesn’t show what’s expected. Check the four “done” conditions one by one.')     // правка G
C.s8.hints[0] → L3("Oldin push ichida yangi obyekt: jingalak qavslar, name va kartochkadagi son. Keyin sikl sharti. Keyin chiqadigan qator.", 'Сначала новый объект в push: фигурные скобки, name и число из карточки. Потом условие цикла. Потом строка вывода.', 'First the new object in push: curly brackets, name and the number from the card. Then the loop’s condition. Then the line to print.')
C.s8.hints[1] → L3("Obyektli push — qahramonlar do'konidagidek. Shart — i ro'yxatdagilar sonidan kichik. Chiqish: ro'yxat nomi, i, nuqta, name; ikki nuqta; son bilan ham shunday.", 'push с объектом — как в лавке героев. Условие — i меньше длины списка. Вывод — имя списка, i, точка, name; двоеточие; то же с числом.', 'push with an object, like with the heroes. The condition: i less than the list’s length. The output: the list’s name, i, a dot, name; a colon; the same with the number.')
C.s8.hints[2] → L3("Namunaga qarang: boshqa ro'yxat. Uni tanlagan kartochkangizga moslang.", 'Посмотри на образец: другой список. Подгони его под свою карточку.', 'Look at the example: a different list. Adapt it to the card you picked.')
C.s8.example → 'books.push({ title: "Ertak", pages: 40 });' · 'j < books.length' · 'books[j].title + ": " + books[j].pages' (title — из OUT.tale)
C.s8.ok → L3("Ro'yxatingiz tirik: yangisi oxirida, sikl esa har birini nomma-nom aytdi!", 'Твой список живой: новый в конце, и цикл назвал каждого!', 'Your list is alive: the new one is at the end, and the loop named every one!')
```
`C.s8.hints[1]` в uz: «qahramonlar do'konidagidek» отсылает к push в S4. Если так неясно, заменить на «S4 dagidek» нельзя (аффикс к коду) — лучше «jamoaga qahramon qo'shgandek».

### E2 — итог
```
C.e2.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e2.ask → L3('Obyektlar massivi', 'Массив объектов', 'An array of objects')
C.e2.roles.arr → L3("[{…}, {…}] — obyektlar massivi: har bir katakda obyekt", '[{…}, {…}] — массив объектов: в каждой ячейке объект', '[{…}, {…}] is an array of objects: an object in every cell')
C.e2.roles.chain → L3("bag[1].name — oldin katak, keyin xususiyat", 'bag[1].name — сначала ячейка, потом свойство', 'bag[1].name: the cell first, then the property')
C.e2.roles.loop → L3("for + bag[i].name — o'sha sikl, maxsus sikl kerak emas", 'for + bag[i].name — тот же цикл, особый не нужен', 'for + bag[i].name: the same loop, no special one needed')
C.e2.roles.edge → L3("bag[2].name — katak yo'q: qizil xabar", 'bag[2].name — ячейки нет: красное сообщение', 'bag[2].name: no cell, a red message')
C.e2.say[k:'riddle'] → L3("Maxsus sikl qidirib, ancha vaqtimni yo'qotdim-a! Kerak emas ekan: o'sha for. Faqat katakdan keyin nuqta va xususiyat nomi qo'yiladi.",
 'Сколько времени я потратил, ища особый цикл! А он не нужен — тот же for. Нужно только после ячейки поставить точку и имя свойства.',
 'I wasted so much time looking for a special loop! It isn’t needed: it’s the same for. You just put a dot and the property’s name after the cell.')
C.e2.say[k:'arr'] → L3("Obyektlar massivi — kvadrat qavslar, ichida vergul bilan obyektlar. Har bir katakda nomli xususiyatlari bor butun obyekt.", 'Массив объектов — квадратные скобки, внутри через запятую объекты. В каждой ячейке — целый объект с подписанными свойствами.', 'An array of objects is square brackets with objects inside, separated by commas. Each cell holds a whole object with named properties.')
C.e2.say[k:'chain'] → L3("Kerakli narsani qadam-baqadam olamiz: oldin kvadrat qavsdagi indeks bilan katak, keyin nuqta va xususiyat.", 'Нужное достаём по шагам: сначала ячейка по индексу в квадратных скобках, потом точка и свойство.', 'We get what we need step by step: first the cell by its index in square brackets, then a dot and the property.')
C.e2.say[k:'loop'] → L3("Hammasini aylanib chiqish uchun o'sha for: har aylanishda bag, kvadrat qavsda i, nuqta name — shu aylanishdagi narsaning nomi.", 'Чтобы пройти по всем, тот же for: на каждом круге bag с индексом i, точка name — название вещи этого круга.', 'To go through them all, the same for: each round, bag at index i, dot name, is the name of this round’s thing.')
C.e2.say[k:'edge'] → L3("Katak yo'q bo'lsa, u yerda undefined, undan esa xususiyat so'rab bo'lmaydi: qizil xabar chiqadi.", 'Если ячейки нет, там undefined, а у него свойство не спросишь: будет красное сообщение.', 'If there’s no cell, it’s undefined, and you can’t ask that for a property: you get a red message.')
C.e2.say[k:'own'] → L3("Mana, sizning ro'yxatingiz: yangisi oxiriga tushdi, sikl esa har birini nomma-nom chiqardi.", 'А вот твой список: новый встал в конец, а цикл вывел каждого по имени.', 'And here’s your list: the new one went in at the end, and the loop printed each one by name.')
C.e2.say[k:'ownKodi'] → L3("Mana, mening uy hayvonlarim: Mitti oxiriga qo'shildi, sikl esa har birini nomma-nom chiqardi.", 'А вот мои питомцы: Кроха встал в конец, а цикл вывел каждого по имени.', 'And here are my pets: Tiny went in at the end, and the loop printed each one by name.')     // правка H
C.e2.say[k:null] → L3("Ajoyib natija! Endi o'yin butun jamoani ham, sumkadagi hamma narsani ham biladi. Lekin hozirgacha kodimiz qilgan hamma narsani faqat konsol ko'rdi. Sayt-chi: sarlavhalar, tugmalar, rasmlar? Kelgusi safar kod nihoyat sahifaga yetib boradi va undagi sarlavhani topadi. Keyingi darsda ko'rishamiz!",
 'Отличный результат! Теперь игра знает и всю команду, и всё, что в сумке. Но до сих пор всё, что делал наш код, видела только консоль. А сайт — заголовки, кнопки, картинки? В следующий раз код наконец доберётся до страницы и найдёт на ней заголовок. Увидимся на следующем уроке!',
 'Great result! Now the game knows the whole team and everything in the bag. But so far only the console has seen what our code does. What about the website: headings, buttons, pictures? Next time the code will finally reach the page and find a heading on it. See you next lesson!')
```
- `UI.nextLesson` + `UI.next` = «DOM: querySelector» печатно.
- В голосе мостика нет ни «DOM», ни «querySelector».
- Мостик обещает только «найдёт», без «поменяет»: замечание координатора, раздел 2, п. 1.

## 4. Правки, которые меняют механику или данные (на подтверждение методисту)

**A. `UI.tfYes` / `UI.tfNo`** — подписи кнопок «верно или нет» на трёх языках. Если общий компонент курса уже задаёт их — взять оттуда, тексты совпадают.

**B. S6 `C.s6.no` = «Qarang.»** — короткая реплика перед `why` после промаха. «Noto'g'ri» об ответе ученика не звучит.

**C. H2 `right`** — без утверждения о консоли («Farosatingiz zo'r!»). Фраза звучит до запуска, а «консоль показала» к этому моменту неправда.

**D. Данные S8:**
- машины — Chaqmoq 60, Shamol 90;
- игроки — Aziz 4, Sardor 2;
- `OUT.newPet` — Mitti.

Все без апострофа и без торговых марок.

**E. S7 R3, «не та строка» 7 — свой `C.s7.rounds[2].wrong`** вместо ссылки на Урок 20: там тексты привязаны к своим раундам.

**F. S7 R1 `fixNo.arr` — новый текст** («undan katak raqamini so'rab bo'lmaydi»): без аффикса к коду и правдив для TypeError `reading '0'`.

**G. S8 `other` — свой текст** («To'rtta «tayyor» shartini…»). Текст Урока 21 «Ro'yxatdagi to'rt shart» на экране «O'z ro'yxatingiz» двусмыслен.

**H. E2 `ownKodi`** — под запасную программу `pets` + `push({ name: OUT.newPet, age: 1 })`; имя Mitti в речи — из `OUT`, не ввод ученика.

**I. Проверить исполнителю по всему уроку:**
- цепочка в речи: «bag, kvadrat qavsda bir, nuqta name» / «bag с индексом один, точка name» / “bag at index one, dot name”;
- правило «oldin katak, keyin xususiyat»;
- «undan xususiyat so'rab bo'lmaydi» — без «undefined dan»;
- аффикс не клеится к коду: нет «team ga», «bag ning», «push ga», «bag[1]dagi». Можно: «team massivida», «bag qutisining», «push qavsiga»;
- `>=` — «kamida», `<=` — «ko'pi bilan», `<` — «kichik belgisi»;
- «xato» в речи нет, только «qizil xabar»; печатный вариант `OUT.redErr` — «Qizil xato»;
- «obyektlar massivi» получает «ya'ni» один раз (S1 `steps[0]`);
- RU без рода ученика; род есть только у Коди;
- числа в речи — словами («bir yuz oltmish»);
- имя, значение и число ученика не звучат ни в одном ключе S3 и S8;
- вещи, герои и готовые объекты RU- и EN-урока — из `OUT`, в коде, вариантах, целях, утверждениях S6 и образцах;
- в мостике E2 нет «DOM», «querySelector», «o'zgartiradi»;
- в разделе 3 у `C.s2.rounds[1].twin.why`, `C.s2.rounds[2].no.all`, `C.s6.items[1].text`, `C.s8.msgs.arrNot1` по два блока: брать окончательный, под пометкой «обрезан при вёрстке», первый блок не переносить.
