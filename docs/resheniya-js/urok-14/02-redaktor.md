Агент: редактор узбекского · Область: Урок 14 JS «Параметры функции» (`lessons/javascript/08q1-funkcii-2.jsx`, n: 8, k: 1), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1
Файлы: целиком прочитаны `docs/resheniya-js/urok-14/01-metodist.md` и `docs/resheniya-js/urok-13/01-metodist.md` (`02-redaktor.md` и `03-…` по Уроку 13 в папке пока нет); образец формата — `docs/resheniya-js/urok-12/02-redaktor.md` и `03-metodist-podtverzhdenie.md`; по уроку 11 — `urok-11/07-ocenka-uzbek.md` и `09-redaktor-po-ocenke.md`. Термины сверены по `tools/js6/j6.src.jsx` (UI, OUT, s1–s8, e1), `tools/js2/j2.src.jsx` («quti», «qiymat», «nuqtali vergul», загадка про `"coins"`), `tools/js3/j3.src.jsx` («yopishtiradi»), `tools/js5/j5.src.jsx` («blok», «jingalak qavslar»), `tools/js1/j1.src.jsx` («qo'shtirnoq»). Навык `/uzbekcha`: `SKILL.md`, `uslub.md`, `hikoya.md`, `qoliplar.md`, `lugat.md`, `ovoz.md`. Файлы не менял.
Языки: uz/ru/en · Итог: тексты готовы. Семь правок меняют механику или данные (раздел 4), их подтверждает методист. После текстов редактора Урока 13 восемь слов нужно сверить (раздел 2, п. 1).

Охват: UI, OUT, S1–S9, E1. Близнецы S4 (у R2 и R3 добавлены `twin.why`), все причины S3, S5, S6, S8, S9, по три ступени подсказок везде, плашки итога, «Keyingi dars». `{n}` в текстах нет ни одного. Слово ученика в голос не попадает: ни одна причина его не называет, поэтому меток `sayHide` не нужно. Если исполнитель захочет показать имя параметра ученика в причине, оно ставится только в метки.
Не проверено:
- как голос v4 turbo читает «undefined», «amount», «coins», «prize» внутри узбекской фразы — это покажет только прогон с сервисом;
- `tekshir.mjs`: текстов ещё нет в исходнике, прогнать после сборки.

## 1. Ответы на вопросы методиста

**1. Термин «parameter».** «parameter, ya'ni parametr» звучит как повтор: голос прочитает два почти одинаковых слова. Беру узбекское написание «parametr» в речи и на экране; в коде ученик и так видит имя (`amount`). При первом появлении (S2 `steps[0]`) объясняю по правилу «ya'ni … degani», но смыслом, а не переводом: «Bu parametr deyiladi. Parametr, ya'ni funksiyaning qutisi degani: chaqirganda unga qiymat tushadi.» Дальше — только «parametr».
- Подпись коробки — `parametr`; RU — «параметр», EN — "parameter".
- Распределение слов. Когда речь о коде (скобки заголовка), говорим «parametr». Когда о «Памяти», говорим «amount qutisi». Это одно понятие с двух сторон, и в S2 Коди их прямо связывает. Других слов для параметра нет («argument», «o'zgaruvchi» не берём).

**2. «argument».** Согласен: не вводим. Говорим «qavsdagi qiymat» / «chaqiruvdagi qiymat». Если значение конкретное — «son» или «matn».
- «qiymat» ученик знает с урока про переменные: «let, nom, tenglik belgisi, qiymat».
- Красное `missing ) after argument list` есть только в S8 R3 `fixNo.comma`. Там я объясняю смысл («ikki qiymat o'rtasida vergul yo'q»), а сообщение не перевожу.

**3. «Передать число функции».**
- Действие ученика или кода — «funksiyaga son beramiz», «qavsga son qo'yamiz».
- Что случилось в «Памяти» — «son amount qutisiga tushdi». «tushadi» — живое «попадает».
- Кто кладёт — «JavaScript uni qutiga o'zi soladi», как «tenglik belgisi qiymatni qutiga soladi» в уроке про переменные.
- «uzatish», «uzatiladi» — книжно, не берём.

**4. `undefined`.** «Uning qiymati undefined, ya'ni qiymat yo'q degani.» Это по правилу «ya'ni … degani» (`uslub.md`, раздел 6). Дальше просто «undefined», в причинах — «qutiga hech narsa tushmadi». Как голос читает английское «undefined» в узбекской фразе, проверить на прогоне (пометок языка внутри фразы нет, так решил заказчик). Если выйдет криво, фразу менять, а слово оставить.

**5. Подписи.** Группа кадра — `{fn} ichida` («bonus ichida»), это то же, что «blok ichida», и без аффикса при английском слове. Подпись коробки — «parametr». Тип у серой коробки — `undefined`. В речи Коди называет группу в ёлочках: «bonus ichida» degan guruh.

**6. Главная фраза темы.** «Har chaqiruvda» на слух рубленое. Беру:
> **«Har bir chaqiruvda parametr qutisi yangidan paydo bo'ladi va qavsdagi qiymatni oladi.»**

Она дословно стоит в S4 `riddle`, S4 `hints[1]`, E1 `riddle` и коротко — в E1 `fresh`. «paydo bo'ladi / yo'qoladi» лучше, чем «ochiladi / yopiladi»: «let qutini ochadi» в курсе значит «создаёт», а «yopiladi» дало бы картинку, будто коробка остаётся.

**7. Аффиксы.** Все пять верны: «amount parametri», «amount qutisiga», «gift parametrini», «coins qutisi», «prize funksiyasini chaqiramiz». Аффикс — только у узбекского слова рядом. «amountga», «amountni», «bonusni» нельзя. Без аффикса имя стоит свободно: «Besh coins qutisiga tushdi», «amount blokda qo'shtirnoqsiz turibdi».

**8. Порядок.** «tartib bilan beriladi» понятно, но вяло. Главная фраза S7, S8 R3 и E1:
> **«JavaScript ma'noga qaramaydi, tartibga qaraydi: birinchi qiymat birinchi parametrga tushadi.»**

Короткая, с противопоставлением, легко запомнить. Ярлык — «Qiymatlar tartib bilan tushadi».

**9. Образы помощи.**
- Плов «N kishilik» — подходит, по-узбекски «to'rt kishilik, o'n kishilik palov» звучит естественно и продолжает рецепт Урока 13.
- «uchta yondashuv, o'ntadan» — нет. «yondashuv» значит «подход к делу» (методический), а не подход в спорте, ученик не поймёт. «O'ntadan uch marta / uchtadan o'n marta» тоже слабо: в сумме те же тридцать, «работа другая» не чувствуется. Замена — адрес: «uchinchi uy, o'ninchi xonadon» и «o'ninchi uy, uchinchi xonadon». Числа те же, а дверь другая, и это видно сразу. RU и EN — так же (`C.s7.help[2]`).

**10. Загадка и разгадка.** Обе фразы — в `C.s1.riddle` и `C.s4.riddle`.
- Ошибка звучит убедительно, потому что опирается на Урок 13: «funksiya bir marta yaratiladi va Xotirada saqlanadi. Demak, son ham unga bir marta tushadi…».
- Зачины — по правке оценки урока 11: «Eshitdim, … ekan», «Nima deysiz, to'g'ri aytyapmanmi?» (а не «Men haqmanmi?»).
- Признание: в S4 — «Mana, qayerda adashgan ekanman!», в E1 — «Adashibman!», чтобы не повторяться.

**11. OUT.** Раздел 3, «UI и OUT». Две поправки:
- в S9 узбекские подписи — в единственном числе («Olmos: », «Medal: », «Kalit: », «Yurak: »): по-узбекски подпись перед числом стоит в единственном, как `UI.colCoins` «Tanga»;
- RU «Уровень пройден!» и EN "Level complete!" для «Daraja tugadi!» — сверить с OUT Урока 13.

С числами 20, 30, 50, 100 «монет» и с 5, 10, 50 «звёзд» по-русски согласуются верно.

**12. Название Урока 15.** uz «return: funksiya javob qaytaradi», en "return: the function gives an answer back", ru — как в `_course.js`.

## 2. Замечания к замыслу

1. **Сверить с Уроком 13 после его текстов** (беру по черновику и по курсу):
   - «funksiya» — в речи узбекское слово, «function» — только ключевое слово в коде («function so'zi»);
   - «yaratish / yaratildi»;
   - «chaqirish», существительное «chaqiruv»;
   - «blok»;
   - **«sarlavha» для заголовка функции** («funksiya sarlavhasi», «sarlavhaning qavsi»). В модуле HTML «sarlavha» — это h1, но курс другой, и смысл тот же («заголовок»). Если в Уроке 13 выберут другое слово, заменить везде;
   - метки `UI.notCalled` «chaqirilmadi» и `UI.calledN` «{n} marta» (у RU-метки «{n} раз» беда с 2–4, см. раздел 4, F);
   - «sovrin» для приза;
   - **«nuqtali vergul»**: так в уроках 2–3 курса. В черновике Урока 13 — «nuqta-vergul». Нужно одно слово, предлагаю курсовое «nuqtali vergul».
2. **S2 `steps[0]`:** «parameter, ya'ni parametr» заменено (вопрос 1).
3. **S4 R3 `value`:** вместо «как в самой первой загадке про переменные» — конкретно: «o'zgaruvchilar darsida qo'shtirnoqdagi coins ham oddiy so'z bo'lib chiqqan edi». Это загадка урока 2 курса, ученик её вспомнит.
4. **S3 `words`, `twice`.** В текстах стоит слово из OUT своего языка: «tanga» / «монет» / “coins”. Значит, и ловить его нужно по слову своего языка (раздел 4, D).
5. **Слово «tanga» в речи и «монет» в ru.** «Слово «монет» функция допишет сама» по-русски звучит нормально: это цитата строки.
6. **S8 R2.** Имена `amout` / `amount` голосом не звучат: в `why` — «bitta harf tushib qolgan edi», в `fixNo.quote` — «tanga o'rniga so'z chiqdi».
7. **Однобуквенное `n` в речи** голос прочитает как «эн», на слух неясно. В `twin.why` S4 обхожусь без него («qutiga», «harf»).
8. **Похвалы и зачины** не повторяют урок 11: «Ajoyib! Uchta buzilishni topib, tuzatdingiz» из урока 11 в S8 не беру, там «Mana, hammasi tuzaldi!». Зачины разборов чередуются: «Qarang:», «Oz qoldi!», «Shoshilmang!», «Hali erta», «Men ham shunday o'ylagan edim!», «… -ku».
9. **«Qizil xato»** — только подпись варианта-консоли (`UI.redErr`), как в Уроке 13. В речи — «qizil xabar», как во всём курсе.
10. **Риски длины на телефоне 360×640:**
    - S8 R3 `goal` (все языки — две фразы);
    - S5 `goal`;
    - S9 `checklist[2]`.
    Узбекский длиннее ru не больше чем на 10–15%. Если не влезет, у S8 R3 вторая фраза цели уходит в `r3say` (она там уже есть).
11. **Draft-слова** (нет в `lugat.md`, требуют валидации узбекским методистом курса): «parametr», «parametr qutisi», «chaqiruv», «funksiya sarlavhasi», «sovrin», «harfma-harf», «xonadon» (в образе S7), «kishilik» (в образе S2).

## 3. Тексты

### UI и OUT
```
UI.inside → L3('{fn} ichida', 'внутри {fn}', 'inside {fn}')
UI.paramKind → L3('parametr', 'параметр', 'parameter')
UI.undefKind → L3('undefined', 'undefined', 'undefined')
UI.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')
UI.notCalled → L3('chaqirilmadi', 'не вызвана', 'not called')            // сверить с Уроком 13
UI.calledN → L3('{n} marta', 'вызовов: {n}', 'calls: {n}')               // сверить с Уроком 13, см. раздел 4, F
UI.kinds → [L3('Olmos', 'Алмазы', 'Gems'), L3('Medal', 'Медали', 'Medals'), L3('Kalit', 'Ключи', 'Keys')]
UI.next → L3('return: funksiya javob qaytaradi', 'return: функция отдаёт ответ', 'return: the function gives an answer back')
```
`UI.nextLesson`, `UI.expected` («Kerak»), `UI.twinNext`, `UI.run`, `UI.check`, `UI.mem`, `UI.finish` — как в уроке 11.

```
OUT.done → L3('Daraja tugadi!', 'Уровень пройден!', 'Level complete!')   // сверить с Уроком 13
OUT.p20 → L3('+20 tanga', '+20 монет', '+20 coins')
OUT.p50 → L3('+50 tanga', '+50 монет', '+50 coins')
OUT.coin → L3(' tanga', ' монет', ' coins')
OUT.star → L3(' yulduz', ' звёзд', ' stars')
OUT.lv1 → L3('1-daraja', 'Уровень 1', 'Level 1')
OUT.lv2 → L3('2-daraja', 'Уровень 2', 'Level 2')
OUT.chest → L3('Sandiqda: ', 'В сундуке: ', 'In the chest: ')
OUT.key → L3('kalit', 'ключ', 'key')
OUT.sword → L3('qilich', 'меч', 'sword')
OUT.gems → L3('Olmos: ', 'Алмазы: ', 'Gems: ')
OUT.medals → L3('Medal: ', 'Медали: ', 'Medals: ')
OUT.keys → L3('Kalit: ', 'Ключи: ', 'Keys: ')
OUT.hearts → L3('Yurak: ', 'Сердца: ', 'Hearts: ')
```

### S1 — «Две копии»
```
C.s1.eyebrow → L3('Ikkita nusxa', 'Две копии', 'Two copies')
C.s1.ask → L3('Kodni ishga tushiring', 'Запусти код', 'Run the code')
C.s1.say → L3("Salom! O'tgan dars oxiridagi savol esingizdami: har bir darajaga o'z sovrini kerak bo'lsa-chi? Men shunday qilib ko'rdim. Qani, ishga tushiring!",
 'Привет! Помнишь вопрос в конце прошлого урока: а если каждому уровню нужен свой приз? Я сделал вот так. Ну-ка, запусти!',
 'Hi! Remember the question at the end of last lesson: what if every level needs its own prize? Here’s what I did. Go on, run it!')
C.s1.two → L3("Ishladi! Lekin har bir sovrin uchun alohida funksiya bo'lib qoldi. Uchinchi darajada sovrin o'ttiz tanga, to'rtinchisida yuz tanga bo'lsa-chi? Yana nusxalar! O'tgan darsda ulardan endigina qutulgan edik-ku.",
 'Работает! Но для каждого приза получилась своя функция. А если на третьем уровне приз тридцать монет, а на четвёртом сто? Опять копии! А мы ведь от них только что избавились.',
 'It works! But every prize got its own function. What if level three needs thirty coins and level four a hundred? Copies again! And we only just got rid of them.')
C.s1.riddle → L3("Eshitdim, funksiyaga son berish ham mumkin ekan. Sarlavhaning qavsiga nom yoziladi, masalan amount. Chaqirganda esa qavsga son qo'yiladi: bonus, qavs ichida yigirma. Lekin menimcha, bu yordam bermaydi. O'tgan darsda ko'rdik-ku: funksiya bir marta yaratiladi va Xotirada saqlanadi. Demak, son ham unga bir marta tushadi, birinchi chaqiruvda, keyin o'sha yerda qolib ketadi. Oldin yigirma bilan, keyin ellik bilan chaqirsam, ikkala safar ham yigirma tanga chiqadi. Nima deysiz, to'g'ri aytyapmanmi? Dars davomida bilib olamiz.",
 'Говорят, функции можно дать число. В скобках заголовка пишут имя, например amount. А при вызове в скобки ставят число: bonus, в скобках двадцать. Но, по-моему, это не поможет. Мы же видели: функция создаётся один раз и хранится в «Памяти». Значит, и число попадёт в неё один раз, при первом вызове, и там останется. Вызову её с двадцатью, потом с пятьюдесятью, и оба раза выйдет двадцать монет. Как думаешь, я прав? Узнаем по ходу урока.',
 'I’ve heard you can give a function a number. You write a name in the header’s brackets, like amount. And when you call it, you put a number in the brackets: bonus, with twenty inside. But I don’t think it’ll help. We saw it last time: a function is created once and kept in Memory. So the number gets into it once too, on the first call, and stays there. If I call it with twenty and then with fifty, both times I’ll get twenty coins. What do you think, am I right? We’ll find out during the lesson.')
C.s1.askDone → L3('Topishmoq: funksiya birinchi sonni butunlay eslab qoladimi?', 'Загадка: функция запомнит первое число навсегда?', 'Riddle: will the function remember the first number forever?')
```

### S2 — показ «Число в скобках»
```
C.s2.eyebrow → L3('Qavsdagi son', 'Число в скобках', 'A number in brackets')
C.s2.ask → L3('Kuzatib turing: son qayerga tushadi?', 'Следи: куда попадает число?', 'Keep watching: where does the number go?')
C.s2.askDone → L3('Sarlavhada parametr, chaqiruvda qiymat', 'В заголовке параметр, в вызове значение', 'Parameter in the header, value in the call')
C.s2.say → L3("Mana, bitta funksiya, lekin sarlavhasida yangi narsa bor. Qani, u qanday ishlarkin? Kuzatib turing.",
 'Вот одна функция, но в её заголовке появилось кое-что новое. Как же это работает? Следи.',
 'Here’s a single function, but there’s something new in its header. So how does it work? Keep watching.')
C.s2.steps[0] → L3("Sarlavhaning qavsiga qarang: u yerda amount turibdi. Bu parametr deyiladi. Parametr, ya'ni funksiyaning qutisi degani: chaqirganda unga qiymat tushadi. Hozircha funksiya faqat yaratildi: quti hali yo'q, konsol bo'm-bo'sh.",
 'Посмотри в скобки заголовка: там стоит amount. Это называется параметр. Параметр — это коробка функции: при вызове в неё попадает значение. Пока функцию только создали: коробки ещё нет, консоль пустая.',
 'Look inside the header’s brackets: amount is sitting there. This is called a parameter. A parameter is the function’s box: when you call the function, a value lands in it. For now the function has only been created: there’s no box yet, and the console is empty.')
C.s2.steps[1] → L3("To'rtinchi qator chaqiruv, qavs ichida o'ttiz. Xotiraga qarang: amount qutisi paydo bo'ldi va unga o'ttiz tushdi. Bu sonni funksiyaga biz berdik.",
 'Четвёртая строка — вызов, в скобках тридцать. Смотри в «Память»: появилась коробка amount, и в неё попало тридцать. Это число мы дали функции.',
 'Line four is the call, with thirty in the brackets. Look at Memory: the amount box appeared, and thirty landed in it. That’s the number we gave the function.')
C.s2.steps[2] → L3("Blok ichida amount oddiy quti bo'lib qoladi. JavaScript undan o'ttizni oladi va matnga yopishtiradi: o'ttiz tanga chiqdi.",
 'Внутри блока amount — обычная коробка. JavaScript берёт из неё тридцать и склеивает с текстом: вышло «30 монет».',
 'Inside the block, amount is just an ordinary box. JavaScript takes thirty out of it and glues it to the text: 30 coins.')
C.s2.steps[3] → L3("Blok tugadi va amount qutisi yo'qoldi. U faqat chaqiruv davomida kerak.",
 'Блок кончился, и коробка amount исчезла. Она нужна только на время вызова.',
 'The block is over, and the amount box is gone. It’s only needed while the call lasts.')
C.s2.steps[4] → L3("Chaqiruvning qavsi bo'sh bo'lsa-chi? amount qutisi baribir paydo bo'ldi, lekin unga soladigan hech narsa yo'q. Uning qiymati undefined, ya'ni qiymat yo'q degani. Shuning uchun undefined tanga chiqdi.",
 'А если скобки вызова пустые? Коробка amount всё равно появилась, но класть в неё нечего. Её значение — undefined, то есть «значения нет». Поэтому вышло «undefined монет».',
 'And if the call’s brackets are empty? The amount box still appeared, but there’s nothing to put in it. Its value is undefined, which means “no value”. That’s why it says undefined coins.')
C.s2.steps[5] → L3("Demak, sarlavhaning qavsida parametr turadi: bu qutining nomi. Chaqiruvning qavsida esa shu qutiga tushadigan qiymat turadi.",
 'Итак: в скобках заголовка стоит параметр, это имя коробки. А в скобках вызова — значение, которое в неё попадёт.',
 'So: the header’s brackets hold the parameter, the box’s name. The call’s brackets hold the value that lands in that box.')
C.s2.help[0] → L3("Xotiraga qarang: chaqiruvda «bonus ichida» degan guruh va unda amount qutisi paydo bo'ladi. Chaqiruv qatoridagi Hisobga ham qarang.",
 'Смотри в «Память»: при вызове появляется группа «внутри bonus» с коробкой amount. И посмотри на «Расчёт» у строки вызова.',
 'Look at Memory: on the call, a group “inside bonus” appears with the amount box in it. Check the Calculation on the call line too.')
C.s2.help[1] → L3("Parametr sarlavhaning qavsida turadi. Bu quti: u chaqiruvda paydo bo'ladi va chaqiruvning qavsidagi qiymatni oladi.",
 'Параметр стоит в скобках заголовка. Это коробка: она появляется при вызове и получает значение из скобок вызова.',
 'The parameter sits in the header’s brackets. It’s a box: it appears on the call and gets the value from the call’s brackets.')
C.s2.help[2] → L3("Hayotda ham shunday: palov retsepti daftarga bir marta yozilgan. Necha kishilik pishirishni esa har safar aytishadi: bugun to'rt kishilik, ertaga o'n kishilik.",
 'В жизни так же: рецепт плова записан в тетради один раз. А на сколько человек готовить, говорят каждый раз: сегодня на четверых, завтра на десятерых.',
 'Same in life: a plov recipe is written in the notebook once. But how many people to cook for, you’re told each time: four today, ten tomorrow.')
```

### S3 — «Дай функции число»
```
C.s3.eyebrow → L3('Funksiyaga son bering', 'Дай функции число', 'Give the function a number')
C.s3.rounds[0].ask → L3('Ellik tangalik sovrin chiqsin', 'Сделай приз в пятьдесят монет', 'Make the prize fifty coins')
C.s3.rounds[0].goal → L3('Kerak: «50 tanga»', 'Нужно: «50 монет»', 'Needed: “50 coins”')
C.s3.rounds[0].say → L3("Endi navbat sizga! Funksiya tayyor, faqat chaqiruvning qavsi bo'sh. Sovrin ellik tanga bo'lishi uchun qavsga nima qo'yamiz? Yozing-da, ishga tushiring.",
 'Теперь твоя очередь! Функция готова, только скобки вызова пустые. Что поставить в скобки, чтобы приз был пятьдесят монет? Впиши и запусти.',
 'Your turn! The function is ready, only the call’s brackets are empty. What goes in the brackets to make the prize fifty coins? Type it and run.')
C.s3.rounds[0].hints[0] → L3("amount qutisida nima bo'lsa, ellik tanga chiqadi?", 'Что должно оказаться в коробке amount, чтобы вышло «50 монет»?', 'What has to be in the amount box to get 50 coins?')
C.s3.rounds[0].hints[1] → L3("Sonni chaqiruvning qavsiga qo'yasiz, JavaScript uni amount qutisiga o'zi soladi.", 'Число ставят в скобки вызова, JavaScript сам положит его в amount.', 'You put the number in the call’s brackets, and JavaScript drops it into amount by itself.')
C.s3.rounds[0].hints[2] → L3("Namunaga qarang: funksiya boshqa, lekin shakli xuddi shunday.", 'Посмотри на образец: функция другая, а вид тот же.', 'Look at the example: a different function, but the same shape.')
C.s3.rounds[0].example → star(7);
C.s3.rounds[0].right → L3("Zo'r! Qavsda ellik, amount qutisida ham ellik.", 'Супер! В скобках пятьдесят, и в коробке amount пятьдесят.', 'Awesome! Fifty in the brackets, and fifty in the amount box.')

C.s3.rounds[1].ask → L3("Ikkinchi darajaga o'z sovrinini bering", 'Дай второму уровню свой приз', 'Give level two its own prize')
C.s3.rounds[1].goal → L3('Kerak: ikkinchi darajadan keyin «100 tanga»', 'Нужно: после второго уровня «100 монет»', 'Needed: “100 coins” after level two')
C.s3.rounds[1].say → L3("Endi darajalar ikkita. Birinchisi sovrinini oldi, ikkinchisiga yuz tanga kerak. Oxirgi qatorni o'zingiz yozing.",
 'Теперь уровней два. Первый свой приз получил, второму нужно сто монет. Последнюю строку напиши сам.',
 'Now there are two levels. The first got its prize; the second needs a hundred coins. Write the last line yourself.')
C.s3.rounds[1].hints[0] → L3("Ikkinchi darajaga qancha sovrin kerak? Bu son qayerda turishi kerak?", 'Какой приз нужен второму уровню? Где должно стоять это число?', 'What prize does level two need? Where should that number go?')
C.s3.rounds[1].hints[1] → L3("Chaqiruv: funksiyaning nomi, qavs ichida esa sovrin soni.", 'Вызов — имя функции, а в скобках — число приза.', 'A call is the function’s name with the prize number in brackets.')
C.s3.rounds[1].hints[2] → L3("Namunaga qarang-da, o'zingiznikini xuddi shunday yozing.", 'Посмотри на образец и напиши своё так же.', 'Look at the example and write yours the same way.')
C.s3.rounds[1].example → xp(40);      // см. раздел 4, C
C.s3.ok → L3("Barakalla! Bitta funksiya, ikki xil sovrin. Son chaqiruvda o'zgaradi, funksiyaning o'ziga tegish shart emas.",
 'Ура! Одна функция — два разных приза. Число меняется в вызове, а саму функцию трогать не нужно.',
 'Hooray! One function, two different prizes. The number changes in the call; you don’t have to touch the function itself.')
```
Причины (`C.s3.msgs`; какие ключи в каком раунде и в каком порядке — у методиста):
```
empty → L3("Qavsga son yozing.", 'Впиши число в скобки.', 'Type a number into the brackets.')
empty2 → L3("Bo'sh qatorga chaqiruv yozing.", 'Впиши вызов в пустую строку.', 'Type a call into the empty line.')
whole → L3("Funksiya nomi va qavslar kodda allaqachon turibdi. Qavs ichiga faqat sonni yozing.", 'Имя и скобки уже есть в коде. Впиши только то, что кладут в скобки.', 'The name and brackets are already in the code. Type only what goes inside the brackets.')
assignArg → L3("Chaqiruvning qavsiga nom yozilmaydi, faqat son. Uni amount qutisiga JavaScript o'zi soladi.", 'В скобках вызова имя не пишут, только число. JavaScript сам положит его в amount.', 'You don’t write a name in the call’s brackets, just the number. JavaScript puts it into amount by itself.')
nameOut → L3("Qarang: amount funksiya ichidagi quti, tashqarida u yo'q. Chaqiruvning qavsiga sonning o'zini qo'ying.", 'Смотри: amount — коробка внутри функции, снаружи её нет. В скобки вызова кладут само число.', 'Look: amount is a box inside the function; outside it doesn’t exist. Put the number itself in the call’s brackets.')
notNum → L3("Bunday quti yo'q. Bu yerda qavsga son raqamlar bilan yoziladi.", 'Такой коробки нет. Здесь в скобки кладут число цифрами.', 'There’s no such box. Here the number goes in the brackets as digits.')
words → L3("Qavsga faqat son kerak. tanga so'zini funksiya o'zi qo'shadi: u blokda allaqachon bor.", 'В скобках — только число. Слово «монет» функция допишет сама: оно уже есть в блоке.', 'Only a number goes in the brackets. The function adds the word “coins” itself: it’s already in the block.')
twice → L3("Oz qoldi! Lekin tanga so'zi ikki marta chiqdi: u blokda allaqachon bor. Qavsga faqat son yozing.", 'Почти! Но слово «монет» вышло два раза: оно уже есть в блоке. В скобки — только число.', 'Close! But the word “coins” came out twice: it’s already in the block. Only the number goes in the brackets.')
syntax → L3("Konsolda qizil xabar chiqdi: JavaScript qavsdagi narsani tushunmadi. Qavsga faqat son yozing.", 'В консоли красное сообщение: JavaScript не понял, что в скобках. Впиши туда только число.', 'There’s a red message in the console: JavaScript didn’t understand what’s in the brackets. Put only a number there.')
num → L3("Boshqa son chiqdi. «Kerak» kartochkasiga qarang.", 'Вышло другое число. Посмотри на «Нужно».', 'A different number came out. Check “Needed”.')
decl → L3("Funksiya tepada allaqachon bor. Uni faqat chaqirish kerak: nom va qavs ichida son.", 'Функция уже есть наверху. Её нужно только вызвать: имя и число в скобках.', 'The function is already up top. You only need to call it: the name and a number in brackets.')
brace → L3("Jingalak qavslar blokni o'rab turadi, blok esa allaqachon funksiya ichida. Chaqirish uchun oddiy qavslar yetadi.", 'Фигурные скобки обнимают блок, а он уже внутри функции. Для вызова хватит обычных скобок.', 'Curly brackets wrap the block, and the block is already inside the function. Ordinary brackets are enough for a call.')
log → L3("Sovrinni funksiya o'zi chiqaradi. Uni chaqirsangiz bas.", 'Приз выводит сама функция. Достаточно её вызвать.', 'The function shows the prize itself. You just need to call it.')
noParens → L3("Yangi sovrin chiqmadi: qavssiz JavaScript nomni ko'rdi, lekin funksiyani chaqirmadi.", 'Нового приза нет: без скобок JavaScript увидел имя, но функцию не вызвал.', 'No new prize: without brackets, JavaScript saw the name but didn’t call the function.')
name → L3("Bunday funksiya yo'q. Xotiradagi nomga qarang: katta-kichik harflar ham bir xil bo'lsin.", 'Такой функции нет. Посмотри на имя в «Памяти»: большие и маленькие буквы должны совпасть.', 'There’s no such function. Check the name in Memory: capital and small letters must match too.')
noArg → L3("Qarang: undefined tanga chiqdi. Qavs bo'sh, amount qutisiga hech narsa tushmadi.", 'Смотри: вышло «undefined монет». Скобки пустые, в коробку amount ничего не попало.', 'Look: it says undefined coins. The brackets are empty, so nothing landed in the amount box.')
same → L3("Yigirma tanga chiqdi, bu birinchi darajaning sovrini-ku. Ikkinchi darajaga o'z sovrini kerak.", 'Вышло двадцать монет, это же приз первого уровня. Второму нужен свой.', 'Twenty coins came out, but that’s level one’s prize. Level two needs its own.')
many → L3("Ikkinchi darajadan keyin bitta sovrin chiqishi kerak. Bitta chaqiruv yetadi.", 'После второго уровня нужен один приз. Хватит одного вызова.', 'Level two needs one prize. One call is enough.')
```
Кириллица — общий `CYR_JS` урока 11 без изменений.

### S4 — «Что выведет консоль?»
```
C.s4.eyebrow → L3('Nima chiqadi?', 'Что выйдет?', 'What comes out?')
C.s4.ask → L3("Konsolda nima chiqishini taxmin qiling", 'Угадай, что появится в консоли', 'Guess what the console will show')
C.s4.say → L3("Endi taxmin qilish navbati sizda. Birinchi savolda topishmoqni tekshiramiz: bonus funksiyasi oldin yigirma bilan, keyin ellik bilan chaqirildi. Konsolda nima chiqarkin?",
 'Теперь угадывать тебе. Первым вопросом проверим загадку: bonus вызвали сначала с двадцатью, потом с пятьюдесятью. Что же появится в консоли?',
 'Now it’s your turn to guess. The first question tests the riddle: bonus is called first with twenty, then with fifty. What will the console show?')
```
Варианты — мини-консоли из OUT своего языка, «Qizil xato» — `UI.redErr`.

R1 — загадка:
```
C.s4.rounds[0].no.kodi → L3("Men ham shunday o'ylagan edim! Lekin Xotiraga qarang: ikkinchi chaqiruvda amount qutisi yangidan paydo bo'ldi.", 'Так думал и я! Но смотри в «Память»: при втором вызове коробка amount появилась заново.', 'That’s what I thought too! But look at Memory: on the second call, the amount box appeared all over again.')
C.s4.rounds[0].no.last → L3("Birinchi chaqiruv ikkinchisidan oldin bajariladi, o'shanda ellik hali kelmagan. Har bir chaqiruvning o'z soni bor.", 'Первый вызов выполняется раньше второго, пятидесяти тогда ещё нет. У каждого вызова своё число.', 'The first call runs before the second; fifty hasn’t arrived yet. Each call has its own number.')
C.s4.rounds[0].no.word → L3("amount blokda qo'shtirnoqsiz turibdi-ku. Demak, bu quti, konsolga uning ichidagi son chiqadi.", 'Но amount в блоке стоит без кавычек. Значит, это коробка, и выйдет её число.', 'But amount sits in the block without quotes. So it’s a box, and its number comes out.')
C.s4.rounds[0].why → L3("Birinchi chaqiruvda qutiga yigirma tushdi, ikkinchisida yangi qutiga ellik tushdi.", 'В первом вызове в коробку попало двадцать, во втором в новую коробку — пятьдесят.', 'On the first call, twenty landed in the box; on the second, fifty landed in a new box.')
C.s4.riddle → L3("Mana, qayerda adashgan ekanman! Funksiya bir marta yaratiladi, bu to'g'ri. Lekin amount qutisi unda saqlanib qolmaydi. Har bir chaqiruvda parametr qutisi yangidan paydo bo'ladi va qavsdagi qiymatni oladi. Shuning uchun oldin yigirma, keyin ellik chiqdi.",
 'Вот где я ошибся! Функция создаётся один раз, это правда. Но коробка amount в ней не хранится. При каждом вызове коробка параметра появляется заново и берёт значение из скобок. Поэтому сначала двадцать, потом пятьдесят.',
 'So that’s where I went wrong! A function is created once, that’s true. But the amount box isn’t kept inside it. On every call, the parameter box appears again and takes the value from the brackets. That’s why we got twenty, then fifty.')
C.s4.rounds[0].twin.why → L3("Har bir chaqiruv qutiga o'z sonini beradi: oldin besh, keyin o'n.", 'Каждый вызов даёт коробке своё число: сначала пять, потом десять.', 'Each call gives the box its own number: first five, then ten.')
```
R2:
```
C.s4.rounds[1].no.remember → L3("O'ttiz birinchi chaqiruvda qoldi. Ikkinchi chaqiruvda quti yangi, qavs esa bo'sh.", 'Тридцать осталось в первом вызове. Во втором коробка новая, а скобки пустые.', 'Thirty stayed with the first call. On the second call the box is new, and the brackets are empty.')
C.s4.rounds[1].no.err → L3("Qizil xabar chiqmaydi: funksiya bor, chaqiruv ham joyida. Faqat son berilmadi.", 'Красного сообщения не будет: функция есть, вызов правильный. Просто числа нет.', 'No red message: the function exists and the call is fine. There’s just no number.')
C.s4.rounds[1].no.skip → L3("Beshinchi qator ham chaqiruv: nom va qavslar bor. Blok ikkinchi marta ham bajariladi.", 'Пятая строка — тоже вызов: имя и скобки. Блок выполнится и во второй раз.', 'Line five is a call too: a name and brackets. The block runs a second time.')
C.s4.rounds[1].why → L3("Ikkinchi chaqiruvda qavs bo'sh, qutida undefined. Shuning uchun undefined tanga chiqdi.", 'Во втором вызове скобки пустые, в коробке undefined. Поэтому вышло «undefined монет».', 'On the second call the brackets are empty, so the box holds undefined. That’s why it says undefined coins.')
C.s4.rounds[1].twin.why → L3("Ikkinchi chaqiruvda qavs bo'sh, shuning uchun undefined yulduz chiqdi.", 'Во втором вызове скобки пустые, поэтому вышло «undefined звёзд».', 'The second call has empty brackets, so it says undefined stars.')
```
R3:
```
C.s4.rounds[2].no.value → L3("Ikkinchi qatorga qarang: amount qo'shtirnoq ichida. Esingizdami, o'zgaruvchilar darsida qo'shtirnoqdagi coins ham oddiy so'z bo'lib chiqqan edi.", 'Посмотри на вторую строку: amount в кавычках. Помнишь, на уроке про переменные coins в кавычках тоже вышло просто словом?', 'Look at line two: amount is in quotes. Remember the variables lesson, when coins in quotes came out as just a word?')
C.s4.rounds[2].no.und → L3("Qavsda son bor, o'ttiz. Lekin blokda quti emas, qo'shtirnoqdagi so'z olingan.", 'Число в скобках есть — тридцать. Но в блоке взяли не коробку, а слово в кавычках.', 'There is a number in the brackets: thirty. But the block took a word in quotes, not the box.')
C.s4.rounds[2].no.err → L3("Qizil xabar chiqmaydi: qo'shtirnoqdagi matnni JavaScript bemalol chiqaradi.", 'Красного сообщения не будет: текст в кавычках JavaScript спокойно выводит.', 'No red message: JavaScript happily prints text in quotes.')
C.s4.rounds[2].why → L3("Qo'shtirnoqdagi amount quti emas, oddiy so'z. O'ttiz qutida yotibdi, lekin uni hech kim olmadi.", 'amount в кавычках — слово, а не коробка. Тридцать лежит в коробке, но его никто не взял.', 'amount in quotes is a word, not a box. Thirty is sitting in the box, but nobody took it.')
C.s4.rounds[2].twin.why → L3("Blokda qo'shtirnoqdagi harf turibdi, quti emas. Shuning uchun besh chiqmadi.", 'В блоке стоит буква в кавычках, а не коробка. Поэтому пятёрка не вышла.', 'The block has a letter in quotes, not the box. That’s why five didn’t come out.')
```
Общее:
```
C.s4.hints[0] → L3("Har bir chaqiruvning qavsiga qarang: ichida nima bor?", 'Посмотри в скобки каждого вызова: что в них лежит?', 'Look inside each call’s brackets: what’s in them?')
C.s4.hints[1] → L3("Har bir chaqiruvda parametr qutisi yangidan paydo bo'ladi va qavsdagi qiymatni oladi. Qavs bo'sh bo'lsa, undefined. Qo'shtirnoqdagi nom esa oddiy matn.", 'При каждом вызове коробка параметра появляется заново и берёт значение из скобок. Скобки пустые — undefined. Имя в кавычках — просто текст.', 'On every call, the parameter box appears again and takes the value from the brackets. Empty brackets give undefined. A name in quotes is just text.')
C.s4.hints[2] → L3("Chaqiruvdagi qiymat sarlavhaning qavsiga tushadi. Blokda uni qo'shtirnoqsiz, nomi bilan olishadi.", 'Значение из вызова попадает в скобки заголовка. В блоке его берут по имени, без кавычек.', 'The value from the call lands in the header’s brackets. The block takes it by name, without quotes.')
C.s4.right → [L3("To'ppa-to'g'ri!", 'В точку!', 'Spot on!'), L3('Topdingiz!', 'Точно!', 'You got it!'), L3('Xuddi shunday!', 'Именно!', 'Exactly!')]
C.s4.ok → L3("Qoyil! Endi har bir chaqiruvni alohida o'qiyapsiz: qavsda nima bo'lsa, qutiga shu tushadi.", 'Здорово! Теперь ты читаешь каждый вызов отдельно: что в скобках, то и попадает в коробку.', 'Nice! Now you read each call on its own: whatever is in the brackets is what lands in the box.')
```

### S5 — «Собери функцию с параметром»
```
C.s5.eyebrow → L3("Funksiyani yig'ing", 'Собери функцию', 'Build the function')
C.s5.ask → L3('Kartochkalarni tartib bilan bosing', 'Нажимай карточки по порядку', 'Tap the cards in order')
C.s5.goal → L3("Kerak: har bir darajadan keyin «Daraja tugadi!» va o'z sovrini: oldin 20, keyin 50", 'Нужно: после каждого уровня «Уровень пройден!» и свой приз: сначала 20, потом 50', 'Needed: after each level, “Level complete!” and its own prize: first 20, then 50')
C.s5.say → L3("Mana, eng qiziq joyi: endi funksiyani o'zingiz yig'asiz! Pastda chaqiruvlar tayyor, ularda har xil son bor. Tepadagi to'rtta qatorni kartochkalardan yig'ing. Faqat ehtiyot bo'ling: kartochkalardan uchtasi ortiqcha.",
 'А вот самое интересное: теперь функцию собираешь ты! Внизу вызовы уже готовы, в них разные числа. Собери из карточек четыре строки наверху. Только осторожно: три карточки лишние.',
 'Here’s the best part: now you build the function yourself! The calls below are ready, with different numbers. Build the four lines at the top from the cards. Just be careful: three cards are extra.')
C.s5.msgs.p1Body → L3("Shoshilmang! Oldin sarlavha keladi: function so'zi, nom va parametrli qavslar.", 'Не спеши! Сначала идёт заголовок: слово function, имя и скобки с параметром.', 'Not so fast! The header comes first: the word function, the name and brackets with a parameter.')
C.s5.msgs.p1Close → L3("Yopuvchi jingalak qavs blokni yopadi, u eng oxirida turadi.", 'Закрывающая фигурная скобка закрывает блок, она стоит в самом конце.', 'The closing curly bracket closes the block; it goes at the very end.')
C.s5.msgs.noParam → L3("Pastda bonus son bilan chaqirilyapti. Parametr bo'lmasa, bu son qayerga tushadi?", 'Внизу bonus вызывают с числом. Без параметра куда это число попадёт?', 'Below, bonus is called with a number. Without a parameter, where would that number go?')
C.s5.msgs.valueInHead → L3("Sarlavhaning qavsiga son emas, quti nomi yoziladi. Sonlar pastdagi chaqiruvlarda turibdi, ular har xil.", 'В скобки заголовка пишут не число, а имя коробки. Числа стоят в вызовах внизу, и они разные.', 'The header’s brackets get a box name, not a number. The numbers are in the calls below, and they’re different.')
C.s5.msgs.quoted → L3("Qo'shtirnoqdagi amount oddiy so'z bo'lib qoladi: amount tanga chiqadi. Bizga quti kerak, u qo'shtirnoqsiz yoziladi.", 'amount в кавычках — просто слово, выйдет «amount монет». Нужна коробка, а её пишут без кавычек.', 'amount in quotes is just a word, so you’d get amount coins. We need the box, and it’s written without quotes.')
C.s5.msgs.order → L3("«Kerak» kartochkasiga qarang: oldin «Daraja tugadi!» chiqadi.", 'Посмотри на «Нужно»: сначала «Уровень пройден!».', 'Check “Needed”: “Level complete!” comes first.')
C.s5.msgs.early → L3("Hali erta: blokda ikkala qator ham bo'lishi kerak.", 'Рано: в блоке должны быть обе строки.', 'Too early: both lines need to be in the block.')
C.s5.msgs.head → L3("Sarlavha allaqachon turibdi. Endi blokning qatorlari keladi.", 'Заголовок уже есть. Теперь строки блока.', 'The header is already there. Now the block’s lines.')
C.s5.msgs.headClose → L3("Sarlavha allaqachon turibdi. Endi blokni yoping.", 'Заголовок уже есть. Теперь закрой блок.', 'The header is already there. Now close the block.')
C.s5.hints[0] → L3("Pastda bonus son bilan chaqirilyapti. Bu son tushishi uchun sarlavhaning qavsida nima bo'lishi kerak?", 'Внизу bonus вызывают с числом. Что нужно в скобках заголовка, чтобы это число куда-то попало?', 'Below, bonus is called with a number. What has to be in the header’s brackets for that number to land somewhere?')
C.s5.hints[1] → L3("Tartib: parametrli sarlavha, «Kerak»dagi kabi blok qatorlari, yopuvchi jingalak qavs. Blokda parametr qo'shtirnoqsiz yoziladi.", 'Порядок: заголовок с параметром, строки блока как в «Нужно», закрывающая фигурная скобка. В блоке параметр — без кавычек.', 'The order: the header with a parameter, the block lines as in “Needed”, the closing curly bracket. In the block, the parameter has no quotes.')
C.s5.hints[2] → L3("Namunaga qarang: funksiya boshqa, lekin tartibi xuddi shunday.", 'Посмотри на образец: функция другая, а порядок тот же.', 'Look at the example: a different function, but the same order.')
C.s5.ok → L3("Mana, yig'ildi! Endi qarang: chaqiruvdagi sonni o'zgartiraman, xolos, va sovrin boshqacha bo'ladi. Funksiyaning o'ziga tegmayman.",
 'Готово! А теперь смотри: меняю только число в вызове, и приз другой. Саму функцию не трогаю.',
 'Done! Now watch: I only change the number in the call, and the prize is different. I don’t touch the function itself.')
```

### S6 — «Что в сундуке?»
```
C.s6.eyebrow → L3("Sandiqda nima bor?", 'Что в сундуке?', 'What’s in the chest?')
C.s6.ask → L3("Pastda chaqirilgan funksiyani yarating", 'Создай функцию, которую вызывают внизу', 'Create the function that’s called below')
C.s6.goal → L3("Kerak: «Sandiqda: kalit», keyin «Sandiqda: qilich»", 'Нужно: «В сундуке: ключ», потом «В сундуке: меч»', 'Needed: “In the chest: key”, then “In the chest: sword”')
C.s6.say → L3("Chaqiruvning qavsiga faqat son emas, matn ham qo'yish mumkin, faqat u qo'shtirnoqda bo'ladi. Bu funksiya sandiq ichida nima borligini ko'rsatadi. Lekin birinchi qatordan sarlavha tushib qolibdi: uni yozing.",
 'В скобки вызова можно класть не только число, но и текст, только в кавычках. Эта функция показывает, что лежит в сундуке. Но из первой строки пропал заголовок: напиши его.',
 'You can put not just a number in a call’s brackets, but text too, as long as it’s in quotes. This function shows what’s in the chest. But the header has gone missing from line one: write it.')
C.s6.msgs.empty → L3("Bo'sh joyga funksiyaning sarlavhasini yozing.", 'Впиши в пропуск заголовок функции.', 'Type the function’s header into the gap.')
C.s6.msgs.semi → L3("Sarlavhadan keyin nuqtali vergul qo'yilmaydi: undan keyin darrov blok keladi.", 'После заголовка точку с запятой не ставят: сразу идёт блок.', 'No semicolon after the header: the block comes right after it.')
C.s6.msgs.brace → L3("Jingalak qavslar kodda allaqachon bor: faqat sarlavhani yozing.", 'Фигурные скобки уже есть в коде: напиши только заголовок.', 'The curly brackets are already in the code: write only the header.')
C.s6.msgs.noKw → L3("function so'zisiz JavaScript bu yerda funksiya yaratilayotganini bilmaydi.", 'Без слова function JavaScript не знает, что здесь создают функцию.', 'Without the word function, JavaScript doesn’t know a function is being created here.')
C.s6.msgs.kwTypo → L3("function so'zini harfma-harf tekshiring: hammasi kichik harflar bilan yoziladi.", 'Проверь слово function буква за буквой: только маленькие буквы.', 'Check the word function letter by letter: all small letters.')
C.s6.msgs.noParen → L3("Funksiya nomidan keyin qavslar kerak, ichida esa parametr.", 'После имени функции нужны скобки, а в них параметр.', 'After the function’s name you need brackets, with a parameter inside.')
C.s6.msgs.noParam → L3("Blokda gift turibdi, sarlavhaning qavsi esa bo'sh. Funksiya gift qutisini qayerdan olsin?", 'В блоке стоит gift, а скобки заголовка пустые. Откуда функции взять коробку gift?', 'The block uses gift, but the header’s brackets are empty. Where is the function supposed to get the gift box?')
C.s6.msgs.valueInHead → L3("Sarlavhaning qavsiga qiymat emas, quti nomi yoziladi. Qiymatlar pastda, chaqiruvlarda turibdi.", 'В скобки заголовка пишут имя коробки, а не значение. Значения стоят в вызовах внизу.', 'The header’s brackets get a box name, not a value. The values are in the calls below.')
C.s6.msgs.paramName → L3("Sarlavhadagi parametr nomi blokdagi nom bilan bir xil bo'lishi kerak. Ikkinchi qatorga qarang.", 'Имя параметра в заголовке должно совпасть с именем в блоке. Посмотри на вторую строку.', 'The parameter name in the header must match the name in the block. Look at line two.')
C.s6.msgs.name → L3("Pastda chest funksiyasi chaqirilyapti. Sarlavhadagi nom ham harfma-harf shunday bo'lsin.", 'Внизу вызывают функцию chest. Имя в заголовке должно совпасть буква в букву.', 'Below, the function chest is called. The name in the header must match letter for letter.')
C.s6.msgs.syntax → L3("Konsolda qizil xabar chiqdi: JavaScript sarlavhani tushunmadi. Tartibni tekshiring: function, nom, qavs ichida parametr.", 'В консоли красное сообщение: JavaScript не понял заголовок. Проверь порядок: function, имя, параметр в скобках.', 'There’s a red message in the console: JavaScript didn’t understand the header. Check the order: function, name, parameter in brackets.')
C.s6.msgs.other → L3("Konsolda boshqa narsa chiqdi. «Kerak» kartochkasi bilan solishtiring.", 'В консоли вышло другое. Сравни с «Нужно».', 'Something else came out. Compare it with “Needed”.')
C.s6.hints[0] → L3("Blokka qarang: u yerda qo'shtirnoqsiz qaysi nom turibdi? Pastda funksiya qanday nom bilan chaqirilyapti?", 'Посмотри на блок: какое имя стоит там без кавычек? А как зовут функцию в вызовах?', 'Look at the block: which name sits there without quotes? And what is the function called in the calls?')
C.s6.hints[1] → L3("Sarlavha: function so'zi, funksiyaning nomi, qavs ichida esa blokdagi parametr nomi.", 'Заголовок: слово function, имя функции, а в скобках — имя параметра из блока.', 'The header: the word function, the function’s name, and the parameter name from the block in brackets.')
C.s6.hints[2] → L3("Namunaga qarang: funksiya boshqa, lekin shakli xuddi shunday.", 'Посмотри на образец: функция другая, а вид тот же.', 'Look at the example: a different function, but the same shape.')
C.s6.ok → L3("Ajoyib! Sandiq kalitni ham, qilichni ham ko'rsatdi. Qavsdagi matn gift qutisiga xuddi son kabi tushdi.",
 'Отлично! Сундук показал и ключ, и меч. Текст из скобок попал в коробку gift так же, как число.',
 'Excellent! The chest showed both the key and the sword. The text from the brackets landed in the gift box just like a number.')
```

### S7 — показ «Два параметра»
```
C.s7.eyebrow → L3('Ikkita parametr', 'Два параметра', 'Two parameters')
C.s7.ask → L3('Kuzatib turing: qaysi son qaysi qutiga tushadi?', 'Следи: какое число в какую коробку попадёт?', 'Keep watching: which number goes into which box?')
C.s7.askDone → L3('Qiymatlar tartib bilan tushadi', 'Значения раздаются по порядку', 'Values are handed out in order')
C.s7.say → L3("Sovrin faqat tanga bo'lishi shart emas. Yulduz ham bersak-chi? Buning uchun funksiyaga ikkita son kerak. Kuzatib turing.",
 'Приз не обязательно только монеты. А если дать ещё и звёзды? Для этого функции нужны два числа. Следи.',
 'A prize doesn’t have to be just coins. What if we give stars too? For that the function needs two numbers. Keep watching.')
C.s7.steps[0] → L3("Parametr ikkita ham bo'lishi mumkin, ular vergul bilan ajratiladi. Chaqiruvda ham ikkita qiymat, ular ham vergul bilan. Ranglarga qarang: birinchi qiymat birinchi qutiga, ikkinchisi ikkinchi qutiga tushdi.",
 'Параметров может быть два, их разделяет запятая. И в вызове два значения, тоже через запятую. Смотри на цвета: первое значение попало в первую коробку, второе — во вторую.',
 'There can be two parameters, separated by a comma. The call has two values too, also with a comma. Look at the colours: the first value went into the first box, the second into the second.')
C.s7.steps[1] → L3("Ellik tanga va besh yulduz, xuddi xohlagandek.", 'Пятьдесят монет и пять звёзд, как и хотели.', 'Fifty coins and five stars, just as we wanted.')
C.s7.steps[2] → L3("Endi men sonlarning o'rnini almashtirdim. Besh coins qutisiga tushdi, chunki u birinchi turibdi. JavaScript besh soni yulduzlarga ko'proq mos, deb o'ylamaydi.",
 'А теперь я поменял числа местами. Пять ушло в coins, потому что стоит первым. JavaScript не думает, что пять больше похоже на звёзды.',
 'Now I’ve swapped the numbers. Five went into coins, because it comes first. JavaScript doesn’t think five looks more like stars.')
C.s7.steps[3] → L3("Besh tanga va ellik yulduz chiqdi. Demak, JavaScript ma'noga qaramaydi, tartibga qaraydi: qiymatlar tartib bilan tushadi.",
 'Вышло пять монет и пятьдесят звёзд. Значит, JavaScript смотрит не на смысл, а на порядок: значения раздаются по порядку.',
 'Five coins and fifty stars came out. So JavaScript doesn’t look at meaning, it looks at order: values are handed out in order.')
C.s7.help[0] → L3("Ranglarga qarang: chaqiruvdagi qaysi son qaysi qutiga tushdi?", 'Смотри на цвета: какое число из вызова в какую коробку попало?', 'Look at the colours: which number from the call went into which box?')
C.s7.help[1] → L3("Bir nechta parametr vergul bilan yoziladi. Chaqiruvdagi qiymatlar tartib bilan tushadi: birinchisi birinchi parametrga, ikkinchisi ikkinchisiga.", 'Несколько параметров пишут через запятую. Значения из вызова раздаются по порядку: первое — первому параметру, второе — второму.', 'Several parameters are written with commas. The call’s values are handed out in order: the first to the first parameter, the second to the second.')
C.s7.help[2] → L3("Hayotda ham shunday: «uchinchi uy, o'ninchi xonadon» va «o'ninchi uy, uchinchi xonadon». Sonlar bir xil, lekin eshik butunlay boshqa.", 'В жизни так же: «третий дом, квартира десять» и «десятый дом, квартира три». Числа те же, а дверь совсем другая.', 'Same in life: “house three, flat ten” and “house ten, flat three”. Same numbers, but a completely different door.')
```

### S8 — «Найди и почини»
```
C.s8.eyebrow → L3('Kodni tuzating', 'Почини код', 'Fix the code')
C.s8.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s8.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s8.say → L3("Voy, ikkinchi darajadan keyin sovrin undefined bo'lib qoldi! Konsolda qizil xabar ham yo'q. Buzuq qatorni toping-da, to'g'ri tuzatishni tanlang.",
 'Ой, после второго уровня приз — undefined! А красного сообщения нет. Найди сломанную строку и выбери верное исправление.',
 'Oops, after level two the prize is undefined! And there’s no red message. Find the broken line and pick the right fix.')
C.s8.r2say → L3("Endi konsol qizarib ketdi. Qizil xabarni o'qing: u qaysi qatorni ko'rsatyapti?", 'Теперь консоль покраснела. Прочитай красное сообщение: какую строку оно называет?', 'Now the console has turned red. Read the red message: which line does it point to?')
C.s8.r3say → L3("Oxirgi kodda tanga bilan yulduz almashib qolibdi. Funksiyani o'zgartirmaymiz: uni boshqa darajalar ham chaqiradi. Buzilish qayerda?", 'В последнем коде монеты и звёзды перепутались. Функцию не меняем: её вызывают и другие уровни. Где поломка?', 'In the last code, coins and stars got mixed up. We’re not changing the function: other levels call it too. Where’s the bug?')
```
R1:
```
C.s8.rounds[0].goal → L3("Kerak: ikkinchi darajadan keyin «50 tanga»", 'Нужно: после второго уровня «50 монет»', 'Needed: “50 coins” after level two')
C.s8.rounds[0].why → L3("Qavs bo'sh edi, shuning uchun amount qutisiga undefined tushdi. Har bir chaqiruvda funksiyaga son berish kerak.", 'Скобки были пустые, поэтому в коробку amount попало undefined. Число нужно давать при каждом вызове.', 'The brackets were empty, so undefined landed in the amount box. You have to give the function a number on every call.')
C.s8.rounds[0].fixNo.nameOut → L3("Konsol qizardi: amount funksiya ichidagi quti, tashqarida u yo'q. Chaqiruvga sonning o'zi kerak.", 'Консоль покраснела: amount — коробка внутри функции, снаружи её нет. В вызов нужно само число.', 'The console turned red: amount is a box inside the function; outside it doesn’t exist. The call needs the number itself.')
C.s8.rounds[0].fixNo.decl → L3("Konsol qizardi va hech narsa chiqmadi: function so'zi yangi funksiya yaratadi, uni chaqirmaydi.", 'Консоль покраснела, и не вышло ничего: слово function создаёт новую функцию, а не вызывает её.', 'The console turned red and nothing came out: the word function creates a new function; it doesn’t call one.')
C.s8.rounds[0].wrongLine5 → L3("Bu chaqiruv joyida: yigirma tanga to'g'ri chiqdi.", 'Этот вызов в порядке: двадцать монет вышли как надо.', 'This call is fine: twenty coins came out right.')
C.s8.rounds[0].hint1 → L3("Qaysi darajadan keyin sovrin g'alati chiqdi? Uni qaysi qator chaqirdi?", 'После какого уровня странный приз? Какая строка его вызвала?', 'After which level is the prize strange? Which line called it?')
C.s8.rounds[0].hint2 → L3("Shu chaqiruvning qavsiga qarang: amount qutisi nima oldi?", 'Посмотри в скобки этого вызова: что получила коробка amount?', 'Look inside that call’s brackets: what did the amount box get?')
```
R2:
```
C.s8.rounds[1].why → L3("Blokdagi nom parametr bilan harfma-harf bir xil bo'lishi kerak. Bu yerda bitta harf tushib qolgan edi.", 'Имя в блоке должно совпасть с параметром буква в букву. Здесь не хватало одной буквы.', 'The name in the block must match the parameter letter for letter. One letter was missing here.')
C.s8.rounds[1].fixNo.quote → L3("Konsol endi qizarmadi, lekin tanga o'rniga so'z chiqdi: qo'shtirnoq ichida quti emas, oddiy matn turadi.", 'Консоль больше не красная, но вместо числа вышло слово: в кавычках не коробка, а просто текст.', 'The console isn’t red anymore, but a word came out instead of a number: in quotes it’s plain text, not the box.')
C.s8.rounds[1].fixNo.fixed → L3("Ikkala safar ham yigirma tanga chiqdi: son blokka yozib qo'yildi, parametr endi ishlamayapti.", 'Оба раза вышло двадцать монет: число вписано прямо в блок, и параметр больше не работает.', 'Twenty coins came out both times: the number is written into the block, so the parameter doesn’t do anything now.')
C.s8.rounds[1].callLine → L3("Qizil xabar chaqiruvni emas, ikkinchi qatorni ko'rsatyapti: buzilish blok ichida. Chaqiruv faqat funksiyani ishga tushirdi.", 'Красное сообщение называет не вызов, а вторую строку: поломка внутри блока. Вызов только запустил функцию.', 'The red message points to line two, not the call: the bug is inside the block. The call only started the function.')
C.s8.rounds[1].headOk → L3("Sarlavha joyida: parametr turibdi. Uni blokdagi nom bilan solishtiring.", 'Заголовок в порядке: параметр на месте. Сравни его с именем в блоке.', 'The header is fine: the parameter is there. Compare it with the name in the block.')
C.s8.rounds[1].hint1 → L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?')
C.s8.rounds[1].hint2 → L3("Blokdagi nomni sarlavhadagi parametr bilan harfma-harf solishtiring.", 'Сравни имя в блоке с параметром в заголовке буква в букву.', 'Compare the name in the block with the parameter in the header, letter for letter.')
C.s8.belowRt → L3("Bu qatorga navbat kelmadi: JavaScript qizil xabar chiqqan joyda to'xtab qoldi.", 'До этой строки очередь не дошла: JavaScript остановился там, где вышло красное сообщение.', 'This line never got its turn: JavaScript stopped where the red message came up.')   // сверить с Уроком 13
```
R3:
```
C.s8.rounds[2].goal → L3("Kerak: «50 tanga» va «5 yulduz». Funksiya o'zgarmaydi: uni boshqa darajalar ham chaqiradi", 'Нужно: «50 монет» и «5 звёзд». Функцию не меняем: её вызывают и другие уровни', 'Needed: “50 coins” and “5 stars”. The function stays the same: other levels call it too')
C.s8.rounds[2].why → L3("JavaScript ma'noga qaramaydi, tartibga qaraydi: birinchi qiymat birinchi parametrga tushadi.", 'JavaScript смотрит не на смысл, а на порядок: первое значение попадает в первый параметр.', 'JavaScript doesn’t look at meaning, it looks at order: the first value goes into the first parameter.')
C.s8.rounds[2].fixNo.comma → L3("Konsol qizardi: ikki qiymat o'rtasida vergul yo'q, JavaScript ularni ajrata olmadi.", 'Консоль покраснела: между двумя значениями нет запятой, JavaScript не смог их разделить.', 'The console turned red: there’s no comma between the two values, so JavaScript couldn’t tell them apart.')
C.s8.rounds[2].fixNo.one → L3("Endi yulduz o'rniga undefined chiqdi: ikkinchi qiymat yo'q, ikkinchi qutiga hech narsa tushmadi.", 'Теперь вместо звёзд undefined: второго значения нет, во вторую коробку ничего не попало.', 'Now it says undefined instead of stars: there’s no second value, so nothing landed in the second box.')
C.s8.rounds[2].headKeep → L3("Funksiyani o'zgartirmaymiz, uni boshqa darajalar ham chaqiradi. Chaqiruvdagi sonlar qaysi tartibda turganiga qarang.", 'Функцию не меняем, её вызывают и другие уровни. Посмотри, в каком порядке стоят числа в вызове.', 'We’re not changing the function: other levels call it too. Look at the order of the numbers in the call.')
C.s8.rounds[2].hint1 → L3("Necha tanga va necha yulduz chiqdi? Nima almashib qoldi?", 'Сколько вышло монет и сколько звёзд? Что перепуталось?', 'How many coins and how many stars came out? What got mixed up?')
C.s8.rounds[2].hint2 → L3("Chaqiruvdagi sonlar tartibini sarlavhadagi parametrlar tartibi bilan solishtiring.", 'Сравни порядок чисел в вызове с порядком параметров в заголовке.', 'Compare the order of the numbers in the call with the order of the parameters in the header.')
```
Общее:
```
C.s8.fnOk → L3("Funksiya joyida: birinchi sovrin to'g'ri chiqdi. Buzilish uni chaqirgan joyda.", 'Функция в порядке: первый приз вышел верно. Поломка там, где её вызывают.', 'The function is fine: the first prize came out right. The bug is where it’s called.')
C.s8.wrong → L3("Bu qator joyida. Konsoldagi sovrinlarga yana qarang.", 'Эта строка в порядке. Посмотри ещё раз на призы в консоли.', 'This line is fine. Look at the prizes in the console again.')
C.s8.hint3Line → L3("Yonib turgan qatorni bosing.", 'Нажми подсвеченную строку.', 'Tap the highlighted line.')
C.s8.hint3 → L3("Yonib turgan tuzatishni tanlang.", 'Выбери подсвеченное исправление.', 'Pick the highlighted fix.')
C.s8.right → [L3("Ana, o'sha qator!", 'Вот она!', 'There it is!'), L3('Qoyil!', 'Здорово!', 'Nice!'), L3("To'g'ri!", 'Верно!', 'Right!')]
C.s8.ok → L3("Mana, hammasi tuzaldi! Bo'sh qavs, harfi tushib qolgan nom, o'rni almashgan sonlar: uchalasini ham topdingiz.",
 'Вот, всё исправлено! Пустые скобки, имя без буквы, переставленные числа: все три поломки найдены.',
 'There, all fixed! Empty brackets, a name missing a letter, swapped numbers: you found all three.')
```

### S9 — «Своя функция награды»
```
C.s9.eyebrow → L3("O'z funksiyangiz", 'Своя функция', 'Your own function')
C.s9.ask → L3("Uchta bo'sh joyni to'ldiring va ishga tushiring", 'Заполни три пропуска и запусти', 'Fill the three gaps and run')
C.s9.say → L3("Endi siz o'yin dasturchisisiz! Tepadan sovrin turini tanlang: olmos, medal yoki kalit. Keyin funksiyaga parametr bering va uni har xil qiymat bilan ikki marta chaqiring. Bu safar namuna yo'q, funksiya sizniki.",
 'Теперь ты программист игры! Выбери сверху вид награды: алмазы, медали или ключи. Потом дай функции параметр и вызови её два раза с разными значениями. Образца нет, функция твоя.',
 'Now you’re the game’s programmer! Pick a reward at the top: gems, medals or keys. Then give the function a parameter and call it twice with different values. No example this time: the function is yours.')
C.s9.checklist[0] → L3("O'z parametr nomingiz: lotin harflarida, bo'sh joysiz", 'Своё имя параметра: латиницей, без пробелов', 'Your own parameter name: Latin letters, no spaces')
C.s9.checklist[1] → L3("Blokda xuddi shu nom, qo'shtirnoqsiz", 'В блоке то же имя, без кавычек', 'The same name in the block, without quotes')
C.s9.checklist[2] → L3("Har xil qiymatli ikkita chaqiruv: konsolda turli qatorlar", 'Два вызова с разными значениями: в консоли разные строки', 'Two calls with different values: different lines in the console')
C.s9.checklist[3] → L3("Konsolda qizil xabar ham, undefined ham yo'q", 'В консоли нет ни красной ошибки, ни undefined', 'No red error and no undefined in the console')
C.s9.msgs.empty1 → L3("Birinchi bo'sh joyga parametr nomini yozing.", 'Впиши имя параметра в первый пропуск.', 'Type a parameter name into the first gap.')
C.s9.msgs.empty2 → L3("Ikkinchi bo'sh joyga blokda o'sha nomni yozing.", 'Впиши то же имя во второй пропуск, в блоке.', 'Type the same name into the second gap, in the block.')
C.s9.msgs.empty3 → L3("Pastki bo'sh joyga chaqiruvlarni yozing.", 'Впиши вызовы в нижний пропуск.', 'Type the calls into the bottom gap.')
C.s9.msgs.badName → L3("Parametr nomi bitta so'z bo'ladi: lotin harflarida, bo'sh joysiz va raqam bilan boshlanmaydi. let, if, function kabi so'zlar ham to'g'ri kelmaydi.", 'Имя параметра — одно слово латиницей, без пробелов и не с цифры. Слова вроде let, if, function тоже не подходят.', 'A parameter name is one word in Latin letters, with no spaces, not starting with a digit. Words like let, if and function won’t work either.')
C.s9.msgs.quoted → L3("Qo'shtirnoq ichida oddiy matn bo'ladi. Bizga parametr qutisi kerak: uni qo'shtirnoqsiz yozing.", 'В кавычках — просто текст. Нужна коробка параметра: пиши её без кавычек.', 'Anything in quotes is plain text. We need the parameter box: write it without quotes.')
C.s9.msgs.mismatch → L3("Blokdagi nom sarlavhadagi parametr bilan bir xil emas. Ikkalasini harfma-harf solishtiring.", 'Имя в блоке не совпадает с параметром в заголовке. Сравни их буква в букву.', 'The name in the block doesn’t match the parameter in the header. Compare them letter for letter.')
C.s9.msgs.decl → L3("Funksiya tepada allaqachon yaratilgan. Pastda uni faqat chaqiring.", 'Функция уже создана наверху. Внизу её нужно только вызвать.', 'The function is already created up top. Below, just call it.')
C.s9.msgs.noParens → L3("Chaqiruvda qavslar yo'q: nomdan keyin qavs, ichida esa qiymat bo'lishi kerak.", 'В вызове нет скобок: после имени нужны скобки, а в них значение.', 'The call has no brackets: after the name you need brackets with a value inside.')
C.s9.msgs.fnName → L3("Funksiyani birinchi qatordagi nom bilan chaqiring.", 'Вызывай функцию тем именем, что в первой строке.', 'Call the function by the name in line one.')
C.s9.msgs.nameOut → L3("Parametr funksiya ichidagi quti, tashqarida u yo'q. Chaqiruvning qavsiga qiymatning o'zini yozing.", 'Параметр — коробка внутри функции, снаружи её нет. В скобки вызова пиши само значение.', 'The parameter is a box inside the function; outside it doesn’t exist. Put the value itself in the call’s brackets.')
C.s9.msgs.sep → L3("Ikki chaqiruv o'rtasida nuqtali vergul kerak.", 'Между двумя вызовами нужна точка с запятой.', 'You need a semicolon between the two calls.')
C.s9.msgs.syntax → L3("Konsolda qizil xabar chiqdi: JavaScript kodni tushunmadi. Har bir bo'sh joyni tekshiring.", 'В консоли красное сообщение: JavaScript не понял код. Проверь каждый пропуск.', 'There’s a red message in the console: JavaScript didn’t understand the code. Check each gap.')
C.s9.msgs.noArg → L3("Qarang: undefined chiqdi. Qaysidir chaqiruvda qavs bo'sh qolgan.", 'Смотри: вышло undefined. В одном из вызовов скобки пустые.', 'Look: undefined came out. One of the calls has empty brackets.')
C.s9.msgs.once → L3("Funksiya bir marta chaqirildi. Uni boshqa qiymat bilan yana bir marta chaqiring.", 'Функцию вызвали один раз. Вызови её ещё раз, с другим значением.', 'The function was called once. Call it once more with a different value.')
C.s9.msgs.sameVal → L3("Ikkala safar ham bir xil narsa chiqdi. Chaqiruvlarga har xil qiymat bering.", 'Оба раза вышло одно и то же. Дай вызовам разные значения.', 'The same thing came out both times. Give the calls different values.')
C.s9.hints[0] → L3("Sovrin qutisiga nom o'ylab toping. Keyin shu nomni blokka qo'ying, pastda esa funksiyani har xil son bilan chaqiring.", 'Придумай имя коробки для награды. Потом поставь это же имя в блок, а внизу вызови функцию с разными числами.', 'Think of a name for the reward box. Then put that same name in the block, and below, call the function with different numbers.')
C.s9.hints[1] → L3("Parametr sarlavhaning qavsida, blokda o'sha nom qo'shtirnoqsiz. Chaqiruv: funksiya nomi va qavs ichida son. Ikki chaqiruv o'rtasida nuqtali vergul.", 'Параметр — в скобках заголовка, в блоке то же имя без кавычек. Вызов — имя функции и число в скобках. Между двумя вызовами — точка с запятой.', 'The parameter goes in the header’s brackets; the same name goes in the block without quotes. A call is the function’s name and a number in brackets. A semicolon between the two calls.')
C.s9.hints[2] → L3("Namunaga qarang-da, o'zingiznikini xuddi shunday yozing.", 'Посмотри на образец и напиши своё так же.', 'Look at the example and write yours the same way.')
C.s9.ok → L3("Barakalla! Funksiyangiz har xil sovrin berdi. Bitta funksiya hamma darajalarga yetadi!",
 'Ура! Твоя функция выдала разные награды. Одной функции хватает на все уровни!',
 'Hooray! Your function gave out different rewards. One function is enough for every level!')
```

### E1 — итог
```
C.e1.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e1.ask → L3('Funksiya parametrlari', 'Параметры функции', 'Function parameters')
C.e1.roles.param → L3("function nom(parametr): sarlavhada quti nomi", 'function имя(параметр): в заголовке имя коробки', 'function name(parameter): the box name is in the header')
C.e1.roles.value → L3("nom(30): qiymat parametrga tushadi", 'имя(30): значение попадает в параметр', 'name(30): the value lands in the parameter')
C.e1.roles.fresh → L3("Har chaqiruvda yangi quti. Qavs bo'sh bo'lsa, undefined", 'Каждый вызов — новая коробка. Пустые скобки — undefined', 'Every call, a new box. Empty brackets: undefined')
C.e1.roles.order → L3("Bir nechta parametr: vergul bilan, tartib bilan", 'Несколько параметров: через запятую, по порядку', 'Several parameters: commas, in order')
C.e1.say[k:'riddle'] → L3("Esingizdami, men funksiya birinchi sonni butunlay eslab qoladi, degandim? Adashibman! Har bir chaqiruvda parametr qutisi yangidan paydo bo'ladi va qavsdagi qiymatni oladi.",
 'Помнишь, я думал, что функция запомнит первое число навсегда? Я ошибся! При каждом вызове коробка параметра появляется заново и берёт значение из скобок.',
 'Remember when I thought the function would remember the first number forever? I was wrong! On every call, the parameter box appears again and takes the value from the brackets.')
C.e1.say[k:'param'] → L3("Funksiyaning sarlavhasida, qavs ichida parametr turadi. Bu quti, uning nomini o'zimiz tanlaymiz.",
 'В заголовке функции, в скобках, стоит параметр. Это коробка, и имя ей мы выбираем сами.',
 'In the function’s header, in brackets, sits the parameter. It’s a box, and we choose its name ourselves.')
C.e1.say[k:'value'] → L3("Chaqiruvning qavsiga qiymat qo'yamiz: son yoki qo'shtirnoqdagi matn. U parametr qutisiga tushadi, blokda esa uni nomi bilan, qo'shtirnoqsiz olamiz.",
 'В скобки вызова ставим значение: число или текст в кавычках. Оно попадает в коробку параметра, а в блоке мы берём его по имени, без кавычек.',
 'In the call’s brackets we put a value: a number or text in quotes. It lands in the parameter box, and in the block we take it by name, without quotes.')
C.e1.say[k:'fresh'] → L3("Har bir chaqiruvda quti yangidan paydo bo'ladi. Qavs bo'sh bo'lsa, uning qiymati undefined bo'ladi.",
 'При каждом вызове коробка появляется заново. Если скобки пустые, её значение — undefined.',
 'On every call, the box appears again. If the brackets are empty, its value is undefined.')
C.e1.say[k:'order'] → L3("Parametr bir nechta bo'lsa, ular vergul bilan yoziladi. JavaScript ma'noga qaramaydi, tartibga qaraydi: birinchi qiymat birinchi parametrga tushadi.",
 'Если параметров несколько, их пишут через запятую. JavaScript смотрит не на смысл, а на порядок: первое значение попадает в первый параметр.',
 'If there are several parameters, they’re written with commas. JavaScript doesn’t look at meaning, it looks at order: the first value goes into the first parameter.')
C.e1.say[k:'own'] → L3("Mana, sizning funksiyangiz: har bir chaqiruvda qutiga o'z qiymati tushyapti.",
 'Вот твоя функция: при каждом вызове в коробку попадает своё значение.',
 'Here’s your function: on every call, its own value lands in the box.')
C.e1.say[k:null] → L3("Hozircha funksiyamiz faqat konsolga yozadi. U, masalan, xarid narxini hisoblab, javobni dasturga qaytarib bersa-chi? Buni keyingi darsda bilib olamiz!",
 'Пока наша функция только пишет в консоль. А если бы она, например, посчитала цену покупки и отдала ответ обратно в программу? Этому научимся на следующем уроке!',
 'For now our function only writes to the console. What if it could, say, work out the price of a purchase and hand the answer back to the program? We’ll learn that next lesson!')
```
Слова `return` в голосе нет. Мостик готовит название Урока 15 словом «qaytarib bersa».

## 4. Правки, которые меняют механику (на подтверждение методисту)

**A. S9, кириллица в ¤3.** `CYR_JS` должен срабатывать только на кириллицу вне кавычек. Русский ученик честно пишет `gems("много")` — это верное значение-текст. Сейчас он получил бы ложную причину «klaviaturani ingliz tiliga almashtiring». В ¤1 и ¤2 проверка прежняя.

**B. S9, подписи вывода.** Строки 2 кода по карточкам: uz «Olmos: », «Medal: », «Kalit: »; ru «Алмазы: », «Медали: », «Ключи: »; en «Gems: », «Medals: », «Keys: ». Образец третьей ступени — `"Yurak: "` / `"Сердца: "` / `"Hearts: "`. В черновике было «Medallar: », «Kalitlar: », «Yuraklar: », но по-узбекски подпись перед числом стоит в единственном числе.

**C. S3 R2, образец третьей ступени.** `gems(40);` совпадает с именем функции первой карточки S9 (`gems`) — получается готовая подсказка к самостоятельному заданию. Замена — `xp(40);` (очки опыта, игрокам знакомо).

**D. S3, причины `words` и `twice`.** Ловить по слову из `OUT.coin` своего языка («tanga» / «монет» / «coins»), а не по букве «tanga»: тексты называют слово своего языка.

**E. S4, близнецы R2 и R3.** Добавлены `twin.why` (в черновике был только у R1): `C.s4.rounds[1].twin.why`, `C.s4.rounds[2].twin.why`.

**F. Метка числа вызовов.** RU `'{n} раз'` неверна при 2–4 («2 раз»). Предлагаю `'вызовов: {n}'` / `'calls: {n}'`, uz `'{n} marta'` верна. Это решение Урока 13 — передать туда же.

**G. «sarlavha» и «nuqtali vergul».** Если в текстах Урока 13 заголовок функции назовут иначе или оставят «nuqta-vergul», исполнитель заменяет слово во всех ключах выше одной правкой. Тексты от этого не меняются по смыслу.

**Исполнителю проверить:**
- в речи нигде нет «parameter, ya'ni parametr», «amountga», «amountni»;
- имена `amout`, `amount` в S8 R2 не звучат;
- после сборки прогнать `node .claude/skills/uzbekcha/scripts/tekshir.mjs` по `j8.src.jsx` и послушать «undefined» на прогоне с сервисом.

## 5. Сверка с решением Урока 13

Прочитаны целиком `docs/resheniya-js/urok-13/02-redaktor.md` и `03-metodist-podtverzhdenie.md`; где они расходятся, главнее 03. Ниже — что меняется в тексте раздела 3. Где дан кусок «было → стало», меняется только этот кусок, остальная строка остаётся как есть. «ru, en — без изменений» значит, что правка только узбекская.

### 5.1. Что совпало, править не нужно
- **funksiya / function so'zi.** «funksiya» — само понятие, принимает аффиксы; `function` в речи только как «function so'zi». В Уроке 14 так и есть.
- **yaratish** — так и есть, «e'lon» нигде нет.
- **blok**, «blok ichida», «jingalak qavslar», «oddiy qavslar» — совпадает.
- **sarlavha** для заголовка функции — совпадает. Определение дано в Уроке 13 (S2 `steps[0]`), в Уроке 14 повторно не определяю.
- **nuqtali vergul** — совпадает. Пункт G раздела 4 снят: решение в Уроке 13 то же.
- **«Kerak: …»** на карточках цели и ссылка «Kerak» kartochkasi — совпадает (uz, ru).
- **«chaqirilmadi»** — совпадает (uz, en).
- **Образ рецепта плова** — Урок 14 продолжает «palov retsepti daftarga yozildi» из S2 Урока 13, по-узбекски совпадает.
- **Зачины загадки и разгадки**: «Eshitdim, … ekan», «Nima deysiz, to'g'ri aytyapmanmi?», «Mana, qayerda adashgan ekanman!» — совпадает.
- **Регистр букв словами**: в Уроке 14 поломка регистра не разбирается; в S8 R2 не хватает буквы, и она не звучит.
- **OUT**: «Daraja tugadi!» / «Уровень пройден!» / “Level complete!”, «+20 tanga» / «+20 монет», «1-daraja» / «Уровень 1» — совпадает.
- **Слова и знаки в речи**: «sovrin», «harfma-harf», «Xotira», «Hisob», «qizil xabar», «Qizil xato» только как подпись варианта — совпадает.
- **RU без рода** — совпадает.
- **`UI.next` Урока 13** = «Funksiya parametrlari» / «Параметры функции» / “Function parameters”, совпадает с `C.e1.ask` Урока 14.

### 5.2. Главная правка: «chaqiruv» → «chaqirish»
В Уроке 13 решено: существительное — тоже «chaqirish» («chaqiruv» — «призыв в армию», канцелярит), строка вызова — «chaqiradigan qator». В моих текстах «chaqiruv» стоит во многих местах, ниже — все замены. Во всех строках этого подраздела **ru и en не меняются**: «вызов» и “call” остаются.

**Главная фраза темы** (вопрос 6 раздела 1) теперь:
> «Har bir chaqirishda parametr qutisi yangidan paydo bo'ladi va qavsdagi qiymatni oladi.»

Замены по ключам (uz):
- `C.s1.riddle`: «birinchi chaqiruvda» → «birinchi chaqirishda»
- `C.s2.askDone`: «Sarlavhada parametr, chaqiruvda qiymat» → «Sarlavhada parametr, chaqirishda qiymat»
- `C.s2.steps[1]`: «To'rtinchi qator chaqiruv, qavs ichida o'ttiz.» → «To'rtinchi qator funksiyani chaqiradi, qavs ichida o'ttiz.»
- `C.s2.steps[3]`: «U faqat chaqiruv davomida kerak.» → «U faqat funksiya ishlab turganda kerak.»
- `C.s2.steps[4]`: «Chaqiruvning qavsi bo'sh bo'lsa-chi?» → «Chaqiradigan qatordagi qavs bo'sh bo'lsa-chi?»
- `C.s2.steps[5]`: «Chaqiruvning qavsida esa shu qutiga tushadigan qiymat turadi.» → «Chaqiradigan qatordagi qavsda esa shu qutiga tushadigan qiymat turadi.»
- `C.s2.help[0]`: «Xotiraga qarang: chaqiruvda «bonus ichida» degan guruh» → «Xotiraga qarang: funksiya chaqirilganda «bonus ichida» degan guruh»; «Chaqiruv qatoridagi Hisobga ham qarang.» → «Chaqiradigan qatordagi Hisobga ham qarang.»
- `C.s2.help[1]`: «u chaqiruvda paydo bo'ladi va chaqiruvning qavsidagi qiymatni oladi.» → «u funksiya chaqirilganda paydo bo'ladi va chaqiradigan qatordagi qavsdan qiymat oladi.»
- `C.s3.rounds[0].say`: «faqat chaqiruvning qavsi bo'sh» → «faqat chaqiradigan qatordagi qavs bo'sh»
- `C.s3.rounds[0].hints[1]`: «Sonni chaqiruvning qavsiga qo'yasiz» → «Sonni chaqiradigan qatordagi qavsga qo'yasiz»
- `C.s3.rounds[1].hints[1]`: «Chaqiruv: funksiyaning nomi» → «Chaqirish: funksiyaning nomi»
- `C.s3.ok`: «Son chaqiruvda o'zgaradi» → «Son chaqiradigan qatorda o'zgaradi»
- `C.s3.msgs.empty2`: «Bo'sh qatorga chaqiruv yozing.» → «Bo'sh qatorga funksiyani chaqiradigan kod yozing.»
- `C.s3.msgs.assignArg`: «Chaqiruvning qavsiga nom yozilmaydi» → «Chaqiradigan qatordagi qavsga nom yozilmaydi»
- `C.s3.msgs.nameOut`: «Chaqiruvning qavsiga sonning o'zini qo'ying.» → «Qavsga sonning o'zini qo'ying.»
- `C.s3.msgs.many`: «Bitta chaqiruv yetadi.» → «Bitta chaqirish yetadi.»
- `C.s4.rounds[0].no.kodi`: «ikkinchi chaqiruvda» → «ikkinchi chaqirishda»
- `C.s4.rounds[0].no.last`: «Birinchi chaqiruv ikkinchisidan oldin bajariladi» → «Birinchi chaqirish ikkinchisidan oldin bajariladi»; «Har bir chaqiruvning o'z soni bor.» → «Har bir chaqirishning o'z soni bor.»
- `C.s4.rounds[0].why`: «Birinchi chaqiruvda» → «Birinchi chaqirishda»
- `C.s4.riddle`: «Har bir chaqiruvda parametr qutisi» → «Har bir chaqirishda parametr qutisi»
- `C.s4.rounds[0].twin.why`: «Har bir chaqiruv qutiga» → «Har bir chaqirish qutiga»
- `C.s4.rounds[1].no.remember`: «birinchi chaqiruvda qoldi. Ikkinchi chaqiruvda quti yangi» → «birinchi chaqirishda qoldi. Ikkinchi chaqirishda quti yangi»
- `C.s4.rounds[1].no.err`: «chaqiruv ham joyida» → «chaqirish ham joyida»
- `C.s4.rounds[1].no.skip`: «Beshinchi qator ham chaqiruv: nom va qavslar bor.» → «Beshinchi qator ham funksiyani chaqiradi: nom va qavslar bor.»
- `C.s4.rounds[1].why` и `C.s4.rounds[1].twin.why`: «Ikkinchi chaqiruvda» → «Ikkinchi chaqirishda»
- `C.s4.hints[0]`: «Har bir chaqiruvning qavsiga qarang» → «Chaqiradigan har bir qatordagi qavsga qarang»
- `C.s4.hints[1]`: «Har bir chaqiruvda parametr qutisi» → «Har bir chaqirishda parametr qutisi»
- `C.s4.hints[2]`: «Chaqiruvdagi qiymat» → «Chaqiradigan qatordagi qiymat»
- `C.s4.ok`: «har bir chaqiruvni alohida o'qiyapsiz» → «har bir chaqirishni alohida o'qiyapsiz»
- `C.s5.say`: «Pastda chaqiruvlar tayyor» → «Pastda chaqiradigan qatorlar tayyor»
- `C.s5.msgs.valueInHead`: «pastdagi chaqiruvlarda turibdi» → «pastdagi chaqiradigan qatorlarda turibdi»
- `C.s5.ok` (теперь `ok` + `swap`, см. 5.4, H): «chaqiruvdagi sonni» → «chaqiradigan qatordagi sonni»
- `C.s6.say`: «Chaqiruvning qavsiga faqat son emas, matn ham qo'yish mumkin» → «Funksiyani chaqirganda qavsga faqat son emas, matn ham qo'yish mumkin»
- `C.s6.msgs.valueInHead`: «Qiymatlar pastda, chaqiruvlarda turibdi.» → «Qiymatlar pastda, chaqiradigan qatorlarda turibdi.»
- `C.s7.steps[0]`: «Chaqiruvda ham ikkita qiymat» → «Chaqiradigan qatorda ham ikkita qiymat»
- `C.s7.help[0]`: «chaqiruvdagi qaysi son» → «chaqiradigan qatordagi qaysi son»
- `C.s7.help[1]`: «Chaqiruvdagi qiymatlar» → «Chaqiradigan qatordagi qiymatlar»
- `C.s8.rounds[0].why`: «Har bir chaqiruvda funksiyaga son berish kerak.» → «Har bir chaqirishda funksiyaga son berish kerak.»
- `C.s8.rounds[0].fixNo.nameOut`: «Chaqiruvga sonning o'zi kerak.» → «Qavsga sonning o'zi kerak.»
- `C.s8.rounds[0].wrongLine5`: «Bu chaqiruv joyida» → «Bu chaqirish joyida»
- `C.s8.rounds[0].hint2`: «Shu chaqiruvning qavsiga qarang» → «Shu qatordagi qavsga qarang»
- `C.s8.rounds[1].callLine`: «Qizil xabar chaqiruvni emas, ikkinchi qatorni ko'rsatyapti: buzilish blok ichida. Chaqiruv faqat funksiyani ishga tushirdi.» → «Qizil xabar chaqiradigan qatorni emas, ikkinchi qatorni ko'rsatyapti: buzilish blok ichida. Chaqiradigan qator faqat funksiyani ishga tushirdi.»
- `C.s8.rounds[2].headKeep`: «Chaqiruvdagi sonlar» → «Chaqiradigan qatordagi sonlar»
- `C.s8.rounds[2].hint2`: «Chaqiruvdagi sonlar tartibini» → «Chaqiradigan qatordagi sonlar tartibini»
- `C.s9.msgs.empty3`: «Pastki bo'sh joyga chaqiruvlarni yozing.» → «Pastki bo'sh joyga funksiyani chaqiradigan kod yozing.»
- `C.s9.msgs.noParens`: «Chaqiruvda qavslar yo'q: nomdan keyin qavs, ichida esa qiymat bo'lishi kerak.» → «Qarang: konsol bo'sh. Pastda nom qavssiz turibdi: nomdan keyin qavs, ichida esa qiymat bo'lishi kerak.» (ru: «Смотри: консоль пустая. Внизу имя без скобок: после имени нужны скобки, а в них значение.»; en: 'Look: the console is empty. The name below has no brackets: after the name you need brackets with a value inside.')
- `C.s9.msgs.nameOut`: «Chaqiruvning qavsiga qiymatning o'zini yozing.» → «Qavsga qiymatning o'zini yozing.»
- `C.s9.msgs.sep`: «Ikki chaqiruv o'rtasida nuqtali vergul kerak.» → «Ikkala chaqirishning o'rtasiga nuqtali vergul kerak.» (дословно как в Уроке 13)
- `C.s9.msgs.noArg`: «Qaysidir chaqiruvda» → «Qaysidir chaqirishda»
- `C.s9.msgs.sameVal`: «Chaqiruvlarga har xil qiymat bering.» → «Ikkala chaqirishga har xil qiymat bering.»
- `C.s9.hints[1]`: «Chaqiruv: funksiya nomi va qavs ichida son. Ikki chaqiruv o'rtasida nuqtali vergul.» → «Chaqirish: funksiya nomi va qavs ichida son. Ikkala chaqirishning o'rtasida nuqtali vergul.»
- `C.e1.roles.fresh`: «Har chaqiruvda yangi quti.» → «Har chaqirishda yangi quti.»
- `C.e1.say[k:'riddle']`: «Har bir chaqiruvda parametr qutisi» → «Har bir chaqirishda parametr qutisi»
- `C.e1.say[k:'value']`: «Chaqiruvning qavsiga qiymat qo'yamiz» → «Chaqiradigan qatordagi qavsga qiymat qo'yamiz»
- `C.e1.say[k:'fresh']`: «Har bir chaqiruvda quti» → «Har bir chaqirishda quti»
- `C.e1.say[k:'own']`: «har bir chaqiruvda qutiga» → «har bir chaqirishda qutiga»

В список draft-слов раздела 2, п. 11: «chaqiruv» → «chaqirish» (существительное), добавить «chaqiradigan qator».

### 5.3. Остальные замены (на трёх языках)

**Карточки цели в EN — “Goal: …”, а не “Needed: …”** (Урок 13). Узбекский и русский не меняются.
- `C.s3.rounds[0].goal` en: 'Needed: “50 coins”' → 'Goal: “50 coins”'
- `C.s3.rounds[1].goal` en: 'Needed: “100 coins” after level two' → 'Goal: “100 coins” after level two'
- `C.s5.goal` en: 'Needed: after each level, …' → 'Goal: after each level, …'
- `C.s6.goal` en: 'Needed: “In the chest: key”, …' → 'Goal: “In the chest: key”, …'
- `C.s8.rounds[0].goal` en: 'Needed: “50 coins” after level two' → 'Goal: “50 coins” after level two'
- `C.s8.rounds[2].goal` en: 'Needed: “50 coins” and “5 stars”. …' → 'Goal: “50 coins” and “5 stars”. …'
- `C.s3.msgs.num` en: 'Check “Needed”.' → 'Check the Goal card.'
- `C.s5.msgs.order` en: 'Check “Needed”: “Level complete!” comes first.' → 'Check the Goal card: “Level complete!” comes first.'
- `C.s5.hints[1]` en: 'the block lines as in “Needed”' → 'the block lines as on the Goal card'
- `C.s6.msgs.other` en: 'Compare it with “Needed”.' → 'Compare it with the Goal card.'

**Метки UI — как в Уроке 13.**
- `UI.calledN`: L3('{n} marta', 'вызовов: {n}', 'calls: {n}') → L3('{n} marta chaqirildi', 'вызовов: {n}', 'calls: {n}'). Если тесно — сокращение по правилу Урока 13 (E).
- `UI.notCalled` ru: 'не вызвана' → 'не вызывалась'
- `UI.redErr` → переносится в `OUT.redErr`, текст тот же: L3('Qizil xato', 'Красная ошибка', 'A red error').
- `OUT.lv1`, `OUT.lv2` → `OUT.lvl1`, `OUT.lvl2`, тексты те же.

**Плов в EN** — в Уроке 13 “pilaf”.
- `C.s2.help[2]` en: 'Same in life: a plov recipe is written in the notebook once.' → 'Same in life: a pilaf recipe is written in the notebook once.'

**Регистр, как в Уроке 13.**
- `C.s3.msgs.name` uz: «katta-kichik harflar ham bir xil bo'lsin» → «katta-kichik harflari ham bir xil bo'lsin»; ru, en — без изменений.

**Реакции и признания, чтобы не повторять Урок 13 дословно.**
- `C.s4.rounds[0].no.kodi`: в Уроке 13 S5 уже стоит «Men ham shunday o'ylagandim!» / «Так думал и я!» / “That’s what I thought too!”. Замена зачина:
  - uz: «Men ham shunday o'ylagan edim!» → «Men ham shunga ishongandim!»
  - ru: «Так думал и я!» → «Я в это тоже верил!»
  - en: 'That’s what I thought too!' → 'I believed that too!'
- `C.e1.say[k:'riddle']`: в Уроке 13 Коди уже говорит «Bu safar ham adashibman!». В Уроке 14 — третья ошибка подряд:
  - uz: «Adashibman!» → «Yana adashibman!»
  - ru: «Я ошибся!» → «И снова ошибся!»
  - en: 'I was wrong!' → 'Wrong yet again!'

**S8 — по образцу Урока 13 (`fnOk`, `belowRt`, свой `wrong` на раунд).**
- `C.s8.fnOk`: «Funksiya joyida: birinchi sovrin to'g'ri chiqdi. Buzilish uni chaqirgan joyda.» → «Funksiya joyida: birinchi sovrin to'g'ri chiqdi. Muammo uni chaqiradigan joyda.» ru, en — без изменений.
- `C.s8.belowRt` → ключ `C.s8.rounds[1].belowRt`. Текст с номером строки, как в Уроке 13:
  - uz: «Bu qatorga navbat kelmadi: JavaScript qizil xabar chiqqan joyda to'xtab qoldi.» → «Bu qatorga navbat kelmadi: JavaScript ikkinchi qatordagi xatoda to'xtab qoldi.»
  - ru: «До этой строки очередь не дошла: JavaScript остановился там, где вышло красное сообщение.» → «Эта строка не выполнилась: JavaScript остановился на ошибке во второй строке.»
  - en: 'This line never got its turn: JavaScript stopped where the red message came up.' → 'This line never got its turn: JavaScript stopped at the error on line two.'
  
  Хвост Урока 13 «Tepadagi qatorlar esa ishlab ulgurdi» не беру. Ошибка здесь внутри блока, и строка 3 (`}`) «не ставала» в том смысле, а строка 4 — вызов: фраза запутала бы.
- `C.s8.wrong` → ключ `C.s8.rounds[0].wrong`. Общий `wrong` нужен только в R1 (строки 4 и 6): в R2 и R3 все строки разобраны своими ключами. Текст по образцу Урока 13:
  - uz: «Bu qator joyida. Konsoldagi sovrinlarga yana qarang.» → «Bu qator joyida. Konsolga qarang: qaysi darajadan keyin sovrin g'alati chiqdi?»
  - ru: «Эта строка в порядке. Посмотри ещё раз на призы в консоли.» → «Эта строка в порядке. Посмотри на консоль: после какого уровня странный приз?»
  - en: 'This line is fine. Look at the prizes in the console again.' → 'This line is fine. Look at the console: after which level is the prize strange?'

**S5 — ключи и тексты, как в S6 Урока 13.**
- `C.s5.msgs.head` → ключ `C.s5.msgs.headBody` (места 2–3), текст тот же.
- Новый `C.s5.hintLit` (четвёртый промах на месте, подсветка карточки), дословно как в Уроке 13: L3("Yonib turgan kartochkani bosing.", 'Нажми подсвеченную карточку.', 'Tap the highlighted card.')
- `C.s5.ok` делится на две реплики (см. 5.4, H):
  - `C.s5.ok` → L3("Mana, yig'ildi! Pastdagi ikkita chaqirish bitta funksiyadan ikki xil sovrin oldi: yigirma va ellik.", 'Готово! Два вызова внизу получили от одной функции два разных приза: двадцать и пятьдесят.', 'Done! The two calls below got two different prizes from one function: twenty and fifty.')
  - `C.s5.swap` → L3("Endi qarang: oxirgi qatordagi sonni yuzga o'zgartiraman, xolos. Sovrin ham yuz tanga bo'ldi! Funksiyaning o'ziga tegmadim.", 'А теперь смотри: меняю только число в последней строке, на сто. И приз стал сто монет! Саму функцию я не трогал.', 'Now watch: I only change the number on the last line, to a hundred. And the prize became a hundred coins! I didn’t touch the function itself.')

**S6 — `semi` и `noKw`, как S7 Урока 13.**
- `C.s6.msgs.semi`:
  - uz: «Sarlavhadan keyin nuqtali vergul qo'yilmaydi: undan keyin darrov blok keladi.» → «Shoshilmang! Sarlavhadagi qavslardan keyin nuqtali vergul qo'yilmaydi: undan keyin darrov blok boshlanadi.»
  - ru: «После заголовка точку с запятой не ставят: сразу идёт блок.» → «Не спеши! После скобок заголовка точка с запятой не ставится: сразу идёт блок.»
  - en: 'No semicolon after the header: the block comes right after it.' → 'Not so fast! No semicolon after the header’s brackets: the block starts right after them.'
- `C.s6.msgs.noKw` — добавить вторую фразу Урока 13. Уроку 14 она тоже верна: при `chest(gift)` красное на строке 1.
  - uz: «… yaratilayotganini bilmaydi.» → «… yaratilayotganini bilmaydi. Konsoldagi qizil xabar ham shu qatorni ko'rsatyapti.»
  - ru: «…что здесь создают функцию.» → «…что здесь создают функцию. Красное сообщение в консоли тоже указывает на эту строку.»
  - en: '…a function is being created here.' → '…a function is being created here. The red message in the console points to this line too.'
- `C.s6.msgs.kwTypo` — дословно как в Уроке 13:
  - uz: «hammasi kichik harflar bilan yoziladi» → «uning hamma harflari kichik bo'ladi»
  - ru: «только маленькие буквы» → «в нём только маленькие буквы»
  - en: 'all small letters' → 'it’s all small letters'

**Подсказки полей (`ph`), как в Уроке 13** — новые ключи:
- `C.s3.rounds[0].ph` → L3('son', 'число', 'number')
- `C.s3.rounds[1].ph` → L3('kod', 'код', 'code')
- `C.s6.ph` → L3('sarlavha', 'заголовок', 'header')
- `C.s9.ph1` → L3('parametr', 'параметр', 'parameter')
- `C.s9.ph2` → L3('parametr', 'параметр', 'parameter')
- `C.s9.ph3` → L3('chaqirish', 'вызов', 'call')

**S9 — чек-лист и третья ступень, как в Уроке 13.**
- `C.s9.checklist[2]`:
  - uz: «Har xil qiymatli ikkita chaqiruv: konsolda turli qatorlar» → «Ikki marta chaqirilgan, har xil qiymat bilan: konsolda turli qatorlar»
  - ru: «Два вызова с разными значениями: в консоли разные строки» → «Вызвана два раза, с разными значениями: в консоли разные строки»
  - en: 'Two calls with different values: different lines in the console' → 'Called twice, with different values: different lines in the console'
- `C.s9.hints[2]` — по правке методиста Урока 13: показать, что в образце, и не звать «написать так же», чтобы ученик не переписал чужое имя:
  - uz: «Namunaga qarang-da, o'zingiznikini xuddi shunday yozing.» → «Namunaga qarang: hearts funksiyasida parametr bor va u ikki marta chaqirilgan. O'zingiznikini tanlagan funksiyangiz bilan yozing.»
  - ru: «Посмотри на образец и напиши своё так же.» → «Посмотри на образец: у функции hearts есть параметр, и её вызвали два раза. Свою напиши для выбранной функции.»
  - en: 'Look at the example and write yours the same way.' → 'Look at the example: the hearts function has a parameter and is called twice. Write yours for the function you picked.'
- Новый `C.s9.msgs.halfParens` (см. 5.4, I), по образцу Урока 13: L3("Funksiya bir marta ishladi: pastdagi ikkinchi nom qavssiz turibdi, qavssiz funksiya chaqirilmaydi.", 'Функция сработала один раз: второе имя внизу стоит без скобок, а без скобок функция не вызывается.', 'The function ran once: the second name below has no brackets, and without them the function isn’t called.')

### 5.4. Дополнения к разделу 4 (механика)

**F — снят.** Метку числа вызовов решил Урок 13 (его пункт E): `UI.calledN` = «{n} marta chaqirildi» / «вызовов: {n}» / “calls: {n}”, при нехватке места — под строку или сокращение.

**G — снят.** «sarlavha» и «nuqtali vergul» в Уроке 13 приняты, замен по всему уроку не нужно.

**H. S5, авто-показ «50 → 100» — две реплики, как S6 Урока 13 (его пункт B).** `ok` звучит после сборки и первого запуска. `swap` начинается вместе с печатью «100» в строке 8, второй запуск идёт под неё. Тексты — в 5.3.

**I. S9, `noParens` и новый `halfParens` — как S9 Урока 13 (его п. 3).** `noParens` срабатывает только если ошибки нет, вывод пуст и в ¤3 есть имя функции без `(`. Если вышла одна строка, а второе имя стоит без `(` (`gems(5); gems`), — `halfParens` (встаёт перед `once`). Иначе «Pastda nom qavssiz turibdi» звучит, когда одна строка уже вышла.

**J. S6, `semi` только при слове `function` — как S7 Урока 13 (его п. 3).** `semi` — если ввод кончается на «;» и первое слово `function` или похоже на него (`kwTypo`). Иначе «;» срезается и проверка идёт дальше (`chest(gift);` → `noKw`).

**K. Ключи по образцу Урока 13.**
- `C.s8.belowRt` → `C.s8.rounds[1].belowRt`;
- общий `C.s8.wrong` → `C.s8.rounds[0].wrong` (нажатие на строки 4 и 6 в R1);
- `C.s5.msgs.head` → `C.s5.msgs.headBody`;
- новый `C.s5.hintLit` (четвёртый промах на том же месте);
- `UI.redErr` → `OUT.redErr`;
- `OUT.lv1` / `lv2` → `OUT.lvl1` / `lvl2`.

Тексты прежние или даны в 5.3.
