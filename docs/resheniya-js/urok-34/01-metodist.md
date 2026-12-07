Агент: методист · Область: Урок 34 JS «С каждым элементом: forEach» (`lessons/javascript/19-foreach.jsx`, в `_course.js` n: 19, одна тема «одно действие для каждого элемента массива»), черновик · Итог: passed — черновик готов, нужны тексты редактора. Файлы не менял, ничего не коммитил.
Запуск: 07.12.2026 · Версия: черновик v1, до текстов редактора

**На что опирается:**
- `urok-33/03`:
  - п. 4.5 — что ученик знает к Уроку 34, чего не учили, ключи «годятся / не годятся», мост E2 дословно, `store.j18bProg`;
  - п. 6.2 — META и вопрос моста;
  - п. 5 — `remove`, статичный NodeList.
- `urok-33/02` — `OUT` Урока 33: список Madina · Vali · Sardor, чат «Spam» (`OUT.kodiHi`, `OUT.spam1`, `OUT.aliHow`, `OUT.spam2`, `OUT.spam3`), `OUT.hidden4`, карточки S7.
- `urok-33/01` — страницы «Ishtirokchilar» и чат «Spam», печатный код карточек.
- Уроки 13–14 — вызов, имя без скобок, параметр получает значение. Урок 27 — имя функции без скобок отдают слушателю. Урок 20 — перебор массива `for`. Урок 32 — `createElement`, `append`, `JE_UI.detached` / `appended`. Урок 24 — `querySelectorAll`, NodeList.

**Номера уроков** — сквозные: Урок 20 — перебор `for`; Урок 27 — клик; Урок 32 — `createElement` / `append`; Урок 33 — `remove`; **Урок 34** — этот; Урок 35 — «Поиск: find» (n: 20, k: 1).

**Языки и устройства:** uz / ru / en; в приоритете телефон 360×640. Клавиатура — только в поле кода (S4, S7); полей на странице в уроке нет.

## 1. Паспорт

**Что ученик уже знает:**
- массив, индекс, `length`, перебор `for` с `arr[i]` (Уроки 16–20);
- функция с параметром — параметр получает значение при вызове; кадр «<имя> ichida» в «Памяти» (Уроки 13–14);
- имя функции без скобок отдают слушателю, браузер сам вызывает (Урок 27);
- `querySelectorAll` → NodeList с индексами и `length` (Урок 24);
- `createElement`, `append` (Урок 32); `remove()`, «кто перед точкой — тот уходит» (Урок 33).

**Вводим одно:** `arr.forEach(fn)`:
- массив сам вызывает `fn` для каждого элемента, по порядку;
- каждый раз кладёт элемент в первый параметр;
- то же умеет список из `querySelectorAll`.

**Решения о том, чего не учили:**
- **Анонимная функция и `=>` — не вводим.** Вход — `forEach(имя)`, прямое продолжение «имя без скобок» Урока 27. Вторая новая форма записи перегрузила бы урок с одной темой. Если ученик сам их напишет, засчитываются по результату.
- **Второй параметр (индекс) — не вводим.** Главная мысль урока: «счётчик больше не нужен». Индекс вернул бы его обратно. Движок честно передаёт `(элемент, индекс, массив)`, и `(item, i)` у ученика работает. В голосе индекс у `forEach` не звучит.
- **Не звучат:** `map`, `filter`, `find`, `some`, `every`, `for…of`, HTMLCollection. В поле Fill `map` и похожие засчитываются по результату (S4 R1).
- **`store.j18bProg` — только показываем.** E2 ставит код прошлого урока рядом с сегодняшним. Переписывать чужой код в `forEach` автоматически ненадёжно, этого не делаем.

**Цели — после урока ученик сможет:**
1. **Вызвать функцию для каждого элемента массива:** `names.forEach(show)`. Объясняет:
   - функцию отдают по имени, без скобок — `forEach` вызывает её сам;
   - сколько элементов, столько вызовов, по порядку.
2. **Работать с элементом через параметр:** элемент приходит в первый параметр, имя параметра любое. Внутри не нужны ни `i`, ни `names[i]`, ни сам массив.
3. **Применить `forEach` к найденным на странице элементам:**
   - `document.querySelectorAll(".spam").forEach(hide)`;
   - у одного элемента из `querySelector` `forEach` нет.
4. **Переписать перебор без счётчика:** создать пункт для каждого имени, убрать каждое лишнее, отметить каждый пункт по нажатию.
5. **Найти и починить:**
   - `forEach(addLi())` — функция вызвана сама, один раз;
   - весь массив вместо параметра;
   - `forEach` у одного элемента.

**Затруднения → где в уроке:**
- **«forEach не работает со списком из querySelectorAll»** (загадка) → H2 → разгадка в S2 R1 (+ близнец: `querySelector` — красное) → S3 → S4 R3 → S6 R3 → S7 «Spam», «Belgilash» → E2.
- **Скобки после имени функции** → S2 R2 → S4 R2 (`called34`) → S5, место 3 → S6 R1 → S7.
- **Что лежит в параметре** → S1 → S2 R3 (+ близнец: другое имя параметра) → S5, место 1 → S6 R2 → S7 «Jamoa».
- **`i` и `arr[i]` по привычке** → S4 R3 (`noI34`) → S5 (`team[i]`) → S6 R2 → S7.
- **Команда у списка, а не у элемента** (`spams.remove()`) → S4 R3 (`listCmd34`) → S7.

**Ситуация и роль:**
- Мост Урока 33: «Счётчик, условие, length — каждый раз одно и то же. Нельзя ли короче?»
- Ученик — программист «Kodi Run»: переписывает старые циклы короче — список игроков, чистку спама в чате, кнопку «отметить всех».
- Коди уверен: «forEach — только для массивов, которые мы пишем сами. Список из querySelectorAll — не массив, и для страницы всё равно нужен старый `for`».

**Финал (payload):** своя программа S7 — карточка и код (текстом, в голос не идёт); по каждому заданию — сам / с помощью / не сделал.

## 2. Дуга (9 экранов)

| Экран | Тип | Что |
|---|---|---|
| H2 | HOOK | угадай, что выведет `names.forEach(show)` (мини-консоли, `h2Guess`); загадка про список из `querySelectorAll` |
| S1 | показ | тот же вывод старым `for` и `forEach`; кадр каждого вызова; `forEach` создаёт пункты списка (3 запуска) |
| S2 | повторение | «Что выйдет?» — мини-страницы и мини-консоли, 3 раунда + близнецы; разгадка в R1 |
| S3 | показ | `forEach` внутри обработчика нажатия: «Hammasini belgilash»; имя параметра любое (2 запуска, курсор) |
| S4 | сам | Fill, 3 раунда: имя метода, что отдать в скобки, что сделать с элементом внутри функции |
| S5 | закрепление | «Jamoa»: собери (сборка, 3 места, скрытый массив) |
| S6 | перенос | найди и почини (FixLine, 3 раунда: пустой пункт и красное; везде весь массив; красное из-за строки выше) |
| S7 | самостоятельно | своя программа по карточке («Jamoa» / «Spam» / «Belgilash»), без образца, видимые условия «готово», скрытая проверка |
| E2 | итог | «Keyingi dars: <Урок 35 «Поиск: find»>»; рядом код прошлого урока, если он есть |

- **Тройки:**
  - «вызов для каждого»: H2 → S1 → S2 R2 → S4 R1–R2 → S5, места 2–3 → S6 R1; перенос — S7;
  - «элемент в параметре»: S1 → S2 R3 → S4 R3 → S5, место 1 → S6 R2; перенос — S7 «Jamoa»;
  - «список со страницы»: S2 R1 → S3 → S4 R3 → S6 R3; перенос — S7 «Spam», «Belgilash».
- **Типы заданий:** угадайка (H2) → выбор (S2) → Fill (S4) → сборка (S5) → Debug & Fix (S6) → своя работа (S7). Соседние задания одного типа не повторяются.
- **Разгадка** — в S2 R1, на третьем экране.

## 3. Карточки экранов

### Общее для всех экранов

**Раскладка** — как в Уроке 33:
- вкладки `index.html` · `style.css` · `script.js`;
- Chrome со страницей;
- DevTools: Elements · Konsol, плюс Hodisalar — в S3 и S7 «Belgilash»;
- «Память»;
- «Hisob».

**Страницы** (тексты из `OUT` своего языка, `id` и `class` английские):
- «Ishtirokchilar» — `h1` `OUT.tourH1`, `ul#players`. В S1, S4 и S6 список пуст: его заполняет код. В S3 в нём три пункта.
- «Chat» — чат Урока 33: `div#chat` с `p` `OUT.kodiHi`, `p.spam` `OUT.spam1`, `p` `OUT.aliHow`, `p.spam` `OUT.spam2`. Скрытая страница — три спама в других местах (`OUT.spam3`).
- «Jamoa» (S5, S7) — `h1` + `ul#team`, пустой.
- `style.css` — меню Урока 26 (`.active`, `.hidden`).

**Массивы в коде:**
- `names` = [`OUT.madina`, `OUT.vali`, `OUT.sardor`];
- `team` = [`OUT.ali`, `OUT.madina`, `OUT.kodi`];
- скрытые массивы — `OUT.hidden4` + имена Урока 33 (4 элемента).

Строки в кавычках — на языке урока.

**Новое на экране:**
- **Вызовы от `forEach`.**
  - Строка `forEach` горит.
  - Строки функции горят на каждом вызове. У заголовка функции — метка «1-marta», «2-marta» … (`JE_UI.calls` Урока 13).
  - В «Памяти» кадр «<имя> ichida» с коробкой-параметром (`UI.paramKind` Урока 14), значение — текущий элемент. После вызова кадр снимается.
  - Текущий элемент в «Памяти» (ячейка массива или коробка-элемент) подсвечен.
- **«Hisob»:** `names.forEach(show)` → по строке на вызов: `show("Madina")`, `show("Vali")`, `show("Sardor")`.
- **Таблица вызовов** `UI.callTable` после запусков и при неудаче: `UI.callNo` · параметр (имя из кода) · `UI.got` (вывод или что стало на странице).

**Кто действует:**
- H2, S1, S2 — строки идут сами;
- в S3 — курсор нажимает кнопку страницы;
- задания без событий — запуск, при неудаче — `UI.callTable`;
- «Belgilash» — серия нажатий (`clickSeries`), затем `UI.pickTable` (Урок 27).

**Голос:**
- символов нет;
- `forEach`, `function`, `remove`, `classList`, `querySelectorAll` — как написаны;
- «со скобками / без скобок» — слова Урока 13;
- напечатанное учеником не звучит;
- «индекс» у `forEach` не звучит.

**Сброс** — от файла, при входе и при каждом запуске.

**Раунды:** `lad.clear()`, `zwOdd`.

**Поля:**
- успех — по результату (вывод, страница, Elements) и проверяется до причин;
- `v` — после trim, «;» в конце срезается, «умные» кавычки — как обычные;
- `CYR_JS` — кириллица вне кавычек;
- ранняя SyntaxError, «Cannot access … before initialization» и другая ошибка выполнения → `other` / `other8`;
- ни одна причина не повторяет ввод.

### H2 · HOOK «Что выведет консоль?» (`h2Guess({ trace: true, calc: true, name: 'H2', key: 'h2' })`; варианты — мини-консоли)

**Код:**
```
let names = ["Madina", "Vali", "Sardor"];
function show(player) {
  console.log(player);
}
names.forEach(show);
```

| № | Вариант | Ключ |
|---|---|---|
| 0 | одна строка `["Madina", "Vali", "Sardor"]` | `whole` |
| 1 | три строки: `Madina`, `Vali`, `Sardor` | **верный, a = 1** |
| 2 | одна строка `Madina` | `first` |
| 3 | `OUT.redErr` | `error` |

**Ход:**
1. `say[0]`, выбор.
2. `right` или `wrong`.
3. Запуск по строкам: строка 5 горит; три вызова `show` с кадром и меткой «N-marta»; «Hisob» — три строки.
4. `say[1]`, `askDone`.

**Реплики (намётки).** Первая фраза `say[0]` — вопрос моста дословно. Вторая фраза не «O'tgan dars shu savolda to'xtagan edi.».
- `say[0]`:
  - uz «Har biriga shuni qil» deb qisqa aytib bo'lmaydimi? Men shunday so'z topdim: forEach. Massivda uchta ism, show funksiyasi bitta ismni konsolga chiqaradi. Oxirgi qatorda massiv nomi, nuqta, forEach va qavs ichida show — qavssiz. Konsolda nima chiqadi? Taxmin qiling!»
  - ru «А нельзя ли короче: «сделай это с каждым»? Я нашёл такое слово: forEach. В массиве три имени, функция show выводит в консоль одно имя. В последней строке — имя массива, точка, forEach и в скобках show, без скобок. Что появится в консоли? Угадай!»
  - en “Couldn’t we just say “do this to each one”? I found a word for it: forEach. The array has three names, and the show function prints one name to the console. The last line has the array’s name, a dot, forEach, and show in brackets, without its own brackets. What will the console show? Guess!”
- `right`: «To'g'ri: uchta qator, har birida bitta ism.» / «Верно: три строки, в каждой одно имя.» / “Right: three lines, one name in each.”
- `wrong`: «Konsolda uchta qator chiqdi: show har bir ism uchun alohida chaqirildi.» / «В консоли три строки: show вызвали для каждого имени отдельно.» / “The console shows three lines: show was called for each name separately.”
- `say[1]` (неверная догадка Коди):
  - uz «Ana! forEach show funksiyasini har bir ism uchun chaqirdi: uch marta, har safar bitta ism bilan. Hisoblagich ham, shart ham, length ham yo'q! Lekin bu faqat o'zimiz yozgan massivda ishlaydi. querySelectorAll sahifada topgan ro'yxat massiv emas — unda forEach ishlamaydi. Chatdagi spamni tozalashga baribir eski for kerak. Shunday-a? Ko'ramiz.»
  - ru «Вот! forEach вызвал show для каждого имени: три раза, каждый раз с одним именем. Ни счётчика, ни условия, ни length! Но это работает только с массивом, который мы пишем сами. Список, который querySelectorAll находит на странице, — не массив, и forEach с ним не сработает. Чтобы почистить спам в чате, всё равно нужен старый for. Так ведь? Посмотрим.»
  - en “There! forEach called show for each name: three times, one name each time. No counter, no condition, no length! But this only works with an array we write ourselves. The list querySelectorAll finds on the page isn’t an array, so forEach won’t work with it. To clean the spam out of the chat, we still need the old for. Right? Let’s see.”
- `askDone`: «Topishmoq: querySelectorAll topgan ro'yxatda forEach ishlaydimi?» / «Загадка: сработает ли forEach со списком, который нашёл querySelectorAll?» / “Riddle: will forEach work with the list querySelectorAll finds?”

**Почему тексты не врут:**
- варианты фиксированы;
- NodeList правда не массив (`Array.isArray` — false), но `forEach` у него есть. Ложна только часть догадки «не сработает», её и опровергает S2 R1.

**Журнал:** `hook-guess` (не оценка).

### S1 · SHOW «forEach по шагам» (RunShow, 3 запуска, `useShowHelp` → `C.s1.help`)

`say` (смысл): «Сравним старый способ и новый. Следи за «Памятью» и «Hisob».»

**Запуск 1** — перебор Урока 20:
```
let names = ["Madina", "Vali", "Sardor"];
for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}
```

**Запуск 2** — код H2. Остановка после первого вызова: кадр «show ichida», `player = "Madina"`, ячейка 0 подсвечена.

**Запуск 3** — пустой `ul#players`:
```
let names = ["Madina", "Vali", "Sardor"];
let list = document.querySelector("#players");
function addLi(player) {
  let li = document.createElement("li");
  li.textContent = player;
  list.append(li);
}
names.forEach(addLi);
```
На каждый вызов в списке появляется пункт (`JE_UI.appended`).

**Остановки и речь (намётки):**

| Остановка | Реплика | uz / ru / en |
|---|---|---|
| после запуска 1 | `steps[0]` | uz «Bu tanish for: hisoblagich i, shart, length va kvadrat qavs ichida i. Uchala ism chiqdi.» · ru «Это знакомый for: счётчик i, условие, length и i в квадратных скобках. Вышли все три имени.» · en “This is the familiar for: the counter i, a condition, length, and i in square brackets. All three names came out.” |
| запуск 2, после 1-го вызова | `steps[1]` | uz «forEach, ya'ni «har biri uchun». Massiv show funksiyasini o'zi chaqiryapti: birinchi marta Madina bilan. Ism player parametriga tushdi — Xotiraga qarang.» · ru «forEach — по-английски «для каждого». Массив сам вызывает show: первый раз — с Madina. Имя попало в параметр player — посмотри в «Память».» · en “forEach means “for each”. The array calls show by itself: the first time with Madina. The name landed in the player parameter. Look at Memory.” |
| конец запуска 2 | `steps[2]` | uz «Uchta ism — uchta chaqiruv. Natija for bilan bir xil, lekin hisoblagich ham, shart ham, length ham yo'q. show qavssiz yozildi: uni forEach o'zi chaqiradi, tugmadagi addEventListener singari.» · ru «Три имени — три вызова. Результат как у for, но нет ни счётчика, ни условия, ни length. show написан без скобок: его вызывает сам forEach, как addEventListener у кнопки.» · en “Three names, three calls. Same result as for, but no counter, no condition, no length. show is written without brackets: forEach calls it itself, like addEventListener on a button.” |
| после запуска 3 | `steps[3]` | uz «Funksiya bitta element bilan nima qilishni aytadi, forEach esa buni har biri bilan qiladi. Har bir ism uchun yangi band paydo bo'ldi.» · ru «Функция говорит, что сделать с одним элементом, а forEach делает это с каждым. Для каждого имени появился новый пункт.» · en “The function says what to do with one element, and forEach does it with each one. A new item appeared for every name.” |

«ya'ni» — только здесь (`steps[1]`, на «forEach»).

**Помощь 1-2-3:**
1. «Смотри на метку у function и на «Память»: сколько раз вызвана функция и что лежит в параметре?»
2. «forEach вызывает функцию для каждого элемента по порядку и кладёт элемент в первый параметр. Функцию отдают по имени, без скобок.»
3. «В жизни: учитель говорит «раздай каждому по тетради». Он не считает «первому, второму, третьему» — действие одно, а повторяется для каждого.»

**Почему тексты не врут:** вызовов ровно `length`, по порядку; элемент правда — первый аргумент.

**Журнал:** нет.

### S2 · PREDICT «Что выйдет?» (мини-страницы / мини-консоли + `useTwins`; разгадка в R1)

| Раунд | Код | Верно | Неверные → ключ |
|---|---|---|---|
| R1 (страница «Chat») | `let spams = document.querySelectorAll(".spam");` / `function hide(msg) { msg.remove(); }` / `spams.forEach(hide);` | 1 оба спама ушли, остальное на месте | 0 `OUT.redErr` → `kodi` · 2 ушёл только первый → `firstOnly` · 3 ничего не изменилось → `nothing` |
| близнец R1 | `let spam = document.querySelector(".spam");` … `spam.forEach(hide);` | 3 `OUT.redErr` | 0 оба ушли · 1 ушёл первый · 2 ничего |
| R2 (консоль) | код H2, последняя строка `names.forEach(show());` | 1 `undefined`, затем `OUT.redErr` | 0 три имени → `parens` · 2 только красное → `redOnly` · 3 пусто → `silent` |
| близнец R2 | `names.forEach("show");` | 2 только красное | 0 три имени · 1 `undefined` и красное · 3 пусто |
| R3 (консоль) | `function show() { console.log("Salom!"); }` + `names.forEach(show);` | 1 `Salom!` три раза | 0 `Salom!` один раз → `once` · 2 `OUT.redErr` → `noParamErr` · 3 пусто → `silent3` |
| близнец R3 | `function show(x) { console.log("Salom, " + x + "!"); }` | 2 «Salom, Madina!», «Salom, Vali!», «Salom, Sardor!» | 0 «Salom, x!» три раза · 1 «Salom, undefined!» · 3 красное |

**Смысл реакций:**
- `kodi`: «Красного нет — а я ждал. У списка из querySelectorAll forEach есть.»
- `firstOnly`: «forEach вызвал hide для каждого найденного — по одному разу.»
- `nothing`: «hide вызывался — посмотри на метку у function: два раза.»
- `parens`: «Со скобками show вызвался сам, один раз, — ещё до forEach.»
- `redOnly`: «Сначала show успел выполниться — без имени, поэтому в консоли undefined. Красное пришло потом.»
- `silent`: «Консоль не пустая: show вызвался один раз, сам.»
- `once`: «forEach вызывает функцию для каждого элемента, даже если параметра у неё нет.»
- `noParamErr`: «Красного нет: функции без параметра просто не во что положить элемент.»
- `silent3`: «Вызовов три — посмотри на метку.»

**Близнецы:** при промахе — `twinNo`, затем `twin.why`:
- R1: «querySelector находит один элемент — это не список, forEach у него нет.»
- R2: «В кавычках — просто текст, а forEach ждёт функцию.»
- R3: «Имя параметра любое: x тоже получает каждое имя по очереди.»

**После R1** при любом ответе звучит `C.s2.riddle`. В «Памяти» подсвечены `spams` (NodeList, `length` 2) и два вызова `hide`.
- uz «Adashibman! querySelectorAll topgan ro'yxat haqiqatan massiv emas, lekin unda ham forEach bor ekan. Ikkala spam ham ketdi — na hisoblagich, na length kerak bo'ldi.»
- ru «Ошибся я! Список из querySelectorAll и правда не массив, но forEach у него тоже есть. Оба спама ушли — ни счётчик, ни length не понадобились.»
- en “I was wrong! The list from querySelectorAll really isn’t an array, but it has forEach too. Both spam messages are gone, and we needed neither a counter nor length.”

Зачин — на выбор редактора (не «Mana, qayerda adashgan ekanman!» и не зачины Уроков 31–33).

**`why`:**
- R2: «forEach отдают саму функцию — по имени, без скобок. Со скобками функция выполняется сразу, а forEach получает её результат — пустоту.»
- R3: «forEach вызывает функцию столько раз, сколько элементов. Что делать с элементом, решает сама функция.»

После R3 — `ok`.

**Почему тексты не врут:**
- статичный NodeList, у которого есть `forEach`;
- у элемента `forEach` нет — TypeError;
- `show()` без аргумента выводит `undefined`, затем `forEach(undefined)` → TypeError;
- `forEach("show")` → TypeError без вывода;
- функция без параметра вызывается `length` раз.

**Журнал:** `predict-foreach`: `rounds`, `twins`, `twinMisses`, `riddleAnswer`.

### S3 · SHOW «Каждому — по нажатию» (RunShow + курсор, 2 запуска, `useShowHelp` → `C.s3.help`)

**Страница:** «Ishtirokchilar», три пункта и `<button id="mark">` (`OUT.markAll` «Hammasini belgilash»).

**Запуск 1:**
```
let btn = document.querySelector("#mark");
function mark(item) {
  item.classList.add("active");
}
function markAll() {
  let items = document.querySelectorAll("li");
  items.forEach(mark);
}
btn.addEventListener("click", markAll);
```
- Курсор нажимает кнопку. Hodisalar: `click · Hammasini belgilash → markAll`.
- Внутри — три вызова `mark`, пункты по очереди становятся золотыми.

**Запуск 2:** та же программа, но `function mark(x) { x.classList.add("active"); }` — результат тот же.

**Речь (намётки):**
- `steps[0]`: uz «Ikki funksiya. mark bitta band bilan nima qilishni aytadi. markAll tugma bosilganda hamma bandni topadi va forEach bilan har biriga mark funksiyasini chaqiradi.» · ru «Две функции. mark говорит, что сделать с одним пунктом. markAll по нажатию находит все пункты и через forEach вызывает mark для каждого.» · en “Two functions. mark says what to do with one item. markAll finds all the items when the button is pressed and uses forEach to call mark for each one.”
- `steps[1]`: uz «Ro'yxatni tugma bosilganda topamiz — o'tgan darsdagidek, yangisini.» · ru «Список ищем по нажатию — свежий, как в прошлом уроке.» · en “We find the list when the button is pressed, a fresh one, like last lesson.”
- `steps[2]`: uz «Parametr nomi istalgancha bo'lishi mumkin: item ham, x ham. forEach unga navbatdagi elementni soladi.» · ru «Имя параметра любое: item, x — forEach кладёт в него очередной элемент.» · en “The parameter can have any name, item or x: forEach puts the next element into it.”

**Помощь 1-2-3:**
1. «Кто вызывает markAll, а кто — mark?»
2. «Кнопка вызывает markAll, markAll через forEach — mark для каждого пункта.»
3. «В жизни: звонок на перемену — дежурный обходит класс и каждому раздаёт листок.»

**Журнал:** нет.

### S4 · LEVEL-1 «Короче!» (Fill, GapTask, 3 раунда)

`say` (смысл): «Теперь сам! Перепиши без счётчика.»

#### R1 — имя метода
Код S1, запуск 3; строка 8: `names.¤(addLi);`.
- `goal`: «Kerak: ro'yxatda Madina, Vali, Sardor».
- Скрытый запуск: массив из 4 имён.
- **Успех:** по результату. Засчитываются `forEach` и другие методы с тем же результатом. После успеха с не-`forEach` печатно `UI.forEachToo34`: «Bu ham ishladi. Har biri bilan bitta ish qilish uchun odatda forEach yoziladi.»
- **Причины:**
  1. `empty`;
  2. `CYR_JS`;
  3. `dotTwice34` — `v` начинается с «.»: «Точка уже стоит. Впиши только слово»;
  4. `wholeFE` — в `v` есть `(`, `)`, пробел или `;`: «Сюда одно слово: скобки с addLi уже стоят»;
  5. запуск:
     - ранняя SyntaxError → `other`;
     - TypeError «names.X is not a function»:
       - `X` без учёта регистра `foreach` → `caseFE`: «Такой команды нет — регистр букв другой. Большая только E»;
       - `X` начинается с `for` → `forWord`: «Это слово цикла, а не команда массива. Команда «для каждого» — одно слово, слитно»;
       - иначе → `noMethod34`: «У массива нет такой команды»;
     - другая ошибка → `other`;
  6. `firstOnly34` — появился один пункт: «Появился один пункт: эта команда остановилась после первого вызова»;
  7. `other`.
- **Подсказки:**
  1. «Какое слово значит «для каждого»?»
  2. «Как в показе: «for» и «each» слитно, со второй большой буквой?»
  3. Образец `cities.forEach(addCity);`.

#### R2 — что отдать в скобки
Строка 8: `names.forEach(¤);`.
- **Успех:** по результату.
- **Причины:**
  1. `empty`;
  2. `CYR_JS`;
  3. `wholeArg` — в `v` есть `;` или слово `forEach`: «Сюда только то, что отдаём forEach»;
  4. запуск:
     - ранняя SyntaxError → `other`;
     - ReferenceError, в `v` есть `player` → `paramOut`: «player есть только внутри addLi: его наполняет forEach при вызове. Снаружи такой коробки нет»;
     - ReferenceError, `v` без учёта регистра = `addli` → `caseFn34`: «Имя функции написано другими буквами — такой функции нет»;
     - другая ReferenceError → `noFn34`: «Такой функции нет — найди её имя в строке function»;
     - TypeError «… is not a function», `v` в кавычках → `strFn34`: «В кавычках — просто текст, а forEach ждёт функцию»;
     - TypeError, `v` = `names` → `arrArg`: «Массиву отдали самого себя, а forEach ждёт функцию»;
     - TypeError, `v` кончается на `)` → `called34`: «Со скобками addLi вызвалась сразу, один раз, а forEach получил не функцию, а её результат — отсюда красное»;
     - другая ошибка → `other`;
  5. `other`.
- **Подсказки:**
  1. «Какая функция делает пункт из одного имени?»
  2. «Отдаём саму функцию или её результат? Нужны ли скобки после имени?»
  3. Образец `cities.forEach(addCity);` (другое имя).

#### R3 — что сделать с элементом (страница «Chat»)
Код R1 S2, строка 3: `  ¤;`.
- `goal`: «Kerak: ikkala spam ketadi, qolgan xabarlar joyida».
- Скрытая страница — три спама.
- **Успех:** по Elements. Засчитываются `msg.remove()`, `msg.replaceWith()`, `msg.parentElement.removeChild(msg)` (после успеха — `okRemoveChild` Урока 33) и `document.querySelector(".spam").remove()` (каждый вызов находит очередной).
- **Причины:**
  1. `empty`;
  2. `CYR_JS`;
  3. `whole34` — в `v` есть `function`, `forEach` или `{`: «Сюда — одна строка: что сделать с одним сообщением»;
  4. запуск:
     - ранняя SyntaxError → `other`;
     - TypeError «spams.remove is not a function» → `listCmd34`: «spams — это список, у него нет remove. По очереди одно сообщение приходит в параметр msg»;
     - TypeError «msg.<X> is not a function», `X` без учёта регистра `remove` → `caseRemove` (Урок 33);
     - ReferenceError «i is not defined» → `noI34`: «Здесь нет i: forEach работает без счётчика. Очередное сообщение лежит в параметре»;
     - ReferenceError «remove is not defined» → `bareRemove34`: «Перед командой remove не написано, кто уходит: уходит тот, кто перед точкой»;
     - другая ReferenceError → `noBox34`: «Такой коробки нет»;
     - другая ошибка → `other`;
  5. `noParens34` — `v` кончается на `.remove`: «Без скобок remove не выполнилась — это только её имя»;
  6. `cls34` — в `v` есть `classList`: «classList только добавляет или убирает имя класса — само сообщение осталось на странице»;
  7. `firstOnly34` — ушёл только первый спам: «Каждый раз уходил первый спам — на втором вызове его уже не было на странице»;
  8. `wrongOut34` — ушли и другие сообщения: «Ушли и сообщения, которые не спам»;
  9. `other`.
- **Подсказки:**
  1. «Где лежит очередное сообщение, когда hide вызвана?»
  2. «Кто должен стоять перед точкой у remove — список или одно сообщение?»
  3. Образец `card.remove();` (другой параметр).

**После R3:** `C.s4.ok`.

**Журнал:** `fill-foreach`; по раундам `firstTry`, `depth`, `attempts`.

### S5 · LEVEL-2 «Jamoa» (сборка, `BuildTokens`, 3 места)

```
1 let team = ["Ali", "Madina", "Kodi"];
2 let list = document.querySelector("#team");
3 function addPlayer(player) {
4   let li = document.createElement("li");
5   li.textContent = ▢1;
6   list.append(li);
7 }
8 team.▢2(▢3);
```
- `goal`: «Kerak: har bir ism — alohida band».
- **Кусочки** (9): `player`, `forEach`, `addPlayer`; лишние — `team[i]`, `team`, `for`, `foreach`, `addPlayer()`, `"addPlayer"`.

**Промахи** (тексты — итог при верных остальных местах):

| Место | Кусочек | Ключ | Смысл |
|---|---|---|---|
| 1 | `team` | `textArr34` | «В каждом пункте был бы весь массив, а не одно имя» |
| 1 | `team[i]` | `noIPiece` | «i здесь нет — было бы красное» |
| 1 | другие | `p1` | «Где лежит имя этого вызова?» |
| 2 | `for` | `forPiece` | «Это слово цикла, а не команда массива» |
| 2 | `foreach` | `casePiece` | «Регистр не тот — такой команды нет» |
| 2 | другие | `p2` | «Какая команда вызывает функцию для каждого?» |
| 3 | `addPlayer()` | `calledPiece` | «Со скобками функция вызвалась бы сама, один раз, а потом — красное» |
| 3 | `"addPlayer"` | `strPiece` | «В кавычках — текст, а не функция» |
| 3 | другие | `p3` | «Что отдать forEach?» |

- Второй промах на месте → `hints[1]`, третий → `hints[2]`, четвёртый → `hintLit` (Урок 28).
- **Подсказки:**
  1. «Что пишем в пункт, какой командой и что ей отдаём?»
  2. «Где одно имя, а где весь массив? Нужны ли скобки после функции?»
  3. Образец `cities.forEach(addCity);` с функцией `addCity(city)`.
- **После сборки:** запуск, скрытый запуск на массиве из 4 имён, таблица вызовов, `ok`: «Сколько бы ни было имён — каждый получит свой пункт!»

**Журнал:** `build-foreach`: `missesByPlace[3]`, `firstTry`, `depth`.

### S6 · CHECK «Найди и почини» (FixLine, 3 раунда)

`say` (смысл): «Три программы с forEach работают не так. Ищи по таблице вызовов и «Hisob»!»

#### R1 — пустой пункт и красное
Код S1, запуск 3; строка 8 `names.forEach(addLi());`.
- Результат: один пустой пункт, затем красное.
- **Исправления строки 8:**
  - верное: `names.forEach(addLi);`;
  - `names.forEach("addLi");` → `fixNo.str`: «В кавычках — текст: снова красное»;
  - `names.forEach(addLi(names));` → `fixNo.arg`: «addLi опять вызвана сама, один раз — пункт со всем массивом и красное».
- Другие строки → `msgOk`: «Эта строка верна. Посмотри на метку у function: сколько раз и когда вызвана addLi?»
- `why`: «Со скобками функция выполнилась сама, один раз и без имени, а forEach получил не функцию. Функцию отдают по имени.»

#### R2 — везде весь массив
Строка 5 `  li.textContent = names;`.
- Результат: три пункта «Madina,Vali,Sardor».
- **Исправления строки 5:**
  - верное: `li.textContent = player;`;
  - `li.textContent = names[i];` → `fixNo.i`: «Здесь нет i — красное»;
  - `li.textContent = names[0];` → `fixNo.zero`: «В каждом пункте Madina — всегда первый элемент».
- Другие строки → `msgOk2`: «Строка верна: addLi вызвана три раза. Посмотри, что каждый раз пишется в пункт.»
- `why`: «Очередное имя приходит в параметр player. names — весь массив.»

#### R3 — красное из-за строки выше (страница «Chat»)
```
1 let spams = document.querySelector(".spam");
2 function hide(msg) {
3   msg.remove();
4 }
5 spams.forEach(hide);
```
- Красное на строке 5.
- **Исправления строки 1:**
  - верное: `let spams = document.querySelectorAll(".spam");`;
  - `let spams = document.querySelectorAll("spam");` → `fixNo.tag`: «Без точки ищется тег spam — такого нет, список пуст, ничего не ушло»;
  - `let spams = document.querySelectorAll("#spam");` → `fixNo.id`: «Решётка ищет id — такого нет, список пуст».
- Строка 5 → `msgBelow`: «Красное — на этой строке, но написана она верно. Посмотри выше: что лежит в коробке spams?»
- Другие строки → `msgOk`.
- `why`: «querySelector находит один элемент, у него нет forEach. Список находит querySelectorAll.»

**Подсказки:**

| Раунд | hint1 | hint2 |
|---|---|---|
| R1 | «Сколько раз вызвана addLi и почему пункт пустой?» | «Отдаём функцию или вызываем её сами?» |
| R2 | «Что лежит в параметре player на каждом вызове?» | «Весь массив или одно имя пишем в пункт?» |
| R3 | «Красное на последней строке. Что лежит в spams — один элемент или список?» | «Какая команда находит все элементы?» |

После R3 — `ok`.

**Сверено:**
- R1: `textContent = undefined` даёт пустой текст, затем `forEach(undefined)` → TypeError;
- R2 — без красного;
- R3 — TypeError «spams.forEach is not a function»; NodeList из `querySelectorAll("spam")` пуст;
- исходы раундов разные: пустой пункт и красное; без красного; красное на верной строке.

**Журнал:** `fix-foreach`: `lineMisses`, `fixMisses`.

### S7 · TRANSFER «Своя программа» (OwnFn, 2 поля)

| Карточка | Страница | Нужно | Поля |
|---|---|---|---|
| «Jamoa» | пустой `ul#team`; печатно `let team = [OUT.ali, OUT.madina, OUT.kodi];`, `let list = document.querySelector("#team");` | каждое имя — свой пункт | `¤1` — функция для одного имени (до 5 строк); `¤2` — строка с `forEach` |
| «Spam» | «Chat» | при запуске уходят все сообщения со `spam`, остальное на месте | `¤1` — функция для одного сообщения; `¤2` — найти и `forEach` (до 2 строк) |
| «Belgilash» | три пункта, кнопка `#mark`; печатно `let btn = …("#mark");`, `function markAll() {` `¤2` `}`, `btn.addEventListener("click", markAll);` | по нажатию все пункты получают `active` | `¤1` — функция для одного пункта (перед `markAll`); `¤2` — тело `markAll` |

**Чек-лист «готово»** (печатно):
- ☐ есть функция для одного элемента;
- ☐ её вызывает `forEach`, без счётчика;
- ☐ меняется ровно то, что на карточке;
- ☐ и при второй проверке тоже.

**Скрытая проверка:**
- «Jamoa» — массив из 4 имён;
- «Spam» — три спама в других местах;
- «Belgilash» — пять пунктов.

**Успех:**
- ошибок нет;
- результат как на карточке в обеих проверках;
- в коде есть вызов `.forEach(`.

Засчитываются анонимная функция, `=>`, второй параметр, `removeChild` (после успеха — `okRemoveChild`).

**Порядок причин:**

*До запуска:*
1. `emptyFn34` (`¤1` пуст) / `emptyEach34` (`¤2` пуст).
2. `CYR_JS` / `cyrSel`.
3. `noFunc34` — в `¤1` нет `function` и `=>`: «Напиши, что сделать с одним элементом, функцией: function, имя и параметр в скобках».
4. `noForEach34` — в коде нет `foreach` ни в каком регистре: «Нужна строка, которая вызывает функцию для каждого».

*Запуск или нажатие:*

5. Ранняя SyntaxError: `dupBox` / `syntax8`.
6. ReferenceError:
   - `i` → `noI34`;
   - имя параметра `¤1` вне функции → `paramOut`;
   - имя в скобках `forEach`, отличается регистром от имени функции → `caseFn34`;
   - иначе → `noFn34` / `name27`.
7. TypeError:
   - «X.forEach is not a function»:
     - имя метода — `foreach` в другом регистре → `caseFE`;
     - коробка получена через `querySelector` → `oneEl34`: «querySelector находит один элемент — это не список, forEach у него нет»;
     - иначе → `noMethod34`;
   - «Cannot read properties of null (reading 'forEach')» → `nullSel34`: «Селектор ничего не нашёл — проверь имя класса или тега»;
   - аргумент `forEach` не функция:
     - строка → `strFn34`;
     - кончается на `)` → `called34`;
     - массив → `arrArg`;
   - «<список>.remove is not a function» → `listCmd34`;
   - регистр `remove` → `caseRemove` (Урок 33);
   - иначе → `other8`.
8. Другая ошибка → `other8`.

*Без ошибки, но не как на карточке:*

9. По порядку:
   - `insideFn34` — строка `forEach` стоит в функции, которую никто не вызвал: «Строка с forEach — внутри функции, которую никто не вызвал»;
   - `emptyList34` — `forEach` у пустого списка: «Список пуст: селектор ничего не нашёл»;
   - `noParens34` — в `¤1` команда без скобок (`.remove`, `.classList.add`);
   - `textArr34` — «Jamoa»: текст пункта = весь массив;
   - `sameText34` — «Jamoa»: во всех пунктах одно имя: «Во всех пунктах одно имя: берётся один и тот же элемент. Очередное имя — в параметре»;
   - `firstOnly34` — «Spam» / «Belgilash»: изменился только первый;
   - `cls34` — «Spam»: `classList`, сообщения на месте;
   - `wrongOut34` — «Spam»: ушли не только спамы;
   - `table34` — «Посмотри на таблицу: какой элемент вышел не как на карточке?»
10. `noForEach34` — результат верный, но вызова `.forEach(` нет: «Результат верный, но в этом уроке каждый элемент обходим через forEach». Тексты «Bu darsda …» в Уроке 33 так и устроены.

*Скрытая проверка (видимая верна):*

11. По порядку:
    - `byHand34` — в коде строка в кавычках, равная имени или тексту видимой страницы, или индекс `[0]` / `[1]` / `[2]`: «Видимые имена или номера вписаны в код руками — на другой странице их другое число»;
    - `hidden33` (Урок 33, общий текст).
12. `other8`.

**Подсказки:**
1. «Что сделать с одним элементом? И кто сделает это с каждым?»
2. «Какой параметр получит элемент? Какой список и как найти — для одного элемента или для всех?»
3. `C.s8.hints[2]` Урока 28 ссылкой. Образец — другая карточка: `function addCity(city) { … }` / `cities.forEach(addCity);`.

**Журнал:** `own-foreach`: `card`, `code` (текстом), `hiddenFail`, `artifact: { type: 'js-foreach', code }`, `store.j19Prog = { card, code }` — только при успехе.

### E2 · ACHIEVEMENT

**Видно:**
- программа ученика из `j19Prog`: запуск, вызовы по очереди («Belgilash» — курсор нажимает);
- если есть `store.j18bProg`, слева печатно «O'tgan dars» и его код;
- без `j19Prog` — программа Коди «Spam» с `forEach`, вместо `own` звучит `ownKodi`.

**Плашки** (`finalKeys`):

| Плашка | Цвет | Смысл (печатно) |
|---|---|---|
| `each` | `#7C3AED` | «arr.forEach(fn) — fn для каждого элемента, по порядку» |
| `param` | `#FA4F28` | «элемент — в первом параметре; имя любое; i не нужен» |
| `noParens` | `#0FA38E` | «функцию отдают по имени, без скобок» |
| `lists` | `#B45309` | «массив и список querySelectorAll — да; один элемент — нет» |

**Речь по порядку:** `riddle` → четыре плашки → `then` (только при `j18bProg`) → `own` (`ownKodi`) → мост.
- `riddle`: «Я думал, forEach только для массивов, которые мы пишем сами. А у списка со страницы он тоже есть — и спам ушёл без счётчика.»
- `then`: «Слева — твой код прошлого урока, справа — сегодняшний.»
- **Мост** (в голосе нет номера урока и `find`):
  - uz «Endi «har biriga shuni qil» deyish uchun bitta qator yetadi. Lekin ba'zan hammasi emas, bittasi kerak bo'ladi: yuzta o'yinchi ichidan Vali ismli o'yinchini topish kerak. forEach bilan har birini if bilan tekshirib chiqamiz — u topgandan keyin ham oxirigacha yuraveradi. Massivdan to'g'ridan-to'g'ri «menga mos keladiganini topib ber» deb so'rasa bo'ladimi? Keyingi darsda bilib olamiz!»
  - ru «Теперь, чтобы сказать «сделай это с каждым», хватает одной строки. Но иногда нужны не все, а один: среди ста игроков найти того, кого зовут Vali. С forEach мы проверим каждого через if — и он пойдёт до конца, даже когда уже нашёл. А можно ли прямо попросить массив: «найди мне тот, что подходит»? Узнаем в следующем уроке!»
  - en “Now one line is enough to say “do this to each one”. But sometimes you need just one, not all: among a hundred players, find the one called Vali. With forEach, we check each one with if, and it keeps going to the end even after it has found him. Can we just ask the array: “find me the one that fits”? We’ll find out in the next lesson!”
- **Внизу:** `UI.nextLesson` + `UI.next` (печатно, без номера) — uz «Qidiruv: find» / ru «Поиск: find» / en “Search: find”. ru совпадает с `_course.js` (n: 20, k: 1).

## 4. Итоговые данные (payload)
- `solved` (сам / с помощью / не сделал) по S2, S4, S5, S6, S7, плюс попытки и причины по ключам.
- `hook-guess` (H2, не оценка); `riddleAnswer`, `twinMisses` (S2).
- `hiddenFail` и `ownForEach` { `card`, `code` } (S7).
- `artifact: { type: 'js-foreach', code }`.
- `store.j19Prog = { card, code }` — только при успехе S7.
- `store.j18bProg` только читается.

## 5. Что нужно движку (`tools/jsengine`, сверх слоя Уроков 23–33)
1. **`Array.prototype.forEach` и `NodeList.prototype.forEach`.**
   - Честно: по порядку, `length` вызовов по длине на момент начала.
   - Аргументы — `(элемент, индекс, список)`.
   - Возвращает `undefined`.
   - Прервать нельзя.
2. **Вызов функции из `forEach`:**
   - кадр «<имя> ichida» с параметром;
   - метка «N-marta» у заголовка (`JE_UI.calls`);
   - подсветка текущей ячейки или коробки-элемента;
   - «Hisob» — строка на вызов: `show("Madina")`, у элементов — ярлык `p.spam`.
3. **Таблица вызовов** `UI.callTable` (`UI.callNo` · параметр · `UI.got`).
4. **Ошибки как в Chrome** (текст сверить):
   - `forEach(undefined)` → «undefined is not a function»;
   - `forEach("show")`;
   - `forEach(names)`;
   - «names.foreach is not a function»;
   - «spam.forEach is not a function» (у элемента);
   - «Cannot read properties of null (reading 'forEach')».
5. **`textContent = undefined`** — пустой текст (nullable DOMString).
6. **`replaceWith()`, `removeChild`** — как в Уроке 33.
7. **Анонимная функция и `=>` в аргументе** — честно, кадр «(anonymous) ichida».
8. **Случаи для `test/cases.mjs`:**
   - `[…].forEach(show)` — 3 вызова;
   - функция без параметра;
   - параметр с другим именем;
   - `(item, i)`;
   - `forEach(show())` с выводом `undefined`, затем TypeError;
   - `forEach("show")`;
   - `forEach(names)`;
   - `foreach`;
   - NodeList `.forEach(hide)` с `remove` — статичный список;
   - `querySelector(...).forEach` → TypeError;
   - `querySelectorAll("spam").forEach` — пустой, без вызовов;
   - `document.querySelector(".spam").remove()` внутри `forEach` — каждый раз очередной;
   - `spams[0].remove()` внутри — `notOnPage` со второго раза;
   - `li.textContent = undefined`;
   - `forEach` внутри обработчика `click`;
   - `every(addLi)` — один вызов;
   - `map(addLi)` — 3 вызова.

## 6. Что жду от прошлых уроков (сверить при подтверждении)
- **Урок 33:**
  - `OUT` (`tourH1`, имена, `kodiHi`, `spam1–3`, `aliHow`, `hidden4`);
  - `JE_UI.removed`, `notOnPage`;
  - ключи «годятся»: `caseRemove`, `hidden33`, `okRemoveChild`.

  `nobody33` не беру: его условие — «remove внутри функции и никто не ушёл», а у меня это покрыто `noParens34`, `cls34`, `emptyList34`. Если редактор считает текст подходящим, можно вернуть.
- **Не беру из Урока 33:** список «не годятся» 33/03 п. 4.5 — у меня свои `listCmd34`, `noI34`, `firstOnly34`, `wrongOut34`, `byHand34`, `table34`.
- **Урок 32:** `JE_UI.appended`, `detached`.
- **Урок 27:** `clickSeries`, `UI.pickTable`, `UI.clickRow`, `dupBox`, `syntax8`, `name27`, `other8`.
- **Урок 28:** `hintLit`, `C.s8.hints[2]`.
- **Урок 14:** `UI.paramKind`. **Урок 13:** `JE_UI.calls`.

## 7. Допущения, риски, вопросы

**Допущения:**
- **Загадка про NodeList, а не про «весь массив в параметр».** Догадка «весь массив» снялась бы сразу запуском H2, а `h2Guess` выполняет код. Догадка Коди наполовину правдива (NodeList — не массив), ложна только «forEach не сработает». Это и проверяет S2 R1.
- **Анонимная функция, `=>` и индекс не вводятся** (п. 1). Если редактор или координатор решат ввести анонимную функцию, нужен отдельный показ, повторение и своё задание: это 2–3 экрана и выход за 10.
- **В S7 `forEach` обязателен** (`noForEach34`) — иначе урок не проверяет свою тему. В Fill (S4 R1) другие методы засчитываются по результату.

**Риски раскладки 360×640:**
- S3 — 9 строк и страница с кнопкой.
- S6 R3 — красное ниже строки причины.
- S7 «Belgilash» — два поля вокруг печатных строк. С клавиатурой карточки, чек-лист, «Память» и DevTools прячутся.
- Таблица вызовов — до 5 строк.
- Мини-консоли S2 — столбиком.

**Проверить по всему уроку:**
- «ya'ni» — один раз (S1);
- «xato» в речи нет;
- аффикс не клеится к коду («forEach so'zi», «show funksiyasi», «remove buyrug'i»);
- RU на «ты», без рода ученика;
- символов `+ = < > / { } ( ) ;` и квадратных скобок в звучащих строках нет;
- третья ступень ≠ ответ (образцы — `cities` / `addCity`);
- вторые ступени — вопросы.

**Вопросы редактору:**
1. Вторая фраза H2 («Men shunday so'z topdim: forEach.») и зачин разгадки S2 — не повторяют зачины Уроков 31–33.
2. Толкование «forEach, ya'ni «har biri uchun»» — подходит ли как единственное «ya'ni».
3. Слова для вызова: «chaqiruv», метка «N-marta»; `UI.callTable`, `UI.callNo` на трёх языках.
4. `OUT.markAll` («Hammasini belgilash» / «Отметить всех» / “Mark all”) и названия карточек «Jamoa» / «Spam» / «Belgilash» (ru «Команда» / «Спам» / «Отметить», en “Team” / “Spam” / “Mark”).
5. `UI.forEachToo34` — печатная строка после успеха с другим методом.
6. Мост E2: «Vali ismli o'yinchini» и «oxirigacha yuraveradi» — живость.
7. `UI.next` Урока 35: «Qidiruv: find» / «Поиск: find» / “Search: find”.
8. `C.e2.say.then` — как назвать код прошлого урока («O'tgan darsdagi kodingiz»).
