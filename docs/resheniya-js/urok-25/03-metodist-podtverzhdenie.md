Агент: методист · Область: подтверждение Урока 25 JS «Меняем текст на странице» (`lessons/javascript/14q1-dom-2.jsx`, n: 14, часть k: 1) · Итог: passed. Файлы не менял.

Документ отвечает на тексты редактора `docs/resheniya-js/urok-25/02-redaktor.md` (разделы 1–4, прочитаны целиком) к моему черновику `urok-25/01-metodist.md`.

**Что сверено:**
- `urok-23/03`, п. 4.3 — слой DOM движка;
- `urok-24/03`, п. 5 — NodeList и прогоны; п. 4.3 — мостик E2 Урока 24;
- `urok-23/02` — тексты S8: `name`, `notDoc`, `noQuotes2`, `noQuotesSel`, `docCase`, `badSel`, `whole2`, `cyrSel`;
- `urok-11/02` — `below`, `hint3`;
- `urok-26/01`, п. 5 и 6 — что Урок 26 ждёт от Урока 25.

**Что главнее чего для исполнителя:** этот документ > `02` раздел 4 > `02` раздел 3 > `01`.
- Тексты берутся дословно из `02`, раздел 3, с правками раздела 4 и заменами п. 4 этого документа.
- Механика и порядок причин — по п. 2–3 этого документа.
- Коды экранов, остановки показов, журнал и payload — по `01`.
- Движок — слой `urok-23/03` п. 4.3 и `urok-24/03` п. 5, плюс п. 5 этого документа.

## 1. Правки редактора

### Раздел 4 (A–J): принимаю все; B, C, E — с уточнением
- **A — принимаю.** Скрытый прогон S6 — `[7, 300, 45]`. В табло, видимом и скрытом, не берём числа, которые кончаются на 1–4 (кроме 11–14): иначе ломается русское « очков». Видимые 120 / 95 / 80 — в порядке.
- **B — принимаю с уточнением** (п. 2.2, п. 3 S4 R2).
  - `boxTypo` — когда неизвестное имя без учёта регистра равно `coins` или отличается от него не больше чем на две буквы (расстояние Левенштейна ≤ 2). Во всех остальных случаях — `noQuote4`.
  - Кроме того, все проверки поля, которые говорят, «что будет на странице» (`literal4`, `byHand`, `inQuotes`), перенесены за запуск: они звучат, только если запуск прошёл без ошибки. Иначе `byHand` на `Tangalar + 75` обещал бы «на странице останется это», а там красное сообщение.
- **C — принимаю.** ReferenceError в строке 3 (¤1):
  - `Document` → `docCase`;
  - имя внутри скобок вызова → `noQuotes2`;
  - иначе → `name` (текст Урока 23).

  В строках 4–5 (¤2 / ¤3): `noObj`, затем `boxName`, затем `noQuote8`.
- **D — принимаю.** У `boxName` общий текст.
- **E — принимаю с уточнением.** «… is not a function» в строке 3:
  - вызов ровно `document.<имя>(…)` → `qsCase`;
  - ¤1 не начинается с `document.querySelector(` → `notDoc`;
  - иначе → `other`.

  В строках 4–5:
  - имя перед `(` без учёта регистра — `textcontent` / `innertext` / `innerhtml` → `callProp`;
  - иначе → новый `noCmd` (п. 4.1). Без этого `callProp` («textContent — не команда») звучал бы на `titleEl.setText(…)` и `pet.name()`, где textContent никто не писал.
- **F — принимаю.** В близнецах S3 звучит `C.s3.twinNo`, затем `twin.why`. Реакции `no` основного раунда к близнецам не применяются.
- **G — решение: `window.name` движок не повторяет.** Так же решено для именованного доступа `window.<id>` (`urok-23/03`, п. 4.3.11): глобальных свойств `window` в движке нет. `titleEl.textContent = name` → ReferenceError → `noObj`. Это отличие от Chrome; оно записано в `test/cases.mjs` (п. 5.12).
- **H — принимаю.** `wrongProp` — общий для S4 и S8, в S8 `caseProp` — «sahifadagi matnga».
- **I — принимаю.** `elInText` и `wholeObj` описывают надпись словами. В S1 звучит «Tangalar oltmish».
- **J — принимаю.** Список проверок перенесён в итог (п. 7).

### Раздел 1 (ответы на 11 вопросов): согласен со всеми, одна поправка
- **П. 7:** в русском уроке вариант R3 — «В консоли: «Привет»», а не «Салом». Текст берётся из `OUT.hello` своего языка: Salom / Привет / Hello. Ключ `OUT.conSays` остаётся как в разделе 3.
- **П. 10:** название Урока 26 закрепляется этим документом:
  - uz «Elementning class va ko'rinishini o'zgartiramiz»;
  - ru «Меняем классы и вид»;
  - en «Changing classes and appearance».

  Урок 26 ставит его в META (п. 6.9).

### Раздел 2 (15 замечаний): согласен со всеми
- 1 — S1 отвечает мостику 24 (п. 6.1);
- 2 = A; 3 = B; 4 = C; 5 = D; 6 = E; 7 = I; 8 = H; 10 = F; 11 = G;
- 9 — принимаю новый текст `selfRef`. Условие теперь проверяется по странице (п. 3 S4 R2), а не по записи;
- 12, 13 — проверено, тексты урока без рода ученика, ввод ученика не звучит;
- 14 — риски длины перенесены в итог (п. 7);
- 15 — новые слова принимаю как черновые, их проверит независимая оценка.

### Что отклоняю
- **`C.s7.below` («как в Уроке 11») в Уроке 25 не используется.** Его текст говорит о синтаксической ошибке, после которой «ни одна строка не выполняется». В S7:
  - R1 и R3 — без ошибки;
  - R2 — ошибка выполнения в последней строке, ниже неё строк нет.

  Нажатие на строку 4 (`}`) в R3 → новый `endOk` (п. 4.1).
- **`C.s8.msgs.whole2` Урока 23 не используется.** Его текст «во второе место» в Уроке 25 неправда: в строке 3 одно поле. Вместо него — новый `whole8` (п. 4.1).

## 2. Что меняется в механике по сравнению с `01`
1. **S3.** После ответа идёт запуск, затем реакция:
   - верно — `right[k]`;
   - неверно — `no.<ключ>`;

   затем `why`. В R1 после этого звучит `C.s3.riddle`. При промахе даётся близнец: ответ → запуск → `right[k]` или `twinNo` + `twin.why`.
2. **S4 R2.** Порядок изменён (п. 3):
   - до запуска остаются только `empty`, `CYR_JS`, `whole5`;
   - после запуска — сначала ошибки, затем проверки записи и страницы;
   - `elInText`, `noLabel`, `selfRef` проверяются по видимой странице;
   - ReferenceError → `boxTypo` / `noQuote4` вместо `noQuote` Урока 21.
3. **S6.** Скрытый прогон `[7, 300, 45]`.
4. **S7 R3.** Строка 4 → `endOk`.
5. **S8.**
   - `whole8` вместо `whole2`;
   - новый `outer8` до запуска;
   - ранняя SyntaxError делится по строке: в строке 3 → новый `syntaxQ`, в строках 4–5 → `syntax`;
   - ReferenceError — по C;
   - TypeError — по E и `noCmd`;
   - `nullEl` — только если ¤1 начинается с `document.querySelector(`;
   - `badSel` — ошибка выполнения (`Failed to execute 'querySelector'`), а не ранняя SyntaxError;
   - `boxAssign` не срабатывает, если справа стоит `document.…`;
   - `name` — по G.
6. **Голос.** Правки I и H.

## 3. Окончательный порядок причин для исполнителя
Общее для всех экранов:
- успех проверяется первым;
- `v` — ввод после `trim`, «;» в конце срезается, «умные» кавычки — как обычные;
- «вне кавычек» — вне `"…"`, `'…'`, `` `…` ``;
- «ранняя SyntaxError» — код не выполнялся ни одной строкой;
- «Cannot access … before initialization» и другая ошибка выполнения → `other`.

Ввод ученика не звучит ни в одной причине, `sayHide` не нужен.

### S3 — что станет со страницей (выбор из мини-страниц)

| Раунд | Верный | Варианты → ключ |
|---|---|---|
| R1 (`coinsEl = "…"`) | 1 «Страница не поменялась» | 0 `OUT.pageSays` → `kodi` · 2 `OUT.redErr` → `err` · 3 `OUT.pEmpty` → `empty` |
| близнец R1 (`title = "Bozor"`) | 2 | `twinNo` + `twin.why` |
| R2 (`textcontent`) | 0 «Страница не поменялась» | 1 `OUT.pageSays` → `case` · 2 `OUT.redErr` → `err2` · 3 `OUT.pEmpty` → `empty` |
| близнец R2 (`TextContent`) | 1 | `twinNo` + `twin.why` |
| R3 (`#msg`, null) | 2 `OUT.redErr` | 0 `OUT.pageSays` (`OUT.hello`) → `appear` · 1 `OUT.pageSameQuiet` → `silent` · 3 `OUT.conSays` (`OUT.hello`) → `con` |
| близнец R3 (`.coins`) | 0 `OUT.redErr` | `twinNo` + `twin.why` |

- В близнецах про заголовок вместо `OUT.pEmpty` — `OUT.hEmpty`.
- Подсказки: `hints[0]`, `hints[1]`, третья ступень — показ «Памяти» после строки 1 + `hint3`.
- После R3 — `C.s3.ok`.

### S4 R1 — `title.¤ = "Bozor";`
0. **Успех:** текст `h1` на странице — `OUT.bazaar`, ошибки нет. Сюда входят `innerText` и `innerHTML`.
1. `empty`.
2. `CYR_JS`.
3. `whole4` — в `v` есть `=`, кавычка или `title`.
4. `outer` — `v` ровно `outerHTML` или `outerText`. Движку `outerHTML` не нужен.
5. `caseProp1` — `v` без учёта регистра `textcontent`, но не `textContent`.
6. Запуск. Ранняя SyntaxError → `syntax1`.
7. Ошибка выполнения → `other`.
8. `wrongProp` — ошибки нет, текст `h1` прежний.
9. `other`.

**Почему тексты не врут:**
- `h1` на странице есть всегда, поэтому запись в любое другое имя — тихая, и текст не меняется;
- без ошибки возможны только два исхода: «Bozor» или прежний текст;
- `wrongProp` верен и на `id`, `value`, `hidden`, `innerhtml`, `classList`.

### S4 R2 — `coinsEl.textContent = ¤;`
Прогоны: видимый `coins = 75`, скрытые 10 и 120. Таблица — `UI.expected` / `UI.colPage`.

0. **Успех:** текст `p#coins` во всех прогонах ровно `OUT.coinsLabel` + coins. Сюда входят шаблонная строка с `${coins}` и `String(coins)`.
1. `empty`.
2. `CYR_JS`.
3. `whole5` — в `v` есть `textContent =` (не `==`) или `v` начинается со слова `let`.
4. Запуск. Ранняя SyntaxError → `syntax2`.
5. ReferenceError «… is not defined», имя не стоит перед `(`:
   - имя близко к `coins` (без учёта регистра, Левенштейн ≤ 2) → `boxTypo`;
   - иначе → `noQuote4`.
6. Любая другая ошибка выполнения → `other`.

Дальше — только при запуске без ошибки:

7. `literal4` — всё поле — одна строка в кавычках или шаблон без `${`.
8. `byHand` — в `v` есть цифра, а отдельного имени `coins` вне кавычек нет.
9. `inQuotes` — `coins` встречается только внутри кавычек.
10. `elInText` — текст абзаца в видимом прогоне содержит `[object HTML`.
11. `noLabel` — текст абзаца в видимом прогоне ровно число из `coins`.
12. `selfRef` — текст абзаца в видимом прогоне содержит прежний текст `OUT.coins` («Tangalar: 50»).
13. По видимому прогону:
    - `format` — текст равен цели, если не считать пробелы;
    - `order` — текст равен числу и подписи, с пробелами или без.
14. `hidden` — видимый прогон верный, скрытый нет. Затем таблица.
15. `other` (`C.s4.msgs.other`).

**Почему тексты не врут:**
- `literal4`, `byHand`, `inQuotes` звучат только без ошибки, значит, надпись на странице правда стоит;
- `noLabel`, `elInText`, `selfRef` описывают то, что видно на странице;
- «Bunday quti yo'q» в `boxTypo` и `noQuote4` правда на любом неизвестном имени.

### S6 — сборка (место × кусочек → ключ)
Как в `01`, тексты из `02`:

| Место | Кусочек → ключ |
|---|---|
| 1 | `rows.textContent` → `listWhole` · `rows[i]` → `cellWrite` · `rows[i].textcontent` → `caseProp` · `scores[i]` / `scores` / `120` / `i` → `swap` · другие → `p1` |
| 2 | `===` → `cmp` · `+=` → `append` · другие → `p2` |
| 3 | `scores` → `wholeArr` · `120` → `handNum` · `i` → `idx` · другие → `p3` |

- Второй промах на том же месте → `hints[1]`, третий → `hints[2]` (образец), четвёртый → `hintLit` и подсветка кусочка.
- После сборки — автозапуск, скрытый прогон `[7, 300, 45]`, таблица прогонов.

### S7 — найди и почини (FixLine)

| Раунд | Верная строка | Не та строка → ключ | Неверные исправления → ключ |
|---|---|---|---|
| R1 | 2 | 1 → `selOk` | `TextContent` → `fixNo.case` · `==` → `fixNo.cmp` |
| R2 | 1 | 2 → `msgOk2` | `.coins` → `fixNo.dot` · `coins` без знака → `fixNo.tag` |
| R3 | 3 | 1 → `selOk3` · 2 → `loopOk` · 4 → `endOk` | `items[0]` → `fixNo.one` · `items[i] =` → `fixNo.cell` |

- Подсказки: `rounds[i].hint1`, `hint2`, затем `hint3Line` / `hint3` Урока 11.
- `why` звучит после верного исправления; после R3 — `C.s7.ok`.

### S8 — своя карточка (¤1 — строка 3, ¤2 и ¤3 — строки 4 и 5)
`A` — объект карточки (`pet` / `car` / `hero`), `K` — его число (`age` / `speed` / `coins`). Скрытый прогон: строка 1 → `{ name: "P", K: 9 }`.

0. **Успех:** ошибки нет, и в обоих прогонах текст `h1` ровно `A.name`, текст `#info` ровно подпись + `A.K`.
   - ¤2 и ¤3 — в любом порядке.
   - Засчитываются `getElementById("info")`, `innerText` и `innerHTML`.

**До запуска:**

1. `empty1` / `empty2` / `empty3`.
2. `CYR_JS` (вне кавычек, все поля); `cyrSel` (кириллица в кавычках ¤1).
3. ¤1:
   - начинается со слова `let` / `const` или содержит `infoEl =` → `whole8`;
   - содержит `querySelectorAll` → `qsaOne`.
4. ¤2 / ¤3:
   - начинается со слова `let` / `const` → `newBox`;
   - содержит `.outerHTML` или `.outerText` → `outer8`;
   - начинается с `titleEl` / `infoEl`, за ним одиночный `=`, а справа не `document.` → `boxAssign`;
   - после `<коробка>.<слово>` стоит `==` или `===` → `cmp`.

**После запуска:**

5. Ранняя SyntaxError:
   - в ¤1 сразу после `(` стоит `#` или `.` → `noQuotesSel`;
   - ошибка в строке 3 → `syntaxQ`;
   - иначе → `syntax`.
6. ReferenceError «… is not defined»:
   - в строке 3: имя `Document` → `docCase`; имя внутри скобок вызова → `noQuotes2`; иначе → `name`;
   - в строке 4 или 5: имя `name` или K → `noObj`; имя стоит перед `.` → `boxName`; иначе → `noQuote8`.
7. TypeError:
   - «Cannot set / read properties of null», и ¤1 начинается с `document.querySelector(` → `nullEl`;
   - «… is not a function» в строке 3: вызов ровно `document.<имя>(` → `qsCase`; ¤1 не начинается с `document.querySelector(` → `notDoc`; иначе → `other`;
   - «… is not a function» в строке 4 или 5: имя перед `(` без учёта регистра `textcontent` / `innertext` / `innerhtml` → `callProp`; иначе → `noCmd`;
   - любая другая TypeError → `other`.
8. «Failed to execute 'querySelector'» → `badSel`.
9. Другая ошибка выполнения → `other`.

**По видимому прогону, ошибки нет:**

10. В ¤2 / ¤3:
    - есть `.<слово> =`, слово без учёта регистра `textcontent`, но записано не так → `caseProp`;
    - есть `.<слово> =`, слово — не `textContent` / `innerText` / `innerHTML` и не они в другом регистре → `wrongProp`.
11. Текст `h1` прежний («?») → `noTitle`.
12. Текст `#info` прежний → `noInfo`.
13. Текст `h1` — то, что нужно абзацу, а текст `#info` — имя → `swap`.
14. На странице есть `[object Object]` → `wholeObj`.
15. Текст `#info` равен цели, если не считать пробелы, → `format`.
16. Текст `#info` ровно число из K → `noLabel2`.
17. Текст `h1` не `A.name` → `valTitle`.
18. Текст `#info` не цель → `valInfo`.

**По скрытому прогону** (видимый верный, скрытый нет):

19. В ¤2 или ¤3 имя карточки стоит в кавычках или её число — цифрами вне кавычек → `handText`; иначе → `hidden`. Затем таблица.
20. `other`.

**Почему тексты не врут:**
- `caseProp` и `wrongProp` звучат только без ошибки, значит, элемент был и запись правда тихая;
- `nullEl` звучит, только если null дал поиск в ¤1 (`h1` в строке 2 находится всегда);
- `noCmd` правдив на любом вызове, которого нет;
- `boxName` правдив и на опечатке в имени объекта;
- `name` по решению G уходит в `noObj`.

Чек-лист:
- [0] заголовок верный в видимом прогоне;
- [1] абзац верный в видимом прогоне;
- [2] ошибки нет;
- [3] [0] и [1] верны и в скрытом прогоне.

## 4. Новые и изменённые ключи (uz первым)

### 4.1. Новые
```
C.s7.rounds[2].endOk → L3("Bu qator siklni yopadi, xolos: unda tuzatadigan narsa yo'q.", 'Эта строка только закрывает цикл — чинить в ней нечего.', 'This line only closes the loop: there’s nothing to fix in it.')
C.s8.msgs.whole8 → L3("Bo'sh joyga faqat qidiruv yoziladi: let va quti nomi allaqachon bor.", 'В пропуск — только поиск: let и имя коробки уже есть.', 'Only the search goes in the gap: let and the box name are already there.')
C.s8.msgs.outer8 → L3("Bu xususiyat element ichidagi matnni emas, butun elementni almashtiradi. Element ichidagi matn — textContent.", 'Это свойство заменит весь элемент, а не только текст в нём. Текст внутри элемента — textContent.', 'That property would replace the whole element, not just its text. The text inside an element is textContent.')
C.s8.msgs.syntaxQ → L3("JavaScript qidiruv qatorini tushunmadi. Tekshiring: document, nuqta, querySelector, qo'shtirnoq ichidagi selektor va yopilgan qavslar.", 'JavaScript не понял строку поиска. Проверь: document, точка, querySelector, селектор в кавычках и закрытые скобки.', 'JavaScript didn’t understand the search line. Check: document, a dot, querySelector, the selector in quotes and closed brackets.')
C.s8.msgs.noCmd → L3("Bu yerda bunday buyruq yo'q. Element matni qavssiz o'zgartiriladi: quti, nuqta, textContent, tenglik belgisi, qiymat.", 'Такой команды здесь нет. Текст элемента меняют без скобок: коробка, точка, textContent, знак равно, значение.', 'There’s no such command here. An element’s text is changed without brackets: the box, a dot, textContent, an equals sign, the value.')
```

### 4.2. Изменённые
- В русском уроке `OUT.hello` — «Привет», и код S3 R3 в RU — `msg.textContent = "Привет";`. Ответ 02 раздела 1 п. 7 («Салом») не действует.
- `C.s7.below` и `C.s8.msgs.whole2` в уроке не используются (п. 1, «Что отклоняю»).

### 4.3. Как в `02`, без изменений
Все остальные ключи раздела 3 `02`:
- `UI`, `JE_UI`, `OUT`;
- S1–S7, E1;
- S8 вместе с `boxTypo`, `noQuote4`, `noQuote8`, `boxName`, `selfRef` в редакции раздела 2, `wrongProp`, `caseProp`.

Ссылки на Урок 23 (`cyrSel`, `noQuotesSel`, `docCase`, `badSel`, `name`, `notDoc`, `noQuotes2`) — тексты `urok-23/02`.

### 4.4. Что затрагивает другие уроки
- `noQuote8` («Такой коробки нет. Если это текст, возьми его в кавычки.») — общий ключ для неизвестного имени справа от знака равно. Урок 26 берёт его ссылкой (п. 6.8).
- Название Урока 26 — п. 1, раздел 1, п. 10.

## 5. Что нужно движку сверх слоя DOM Урока 23 и NodeList Урока 24
1. **`el.textContent` — чтение:** текст узла и потомков. Урок читает только у листовых элементов (`h1`, `p`, `li`). Пробельные узлы контейнеров движок может не воспроизводить — записать это как ограничение.
2. **`el.textContent = v` — запись:**
   - дети элемента заменяются одним текстом, модель страницы и окно браузера обновляются;
   - **`index.html` в редакторе не меняется**, коробка в «Памяти» не меняется;
   - приведение как в Chrome: число → строка; `null` / `undefined` → `""`; объект → `[object Object]`; NodeList → `[object NodeList]`; элемент → `[object HTML…Element]`;
   - `+=` работает;
   - у шага — `domSet: { node, prop, old, val }`.
3. **`innerText` и `innerHTML`** — запись и чтение у листовых элементов, как `textContent`. Значение `innerHTML` со знаком `<` разбирается тем же разбором, что `index.html`. `outerHTML` / `outerText` урок ловит до запуска, выполнять их не нужно.
4. **Свои свойства (expando), как в Chrome:**
   - запись в любое другое имя у элемента (`textcontent`, `text`, `value` у `h1` / `p` / `li`) — тихо, страница прежняя, чтение отдаёт записанное;
   - у NodeList — то же;
   - `list[i] = v` и запись свойства у строки (`"?".textContent = …`) — тихо, без изменений.

   Настоящие `id`, `className`, `hidden`, `style`, `classList` общий движок делает к Уроку 26. Пока их нет, они работают как expando. Тексты Урока 25 правдивы в обоих случаях: текст элемента не меняется.
5. **Ошибки:**
   - `TypeError: Cannot set properties of null (setting '<имя>')`;
   - чтение — `Cannot read properties of null (reading '<имя>')` (уже есть в 23/03);
   - `TypeError: <путь> is not a function` на вызове свойства;
   - `a.textContent() = …` → ранняя `SyntaxError: Invalid left-hand side in assignment`;
   - у ранней SyntaxError — номер строки, он нужен для `syntaxQ`.
6. **Подсветка смены:**
   - у изменённого элемента на странице — класс `is-ch` (жёлтая вспышка, около 1 с);
   - прежний текст на миг остаётся над новым зачёркнутым (`is-old`);
   - `is-new` остаётся за новыми строками кода и элементами скрытых вариантов страницы (Урок 24).
7. **«Hisob»:**
   - запись — правая часть по шагам, последний шаг `<ярлык>.<свойство> ← <значение>` (`p#coins.textContent ← "Tangalar: 60"`);
   - чтение — `items[i].textContent → items[0].textContent → "Qilich"`;
   - `readsAt` подсвечивает рамку читаемого элемента.
8. **«Память»:**
   - коробка, в которую положили строку вместо элемента, теряет синюю рамку и получает подпись типа строки Урока 3;
   - ярлык коробки-элемента по-прежнему строится из тега, id и классов (Урок 23), запись текста его не меняет.
9. **`console.log(el)` после записи** печатает элемент с текущим текстом (`<p id="coins">Tangalar: 60</p>`).
10. **Мини-страницы в Predict (S3):** маленькое окно с одним элементом и подписью (`OUT.pageSays` / `pageSame` / `pEmpty` / `hEmpty` / `pageSameQuiet`) и варианты `OUT.redErr`, `OUT.conSays`.
11. **`runSet` по странице:**
    - результат прогона — тексты нужных элементов после выполнения;
    - скрытые прогоны меняют только строку 1 кода (S4 R2, S6, S8);
    - столбец таблицы — `UI.colPage`.
12. **Глобальные свойства `window` (`name` и др.) не повторяются** — ReferenceError (решение G). Шаблонные строки движок уже знает. `String(x)` нужен: это честный ответ в S4 R2.
13. **Случаи для `test/cases.mjs`:**
    - чтение и запись `textContent`;
    - запись числа, `null`, `undefined`, объекта, NodeList;
    - `textcontent` — тихо;
    - `items.textContent = …` — тихо;
    - `items[0] = …` — тихо;
    - `null.textContent = …` и чтение у `null`;
    - `+=`;
    - `innerHTML` с `<b>`;
    - `el.textContent("x")`;
    - `title.textContent() = "x"`;
    - `"?".textContent = "x"` — тихо;
    - `name` → ReferenceError;
    - `` `Tangalar: ${coins}` ``;
    - `String(coins)`.

## 6. Сверки

### 6.1. S1 ↔ мостик E2 Урока 24 (`urok-24/03`, п. 4.3)
- Мостик Урока 24: «Keyingi darsda sahifa biz xohlagan gapni ayta boshlaydi!» / «На следующем уроке страница заговорит нашими словами!»
- S1 `say` Урока 25: «So'zimning ustidan chiqaman: bugun sahifa biz xohlagan gapni aytadi!» / «Держу слово: сегодня страница заговорит нашими словами!» / «I keep my word: today the page will say what we want!»

Обещание подхвачено. Страница S1 — лавка Урока 24 без изменений, тот же `OUT`. Стык верный.

### 6.2. E1 ↔ Урок 26 «Меняем классы и вид»
Мостик E1 (`C.e1.say[k:null]` из `02`): «Endi sahifa biz xohlagan gapni aytadi. Ko'rinishi esa o'sha-o'sha: rang ham, tugma ham avvalgidek. Tugmani koddan boshqa rangga bo'yash yoki yashirish mumkinmi? Buni keyingi darsda tekshiramiz!»
- Обещано только «перекрасить или спрятать». Это совпадает с ожиданием `urok-26/01`, п. 6.4: «текст меняем, а вид — пока нет».
- Внизу печатно — `UI.nextLesson` + `UI.next` (название из п. 1).

### 6.3. Ответы на `urok-26/01`, п. 6 — по одному решению
1. **Подача изменённой страницы.**
   - В Уроке 25 панели Elements нет. `index.html` остаётся файлом и не меняется. Изменение видно на странице в окне браузера (`is-ch`, п. 5.6) и в консоли через `console.log(el)` (п. 5.9).
   - Мысль «файл не меняется» звучит дважды:
     - S2 `steps[2]`: «index.html fayliga qarang: u yerda hamon ellik. JavaScript brauzerdagi sahifani o'zgartiradi, faylga esa tegmaydi. Har bir ishga tushirish fayldan boshlanadi.»
     - E1 `say[write]`.
   - Если Урок 26 вводит живую панель Elements, его S1 вводит её одной фразой и опирается на уже знакомое «index.html fayli o'zgarmaydi».
2. **Подсветка изменённого.** На странице — `is-ch` (жёлтая вспышка) и `is-old` (прежний текст зачёркнут). `is-new` — новые строки кода и добавленные элементы. Урок 26 даёт `is-ch` элементу, у которого сменились class или style, а изменённой части строки Elements — `is-new`.
3. **Запись в каждый элемент списка циклом** — есть:
   - S5 запуск 2: `items[i].textContent = (i + 1) + ". " + items[i].textContent;`;
   - S6: `rows[i].textContent = scores[i] + " ochko"`;
   - S7 R3.

   Урок 26 может ссылаться на это как на знакомый образец.
4. **Мостик E1** — дословно в п. 6.2. H2 `say[0]` Урока 26 отвечает на «перекрасить кнопку или спрятать её».
5. **Страница Урока 25** — лавка Урока 24 (`h1` «Do'kon», `p#coins`, три `p.item`, две `button.buy`) в S1–S5 и S7. В S6 — табло «Rekordlar», в S8 — карточка (`h1` «?», `p#info`).
   - Мостик говорит о кнопке лавки, поэтому H2 Урока 26 берёт лавку в исходном виде («Tangalar: 50»): каждый экран начинается с исходной страницы.
   - Меню Урока 23 Урок 26 может брать на других экранах.
6. **Вкладка `style.css`** — в Уроке 25 её нет: вкладки только `index.html` и `script.js`, вид лавки — базовый CSS окна, ученику не показан. Фраза «вид лежит в своём файле» в S1 Урока 26 нужна.
7. **«Hisob» и «Память» при присваивании свойства:**
   - «Hisob» — правая часть по шагам, последний шаг `<ярлык>.<свойство> ← <значение>`. Урок 26 пишет так же: `button.level.style.backgroundColor ← "gold"`;
   - «Память» — ярлык коробки-элемента из тега, id и классов. Запись текста его не меняет, запись класса в Уроке 26 меняет. Правила совпадают.
8. **Общие ключи полей-значений** — ссылкой берётся только `noQuote8`: «Bunday quti yo'q. Agar bu matn bo'lsa, uni qo'shtirnoqqa oling.» / «Такой коробки нет. Если это текст, возьми его в кавычки.» / «There’s no such box. If it’s text, put it in quotes.» Он правдив на любом неизвестном имени справа от знака равно, в том числе на `style.color = red`. Остальные ключи значений Урока 25 говорят о `coins`, подписи или textContent и подходят только к своим экранам. Урок 26 пишет свои.
9. **Название Урока 26 в META** — uz «Elementning class va ko'rinishini o'zgartiramiz», ru «Меняем классы и вид», en «Changing classes and appearance».

## 7. Итог для исполнителя
- Экраны S1–S8 и E1 — 9 экранов. Коды, остановки показов, журнал и payload — по `01`, причины — по п. 3, тексты — `02` раздел 3 с п. 4.
- Payload: `solved` (сам / с помощью / не сделал) по S3, S4, S6, S7, S8; `twinMisses`, `riddleAnswer` (S3), `hiddenFail` (S4 R2, S8); `ownCard` { card, code }; `artifact: { type: 'js-dom-text', code }`; `store.j14Prog`.
- **Проверить по всему уроку (правка J):**
  - `textContent` получает «ya'ni» один раз (S2 `steps[0]`);
  - формула «quti almashadi / element matni o'zgaradi» везде одна;
  - аффикс не клеится к коду;
  - регистр на слух сказан словами;
  - «xato» в речи нет, печатно — `OUT.redErr`;
  - RU без рода ученика;
  - тексты страниц, подписей, карточек и образцов — из `OUT` своего языка, имена class и id английские;
  - ни одна третья ступень (`sign.textContent`, `"Jonlar: " + lives`, `cards[j].textContent = names[j] + "!"`, `toy`, `#price`) не совпадает с ответом;
  - в звучащих ключах нет символов `+ = < > / { } ( ) ;` и квадратных скобок.
- **Числа:** в русских текстах с « очков» нет чисел на 1–4 (кроме 11–14).
- **Раунды:** `lad.clear()` при новом раунде; повтор той же причины снова открывает панель (`zwOdd`).
- **Раскладка 360×640:**
  - S2 и S5: редактор, страница и «Память» на одном экране;
  - S3: мини-страницы в сетке 2×2; uz «Sahifa o'zgarmadi, xabar yo'q» — в две строки;
  - S6: 11 кусочков;
  - S8: 5 строк кода, три поля, чек-лист; `C.s8.checklist[1]` и `C.s4.rounds[1].goal` — в две строки;
  - E1: плашка `write` — в две строки;
  - клавиатура: S4, S8.

  CSS урока подключается после CSS Урока 24, последним — `../js1/jfix.css`.
- **После сборки** — `tekshir.mjs` по исходнику и прогон с сервисом озвучки: как звучат «textContent», «coinsEl», «c harfi», «T harfi».

Открытых вопросов нет.
