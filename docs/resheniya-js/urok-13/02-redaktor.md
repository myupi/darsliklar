Агент: редактор узбекского · Область: Урок 13 JS «Функции: создание и вызов» (`lessons/javascript/07-funkcii-1.jsx`), этап «сценарий»
Запуск: 04.12.2026 · Версия: тексты к черновику методиста v1
Файлы (прочитаны, ничего не менял):
- черновик методиста `docs/resheniya-js/urok-13/01-metodist.md` (целиком);
- образец формата: `docs/resheniya-js/urok-12/02-redaktor.md`, `03-metodist-podtverzhdenie.md`;
- оценка урока 11 и ответ на неё: `docs/resheniya-js/urok-11/07-ocenka-uzbek.md`, `09-redaktor-po-ocenke.md`;
- тексты уже собранных уроков для сверки терминов:
  - `tools/js6/j6.src.jsx` (Урок 11: `UI`, `OUT`, весь `C`);
  - `tools/js6b/j6b.src.jsx` (Урок 12: `UI.next`, мостик);
  - `tools/js5/j5.src.jsx` (термины «blok», «jingalak qavs», «qavs ichida»);
  - `tools/js2/j2.src.jsx` («nuqtali vergul»);
  - `tools/js1/j1.src.jsx` («tepadan pastga, qatorma-qator», console.log в речи);
  - `CYR_JS` в `tools/js*/j*-screens.jsx`;
- план курса `lessons/javascript/_course.js`;
- навык `/uzbekcha`: `SKILL.md`, `uslub.md`, `hikoya.md`, `qoliplar.md`, `lugat.md`, `ovoz.md`.
Языки: uz/ru/en · Итог: тексты готовы. Восемь правок трогают механику или данные (раздел 4) — их подтверждает методист.

**Охват.** Тексты для S1–S9 и E1, а также `UI`, `OUT`, близнецы S5 (все три `twin.why`), все причины S3, S5, S6, S7, S8, S9, по три ступени подсказки, плашки итога и мостик к Уроку 14.

**Не проверено:**
- как живой голос v4 turbo произносит `function`, `bonus`, «Hop!» и букву «B» в «katta B harfi». Это покажет только прогон с сервисом озвучки;
- вывод `tekshir.mjs` — исходника урока ещё нет.

## 1. Ответы на вопросы методиста

**1. function и funksiya.**
- **Где вводить.** Термин вводится в S1, в загадке: «Eshitdim, buning uchun function bor ekan, ya'ni funksiya degani: …». Так ученик слышит его до первого показа.
- **Как говорить дальше.** У двух слов разные роли, как у «teg» и `html` в курсе HTML:
  - **«funksiya»** — сама вещь. Это узбекское слово, оно принимает аффиксы: «bonus funksiyasi», «funksiyani chaqiramiz», «funksiyangiz». Оно уже стоит в `UI.next` Урока 12 («Funksiyalar: yaratish va chaqirish») и пойдёт в названия Уроков 13–14.
  - **`function`** — только слово в коде, всегда как «function so'zi»: «function so'zi, nom, qavslar».
- **Почему так, а не только `function`.** Правило `hikoya.md` («дальше только английский термин») здесь не подходит: к `function` нельзя приставить аффикс («function'ni» — нельзя по `lugat.md`). Узбекский термин «funksiya» курс уже принял.
- RU: «функция» / «слово function»; EN: function / the word function.

**2. Создание.**
- Беру **«yaratish»** (как в названии урока): «funksiyani yaratish», «funksiya yaratildi», «yaratish hech narsa chiqarmaydi».
- **«e'lon qilish» не брать.** Слово книжное, и в модуле Bootstrap «e'lon» — это компонент Alert («e'lon» на сайте). Ученик, который прошёл Bootstrap, услышит другое.

**3. Вызов.**
- Глагол — **«chaqirish»**: «funksiyani chaqiramiz», «bonus funksiyasi chaqirildi», «chaqirilgan joyda».
- **Существительное — тоже «chaqirish»**: «ikkita chaqirish», «har bir chaqirish», плашка «chaqirish». Это та же форма, что и «yaratish».
- **«chaqiruv» не брать.** В быту это «harbiy chaqiruv» (призыв в армию). «Chaqiruv qatori» звучит как канцелярит.
- Для строки вызова — **«chaqiradigan qator»**.
- Образ для слова дан в S2: «xuddi do'stingizni ismi bilan chaqirgandek» — объясняет, почему «chaqirish», без «ya'ni».

**4. Тело функции.**
- Беру **«blok»**: так в курсе с урока 5 («Jingalak qavslar ichidagi qatorlar blok deyiladi»). Формы: «funksiya bloki», «blokka o'tdi».
- «tana» не брать: это образ урока 1 HTML (odamcha, bosh, tana).

**5. Знаки в речи.**
- `()` — **«qavslar»**. Где нужен контраст, говорим «oddiy qavslar» и «jingalak qavslar». Курс говорит «qavs ichida», «jingalak qavslar».
- `{}` — **«jingalak qavslar»**, «ochuvchi / yopuvchi jingalak qavs» (как в уроке 5).
- `;` — **«nuqtali vergul»**, не «nuqta-vergul». Так везде в уроке 2 курса («let, nom, tenglik belgisi, qiymat, nuqtali vergul»). В черновике методиста — «nuqta-vergul», это нужно поменять.
- «Скобки — команда „выполни сейчас“» → **«Qavslar «hozir bajar» degani.»** Короткая повелительная форма здесь обращена к JavaScript, а не к ученику, поэтому «Siz» не нарушен.
- «+20» в речи — «yigirma tanga». В голосе нигде не цитирую «+20 tanga» в ёлочках.

**6. Аффиксы при английских именах.**
- Аффикс уходит к «funksiya»: «bonus funksiyasi», «bonus funksiyasini chaqiramiz», «jump funksiyasi», «chest funksiyasi chaqirilyapti».
- Без аффикса имя стоит свободно: «nomi bonus», «Xotirada bonus qutisi».
- Так же: «function so'zi», «function so'zisiz», «console.log kerak emas». Аффикс к «JavaScript» не клею — строю фразу так, чтобы он не понадобился.
- Имена функций для понятности переводятся один раз, как head в HTML: «jump, inglizchada «sakra» degani», «chest, inglizchada «sandiq» degani».

**7. Метки на экране.**
- `UI.notCalled` — **«chaqirilmadi»**. Это пара к «so'ralmadi» Урока 11, понятно.
- `UI.calledN` — **«{n} marta chaqirildi»**. Одно «1 marta» рядом с заголовком непонятно, что считает. В узбекском согласования с числом нет.
- RU — «вызовов: {n}»: «вызвана 1 раз / 2 раза / 5 раз» требует согласования. EN — "calls: {n}".
- Риск длины — в разделе 2, п. 10.
- Подписи к значкам перехода и возврата не нужны: значки и голос («blokka o'tdi», «chaqirilgan qatorga qaytdi») хватают. Текстовые запасные дал в `UI`, если исполнителю понадобятся.

**8. Образы помощи 1-2-3.**
- Оба подходят.
- S2: «palov retsepti daftarga yozildi, lekin hali palov yo'q-ku» — палов знаком каждому ученику, и образ точно делит «записать» и «приготовить».
- S4: «naqarot bir marta yoziladi, har safar kuylanadi». «naqarot» — обычное слово из уроков музыки. Я добавил «keyin qo'shiqni davom ettirasiz» — это и есть возврат к месту вызова.

**9. Загадка и разгадка.**
- Загадка — `C.s1.riddle`: «JavaScript kodni tepadan pastga o'qiydi-ku, buni birinchi darsdan bilamiz. Demak, funksiya tepada tursa, uning xabarlari birinchi chiqadi… Kulgili-ku!».
- Ошибка звучит убедительно: опора на знакомое правило, вывод через «demak».
- Вопрос в конце — «Nima deysiz, to'g'ri aytyapmanmi?», как исправляли в Уроке 11 (вместо кальки «Men haqmanmi?»).
- Разгадка — `C.s5.riddle`: «Mana, qayerda adashgan ekanman!» плюс объяснение. В E1 — «Bu safar ham adashibman!»: Коди ошибается в каждом уроке, и это тёплая шутка, а не третий раз «Adashibman!» подряд.

**10. Строки `OUT`** — все три языка, в разделе 3.
- В речи «1-daraja» и «1-xona» звучат словами: «birinchi daraja», «birinchi xona». Порядковое «1-» голос читает криво (так решили и в Уроке 12).
- Образец S6 «Uch!» заменён на «Parvoz!»: «uch» по-узбекски значит и «лети», и «три».

**11. Аффиксы при `{n}`.**
- В узбекском всё просто: «{n} marta», «{n} marta chiqdi», «{n} marta chaqirildi», без дефиса.
- В RU «{n} раз/раза» не согласуется — переписал оборотами («вызовов было {n}», «вышел столько раз: {n}»). EN — "{n} times".

## 2. Замечания к замыслу

1. **«nuqta-vergul» → «nuqtali vergul»** во всех текстах (см. ответ 5).
2. **Регистр на слух не слышен.**
   - В S8 R2 у методиста `why` «Bonus и bonus — два разных имени». Голосом это одно и то же слово.
   - Переписал: «Katta B harfi bilan Bonus va kichik b harfi bilan bonus JavaScript uchun ikki xil nom».
   - Так же — `fixNo.caps` и `name` в S3 («katta-kichik harflari ham bir xil bo'lsin»).
3. **Заголовок функции.**
   - Беру **«sarlavha»** («funksiyaning sarlavhasi») и один раз определяю его в S2 `steps[0]`: «Birinchi qator uning sarlavhasi bo'ladi: function so'zi, nom, qavslar».
   - Знаю, что в HTML «sarlavha» — это h1. Но смысл тот же («строка-название блока»), а «birinchi qator» не годится: в S6 и S9 заголовок не всегда первый, о нём говорят и в отрыве от номера строки.
   - Слово — в списке draft.
4. **«Kerak» в карточках цели.** У методиста «Нужно: …». Пишу «Kerak: …» / «Нужно: …» / "Goal: …", и S6 ссылается на неё: «Kerak» kartochkasiga qarang.
5. **Род в RU.**
   - Событие S9 «Siz birinchisiz»: в RU «Ты первый!» — с родом. Стало «Ты на первом месте».
   - S3 `many` и S9 `ok` переписаны без согласования с {n}.
6. **S5 R3, третья ступень.** Текст методиста «Горят строки-вызовы…» в R3 неправда: там не горит ни одна строка. Нужен второй текст — раздел 4, пункт A.
7. **S6 `ok` и авто-показ «+30».** Одна реплика должна сначала похвалить, потом описать замену, которой ещё не было. Предлагаю две реплики: `ok` после сборки и `swap` во время замены — пункт B. Если не принимается, есть общий текст `okOne`.
8. **S8, нажатие «не той строки».** Один общий `wrong` на три раунда не подходит:
   - в R1 правильная подсказка — «после какого уровня нет праздника»;
   - в R2 — «какую строку называет красное сообщение».
   Нужен `wrong` на раунд — пункт C.
9. **S3 R2.** Нужна своя короткая реплика раунда (`rounds[1].say`): функция другая (`jump`), и её надо представить, иначе ученик пишет `bonus()` — пункт D. Причина `oldName` остаётся.
10. **Длина на телефоне.**
    - `UI.calledN` uz «2 marta chaqirildi» (18 знаков) рядом со строкой `function bonus() {` (18 знаков) на 360 px помещается по расчёту. Но в E1 имя функции ученика может быть длинным. Запас: метку при нехватке места переносить под строку или сокращать до «{n} marta» — пункт E.
    - Чек-лист S9 в uz длиннее ru на 15–20%, это в пределах.
11. **S9: двусмысленность «o'z nomingiz».** «Funksiyaga o'z nomingizni bering» ученик поймёт как «впиши своё имя», а имени ученика в уроке быть не должно. Везде пишу «funksiyaga nom o'ylab toping», «Funksiya nomi: …».
12. **S5, вариант «Qizil xato».** Слово «xato» здесь — про консоль, не про ответ ученика. Так уже в Уроке 12 (H2). Оставляю.
13. **Повторы похвал и зачинов** разнесены по экранам:
    - похвалы: Topdingiz → Zo'r → To'ppa-to'g'ri / Xuddi shunday → Juda zo'r → Barakalla → Qoyil → Mana, tuzaldi → Ajoyib → Barakalla в E1;
    - зачины разборов: Oz qoldi, Hechqisi yo'q, Qarang, Shoshilmang, Unday emas, Yo'q, … -ku.
    - «Endi navbat sizga!» стоит один раз (S3).

## 3. Тексты

Узбекский написан первым. RU — на «ты» без рода, EN — на "you". Плейсхолдер `{n}` — только из прогона. Слово ученика (имя функции в S9) в текстах не стоит нигде, поэтому меток `sayHide` не нужно.

### UI и OUT
```
UI.notCalled → L3('chaqirilmadi', 'не вызывалась', 'not called')
UI.calledN → L3('{n} marta chaqirildi', 'вызовов: {n}', 'calls: {n}')
UI.fnType → L3('function', 'function', 'function')
UI.jumpIn → L3('blokka', 'в блок', 'into block')          // только если значку нужна подпись
UI.backTo → L3('qaytdi', 'возврат', 'back')               // только если значку нужна подпись
UI.nextLesson → как в Уроке 11: L3('Keyingi dars', 'Следующий урок', 'Next lesson')
UI.next → L3('Funksiya parametrlari', 'Параметры функции', 'Function parameters')
UI.unchecked, UI.twinNext, UI.mem, UI.conEmpty, UI.memEmpty, UI.expected, UI.got, UI.finish, UI.run — как в Уроке 11.
```
```
OUT.lvl1 → L3('1-daraja', 'Уровень 1', 'Level 1')
OUT.lvl2 → L3('2-daraja', 'Уровень 2', 'Level 2')
OUT.lvl3 → L3('3-daraja', 'Уровень 3', 'Level 3')
OUT.done → L3('Daraja tugadi!', 'Уровень пройден!', 'Level complete!')
OUT.p10 → L3('+10 tanga', '+10 монет', '+10 coins')
OUT.p20 → L3('+20 tanga', '+20 монет', '+20 coins')
OUT.p30 → L3('+30 tanga', '+30 монет', '+30 coins')
OUT.hop → L3('Hop!', 'Хоп!', 'Hop!')
OUT.hello → L3('Salom!', 'Привет!', 'Hello!')
OUT.started → L3("O'yin boshlandi", 'Игра началась', 'The game has started')
OUT.gift → L3("Sovg'a!", 'Подарок!', 'A gift!')
OUT.start → L3('Start', 'Старт', 'Start')
OUT.finish → L3('Finish', 'Финиш', 'Finish')
OUT.hit → L3('Zarba!', 'Удар!', 'Hit!')
OUT.boss → L3('Boss javob berdi', 'Босс ответил', 'The boss hit back')
OUT.win → L3("G'alaba!", 'Победа!', 'Victory!')
OUT.final → L3('Final', 'Финал', 'Final')
OUT.redErr → L3('Qizil xato', 'Красная ошибка', 'A red error')      // вариант S5 R3, как в Уроке 12
OUT.room1 → L3('1-xona', 'Комната 1', 'Room 1')
OUT.room2 → L3('2-xona', 'Комната 2', 'Room 2')
OUT.chest → L3('Sandiq ochildi!', 'Сундук открыт!', 'Chest opened!')
OUT.p50 → L3('+50 tanga', '+50 монет', '+50 coins')
OUT.fly → L3('Parvoz!', 'Полёт!', 'Flying!')                          // образец S6 вместо «Uch!»
OUT.ev1a → L3('Sandiq topildi!', 'Сундук найден!', 'Chest found!')
OUT.ev1b → L3('Ichida kalit', 'Внутри ключ', 'A key inside')
OUT.ev2a → L3('Boss yengildi!', 'Босс побеждён!', 'Boss defeated!')
OUT.ev2b → L3('+100 tanga', '+100 монет', '+100 coins')
OUT.ev3a → L3('Yangi rekord!', 'Новый рекорд!', 'New record!')
OUT.ev3b → L3('Siz birinchisiz', 'Ты на первом месте', 'You’re number one')
```
Подпись карточки события S9 — первая строка события (`ev1a`, `ev2a`, `ev3a`).

### S1 — «Три копии»
```
C.s1.eyebrow → L3('Uchta nusxa', 'Три копии', 'Three copies')
C.s1.ask → L3('Kodni ishga tushiring', 'Запусти код', 'Run the code')
C.s1.askDone → L3("Topishmoq: funksiya tepada tursa, uning xabarlari birinchi chiqadimi?", 'Загадка: функция вверху — её сообщения выйдут первыми?', 'Riddle: if the function is at the top, will its messages come out first?')
C.s1.say → L3("Salom! O'tgan dars oxirida so'ragandim-ku: bir xil kodni bir marta yozib, keyin xohlagancha chaqirsa bo'lmaydimi? Mana, o'yinimda aynan shunday kod bor. Har bir daraja oxirida kichik bayram bo'ladi: «Daraja tugadi!» xabari va sovrin tangalar. Ishga tushiring-chi, hammasi joyidami?",
 'Привет! В конце прошлого урока я спрашивал: а можно написать код один раз и потом вызывать сколько хочешь? Вот в моей игре как раз такой код. В конце каждого уровня маленький праздник: «Уровень пройден!» и приз в монетах. Запусти: всё ли в порядке?',
 'Hi! At the end of last lesson I asked: could we write code once and then call it as often as we like? Well, my game has just that kind of code. At the end of every level there’s a little celebration: Level complete! and a coin prize. Run it: is everything okay?')
C.s1.two → L3("Voy! Uchinchi daraja uchun bor-yo'g'i o'n tanga chiqdi. Sovrinni yigirma tangaga o'zgartirgandim, uchinchi nusxada esa unutib qo'yibman. Bir xil qatorlar uch marta yozilgan, demak tuzatish ham uch joyda kerak.",
 'Ой! За третий уровень всего десять монет. Я поменял приз на двадцать, а в третьей копии забыл. Одни и те же строки написаны три раза, значит, и чинить их нужно в трёх местах.',
 'Oops! Level three only gave ten coins. I changed the prize to twenty, but forgot the third copy. The same lines are written three times, so fixing them takes three places too.')
C.s1.riddle → L3("Eshitdim, buning uchun function bor ekan, ya'ni funksiya degani: takrorlanadigan qatorlar bir marta, tepada yoziladi va ularga nom beriladi. Lekin menimcha, bu o'yinni buzadi. JavaScript kodni tepadan pastga o'qiydi-ku, buni birinchi darsdan bilamiz. Demak, funksiya tepada tursa, uning xabarlari birinchi chiqadi: «Daraja tugadi!» birinchi daraja boshlanmasdan oldin chiqib qoladi. Kulgili-ku! Nima deysiz, to'g'ri aytyapmanmi? Dars davomida bilib olamiz.",
 'Говорят, для этого есть function, то есть функция: повторяющиеся строки пишут один раз, вверху, и дают им имя. Но, по-моему, это сломает игру. JavaScript ведь читает код сверху вниз, это мы знаем с первого урока. Значит, если функция вверху, её сообщения выйдут первыми: «Уровень пройден!» появится ещё до начала первого уровня. Смешно же! Как думаешь, я прав? Узнаем по ходу урока.',
 'I’ve heard there’s something called function for this: you write the repeated lines once, at the top, and give them a name. But I think it’ll break the game. JavaScript reads code top to bottom, we know that from lesson one. So if the function sits at the top, its messages will come out first: Level complete! will show up before level one even starts. Silly, right? What do you think, am I right? We’ll find out during the lesson.')
```

### S2 — показ «Создаём и вызываем»
```
C.s2.eyebrow → L3('Yaratish va chaqirish', 'Создаём и вызываем', 'Create and call')
C.s2.ask → L3('Kuzatib turing: konsolda nima chiqarkin?', 'Следи: что появится в консоли?', 'Keep watching: what will the console show?')
C.s2.askDone → L3("Funksiya faqat chaqirilganda ishlaydi", 'Функция работает только при вызове', 'A function runs only when it’s called')
C.s2.say → L3("Keling, funksiyani yaqindan ko'ramiz. Bayram qatorlarini bitta funksiyaga yig'dim va unga bonus deb nom berdim. Qani, JavaScript u bilan nima qilarkin? Kuzatib turing.",
 'Давай рассмотрим функцию поближе. Я собрал строки праздника в одну функцию и назвал её bonus. Посмотрим, что JavaScript с ней сделает? Следи.',
 'Let’s take a closer look at a function. I gathered the celebration lines into one function and named it bonus. So what will JavaScript do with it? Keep watching.')
C.s2.steps[0] → L3("Mana, funksiya shunday yoziladi. Birinchi qator uning sarlavhasi bo'ladi: oldin function so'zi, keyin nomi bonus, keyin qavslar. Jingalak qavslar ichida esa blok turibdi: funksiya bajaradigan qatorlar shu yerda. Endi konsolga qarang: bo'm-bo'sh! JavaScript hech narsa chiqarmadi. U funksiyani Xotirada saqlab qo'ydi, daftarga yozib qo'yilgan retseptdek. Buni funksiyani yaratish deyishadi.",
 'Вот так пишут функцию. Первая строка — её заголовок: сначала слово function, потом имя bonus, потом скобки. А в фигурных скобках стоит блок: здесь строки, которые функция будет выполнять. Теперь посмотри на консоль: пусто! JavaScript ничего не вывел. Он сохранил функцию в «Памяти», как рецепт, записанный в тетрадь. Это называется «создать функцию».',
 'This is how you write a function. The first line is its header: first the word function, then the name bonus, then the brackets. Inside the curly braces is the block: the lines the function will run. Now look at the console: empty! JavaScript printed nothing. It saved the function in Memory, like a recipe written down in a notebook. This is called creating a function.')
C.s2.steps[1] → L3("Endi beshinchi qatorni qo'shdim: nom va qavslar. Bu funksiyani chaqirish bo'ladi, xuddi do'stingizni ismi bilan chaqirgandek. Qavslar «hozir bajar» degani. Qarang: JavaScript shu qatorga yetdi-yu, tepaga, funksiya blokiga o'tdi.",
 'Теперь я дописал пятую строку: имя и скобки. Это вызов функции, как будто зовёшь друга по имени. Скобки значат «выполни сейчас». Смотри: JavaScript дошёл до этой строки и перешёл наверх, в блок функции.',
 'Now I’ve added line five: the name and the brackets. This is calling the function, like calling a friend by name. The brackets mean do it now. Look: JavaScript reached this line and jumped up into the function’s block.')
C.s2.steps[2] → L3("Blokdagi ikkala qator tepadan pastga bajarildi, keyin JavaScript yana beshinchi qatorga qaytdi. Xabarlar faqat hozir chiqdi: funksiya chaqirilganda.",
 'Обе строки блока выполнились сверху вниз, и JavaScript вернулся к пятой строке. Сообщения вышли только сейчас, когда функцию вызвали.',
 'Both lines of the block ran top to bottom, and JavaScript went back to line five. The messages came out only now, when the function was called.')
C.s2.steps[3] → L3("Qavslarni unutsak-chi? JavaScript nomni ko'rdi, lekin blokni bajarmadi: konsol bo'sh. Qavssiz funksiya chaqirilmaydi.",
 'А если забыть скобки? JavaScript видит имя, но блок не выполняет: консоль пустая. Без скобок вызова нет.',
 'What if we forget the brackets? JavaScript sees the name but doesn’t run the block: the console is empty. No brackets, no call.')
C.s2.steps[4] → L3("Demak, ikki qadam bor. Yaratish retseptni daftarga yozib qo'yishga o'xshaydi. Chaqirish esa shu retsept bo'yicha ovqat pishirishga o'xshaydi.",
 'Итак, два шага. Создать функцию — как записать рецепт в тетрадь. Вызвать — как приготовить по этому рецепту.',
 'So there are two steps. Creating a function is like writing a recipe in a notebook. Calling it is like cooking from that recipe.')
C.s2.help[0] → L3("Xotiraga qarang: u yerda bonus qutisi paydo bo'ldi. Birinchi qator yonidagi yozuvga ham qarang: funksiya chaqirildimi yoki yo'qmi?",
 'Смотри на «Память»: там появилась коробка bonus. И на метку у первой строки: вызвали функцию или нет?',
 'Look at Memory: a bonus box has appeared there. And at the label on line one: was the function called or not?')
C.s2.help[1] → L3("Funksiya nomi bor blok bo'ladi. Yaratilganda blok faqat saqlanadi. Nom va qavslar uni chaqiradi: shunda blok bajariladi.",
 'Функция — это блок строк с именем. Когда её создают, блок только сохраняется. Имя со скобками её вызывает: тогда блок выполняется.',
 'A function is a block of lines with a name. When you create it, the block is only saved. The name with brackets calls it: that’s when the block runs.')
C.s2.help[2] → L3("Hayotda ham shunday: palov retsepti daftarga yozildi, lekin hali palov yo'q-ku. Palov kimdir shu retsept bo'yicha pishirganda paydo bo'ladi.",
 'В жизни так же: рецепт плова записан в тетрадь, но плова ещё нет. Плов появится, когда кто-то приготовит его по рецепту.',
 'Same in life: a pilaf recipe is written in a notebook, but there’s no pilaf yet. The pilaf appears when someone cooks it from the recipe.')
```

### S3 — «Вызови функцию»
```
C.s3.eyebrow → L3('Funksiya ishlasin', 'Пусть функция сработает', 'Make it work')
C.s3.ask → L3("bonus funksiyasi ishlasin: bo'sh joyni to'ldiring va ishga tushiring", 'Пусть функция bonus сработает: заполни пропуск и запусти', 'Make the bonus function work: fill the gap and run')
C.s3.ph → L3('kod', 'код', 'code')
C.s3.say → L3("Endi navbat sizga! bonus funksiyasi Xotirada turibdi, lekin konsol hali bo'sh. Pastdagi bo'sh joyga nima yozsangiz, u ishlaydi? Yozing-da, ishga tushiring.",
 'Теперь твоя очередь! Функция bonus лежит в «Памяти», но консоль пока пустая. Что написать в пропуск внизу, чтобы она сработала? Напиши и запусти.',
 'Your turn! The bonus function is in Memory, but the console is still empty. What do you write in the gap below to make it work? Write it and run.')

C.s3.rounds[0].goal → L3("Kerak: konsolda «Daraja tugadi!» va «+20 tanga»", 'Нужно: в консоли «Уровень пройден!» и «+20 монет»', 'Goal: “Level complete!” and “+20 coins” in the console')
C.s3.rounds[0].right → L3("Topdingiz! Nom va qavslar yozildi, blok darrov bajarildi.", 'Верно! Имя и скобки — и блок сразу выполнился.', 'You got it! The name and brackets, and the block ran right away.')
C.s3.rounds[0].hints[0] → L3("Funksiya Xotirada saqlangan. U ishlashi uchun nima yozish kerak?", 'Функция уже сохранена в «Памяти». Что написать, чтобы она выполнилась?', 'The function is already saved in Memory. What do you write to make it run?')
C.s3.rounds[0].hints[1] → L3("Chaqirish shunday yoziladi: funksiya nomi va qavslar, oxirida nuqtali vergul.", 'Вызов — это имя функции и скобки, в конце точка с запятой.', 'A call is the function’s name and brackets, with a semicolon at the end.')
C.s3.rounds[0].hints[2] → L3("Namunaga qarang: bu boshqa funksiya. O'zingiznikini xuddi shunday chaqiring.", 'Посмотри на образец: это другая функция. Свою вызови так же.', 'Look at the example: it’s a different function. Call yours the same way.')
C.s3.rounds[0].example → L3('fly();', 'fly();', 'fly();')

C.s3.rounds[1].say → L3("Endi boshqa funksiya: jump, inglizchada «sakra» degani. Men ikki marta sakramoqchiman: konsolda ikkita «Hop!» chiqsin.",
 'Теперь другая функция: jump, по-английски «прыгай». Я хочу прыгнуть два раза: пусть в консоли будет два «Хоп!».',
 'Now a different function: jump. I want to jump twice: the console should show Hop! two times.')
C.s3.rounds[1].goal → L3("Kerak: «Hop!» ikki marta", 'Нужно: «Хоп!» два раза', 'Goal: “Hop!” twice')
C.s3.rounds[1].hints[0] → L3("Necha marta chaqirsangiz, blok shuncha marta bajariladi.", 'Сколько вызовов, столько раз выполнится блок.', 'As many calls as you write, that’s how many times the block runs.')
C.s3.rounds[1].hints[1] → L3("Ikki marta uchun ikkita chaqirish yozing, ularning o'rtasiga nuqtali vergul qo'ying.", 'Два раза — два вызова подряд, между ними точка с запятой.', 'Twice means two calls in a row, with a semicolon between them.')
C.s3.rounds[1].hints[2] → L3("Namunaga qarang: bu boshqa funksiya, ikki marta chaqirilgan. O'zingiznikini xuddi shunday yozing.", 'Посмотри на образец: другая функция, вызванная два раза. Свою напиши так же.', 'Look at the example: a different function, called twice. Write yours the same way.')
C.s3.rounds[1].example → L3('fly(); fly();', 'fly(); fly();', 'fly(); fly();')
C.s3.ok → L3("Zo'r! Ikkita chaqirish, ikkita «Hop!». Blok bir marta yozilgan, lekin xohlagancha ishlaydi.",
 'Супер! Два вызова — два «Хоп!». Блок написан один раз, а работает сколько хочешь раз.',
 'Awesome! Two calls, two Hops. The block is written once, but it runs as many times as you like.')

C.s3.msgs.empty → L3("Bo'sh joyga kod yozing.", 'Впиши код в пропуск.', 'Type some code into the gap.')
C.s3.msgs.cyr → CYR_JS (общий курса)
C.s3.msgs.decl → L3("function so'zi yangi funksiya yaratadi, lekin funksiya tepada allaqachon turibdi. Endi uni faqat chaqirish kerak: nomi va qavslar.",
 'Слово function создаёт новую функцию, а она уже есть наверху. Её нужно только вызвать: имя и скобки.',
 'The word function creates a new function, but there’s already one at the top. You only need to call it: the name and brackets.')
C.s3.msgs.brace → L3("Jingalak qavslar blokni o'rab turadi, blok esa funksiya ichida allaqachon bor. Chaqirish uchun oddiy qavslar yetadi.",
 'Фигурные скобки обнимают блок, а он уже внутри функции. Для вызова хватит обычных скобок.',
 'Curly braces wrap a block, and the block is already inside the function. Plain brackets are enough for a call.')
C.s3.msgs.log → L3("Funksiyani chaqirish uchun console.log kerak emas: nomi va qavslarning o'zi yetadi.",
 'Чтобы вызвать функцию, console.log не нужен: хватит имени и скобок.',
 'You don’t need console.log to call a function: the name and brackets are enough.')
C.s3.msgs.noParens → L3("Qarang: konsol bo'sh. Qavssiz JavaScript nomni ko'rdi-yu, funksiyani chaqirmadi.",
 'Смотри: консоль пустая. Без скобок JavaScript только увидел имя, но функцию не вызвал.',
 'Look: the console is empty. Without brackets, JavaScript only saw the name and didn’t call the function.')
C.s3.msgs.name → L3("Bunday nomli funksiya yo'q. Xotiradagi nomga qarang: katta-kichik harflari ham bir xil bo'lsin.",
 'Функции с таким именем нет. Посмотри на имя в «Памяти»: большие и маленькие буквы тоже должны совпасть.',
 'There’s no function with that name. Look at the name in Memory: capital and small letters must match too.')
C.s3.msgs.sep → L3("Hechqisi yo'q! Ikkala chaqirishning o'rtasiga nuqtali vergul kerak: JavaScript biri qayerda tugab, ikkinchisi qayerda boshlanishini bilsin.",
 'Ничего страшного! Между двумя вызовами нужна точка с запятой: пусть JavaScript видит, где кончается один и начинается другой.',
 'No worries! You need a semicolon between the two calls, so JavaScript can tell where one ends and the next begins.')
C.s3.msgs.oldName → L3("Bu kodda bonus funksiyasi yo'q. Birinchi qatorga qarang: endi funksiyaning nomi nima?",
 'В этом коде функции bonus нет. Посмотри на первую строку: как теперь зовут функцию?',
 'There’s no bonus function in this code. Look at line one: what’s the function called now?')
C.s3.msgs.syntax → L3("JavaScript bu qatorni tushunmadi. Shakl: funksiya nomi, qavslar, nuqtali vergul.",
 'JavaScript не понял строку. Форма: имя функции, скобки, точка с запятой.',
 'JavaScript didn’t understand the line. The shape: function name, brackets, semicolon.')
C.s3.msgs.once → L3("Oz qoldi! «Hop!» bir marta chiqdi: bitta chaqirish blokni bir marta bajaradi. Ikki marta kerak bo'lsa, yana bir marta chaqiring.",
 'Почти! «Хоп!» вышел один раз: один вызов — один раз. Нужно два — вызови ещё раз.',
 'Close! Hop! came out once: one call runs the block once. You need two, so call it again.')
C.s3.msgs.many → L3("«Hop!» {n} marta chiqdi, lekin ikki marta kerak. Ortiqcha chaqirishlarni o'chiring.",
 '«Хоп!» вышел столько раз: {n}. А нужно два. Убери лишние вызовы.',
 'Hop! came out {n} times, but you need two. Delete the extra calls.')
C.s3.msgs.manyX → L3("«Hop!» juda ko'p marta chiqdi, lekin ikki marta kerak. Ortiqcha chaqirishlarni o'chiring.",
 '«Хоп!» вышел слишком много раз, а нужно два. Убери лишние вызовы.',
 'Hop! came out far too many times, but you need two. Delete the extra calls.')
C.s3.msgs.other → L3("Chiqqan xabarlar «Kerak» kartochkasidagidan boshqacha. Bo'sh joyda faqat funksiyani chaqiradigan kod qolsin.",
 'Вышло не то, что на карточке «Нужно». Оставь в пропуске только вызов функции.',
 'What came out doesn’t match the Goal card. Leave only the function call in the gap.')
```

### S4 — показ «Прыжок в блок и обратно»
```
C.s4.eyebrow → L3('Blokka va orqaga', 'В блок и обратно', 'Into the block and back')
C.s4.ask → L3('Kuzatib turing: JavaScript qayerga boradi?', 'Следи: куда идёт JavaScript?', 'Keep watching: where does JavaScript go?')
C.s4.askDone → L3("Necha marta chaqirilsa, blok shuncha marta bajariladi", 'Сколько вызовов, столько раз выполнится блок', 'As many calls, as many runs of the block')
C.s4.say → L3("Endi bonus funksiyasini ikki marta chaqiramiz. JavaScript kod bo'ylab qanday yurarkin? Strelkalarga e'tibor bering.",
 'Теперь вызовем функцию bonus два раза. Как JavaScript будет ходить по коду? Обрати внимание на стрелки.',
 'Now let’s call the bonus function twice. How will JavaScript move through the code? Watch the arrows.')
C.s4.steps[0] → L3("Birinchi qatorda funksiya faqat yaratiladi, JavaScript undan o'tib ketadi. Beshinchi qator esa chaqiradi. Qarang: JavaScript tepaga, funksiya blokiga sakrab o'tdi.",
 'В первой строке функция только создаётся, JavaScript проходит мимо. А пятая строка — вызов. Смотри: JavaScript перепрыгнул наверх, в блок функции.',
 'On line one the function is only created, so JavaScript moves past it. Line five is a call. Look: JavaScript jumped up into the function’s block.')
C.s4.steps[1] → L3("Blok tepadan pastga bajarildi. Endi qayerga? JavaScript chaqirilgan joyga, beshinchi qatorga qaytadi-da, oltinchi qatorga o'tadi.",
 'Блок выполнен сверху вниз. Куда теперь? JavaScript возвращается туда, где был вызов, на пятую строку, и идёт дальше, на шестую.',
 'The block ran top to bottom. Where to now? JavaScript goes back to where it was called, line five, and moves on to line six.')
C.s4.steps[2] → L3("Oltinchi qator ham chaqiradi. Yana sakrash, yana butun blok. Birinchi qator yonidagi yozuvga qarang: funksiya ikki marta chaqirildi.",
 'Шестая строка — снова вызов. Снова прыжок, снова весь блок. Посмотри на метку у первой строки: функцию вызвали два раза.',
 'Line six is a call too. Another jump, the whole block again. Look at the label on line one: the function was called twice.')
C.s4.steps[3] → L3("Mana, chaqirish shunday ishlaydi: blokka o'tish, butun blokni tepadan pastga bajarish va chaqirilgan qatorga qaytish. Necha marta chaqirsangiz, blok shuncha marta bajariladi.",
 'Вот как работает вызов: прыжок в блок, весь блок сверху вниз и возврат к строке вызова. Сколько вызовов, столько раз выполнится блок.',
 'So this is how a call works: jump into the block, run the whole block top to bottom, and go back to the calling line. As many calls as you make, that’s how many times the block runs.')
C.s4.help[0] → L3("Chaqiradigan qator yonidagi strelkaga va birinchi qator yonidagi yozuvga qarang: funksiya necha marta chaqirildi?",
 'Смотри на стрелку у строки вызова и на метку у первой строки: сколько раз функцию вызвали?',
 'Look at the arrow by the calling line and the label on line one: how many times was the function called?')
C.s4.help[1] → L3("Chaqirilganda JavaScript funksiya blokiga o'tadi, uni boshidan oxirigacha bajaradi va chaqirilgan qatorga qaytadi.",
 'При вызове JavaScript идёт в блок функции, выполняет его целиком и возвращается к строке вызова.',
 'On a call, JavaScript goes into the function’s block, runs it from start to end, and returns to the calling line.')
C.s4.help[2] → L3("Hayotda ham shunday: qo'shiq matnida naqarot bir marta yoziladi. Lekin «naqarot» degan joyga har safar yetganda, uni boshidan oxirigacha kuylaysiz, keyin qo'shiqni davom ettirasiz.",
 'В жизни так же: в тексте песни припев написан один раз. Но каждый раз, дойдя до слова «припев», ты поёшь его целиком и потом продолжаешь песню.',
 'Same in life: a song’s lyrics have the chorus written once. But every time you reach the word chorus, you sing the whole thing, then carry on with the song.')
```

### S5 — «Что выведет консоль?»
```
C.s5.eyebrow → L3('Taxmin qiling', 'Угадай', 'Guess')
C.s5.ask → L3('Konsolda nima chiqadi?', 'Что появится в консоли?', 'What will the console show?')
C.s5.say → L3("Endi siz JavaScript bo'lasiz! Kodni qatorma-qator o'qing-da, konsolda nima chiqishini taxmin qiling. Birinchi kod topishmog'imni tekshiradi: funksiya tepada turibdi. Uning xabari birinchi chiqarmikan?",
 'Теперь JavaScript — это ты! Прочитай код строка за строкой и угадай, что появится в консоли. Первый код проверяет мою загадку: функция стоит вверху. Её сообщение выйдет первым?',
 'Now you’re JavaScript! Read the code line by line and guess what the console will show. The first code tests my riddle: the function is at the top. Will its message come out first?')
C.s5.right → [L3("To'ppa-to'g'ri!", 'В точку!', 'Spot on!'), L3('Xuddi shunday!', 'Точно!', 'Exactly!'), L3('Topdingiz!', 'Верно!', 'You got it!')]
C.s5.riddle → L3("Mana, qayerda adashgan ekanman! JavaScript haqiqatan tepadan pastga o'qiydi. Lekin funksiya blokini faqat chaqirishga yetib kelganda bajaradi, aynan chaqirilgan joyda. Shuning uchun «Daraja tugadi!» birinchi darajadan keyin chiqdi, kerak bo'lganidek.",
 'Вот где я ошибся! JavaScript правда читает сверху вниз. Но блок функции он выполняет, только когда дойдёт до вызова, и именно там, где стоит вызов. Поэтому «Уровень пройден!» вышел после первого уровня, как и нужно.',
 'So that’s where I went wrong! JavaScript really does read top to bottom. But it runs the function’s block only when it reaches the call, right where the call is. That’s why Level complete! came out after level one, just as it should.')

// R1 — загадка
C.s5.rounds[0].no.kodi → L3("Men ham shunday o'ylagandim! Lekin birinchi qator funksiyani faqat yaratadi, hech narsa chiqarmaydi.",
 'Так думал и я! Но первая строка только создаёт функцию, она ничего не выводит.',
 'That’s what I thought too! But the first line only creates the function; it prints nothing.')
C.s5.rounds[0].no.twice → L3("Yaratish hech narsa chiqarmaydi: blok faqat chaqirilganda bajariladi. Bu kodda esa bitta chaqirish bor.",
 'Создание функции ничего не выводит: блок выполняется только при вызове. А вызов в этом коде один.',
 'Creating a function prints nothing: the block runs only when it’s called. And this code has just one call.')
C.s5.rounds[0].no.none → L3("Yo'q, beshinchi qatorda chaqirish bor-ku: nom va qavslar. Demak, blok bajariladi.",
 'Нет, в пятой строке же есть вызов: имя и скобки. Значит, блок выполнится.',
 'No, line five does have a call: the name and brackets. So the block will run.')
C.s5.rounds[0].why → L3("Oldin birinchi daraja, keyin chaqirish va «Daraja tugadi!», oxirida ikkinchi daraja.",
 'Сначала первый уровень, потом вызов — «Уровень пройден!», потом второй уровень.',
 'First level one, then the call gives Level complete!, then level two.')
C.s5.rounds[0].twin.why → L3("«Start» birinchi chiqdi, chunki funksiya hali faqat yaratilgan edi. Keyin chaqirish «Sovg'a!» xabarini chiqardi, oxirida «Finish».",
 '«Старт» вышел первым: функция пока была только создана. Потом вызов — «Подарок!», и в конце «Финиш».',
 'Start came out first, because the function had only been created. Then the call printed A gift!, and Finish came last.')

// R2
C.s5.rounds[1].no.grouped → L3("Chaqirishlar bir joyga yig'ilmaydi: har biri o'z joyida, qatorlar tartibida bajariladi.",
 'Вызовы не собираются вместе: каждый выполняется на своём месте, по порядку строк.',
 'Calls don’t bunch together: each one runs in its own place, in line order.')
C.s5.rounds[1].no.after → L3("Birinchi chaqirish to'rtinchi qatorda, xabardan oldin turibdi. Demak, «Salom!» birinchi chiqadi.",
 'Первый вызов стоит в четвёртой строке, раньше сообщения. Значит, «Привет!» выйдет первым.',
 'The first call is on line four, before the message. So Hello! comes out first.')
C.s5.rounds[1].no.once → L3("Funksiya birinchi chaqirishdan keyin tugab qolmaydi: oltinchi qator uni yana chaqiradi.",
 'Функция не кончается после первого вызова: шестая строка вызывает её снова.',
 'A function isn’t used up after the first call: line six calls it again.')
C.s5.rounds[1].why → L3("To'rtinchi qator «Salom!» chiqardi, beshinchisi o'yin haqidagi xabarni, oltinchisi yana «Salom!»ni.",
 'Четвёртая строка — «Привет!», пятая — сообщение об игре, шестая — снова «Привет!».',
 'Line four gave Hello!, line five the game message, and line six Hello! again.')
C.s5.rounds[1].twin.why → L3("Ikkinchi qator «Zarba!», uchinchisi bossning javobini, to'rtinchisi yana «Zarba!» chiqardi.",
 'Вторая строка — «Удар!», третья — ответ босса, четвёртая — снова «Удар!».',
 'Line two gave Hit!, line three the boss’s reply, and line four Hit! again.')

// R3
C.s5.rounds[2].no.call → L3("Qarang: beshinchi qatorda qavslar yo'q. Qavssiz nom funksiyani chaqirmaydi.",
 'Смотри: в пятой строке нет скобок. Без скобок имя функцию не вызывает.',
 'Look: line five has no brackets. Without brackets, the name doesn’t call the function.')
C.s5.rounds[2].no.err → L3("Unday emas: qizil xabar chiqmaydi, bonus funksiyasi bor. Faqat u qavssiz yozilgani uchun chaqirilmadi.",
 'Не так: ошибки нет, функция bonus существует. Просто без скобок её не вызвали.',
 'Not quite: there’s no red error, the bonus function exists. It just wasn’t called, because there are no brackets.')
C.s5.rounds[2].no.top → L3("Yaratish hech narsa chiqarmaydi, bu kodda esa chaqirish umuman yo'q.",
 'Создание функции ничего не выводит, а вызова здесь нет вовсе.',
 'Creating a function prints nothing, and there’s no call here at all.')
C.s5.rounds[2].why → L3("Faqat birinchi daraja chiqdi: qavssiz nom chaqirish emas.",
 'Только «Уровень 1»: имя без скобок — не вызов.',
 'Only Level 1: a name without brackets isn’t a call.')
C.s5.rounds[2].twin.why → L3("Faqat «Final» chiqdi: win funksiyasi yaratildi, lekin qavssiz yozilgani uchun chaqirilmadi.",
 'Только «Финал»: функция win создана, но без скобок её не вызвали.',
 'Only Final: the win function was created, but without brackets it was never called.')

C.s5.hints[0] → L3("Nom qavslar bilan turgan qatorlarni toping. Blok faqat o'sha qatorlarda bajariladi.",
 'Найди строки, где имя стоит со скобками. Только там выполняется блок.',
 'Find the lines where the name has brackets. That’s the only place the block runs.')
C.s5.hints[1] → L3("Yaratish hech narsa chiqarmaydi. Har bir chaqirish blokni o'z joyida, qatorlar tartibida bajaradi.",
 'Создание ничего не выводит. Каждый вызов выполняет блок на своём месте, по порядку строк.',
 'Creating prints nothing. Each call runs the block in its own place, in line order.')
C.s5.hint3 → L3("Chaqiradigan qatorlar yonib turibdi: blok faqat ularda, har birida bir martadan bajariladi.",
 'Горят строки-вызовы: блок выполнится только на них, по разу на каждой.',
 'The calling lines are lit: the block runs only on them, once on each.')
C.s5.hint3None → L3("Birorta qator ham yonmadi: bu kodda chaqiradigan qator yo'q.",
 'Не горит ни одна строка: в этом коде нет ни одного вызова.',
 'No line is lit: there isn’t a single call in this code.')
C.s5.ok → L3("Juda zo'r! Endi funksiyali kodni o'qiy olasiz: yaratish hech narsa chiqarmaydi, har bir chaqirish blokni o'z joyida bajaradi.",
 'Отлично! Теперь ты читаешь код с функциями: создание ничего не выводит, а каждый вызов выполняет блок на своём месте.',
 'Brilliant! Now you can read code with functions: creating prints nothing, and each call runs the block in its own place.')
```

### S6 — «Собери функцию»
```
C.s6.eyebrow → L3("Funksiyani yig'ing", 'Собери функцию', 'Build the function')
C.s6.ask → L3('Kartochkalarni tartib bilan bosing', 'Нажимай карточки по порядку', 'Tap the cards in order')
C.s6.goal → L3("Kerak: har bir darajadan keyin «Daraja tugadi!», keyin «+20 tanga»", 'Нужно: после каждого уровня «Уровень пройден!», потом «+20 монет»', 'Goal: after every level, “Level complete!”, then “+20 coins”')
C.s6.say → L3("Endi nusxalar o'rniga funksiyaning o'zini yig'amiz! Pastda u ikki marta chaqirilgan, lekin funksiyaning o'zi yo'q. Kartochkalarni to'g'ri tartibda bosing. Faqat ehtiyot bo'ling: uchta kartochka ortiqcha.",
 'Теперь вместо копий соберём саму функцию! Внизу её вызывают два раза, а самой функции нет. Нажимай карточки в правильном порядке. Только осторожно: три карточки лишние.',
 'Now, instead of copies, let’s build the function itself! Below, it’s called twice, but the function isn’t there. Tap the cards in the right order. Careful though: three cards are extra.')
C.s6.miss.p1Body → L3("Shoshilmang! Funksiya sarlavhadan boshlanadi: function so'zi, nom va qavslar.",
 'Не спеши! Функция начинается с заголовка: слово function, имя и скобки.',
 'Not so fast! A function starts with its header: the word function, the name and brackets.')
C.s6.miss.p1Close → L3("Yopuvchi jingalak qavs blokni yopadi, u eng oxirida keladi.",
 'Закрывающая фигурная скобка закрывает блок, она в самом конце.',
 'The closing curly brace closes the block; it comes at the very end.')
C.s6.miss.noKw → L3("Unday emas: function so'zisiz JavaScript bu yerda yangi funksiya yaratilayotganini tushunmaydi.",
 'Не так: без слова function JavaScript не поймёт, что здесь создают новую функцию.',
 'Not quite: without the word function, JavaScript won’t know a new function is being created here.')
C.s6.miss.noParen → L3("Oz qoldi! Nomdan keyin qavslar kerak, ichi bo'sh bo'lsa ham.",
 'Почти! После имени нужны скобки, даже пустые.',
 'Close! The name needs brackets after it, even empty ones.')
C.s6.miss.call → L3("Bu chaqirish: u funksiyani ishga tushiradi, lekin yaratmaydi. Chaqirishlar pastda allaqachon turibdi.",
 'Это вызов: он запускает функцию, но не создаёт её. Вызовы уже стоят внизу.',
 'That’s a call: it runs the function but doesn’t create it. The calls are already down below.')
C.s6.miss.order → L3("«Kerak» kartochkasiga qarang: oldin «Daraja tugadi!» chiqishi kerak.",
 'Посмотри на карточку «Нужно»: сначала должно выйти «Уровень пройден!».',
 'Check the Goal card: Level complete! has to come out first.')
C.s6.miss.early → L3("Hali erta: blokda ikkala qator ham bo'lishi kerak.",
 'Рано: в блоке должны быть обе строки.',
 'Too early: the block needs both lines.')
C.s6.miss.headBody → L3("Sarlavha allaqachon bor. Endi blokning qatorlari kerak.",
 'Заголовок уже есть. Теперь нужны строки блока.',
 'The header’s already there. Now the block needs its lines.')
C.s6.miss.headClose → L3("Sarlavha allaqachon bor. Endi blokni yopish kerak.",
 'Заголовок уже есть. Теперь блок нужно закрыть.',
 'The header’s already there. Now the block needs closing.')
C.s6.hints[0] → L3("Funksiya sarlavhadan boshlanadi: function so'zi, nom, qavslar va ochuvchi jingalak qavs.",
 'Функция начинается с заголовка: слово function, имя, скобки, открывающая фигурная скобка.',
 'A function starts with its header: the word function, the name, brackets and an opening curly brace.')
C.s6.hints[1] → L3("Tartib shunday: sarlavha, keyin «Kerak» kartochkasidagi tartibda blok qatorlari, oxirida yopuvchi jingalak qavs.",
 'Порядок: заголовок, строки блока как в «Нужно», закрывающая фигурная скобка.',
 'The order: the header, the block lines as on the Goal card, then the closing curly brace.')
C.s6.hints[2] → L3("Namunaga qarang: bu boshqa funksiya, lekin tartib xuddi shunday.",
 'Посмотри на образец: другая функция, но порядок тот же.',
 'Look at the example: a different function, but the same order.')
C.s6.hintLit → L3("Yonib turgan kartochkani bosing.", 'Нажми подсвеченную карточку.', 'Tap the highlighted card.')
C.s6.ok → L3("Barakalla! Nusxalar o'rniga endi bitta blok bor, pastdagi ikkita chaqirish uni ikki marta ishlatdi.",
 'Ура! Вместо копий теперь один блок, и два вызова внизу запустили его два раза.',
 'Hooray! Instead of copies there’s now one block, and the two calls below ran it twice.')
C.s6.swap → L3("Endi qarang: sovrinni faqat uchinchi qatorda o'ttiz tangaga o'zgartiraman. Ikkala daraja ham o'ttiz tanga oldi! Tuzatish bitta joyda bo'ldi.",
 'А теперь смотри: меняю приз только в третьей строке, на тридцать. Оба уровня получили по тридцать монет! Чинить пришлось в одном месте.',
 'Now watch: I change the prize to thirty, only on line three. Both levels got thirty coins! The fix happened in one place.')
C.s6.okOne → L3("Barakalla! Nusxalar o'rniga endi bitta blok bor. Endi qarang: sovrinni bitta qatorda o'ttiz tangaga o'zgartiraman, ikkala daraja ham o'ttiz tanga oladi. Tuzatish bitta joyda bo'ladi.",
 'Ура! Вместо копий — один блок. А теперь смотри: меняю приз в одной строке на тридцать, и оба уровня получают тридцать монет. Чинить нужно в одном месте.',
 'Hooray! One block instead of copies. Now watch: I change the prize to thirty on one line, and both levels get thirty coins. The fix happens in one place.')
```
`okOne` нужен, только если правка B не принимается.

### S7 — «Создай функцию для сундука»
```
C.s7.eyebrow → L3('Sandiq funksiyasi', 'Функция-сундук', 'The chest function')
C.s7.ask → L3('Pastda chaqirilgan funksiyani yarating va ishga tushiring', 'Создай функцию, которую вызывают внизу, и запусти', 'Create the function that’s called below, then run')
C.s7.goal → L3("Kerak: har bir xonada sandiq ochilsin", 'Нужно: в каждой комнате открывается сундук', 'Goal: a chest opens in every room')
C.s7.ph → L3('sarlavha', 'заголовок', 'header')
C.s7.say → L3("Yangi xonalarda sandiq bor! Pastda chest funksiyasi ikki marta chaqirilgan, chest inglizchada «sandiq» degani. Uning bloki ham tayyor, faqat sarlavhasi tushib qolibdi. Sarlavhani yozing-da, ishga tushiring.",
 'В новых комнатах есть сундук! Внизу дважды вызывают функцию chest, по-английски это «сундук». Её блок тоже готов, пропал только заголовок. Напиши заголовок и запусти.',
 'There’s a chest in the new rooms! Below, the chest function is called twice. Its block is ready too; only the header has gone missing. Write the header and run it.')
C.s7.msgs.empty → L3("Bo'sh joyga funksiyaning sarlavhasini yozing.", 'Впиши в пропуск заголовок функции.', 'Type the function’s header into the gap.')
C.s7.msgs.cyr → CYR_JS
C.s7.msgs.semi → L3("Shoshilmang! Sarlavhadagi qavslardan keyin nuqtali vergul qo'yilmaydi: undan keyin darrov blok boshlanadi.",
 'Не спеши! После скобок заголовка точка с запятой не ставится: сразу идёт блок.',
 'Not so fast! No semicolon after the header’s brackets: the block starts right after them.')
C.s7.msgs.brace → L3("Jingalak qavslar kodda allaqachon bor: faqat sarlavhani yozing.",
 'Фигурные скобки уже есть в коде: напиши только заголовок.',
 'The curly braces are already in the code: write just the header.')
C.s7.msgs.noKw → L3("function so'zisiz JavaScript bu yerda funksiya yaratilayotganini bilmaydi. Konsoldagi qizil xabar ham shu qatorni ko'rsatyapti.",
 'Без слова function JavaScript не знает, что здесь создают функцию. Красное сообщение в консоли тоже указывает на эту строку.',
 'Without the word function, JavaScript doesn’t know a function is being created here. The red message in the console points to this line too.')
C.s7.msgs.kwTypo → L3("function so'zini harfma-harf tekshiring: uning hamma harflari kichik bo'ladi.",
 'Проверь слово function буква за буквой: в нём только маленькие буквы.',
 'Check the word function letter by letter: it’s all small letters.')
C.s7.msgs.noParen → L3("Oz qoldi! Nomdan keyin qavslar kerak, ichi bo'sh bo'lsa ham. Qavssiz sarlavha chala qoladi.",
 'Почти! После имени нужны скобки, даже пустые. Без них заголовок не закончен.',
 'Close! The name needs brackets after it, even empty ones. Without them the header isn’t finished.')
C.s7.msgs.name → L3("Pastda chest funksiyasi chaqirilyapti, lekin bunday nomli funksiya yo'q. Sarlavhadagi nom chaqirishdagi bilan harfma-harf bir xil bo'lsin.",
 'Внизу вызывают функцию chest, а функции с таким именем нет. Имя в заголовке должно совпасть с вызовом буква в букву.',
 'The chest function is called below, but there’s no function with that name. The name in the header must match the call letter for letter.')
C.s7.msgs.syntax → L3("JavaScript sarlavhani tushunmadi. Shakl: function so'zi, nom, qavslar. Nomda bo'sh joy bo'lmaydi.",
 'JavaScript не понял заголовок. Форма: слово function, имя, скобки. В имени не бывает пробелов.',
 'JavaScript didn’t understand the header. The shape: the word function, the name, brackets. A name can’t have spaces.')
C.s7.msgs.other → L3("Konsolda kerakli xabarlar chiqmadi. Sarlavhani yana bir bor tekshiring: function so'zi, nom, qavslar.",
 'В консоли не то, что нужно. Проверь заголовок ещё раз: слово function, имя, скобки.',
 'The console doesn’t show what’s needed. Check the header again: the word function, the name, brackets.')
C.s7.hints[0] → L3("Pastdagi chaqirishlarga qarang: funksiyaning nomi nima?", 'Посмотри на вызовы внизу: как зовут функцию?', 'Look at the calls below: what’s the function called?')
C.s7.hints[1] → L3("Funksiya sarlavhasi: function so'zi, nom, qavslar.", 'Заголовок функции: слово function, имя, скобки.', 'A function header: the word function, the name, brackets.')
C.s7.hints[2] → L3("Namunaga qarang: bu boshqa funksiya. O'zingiznikini xuddi shunday yozing.", 'Посмотри на образец: другая функция. Свою напиши так же.', 'Look at the example: a different function. Write yours the same way.')
C.s7.example → L3('function dance()', 'function dance()', 'function dance()')
C.s7.ok → L3("Qoyil! Sandiq ikkala xonada ham ochildi. Sarlavhadagi nom chaqirishdagi bilan harfma-harf bir xil, shuning uchun JavaScript funksiyani topdi.",
 'Здорово! Сундук открылся в обеих комнатах. Имя в заголовке и в вызове совпало буква в букву, поэтому JavaScript нашёл функцию.',
 'Nice! The chest opened in both rooms. The name in the header matches the call letter for letter, so JavaScript found the function.')
```

### S8 — «Найди и почини»
```
C.s8.eyebrow → L3('Kodni tuzating', 'Почини код', 'Fix the code')
C.s8.ask → L3("Buzuq qatorni bosing, keyin tuzatishni tanlang", 'Нажми сломанную строку, потом выбери исправление', 'Tap the broken line, then pick the fix')
C.s8.askFix → L3("To'g'ri tuzatishni tanlang", 'Выбери верное исправление', 'Pick the right fix')
C.s8.say → L3("Voy, ikkinchi darajadan keyin bayram bo'lmadi! Lekin qizil xabar ham yo'q. Buzuq qatorni toping-da, tuzating.",
 'Ой, после второго уровня праздника нет! А красного сообщения тоже нет. Найди сломанную строку и почини.',
 'Oh no, there’s no celebration after level two! But there’s no red message either. Find the broken line and fix it.')
C.s8.r2say → L3("Endi konsol qizarib ketdi, lekin birinchi daraja xabari chiqib ulgurdi. Qizil xabarni o'qing-da, buzuq qatorni toping.",
 'Теперь консоль покраснела, но «Уровень 1» успел выйти. Прочитай красное сообщение и найди сломанную строку.',
 'Now the console turned red, but Level 1 made it out. Read the red message and find the broken line.')
C.s8.r3say → L3("Bu yerda esa hech narsa chiqmadi, hatto birinchi daraja ham. Nima buzilgan ekan?",
 'А здесь не вышло вообще ничего, даже «Уровень 1». Что сломалось?',
 'And here nothing came out at all, not even Level 1. What broke?')

// R1 — строка 7, bonus;
C.s8.rounds[0].why → L3("Qavssiz nom faqat tilga olindi, lekin chaqirilmadi. Endi har bir darajadan keyin bayram bor.",
 'Без скобок имя только упомянули, но не вызвали. Теперь праздник после каждого уровня.',
 'Without brackets the name was only mentioned, not called. Now there’s a celebration after every level.')
C.s8.rounds[0].fixNo.brace → L3("Konsol qizarib ketdi, hatto birinchi daraja ham chiqmadi. Jingalak qavslar blok uchun, chaqirish uchun oddiy qavslar kerak.",
 'Консоль покраснела, не вышел даже «Уровень 1». Фигурные скобки — для блока, а для вызова нужны обычные.',
 'The console turned red, and not even Level 1 came out. Curly braces are for blocks; a call needs plain brackets.')
C.s8.rounds[0].fixNo.decl → L3("Konsol qizardi: function so'zi funksiyani yaratadi, chaqirmaydi. Funksiya esa tepada allaqachon bor.",
 'Консоль покраснела: слово function создаёт функцию, а не вызывает. А функция уже есть наверху.',
 'The console turned red: the word function creates a function, it doesn’t call one. And the function is already at the top.')
C.s8.rounds[0].wrongLine5 → L3("Bu chaqirish joyida: birinchi bayram chiqdi-ku.", 'Этот вызов в порядке: первый праздник ведь вышел.', 'This call is fine: the first celebration did come out.')
C.s8.rounds[0].wrong → L3("Bu qator joyida. Konsolga qarang: qaysi darajadan keyin bayram yo'q?", 'Эта строка в порядке. Посмотри на консоль: после какого уровня нет праздника?', 'This line is fine. Look at the console: after which level is there no celebration?')
C.s8.rounds[0].hint1 → L3("Qaysi darajadan keyin bayram yo'q? Uni qaysi qator chaqirishi kerak edi?", 'После какого уровня нет праздника? Какая строка должна была его вызвать?', 'After which level is there no celebration? Which line should have called it?')
C.s8.rounds[0].hint2 → L3("Chaqirishlarga qarang: hammasida qavslar bormi?", 'Посмотри на вызовы: у всех ли есть скобки?', 'Look at the calls: do they all have brackets?')

// R2 — строка 5, Bonus();
C.s8.rounds[1].why → L3("JavaScript uchun katta va kichik harf har xil. Katta B harfi bilan Bonus va kichik b harfi bilan bonus ikki xil nom.",
 'Для JavaScript большая и маленькая буквы разные. Bonus с большой B и bonus с маленькой b — два разных имени.',
 'To JavaScript, capital and small letters are different. Bonus with a capital B and bonus with a small b are two different names.')
C.s8.rounds[1].fixNo.caps → L3("Konsol yana qizardi: nom hali ham katta harf bilan boshlanyapti. Funksiyaning nomi esa kichik harfdan boshlanadi.",
 'Консоль снова покраснела: имя всё ещё начинается с большой буквы. А имя функции начинается с маленькой.',
 'The console turned red again: the name still starts with a capital letter. But the function’s name starts with a small one.')
C.s8.rounds[1].fixNo.noParens → L3("Qizil xabar yo'qoldi, lekin «Daraja tugadi!» ham chiqmadi: qavssiz nom funksiyani chaqirmaydi.",
 'Красное сообщение пропало, но и «Уровень пройден!» не вышел: без скобок имя функцию не вызывает.',
 'The red message is gone, but Level complete! didn’t come out either: without brackets the name doesn’t call the function.')
C.s8.rounds[1].belowRt → L3("Bu qatorga navbat kelmadi: JavaScript beshinchi qatordagi xatoda to'xtab qoldi. Tepadagi qatorlar esa ishlab ulgurdi.",
 'Эта строка не выполнилась: JavaScript остановился на ошибке в пятой строке. А строки выше успели выполниться.',
 'This line never got its turn: JavaScript stopped at the error on line five. The lines above did get to run.')
C.s8.rounds[1].wrong → L3("Bu qator joyida: birinchi daraja chiqdi-ku. Qizil xabar qaysi qatorni ko'rsatyapti?", 'Эта строка в порядке: «Уровень 1» ведь вышел. Какую строку называет красное сообщение?', 'This line is fine: Level 1 did come out. Which line does the red message point to?')
C.s8.rounds[1].hint1 → L3("Qizil xabar qaysi qatorni ko'rsatyapti?", 'Какую строку называет красное сообщение?', 'Which line does the red message point to?')
C.s8.rounds[1].hint2 → L3("Chaqirishdagi nomni sarlavhadagi nom bilan harfma-harf solishtiring.", 'Сравни имя в вызове с именем в заголовке буква в букву.', 'Compare the name in the call with the name in the header, letter for letter.')

// R3 — строка 1, function bonus {
C.s8.rounds[2].why → L3("Funksiya nomidan keyin doim qavslar keladi, ichi bo'sh bo'lsa ham. Ularsiz JavaScript kodni tushunmadi va birorta qatorni ham bajarmadi.",
 'После имени функции всегда идут скобки, даже пустые. Без них JavaScript не понял код и не выполнил ни одной строки.',
 'A function name is always followed by brackets, even empty ones. Without them JavaScript didn’t understand the code and ran no lines at all.')
C.s8.rounds[2].fixNo.noKw → L3("Konsol yana qizardi: function so'zisiz JavaScript bu yerda funksiya yaratilayotganini bilmaydi.",
 'Консоль снова покраснела: без слова function JavaScript не знает, что здесь создают функцию.',
 'The console turned red again: without the word function, JavaScript doesn’t know a function is being created here.')
C.s8.rounds[2].fixNo.noName → L3("Konsol yana qizardi: endi funksiyaning nomi tushib qoldi. Nomsiz funksiyani pastda chaqirib bo'lmaydi.",
 'Консоль снова покраснела: теперь пропало имя функции. Функцию без имени внизу не вызовешь.',
 'The console turned red again: now the function’s name is missing. You can’t call a nameless function below.')
C.s8.below → дословно C.s7.below Урока 11 (для строк 2–5 в R3)
C.s8.rounds[2].hint1 → L3("Qizil xabar yonidagi raqamga qarang: bu qaysi qator?", 'Посмотри на номер у красного сообщения: какая это строка?', 'Look at the number by the red message: which line is it?')
C.s8.rounds[2].hint2 → L3("Sarlavhaga qarang: function so'zi, nom, qavslar, hammasi joyidami?", 'Посмотри на заголовок: всё ли на месте — function, имя, скобки?', 'Look at the header: is everything there, function, the name, brackets?')

C.s8.fnOk → L3("Funksiya to'g'ri yozilgan. Muammo uni chaqiradigan joyda.", 'Функция написана верно. Беда там, где её вызывают.', 'The function is written correctly. The trouble is where it’s called.')
C.s8.hint3Line, C.s8.hint3 → как в Уроке 11 («Yonib turgan qatorni bosing.» / «Yonib turgan tuzatishni tanlang.»)
C.s8.right → [L3("Ana, o'sha qator!", 'Вот она!', 'There it is!'), L3('Qoyil!', 'Здорово!', 'Nice!'), L3("To'g'ri!", 'Верно!', 'Right!')]
C.s8.ok → L3("Mana, tuzaldi! Uchala kod ham ishladi: qavssiz qolgan nom, katta harfli nom va sarlavhada tushib qolgan qavslar topildi.",
 'Вот, исправлено! Все три кода работают: нашлись имя без скобок, имя с большой буквы и пропавшие скобки в заголовке.',
 'There, fixed! All three codes work: you found the name without brackets, the name with a capital letter and the missing brackets in the header.')
```

### S9 — «Своя функция»
```
C.s9.eyebrow → L3("O'z funksiyangiz", 'Своя функция', 'Your own function')
C.s9.ask → L3("Funksiyaga nom bering, pastda chaqiring va ishga tushiring", 'Дай функции имя, вызови внизу и запусти', 'Name the function, call it below and run')
C.s9.ph1 → L3('nom', 'имя', 'name')
C.s9.ph2 → L3('chaqirish', 'вызов', 'call')
C.s9.say → L3("Oxirgi topshiriq: o'yinimga o'zingiz yangi voqea qo'shasiz! Tepada voqeani tanlang. Keyin funksiyaga nom o'ylab toping va uni pastda chaqiring. Namuna yo'q, funksiya sizniki!",
 'Последнее задание: ты сам добавишь в мою игру новое событие! Выбери событие сверху. Потом придумай функции имя и вызови её внизу. Образца нет, функция твоя!',
 'Last task: you’ll add a new event to my game yourself! Pick an event at the top. Then think up a name for the function and call it below. No example this time: the function is yours!')
C.s9.checklist[0] → L3("Funksiya nomi: lotin harflarida, bo'sh joysiz", 'Имя функции: латиницей, без пробелов', 'Function name: Latin letters, no spaces')
C.s9.checklist[1] → L3("Pastda kamida ikki marta chaqirilgan", 'Внизу вызвана хотя бы два раза', 'Called below at least twice')
C.s9.checklist[2] → L3("Konsolda qizil xabar yo'q", 'В консоли нет красного сообщения', 'No red message in the console')
C.s9.msgs.empty1 → L3("Birinchi bo'sh joyga funksiyaning nomini yozing.", 'Впиши в первый пропуск имя функции.', 'Type the function’s name into the first gap.')
C.s9.msgs.empty2 → L3("Ikkinchi bo'sh joyga funksiyani chaqiradigan kod yozing.", 'Впиши во второй пропуск вызов функции.', 'Type the function call into the second gap.')
C.s9.msgs.cyr → CYR_JS
C.s9.msgs.badName → L3("Funksiya nomi bitta so'z bo'ladi: lotin harflarida, bo'sh joysiz va raqamdan boshlanmaydi. if, let kabi JavaScript so'zlari ham nom bo'la olmaydi.",
 'Имя функции — одно слово латинскими буквами, без пробелов и не с цифры. Служебные слова JavaScript, вроде if и let, тоже не подходят.',
 'A function name is one word in Latin letters, with no spaces, not starting with a digit. JavaScript words like if and let can’t be names either.')
C.s9.msgs.decl → L3("Pastda function so'zi kerak emas: funksiya tepada yaratildi, bu yerda uni faqat chaqirasiz.",
 'Внизу слово function не нужно: функция создана наверху, здесь её только вызывают.',
 'You don’t need the word function below: the function was created at the top, and here you only call it.')
C.s9.msgs.noParens → L3("Qarang: konsol bo'sh. Pastda nom qavssiz turibdi, qavssiz funksiya chaqirilmaydi.",
 'Смотри: консоль пустая. Внизу имя стоит без скобок, а без скобок функция не вызывается.',
 'Look: the console is empty. The name below has no brackets, and without them the function isn’t called.')
C.s9.msgs.name → L3("Pastdagi nom sarlavhadagi nom bilan bir xil emas. Ikkalasini harfma-harf solishtirib ko'ring.",
 'Имя внизу не совпадает с именем в заголовке. Сравни их буква в букву.',
 'The name below doesn’t match the name in the header. Compare them letter for letter.')
C.s9.msgs.sep → L3("Ikkala chaqirishning o'rtasiga nuqtali vergul kerak.", 'Между двумя вызовами нужна точка с запятой.', 'You need a semicolon between the two calls.')
C.s9.msgs.syntax → L3("Konsolda qizil xabar chiqdi: JavaScript kodni tushunmadi. Pastdagi har bir chaqirish: nom, qavslar, nuqtali vergul.",
 'В консоли красное сообщение: JavaScript не понял код. Каждый вызов внизу — имя, скобки, точка с запятой.',
 'There’s a red message in the console: JavaScript didn’t understand the code. Each call below is the name, brackets, semicolon.')
C.s9.msgs.none → L3("Konsol bo'sh: funksiya hali bir marta ham chaqirilmadi.", 'Консоль пустая: функцию ещё ни разу не вызвали.', 'The console is empty: the function hasn’t been called even once.')
C.s9.msgs.once → L3("Hechqisi yo'q! Blok bir marta ishladi, chunki chaqirish bitta. Kamida ikki marta kerak.",
 'Ничего страшного! Блок сработал один раз, потому что вызов один. А нужно хотя бы два.',
 'No worries! The block ran once, because there’s one call. You need at least two.')
C.s9.hints[0] → L3("Funksiyangiz nima qiladi? Shunga mos nom o'ylab toping, keyin aynan o'sha nomni pastda ham yozing.",
 'Что делает твоя функция? Придумай имя под это, потом напиши то же имя внизу.',
 'What does your function do? Think up a name that fits, then write that same name below.')
C.s9.hints[1] → L3("Chaqirish: nom, qavslar, nuqtali vergul. Ikki marta uchun ikkita chaqirish.", 'Вызов — имя, скобки, точка с запятой. Два раза — два вызова.', 'A call is the name, brackets, semicolon. Twice means two calls.')
C.s9.hints[2] → L3("Namunaga qarang: wave funksiyasi yaratilgan va ikki marta chaqirilgan. O'zingiznikini o'z nomingiz bilan yozing.",
 'Посмотри на образец: функция wave создана и вызвана два раза. Напиши свою со своим именем.',
 'Look at the example: the wave function is created and called twice. Write yours with its own name.')
C.s9.example → L3('function wave() { … }   ·   wave(); wave();', 'function wave() { … }   ·   wave(); wave();', 'function wave() { … }   ·   wave(); wave();')
C.s9.ok → L3("Ajoyib! Funksiyangiz {n} marta chaqirildi va har safar butun blok bajarildi. O'yinimda endi sizning voqeangiz bor!",
 'Отлично! Вызовов было {n}, и каждый раз блок выполнился целиком. Теперь в моей игре есть твоё событие!',
 'Excellent! Your function was called {n} times, and the whole block ran every time. Now my game has your event!')
C.s9.okMany → L3("Ajoyib! Funksiyangiz ko'p marta chaqirildi va har safar butun blok bajarildi. O'yinimda endi sizning voqeangiz bor!",
 'Отлично! Вызовов много, и каждый раз блок выполнился целиком. Теперь в моей игре есть твоё событие!',
 'Excellent! Your function was called many times, and the whole block ran every time. Now my game has your event!')
```
В `hints[2]` слова «o'z nomingiz bilan» стоят сразу после «funksiya», рядом с образцом wave. Если методист видит риск, что ученик поймёт это как «своё имя», замена: «O'zingiznikini boshqa nom bilan yozing.» / «Свою напиши с другим именем.» / "Write yours with a different name."

### E1 — итог
```
C.e1.eyebrow → L3('Xulosa', 'Итог', 'Summary')
C.e1.ask → L3('Funksiyalar: yaratish va chaqirish', 'Функции: создание и вызов', 'Functions: creating and calling')
C.e1.roles.function → L3("function nom() { … }: funksiya yaratildi, blok saqlandi", 'function имя() { … } — функция создана, блок сохранён', 'function name() { … }: function created, block saved')
C.e1.roles.call → L3("nom(); chaqirish: blok shu yerda bajariladi", 'имя(); — вызов: блок выполняется здесь', 'name(); is a call: the block runs here')
C.e1.roles.again → L3("Har bir chaqirish: yana butun blok. Tuzatish bitta joyda", 'Каждый вызов — снова весь блок; чинить — в одном месте', 'Every call runs the whole block; fix it in one place')
C.e1.roles.parens → L3("Qavssiz chaqirish yo'q", 'Без скобок вызова нет', 'No brackets, no call')
C.e1.say[k:'riddle'] → L3("Esingizdami, men funksiya tepada tursa, uning xabarlari birinchi chiqadi, degandim? Bu safar ham adashibman! Blok funksiya chaqirilgan joyda bajariladi.",
 'Помнишь, я говорил, что раз функция вверху, её сообщения выйдут первыми? Я опять ошибся! Блок выполняется там, где функцию вызвали.',
 'Remember when I said the function’s messages would come out first because it sits at the top? Wrong again! The block runs where the function is called.')
C.e1.say[k:'function'] → L3("function so'zi, nom va qavslar funksiyani yaratadi. Blok Xotirada saqlanadi, lekin hali hech narsa chiqmaydi.",
 'Слово function, имя и скобки создают функцию. Блок сохраняется в «Памяти», но пока ничего не выводится.',
 'The word function, a name and brackets create a function. The block is saved in Memory, but nothing comes out yet.')
C.e1.say[k:'call'] → L3("Nom va qavslar funksiyani chaqiradi. JavaScript blokka o'tadi, uni tepadan pastga bajaradi va chaqirilgan joyga qaytadi.",
 'Имя и скобки вызывают функцию. JavaScript переходит в блок, выполняет его сверху вниз и возвращается к месту вызова.',
 'A name and brackets call the function. JavaScript jumps into the block, runs it top to bottom, and returns to where it was called.')
C.e1.say[k:'again'] → L3("Har bir chaqirish butun blokni qaytadan bajaradi. Nusxalar kerak emas, tuzatish esa bitta joyda bo'ladi.",
 'Каждый вызов снова выполняет весь блок. Копии не нужны, а чинить можно в одном месте.',
 'Every call runs the whole block again. No copies needed, and fixes happen in one place.')
C.e1.say[k:'parens'] → L3("Esingizda bo'lsin: qavssiz nom funksiyani chaqirmaydi.",
 'Запомни: имя без скобок функцию не вызывает.',
 'Remember: a name without brackets doesn’t call the function.')
C.e1.say[k:'own'] → L3("Mana, sizning funksiyangiz: bir marta yozildi, bir necha marta ishladi. Endi o'yinimga voqealarni siz ham qo'sha olasiz!",
 'Вот твоя функция: написана один раз, сработала несколько раз. Теперь ты тоже можешь добавлять события в мою игру!',
 'Here’s your function: written once, run several times. Now you can add events to my game too!')
C.e1.say[k:null] → L3("Barakalla! Lekin bonus funksiyamiz har doim yigirma tanga beradi. Har bir darajada boshqa sovrin kerak bo'lsa-chi? Funksiyaga son berib yuborsa bo'ladimi? Keyingi darsda bilib olamiz!",
 'Ура! Но наш bonus всегда даёт двадцать монет. А если на каждом уровне нужен свой приз? Можно ли передать функции число? Узнаем на следующем уроке!',
 'Hooray! But our bonus function always gives twenty coins. What if every level needs a different prize? Can we hand the function a number? We’ll find out next lesson!')
```

### Новые слова (draft, требует валидации узбекским методистом курса)
- funksiya (как понятие; в `UI.next` Урока 12 уже есть);
- yaratish (функции);
- chaqirish (глагол и существительное «вызов»);
- chaqirilmadi, {n} marta chaqirildi (метки);
- sarlavha (заголовок функции);
- nusxa (копия строк);
- sovrin (приз);
- tilga olindi (упомянуто, но не вызвано);
- harfma-harf (буква в букву);
- naqarot, retsept (образы помощи).

## 4. Правки, которые меняют механику (на подтверждение методисту)

**A. S5 R3: третья ступень помощи.** Когда в коде нет ни одного вызова, вместо `hint3` выводится `hint3None` («Birorta qator ham yonmadi: bu kodda chaqiradigan qator yo'q.»). Текст `hint3` в R3 был бы неправдой.

**B. S6: `ok` и `swap` — две реплики.** `ok` звучит сразу после сборки и запуска. `swap` звучит, когда «+20» печатается как «+30» и код запускается второй раз: голос идёт за тем, что меняется на экране. Если правка не принимается — `okOne`.

**C. S8: `wrong` на раунд** (`rounds[i].wrong`) вместо общего. В R1 подсказка ведёт к консоли без ошибки, в R2 — к красному сообщению. R3 по-прежнему отвечает `below` Урока 11.

**D. S3 R2: своя реплика раунда** `rounds[1].say` (знакомит с `jump`). Подсказки и образцы — тоже по раундам (`rounds[i].hints`, `rounds[i].example`): у раунда 2 образец `fly(); fly();`.

**E. Метка `UI.calledN`.**
- uz — «{n} marta chaqirildi», ru — «вызовов: {n}», en — "calls: {n}".
- Если метка не помещается рядом со строкой заголовка (360 px, длинное имя функции ученика в E1), её переносить под строку или сокращать до «{n} marta» / «{n}» / «{n}».
- Подписи к значкам перехода и возврата (`UI.jumpIn`, `UI.backTo`) — только если без них значки непонятны. В речи всё сказано.

**F. Строки консоли.**
- В речи `OUT` с цифрами («1-daraja», «1-xona», «+20 tanga») звучат словами — тексты так и написаны. В коде на экране — как в `OUT`.
- Образец S6 — `console.log("Parvoz!")` вместо `"Uch!"`.

**G. S9: подпись карточки события — первая строка события** (`OUT.ev1a`, `ev2a`, `ev3a`), без отдельного текста.

**H. Термины — исполнителю проверить по всему уроку:**
- нигде нет «nuqta-vergul», только «nuqtali vergul»;
- нет «chaqiruv» и «e'lon qilish»;
- `function` в речи всегда со словом «so'zi» или как имя в коде, а понятие — «funksiya»;
- регистр букв в речи описан словами («katta B harfi»), а не двумя одинаково звучащими именами.
