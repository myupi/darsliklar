Агент: методист · Область: Урок 36 JS «Фильтрация: filter» (`lessons/javascript/20q2-poisk-i-filtraciya.jsx`, в `_course.js` n: 20, часть k: 2, тема «filter()»), черновик
Запуск: 07.12.2026 · Версия: черновик v1, до текстов редактора

**На что опирается черновик:**
- мой черновик Урока 35 (выше): функция-проверка, `find`, «Tekshiruv», мост E1;
- Урок 32 — `createElement`, `append`; Урок 33 — карточки, таблица, скрытые проверки;
- Урок 18 — `push`/`pop` меняют массив;
- Урок 17 — `length`;
- Урок 22 — массив объектов.

**Номера уроков:** Урок 35 — find (часть 1); **Урок 36** — этот (часть 2, начинается с H2 `h2Guess`); Урок 37 — «Преобразование массива: map» (n:21).

**Языки и устройства:** как в Уроке 35. Поле кода — S3, S7; поле на странице — карточка S7 «Jamoa».

**Итог:** passed — черновик готов, нужны тексты редактора.

## 1. Паспорт

**Что ученик уже знает:**
- функция-проверка, `find(имя)`, первый и стоп, `undefined`, `if (res)` (Урок 35);
- `push`/`pop` меняют массив (Урок 18);
- `length`, перебор `for`, массив объектов;
- `createElement`, `append` (Урок 32);
- `value`, клик.
- **Урок 34:** если `forEach(имя)` изучен — в S4 вывод списка можно показать через `forEach`; иначе — `for` (основной вариант черновика).

**Не учим:** `map` (Урок 37), цепочки `filter(...).length` в одной строке (засчитываются, но не показываются), `splice`, `some`/`every`.

**Цели — после урока ученик сможет:**
1. Отобрать все подходящие: `let rich = team.filter(isRich);` — новый массив.
2. Объяснить:
   - `filter` не меняет исходный массив — результат надо сохранить в коробку;
   - ничего не подошло — пустой массив `[]` с `length` 0, а не `undefined`.
3. Отличить `find` от `filter`: одна вещь или `undefined` / массив. У массива нет `name` — нужен `rich[0].name` или цикл.
4. Использовать результат: `rich.length`, проверка `rich.length === 0`, вывод на страницу циклом; «убрать» из списка без `pop` — `filter` с `!==`.
5. Найти и починить: результат не сохранён; проверка `=== undefined` для пустого; `rich.name`.
6. Перенести: свой отбор по карточке без образца.

**Затруднения → где в уроке:**
- **«filter ничего не делает» / «filter меняет исходный массив»** (загадка) → H2 → разгадка в S1, запуск 1 → S2 R2 → S6 R1 → E2.
- **`find` вместо `filter`** → S1, запуск 3 → S3 R1 → S5 место 2 → S7 `findOne36`.
- **`undefined` вместо `[]`** → S1, запуск 2 → S6 R2.
- **`rich.name`, `team.length` вместо `rich.length`** → S2 R3 → S3 R3 → S6 R3.
- **Граница «хотя бы 100»** → S3 R2 `edge36` → S7.

**Ситуация и роль:** мост Урока 35 — собрать все подходящие. Лавка показывает дешёвые вещи, команда — богатых игроков, турнир — медалистов. Ученик:
- разбирается, почему `filter` «не сработал»;
- отбирает;
- считает;
- выводит на страницу;
- чинит;
- делает свой отбор.

Коди уверен: «filter оставит в лавке только дешёвые». Увидев, что лавка не изменилась, — «filter ничего не делает».

**Финал:** своя программа S7 (карточка и код).

## 2. Дуга (9 экранов)

| Экран | Тип | Что |
|---|---|---|
| H2 | HOOK | угадай `shop.length` после `shop.filter(cheap);` — 3; загадка «filter ничего не делает?» |
| S1 | показ | filter спрашивает каждого (без остановки), подходящие — в новый массив, исходный цел (разгадка); пусто — `[]`; find против filter (3 запуска) |
| S2 | повторение | что выведет консоль — 3 раунда + близнецы: `length` нового, `length` исходного, `res.name` у массива |
| S3 | сам | Fill, 3 раунда: имя команды (`filter`), условие в `return`, количество (`rich.length`) |
| S4 | показ | filter на страницу (цикл + append), «убрать» без pop (`!==`), сообщение при пустом (3 запуска) |
| S5 | закрепление | «Kuchlilar»: собери отбор и счётчик на странице (сборка, 3 места, скрытая проверка) |
| S6 | перенос | найди и почини (результат не сохранён; `=== undefined` у пустого; `rich.name`) |
| S7 | самостоятельно | свой отбор по карточке («Do'kon» / «Jamoa» / «Medallar»), без образца, скрытая проверка |
| E2 | итог | мост к Уроку 37 «map» |

- **Тройки:**
  - «новый массив, исходный цел»: H2 → S1 → S2 R2 → S6 R1;
  - «find ≠ filter»: S1 → S3 R1 → S5;
  - «[] вместо undefined»: S1 → S6 R2;
  - «результат — массив»: S2 R3 → S3 R3 → S6 R3;
  - перенос — S7.
- **Разгадка** — S1, запуск 1.

## 3. Карточки экранов

### Общее
Как в Уроке 35.
- **«Tekshiruv» у filter:** проверяются **все** строки (нет «so'ralmadi»); строки с `true` — «olindi», элемент копией перелетает в **новую** коробку-массив (ячейки растут по одной); исходный массив не меняется (рамка «o'zgarmadi» после строки).
- **Пустой результат** — коробка `[]` с «length: 0» (не пустая коробка `undefined`).
- **Голос:** «bo'sh massiv» словами, квадратных скобок в речи нет.

### H2 · HOOK «Лавка не изменилась?» (`h2Guess`; мини-консоли)

**Код:**
```
let shop = [
  { name: "olma", price: 5 },
  { name: "qalqon", price: 80 },
  { name: "kalit", price: 30 }
];
function cheap(item) {
  return item.price < 50;
}
shop.filter(cheap);
console.log(shop.length);
```

| № | Мини-консоль | Ключ |
|---|---|---|
| 0 | `3` | **верный, a = 0** |
| 1 | `2` | `cut` |
| 2 | `1` | `one` |
| 3 | красная строка | `err` |

**Ход:** `say[0]`, выбор → `right` / `wrong` → запуск (таблица: все три строки проверены, olma и kalit «olindi», но новый массив никуда не сохранён — коробки нет, пунктирная «natija» гаснет) → `say[1]`, `askDone`.

**Реплики (черновик):**
- `say[0]` (первая фраза — вопрос моста E1 Урока 35):
  - uz «Mos kelganlarning hammasini qanday yig'ib olamiz? O'tgan dars shu savol bilan tugagandi. Lavkada faqat arzon narsalar qolsin, dedim — va filter yozdim. Endi lavkada nechta narsa bor? Taxmin qiling!»
  - ru «Как собрать все подходящие? Этим вопросом закончился прошлый урок. Я решил: пусть в лавке останутся только дешёвые вещи — и написал filter. Сколько теперь вещей в лавке? Угадай!»
  - en “How do we collect all the ones that match? That’s where we stopped last time. I wanted only the cheap things left in the shop, so I wrote filter. How many things are in the shop now? Take a guess!”
- `right`: «Topdingiz: hamon uchta.» / «Верно: по-прежнему три.» / “Right: still three.”
- `wrong`: «Lavkada hamon uchta narsa.» / «В лавке всё ещё три вещи.» / “The shop still has three things.”
- `say[1]` (неверный вывод):
  - uz «Uchta! Lavka o'zgarmadi. Demak, filter hech narsa qilmas ekan — bekorga yozibman.»
  - ru «Три! Лавка не изменилась. Значит, filter ничего не делает — зря я его написал.»
  - en “Three! The shop didn’t change. So filter does nothing; I wrote it for nothing.”
- `askDone`: «Topishmoq: filter hech narsa qilmaydimi?» / «Загадка: filter ничего не делает?» / “Riddle: does filter do nothing?”

**Почему не врёт:** `filter` не меняет `shop`; результат строки 9 никуда не сохранён.

**Журнал:** `hook-guess`.

### S1 · SHOW «Новый массив» (RunShow, 3 запуска, `useShowHelp`)

**Запуск 1 — разгадка:** `let arzon = shop.filter(cheap); console.log(arzon.length); console.log(shop.length);`
- таблица: qalqon false, olma и kalit «olindi» — ячейки растут в новой коробке `arzon`;
- `shop` — рамка «o'zgarmadi»;
- консоль `2`, `3`.

`C.s1.riddle` (смысл): «Вот оно что! filter работал: спросил каждую вещь и сложил подходящие в новый массив. А лавку он не трогает — новый массив я просто никуда не сохранил.»

**Запуск 2 — ничего не подошло:** `free` (цена равна нулю) → все false, `let tekin = shop.filter(free);` → консоль `[]`, `0`. Речь: «Никто не подошёл — пустой массив, длина ноль. find в таком случае давал undefined.»

**Запуск 3 — find и filter рядом:** `let a = shop.find(cheap); let b = shop.filter(cheap); console.log(a.name); console.log(b.name); console.log(b[0].name);` → `olma`, `undefined`, `olma`.
- таблица find: стоп на olma, kalit «so'ralmadi»; таблица filter — все строки;
- речь: «find — одна вещь. filter — массив, даже если подошла одна. У массива нет name — сначала индекс.»

**Помощь 1-2-3:**
1. «Сравни коробки shop и arzon в «Памяти».»
2. «filter спрашивает каждую вещь и складывает подходящие в новый массив. Старый не меняется, поэтому результат надо положить в коробку.»
3. «В жизни: выбираешь из корзины спелые яблоки в новую миску. Корзина — какой была, а спелые — в миске.»

**Журнал:** нет.

### S2 · PREDICT «Что выведет консоль?» (мини-консоли + близнецы)

**R1** — `team` из 4 игроков, `isRich` (`coins >= 100`), подходят двое; `let rich = team.filter(isRich); console.log(rich.length);`
- Варианты: `2` ✓ / `1` (`findLike`) / `4` (`all`) / `true` (`ans`).
- Реакции:
  - `findLike` — «одна — это find; filter берёт всех с true»;
  - `all` — «четыре — вся команда; подошли не все»;
  - `ans` — «filter отдаёт массив, а не ответ функции».
- `twin`: подходят трое.

**R2** — то же, `console.log(team.length);`
- Варианты: `4` ✓ / `2` (`cut`) / `0` (`zero`) / красная (`err`).
- `cut`: «team filter не трогает — в нём по-прежнему все».
- `twin`: `console.log(shop.length)` после `shop.filter(free)`.

**R3** — `let b = shop.filter(cheap); console.log(b.name);`
- Варианты: `undefined` ✓ / `olma` (`findLike`) / красная (`err`) / `olma, kalit` (`names`).
- Реакции:
  - `findLike` — «имя было бы у find; у массива нет name»;
  - `err` — «Красного нет: у массива просто нет такого свойства — undefined»;
  - `names` — «filter не собирает имена — он отдаёт вещи целиком».
- `twin`: `console.log(b[1].name)` → `kalit`.

**`ok`:** «Теперь ты знаешь, что отдаёт filter!»

**Журнал:** `predict-filter`.

### S3 · LEVEL-1 «Богатые игроки» (Fill, 3 раунда; прогоны, таблица)

**R1 — имя команды.**
```
function isRich(p) { return p.coins >= 100; }
let rich = team.¤(isRich);
console.log(rich.length);
```
- `goal`: «Kerak: boy o'yinchilarning hammasi — konsolda ularning soni». `ask`: «Впиши команду, которая отбирает всех подходящих».
- **Успех:** вывод `2` (видимый), скрытые команды — 3 и 0.
- **Причины:**
  1. `empty`;
  2. `CYR_JS`;
  3. `(`, `)`, `.` → `whole36`;
  4. `find` → `findOne36`: «find отдал одного игрока — у него нет length, вышло undefined. Нужны все»;
  5. регистр (`Filter`) → `caseF` (красное «is not a function»);
  6. `forEach` → `forEachUndef`: «forEach ничего не отдаёт — undefined, и length у него не прочитать — красное» (если Урок 34 forEach ввёл; иначе — `noMethod36`);
  7. `push`, `pop`, `shift` → `arrCmd36`: «Эта команда меняет массив, а не отбирает»;
  8. «is not a function» → `noMethod36`;
  9. `table36`;
  10. `other`.
- **Подсказки:**
  1. «find давал одного. Какая команда даёт всех?»
  2. «Как называется команда, которая отбирает подходящих в новый массив?»
  3. Образец: `let fresh = fruits.filter(isRipe);`.

**R2 — условие.**
```
function isRich(p) { return ¤; }
let rich = team.filter(isRich);
console.log(rich.length);
```
- `goal`: «Kerak: rich ichida kamida 100 tangasi bor o'yinchilar».
- **Прогоны:** скрытые — игрок ровно со 100; никого.
- **Успех:** засчитываются `p.coins >= 100`, `100 <= p.coins`, `p.coins > 99`.
- **Причины:**
  1. `empty`;
  2. `CYR_JS`;
  3. `whole35` (общий: `return`, `{`);
  4. одиночное `=` → `assign36`: «Один знак равно: у всех стало сто монет — и подошли все. А team испорчен»;
  5. `gtEq`;
  6. `coins` без `p.` → `noItem36` (красное «coins is not defined»);
  7. `team.` → `arrName`;
  8. `p >=` / `p >` с числом → `wholeObj36`: «p — игрок целиком, а не число монет»;
  9. `p.coins > 100` (не прошёл ровно 100) → `edge36`: «Ровно сто — тоже «хотя бы сто»»;
  10. `table36`;
  11. `hidden36`;
  12. `other`.
- **Подсказки:**
  1. «О чём спросить одного игрока?»
  2. «Где у игрока монеты? Какой знак значит «хотя бы»?»
  3. Образец: `return h.power >= 50;`.

**R3 — количество.**
```
let rich = team.filter(isRich);
console.log(¤);
```
- `goal`: «Kerak: konsolda boylarning soni».
- **Успех:** вывод = число подходящих (видимый и скрытый).
- **Причины:**
  1. `empty`;
  2. `CYR_JS`;
  3. `team.length` → `origLen`: «Это вся команда — team не изменился»;
  4. ровно `rich` → `wholeArr`: «Вышел массив целиком, а нужно число»;
  5. `length` без `rich.` → `noArr36`: «length — у массива: rich, точка, length»;
  6. `rich.lenght` и пр. → `typo2` (Урок 20);
  7. `rich.length()` → `call` (Урок 20);
  8. `rich.name` → `noName36`: «У массива нет name — undefined»;
  9. `table36`;
  10. `other`.
- **Подсказки:**
  1. «Где лежат отобранные игроки?»
  2. «Как узнать, сколько элементов в массиве?»
  3. Образец: `console.log(fresh.length);`.
- **После R3:** `ok`: «Отобрал всех и посчитал!»

**Журнал:** `fill-filter`.

### S4 · SHOW «Что делать с отобранными» (RunShow, 3 запуска)

**Запуск 1 — на страницу** (страница `ul#list` пустая):
```
let arzon = shop.filter(cheap);
for (let i = 0; i < arzon.length; i++) {
  let li = document.createElement("li");
  li.textContent = arzon[i].name;
  list.append(li);
}
```
→ olma, kalit появляются (вид Урока 32). Если Урок 34 ввёл `forEach(имя)` — вариант `arzon.forEach(addItem)` (решение при подтверждении).

**Запуск 2 — «убрать» без pop:** `function notVali(p) { return p.name !== "Vali"; } let qolgan = team.filter(notVali);` → `qolgan` без Vali, `team` цел. Речь: «Ушёл из нового списка — но команда не тронута.»

**Запуск 3 — пусто:** `let tekin = shop.filter(free); if (tekin.length === 0) { hint.textContent = "Tekin narsa yo'q"; }` → сообщение на странице.

**Помощь 1-2-3:**
1. «Где появились вещи и что стало с team?»
2. «Отобранные лежат в новом массиве: их можно вывести циклом, посчитать, проверить на пустоту.»
3. «В жизни: из списка класса выписал тех, кто идёт в поход, — список класса остался целым.»

**Журнал:** нет.

### S5 · LEVEL-2 «Kuchlilar» (сборка `BuildTokens`, 3 места; скрытая проверка)

**Страница:** `p#count`.

**Код:**
```
1 let heroes = [{ name: "Kodi", power: 70 }, { name: "Robo", power: 30 }, { name: "Zor", power: 90 }];
2 function isStrong(h) {
3   return ▢;
4 }
5 let strong = heroes.▢(isStrong);
6 document.querySelector("#count").textContent = ▢ + " ta kuchli qahramon";
```
- `goal`: «Kerak: sahifada kuchi 50 dan katta qahramonlar soni». `ask`: «Собери отбор и счётчик».
- **Кусочки:**
  - место 1 `h.power > 50` (лишние `h.power = 50`, `power > 50`, `heroes.power > 50`);
  - место 2 `filter` (лишние `find`, `push`);
  - место 3 `strong.length` (лишние `heroes.length`, `strong.name`).
- **Ответ:** `h.power > 50` · `filter` · `strong.length` → «2 ta kuchli qahramon»; скрытая — 4 героя, сильных 1.

**Промахи:**

| Место | Кусочек | Ключ | Смысл |
|---|---|---|---|
| 1 | `h.power = 50` | `assign36` | «Один знак равно: у всех станет 50 — и подойдут все» |
| 1 | `power > 50` | `noItem36` | «power без h — такой коробки нет — красное» |
| 1 | `heroes.power > 50` | `arrName` | «heroes — все герои, у них нет power. Смотри на одного — h» |
| 2 | `find` | `findOne36` | «find даст одного героя — у него нет length» |
| 2 | `push` | `arrCmd36` | «push добавит функцию в героев, а не отберёт» |
| 3 | `heroes.length` | `origLen` | «Это все герои — heroes не изменился» |
| 3 | `strong.name` | `noName36` | «У массива нет name — на странице будет undefined» |

Второй промах → `hints[1]`, третий → `hints[2]`, четвёртый → `hintLit`.

**Подсказки:**
1. «Что спросить у героя, какой командой отобрать и что посчитать?»
2. «Где у героя сила? Какая команда отбирает всех? Как узнать число элементов?»
3. Образец: `return c.speed > 100;` / `cars.filter(isFast)` / `fast.length`.

**После:** `ok`: «Сильные отобраны и посчитаны!»

**Журнал:** `build-filter`: `missesByPlace[3]`, `firstTry`, `depth`.

### S6 · CHECK «Найди и почини» (FixLine, 3 раунда)

**R1 — результат не сохранён (красное).**
```
1 function isRich(p) { return p.coins >= 100; }
2 team.filter(isRich);
3 console.log(rich.length);
```
- Красное «rich is not defined» на строке 3. `goal`: «Kerak: boylarning soni».
- **Исправления строки 2:**
  - верное: `let rich = team.filter(isRich);`;
  - `let rich = team;` → `fixNo.all`: «Это вся команда — 4»;
  - `let rich = team.find(isRich);` → `fixNo.find`: «Один игрок — length у него нет».
- Строка 3 → `msgOk3`: «Здесь красное, но rich должен был появиться выше.»
- `why`: «filter отдаёт новый массив — его нужно положить в коробку. Сам team он не меняет.»

**R2 — пусто ≠ undefined (тихо).**
```
1 let rich = team.filter(isRich);
2 if (rich === undefined) {
3   console.log("Boy o'yinchi yo'q");
4 }
```
- В команде богатых нет — консоль молчит. `goal`: «Kerak: boy yo'q bo'lsa — xabar».
- **Исправления строки 2:**
  - верное: `if (rich.length === 0) {`;
  - `if (rich === null) {` → `fixNo.null`;
  - `if (rich.length === undefined) {` → `fixNo.lenUndef`: «У пустого массива длина — ноль, а не undefined».
- `why`: «filter никогда не отдаёт undefined: никто не подошёл — пустой массив, длина ноль.»

**R3 — имя у массива (тихо, undefined).**
- Строка 2: `console.log(rich.name);`. `goal`: «Kerak: birinchi boy o'yinchining ismi».
- **Исправления строки 2:**
  - верное: `console.log(rich[0].name);`;
  - `console.log(team[0].name);` → `fixNo.team`: «Это первый в команде — он не богатый»;
  - `console.log(rich[1].name);` → `fixNo.idx1`: «Индексы с нуля — это второй богатый».

**Подсказки:**

| Раунд | hint1 | hint2 |
|---|---|---|
| R1 | «Где появилась коробка rich?» | «Куда положить то, что отдал filter?» |
| R2 | «Что отдаёт filter, когда никто не подошёл?» | «Как спросить, что массив пустой?» |
| R3 | «rich — одна вещь или массив?» | «Как достать первый элемент массива?» |

**Сверено:** исходы разные (красное / молчание / `undefined`).

`ok`: «Все три отбора работают!»

**Журнал:** `fix-filter`.

### S7 · TRANSFER «Свой отбор» (OwnFn; два поля; образца нет до третьей ступени)

**Карточки (предложение):**

| Карточка | Данные | Что нужно | Вывод (печатный) |
|---|---|---|---|
| «Do'kon» | `shop` (6 вещей), `let coins = 40;` | все вещи, на которые хватит монет | список `#list` циклом; пусто — «Hech narsa yo'q» |
| «Jamoa» | `team`, поле `#name`, кнопка «Chiqarish» | все, кроме игрока с напечатанным именем | список оставшихся |
| «Medallar» | `players` {name, score} | все, у кого хотя бы 100 очков | список; пусто — «Hali medal yo'q» |

**Поля:** ¤1 — функция-проверка; ¤2 — строка `let res = …;`. Печатный вывод — цикл по `res` и проверка `res.length === 0`.

**Условия «готово»:**
- ☐ функция-проверка с return;
- ☐ отбор через filter;
- ☐ на странице ровно те, что на карточке, исходный массив не изменился;
- ☐ и при второй проверке тоже.

**Проверка:**
- видимая — данные карточки;
- «Jamoa» — серия: «Vali» → без Vali; «Kodi» → все на месте;
- скрытая:
  - «Do'kon» — `coins = 100`;
  - «Medallar» — ровно 100 и никого;
  - «Jamoa» — другое имя.

**Успех:** ошибок нет, вывод во всех прогонах как ожидается, в ¤2 есть `.filter(`, исходный массив цел.

**Причины по порядку:**
- *До запуска:*
  1. `empty1` / `empty2`;
  2. `CYR_JS`;
  3. в ¤2 `.find(` → `findOne36b`: «find найдёт одного, а на карточке — все подходящие: filter»;
  4. в ¤2 нет `.filter(` → `noFilter`: «В этом уроке отбираем так: массив, точка, filter и функция-проверка»;
  5. `push`, `pop`, `shift` в полях → `arrCmd36`;
  6. нет `return` → `noReturn35` (ссылкой, если текст общий).
- *При запуске:* `syntax8` → `name27` → TypeError (`notFn`, `parens`) → `other8`.
- *После видимой:*
  7. исходный массив изменился → `assign36b`: «Твой отбор испортил исходный массив — один знак равно записывает»;
  8. отобраны все → `allIn`: «Подошли все — функция всем отвечает true»;
  9. пусто, а подходящие есть → `noneIn`;
  10. «Jamoa»: ушли все, кроме напечатанного (`===` вместо `!==`) → `flipJamoa`: «Остался только напечатанный — а он как раз должен уйти. Нужно «не равно»»;
  11. `table36`.
- *Скрытая:*
  12. число / имя руками → `byHand36`;
  13. граница 100 → `edge36`;
  14. `hidden36`;
  15. `other8`.

**Подсказки:**
1. «Кто должен попасть в новый массив — что спросить у одного?»
2. «Что функция возвращает? Какой командой отобрать и куда положить?»
3. Образец другой карточки.

**После успеха:** `ok`: «Твой отбор берёт ровно тех, кто нужен!»; `store.j20bProg = { card, code }`.

**Журнал:** `own-filter`: `card`, `code`, `firstTry`, `depth`, `hiddenFail`.

### E2 · ACHIEVEMENT

**Видно:** программа ученика из `j20bProg` (запасная — «Medallar» Коди, `ownKodi`).

**Плашки:**

| Плашка | Цвет | Текст (смысл) |
|---|---|---|
| `filter` | `#7C3AED` | «team.filter(isRich) — все с ответом true, в новом массиве» |
| `same` | `#FA4F28` | «исходный массив не меняется — результат клади в коробку» |
| `empty` | `#0FA38E` | «никто не подошёл — пустой массив, length 0» |
| `vs` | `#B45309` | «find — одна вещь или undefined; filter — массив: rich[0].name, rich.length» |

**Речь:** `riddle` → плашки → `own` → мост.
- `riddle`: «Я решил, что filter ничего не делает. А он сложил подходящие в новый массив — я его просто никуда не сохранил.»
- **Мост E2 → Урок 37** (без номера урока и без слова map):
  - uz «filter mos kelganlarni tanladi, lekin ularning o'zi o'zgarmadi. Agar har bir narsadan yangi narsa kerak bo'lsa-chi? Masalan, faqat ismlar ro'yxati yoki har bir narx ikki baravar. Massivdan yangi ma'lumotni qanday olamiz? Keyingi darsda ko'ramiz!»
  - ru «filter отобрал подходящие, но сами они не изменились. А если из каждой вещи нужно что-то новое? Например, только список имён или каждая цена вдвое больше. Как получить из массива новые данные? Посмотрим в следующем уроке!»
  - en “filter picked the matching ones, but they themselves didn’t change. What if we need something new from each item? Like just a list of names, or every price doubled. How do we get new data out of an array? We’ll see in the next lesson!”

**Внизу:** `UI.nextLesson` + `UI.next` — предложение: uz «Massivdan yangi massiv: map» / ru «Преобразование массива: map» / en “Transforming an array: map”. Окончательное uz — за редактором и методистом Урока 37; META Урока 37 должна ему равняться.

**META (предложение):** uz «36-dars. Saralab olamiz: filter» / ru «Урок 36. Фильтрация: filter» / en “Lesson 36. Filtering: filter”.
- Почему не «Saralash»: это слово часто значит и «сортировка» (sort) — будущая путаница.
- «Saralab olish» — «отобрать подходящие» — точнее.
- Альтернатива — «Filtrlash: filter». Решение — за редактором.

## 4. Итоговые данные (payload)
- `solved` по S2, S3, S5, S6, S7 (сам / с помощью / не сделал), попытки, причины, `litUsed`;
- H2 — `hook-guess`;
- S7 — `hiddenFail`, `ownFilter` { `card`, `code` };
- `artifact: { type: 'js-filter', code }`;
- `store.j20bProg = { card, code }` — при успехе S7;
- `j20Prog` не читается.

## 5. Движок и экраны

**Основа:** движок Урока 35 (find, «Tekshiruv»). Сборка — `tools/js20b/` (предложение).

**Нужно:**
1. **`Array.prototype.filter(fn)`:**
   - вызывает `fn` для каждого элемента без остановки;
   - отдаёт **новый** массив подходящих (те же объекты);
   - исходный не меняется;
   - ничего — `[]`.
2. **«Tekshiruv» для filter:** все строки, «olindi»; перелёт копии в новую коробку; рамка «o'zgarmadi» у исходного; результат без коробки (H2) — пунктирная «natija» гаснет.
3. **«Память»:** пустой массив — «length: 0».
4. **Консоль:** `[]`, массив объектов — вид Урока 22.
5. **Ошибки:**
   - `team.Filter` → «team.Filter is not a function»;
   - `rich.length` при `forEach` → «Cannot read properties of undefined (reading 'length')»;
   - `rich` не объявлен → ReferenceError.
6. **`push(isRich)`** — функция в массиве, ответ — новая длина (честно).
7. **Случаи для `test/cases.mjs`:**
   - filter 0 / 1 / все;
   - исходный цел;
   - `!==`;
   - одиночное `=` портит исходный;
   - `rich.name` → `undefined`;
   - `rich[0].name`;
   - `rich === undefined` для `[]` → `false`;
   - filter + цикл + append;
   - filter в обработчике с `value`.

**Раскладка 360×640 — риски:**
- две коробки-массива в «Памяти» (исходный и новый) — ячейки в строку, у исходного «o'zgarmadi» мелко;
- S1, запуск 3 — две таблицы: показывать по очереди, не рядом;
- S7 — список на странице + код.

## 6. Что жду от предыдущих уроков
- **Урок 35:** мост E1 — первая фраза H2 (дословно выше); функция-проверка, «Tekshiruv», «so'ralmadi», ключи 35 (список «годятся» в черновике 35).
- **Урок 34:** `forEach(имя)` — если введён, S4 запуск 1 и `forEachUndef` в S3 R1 опираются на него; если нет — `for` и `noMethod36`.
- **Урок 32:** `createElement`, `append` (S4, S7).
- **Урок 20:** `typo2`, `call`.

**Что передаю Уроку 37 «map»:**
- **Известно:** функция-проверка; find (один / undefined); filter (новый массив, исходный цел, `[]`); результат кладут в коробку.
- **Не учили:** функцию, которая возвращает не `true`/`false`, а новое значение для каждого элемента — это и есть map. Возврат значения из функции знаком по Уроку 15.
- **Ключи, которые годятся:** `arrName`, `wholeObj36`, `noItem36`, `parens`, `quoted`, `notFn`, `origLen`, `noArr36`.
- **Не годятся:** `findOne36*`, `noFilter`, `allIn`, `noneIn`, `flipJamoa`, `edge36`, `table36`, `hidden36`, `byHand36`.
- **Мост E2** — дословно выше.
- **Payload:** `store.j20bProg`.

## 7. Допущения и вопросы редактору

**Допущения:**
- **Загадка** «filter ничего не делает» растёт из H2 (результат не сохранён) и снимается в S1, запуск 1. Попутно она снимает и вторую ошибку — «filter меняет исходный массив» (вариант `cut`).
- **Вывод на страницу** — циклом `for` (Урок 20); `forEach` — если Урок 34 его ввёл.
- **«Убрать без pop»** (`!==`) — показ S4 и карточка «Jamoa»: частый настоящий приём, опирается только на известное.
- **9 экранов.**

**Вопросы редактору:**
1. **META:** «Saralab olamiz: filter» или «Filtrlash: filter» (у «saralash» есть смысл «сортировка»)?
2. **«olindi»** в таблице для отобранных; «yangi massiv»; «o'zgarmadi» у исходного — естественно?
3. **«bo'sh massiv», «uzunligi nol»** в речи.
4. **Тексты `OUT`:** «Kuchlilar», «ta kuchli qahramon», «Tekin narsa yo'q», «Hech narsa yo'q», «Hali medal yo'q», «Chiqarish», «Boy o'yinchi yo'q» — на трёх языках.
5. **Мост E2** к map и `UI.next` «Massivdan yangi massiv: map» — естественно, без слова map в голосе?
6. **H2** `say[0]` — первая фраза = мост E1 Урока 35 (сверить после текстов 35).

---

# Поправки методиста к черновику по черновику Урока 34 (07.12.2026; заменяют указанные места выше)

## Урок 36 — правки

### П9. «Что ученик уже знает», пункт про Урок 34
`forEach(имя)` изучен: элемент в параметре, `forEach` ничего не отдаёт. Анонимная функция, `=>` и индекс не изучены, засчитываются по результату.

### П10. S3 R1
Причина `forEachUndef` остаётся без запасного варианта: «forEach ничего не отдаёт — undefined, и length у него не прочитать — красное». Оговорку «иначе — `noMethod36`» убрать.

### П11. S4, запуск 1 — вывод на страницу через `forEach` (основной вариант)
```
let arzon = shop.filter(cheap);
function addItem(item) {
  let li = document.createElement("li");
  li.textContent = item.name;
  list.append(li);
}
arzon.forEach(addItem);
```
Речь (смысл): «filter отобрал, forEach выводит каждого — без счётчика.» Вариант с `for` убрать.

### П12. S7 — печатный вывод
Во всех карточках цикл по `res` пишется через `res.forEach(addItem)` с печатной функцией `addItem`. Проверка пустого остаётся: `if (res.length === 0)`. Поля ученика — без изменений.

### П13. Раздел 6 «Что жду от Урока 34»
Закрыт: Урок 34 ввёл `forEach(имя)`. S4, запуск 1, S7 и `forEachUndef` опираются на него.
