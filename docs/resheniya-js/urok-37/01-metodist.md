Методист · Область: Урок 37 JS «Преобразование массива: map» (`lessons/javascript/21-preobrazovanie-massiva.jsx`, n: 21, одна тема), черновик
Запуск: 07.12.2026 · Версия: черновик v1. Написано в основной сессии без агентов (решение заказчика 07.12.2026), кратко.

**Опора:** Урок 36 (filter, 36/03 п. 3.5 — известное, мост, правки к черновику); Урок 35 (find, «Tekshiruv»); Урок 34 (forEach, `UI.calledN`, `UI.callNo`); Урок 32 (`createElement`, `append`); Урок 22 (массив объектов); Урок 15 (`return`).

**Номера:** Урок 36 — filter; **Урок 37** — этот (начинается с H2 `h2Guess`); Урок 38 — «Шаблонные строки» (n: 22).

**Итог:** passed — черновик готов, нужны тексты редактора.

## 1. Паспорт

**Ученик знает:** функция с параметром и `return`; `forEach(имя)`; `find(имя)`; `filter(имя)` — все с `true` в новом массиве, исходный не меняется; `arr[i].name`, `length`; «Tekshiruv» (Nechanchi marta · Element · Javob); «olindi», «o'zgarmadi».

**Не учим:** анонимная функция, `=>`, индекс-параметр (засчитываются по результату, не звучат), `join`, `reduce`, цепочка `filter(…).map(…)` в одной строке (засчитывается, не показывается), шаблонные строки (Урок 38).

**Цели — ученик сможет:**
1. Назвать, что даёт `map`: новый массив той же длины, на месте каждого элемента — ответ функции.
2. Написать функцию для `map` с `return` нового значения (имя, число, текст).
3. Отличить `map` от `filter`: `map` не отбирает, `filter` не меняет элементы.
4. Найти три поломки: нет `return` (массив из `undefined`), `filter` вместо `map`, `forEach` вместо `map` (`undefined`, красное у `length`).
5. Собрать свою программу: функция + `map` + вывод нового массива.

**Затруднения → где:** «map тоже отбирает» → H2, S1 запуск 3, S2 R1; «map меняет исходный» → S2 R2; нет `return` → S2 R3, S6 R1; путать с forEach → S6 R3.

**Ситуация:** мост Урока 36 — новые данные из массива: табло с именами команды, распродажа (цены вдвое), подписи героев. Ученик делает Коди табло и ценники.

**Финал:** своя программа S7.

## 2. Дуга (9 экранов)

H2 угадай → S1 показ (3 запуска) → S2 предсказание (3 раунда + близнецы) → S3 поле (3 раунда) → S4 показ «что делать с новым массивом» → S5 сборка из кусочков → S6 найди и почини (3 раунда) → S7 свой `map` → E2 итог и мост.

## 3. Карточки экранов

### Общее
- «Tekshiruv» у map: Nechanchi marta · Element · Javob; столбец «olindi» нет — каждый ответ встаёт в новый массив на своё место (стрелка из строки таблицы в ячейку нового массива).
- «Память»: исходный массив (рамка «o'zgarmadi») и новый массив той же длины; ячейки нового массива появляются по одной в такт таблице.
- Метка у функции — `UI.calledN`.

### H2 · HOOK «map тоже выбирает?» (`h2Guess`)
```
let team = [{ name: "Vali", coins: 120 }, { name: "Olim", coins: 40 },
            { name: "Sara", coins: 150 }, { name: "Dina", coins: 70 }];
function isRich(p) {
  return p.coins >= 100;
}
let rich = team.map(isRich);
console.log(rich);
```
Варианты (мини-консоли): A `[{Vali}, {Sara}]` (два игрока) · B `[true, false, true, false]` · C `2` · D `undefined`. Верный — B. Коди думает: «map, как filter, выберет богатых». Имена — `OUT.names` Урока 35.
**Почему не врёт:** `map` кладёт ответ функции на место каждого элемента.
**Журнал:** `hook-guess`.

### S1 · SHOW «На месте каждого — ответ» (RunShow, 3 запуска, `useShowHelp`)
1. **Разгадка:** тот же код — таблица: четыре строки, ответы `true`/`false` встают в `rich` по местам; `rich.length` 4. Речь: map не выбирает — на место каждого ставит ответ функции.
2. **Имена:** `function getName(p) { return p.name; } let names = team.map(getName); console.log(names);` → `["Vali", "Olim", "Sara", "Dina"]`, `team` цел.
3. **Распродажа:** `let prices = [10, 20, 30]; function double(x) { return x * 2; } let sale = prices.map(double); console.log(sale); console.log(prices);` → `[20, 40, 60]`, `[10, 20, 30]`.
**Помощь 1-2-3:** смотреть — две коробки и таблица; значит — длина та же, элементы новые, старый массив цел; жизнь — переводчик: на каждое слово своё слово, слов столько же.

### S2 · PREDICT (мини-консоли + близнецы `useTwinPool`)
- **R1** — `team.map(isRich).length`? (`4` · `2` · `1` · `undefined`). Близнец: другой массив из 5 — `5`.
- **R2** — после `let sale = prices.map(double);` что в `prices`? (`[10, 20, 30]` · `[20, 40, 60]` · `[]` · красное). Близнец: `team` после `map(getName)` — прежние объекты.
- **R3** — `function double(x) { x * 2; }` → `prices.map(double)`? (`[undefined, undefined, undefined]` · `[20, 40, 60]` · `[]` · красное). Близнец: функция с `console.log(x * 2)` без `return` — в консоли числа, а массив из `undefined`.
**Журнал:** `predict-map`.

### S3 · LEVEL-1 Fill (3 раунда; видимый и скрытый прогоны, таблица `RunTable`)
- **R1 — метод:** `let names = team.¤(getName);` Успех — массив имён той же длины. Причины: `filterLike` (filter → все `false`? нет: `getName` возвращает строку — filter возьмёт всех, вышли объекты: «filter отобрал игроков целиком, а нужны имена»), `findLike` (один игрок), `forEachUndef` (undefined), `caseM` (`Map`), `noMethod37`, `whole37` (точка или скобки в поле).
- **R2 — что вернуть:** `function getCoins(p) { return ¤; }` → `team.map(getCoins)`, цель — монеты всех. Успех — `[120, 40, 150, 70]`, скрытый прогон на другой команде. Причины: `wholeObj37` (`p` — вышли игроки), `arrName37` (`team.coins` → `undefined` ×4), `noItem37` (`coins` без `p` → красное), `wrongKey37` (`p.name`), `cond37` (сравнение → `true`/`false`), `byHand37` (число руками — скрытый прогон), `quoted`, `typoKey`.
- **R3 — вывод:** цель — в консоли цена первого товара на распродаже: `console.log(¤);`. Успех — `sale[0]` (или иное, дающее то же на двух прогонах). Причины: `origArr37` (`prices[0]`), `wholeArr` (`sale`), `idx1` (`sale[1]`), `noIdx37` (`sale.name`/`sale.price` → undefined), `typo2`.
**Журнал:** `fill-map`.

### S4 · SHOW «Что делать с новым массивом» (RunShow, 3 запуска)
1. Имена на страницу: `names.forEach(addItem)` (`addItem` — `createElement('li')`, `append`), страница `ul#board`.
2. Ценники: `function tag(x) { return x + " so'm"; }` → `["10 so'm", …]` (текст на языке урока: «so'm» / «сум» / «coins»).
3. Сначала отобрать, потом преобразовать — двумя строками: `let rich = team.filter(isRich); let richNames = rich.map(getName);` → `["Vali", "Sara"]`.
**Помощь 1-2-3:** смотреть — что попало на страницу; значит — новый массив можно вывести, подписать, отобрать до map; жизнь — сначала выбрать спелые яблоки, потом из каждого сделать сок.

### S5 · LEVEL-2 сборка «Табло героев» (`BuildTokens`, 3 места; скрытая проверка)
```
let heroes = [{ name: "Ali", power: 70 }, { name: "Bek", power: 40 }, { name: "Zuhra", power: 90 }];
function label(h) {
  return ▢1 + ": " + h.power;
}
let labels = heroes.▢2(label);
labels.forEach(▢3);
```
Кусочки: ▢1 `h.name` · `heroes.name` · `name` · `h`; ▢2 `map` · `filter` · `forEach` · `find`; ▢3 `addItem` · `addItem()` · `label`. Страница — `ul#board`, строки «Ali: 70»… Скрытая проверка — другие герои (4 шт.). Промахи по месту: `arrName37`, `noItem37`, `wholeObj37`, `filterLike`, `forEachUndef`, `findLike`, `parens37`, `mapAgain` (`label` в forEach — функция возвращает текст, страница пустая).
**Журнал:** `build-map`.

### S6 · CHECK «Найди и почини» (FixLine, 3 раунда; разные исходы)
- **R1 — нет return (тихо):** `function double(x) { x * 2; }` → `[undefined, undefined, undefined]`. Правка строки 2: `return x * 2;`.
- **R2 — filter вместо map (тихо, не то):** `let names = team.filter(getName);` → объекты целиком (все — строка не пустая). Правка: `map`.
- **R3 — forEach вместо map (красное):** `let sale = prices.forEach(double); console.log(sale.length);` → TypeError «Cannot read properties of undefined (reading 'length')» на строке 2; ошибка «ниже» — `below` (как в Уроке 33). Правка строки 1: `map`.
**Журнал:** `fix-map`.

### S7 · TRANSFER «Свой map» (OwnFn; два поля; образец — на третьей ступени, другая карточка)
Карточки:
- «Narxlar» / «Цены» / “Prices”: цены `[15, 30, 45]`, на табло — цены с бонусом 5 (`x + 5`).
- «Ismlar» / «Имена» / “Names”: команда → имена.
- «Ochkolar» / «Очки» / “Points”: игроки `{ name, points }` → очки вдвое (`p.points * 2`).
Поля: ¤1 — функция целиком (`function … { return …; }`), ¤2 — строка `let res = arr.map(fn);`. Печатный вывод — `res.forEach(addItem)`.
Чек-лист: функция с `return` · `map` · новый массив той же длины, на местах — то, что на карточке · исходный не изменился · вторая проверка (скрытые данные).
Причины (до запуска): `empty1`/`empty2` → `CYR_JS` → `noMap37` (нет `.map(`; если есть `.filter(`/`.forEach(` — `filterLike7`/`forEachLike7`) → `noReturn37` (нет `return` в ¤1 и нет `=>`); при запуске `syntax8` → `name27` → `notFn` → `parens37` → `other8`; после видимой: `allUndef` (все `undefined`), `sameArr` (элементы не изменились), `lenDiff` (длина другая — не map), `table37`; скрытая: `byHand37` → `hidden37` → `other8`.
Засчитываются стрелка и анонимная функция по результату.
**Журнал:** `own-map`, `artifact: js-map`, `store.j21Prog = { card, code }`.

### E2 · итог
Плашки: `map(fn)` — новый массив той же длины · на месте каждого — ответ функции · исходный не меняется · `map` преобразует, `filter` отбирает. Программа ученика по шагам (или запасная «Ochkolar»).
Мост к Уроку 38: в S4 и S5 текст склеивали плюсами (`h.name + ": " + h.power`) — вопрос: можно ли вставить коробку прямо в текст, без плюсов?

## 4. Движок
- `map` в `tools/jsengine` — как `filter`: вызов для каждого элемента (`UI.calledN`), шаги «Tekshiruv» без «olindi», новый массив растёт по одной ячейке.
- У `NodeList` нет `map` — TypeError «… .map is not a function» как в Chrome (если ученик попробует `items.map`).
- Случаи для `test/cases.mjs`: map с return / без return / с объектами / `forEach` → undefined / `map` → длина / исходный цел.

## 5. Вопросы редактору
1. META «37-dars. Massivdan yangi massiv: map» — подтверждено в 36/03.
2. «har biridan yangisini yasaydi» — естественно ли для map?
3. Мост E2 — концовка не 31–36.
4. `OUT`: «so'm» / «сум» / «coins» для ценников.
