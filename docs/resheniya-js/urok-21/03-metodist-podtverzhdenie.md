Агент: методист · Область: подтверждение Урока 21 JS «Объекты: свойства через точку» (`lessons/javascript/12q1-obekty.jsx`, n: 12, часть k: 1) · Итог: passed. Файлы не менял.

Документ отвечает на тексты редактора (`docs/resheniya-js/urok-21/02-redaktor.md`, разделы 1–4) к моему черновику `01-metodist.md`. Тексты сверены:
- с `urok-20/03`: название Урока 21, мостик E2, ключи `call`, `noName`, `typo2`, `noProp2`, `noFn`, `whole`, правило «другая ошибка выполнения → `other`»;
- с `urok-17/03`: `whole`, `literal2`;
- с `urok-16/03`: `apos`, `comma`, `syntax1`.

**Что главнее чего для исполнителя:** `03` > `02` раздел 4 > `02` раздел 3 > `01`.
- Раздела 5 в `02` Урока 21 нет. Правки механики и данных в нём — раздел 4 (A–I).
- Тексты берутся дословно из `02`, раздел 3. Исключение — ключи, которые этот документ меняет или добавляет (п. 4).
- **`C.s7.rounds[1].why`:** в `02` у этого ключа два блока. Брать окончательный — под пометкой «обрезан при вёрстке»: «Alohida coins qutisi yo'q, tangalar hero ichida. O'nta tanga hero nuqta coins xususiyatiga qo'shiladi.» с RU и EN из того же блока. Первый блок, с «hero nuqta coins ga» и «…», не переносить.
- Механика и порядок причин — по п. 3 этого документа.
- Коды экранов, остановки показов, журнал, payload и движок — по `01` с поправками ниже.

## 1. Правки редактора

### Раздел 4 (правки A–I): принимаю все, E — с поправкой
- **A — принимаю.**
  - Подпись типа объекта: `UI.objType` «obyekt» / «объект» / “object” через `Object.assign(JE_UI, { objType: UI.objType })`.
  - В движке это `JE_UI.objType`, по умолчанию «object» (`01`, раздел 5, п. 3).
  - В Уроках 1–20 объектов нет, их вывод не меняется.
- **B — принимаю.** `C.s3.ok` звучит после R3, как в Уроках 19–20.
- **C — принимаю.**
  - Свои тексты `hidden`: «boshqa qahramon» в S4 R1, «boshqa obyekt» в S8.
  - Текст Урока 18 про сумку здесь был бы неправдой.
- **D — принимаю.**
  - Заголовок столбца таблицы прогонов печатается из кода: `hero.coins` (S4 R1); `potion.price`, `hero.coins` (S6); `pet.age` / `car.speed` / `player.goals` (S8).
  - Рядом — `UI.expected`, `UI.got`.
- **E — принимаю с поправкой.** Текст `set` без числа верен, но в нём осталось «yangi son» / «новое число» / “a new number”. Когда ученик выбирает место 2, место 3 ещё пусто, а там может встать и объект (`potion`, `hero`). Поэтому «son» меняю на «qiymat»: текст из п. 4 правдив при любом третьем кусочке.
- **F — принимаю.** `fixNo.eq` начинается с «Vergul joyida…»: в этом исправлении запятая уже стоит.
- **G — принимаю.** Свой `C.s8.other` про четыре условия чек-листа. Строки консоли «Kerak» в S8 нет, ссылка на S4 была бы неточной.
- **H — принимаю.**
  - `ownKodi` написан под запасную программу: `let pet = { name: OUT.petName, age: 3 }; pet.age += 1; pet.color = OUT.white;` (Momiq, oq / Пушок, белый / Fluffy, white).
  - Текст «yoshi bittaga oshdi, rangi … qo'shildi» с этой программой совпадает.
- **I — принимаю.** Список проверок перенесён в итог (п. 5).

### Раздел 1: ответы на 11 вопросов — согласен со всеми
1. Термины:
   - «obyekt», «xususiyat», «xususiyat nomi», «qiymati»;
   - каждый термин вводится одним «ya'ni» в S2 `steps[1]`, дальше без «ya'ni»;
   - «imzolangan» и «kalit» не звучат.
2. `hero.coins` звучит «hero nuqta coins» / «hero точка coins» / “hero dot coins”. Точку здесь надо слышать: она — правило урока. Смысл передаётся оборотами «hero ichidagi coins», «tangalar hero ichida».
3. Знаки:
   - `:` — «ikki nuqta»;
   - `{ }` — «jingalak qavslar»;
   - `-=` — «minus teng», `+=` — «plyus teng»;
   - `=` — «tenglik belgisi»;
   - `==` — «ikkita tenglik belgisi»;
   - присваивание через точку — «nuqta orqali yangi qiymat beramiz».
4. Два действия называются «bitta xususiyatni o'zgartiramiz» и «butun obyektni almashtiramiz» — во всём уроке.
5. Зачины «Menda zo'r g'oya bor!», «Shunday emasmi?», «Endi ko'rdim…», «Men ham shu javobni bosgandim!», «Bugungi topishmog'im kulgili chiqdi…», «Bu sirni keyingi darsda yechamiz!».
   - С Уроками 13–20 они не совпадают.
   - Зачин Урока 20 «O'tgan darsdagi fikrni davom ettiramiz» отличается от S1 «O'tgan darsdagi savolga javob izlaymiz».
6. Подпись внутри коробки — «quti ichidagi nom». «yorliq» не звучит.
7. «Quti yo'q — qizil xabar. Quti bor, lekin bunday xususiyat yo'q — undefined.» В речи нет «xato». Печатный вариант ответа `OUT.redErr` — «Qizil xato», как в Уроке 20.
8. `OUT`, «Qilich» с большой буквы, карточки, Momiq / oq, `OUT.tale` («Ertak» / «Сказка» / “Fairy tale”). Имя героя в коде RU-урока — «Коди»: оно в кавычках, `CYR_JS` его не трогает.
9. Урок 22 — «Obyektlar massivi» / «Массив объектов» / “An array of objects”, только печатно. В мостике этих слов нет.
10. Образы: анкета в игре (S2) и профиль с аватаром (S5).
11. Аффиксы ставятся только к узбекскому слову: «hero obyektida», «coins xususiyatiga», «sword obyektining power xususiyati», «potion obyektidagi narx».

### Раздел 2: замечания к замыслу — принимаю целиком
- Пункт 1 — правка F.
- Пункт 2 — правка E.
- Пункт 3 — правка C.
- Пункт 4 — RU без рода ученика: S5 `help[2]` «Меняешь… Удаляешь…», S8 `say` «Дальше — твой объект, образца нет!».
- Пункт 5 — новый `no.text` в S3 R1.
- Пункт 6 — в S3 R3 условие звучит «kamida».
- Пункт 7 — слова курса: «Hisob», «Xotira», «qizil xabar».
- Пункт 8 — похвалы разнесены.
- Пункт 9 — ввод ученика не звучит.
- Пункт 10 — длина строк уходит в раскладку (п. 5).
- Пункт 11 — новые слова помечены как черновые (draft).

**Два выбора из вариантов редактора:**
- `C.s1.askDone`: беру вариант без аффикса к числу — «Topishmoq: console.log(coins) konsolga 50 chiqaradimi?» (п. 4).
- `C.s6.msgs.minusOnly`, RU: «в монеты героя» вместо «в hero.coins», в пару с uz и en (п. 4).

## 2. Что меняется в механике по сравнению с `01`

**Из `02`:** правки A–H.

**Моё (по сверке «тексты не врут на любом вводе»):**
1. **Другая ошибка выполнения уходит в `other`** — в S4 R1, S4 R2 и S8, как в Уроке 20 (`urok-20/03`, п. 2.1 и 2.4).
   - ReferenceError, где неизвестное имя стоит перед `(`, тоже уходит в `other`.
   - Ошибка «Cannot access … before initialization» (`let sword = { name: sword }`) тоже уходит в `other`: текст `noQuote` («такой коробки нет») о ней был бы неправдой.
2. **S4 R1: `wrongKey`, `typoKey`, `noProp` срабатывают, только если всё поле — ровно `hero.<слово>`.**
   - Иначе на вводе `hero.lives + 47` прозвучало бы «вышло другое свойство», хотя вышло пятьдесят.
   - А на `hero.coin + 1` прозвучало бы «вышло undefined», хотя вышло NaN.
   - Такой ввод уходит в `hidden` или `other`.
3. **S4 R1: новый ключ `literal`** (п. 4). Он нужен для ввода `"hero.coins"` в кавычках: консоль печатает текст как есть, а `other` ничего бы не объяснил.
4. **S4 R1: `noObj` срабатывает только на отдельное имя `coins`** — вне кавычек и без точки перед ним, пробелы не считаются. `heroCoins` из S1 сюда не попадает: такое имя уходит в `name` («Герой называется hero»).
5. **S4 R2: `keyMiss` проверяется по ключам объекта в «Памяти», а не по `undefined` в выводе.**
   - На `{ name: undefined, power: 7 }` текст «у меча нет свойства» был бы неправдой: свойство есть. Такой ввод уходит в `val`.
   - В конце списка R2 добавлен `other` — ссылка на `C.s4.rounds[0].msgs.other`. Карточка «Kerak» в R2 есть, поэтому текст правдив.
6. **S4 R2 и S8: `eqNot`, `semiNot`, `whole2`, `noObj` проверяются только вне кавычек.**
7. **S6: в кусочки добавлен `potion`, их стало 10.**
   - В `01` ключ `wholeObj3` (место 3 × `potion`) был недостижим: кусочка `potion` не было.
   - `potion` на месте 1 → `swap` (текст «Сначала то, что меняется» правдив).
   - `hero` на месте 3 → `p3`.
8. **S8: новый ключ `rewrite2`** (п. 4). `pet = 5`, `pet += 1`, `pet++` тоже кладут в коробку не объект. Текст `rewrite` («кладёт новый объект») для них был бы неправдой, а дальше разбор шёл бы по коробке, где объекта уже нет.
9. **S8: `noObj` проверяется и в ¤3, не только в ¤2.**
   - На `age += 1` в ¤3 Chrome даёт ReferenceError, и прозвучал бы `objName` («объект зовут как в первой строке»): правда, но не о том.
   - В ¤2 проверка по-прежнему до запуска: без strict `age = 4` молча создаёт новую коробку.
10. **S8, ReferenceError на строках 2–3 разделена по месту неизвестного имени:**
    - имя стоит перед `.` → `objName`;
    - имя стоит перед `(` → `other`;
    - иначе → `noQuote`.

    Пример: на `pet.color = oq` текст `objName` был бы неправдой, а `noQuote` («текст пиши в кавычках») — о деле.
11. **S8: новый ключ `newUnd`** (п. 4). Срабатывает, если новое свойство есть, но его значение `undefined` (`pet.color = pet.colour`). Текст `noNew` («нового свойства нет») здесь был бы неправдой. Значение `undefined` у нового свойства не засчитывается.
12. **S8: `wrongStep` срабатывает, только если K после ¤2 — число.** На `pet.age += "1"` (вышло "51") звучит `other`.
13. **S8: скрытое значение не должно совпадать со значением ученика.**
    - Обычно K = 5 / 40 / 2.
    - Если у ученика в `o1.K` то же число, берётся 9 / 70 / 6.
    - Иначе ученик, у которого возраст 5, а в ¤2 вписано `pet.age = 6`, прошёл бы и скрытый прогон.

**Без изменений с `01`:**
- дуга из 9 экранов;
- коды S1–S8;
- варианты и места верных ответов в S3;
- близнецы;
- остановки показов S2 и S5;
- раунды S7;
- карточки S8;
- скрытые прогоны S4 R1 (80 и 5);
- «успех до причин», `lad.clear()`, `zwOdd`;
- payload, `store.j12Prog`, `artifact js-object`;
- раздел 5 о движке, пункты 1–11.

## 3. Окончательный порядок причин для исполнителя

**Обозначения:**
- `v` — ввод после trim, без «;» в конце;
- «вне кавычек» — вне `"…"`, `'…'` и `` `…` ``;
- `CYR_JS` — кириллица вне кавычек;
- причины проверяются только при неуспехе и строго по порядку.

### S3 — Predict: причина по индексу варианта

| Раунд | Варианты (верный выделен) | Причины по индексу | Близнец (верный) |
|---|---|---|---|
| R1 `console.log(coins)` | 50 · undefined · **Qizil xato** · hero.coins | 0 → `kodi`, 1 → `und`, 3 → `text` | `console.log(power)`: 7 · **Qizil xato** · undefined · sword.power |
| R2 `hero.Coins` | **undefined** · 50 · Qizil xato · Coins | 1 → `case`, 2 → `err`, 3 → `text` | `sword.Power`: 7 · **undefined** · Qizil xato · Power |
| R3 `if (hero.coins >= 60)` | Qilich sotib olindi · **Tanga yetmaydi** · обе строки · Qizil xato | 0 → `buy`, 2 → `both`, 3 → `err` | `hero.lives > 0`: O'yin tugadi · Qizil xato · **O'yin davom etadi** · обе строки |

- Код запускается сразу после ответа, реакция звучит после запуска.
- R1, после любого ответа: запуск → реакция → `C.s3.riddle` (коробка `hero` обведена, пара `coins` горит) → близнец, если был промах.
- Промах в близнеце: звучит `twin.why`, в журнал — `correct: false`. После R3 — `C.s3.ok`.
- **Сверено, все реакции правдивы для своего кода:**
  - R1: коробки `coins` нет, ошибка — ReferenceError;
  - R2: коробка есть, свойства `Coins` нет;
  - R3: пятьдесят меньше шестидесяти, поэтому выполняется одна ветка.

### S4 R1 — `console.log("Tangalar: " + ¤)`
**Прогоны:** coins 50 (видимый), 80 и 5 (скрытые).

**Успех:** во всех прогонах выводится `OUT.coins` + coins, ошибки нет. Молча засчитываются `(hero.coins)` и `hero["coins"]`.

1. `empty`
2. `CYR_JS`
3. `whole` (текст Урока 17, S3 R1) — в `v` есть `console` вне кавычек
4. `dupText` — в `v` есть текст `OUT.coins` языка урока
5. `byHand` — в `v` есть цифра и нет букв. Затем таблица
6. `literal` (новый) — всё поле — одна строка в кавычках или в `` ` `` без `${`
7. `call` (свой текст урока) — в `v` есть `hero.coins(`, пробелы не считаются
8. `noObj` — в `v` есть отдельное имя `coins` вне кавычек без `.` перед ним
9. `wholeObj` — `v` ровно `hero`
10. `idx` — в `v` есть `hero[`, а сразу за ним цифра
11. `v` ровно `hero.<слово>`, слово ≠ `coins`, ошибки нет:
    - слово — свойство этого объекта → `wrongKey`;
    - чтение дало `undefined`, слово отличается от `coins` только регистром или не больше чем на 2 буквы → `typoKey`;
    - иначе → `noProp`
12. `syntax` — SyntaxError
13. `other` — ReferenceError, где неизвестное имя стоит перед `(`
14. `name` — другая ReferenceError
15. `other` — другая ошибка выполнения
16. `hidden` — видимый прогон верный, скрытый нет. Затем таблица
17. `other`

**Почему тексты не врут:**
- `noObj` срабатывает, только если отдельного имени `coins` в коде нет, а проверка идёт до запуска.
- Ключи п. 11 срабатывают, только если поле — одно свойство. Тогда в консоли видно именно это свойство или `undefined`.
- `byHand` — только при числе без букв.
- `literal` — только если поле целиком в кавычках.
- `name` правдив и на `heroCoins` из S1, и на `cat.age`, скопированном с образца.

### S4 R2 — `let sword = ¤;`
**Успех:** ошибки нет, вывод ровно «`OUT.swordName`: 7». Засчитываются:
- лишние свойства;
- любой порядок свойств;
- одинарные кавычки;
- `power: "7"` (вывод тот же).

1. `empty`
2. `CYR_JS`
3. `whole2` — в `v` есть слово `let` или `console` вне кавычек
4. Начало и конец:
   - `v` начинается с `[` → `arrNot`;
   - с `(` → `round`;
   - не с `{` → `noCurly`;
   - не кончается на `}` → `noClose`
5. `eqNot` — вне кавычек есть одиночный `=` (рядом нет `=`, `!`, `<`, `>`)
6. `semiNot` — вне кавычек есть `;`
7. SyntaxError:
   - две пары «имя: значение» стоят подряд только через пробел → `comma`;
   - иначе → `syntax`
8. `noQuote` — ReferenceError «… is not defined», неизвестное имя не стоит перед `(`
9. `other` (= `C.s4.rounds[0].msgs.other`) — любая другая ошибка выполнения, в том числе «before initialization» и неизвестная функция
10. `keyMiss` — у `sword` в «Памяти» нет своего ключа `name` или `power`
11. `val`

**Почему тексты не врут:**
- После п. 4–9 объект создан и ошибки нет.
- `keyMiss` проверяет ключи в «Памяти».
- `val` срабатывает, только когда оба ключа есть, а вывод другой.

### S6 — сборка `hero.coins -= potion.price` (место × кусочек → ключ)
**Кусочки** перемешиваются один раз:
- нужные: `hero.coins`, `-=`, `potion.price`;
- лишние: `coins`, `hero`, `potion`, `hero.price`, `=`, `-`, `20`.

| Место | Кусочек | Ключ |
|---|---|---|
| 1 | `coins` | `noObj` |
| 1 | `potion.price`, `potion` | `swap` |
| 1 | `hero` | `wholeObj` |
| 1 | `hero.price` | `noKey` |
| 1 | другие | `p1` |
| 2 | `=` | `set` (текст из п. 4) |
| 2 | `-` | `minusOnly` |
| 2 | другие | `p2` |
| 3 | `20` | `handNum` |
| 3 | `hero.price` | `noKey3` |
| 3 | `potion` | `wholeObj3` |
| 3 | `coins` | `noObj` |
| 3 | другие (`hero`, `=`, `-`, `-=`) | `p3` |

- Места заполняются по порядку. Неверный кусочек не встаёт, верный после постановки исчезает.
- Второй промах на том же месте → `hints[1]`, третий → `hints[2]` (образец), четвёртый → `hintLit` и подсветка нужного кусочка.
- После сборки:
  - автозапуск, в консоли «Tangalar: 30»;
  - скрытые прогоны: `price: 35` → «Tangalar: 15», `coins: 100` → «Tangalar: 80»;
  - таблица прогонов, затем `C.s6.ok`.

### S7 — найди и почини (тексты из `02`, раздел 3)

| Раунд | Строка с поломкой | Верное исправление | Неверные исправления | Не та строка |
|---|---|---|---|---|
| R1 | 1 — нет запятой, SyntaxError :1 | `{ name: "Kodi", lives: 3, coins: 50 }` | `"Kodi"; lives` → `fixNo.semi` (SyntaxError); `name = "Kodi", lives` → `fixNo.eq` (SyntaxError) | 2 → `below` (Урок 11) |
| R2 | 2 `coins += 10;`, ReferenceError :2 | `hero.coins += 10;` | `hero.coins = 10;` → `fixNo.set` («Tangalar: 10»); `hero.Coins += 10;` → `fixNo.case` («Tangalar: 50», в «Памяти» `Coins: NaN`) | 1 → `objOk`, 3 → `belowRt` |
| R3 | 2 `hero = { coins: 60 };`, «undefined: 60» | `hero.coins = 60;` | `hero.coins == 60;` → `fixNo.cmp` («Kodi: 50»); `hero.coins = { coins: 60 };` → `fixNo.obj` («Kodi: [object Object]») | 1 → `objOk`, 3 → `msgOk` |

- `why` звучит после верного исправления. У R2 `why` — окончательный блок (см. шапку).
- Третья ступень — `hint3Line` / `hint3`, как в Уроке 11.
- **Сверено:**
  - в R1 ни одно исправление не выполняет строку 2;
  - в R2 `Coins` — новое свойство, а `coins` не меняется;
  - в R3 строка 3 честно выводит `undefined`;
  - одинаковых строк консоли подряд нет.

### S8 — свой объект
**Код:** `let A = ¤1; ¤2; ¤3; console.log(A.name + ": " + A.K); console.log(A);`
- `A`, `K`, `d` берутся из карточки;
- `o1`, `o2`, `o3` — объект в «Памяти» после строк 1, 2, 3.

**Скрытый прогон:** строка 1 → `{ name: "P", K: 5 }` (у `car` — 40, у `player` — 2). Если `o1.K` ученика равен этому числу, берётся 9 / 70 / 6 (п. 2.13).

**Успех:** ошибки нет, и в обоих прогонах:
- в `o1` есть `name` (строка) и K (число);
- `o2.K === o1.K + d`, остальные свойства как в `o1`;
- в `o3` есть новое имя, которого нет в `o2`, и его значение не `undefined`, остальные свойства как в `o2`.

1. `empty1` / `empty2` / `empty3`
2. `CYR_JS` — во всех полях
3. ¤1:
   - начинается с `[` → `arrNot`;
   - с `(` → `round`;
   - не с `{` → `noCurly`;
   - не кончается на `}` → `noClose`
4. ¤1, вне кавычек: одиночный `=` → `eqNot`; `;` → `semiNot`
5. `newBox` — ¤2 или ¤3 начинается со слова `let`, `const` или `var`
6. ¤2 или ¤3 начинается с `A`, за ним (пробелы не считаются):
   - `= {` → `rewrite`;
   - другой знак присваивания (`=`, `+=`, `-=`, `*=`, `/=`), `++` или `--` → `rewrite2` (новый)
7. `noObj` — в ¤2 или ¤3 есть отдельное имя K вне кавычек без `.` перед ним
8. SyntaxError на строке 1:
   - апостроф между буквами внутри текста в одинарных кавычках → `apos`;
   - две пары подряд только через пробел → `comma`;
   - иначе → `syntax1`
9. `syntax` — SyntaxError на строке 2 или 3
10. ReferenceError на строке 1:
    - «… is not defined», имя не стоит перед `(` → `noQuote`;
    - иначе → `other`
11. ReferenceError на строке 2 или 3:
    - неизвестное имя стоит перед `.` → `objName`;
    - перед `(` → `other`;
    - иначе → `noQuote`
12. `call` — TypeError «… is not a function» на строке 2 или 3
13. `other` — другая ошибка выполнения
14. `needName` — в `o1` нет `name` или это не строка
15. `needNum` — в `o1` нет K или это не число
16. `noChange` — `o2.K === o1.K`
17. Видимый прогон, `o2.K ≠ o1.K + d`:
    - `o2.K` — число → `wrongStep`;
    - иначе → `other`
18. `noNew` — в `o3` нет имени, которого нет в `o2`
19. `newUnd` (новый) — новое свойство есть, его значение `undefined` (видимый прогон)
20. Видимый прогон верный, скрытый нет. Затем таблица:
    - ¤2 вида `A.K = <только цифры>` → `handNum`;
    - иначе → `hidden`
21. `other`

**Чек-лист:**
- [0] в `o1` есть `name` (строка) и K (число);
- [1] `o2.K === o1.K + d` в обоих прогонах;
- [2] в `o3` есть новое свойство со значением, не `undefined`, в обоих прогонах;
- [3] ошибки нет, `undefined` в выводе нет.

**Почему тексты не врут:**
- `rewrite` / `rewrite2` срабатывают до запуска и различают объект и другое значение.
- `noObj` — только на отдельное имя K без точки.
- `objName` — только когда неизвестное имя стоит перед точкой.
- `noChange`, `wrongStep`, `noNew`, `newUnd` проверяются по снимкам `o1`–`o3`.
- `handNum` — только при числе, вписанном в ¤2.
- Имена, значения и числа ученика не звучат ни в одном ключе, `sayHide` не нужен.

## 4. Новые и изменённые ключи (uz первым)

**`C.s1.askDone`** (выбран вариант редактора):
- uz: «Topishmoq: console.log(coins) konsolga 50 chiqaradimi?»
- ru: «Загадка: console.log(coins) выведет 50?»
- en: “Riddle: will console.log(coins) print 50?”

**`C.s4.rounds[0].msgs.literal`** (новый):
- uz: «Bu qo'shtirnoqdagi matn: konsol uni o'zgartirmay chiqaradi. Tangalarni obyektning o'zidan oling: hero, nuqta, coins.»
- ru: «Это текст в кавычках: консоль печатает его как есть. Возьми монеты у самого объекта: hero, точка, coins.»
- en: “That’s text in quotes: the console prints it as it is. Take the coins from the object itself: hero, a dot, coins.”

**`C.s4.rounds[1].msgs.other`** — ссылка на `C.s4.rounds[0].msgs.other`, без нового текста.

**`C.s6.msgs.set`** (правка E с поправкой):
- uz: «Bitta tenglik belgisi tangalar o'rniga yangi qiymat qo'yadi: yig'ilgan tangalar yo'qoladi. Bor tangalardan ayirish kerak.»
- ru: «Один знак равно положит новое значение вместо монет — накопленное пропадёт. Нужно вычесть из того, что есть.»
- en: “A single equals sign puts a new value in place of the coins, and the saved coins are lost. You need to subtract from what’s there.”

**`C.s6.msgs.minusOnly`** — uz и en из `02` без изменений, ru: «Минус только считает, а в монеты героя ничего не кладёт.»

**`C.s8.msgs.rewrite2`** (новый):
- uz: «Obyekt nomidan keyin darhol belgi turibdi: qutiga butun obyekt o'rniga yangi qiymat tushadi, xususiyatlar yo'qoladi. Bitta xususiyat nuqta orqali o'zgartiriladi.»
- ru: «Сразу после имени объекта стоит знак — и в коробку вместо всего объекта ляжет новое значение, свойства пропадут. Одно свойство меняют через точку.»
- en: “There’s a sign right after the object’s name: a new value lands in the box instead of the whole object, and the properties are lost. You change one property with a dot.”

**`C.s8.msgs.newUnd`** (новый):
- uz: «Yangi xususiyat paydo bo'ldi, lekin uning qiymati undefined. Unga matn yoki son bering.»
- ru: «Новое свойство появилось, но его значение — undefined. Дай ему текст или число.»
- en: “The new property appeared, but its value is undefined. Give it some text or a number.”

**`C.e1.ask` и META** — по названию Урока 20 (`urok-20/03`, ответ 9):
- uz: «Obyektlar: xususiyatlarni nuqta bilan olish»
- ru: «Объекты: свойства через точку»
- en: “Objects: properties with a dot”

Вариант `02` «Obyektlar: xususiyatlar va nuqta» не брать.

**`C.s7.rounds[1].why`** — окончательный блок `02` (см. шапку).

**Сверка с Уроком 20 (`urok-20/03`):**
- **Название.** `UI.next` Урока 20 — «Obyektlar: xususiyatlarni nuqta bilan olish»; `C.e1.ask` и META Урока 21 теперь совпадают с ним.
- **Мостик E2 и S1.**
  - Мостик Урока 20 кончается вопросом «Bitta narsa haqidagi ko'p ma'lumotni bitta qutida qanday saqlaymiz? Javobi keyingi darsda!», в нём нет «obyekt» и «xususiyat».
  - S1 `say` Урока 21 («O'tgan darsdagi savolga javob izlaymiz…») отвечает прямо на него. **S1 не меняется.**
  - В S1 `say`, `two` и `riddle` тоже нет «obyekt» и «xususiyat». Термины впервые звучат в S2 `steps[1]` — после показа.
  - S1 `two` повторяет мысль мостика (сила меча, лечение зелья) нарочно: теперь её видно на запущенном коде.
- **Ключи Урока 20 сюда не переносятся:**
  - `call` в Уроке 21 свой — про круглые скобки после свойства. Текст Урока 17/20 про `length(` здесь неправда.
  - `noName`, `typo2`, `noProp2`, `noFn` говорят про length, условие и массив. Их место занимают свои `noObj`, `typoKey`, `noProp`, а неизвестная функция уходит в `other`.
- **`whole`** в S4 R1 — текст Урока 17 («впиши то, что встанет после текста»), а не Урока 19/20 (про условие).
- **Правило «другая ошибка выполнения → `other`»** применено в S4 R1, S4 R2 и S8 (п. 2.1).
- **Слова и зачины.** «aylanib chiqamiz» в мостике E1 — слово Урока 20, ученик его знает. Зачины и концовка мостика («Bu sirni keyingi darsda yechamiz!») не совпадают с Уроком 20 («Javobi keyingi darsda!»).

## 5. Итог для исполнителя
- **Главнее всего — этот документ:**
  - порядок причин из п. 3;
  - поправки механики из п. 2: `other` для других ошибок, ключи п. 11 S4 R1 только на `hero.<слово>`, `keyMiss` по «Памяти», 10 кусочков в S6, `rewrite2`, `noObj` в ¤3, ReferenceError по месту имени, `newUnd`, скрытое значение не совпадает с учениковым;
  - ключи из п. 4.
- **Затем `02`, раздел 4:** правки A–I (E — с поправкой п. 4).
- **Затем `02`, раздел 3:** все остальные тексты дословно. У `C.s7.rounds[1].why` — только окончательный блок.
- **Затем `01`:** коды экранов, остановки показов, журнал, payload, раздел 5 о движке.
- **Проверить по всему уроку** (`02`, правка I):
  - точка звучит «hero nuqta coins» / «hero точка coins» / “hero dot coins”;
  - знаки: `:` — «ikki nuqta», `{ }` — «jingalak qavslar», `-=` — «minus teng», `+=` — «plyus teng», `==` — «ikkita tenglik belgisi», `>=` — «kamida»;
  - аффикс не стоит у кода: нет «hero'da», «coins ga», «Coins ni», «hero nuqta coins ga»;
  - в речи нет «xato», только «qizil xabar»;
  - «obyekt» и «xususiyat» получают «ya'ni» один раз, в S2 `steps[1]`;
  - RU без рода ученика; род есть только у Коди;
  - числа в речи — словами;
  - имя, значение и число ученика не звучат;
  - вещи и имена RU- и EN-урока берутся из `OUT` (в коде, вариантах, целях и образцах);
  - в мостике E1 нет «obyektlar massivi».
- **Раскладка на 360×640:**
  - S6 — 10 кусочков в два ряда;
  - S5 — коробка с четырьмя парами и строка консоли `{name: 'Kodi', lives: 3, coins: 80, level: 2}`;
  - S6 — две коробки-объекта;
  - в две строки: `C.s4.rounds[0].goal`, `C.s6.goal`, `C.s8.checklist[0]` и `[1]` (на uz длиннее), `C.e1.roles.add`;
  - клавиатура: S4 (длинный ввод в R2), S8 (три поля и чек-лист).

Открытых вопросов нет.
