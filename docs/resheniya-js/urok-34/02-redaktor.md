Агент: редактор узбекского · Область: Урок 34 JS «С каждым элементом: forEach» (`lessons/javascript/19-foreach.jsx`, n: 19), этап «сценарий», шаг 2 «В0»
Запуск: 07.12.2026 · Версия: тексты к черновику методиста v1 (`docs/resheniya-js/urok-34/01-metodist.md`)

**Прочитано:**
- `urok-34/01-metodist.md` — целиком;
- `urok-33/03-metodist-podtverzhdenie.md` — п. 1, 4.2, 4.5, 6.2;
- мой `urok-33/02` — `OUT`, мост;
- `urok-13/02` — «chaqiruv» не берём, `UI.calledN` «{n} marta chaqirildi»;
- `urok-24/02` — «topilganlar ro'yxati»;
- `urok-26/02` — «… nomli class».

Файлы не менял, ничего не коммитил.

**Итог.** Тексты готовы на uz/ru/en. Найдено 20 мест, где черновик неправдив на части ввода, озвучивает ввод ученика или расходится с курсом (раздел 2). Правки A–Q ждут подтверждения (раздел 4).

Самое важное:
- **Ввод ученика звучал бы.** В S7 причины `called34`, `caseFn34`, `paramOut`, `listCmd34` называли бы имя функции, параметра или коробки, а их пишет ученик. Сделаны общие тексты.
- **Отказ на верном решении.** `emptyFn34` и `noFunc34` до запуска отвергали бы решение стрелкой целиком во втором поле. Методист засчитывает стрелку — меняется условие.
- **«chaqiruv».** В Уроке 13 решено его не брать: в быту это «призыв в армию». Заменено на «… marta chaqirildi».
- **Повторы концовок.** Концовка моста E2 «Keyingi darsda bilib olamiz!» повторяет Урок 31. `then` E2 говорил «слева / справа», а на телефоне блоки стоят друг под другом.

**Охват:**
- META, `UI`, `OUT`;
- H2: `say[0..1]`, `right`, `wrong`, `askDone`;
- S1, S3: все остановки, помощь 1-2-3;
- S2: три раунда, все `no.*`, `riddle`, `why`, все `twin.why`, подсказки раундов, `hint3`, `twinNo`, `ok`;
- S4: три раунда целиком;
- S5: все места и кусочки;
- S6: три раунда;
- S7: карточки, цели, чек-лист, все причины, подсказки;
- E2: плашки, речь, мост, `UI.next`.

**Не проверено:**
- как v4 turbo читает «forEach», «querySelectorAll» внутри узбекской фразы;
- вывод `tekshir.mjs` — исходника ещё нет;
- тексты ошибок Chrome (п. 5.4 черновика) — без прогона;
- черновика Урока 35 нет: мост и `UI.next` сверены только с `_course.js`.

## 1. Ответы на вопросы методиста

**1. Зачины.**
- Вторая фраза H2 «Men shunday so'z topdim: forEach.» — новая, годится. Не совпадает со вторыми фразами Уроков 32 и 33.
- Зачин разгадки S2: «Adashibman!» близок к «Endi tushundim, qayerda adashibman!», а «Ochiq aytsam…» уже в ходу. Беру **«Ishladi-ku!»** / «Сработало же!» / “It worked!”. Это правда при любом выборе ученика: `forEach` у списка правда сработал.

**2. «forEach, ya'ni «har biri uchun»»** — подходит как единственное «ya'ni» урока (S1 `steps[1]`).
- RU и EN — оборотом «по-английски «для каждого»», как в Уроках 17 и 32.

**3. Вызов.**
- **«chaqiruv» не беру** (решение Урока 13). Глагол — «chaqiradi», «chaqirildi», «uch marta chaqirildi».
- Метка у заголовка — `UI.calledN` Урока 13: «{n} marta chaqirildi» / «вызовов: {n}» / “calls: {n}”. «1-marta» Урок 13 отверг: непонятно, что считает.
- `UI.callTable` — «Chaqirishlar» / «Вызовы» / “Calls”.
- `UI.callNo` — «Nechanchi marta» / «Какой по счёту» / “Call №”. Печатно, ячейки 1, 2, 3.

**4. Надписи.**
- `OUT.markAll` — «Hammasini belgilash» / «Отметить всех» / “Mark all”.
- Карточки — «Jamoa» / «Команда» / “Team”, «Spam» / «Спам» / “Spam”, «Belgilash» / «Отметить» / “Mark”.

**5. `UI.forEachToo34`** — «Bu ham ishladi! Har bir element bilan bir xil ish qilish uchun odatda forEach yoziladi.» RU и EN — раздел 3.

**6. Мост.**
- «Vali ismli o'yinchini» — живо, имя из `OUT` (RU «Ваню», EN “Ben”).
- «oxirigacha yuraveradi» — правда и живо.
- Концовку меняю (п. 2.15).

**7. `UI.next` Урока 35** — «Qidiruv: find» / «Поиск: find» / “Search: find”. RU совпадает с `_course.js`.

**8. `C.e2.say.then`** — «Mana o'tgan darsdagi kodingiz, yonida esa bugungisi.» Без «слева / справа» (п. 2.16).
- «Только короче» из 33/03 не беру. Программа Урока 33 может быть «Bekor qilish», где цикла нет, и «короче» было бы неправдой.

## 2. Замечания к замыслу

**Ввод ученика звучал бы (S7):**
1. **`called34`** («Со скобками addLi вызвалась…»). В S7 имя функции пишет ученик. Нужен один общий текст для S4 R2 и S7: «funksiya nomidan keyin qavs…».
2. **`caseFn34`, `noFn34`** — без имён, общие.
3. **`paramOut`** называет `player`. В S4 R2 это имя из печатного кода, звучать можно. В S7 параметр называет ученик — нужен свой общий `paramOut7`.
4. **`listCmd34`** называет `spams` и `msg`. Нужен общий текст: «topilganlar ro'yxatida remove yo'q…».
5. **`noParens34`** — «remove» неправда на `.classList.add` без скобок. Текст общий: «buyruq qavssiz yozilgan».

**Неправда на части ввода:**
6. **S7 `emptyFn34` и `noFunc34` до запуска** отвергли бы засчитываемое решение стрелкой целиком в ¤2, например `document.querySelectorAll(".spam").forEach(m => m.remove())`.
   - Пустота — только если пусты оба поля, или ¤1 пусто и во всём коде нет ни `function`, ни `=>`.
   - `noFunc34` — только если в коде нет ни `function`, ни `=>`.
7. **S4 R1 `forWord`** («это слово цикла») неправда на `forEvery` и подобных. Срабатывает только на `for` в любом регистре; прочее — `noMethod34`.
8. **S7 `noMethod34`** «У массива нет такой команды» неправда, если перед точкой элемент из `getElementById`. В S7 нужен свой `noMethod7`: «nuqtadan oldin massiv ham, topilganlar ro'yxati ham emas».
9. **`nullSel34`** «Селектор ничего не нашёл» — `null` или `undefined` могли прийти и не из поиска. Текст нейтральный, как `nobody33`; условие — и на `undefined`.
10. **S4 R3 `firstOnly34`** «каждый раз уходил первый спам». На `spams[0]` правда, но текст нейтральный надёжнее: «har chaqirishda o'sha bitta xabar…».
11. **S4 R3 `cls34`** «осталось на странице». С `hidden` сообщение пропадает с вида — правда только про Elements. Текст: «xabarning o'zi Elements bo'limida qoldi».
12. **S4 R3: `null.remove()` уходил в `other`** (`document.querySelector(".Spam").remove()`). Годится `nobody33` Урока 33 (33/03 п. 4.5 — «годится, если remove внутри функции»).
13. **S3 `steps[1]` «yangisini»** звучит как новый `ul`. Решение Урока 33 (L): «items ro'yxati har bosishda qaytadan yig'iladi».
14. **S2 R2 `why` «пустоту»** — результат функции здесь `undefined`. Так и говорим, как в Уроке 15.

**Расхождения с курсом:**
15. **Концовки и зачины:**
    - мост E2 «Keyingi darsda bilib olamiz!» — Урок 31;
    - S2 «Adashibman!» — близко к зачину Урока 13;
    - E2 `riddle` «Я думал…» по форме совпадает с E1 Урока 32 («Men … qidirgandim»).
    
    Заменены: «Keyingi dars aynan shu haqda!», «Ishladi-ku!», «Taxminimning teskarisi chiqdi».
16. **E2 `then` «слева / справа»** на телефоне неправда.
17. **«chaqiruv»** (S1 `steps[2]`) и **метка «1-marta»** — см. п. 1.3.
18. **Аффиксы:** «forEach'ga», «show'ni» в черновике нет, но по черновику местами просится. У меня — «forEach buyrug'i», «show funksiyasi».
19. **S3 `help[2]`** («дежурный раздаёт каждому листок») повторяет образ S1 `help[2]`. S3 — про то, кто кого вызывает: «директор → классный руководитель → каждый ученик».
20. **Имена в RU и EN** — по `OUT`: Madina / Vali / Sardor → Маша / Ваня / Саша, Mia / Ben / Sam; Ali → Аня / Amy.
    - В H2 и S1 печатный массив на языке урока, речь его не цитирует, кроме имени из «Памяти».

**Проверка вводов:**

| Ввод | Где | Что выходит | Причина | Правдиво |
|---|---|---|---|---|
| `forEach`, `map`, `some`, `filter` | S4 R1 | три пункта | успех (+ `forEachToo34`) | — |
| `every` | S4 R1 | один пункт | `firstOnly34` | да |
| `foreach` | S4 R1 | TypeError | `caseFE` | да |
| `for` | S4 R1 | TypeError | `forWord` (B) | да |
| `forEvery` | S4 R1 | TypeError | `noMethod34` (B) | да |
| `.forEach` | S4 R1 | — | `dotTwice34` | да |
| `addLi()` | S4 R2 | пустой пункт, красное | `called34` | да |
| `"addLi"` | S4 R2 | TypeError | `strFn34` | да |
| `names` | S4 R2 | TypeError | `arrArg` | да |
| `player` | S4 R2 | ReferenceError | `paramOut` | да |
| `addli` | S4 R2 | ReferenceError | `caseFn34` | да |
| `msg.remove()` | S4 R3 | оба ушли | успех | — |
| `document.querySelector(".spam").remove()` | S4 R3 | оба ушли | успех | — |
| `spams.remove()` | S4 R3 | TypeError | `listCmd34` (A) | да |
| `spams[i].remove()` | S4 R3 | ReferenceError i | `noI34` | да |
| `spams[0].remove()` | S4 R3 | ушёл первый | `firstOnly34` (A) | да |
| `msg.classList.add("hidden")` | S4 R3 | спрятан, в Elements на месте | `cls34` (A) | да |
| `msg.remove` | S4 R3 | тихо | `noParens34` | да |
| `document.querySelector(".Spam").remove()` | S4 R3 | null → TypeError | `nobody33` (A) | да |
| ¤1 пусто, стрелка в ¤2 | S7 Spam | оба ушли | успех (C) | — |
| `getElementById("chat").forEach(…)` | S7 | TypeError | `noMethod7` (C) | да |
| `forEach(myFn())` (имя ученика) | S7 | красное | `called34`, без имени (C) | да |

**Риски длины на 360×640:**
- S1 `steps[2]` — около 30 слов uz;
- S2 `riddle` — около 30;
- мост E2 — около 55;
- цель «Belgilash» в uz — две строки;
- надпись «Hammasini belgilash» — проверить ширину кнопки;
- таблица вызовов — до пяти строк.

## 3. Тексты

Узбекский — первым, RU — на «ты» без рода, EN — на “you”.
- В звучащих строках нет `+ = < > / { } ( ) ;` и квадратных скобок.
- Ввод ученика не звучит, имена из `OUT` звучат.
- `id` и `class` — английские.

### META, UI, OUT
```
META.lessonTitle → L3('34-dars. Har bir element bilan: forEach', 'Урок 34. С каждым элементом: forEach', 'Lesson 34. With each element: forEach')
UI.next → L3('Qidiruv: find', 'Поиск: find', 'Search: find')
UI.callTable → L3('Chaqirishlar', 'Вызовы', 'Calls')
UI.callNo → L3('Nechanchi marta', 'Какой по счёту', 'Call №')
UI.forEachToo34 → L3("Bu ham ishladi! Har bir element bilan bir xil ish qilish uchun odatda forEach yoziladi.", 'Так тоже сработало! Чтобы сделать одно и то же с каждым элементом, обычно пишут forEach.', 'That works too! To do the same thing with each element, people usually write forEach.')
Ссылкой: UI.calledN (Урок 13, «{n} marta chaqirildi»); UI.paramKind (Урок 14); JE_UI.appended, detached (Урок 32); JE_UI.removed, notOnPage (Урок 33); UI.clickRow, UI.tryClick, UI.waiting (Урок 27); UI.pickTable, UI.got, UI.unchecked, UI.nextLesson, UI.finish (Уроки 23–30).
OUT ссылкой: tourH1, vali, sardor, hidden4, kodiHi, spam1, spam2, spam3, aliHow (Урок 33); madina, ali, kodi (Урок 28); team (Урок 32, «Jamoa» / «Команда» / «Team»); redErr (Урок 23).
OUT.markAll → L3('Hammasini belgilash', 'Отметить всех', 'Mark all')
Карточки S7: L3('Jamoa', 'Команда', 'Team'), L3('Spam', 'Спам', 'Spam'), L3('Belgilash', 'Отметить', 'Mark').
Скрытый массив: hidden4[0..1] + madina, sardor (4 имени). Скрытая страница «Belgilash» — 5 пунктов: madina, vali, sardor, hidden4[0], hidden4[1].
```

### H2 — «Что выведет консоль?»
```
C.h2.say[0] → L3("«Har biriga shuni qil» deb qisqa aytib bo'lmaydimi? Men shunday so'z topdim: forEach. Massivda uchta ism bor, show funksiyasi bitta ismni konsolga chiqaradi. Oxirgi qatorda massiv nomi, nuqta, forEach, qavs ichida esa show — o'zining qavslarisiz. Sizningcha, konsolga nima chiqadi?",
 'А нельзя ли короче: «сделай это с каждым»? Я нашёл такое слово: forEach. В массиве три имени, функция show выводит в консоль одно имя. В последней строке — имя массива, точка, forEach, а в скобках show — без своих скобок. Как думаешь, что появится в консоли?',
 'Couldn’t we just say “do this to each one”? I found a word for it: forEach. The array has three names, and the show function prints one name to the console. The last line has the array’s name, a dot, forEach, and show in the brackets, without its own brackets. What do you think the console will show?')
C.h2.right → L3("Topdingiz: uchta qator, har birida bitta ism.", 'Верно: три строки, в каждой одно имя.', 'Right: three lines, one name in each.')
C.h2.wrong → L3("Konsolda uchta qator chiqdi: show har bir ism uchun alohida chaqirildi.", 'В консоли три строки: show вызвали для каждого имени отдельно.', 'The console shows three lines: show was called for each name separately.')
C.h2.say[1] → L3("Ana! forEach show funksiyasini har bir ism uchun chaqirdi: uch marta, har safar bitta ism bilan. Hisoblagich ham, shart ham, length ham yo'q! Lekin bu faqat o'zimiz yozgan massivda ishlaydi. querySelectorAll sahifadan topgan ro'yxat massiv emas — unda forEach ishlamaydi. Chatdagi spamni tozalashga baribir eski for kerak. Shunday-a? Ko'ramiz.",
 'Вот! forEach вызвал show для каждого имени: три раза, каждый раз с одним именем. Ни счётчика, ни условия, ни length! Но это работает только с массивом, который мы пишем сами. Список, который querySelectorAll находит на странице, — не массив, и forEach с ним не сработает. Чтобы почистить спам в чате, всё равно нужен старый for. Так ведь? Посмотрим.',
 'There! forEach called show for each name: three times, one name each time. No counter, no condition, no length! But this only works with an array we write ourselves. The list querySelectorAll finds on the page isn’t an array, so forEach won’t work with it. To clean the spam out of the chat, we still need the old for. Right? Let’s see.')
C.h2.askDone → L3("Topishmoq: querySelectorAll topgan ro'yxatda forEach ishlaydimi?", 'Загадка: сработает ли forEach со списком, который нашёл querySelectorAll?', 'Riddle: will forEach work with the list querySelectorAll finds?')
```

### S1 — «forEach по шагам»
```
C.s1.say → L3("Eski usul bilan yangisini solishtiramiz. Xotira va Hisob qismiga qarab turing.", 'Сравним старый способ и новый. Следи за «Памятью» и «Расчётом».', 'Let’s compare the old way and the new one. Keep an eye on Memory and Calculation.')
C.s1.steps[0] → L3("Bu tanish for: hisoblagich i, shart, length va kvadrat qavs ichida i. Uchala ism chiqdi.", 'Это знакомый for: счётчик i, условие, length и i в квадратных скобках. Вышли все три имени.', 'This is the familiar for: the counter i, a condition, length, and i in square brackets. All three names came out.')
C.s1.steps[1] → L3("forEach, ya'ni «har biri uchun». Massiv show funksiyasini o'zi chaqiryapti: birinchi marta Madina bilan. Ism player parametriga tushdi — Xotiraga qarang.",
 'forEach по-английски — «для каждого». Массив сам вызывает show: первый раз — с Машей. Имя попало в параметр player — посмотри в «Память».',
 'forEach means “for each”. The array calls show by itself: the first time with Mia. The name landed in the player parameter. Look at Memory.')
C.s1.steps[2] → L3("Uchta ism — show uch marta chaqirildi. Natija for bilan bir xil, lekin hisoblagich ham, shart ham, length ham yo'q. show qavssiz yozildi: uni forEach o'zi chaqiradi, xuddi tugmadagi addEventListener singari.",
 'Три имени — три вызова show. Результат как у for, но нет ни счётчика, ни условия, ни length. show написан без скобок: его вызывает сам forEach, как addEventListener у кнопки.',
 'Three names, three calls to show. Same result as for, but no counter, no condition, no length. show is written without brackets: forEach calls it itself, like addEventListener on a button.')
C.s1.steps[3] → L3("Funksiya bitta element bilan nima qilishni aytadi, forEach esa buni har biri bilan qiladi. Har bir ism uchun yangi band paydo bo'ldi.", 'Функция говорит, что сделать с одним элементом, а forEach делает это с каждым. Для каждого имени появился новый пункт.', 'The function says what to do with one element, and forEach does it with each one. A new item appeared for every name.')
C.s1.help[0] → L3("Funksiya sarlavhasi yonidagi yozuvga va Xotiraga qarang: funksiya necha marta chaqirildi va parametrda nima turibdi?", 'Смотри на надпись у заголовка функции и на «Память»: сколько раз вызвана функция и что лежит в параметре?', 'Look at the label by the function’s first line and at Memory: how many times was the function called, and what’s in the parameter?')
C.s1.help[1] → L3("forEach funksiyani har bir element uchun tartib bilan chaqiradi va elementni birinchi parametrga soladi. Funksiya nomi bilan, qavssiz beriladi.", 'forEach вызывает функцию для каждого элемента по порядку и кладёт элемент в первый параметр. Функцию отдают по имени, без скобок.', 'forEach calls the function for each element in order and puts the element into the first parameter. You hand over the function by name, without brackets.')
C.s1.help[2] → L3("Hayotda: o'qituvchi navbatchiga «har biriga bittadan daftar ber» deydi. U «birinchisiga, ikkinchisiga» deb sanamaydi: ish bitta, har bir o'quvchi bilan takrorlanadi.", 'В жизни: учитель говорит дежурному «раздай каждому по тетради». Он не считает «первому, второму, третьему» — действие одно, а повторяется для каждого.', 'In real life: a teacher tells the class helper “give everyone a notebook”. Nobody counts “first, second, third”: it’s one action, repeated for each student.')
```

### S2 — «Что выйдет?»
```
C.s2.say → L3("Endi siz taxmin qiling: kod ishlagach, nima bo'ladi?", 'Теперь угадываешь ты: что будет после кода?', 'Now you guess: what happens after the code runs?')
C.s2.ask → L3("Nima chiqishini tanlang", 'Выбери, что получится', 'Pick what will happen')
// R1
C.s2.rounds[0].right → L3("Ikkala spam ham ketdi!", 'Оба спама ушли!', 'Both spam messages are gone!')
C.s2.rounds[0].no.kodi → L3("Qizil xabar yo'q, men esa kutgan edim. querySelectorAll topgan ro'yxatda forEach bor.", 'Красного нет — а я ждал. У списка из querySelectorAll forEach есть.', 'No red, and I was expecting it. The list from querySelectorAll has forEach.')
C.s2.rounds[0].no.firstOnly → L3("forEach hide funksiyasini har bir topilgan xabar uchun chaqirdi — bittadan marta.", 'forEach вызвал hide для каждого найденного — по одному разу.', 'forEach called hide for every message it found, once each.')
C.s2.rounds[0].no.nothing → L3("hide chaqirildi — funksiya sarlavhasi yonidagi yozuvga qarang: ikki marta.", 'hide вызывался — посмотри на надпись у заголовка функции: два раза.', 'hide was called. Look at the label by the function’s first line: twice.')
C.s2.riddle → L3("Ishladi-ku! querySelectorAll topgan ro'yxat haqiqatan massiv emas, lekin unda ham forEach bor ekan. Ikkala spam ham ketdi — na hisoblagich, na length kerak bo'ldi.",
 'Сработало же! Список из querySelectorAll и правда не массив, но forEach у него тоже есть. Оба спама ушли — ни счётчик, ни length не понадобились.',
 'It worked! The list from querySelectorAll really isn’t an array, but it has forEach too. Both spam messages are gone, and we needed neither a counter nor length.')
C.s2.rounds[0].twin.why → L3("querySelector bitta element topadi — bu ro'yxat emas, unda forEach yo'q.", 'querySelector находит один элемент — это не список, forEach у него нет.', 'querySelector finds one element. That’s not a list, so it has no forEach.')
C.s2.rounds[0].hints[0] → L3("forEach oldida nima turibdi — bitta elementmi yoki topilganlar ro'yxatimi?", 'Что стоит перед forEach — один элемент или список найденных?', 'What’s before forEach, one element or the list of found items?')
C.s2.rounds[0].hints[1] → L3("Ro'yxatda nechta spam bor va hide necha marta chaqiriladi?", 'Сколько спамов в списке и сколько раз вызовется hide?', 'How many spam messages are in the list, and how many times will hide be called?')
// R2
C.s2.rounds[1].right → L3("Qavslar nima qilishini payqadingiz!", 'Ты заметил… — нет: верно, скобки всё испортили!', '…')   → см. правку ниже
C.s2.rounds[1].no.parens → L3("Qavs bilan show forEach dan oldin, o'zi bir marta chaqirildi.", …)   → см. правку ниже
C.s2.rounds[1].no.redOnly → L3("Avval show bajarilib ulgurdi — ismsiz, shuning uchun konsolda undefined. Qizil xabar keyin chiqdi.", …)   → «avval» заменить, см. правку ниже
C.s2.rounds[1].no.silent → L3("Konsol bo'sh emas: show bir marta, o'zi chaqirildi.", 'Консоль не пустая: show вызвался один раз, сам.', 'The console isn’t empty: show was called once, by itself.')
C.s2.rounds[1].why → L3("forEach buyrug'iga funksiyaning o'zi beriladi — nomi bilan, qavssiz. Qavs bilan funksiya darrov bajariladi, forEach esa uning natijasini oladi — undefined.", 'forEach отдают саму функцию — по имени, без скобок. Со скобками функция выполняется сразу, а forEach получает её результат — undefined.', 'You give forEach the function itself, by name, without brackets. With brackets, the function runs right away, and forEach gets its result: undefined.')
C.s2.rounds[1].twin.why → L3("Qo'shtirnoqda shunchaki matn turibdi, forEach esa funksiya kutadi.", 'В кавычках — просто текст, а forEach ждёт функцию.', 'In quotes, it’s just text, and forEach expects a function.')
C.s2.rounds[1].hints[0] → L3("show nomidan keyin qavslar bormi? Ular nima qiladi?", 'Есть ли скобки после show? Что они делают?', 'Are there brackets after show? What do they do?')
C.s2.rounds[1].hints[1] → L3("show qachon chaqiriladi — forEach dan oldinmi yoki u chaqirgandami?", …)   → см. правку ниже
// R3
C.s2.rounds[2].right → L3("Parametrsiz ham uch marta!", 'И без параметра — три раза!', 'Three times, even without a parameter!')
C.s2.rounds[2].no.once → L3("forEach funksiyani har bir element uchun chaqiradi, unda parametr bo'lmasa ham.", 'forEach вызывает функцию для каждого элемента, даже если параметра у неё нет.', 'forEach calls the function for each element, even if it has no parameter.')
C.s2.rounds[2].no.noParamErr → L3("Qizil xabar yo'q: parametrsiz funksiyada elementni soladigan joy yo'q, xolos.", 'Красного нет: функции без параметра просто некуда положить элемент.', 'No red: a function without a parameter just has nowhere to put the element.')
C.s2.rounds[2].no.silent3 → L3("Uch marta chaqirildi — funksiya sarlavhasi yonidagi yozuvga qarang.", 'Вызовов три — посмотри на надпись у заголовка функции.', 'There were three calls. Look at the label by the function’s first line.')
C.s2.rounds[2].why → L3("forEach funksiyani massivda nechta element bo'lsa, shuncha marta chaqiradi. Element bilan nima qilishni funksiyaning o'zi hal qiladi.", 'forEach вызывает функцию столько раз, сколько элементов. Что делать с элементом, решает сама функция.', 'forEach calls the function as many times as there are elements. What to do with each element is up to the function.')
C.s2.rounds[2].twin.why → L3("Parametr nomi istalgancha bo'lishi mumkin: x ham har bir ismni navbat bilan oladi.", 'Имя параметра любое: x тоже получает каждое имя по очереди.', 'The parameter can have any name: x gets each name in turn too.')
C.s2.rounds[2].hints[0] → L3("Massivda nechta ism bor?", 'Сколько имён в массиве?', 'How many names are in the array?')
C.s2.rounds[2].hints[1] → L3("Funksiyada parametr bo'lmasa, forEach uni chaqirishni to'xtatadimi?", 'Если у функции нет параметра, перестанет ли forEach её вызывать?', 'If the function has no parameter, does forEach stop calling it?')
C.s2.hint3 → текст C.s2.hint3 Урока 29
C.s2.twinNo → L3("Funksiya sarlavhasi yonidagi yozuvga va konsolga qarang.", 'Смотри на надпись у заголовка функции и на консоль.', 'Look at the label by the function’s first line and at the console.')
C.s2.ok → L3("Endi forEach nima qilishini oldindan bilasiz!", 'Теперь ты заранее знаешь, что сделает forEach!', 'Now you know ahead of time what forEach will do!')
```

**Окончательные строки R2** (аффикс не к коду, без «avval», без висящих многоточий):
```
C.s2.rounds[1].right → L3("Qavslar nima qilishini payqadingiz!", 'Верно: всё дело в скобках!', 'Right: it’s all about the brackets!')
C.s2.rounds[1].no.parens → L3("Qavs bilan show forEach ishlashidan oldin, o'zi bir marta chaqirildi.", 'Со скобками show вызвался сам, один раз, — ещё до forEach.', 'With brackets, show was called by itself, once, before forEach even started.')
C.s2.rounds[1].no.redOnly → L3("Oldin show bajarilib ulgurdi — ismsiz, shuning uchun konsolda undefined. Qizil xabar keyin chiqdi.", 'Сначала show успел выполниться — без имени, поэтому в консоли undefined. Красное пришло потом.', 'First, show managed to run, with no name, so the console shows undefined. The red came after.')
C.s2.rounds[1].hints[1] → L3("show qachon chaqiriladi — forEach ishlashidan oldinmi yoki forEach o'zi chaqirgandami?", 'Когда вызывается show — ещё до forEach или когда его вызывает сам forEach?', 'When does show get called, before forEach starts or when forEach calls it?')
```

### S3 — «Каждому — по нажатию»
```
C.s3.say → L3("Turnirda yangi tugma: «Hammasini belgilash». Bosilsa, har bir band oltin rangga kirishi kerak. Kim kimni chaqirishini kuzating.", 'На турнире новая кнопка — «Отметить всех». По нажатию каждый пункт должен стать золотым. Следи, кто кого вызывает.', 'The tournament has a new button: “Mark all”. When it’s tapped, every item should turn gold. Watch who calls whom.')
C.s3.steps[0] → L3("Ikkita funksiya. mark bitta band bilan nima qilishni aytadi. markAll tugma bosilganda hamma bandlarni topadi va forEach bilan har biriga mark funksiyasini chaqiradi.", 'Две функции. mark говорит, что сделать с одним пунктом. markAll по нажатию находит все пункты и через forEach вызывает mark для каждого.', 'Two functions. mark says what to do with one item. markAll finds all the items when the button is tapped and uses forEach to call mark for each one.')
C.s3.steps[1] → L3("Bandlarni tugma bosilganda qidiramiz — o'tgan darsdagidek, items ro'yxati har bosishda qaytadan yig'iladi.", 'Пункты ищем по нажатию — как в прошлом уроке, список items собирается заново при каждом нажатии.', 'We look for the items when the button is tapped. Like last lesson, the items list is gathered again on every tap.')
C.s3.steps[2] → L3("Parametrga istalgan nom berish mumkin: item ham, x ham. forEach unga navbatdagi elementni soladi.", 'Имя параметра любое: item, x — forEach кладёт в него очередной элемент.', 'The parameter can have any name, item or x: forEach puts the next element into it.')
C.s3.help[0] → L3("markAll funksiyasini kim chaqiradi, mark funksiyasini-chi?", 'Кто вызывает markAll, а кто — mark?', 'Who calls markAll, and who calls mark?')
C.s3.help[1] → L3("Tugma markAll funksiyasini chaqiradi, markAll esa forEach orqali har bir band uchun mark funksiyasini chaqiradi.", 'Кнопка вызывает markAll, а markAll через forEach вызывает mark для каждого пункта.', 'The button calls markAll, and markAll uses forEach to call mark for each item.')
C.s3.help[2] → L3("Hayotda: direktor sinf rahbariga «hammaga xabar bering» deydi, sinf rahbari esa har bir o'quvchiga aytib chiqadi. Tugma — direktor, markAll — sinf rahbari, mark — bitta o'quvchiga aytish.", 'В жизни: директор говорит классному руководителю «предупредите всех», а тот говорит каждому ученику. Кнопка — директор, markAll — классный руководитель, mark — сказать одному ученику.', 'In real life: the principal tells the class teacher “let everyone know”, and the teacher tells each student. The button is the principal, markAll is the teacher, and mark is telling one student.')
```

### S4 — «Короче!»
```
C.s4.say → L3("Endi navbat sizda! Har safar bitta bo'sh joy — hisoblagichsiz yozamiz.", 'Теперь ты! Каждый раз одно пустое место — пишем без счётчика.', 'Your turn! One blank each time, and we write it without a counter.')
// R1 — names.¤(addLi);
C.s4.rounds[0].goal → L3("Kerak: ro'yxatda Madina, Vali, Sardor", 'Нужно: в списке Маша, Ваня, Саша', 'Goal: Mia, Ben, Sam in the list')
C.s4.rounds[0].ask → L3("Har bir element uchun chaqiradigan buyruqni yozing", 'Впиши команду, которая вызывает функцию для каждого', 'Type the command that calls the function for each element')
C.s4.rounds[0].msgs.dotTwice34 → L3("Nuqta allaqachon turibdi. Faqat so'zni yozing.", 'Точка уже стоит. Впиши только слово.', 'The dot is already there. Type just the word.')
C.s4.rounds[0].msgs.wholeFE → L3("Bu yerga bitta so'z yoziladi: addLi turgan qavslar allaqachon bor.", 'Сюда — одно слово: скобки с addLi уже стоят.', 'One word goes here: the brackets with addLi are already there.')
C.s4.rounds[0].msgs.caseFE → L3("Qizil xabar: bunday buyruq yo'q — harflarning kattaligi boshqacha. Bu nomda faqat E harfi katta.", 'Красное: такой команды нет — регистр не тот. В этом имени большая только E.', 'Red: there’s no such command; the capitals are off. In this name, only the E is a capital.')
C.s4.rounds[0].msgs.forWord → L3("for — sikl so'zi, massivning buyrug'i emas. «Har biri uchun» buyrug'i bitta so'z, qo'shib yoziladi.", 'for — слово цикла, а не команда массива. Команда «для каждого» — одно слово, слитно.', 'for is a loop word, not an array command. The “for each” command is one word, written together.')
C.s4.rounds[0].msgs.noMethod34 → L3("Massivda bunday buyruq yo'q — qizil xabar chiqdi.", 'У массива нет такой команды — красное.', 'Arrays have no such command, so there’s red.')
C.s4.rounds[0].msgs.firstOnly34 → L3("Bitta band paydo bo'ldi: bu buyruq birinchi chaqirishdan keyin to'xtadi.", 'Появился один пункт: эта команда остановилась после первого вызова.', 'One item appeared: that command stopped after the first call.')
C.s4.rounds[0].hints[0] → L3("Qaysi so'z «har biri uchun» degani?", 'Какое слово значит «для каждого»?', 'Which word means “for each”?')
C.s4.rounds[0].hints[1] → L3("Ko'rsatuvdagi so'zni eslang: u ikki inglizcha so'zdan qo'shib yozilganmi?", 'Вспомни слово из показа: оно из двух английских слов, написанных слитно?', 'Remember the word from the demo: is it two English words written together?')
C.s4.rounds[0].hints[2] → L3("Namunaga qarang: unda boshqa massiv va boshqa funksiya.", 'Посмотри на образец: там другой массив и другая функция.', 'Look at the example: a different array and a different function.')     // cities.forEach(addCity);
C.s4.rounds[0].right → L3("Har bir ism uchun band chiqdi!", 'Для каждого имени — свой пункт!', 'Every name got its own item!')
// R2 — names.forEach(¤);
C.s4.rounds[1].goal → = rounds[0].goal
C.s4.rounds[1].ask → L3("forEach buyrug'iga nima berilishini yozing", 'Впиши, что отдать forEach', 'Type what to hand to forEach')
C.s4.rounds[1].msgs.wholeArg → L3("Bu yerga faqat forEach buyrug'iga beriladigan narsa yoziladi.", 'Сюда — только то, что отдаём forEach.', 'Only what you hand to forEach goes here.')
C.s4.rounds[1].msgs.paramOut → L3("player faqat addLi ichida bor: uni forEach chaqirganda to'ldiradi. Tashqarida bunday quti yo'q.", 'player есть только внутри addLi: его наполняет forEach при вызове. Снаружи такой коробки нет.', 'player only exists inside addLi: forEach fills it when it calls. Outside, there’s no such box.')
C.s4.rounds[1].msgs.caseFn34 → L3("Funksiya nomi boshqa harflar bilan yozilgan — bunday funksiya yo'q.", 'Имя функции написано другими буквами — такой функции нет.', 'The function name is written with different letters, so there’s no such function.')
C.s4.rounds[1].msgs.noFn34 → L3("Bunday funksiya yo'q — uning nomini function qatoridan toping.", 'Такой функции нет — найди её имя в строке function.', 'There’s no such function. Find its name on the function line.')
C.s4.rounds[1].msgs.strFn34 → L3("Qo'shtirnoqda shunchaki matn turibdi, forEach esa funksiya kutadi — qizil xabar chiqdi.", 'В кавычках — просто текст, а forEach ждёт функцию — красное.', 'In quotes, it’s just text, and forEach expects a function, so there’s red.')
C.s4.rounds[1].msgs.arrArg → L3("Massivga o'zini berdik, forEach esa funksiya kutadi — qizil xabar chiqdi.", 'Массиву отдали самого себя, а forEach ждёт функцию — красное.', 'The array was handed itself, but forEach expects a function, so there’s red.')
C.s4.rounds[1].msgs.called34 → L3("Funksiya nomidan keyin qavs qo'yilgan: u darrov, bir marta chaqirildi. forEach esa funksiyani emas, uning natijasini oldi — shuning uchun qizil xabar.", 'После имени функции стоят скобки: она вызвалась сразу, один раз. А forEach получил не функцию, а её результат — отсюда красное.', 'There are brackets after the function name: it was called right away, once. So forEach got its result instead of the function, and that’s the red.')
C.s4.rounds[1].hints[0] → L3("Qaysi funksiya bitta ismdan band yasaydi?", 'Какая функция делает пункт из одного имени?', 'Which function makes an item from one name?')
C.s4.rounds[1].hints[1] → L3("Funksiyaning o'zini beramizmi yoki natijasini? Nomidan keyin qavs kerakmi?", 'Отдаём саму функцию или её результат? Нужны ли скобки после имени?', 'Do we hand over the function itself or its result? Does the name need brackets?')
C.s4.rounds[1].hints[2] → L3("Namunaga qarang: unda boshqa funksiya.", 'Посмотри на образец: там другая функция.', 'Look at the example: a different function.')     // cities.forEach(addCity);
C.s4.rounds[1].right → L3("forEach funksiyani o'zi chaqirdi!", 'forEach сам вызвал функцию!', 'forEach called the function itself!')
// R3 — msg … в функции hide (страница «Chat»)
C.s4.rounds[2].goal → L3("Kerak: ikkala spam ketadi, qolgan xabarlar joyida", 'Нужно: оба спама уходят, остальные сообщения на месте', 'Goal: both spam messages go; the rest stay')
C.s4.rounds[2].ask → L3("Bitta xabar bilan nima qilishni yozing", 'Впиши, что сделать с одним сообщением', 'Type what to do with one message')
C.s4.rounds[2].msgs.whole34 → L3("Bu yerga bitta qator yoziladi: bitta xabar bilan nima qilish kerak.", 'Сюда — одна строка: что сделать с одним сообщением.', 'One line goes here: what to do with one message.')
C.s4.rounds[2].msgs.listCmd34 → L3("Topilganlar ro'yxatida remove yo'q — qizil xabar. Ro'yxatdagi xabarlar parametrga navbat bilan tushadi — remove o'shanga aytiladi.", 'У списка найденных нет remove — красное. Сообщения из списка по очереди приходят в параметр — remove говорят ему.', 'The list of found items has no remove: red. The messages arrive in the parameter one at a time, and remove is said to that.')
C.s4.rounds[2].msgs.caseRemove — Урок 33
C.s4.rounds[2].msgs.noI34 → L3("Bu yerda i yo'q: forEach hisoblagichsiz ishlaydi. Navbatdagi xabar parametrda turibdi.", 'Здесь нет i: forEach работает без счётчика. Очередное сообщение лежит в параметре.', 'There’s no i here: forEach works without a counter. The next message is in the parameter.')
C.s4.rounds[2].msgs.bareRemove34 → L3("remove buyrug'idan oldin kim ketishi yozilmagan: nuqtadan oldin kim tursa, o'sha ketadi.", 'Перед remove не написано, кто уходит: уходит тот, кто перед точкой.', 'Nothing before remove says who leaves: whoever is before the dot goes.')
C.s4.rounds[2].msgs.noBox34 → L3("Bunday quti yo'q — qizil xabar chiqdi.", 'Такой коробки нет — красное.', 'There’s no such box, so there’s red.')
C.s4.rounds[2].msgs.nobody33 — Урок 33
C.s4.rounds[2].msgs.noParens34 → L3("Buyruq qavssiz yozilgan — bu faqat uning nomi, u bajarilmadi.", 'Команда написана без скобок — это только её имя, она не выполнилась.', 'The command has no brackets, so it’s just its name, and it didn’t run.')
C.s4.rounds[2].msgs.cls34 → L3("classList faqat class nomini qo'shadi yoki olib tashlaydi — xabarning o'zi Elements bo'limida qoldi.", 'classList только добавляет или снимает класс — само сообщение осталось в Elements.', 'classList only adds or takes off a class. The message itself is still in Elements.')
C.s4.rounds[2].msgs.firstOnly34 → L3("Faqat birinchi spam ketdi: har chaqirishda o'sha bitta xabar olib tashlanmoqchi bo'ldi. Navbatdagi xabar parametrda turibdi.", 'Ушёл только первый спам: каждый раз пытались убрать одно и то же сообщение. Очередное сообщение — в параметре.', 'Only the first spam message left: every call tried to remove the same one. The next message is in the parameter.')
C.s4.rounds[2].msgs.wrongOut34 → L3("Spam bo'lmagan xabarlar ham ketdi.", 'Ушли и сообщения, которые не спам.', 'Messages that aren’t spam left too.')
C.s4.rounds[2].hints[0] → L3("hide chaqirilganda navbatdagi xabar qayerda turadi?", 'Где лежит очередное сообщение, когда вызвана hide?', 'Where is the next message when hide is called?')
C.s4.rounds[2].hints[1] → L3("remove buyrug'ida nuqtadan oldin kim turishi kerak — ro'yxatmi yoki bitta xabarmi?", 'Кто должен стоять перед точкой у remove — список или одно сообщение?', 'Who should be before the dot with remove, the list or one message?')
C.s4.rounds[2].hints[2] → L3("Namunaga qarang: unda boshqa parametr.", 'Посмотри на образец: там другой параметр.', 'Look at the example: a different parameter.')     // card.remove();
C.s4.rounds[2].right → L3("Spam ketdi, qolganlari joyida!", 'Спам ушёл, остальное на месте!', 'The spam is gone, and the rest stayed!')
C.s4.ok → L3("Hisoblagichsiz — va baribir har biri bilan!", 'Без счётчика — и всё равно с каждым!', 'No counter, and still with each one!')
```

### S5 — «Jamoa»
```
C.s5.say → L3("Jamoa ro'yxati bo'sh. Uchta joyni to'ldiring — har bir ism o'z bandini olsin.", 'Список команды пуст. Заполни три места — пусть каждое имя получит свой пункт.', 'The team list is empty. Fill three spots so each name gets its own item.')
C.s5.ask → L3("Kodni yig'ing: har bir ism — alohida band", 'Собери код: каждое имя — отдельный пункт', 'Build the code: each name, its own item')
C.s5.goal → L3("Kerak: har bir ism — alohida band", 'Нужно: каждое имя — отдельный пункт', 'Goal: each name, its own item')
C.s5.msgs.textArr34 → L3("Har bir bandda bitta ism emas, butun massiv bo'lardi.", 'В каждом пункте был бы весь массив, а не одно имя.', 'Each item would hold the whole array, not one name.')
C.s5.msgs.noIPiece → L3("Bu yerda i yo'q — qizil xabar chiqardi.", 'i здесь нет — было бы красное.', 'There’s no i here, so there’d be red.')
C.s5.msgs.p1 → L3("Shu chaqirishdagi ism qayerda turibdi?", 'Где лежит имя этого вызова?', 'Where’s the name for this call?')
C.s5.msgs.forPiece → L3("for — sikl so'zi, massivning buyrug'i emas.", 'for — слово цикла, а не команда массива.', 'for is a loop word, not an array command.')
C.s5.msgs.casePiece → L3("Harflarning kattaligi boshqacha — bunday buyruq yo'q.", 'Регистр не тот — такой команды нет.', 'The capitals are off, so there’s no such command.')
C.s5.msgs.p2 → L3("Funksiyani har bir element uchun qaysi buyruq chaqiradi?", 'Какая команда вызывает функцию для каждого?', 'Which command calls the function for each element?')
C.s5.msgs.calledPiece → L3("Qavs bilan funksiya o'zi bir marta chaqirilardi, keyin esa qizil xabar.", 'Со скобками функция вызвалась бы сама, один раз, а потом — красное.', 'With brackets, the function would be called by itself, once, and then there’d be red.')
C.s5.msgs.strPiece → L3("Qo'shtirnoqda funksiya emas, matn turibdi.", 'В кавычках — текст, а не функция.', 'In quotes, it’s text, not a function.')
C.s5.msgs.p3 → L3("forEach buyrug'iga nima beramiz?", 'Что отдать forEach?', 'What do we hand to forEach?')
C.s5.hints[0] → L3("Bandga nima yozamiz, qaysi buyruq bilan va unga nimani beramiz?", 'Что пишем в пункт, какой командой и что ей отдаём?', 'What goes in the item, with which command, and what do we hand it?')
C.s5.hints[1] → L3("Bitta ism qayerda, butun massiv-chi? Funksiya nomidan keyin qavs kerakmi?", 'Где одно имя, а где весь массив? Нужны ли скобки после функции?', 'Where is one name, and where is the whole array? Does the function need brackets?')
C.s5.hints[2] → L3("Namunaga qarang: unda boshqa massiv va boshqa funksiya.", 'Посмотри на образец: там другой массив и другая функция.', 'Look at the example: a different array and a different function.')
C.s5.hintLit — Урок 28
C.s5.ok → L3("Ismlar qancha bo'lmasin — har biri o'z bandini oladi!", 'Сколько бы ни было имён — каждый получит свой пункт!', 'However many names there are, each one gets its own item!')
```

### S6 — «Найди и почини»
```
C.s6.say → L3("Uchta dasturda forEach kerakli ishni qilmayapti. Chaqirishlar jadvaliga va Hisob qismiga qarang!", 'В трёх программах forEach делает не то. Смотри на таблицу вызовов и «Расчёт»!', 'In three programs, forEach does the wrong thing. Look at the calls table and Calculation!')
// R1
C.s6.rounds[0].goal → L3("Kerak: ro'yxatda Madina, Vali, Sardor", 'Нужно: в списке Маша, Ваня, Саша', 'Goal: Mia, Ben, Sam in the list')
C.s6.rounds[0].fixNo.str → L3("Qo'shtirnoqda matn turibdi: yana qizil xabar.", 'В кавычках — текст: снова красное.', 'That’s text in quotes: red again.')
C.s6.rounds[0].fixNo.arg → L3("addLi yana o'zi, bir marta chaqirildi — butun massiv yozilgan band va qizil xabar.", 'addLi опять вызвана сама, один раз — пункт со всем массивом и красное.', 'addLi was called by itself again, once: an item with the whole array, and red.')
C.s6.msgOk → L3("Bu qator to'g'ri. Funksiya sarlavhasi yonidagi yozuvga qarang: addLi necha marta va qachon chaqirildi?", 'Эта строка верна. Посмотри на надпись у заголовка функции: сколько раз и когда вызвана addLi?', 'This line is fine. Look at the label by the function’s first line: how many times, and when, was addLi called?')
C.s6.rounds[0].why → L3("Qavs bilan funksiya o'zi, bir marta va ismsiz bajarildi, forEach esa funksiya olmadi. Funksiya nomi bilan beriladi.", 'Со скобками функция выполнилась сама, один раз и без имени, а forEach получил не функцию. Функцию отдают по имени.', 'With brackets, the function ran by itself, once, with no name, and forEach didn’t get a function. You hand a function over by name.')
C.s6.rounds[0].right → L3("Uchala band ham joyida!", 'Все три пункта на месте!', 'All three items are there!')
C.s6.rounds[0].hint1 → L3("addLi necha marta chaqirildi va band nega bo'sh?", 'Сколько раз вызвана addLi и почему пункт пустой?', 'How many times was addLi called, and why is the item empty?')
C.s6.rounds[0].hint2 → L3("Funksiyani beryapmizmi yoki o'zimiz chaqiryapmizmi?", 'Отдаём функцию или вызываем её сами?', 'Are we handing over the function or calling it ourselves?')
// R2
C.s6.rounds[1].goal → = rounds[0].goal
C.s6.rounds[1].fixNo.i → L3("Bu yerda i yo'q — qizil xabar.", 'Здесь нет i — красное.', 'There’s no i here: red.')
C.s6.rounds[1].fixNo.zero → L3("Har bir bandda Madina — doim birinchi element.", 'В каждом пункте Маша — всегда первый элемент.', 'Every item says Mia: always the first element.')
C.s6.msgOk2 → L3("Bu qator to'g'ri: addLi uch marta chaqirildi. Har safar bandga nima yozilayotganiga qarang.", 'Строка верна: addLi вызвана три раза. Посмотри, что каждый раз пишется в пункт.', 'This line is fine: addLi was called three times. Look at what gets written into the item each time.')
C.s6.rounds[1].why → L3("Navbatdagi ism player parametriga tushadi. names esa butun massiv.", 'Очередное имя приходит в параметр player. А names — весь массив.', 'The next name arrives in the player parameter. names is the whole array.')
C.s6.rounds[1].right → L3("Har bir bandda o'z ismi!", 'В каждом пункте своё имя!', 'Every item has its own name!')
C.s6.rounds[1].hint1 → L3("Har bir chaqirishda player parametrida nima turibdi?", 'Что лежит в параметре player на каждом вызове?', 'What’s in the player parameter on each call?')
C.s6.rounds[1].hint2 → L3("Bandga butun massivni yozamizmi yoki bitta ismni?", 'Весь массив или одно имя пишем в пункт?', 'Do we write the whole array or one name into the item?')
// R3
C.s6.rounds[2].goal → L3("Kerak: ikkala spam ketadi", 'Нужно: оба спама уходят', 'Goal: both spam messages go')
C.s6.rounds[2].fixNo.tag → L3("Nuqtasiz spam degan teg qidiriladi — bunday teg yo'q, ro'yxat bo'sh, hech narsa ketmadi.", 'Без точки ищется тег spam — такого нет, список пуст, ничего не ушло.', 'Without the dot, it looks for a spam tag. There isn’t one, so the list is empty and nothing left.')
C.s6.rounds[2].fixNo.id → L3("Panjara id nomini qidiradi — bunday id yo'q, ro'yxat bo'sh.", 'Решётка ищет id — такого нет, список пуст.', 'A hash looks for an id. There’s no such id, so the list is empty.')
C.s6.msgBelow → L3("Qizil xabar shu qatorda, lekin u to'g'ri yozilgan. Yuqoriga qarang: spams qutisida nima turibdi?", 'Красное — на этой строке, но написана она верно. Посмотри выше: что лежит в коробке spams?', 'The red is on this line, but it’s written correctly. Look higher up: what’s in the spams box?')
C.s6.rounds[2].why → L3("querySelector bitta element topadi, unda forEach yo'q. Ro'yxatni querySelectorAll topadi.", 'querySelector находит один элемент, у него нет forEach. Список находит querySelectorAll.', 'querySelector finds one element, and it has no forEach. querySelectorAll finds a list.')
C.s6.rounds[2].right → L3("Spam ketdi!", 'Спам ушёл!', 'The spam is gone!')
C.s6.rounds[2].hint1 → L3("Qizil xabar oxirgi qatorda. spams qutisida nima — bitta elementmi yoki ro'yxatmi?", 'Красное на последней строке. Что в spams — один элемент или список?', 'The red is on the last line. What’s in spams, one element or a list?')
C.s6.rounds[2].hint2 → L3("Hamma elementlarni qaysi buyruq topadi?", 'Какая команда находит все элементы?', 'Which command finds all the elements?')
C.s6.hint3Line, C.s6.hint3 — Урок 25
C.s6.ok → L3("Uchala dastur yana har biri bilan ishlayapti!", 'Все три программы снова работают с каждым!', 'All three programs work with each one again!')
```

### S7 — «Своя программа»
```
C.s7.say → L3("Endi dasturni o'zingiz yozasiz, namunasiz! Kartochka tanlang: bitta element uchun funksiya va uni har biri bilan chaqiradigan forEach.", 'Теперь программу пишешь ты — без образца! Выбери карточку: функция для одного элемента и forEach, который вызовет её для каждого.', 'Now you write the program, with no example! Pick a card: a function for one element, and forEach to call it for each one.')
C.s7.ask → L3("Kartochkaga qarab har bir element bilan ishlaydigan kodni yozing", 'Напиши код, который по карточке работает с каждым элементом', 'Write code that works with each element the way the card shows')
C.s7.cardGoal[0] → L3("Kerak: har bir ism — #team ichida alohida band", 'Нужно: каждое имя — отдельный пункт в #team', 'Goal: each name as its own item in #team')
C.s7.cardGoal[1] → L3("Kerak: ishga tushganda spam nomli classi bor hamma xabarlar ketadi, qolganlari joyida", 'Нужно: после запуска уходят все сообщения с классом spam, остальные на месте', 'Goal: after Run, every message with the spam class goes; the rest stay')
C.s7.cardGoal[2] → L3("Kerak: tugma bosilsa, hamma bandlar active nomli classni oladi", 'Нужно: по нажатию все пункты получают класс active', 'Goal: on a tap, every item gets the active class')
C.s7.checklist[0] → L3("Bitta element uchun funksiya bor", 'Есть функция для одного элемента', 'There’s a function for one element')
C.s7.checklist[1] → L3("Uni forEach chaqiradi, hisoblagichsiz", 'Её вызывает forEach, без счётчика', 'forEach calls it, with no counter')
C.s7.checklist[2] → L3("Aynan kartochkadagi narsa o'zgaradi", 'Меняется ровно то, что на карточке', 'Exactly what’s on the card changes')
C.s7.checklist[3] → L3("Ikkinchi tekshiruvda ham", 'И при второй проверке тоже', 'On the second check too')
// до запуска
C.s7.msgs.emptyAll34 → L3("Ikkala joy ham bo'sh: bitta element uchun funksiyani va uni har biri bilan chaqiradigan qatorni yozing.", 'Оба места пустые: напиши функцию для одного элемента и строку, которая вызовет её для каждого.', 'Both spots are empty: write a function for one element and a line that calls it for each one.')
C.s7.msgs.emptyFn34 → L3("Birinchi joy bo'sh: bitta element bilan nima qilishni funksiya qilib yozing.", 'Первое место пустое: напиши функцией, что сделать с одним элементом.', 'The first spot is empty: write, as a function, what to do with one element.')
C.s7.msgs.emptyEach34 → L3("Ikkinchi joy bo'sh: funksiyani har bir element uchun chaqiradigan qatorni yozing.", 'Второе место пустое: напиши строку, которая вызовет функцию для каждого элемента.', 'The second spot is empty: write the line that calls the function for each element.')
C.s7.msgs.CYR_JS, cyrSel — общие
C.s7.msgs.noFunc34 → L3("Bitta element bilan nima qilishni funksiya qilib yozing: function so'zi, nom va qavs ichida parametr.", 'Напиши функцией, что сделать с одним элементом: слово function, имя и параметр в скобках.', 'Write, as a function, what to do with one element: the word function, a name, and a parameter in brackets.')
C.s7.msgs.noForEach34 → L3("Funksiyani har bir element uchun chaqiradigan qator kerak.", 'Нужна строка, которая вызывает функцию для каждого.', 'You need a line that calls the function for each element.')
// запуск или нажатие — ссылкой: dupBox, syntax8, name27, other8 (Урок 27); caseRemove, nobody33, okRemoveChild, hidden33 (Урок 33); noI34, strFn34, arrArg, called34, caseFE (S4)
C.s7.msgs.paramOut7 → L3("Parametr faqat funksiya ichida bor: uni forEach chaqirganda to'ldiradi. Tashqarida bunday quti yo'q.", 'Параметр есть только внутри функции: его наполняет forEach при вызове. Снаружи такой коробки нет.', 'A parameter only exists inside its function: forEach fills it when it calls. Outside, there’s no such box.')
C.s7.msgs.caseFn7 → = C.s4.rounds[1].msgs.caseFn34
C.s7.msgs.oneEl34 → L3("querySelector bitta element topadi — bu ro'yxat emas, unda forEach yo'q.", 'querySelector находит один элемент — это не список, forEach у него нет.', 'querySelector finds one element. That’s not a list, so it has no forEach.')
C.s7.msgs.noMethod7 → L3("Nuqtadan oldin turgan narsada forEach yo'q: u massiv ham, topilganlar ro'yxati ham emas.", 'У того, что перед точкой, нет forEach: это не массив и не список найденных.', 'Whatever is before the dot has no forEach: it’s neither an array nor a list of found items.')
C.s7.msgs.nullSel34 → L3("Qizil xabar: forEach oldida ro'yxat emas, null yoki undefined turibdi. Selektorni tekshiring.", 'Красное: перед forEach не список, а null или undefined. Проверь селектор.', 'Red: there’s null or undefined before forEach, not a list. Check the selector.')
C.s7.msgs.listCmd7 → = C.s4.rounds[2].msgs.listCmd34
// без ошибки, не как на карточке
C.s7.msgs.insideFn34 → L3("forEach qatori hech kim chaqirmagan funksiya ichida turibdi.", 'Строка с forEach — внутри функции, которую никто не вызвал.', 'The forEach line is inside a function nobody called.')
C.s7.msgs.emptyList34 → L3("Topilganlar ro'yxati bo'sh: selektor hech narsa topmadi.", 'Список найденных пуст: селектор ничего не нашёл.', 'The list of found items is empty: the selector found nothing.')
C.s7.msgs.noParens7 → = C.s4.rounds[2].msgs.noParens34
C.s7.msgs.textArr7 → L3("Har bir bandda butun massiv chiqdi. Bitta ism kerak — u parametrda turibdi.", 'В каждом пункте весь массив. Нужно одно имя — оно в параметре.', 'Every item shows the whole array. You need one name, and it’s in the parameter.')
C.s7.msgs.sameText34 → L3("Hamma bandlarda bitta ism: har safar o'sha bitta element olinyapti. Navbatdagi ism parametrda turibdi.", 'Во всех пунктах одно имя: берётся один и тот же элемент. Очередное имя — в параметре.', 'Every item has the same name: the same element is taken each time. The next name is in the parameter.')
C.s7.msgs.firstOnly7 → L3("Faqat birinchisi o'zgardi. Navbatdagi element parametrda turibdi.", 'Изменился только первый. Очередной элемент — в параметре.', 'Only the first one changed. The next element is in the parameter.')
C.s7.msgs.cls7 → = C.s4.rounds[2].msgs.cls34
C.s7.msgs.wrongOut7 → = C.s4.rounds[2].msgs.wrongOut34
C.s7.msgs.table34 → L3("Jadvalga qarang: qaysi element kartochkadagidek chiqmadi?", 'Посмотри на таблицу: какой элемент вышел не как на карточке?', 'Look at the table: which element didn’t come out like the card?')
C.s7.msgs.noForEachOk34 → L3("Natija to'g'ri, lekin bu darsda har bir element forEach bilan aylanib chiqiladi.", 'Результат верный, но в этом уроке каждый элемент обходим через forEach.', 'The result is right, but in this lesson we go through each element with forEach.')
// скрытая проверка
C.s7.msgs.byHand34 → L3("Ko'rinib turgan ismlar yoki indekslar kodga qo'lda yozilgan — boshqa sahifada ularning soni boshqacha.", 'Видимые имена или индексы вписаны в код руками — на другой странице их другое число.', 'The names or indexes you can see are typed into the code by hand, and another page has a different number of them.')
C.s7.msgs.hidden33 — Урок 33
C.s7.hints[0] → L3("Bitta element bilan nima qilish kerak? Buni har biri bilan kim qiladi?", 'Что сделать с одним элементом? И кто сделает это с каждым?', 'What should happen to one element? And who will do it with each one?')
C.s7.hints[1] → L3("Elementni qaysi parametr oladi? Qaysi ro'yxat kerak va uni qanday topamiz — bitta elementni topadigan buyruq bilanmi yoki hammasini topadigan bilanmi?", 'Какой параметр получит элемент? Какой список нужен и как его найти — командой для одного элемента или для всех?', 'Which parameter gets the element? Which list do you need, and how do you find it, with the command for one element or for all of them?')
C.s7.hints[2] — Урок 28; образец — другая карточка: function addCity(city) { … } / cities.forEach(addCity);
C.s7.ok → L3("Bitta funksiya — va har bir element o'z navbatini oldi!", 'Одна функция — и каждый элемент получил свою очередь!', 'One function, and every element got its turn!')
```
В `noForEachOk34` слова «Bu darsda…» в начале нет: слово ученика не звучит, текст правдив по условию (п. 10 черновика).

### E2 — итог
```
C.e2.eyebrow — Урок 28
C.e2.roles.each → L3("arr.forEach(fn) — fn har bir element uchun, tartib bilan", 'arr.forEach(fn) — fn для каждого элемента, по порядку', 'arr.forEach(fn): fn for each element, in order')
C.e2.roles.param → L3("element — birinchi parametrda; nomi istalgan; i kerak emas", 'элемент — в первом параметре; имя любое; i не нужен', 'the element is in the first parameter; any name works; no i needed')
C.e2.roles.noParens → L3("funksiya nomi bilan, qavssiz beriladi", 'функцию отдают по имени, без скобок', 'a function is handed over by name, without brackets')
C.e2.roles.lists → L3("massiv va querySelectorAll ro'yxati — ha; bitta element — yo'q", 'массив и список querySelectorAll — да; один элемент — нет', 'arrays and querySelectorAll lists: yes; a single element: no')
C.e2.say.riddle → L3("Taxminimning teskarisi chiqdi: sahifadan topilgan ro'yxatda ham forEach bor. Spam hisoblagichsiz, bitta qator bilan ketdi.", 'Вышло наоборот: у списка со страницы forEach тоже есть. Спам ушёл без счётчика, одной строкой.', 'It turned out the other way around: the list from the page has forEach too. The spam went with no counter, in one line.')
C.e2.say.each → L3("forEach funksiyani har bir element uchun, tartib bilan chaqiradi.", 'forEach вызывает функцию для каждого элемента, по порядку.', 'forEach calls the function for each element, in order.')
C.e2.say.param → L3("Element birinchi parametrga tushadi, nomini o'zingiz tanlaysiz. Hisoblagich kerak emas.", 'Элемент попадает в первый параметр, имя выбираешь сам. Счётчик не нужен.', 'The element lands in the first parameter, and you choose its name. No counter needed.')
C.e2.say.noParens → L3("Funksiya nomi bilan, qavssiz beriladi: uni forEach o'zi chaqiradi.", 'Функцию отдают по имени, без скобок: её вызывает сам forEach.', 'You hand the function over by name, without brackets: forEach calls it itself.')
C.e2.say.lists → L3("forEach massivda ham, querySelectorAll topgan ro'yxatda ham bor. Bitta elementda esa yo'q.", 'forEach есть и у массива, и у списка из querySelectorAll. А у одного элемента — нет.', 'forEach exists on arrays and on lists from querySelectorAll, but not on a single element.')
C.e2.say.then → L3("Mana o'tgan darsdagi kodingiz, yonida esa bugungisi.", 'Вот твой код из прошлого урока, а рядом — сегодняшний.', 'Here’s your code from last lesson, and next to it, today’s.')
C.e2.say.own → L3("Mana sizning dasturingiz: bitta funksiya, forEach esa uni har biri bilan chaqiryapti.", 'Вот твоя программа: одна функция, а forEach вызывает её для каждого.', 'Here’s your program: one function, and forEach calls it for each one.')
C.e2.say.ownKodi → L3("Mana mening dasturim: spam bitta forEach bilan ketdi.", 'А вот моя программа: спам ушёл одним forEach.', 'And here’s my program: the spam went with one forEach.')
C.e2.say.bridge → L3("Endi «har biriga shuni qil» deyish uchun bitta qator yetadi. Lekin ba'zan hammasi emas, bittasi kerak bo'ladi: yuzta o'yinchi ichidan Vali ismli o'yinchini topish kerak. forEach bilan har birini if bilan tekshirib chiqamiz — u topgandan keyin ham oxirigacha yuraveradi. Massivdan to'g'ridan-to'g'ri «menga mos keladiganini topib ber» deb so'rasa bo'ladimi? Keyingi dars aynan shu haqda!",
 'Теперь, чтобы сказать «сделай это с каждым», хватает одной строки. Но иногда нужны не все, а один: среди ста игроков найти того, кого зовут Ваня. С forEach мы проверим каждого через if — и он пойдёт до конца, даже когда уже нашёл. А можно ли прямо попросить массив: «найди мне тот, что подходит»? Об этом — следующий урок!',
 'Now one line is enough to say “do this to each one”. But sometimes you need just one, not all: among a hundred players, find the one called Ben. With forEach, we check each one with if, and it keeps going to the end even after it’s found him. Can we just ask the array: “find me the one that fits”? That’s what the next lesson is about!')
```
- В голосе моста нет номера урока и find; «if» звучит как слово.
- Внизу печатно — `UI.nextLesson` + `UI.next`.

## 4. Правки на подтверждение методисту

**A — S4 R3:**
- `listCmd34`, `noParens34`, `firstOnly34`, `cls34` — общие тексты, без имён из кода и без «remove» там, где команда другая;
- новая ссылка `nobody33` для `null.remove()` вместо `other`.

**B — S4 R1:** `forWord` срабатывает только на `for` в любом регистре; прочее — `noMethod34`.

**C — S7:**
- пустота: `emptyAll34`; `emptyFn34` — только если ¤1 пусто и в коде нет `function` и `=>`; `emptyEach34` — если пусто ¤2;
- `noFunc34` — только если в коде нет ни `function`, ни `=>`;
- общие тексты без имён ученика: `called34`, `caseFn7`, `paramOut7`, `listCmd7`, `noParens7`, `firstOnly7`, `textArr7`;
- `noMethod7` вместо `noMethod34`;
- `nullSel34` — нейтральный, на `null` и `undefined`.

**D — вызов:**
- без «chaqiruv»;
- метка — `UI.calledN` Урока 13 («{n} marta chaqirildi»), не «1-marta»;
- `UI.callTable`, `UI.callNo` — по п. 1.3.

**E — S2:**
- зачин разгадки «Ishladi-ku!»;
- R2 `why` — «undefined», не «пустота»;
- окончательные строки R2 (без «avval», без аффикса к коду);
- подсказки раундов, `hint3`, `twinNo`, `ok`.

**F — S3:**
- `steps[1]` — «items ro'yxati har bosishda qaytadan yig'iladi» (решение L Урока 33);
- `help[2]` — образ «директор → классный руководитель → ученик».

**G — E2:**
- `riddle` — «Taxminimning teskarisi chiqdi»;
- концовка моста — «Keyingi dars aynan shu haqda!» / «Об этом — следующий урок!» / “That’s what the next lesson is about!”;
- `then` — без «слева / справа» и без «только короче».

**H — H2:**
- вторая фраза «Men shunday so'z topdim: forEach.»;
- «o'zining qavslarisiz» вместо «qavs ichida show — qavssiz»;
- конец «Sizningcha, konsolga nima chiqadi?», не «Taxmin qiling!» (Урок 33).

**I — имена в RU и EN по `OUT`:** Маша / Ваня / Саша / Аня, Mia / Ben / Sam / Amy.

**J — S1 `help[2]` и `steps[2]`:** «uch marta chaqirildi».

**K — «active nomli class»** в цели «Belgilash» (правка S Урока 33).

**L — `UI.forEachToo34`** — текст п. 1.5.

**M — META:** «34-dars. Har bir element bilan: forEach» = `UI.next` Урока 33.

**N — `UI.next` (Урок 35):** «Qidiruv: find» / «Поиск: find» / “Search: find”.

**O — `OUT.markAll` и названия карточек** — по п. 1.4.

**P — `noForEachOk34`** — свой ключ для п. 10 черновика (результат верный, `forEach` нет).

**Q — S4 `say`:** «Endi navbat sizda!»; S5, S6, S7 `say` — новые, не повторяют Урок 33.

## 5. Сверка с подтверждением Урока 33

1. **Мост E2 Урока 33 → H2** (33/03 п. 4.5, 6.2). Первая фраза H2 `say[0]` — вопрос моста дословно на трёх языках:
   - «Har biriga shuni qil» deb qisqa aytib bo'lmaydimi?
   - «А нельзя ли короче: «сделай это с каждым»?»
   - “Couldn’t we just say “do this to each one”?”

   Мост перечислял «har bir ism uchun band yaratdik, har bir bandni olib tashladik». Урок 34 это и переписывает: S1 запуск 3 и S5 / S7 «Jamoa» — пункт для каждого имени; S2 R1, S4 R3, S7 «Spam» — убрать каждый спам.
2. **Вторая фраза H2** — «Men shunday so'z topdim: forEach.» / «Я нашёл такое слово: forEach.» / “I found a word for it: forEach.” Не повторяет вторую фразу H2 Урока 33 («O'tgan dars shu savolda to'xtagan edi.»). Номера урока нет.
3. **META = `UI.next` Урока 33:** «34-dars. Har bir element bilan: forEach» / «Урок 34. С каждым элементом: forEach» / “Lesson 34. With each element: forEach”. С `_course.js` (n: 19 «forEach») не спорит.
4. **Известное (33/03 п. 4.5)** — тексты опираются только на него:
   - массив, `length`, `for` с `arr[i]` (S1 `steps[0]`);
   - функция с параметром — «parametr», кадр в «Памяти»;
   - имя функции без скобок как обработчик (S1 `steps[2]`: «tugmadagi addEventListener singari»);
   - `querySelectorAll`, «topilganlar ro'yxati»;
   - список собирается при нажатии (S3 `steps[1]`, формулировка L Урока 33);
   - `createElement`, `append`, `remove`;
   - формула «nuqtadan oldin kim tursa, o'sha ketadi» (S4 R3 `bareRemove34`).
5. **Не учили** — в текстах не звучит:
   - анонимная функция и `=>` — засчитываются по результату, причины их не требуют и не запрещают (правка C);
   - второй параметр-индекс — «индекс» у `forEach` не звучит, в `byHand34` «indeks» — про скрытую проверку;
   - `event.target`, `children`, `closest` — нет;
   - `removeChild` — только `okRemoveChild`.
6. **Ключи Урока 33.**
   - **Из «годятся» беру ссылкой:** `JE_UI.removed`, `JE_UI.notOnPage`, `caseRemove`, `nobody33` (S4 R3 и S7 — `remove` стоит внутри функции для `forEach`, как и требует 33/03), `hidden33`, `okRemoveChild`.
   - **Из «не годятся» не взят ни один.** Своими заменены:
     - `listGone` / `chatGone` → `wrongOut34`;
     - `table33` → `table34`;
     - `byHand33` → `byHand34`;
     - `noRemove` → `noForEachOk34`;
     - `wholeList33` → `listCmd34` / `listCmd7`;
     - `firstLi` и `zeroOnly` → `firstOnly34` / `firstOnly7`;
     - `cls33` → `cls34`.
7. **Правка S «active nomli class»** — держу: в Уроке 34 «Belgilash» и S3 — «active nomli class». «klass» нет ни в одной строке.
8. **`store.j18bProg`** (33/03 п. 4.5 «Payload»). E2 показывает его рядом с кодом ученика, `then` — без «только короче» (п. 1.8): программа Урока 33 может быть «Bekor qilish», где цикла нет.
9. **Сквозные правила:**
   - «ya'ni» — один раз, S1 `steps[1]`;
   - «xato» нет; «chaqiruv» нет;
   - «oldin», не «avval» (поправлено в S2 R2 `redOnly`);
   - к коду аффиксы не клеятся: «forEach buyrug'iga», «show funksiyasi», «remove buyrug'ida», «Elements bo'limida»;
   - «quti» — только переменные;
   - «belgi» не звучит;
   - RU — на «ты», род только у Коди и персонажей;
   - символов и квадратных скобок в голосе нет («kvadrat qavs» — словом, S1 `steps[0]`).
