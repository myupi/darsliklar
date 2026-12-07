Агент: методист · Область: Урок 35 JS «Поиск: find» (`lessons/javascript/20q1-poisk-i-filtraciya.jsx`, в `_course.js` n: 20, часть k: 1, тема «find()»), черновик
Запуск: 07.12.2026 · Версия: черновик v1, до текстов редактора

**На что опирается черновик:**
- `urok-33/03` п. 4.5 — что знает ученик к Уроку 34 и что передаётся дальше.
- `urok-15` — `return` и «javob». В Уроке 15 **не учили** функцию, которая отдаёт `true`/`false`, — здесь это новое.
- `urok-12` — серое «so'ralmadi» у непроверенной стороны; в речи `>=` — «kamida».
- Урок 22 — массив объектов, `bag[i].name`.
- Урок 27 — функцию отдают по имени, без скобок.
- Урок 28 — `value`, серия ввода.
- Урок 33 — карточки, таблица `UI.pickTable`, скрытые проверки.
- **Урок 34 «forEach»** — черновика нет; оба случая разобраны в п. 1 и 6.

**Номера уроков** — сквозные: Урок 15 — return; Урок 22 — массив объектов; Урок 27 — клик; Урок 28 — value; Урок 33 — remove; Урок 34 — forEach; **Урок 35** — этот (часть 1 урока n:20); Урок 36 — filter (часть 2).

**Языки и устройства:** uz/ru/en; в приоритете телефон 360×640, затем телефон с клавиатурой. Поле кода — в S3 и S7, поле на странице — в S5 и в карточке S7 «Do'stlar».

**Итог:** passed — черновик готов, нужны тексты редактора.

## 1. Паспорт

**Что ученик уже знает:**
- массивы, индексы, `length`, перебор `for`, массив объектов `bag[i].name` (Уроки 16–22);
- функцию с параметром и `return` (Уроки 14–15): вызов превращается в ответ функции — «javob»;
- сравнения дают `true`/`false`; `if`/`else`; `&&`, `||`; «true kabi» (Уроки 8–12);
- функцию отдают по имени, без скобок: `addEventListener("click", имя)` (Урок 27); `value` (Урок 28);
- DOM: `querySelector`, `textContent`, `createElement`, `append`, `remove` (Уроки 23–33).
- **Урок 34 — оба случая:**
  - **(а) как намечено в 33/03:** `arr.forEach(имя)` с именованной функцией — функция вызывается для каждого элемента, элемент приходит в параметр. Тогда S1 — повторение этой мысли («find тоже зовёт функцию для каждого»);
  - **(б) если Урок 34 ввёл анонимную функцию или `=>`:** в уроке остаётся именованная функция-проверка (её проще читать в таблице). Анонимная и стрелка засчитываются по результату в S3 R2 и S7. Одна фраза S1 `say` меняется: «find, как forEach, вызывает функцию для каждого».

  S1 в любом случае показывает, как элемент приходит в параметр (столбец `item` в таблице), поэтому урок не рушится, если в Уроке 34 параметр подан иначе.

**Чего не знает, здесь не учим:**
- `filter` — Урок 36;
- `findIndex`, `some`, `every`, `includes`, `indexOf` — не называем, движок честный;
- `break` в цикле — не учим. Поэтому самодельный поиск `for` + `if` находит **последнего** подходящего (S4) — это довод в пользу `find`;
- ссылочная природа найденного объекта (поменял `res.price` — поменялось в массиве) — не учим.

**Цели — после урока ученик сможет:**
1. Написать функцию-проверку: `return item.name === "kalit";` — функция отвечает `true` или `false`.
2. Найти элемент: `let res = bag.find(isKey);`. Объясняет:
   - функцию отдают по имени, без скобок;
   - `find` спрашивает функцию про каждый элемент по порядку и останавливается на первом ответе `true`;
   - отдаёт сам элемент (объект), а не `true`.
3. Объяснить, что без подходящего `find` отдаёт `undefined`, и проверить это: `if (res) … else …`.
4. Найти и починить: нет `return`; функция со скобками в `find(...)`; чтение `res.name`, когда ничего не нашлось.
5. Перенести: свой поиск по карточке (магазин, соревнование, друг по имени из поля) без образца.

**Затруднения → где в уроке:**
- **«find смотрит только первый элемент»** (загадка) → H2 → разгадка в S1, запуск 2 → S2 R1 → S4 → E1.
- **«find отдаёт true»** (ответ функции вместо элемента) → H2 вариант `ans` → S2 R2 → S3 R3 `isTrue`.
- **Функция-проверка без `return` / с одним «=» / без `item.`** → S1, запуск 1 → S3 R1 → S6 R1 → S7.
- **Скобки после имени функции** → S3 R2 `parens` → S5 место 2 → S6 R2.
- **`undefined` и чтение его свойства** → S1, запуск 3 → S2 R3 → S3 R3 → S6 R3.
- **Сравнение целого объекта с текстом** (`item === "kalit"`) → S3 R1 `wholeObj` → S5 место 1.

**Ситуация и роль:** мост Урока 34 — найти один нужный элемент среди многих. Игра Коди «Kodi Run»: в лавке много вещей, в команде много игроков. Ученик — программист игры:
- находит в сумке ключ;
- находит первую вещь, на которую хватит монет;
- делает вход по имени;
- чинит три поиска;
- пишет свой поиск.

Коди уверен:
- сначала: `find` сразу даст все дешёвые вещи;
- увидев одну вещь — «find смотрит только первую вещь».

**Финал (payload):** своя программа S7 — карточка и код (текстом, в голос не идёт); по каждому заданию — сам / с помощью / не сделал.

## 2. Дуга (9 экранов)

| Экран | Тип | Что |
|---|---|---|
| H2 | HOOK | угадай вывод `shop.find(cheap)` (`h2Guess`): одна вещь — «olma»; загадка «find смотрит только первую вещь?» |
| S1 | показ | функция-проверка отвечает true/false; `find` спрашивает по одному и останавливается на первом true (разгадка); ничего нет — `undefined` (3 запуска) |
| S2 | повторение | что выведет консоль — 3 раунда + близнецы: первый подходящий не на нулевом месте, `find` отдаёт объект, `undefined` |
| S3 | сам | Fill, 3 раунда: условие в `return`, имя функции в `find(...)`, проверка `if (¤)` |
| S4 | показ | `find` против самодельного `for`: `for` находит последнего, `find` — первого и останавливается; `find` в массиве чисел (3 запуска) |
| S5 | закрепление | «Kirish»: собери вход по имени из поля (сборка, 2 места, серия ввода и нажатий, скрытое имя) |
| S6 | перенос | найди и почини (FixLine, 3 раунда: нет return; скобки у функции; чтение свойства у undefined) |
| S7 | самостоятельно | свой поиск по карточке («Do'kon» / «Musobaqa» / «Do'stlar»), без образца, условия «готово», скрытая проверка |
| E1 | итог | вывод части + мост к Уроку 36 |

- **Тройки:**
  - «функция-проверка»: S1 → S3 R1 → S5 → S6 R1, перенос — S7;
  - «первый и стоп»: H2 → S1 → S2 R1 → S4;
  - «имя без скобок»: S3 R2 → S5 → S6 R2;
  - «undefined»: S1 → S2 R3 → S3 R3 → S6 R3, перенос — S7.
- **Типы заданий:** угадайка → показ → выбор мини-консоли → Fill → показ → сборка → Debug & Fix → своя работа. Соседние задания одного типа не повторяются.
- **Разгадка** — в S1, запуск 2. PREDICT идёт после показа, потому что функция-проверка с ответом `true`/`false` — новое понятие, предсказывать до показа нельзя.

## 3. Карточки экранов

### Общее

**Раскладка:**
- вкладки `index.html` · `script.js`;
- справа Konsol и «Память»; «Hisob» под кодом;
- окно Chrome со страницей — только в S5 и S7 (кроме «Musobaqa» — там консоль);
- Hodisalar — только в S5 и S7 «Do'stlar».

**Новое на экране — «Tekshiruv» (таблица проверки):**
- строка на каждый элемент: № · элемент (имя) · javob (`true` / `false` / `undefined`) · итог;
- у `find`: первая строка с `true` — зелёная «topildi», строки ниже — серые «so'ralmadi» (вид Урока 12);
- ячейка массива в «Памяти» горит на своей строке; кадр «cheap ichida» с коробкой `item` — на первых двух элементах, дальше строки идут быстро (без кадра), как сжатая трасса Урока 19;
- после `find` коробка `res` получает объект (перелёт из ячейки) или `undefined`.

**«Hisob»** на строке `return`: `item.price < 50 → 5 < 50 → true`.

**Голос:**
- символов нет: `<` — «kichik», `>=` — «kamida», `===` — «teng», `!==` — «teng emas»;
- `find`, `return`, `true`, `undefined` — как написаны;
- напечатанное учеником не звучит.

**Строки в коде** (имена вещей и игроков) — из `OUT`, на языке урока. Имена: Madina / Маша / Mia, Vali / Ваня / Ben, Sardor / Саша / Sam.

**Раунды:** `lad.clear()`, `zwN`. **Сброс:** каждый запуск — с файла.

**Поля:**
- успех до причин, успех — по выводу и странице после запуска (серии);
- `v` — после trim; `;` в конце срезается; «умные» кавычки — как обычные; одинарные кавычки — как двойные;
- `CYR_JS`.

### H2 · HOOK «Одна вещь?» (`h2Guess({ trace: true, calc: true, name: 'H2', key: 'h2' })`; варианты — мини-консоли)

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
let res = shop.find(cheap);
console.log(res.name);
```

| № | Мини-консоль | Ключ |
|---|---|---|
| 0 | `olma` | **верный, a = 0** |
| 1 | `olma` / `kalit` (две строки) | `all` |
| 2 | `true` | `ans` |
| 3 | `undefined` | `none` |

**Ход:** `say[0]`, выбор → `right` / `wrong` → запуск (таблица: olma — true, «topildi»; qalqon, kalit — «so'ralmadi») → `say[1]`, `askDone`.

**Реплики (черновик):**
- `say[0]`: первая фраза — **вопрос моста E2 Урока 34 дословно** (заготовка; смысл: «как найти один нужный элемент среди многих?»), затем:
  - uz «Lavkada arzon narsalar kerak. Men find bilan yozdim: tekshiruvchi funksiya narx ellikdan kichikmi, deb so'raydi. Konsolda nima chiqadi? Taxmin qiling!»
  - ru «Мне нужны дешёвые вещи из лавки. Я написал find: функция-проверка спрашивает, меньше ли цена пятидесяти. Что выведет консоль? Угадай!»
  - en “I need the cheap things from the shop. I wrote find: a check function asks whether the price is less than fifty. What will the console show? Take a guess!”
- `right`: «Topdingiz: faqat olma.» / «Верно: только olma.» / “Right: only olma.”
- `wrong`: «Faqat bitta narsa chiqdi — olma.» / «Вышла одна вещь — olma.» / “Just one thing came out: olma.”
- `say[1]` — неверный вывод Коди:
  - uz «Faqat olma! Kalit ham arzon-ku. Demak, find faqat birinchi narsaga qaraydi — qolganlarini tekshirmaydi ham.»
  - ru «Только olma! А kalit ведь тоже дешёвый. Значит, find смотрит только первую вещь — остальные даже не проверяет.»
  - en “Only olma! But kalit is cheap too. So find only looks at the first thing; it doesn’t even check the rest.”
- `askDone` (печатно): «Topishmoq: find faqat birinchi narsaga qaraydimi?» / «Загадка: find смотрит только первую вещь?» / “Riddle: does find only look at the first thing?”

**Почему не врёт:** `find` правда отдаёт первый подходящий; «so'ralmadi» у qalqon и kalit — правда (`find` остановился на olma). Вывод Коди неверен, но из увиденного напрашивается.

**Журнал:** `hook-guess` (ответ, совпал ли).

### S1 · SHOW «Кто ответит true?» (RunShow, 3 запуска, `useShowHelp` → `C.s1.help`)

**Запуск 1 — функция-проверка руками:**
```
function cheap(item) {
  return item.price < 50;
}
console.log(cheap(shop[0]));
console.log(cheap(shop[1]));
```
(`shop` — как в H2, свёрнут строкой `let shop = [ … ]`.) Кадр «cheap ichida», `item` — объект olma, «Hisob» `item.price < 50 → 5 < 50 → true`, консоль `true`; затем qalqon → `false`.

Речь: «Funksiya javob beradi — lekin son emas, true yoki false. Shart nima desa, return o'shani qaytaradi.» Новое: «tekshiruvchi funksiya» — функция, которая отвечает `true` или `false`.

**Запуск 2 — разгадка.** `shop` = qalqon 80 · olma 5 · kalit 30; `let res = shop.find(cheap); console.log(res.name);`:
- строка qalqon — `false`;
- olma — `true`, «topildi», перелёт в `res`;
- kalit — «so'ralmadi»;
- консоль `olma`.

`C.s1.riddle` (смысл):
- uz «Ana gap qayerda! find faqat birinchisiga qaramadi: qalqondan boshladi, false — keyingisiga o'tdi. Birinchi true javobda to'xtadi. H2 da olma boshida turgandi — shuning uchun darrov to'xtagan.»
- ru «Вот оно что! find смотрел не только первую: начал с qalqon, получил false — пошёл дальше. И остановился на первом true. В H2 olma стояла первой — поэтому он сразу и остановился.»
- en “So that’s it! find didn’t only look at the first one: it started with qalqon, got false, and moved on. It stopped at the first true. Before, olma was first, so it stopped right away.”

(В голосе «H2» не звучит — редактору: «o'tgan safar».)

**Запуск 3 — ничего не нашлось.** `function free(item) { return item.price === 0; }` `let res = shop.find(free); console.log(res);` — все строки `false`, `res` — `undefined`, консоль `undefined`. Речь: «Hech kim true demadi — find undefined qaytaradi: topilmadi.»

**Остановки** — после каждого шага с изменением; без речи не дольше ~6 с (помощник бездействия).

**Помощь 1-2-3:**
1. «Смотри в «Tekshiruv»: где первая зелёная строка?»
2. «find по очереди отдаёт каждую вещь функции-проверке и останавливается на первом ответе true. Никто не сказал true — undefined.»
3. «В жизни: ищешь в классе того, у кого есть зарядка. Спрашиваешь по одному — первый, кто сказал «да», дал зарядку, дальше не спрашиваешь.»

**Журнал:** нет.

### S2 · PREDICT «Что выведет консоль?» (мини-консоли + `useTwins`)

`ask`: «Выбери, что выведет консоль». После выбора — запуск с таблицей, затем реакция.

**R1 — первый подходящий не на нулевом месте.**
- `bag` = non (power 0) · qilich 20 · qalqon 15; `function strong(item) { return item.power > 10; }` `console.log(bag.find(strong).name);`
- Варианты: `qilich` ✓ / `qilich` + `qalqon` (`all`) / `non` (`firstEl`) / `true` (`ans`).
- Реакции:
  - `all` — «find отдаёт одну вещь — первую с ответом true»;
  - `firstEl` — «non ответил false — find пошёл дальше»;
  - `ans` — «find отдаёт вещь, а не ответ функции».
- `twin`: другая сумка (подходящий — третий).
- `hints`: [0] «С какой вещи find начинает и когда останавливается?» [1] «Кто первым ответит true?»

**R2 — объект, а не true.**
- `console.log(shop.find(cheap));` (`shop` H2)
- Варианты: `{name: "olma", price: 5}` ✓ / `true` (`ans`) / `olma` (`nameOnly`) / `0` (`idx`).
- Реакции:
  - `ans` — «true — это ответ функции; find отдаёт саму вещь, о которой услышал true»;
  - `nameOnly` — «find отдаёт вещь целиком; имя — это уже res.name»;
  - `idx` — «find отдаёт вещь, а не её индекс».
- `twin`: массив чисел `[40, 75, 120]`, `big` (больше 100) → `120`.
- `why`: «Вещь целиком перелетела в коробку — с именем и ценой.»

**R3 — undefined.**
- `function rich(item) { return item.price > 100; }` `let res = shop.find(rich); console.log(res);`
- Варианты: `undefined` ✓ / `false` (`ansF`) / красная строка (`err`) / `qalqon` (`last`).
- Реакции:
  - `ansF` — «false отвечала функция; сам find ничего не нашёл — undefined»;
  - `err` — «Красного нет: «не нашёл» — это не ошибка»;
  - `last` — «qalqon стоит 80 — меньше ста, ответ false».
- `twin`: `console.log(res === undefined)` → `true`.

**`twinNo`**: «Смотри в «Tekshiruv» и «Память».» **`ok`**: «Теперь ты заранее знаешь, что отдаст find!»

**Почему не врёт:** все выводы сверить с Chrome (вид объекта в консоли — как в Уроке 22).

**Журнал:** `predict-find`: по раундам `firstTry`, `twinMisses`.

### S3 · LEVEL-1 «Ключ, найдись!» (Fill, GapTask, 3 раунда; проверка — запуск + скрытые сумки; таблица `UI.pickTable` по прогонам)

`say` (смысл): «Теперь ты! Одно пустое место — и find должен найти то, что нужно.»

**R1 — условие в `return`.**
```
let bag = [{ name: "olma" }, { name: "kalit" }, { name: "qilich" }];
function isKey(item) {
  return ¤;
}
console.log(bag.find(isKey));
```
- `goal`: «Kerak: find kalitni topsin». `ask`: «Впиши, что спрашивает функция-проверка».
- **Прогоны:** видимый — эта сумка; скрытые — ключ первым; ключа нет (`undefined`); два ключа (первый).
- **Успех:** во всех прогонах вывод как у образцового условия. Засчитываются `item.name === "kalit"`, `"kalit" === item.name`, `item.name == "kalit"`, `item["name"] === "kalit"`.
- **Причины по порядку:**
  1. `empty`;
  2. `CYR_JS`;
  3. в поле `return`, `{`, `}` → `whole35`: «Сюда — только вопрос: return и скобки уже есть»;
  4. одиночное `=` (не часть `==`, `===`, `!=`, `<=`, `>=`) → `assign35`: «Один знак равно записывает: первая вещь нашлась и стала ключом. Чтобы спросить, нужны три»;
     - (правда: `item.name = "kalit"` даёт «true kabi», `find` берёт olma и переименовывает её);
  5. `=>` / `=<` → `gtEq` (Урок 12);
  6. `name` без `item.` перед ним → `noItem`: «find кладёт вещь в коробку item — её имя: item.name»;
     - (в Chrome `name` — пустая строка окна, вывод `undefined`, текст не утверждает ошибку);
  7. `kalit` без кавычек → `noQuote`: «kalit без кавычек — имя коробки, а такой нет — красное»;
  8. `item ===` / `item ==` с текстом → `wholeObj`: «item — вещь целиком, а не текст: она никогда не равна «kalit». Сравни её имя»;
  9. `bag.` или `bag[` в поле → `arrName`: «bag — вся сумка. Функция-проверка смотрит на одну вещь — item»;
  10. ровно `true` → `alwaysTrue`: «Каждой вещи ответ true — find взял первую»;
  11. ровно `false` → `alwaysFalse`: «Никому не true — find ничего не нашёл»;
  12. видимый прогон не тот → `table35`: «Нашлось не то. Посмотри на таблицу»;
  13. видимый верен, скрытый нет → `hidden35`: «Мы проверили на другой сумке — вышло не то. Посмотри на таблицу»;
  14. `other`.
- **Подсказки:**
  1. «В какую коробку find кладёт вещь — и о чём её спросить?»
  2. «Где у вещи лежит имя? Каким знаком сравнить его с «kalit»?»
  3. Образец (другая проверка): `return p.city === "Toshkent";`.

**R2 — имя функции.**
```
function isFood(item) { return item.food === true; }
function isKey(item) { return item.name === "kalit"; }
let res = bag.find(¤);
console.log(res.name);
```
- `goal`: «Kerak: find kalitni topsin». `ask`: «Впиши, какую функцию отдать find».
- **Успех:** вывод `kalit` (засчитываются `isKey`, анонимная функция и стрелка с тем же ответом — если движок их знает).
- **Причины:**
  1. `empty`;
  2. `CYR_JS`;
  3. `isKey(` с чем угодно в скобках → `parens`: «Со скобками функция вызвалась прямо здесь, без вещи: item пуст — красное. find берёт функцию по имени, без скобок»;
  4. в кавычках → `quoted`: «В кавычках — просто текст, а не функция — красное»;
  5. регистр (`IsKey`, `iskey`) → `caseFn` (красное «is not defined»);
  6. `isFood` → `otherFn`: «Эта функция спрашивает о другом — нашлась другая вещь»;
  7. `item` / `bag` / `kalit` → `notFn`: «Здесь нужна функция-проверка, а это не функция — красное»;
  8. `other`.
- **Подсказки:**
  1. «Как addEventListener получал функцию — со скобками или без?»
  2. «Какая из двух функций спрашивает про ключ? Как отдать её по имени?»
  3. Образец: `team.find(isRich)`.

**R3 — проверка «нашлось ли».**
```
let res = bag.find(isKey);
if (¤) {
  console.log("Topildi: " + res.name);
} else {
  console.log("Kalit yo'q");
}
```
- `goal`: «Kerak: kalit bo'lsa — nomi, bo'lmasa — «Kalit yo'q», qizil xabarsiz».
- **Прогоны:** сумка с ключом и без — оба видимые, в таблице.
- **Успех:** засчитываются `res`, `res !== undefined`, `res != undefined`, `res != null`.
- **Причины:**
  1. `empty`;
  2. `CYR_JS`;
  3. `(`, `)`, `{` → `whole35b`;
  4. одиночное `=` → `assign`;
  5. `res === undefined` / `!res` → `flip`: «Наоборот: ключ есть — пишет «Kalit yo'q», ключа нет — красное»;
  6. `res.name` в поле → `readFirst`: «Когда ничего не нашлось, res — undefined, и читать у него name нельзя — красное. Проверь саму коробку»;
  7. `res !== null` → `nullCmp`: «Не найдя, find отдаёт undefined, а не null — красное»;
  8. `res === true` → `isTrue`: «find отдаёт вещь, а не true — условие всегда false»;
  9. `table35`;
  10. `other`.
- **Подсказки:**
  1. «Что лежит в res, когда ключа нет?»
  2. «Каким условием спросить, что в res что-то есть?»
  3. Образец: `if (hero) { … }`.
- **После R3:** `ok`: «find ищет, а ты проверяешь, нашлось ли!»

**Почему не врёт:** причины 4–11 R1 и 5–8 R3 — по выводу прогонов; `parens` — по тексту ошибки Chrome (`Cannot read properties of undefined (reading 'name')`).

**Журнал:** `fill-find`: по раундам `firstTry`, `depth`, `attempts`.

### S4 · SHOW «find против for» (RunShow, 3 запуска, `useShowHelp` → `C.s4.help`)

**Запуск 1 — самодельный поиск:**
```
let found;
for (let i = 0; i < bag.length; i++) {
  if (bag[i].power > 10) {
    found = bag[i];
  }
}
console.log(found.name);
```
`bag` = non 0 · qilich 20 · qalqon 15. Коробка `found` получает qilich, затем перезаписывается qalqon; консоль `qalqon`.

Речь: «Цикл не останавливается: нашёл qilich — и пошёл дальше. Последний подходящий перезаписал первого.»

**Запуск 2 — то же через `find`:** `function strong(item) { return item.power > 10; }` `let found = bag.find(strong);` — таблица: non false, qilich true «topildi», qalqon «so'ralmadi»; консоль `qilich`.

Речь: «find нашёл первого и сразу остановился. И код короче.»

**Запуск 3 — массив чисел:** `let scores = [40, 75, 120, 90]; function big(s) { return s > 100; } console.log(scores.find(big));` → `120`. Речь: «В массиве чисел item — само число.»

**Помощь 1-2-3:**
1. «Сравни, кого нашёл цикл и кого нашёл find.»
2. «Цикл идёт до конца и перезаписывает коробку. find останавливается на первом true.»
3. «В жизни: ищешь первое свободное место в автобусе — садишься на первое, а не идёшь до конца салона.»

**Журнал:** нет.

### S5 · LEVEL-2 «Kirish» (сборка `BuildTokens`, 2 места; серия ввода и нажатий; скрытое имя)

**Страница:** поле `#name` (placeholder «Ism»), кнопка `#enter` «Kirish», абзац `#hello`.

**Код:**
```
1 let team = [{ name: "Madina" }, { name: "Vali" }, { name: "Sardor" }];
2 let nameInp = document.querySelector("#name");
3 let hello = document.querySelector("#hello");
4 function same(p) {
5   return ▢;
6 }
7 function enter() {
8   let hero = team.find(▢);
9   if (hero) { hello.textContent = "Salom, " + hero.name + "!"; }
10  else { hello.textContent = "Topilmadi"; }
11 }
12 document.querySelector("#enter").addEventListener("click", enter);
```
- `goal`: «Kerak: ism yozilib «Kirish» bosilsa — salom, bunday o'yinchi bo'lmasa — «Topilmadi»». `ask`: «Собери вход по имени».
- **Кусочки:** место 1 — `p.name === nameInp.value`; лишние — `p.name === "Vali"`, `p === nameInp.value`, `p.name = nameInp.value`, `team.name === nameInp.value`. Место 2 — `same`; лишние — `same()`, `"same"`, `p`.
- **Ответ:** место 1 `p.name === nameInp.value`, место 2 `same`.
- **Серия:** напечатать «Vali» → нажать → «Salom, Vali!»; стереть, «Kodi» → нажать → «Topilmadi». Скрытая — «Sardor».

**Промахи:**

| Место | Кусочек | Ключ | Смысл |
|---|---|---|---|
| 1 | `p.name === "Vali"` | `byHand35` | «Имя записано руками — найдётся только Vali, кого бы ни напечатали. Сравнивай с value поля» |
| 1 | `p === nameInp.value` | `wholeObj` | «p — игрок целиком, он никогда не равен тексту из поля. Сравни его имя» |
| 1 | `p.name = nameInp.value` | `assign35b` | «Один знак равно: первый игрок получит напечатанное имя — и найдётся всегда он» |
| 1 | `team.name === …` | `arrName` | «team — вся команда, у неё нет name. Смотри на одного — p» |
| 2 | `same()` | `parens` | «Со скобками функция вызовется сразу, без игрока — красное при нажатии» |
| 2 | `"same"` | `quoted` | «В кавычках — текст, а не функция — красное» |
| 2 | `p` | `notFn` | «p живёт только внутри функции same — здесь такой коробки нет» |

Второй промах на месте → `hints[1]`, третий → `hints[2]`, четвёртый → `hintLit`.

**Подсказки:**
1. «О чём функция спрашивает каждого игрока — и что отдать find?»
2. «С чем сравнить имя игрока, чтобы работало любое напечатанное имя? Как отдать функцию find?»
3. Образец: `function isMine(c) { return c.owner === ownerInp.value; }` / `cars.find(isMine)`.

**После сборки:** серия, скрытая проверка, таблица зелёная. `ok`: «Вход работает — для любого имени!»

**Почему не врёт:** `p` вне функции — ReferenceError; `same()` — TypeError при нажатии; остальное — по серии.

**Журнал:** `build-find`: `missesByPlace[2]`, `firstTry`, `depth`.

### S6 · CHECK «Найди и почини» (FixLine, 3 раунда)

`say` (смысл): «Три поиска сломаны. Смотри в «Tekshiruv» и консоль!»

**R1 — нет return (тихо).**
```
1 function isKey(item) {
2   item.name === "kalit";
3 }
4 let res = bag.find(isKey);
5 console.log(res);
```
- Консоль `undefined`, javob у всех `undefined`. `goal`: «Kerak: kalit topilsin».
- **Исправления строки 2:**
  - верное: `return item.name === "kalit";`;
  - `console.log(item.name === "kalit");` → `fixNo.log`: «В консоли появился true, но find ответа не получил: console.log показывает, return отдаёт»;
  - `return item.name = "kalit";` → `fixNo.assign`: «Первая вещь стала ключом — так find её и нашёл».
- Строки 1, 3–5 → `msgOk`.
- `why`: «Без return функция не отвечает — undefined. Для find это «нет»: никто не подошёл.»

**R2 — скобки у функции (красное).**
- Строка 4: `let res = bag.find(isKey());` → TypeError «Cannot read properties of undefined (reading 'name')» на строке 2.
- **Исправления строки 4:**
  - верное: `let res = bag.find(isKey);`;
  - `bag.find("isKey")` → `fixNo.quoted` (красное);
  - `let res = isKey(bag);` → `fixNo.direct`: «Функцию спросили один раз про всю сумку — ответ false, а не вещь».
- Красное на строке 2, а ломается строка 4 — `msgOk2`: «Красное здесь, но причина там, где функцию вызвали без вещи.»
- `why`: «Со скобками функция вызывается сразу, без вещи. find нужна сама функция — по имени.»

**R3 — свойство у undefined (красное).**
- Сумка без ключа; строка 5: `console.log(res.name);`.
- `goal`: «Kerak: kalit bo'lsa — nomi, bo'lmasa — qizil xabar yo'q».
- **Исправления строки 5:**
  - верное: `if (res) { console.log(res.name); }`;
  - `if (res.name) { console.log(res.name); }` → `fixNo.stillRead` (всё ещё красное);
  - `if (res !== null) { console.log(res.name); }` → `fixNo.null`.
- `why`: «Не найдя, find отдаёт undefined. Сначала проверь коробку, потом читай имя.»

**Подсказки:**

| Раунд | hint1 | hint2 |
|---|---|---|
| R1 | «Что функция отвечает find — посмотри javob в таблице» | «Какое слово отдаёт ответ функции?» |
| R2 | «Красное в функции — но где её вызвали?» | «Как отдают функцию — со скобками или без?» |
| R3 | «Что лежит в res, когда ключа нет?» | «Как сначала проверить коробку?» |

Третья ступень — `hint3Line`/`hint3` (Урок 25).

**Сверено:** исходы раундов разные (тихое `undefined` / красное в функции / красное на выводе).

После R3 — `ok`: «Все три поиска снова находят!»

**Журнал:** `fix-find`: `lineMisses`, `fixMisses`.

### S7 · TRANSFER «Свой поиск» (OwnFn; два поля; образца нет до третьей ступени)

**Карточки (предложение):**

| Карточка | Данные | Что нужно | Вывод (печатный) |
|---|---|---|---|
| «Do'kon» | `shop` {name, price} (5 вещей), `let coins = 40;` | первая вещь, на которую хватит монет | `#out`: имя или «Pul yetmaydi» |
| «Musobaqa» | `players` {name, score} | первый игрок, у которого хотя бы 100 очков | консоль: «G'olib: …» или «Hali g'olib yo'q» |
| «Do'stlar» | `friends` {name, city}, поле `#name`, кнопка «Qidirish» | друг с напечатанным именем | `#out`: город или «Bunday do'st yo'q» |

**Поля:**
- ¤1 — функция-проверка целиком (до 3 строк, имя любое);
- ¤2 — строка `let res = …;`.

Печатный вывод опирается на `res` (через `if (res) … else …`).

`say` (смысл): «Твой поиск — без образца! Выбери карточку: find должен находить ровно то, что на ней.»

**Условия «готово»:**
- ☐ есть функция-проверка с return;
- ☐ поиск — через find;
- ☐ находится то, что на карточке, а если нет — печатается запасной текст;
- ☐ и при второй проверке тоже.

**Проверка:**
- видимая — данные карточки;
- «Do'stlar» — серия: «Ali» → город, «Kodi» → «Bunday do'st yo'q»;
- скрытая — другие данные: «Do'kon» — `coins = 100` и другой порядок; «Musobaqa» — ровно 100 у второго, никого у третьего прогона; «Do'stlar» — другое имя.

**Успех:** ошибок нет, вывод во всех прогонах как ожидается, в ¤2 есть `.find(`. Анонимная функция или `=>` в ¤2 вместо имени — успех.

**Причины по порядку:**
- *До запуска:*
  1. `empty1` / `empty2`;
  2. `CYR_JS`;
  3. в ¤2 нет `.find(` → `noFind`: «В этом уроке ищем так: массив, точка, find и функция-проверка»;
  4. в ¤1 нет `return` (и ¤2 без анонимной функции) → `noReturn35`: «У функции-проверки нет return — она не отвечает, и find ничего не найдёт».
- *При запуске:*
  5. SyntaxError → `syntax8`;
  6. ReferenceError → `name27`;
  7. TypeError:
     - «… is not a function» при `find` → `notFn`;
     - «Cannot read properties of undefined» внутри функции-проверки при `find(имя())` → `parens`;
     - иначе → `other8`.
- *После видимой проверки:*
  8. исходный массив изменился (одиночное `=` в ¤1) → `assign35`;
  9. нашёлся первый элемент, а нужен другой → `alwaysFirst`: «Нашлась первая вещь — твоя функция всем отвечает true»;
  10. `undefined`, а подходящий есть → `none35`: «Никто не подошёл — проверь, о чём спрашивает функция»;
  11. другой элемент → `table35`.
- *Скрытая проверка:*
  12. в ¤1 стоит число или строка, равная видимым данным (`40`, «Ali») → `byHand35b`: «Мы поменяли данные — вышло не то: число (имя) записано руками. Сравнивай с коробкой (value поля)»;
  13. «Musobaqa», ровно 100 не найден → `edge35`: «Ровно сто — это тоже «хотя бы сто»»;
  14. иначе → `hidden35`;
  15. `other8`.

**Подсказки:**
1. «Что нужно найти — и как функция спросит об этом одну вещь?»
2. «Что функция возвращает? Как отдать её find и куда положить находку?»
3. Образец другой карточки (например, для «Do'kon» — проверка из «Musobaqa» и наоборот; для «Do'stlar» — «Do'kon»).

**После успеха:** `ok`: «Твой поиск находит ровно то, что нужно!»; `store.j20Prog = { card, code }`.

**Журнал:** `own-find`: `card`, `code` (текстом), `firstTry`, `depth`, `hiddenFail`.

### E1 · ACHIEVEMENT

**Видно:** программа ученика из `j20Prog` (запуск или курсор-серия «Do'stlar»); нет — запасная Коди «Do'kon», вместо `own` — `ownKodi`.

**Плашки** (`finalKeys`, печатно):

| Плашка | Цвет | Текст (смысл) |
|---|---|---|
| `check` | `#7C3AED` | «функция-проверка: return item.price < 50 — ответ true или false» |
| `find` | `#FA4F28` | «shop.find(cheap) — первая вещь с ответом true; функцию — без скобок» |
| `stop` | `#0FA38E` | «find спрашивает по порядку и останавливается на первом true» |
| `none` | `#B45309` | «никто не подошёл — undefined; проверяй: if (res)» |

**Речь:** `riddle` → плашки → `own` → мост.
- `riddle`: «Я решил, что find смотрит только первую вещь. А он спрашивал по порядку и остановился на первом true — просто olma стояла первой.»
- **Мост E1 → H2 Урока 36** (последний вопрос — первая фраза H2 Урока 36 дословно):
  - uz «find bitta narsani topadi — birinchi mosini. Lekin lavkada arzon narsalar ko'p bo'lsa-chi? Yoki jamoada boy o'yinchilar bir nechta bo'lsa-chi? Mos kelganlarning hammasini qanday yig'ib olamiz? Keyingi darsda ko'ramiz!»
  - ru «find находит одну вещь — первую подходящую. А если дешёвых вещей в лавке много? Или богатых игроков в команде несколько? Как собрать все подходящие? Посмотрим в следующем уроке!»
  - en “find finds one thing: the first match. But what if the shop has lots of cheap things? Or the team has several rich players? How do we collect all the ones that match? We’ll see in the next lesson!”

**Внизу:** `UI.nextLesson` + `UI.next` = название Урока 36 без номера (п. META ниже).

**META (предложение):** uz «35-dars. Qidiruv: find» / ru «Урок 35. Поиск: find» / en “Lesson 35. Search: find”. Узбекское «Qidiruv» точно и коротко — оставляю.

**`UI.next`:** uz «Saralab olamiz: filter» (предложение, см. Урок 36) / ru «Фильтрация: filter» / en “Filtering: filter”.

## 4. Итоговые данные (payload)
- **По каждому заданию** (S2, S3, S5, S6, S7) — `solved`:
  - сам — без промахов;
  - с помощью — наибольшая ступень 1–3 или близнец;
  - не сделал — ушёл после третьей ступени.

  Плюс попытки и причины по ключам; после образца на третьей ступени — `correct: false` (`litUsed`).
- **H2** — `hook-guess` (не оценка).
- **S7** — `hiddenFail`, `ownFind` { `card`, `code` }.
- **`artifact`:** `{ type: 'js-find', code }`.
- **`store.j20Prog = { card, code }`** — только при успехе S7.
- Напечатанное в поле «Do'stlar» и S5 — нигде.

## 5. Движок и экраны

**Основа:** `tools/jsengine` (функции и кадры Уроков 13–15, массив объектов Урока 22, слой DOM Уроков 23–33, события 27, ввод 28). Сборка — `tools/js20/` (предложение), CSS — после Урока 33, последним `../js1/jfix.css`.

**Нужно:**
1. **`Array.prototype.find(fn)`:**
   - вызывает `fn(элемент, индекс, массив)` по порядку;
   - останавливается на первом «true kabi»;
   - отдаёт элемент или `undefined`;
   - функция — именованная (и анонимная / стрелка, если движок их знает — решение по Уроку 34).
2. **Шаги вызовов внутри `find`** с кадром «<имя> ichida»; запись `checks: [{ i, ret }]` для «Tekshiruv»; сжатие: кадр на первых двух элементах, дальше строки таблицы.
3. **«Tekshiruv»:** компонент таблицы (вид `LapTable` Урока 19): «topildi», «so'ralmadi» (`UI.unchecked`), ответ не boolean — с «true kabi».
4. **«Память»:** перелёт найденного объекта из ячейки в коробку; `undefined` — пустая коробка.
5. **«Hisob»** на строке `return` в кадре.
6. **Ошибки как в Chrome** (сверить):
   - `bag.find(isKey())` → «Cannot read properties of undefined (reading 'name')» на строке функции;
   - `bag.find("isKey")` → TypeError «"isKey" is not a function» (точный текст — по Chrome);
   - `bag.find()` → «undefined is not a function»;
   - `NodeList.find` → «… .find is not a function»;
   - `res.name` при `undefined` → «Cannot read properties of undefined (reading 'name')».
7. **Глобальное `name`** — пустая строка (как `window.name`), для `noItem`.
8. **Мутация массива** через `item.name = …` внутри функции — видна в «Памяти» (для `assign35`).
9. **Случаи для `test/cases.mjs`:**
   - find первый / середина / нет;
   - `return` отсутствует;
   - одиночное `=`;
   - `isKey()`;
   - `"isKey"`;
   - массив чисел;
   - `if (res)` для `undefined` и объекта;
   - `for` + `if` даёт последнего;
   - `name` без `item.`;
   - `item === "kalit"`;
   - find в обработчике клика с `value`.

**Нужно из экранов курса:** `h2Guess` с мини-консолями; RunShow с таблицей; Predict + близнецы; GapTask с прогонами и `RunTable`; `BuildTokens` с серией ввода; FixLine; OwnFn по карточке с сериями; итог с `finalKeys`.

**Раскладка 360×640 — риски:**
- «Tekshiruv» + «Память» с массивом объектов — таблица компактная (имя и javob), «Память» до 3 ячеек в строку;
- S5 — 12 строк кода и страница: код листается к месту, страница над кодом;
- S7 — поле функции (3 строки) и строка `find`; с клавиатурой видны поле и кнопка проверки.

## 6. Что жду от предыдущих уроков (сверить при подтверждении)
- **Урок 34 (черновика нет):**
  1. **Мост E2 Урока 34** — первая фраза H2 (сейчас заготовка). Смысл должен вести к «найти один нужный элемент среди многих».
  2. **Как Урок 34 отдаёт функцию** — по имени или анонимно. Если ввёл анонимную / `=>` как основную форму — S3 R2 остаётся (имя тоже работает); в S1 одна фраза «как forEach»; S7 засчитывает обе формы.
  3. **Слова Урока 34** для «элемент приходит в параметр» — взять их же.
  4. **`UI.next` Урока 34** = META этого урока без номера.
- **Урок 15:** «javob» — только ответ функции. Здесь «javob true» — ответ функции-проверки, совпадает.
- **Урок 12:** «so'ralmadi», «kamida».
- **Урок 22:** вид массива объектов в «Памяти» и консоли.

**Что передаю Уроку 36:**
- **Известно:** функция-проверка с `return` и `true`/`false`; `find(имя)`; первый и стоп; `undefined` и `if (res)`.
- **Ключи, которые годятся без изменений:** `assign35`, `noItem`, `wholeObj`, `arrName`, `parens`, `quoted`, `notFn`, `caseFn`, `noReturn35` (без слов про find — проверить текст), `gtEq`.
- **Не годятся:** `noFind`, `none35`, `alwaysFirst`, `readFirst`, `nullCmp`, `isTrue`, `table35`, `hidden35`, `byHand35*`, `edge35` (привязаны к find и карточкам).
- **Мост E1** — дословно выше.
- **Payload:** `store.j20Prog`.

## 7. Допущения и вопросы редактору

**Допущения:**
- **Загадка** «find смотрит только первую вещь» вырастает из H2 (olma стоит первой). S1, запуск 2, ставит подходящую вещь второй и прямо её опровергает. Неверный вариант «все дешёвые» (`all`) в H2 готовит Урок 36.
- **PREDICT после показа:** функция-проверка с `true`/`false` в Уроке 15 не вводилась, поэтому сначала S1-показ, потом S2.
- **`break` не учим.** Самодельный `for` честно находит последнего — довод за `find` (S4).
- **Именованная функция** — основная форма в любом случае (продолжает Урок 27 и, по плану, Урок 34).
- **9 экранов** — в норме темы JS.

**Вопросы редактору:**
1. **Термин для callback:** «tekshiruvchi funksiya» / «функция-проверка» / “check function” — естественно? Звучит ли «ya'ni» один раз в S1?
2. **«javob true bo'ldi»** для ответа функции-проверки — не спорит с решением Урока 15 («javob» — только ответ функции)?
3. **Глагол `find`:** «topadi» / «qidiradi»? «topildi» и «so'ralmadi» в таблице?
4. **Тексты `OUT`:** вещи (olma, qalqon, kalit, qilich, non), имена, «Kirish», «Qidirish», «Topilmadi», «Pul yetmaydi», «G'olib», «Hali g'olib yo'q», «Bunday do'st yo'q» — на трёх языках.
5. **META** «Qidiruv: find» и `UI.next` Урока 36.
6. **Мост E1** — «Mos kelganlarning hammasini qanday yig'ib olamiz?» естественно?
7. **H2** — первая фраза = мост Урока 34 (после его текстов); «H2» в речи S1 заменить на «o'tgan safar».

---

# Поправки методиста к черновику по черновику Урока 34 (07.12.2026; заменяют указанные места выше)

## Урок 35 — правки

### П1. H2 `say[0]` — окончательная намётка (заготовка снята)
Первая фраза — вопрос моста E2 Урока 34 дословно. Вторая фраза не та, что в Уроках 32 и 33 («O'tgan darsni shu savol bilan tugatgandik» / «O'tgan dars shu savolda to'xtagan edi.»).
- uz «Massivdan to'g'ridan-to'g'ri «menga mos keladiganini topib ber» deb so'rasa bo'ladimi? Bo'ladi — buning uchun find buyrug'i bor. Menga lavkadagi arzon narsalar kerak. find buyrug'iga tekshiruvchi funksiyani berdim: u narx ellikdan kichikmi, deb so'raydi. Konsolda nima chiqadi? Taxmin qiling!»
- ru «А можно ли прямо попросить массив: «найди мне тот, что подходит»? Можно — для этого есть find. Мне нужны дешёвые вещи из лавки. Я отдал find функцию-проверку: она спрашивает, меньше ли цена пятидесяти. Что выведет консоль? Угадай!»
- en “Can we just ask the array: “find me the one that fits”? We can: that’s what find is for. I need the cheap things from the shop. I gave find a check function: it asks whether the price is less than fifty. What will the console show? Take a guess!”

Остальное в H2 без изменений: код, варианты, `say[1]`, `askDone`. Мост просил «тот, что подходит» (одного), а Коди ждёт все дешёвые вещи. Так и задумано: это ошибка Коди, она готовит вариант `all` и Урок 36.

### П2. «Что ученик уже знает» — блок про Урок 34 заменить целиком
- **Урок 34:**
  - `arr.forEach(имя)` с именованной функцией: функция вызывается для каждого элемента по порядку, элемент приходит в первый параметр, имя параметра любое;
  - функцию отдают по имени, без скобок;
  - «Hisob» по строке на вызов, таблица вызовов `UI.callTable`, коробка-параметр в кадре (`UI.paramKind`);
  - `forEach` с `if` идёт до конца массива (пример моста — найти Vali среди ста игроков);
  - payload `store.j19Prog = { card, code }` — Урок 35 его не читает.
- **Анонимная функция, `=>`, второй параметр (индекс) не изучены.** В Уроке 35 их не вводим. В S3 R2 и S7 засчитываем по результату, как в Уроке 34. Пометку «если движок их знает» убрать: движок их уже знает, потому что Урок 34 их засчитывает.
- Случай (б) «если Урок 34 ввёл анонимную функцию» снят.

### П3. «Чего не знает» — пункт про `break` заменить
- `break` не учим. `for` и `forEach` с `if` идут до конца массива, поэтому самодельный поиск находит **последнего** подходящего (S4). Это довод в пользу `find`.

### П4. S1 `say` и «Tekshiruv»
- Фраза S1 (смысл): uz «find ham forEach kabi funksiyani har bir element uchun chaqiradi va elementni parametrga soladi. Farqi bor: find funksiyaning javobini tinglaydi.» / ru «find, как и forEach, вызывает функцию для каждого элемента и кладёт элемент в параметр. Только find ещё и слушает ответ функции.» / en “Like forEach, find calls the function for each element and puts the element in the parameter. But find also listens to the function’s answer.”
- «Tekshiruv» строится на `UI.callTable` Урока 34 (№ · параметр · …) и добавляет столбец «javob» и метки «topildi» / «so'ralmadi». Слова для «элемент приходит в параметр» — те же, что в Уроке 34.

### П5. S4, запуск 1 — самодельный поиск через `forEach` вместо `for`
```
let found;
function check(item) {
  if (item.power > 10) {
    found = item;
  }
}
bag.forEach(check);
console.log(found.name);
```
Сумка та же: non 0 · qilich 20 · qalqon 15. Коробка `found` получает qilich, потом её перезаписывает qalqon. Консоль — `qalqon`.

Речь (смысл): «forEach дошёл до конца: нашёл qilich и пошёл дальше. Последний подходящий перезаписал первого.»

Помощь 1–2: «Сравни, кого нашёл forEach и кого нашёл find.» / «forEach идёт до конца и перезаписывает коробку, find останавливается на первом true.» Запуски 2–3 без изменений.

### П6. S3 R2 — первая ступень подсказки
«Как forEach получал функцию — со скобками или без?» (было «Как addEventListener …»).

### П7. Раздел 6 «Что жду от Урока 34» — пункты 1–4 закрыты
1. Мост E2 Урока 34 стоит в H2 (П1).
2. Функцию отдают по имени. Анонимная функция и `=>` засчитываются по результату (П2).
3. Слова для параметра взяты из Урока 34 (П4).
4. `UI.next` Урока 34 — «Qidiruv: find» / «Поиск: find» / “Search: find”. Это совпадает с META Урока 35 без номера.

### П8. Раздел 7 «Вопросы редактору», пункт 7
Заменить на: «Вторая фраза H2 — «Bo'ladi — buning uchun find buyrug'i bor.» — естественна? Не повторяет вторые фразы H2 Уроков 32–33?»
