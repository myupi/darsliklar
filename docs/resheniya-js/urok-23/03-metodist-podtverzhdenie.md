Агент: методист · Область: подтверждение Урока 23 JS «DOM: querySelector» (`lessons/javascript/13q1-dom-1.jsx`, n: 13, часть k: 1) · Итог: passed. Файлы не менял.

Это ответ на тексты редактора (`docs/resheniya-js/urok-23/02-redaktor.md`, разделы 1–5) к моему черновику `01-metodist.md`.

**Что сверено:**
- мостик E2 Урока 22 — по `urok-22/03`, п. 4;
- слова и правила — по `urok-21/03`, `urok-20/03`, `urok-19/03`;
- мой черновик Урока 24 (`urok-24/01`) — он опирается на ключи и страницу этого урока. Что затронуто, сказано в п. 4.4.

**Что главнее чего для исполнителя:** `03` > `02` раздел 5 > `02` раздел 4 > `02` раздел 3 > `01`.
- Тексты берутся дословно из `02`, раздел 3, с заменами из раздела 5:
  - `C.s1.say`, `C.s2.say` — новые;
  - правка F — новая формулировка;
  - «Kutgan kunimiz keldi» из списка зачинов убрано.
- RU у `C.e1.say[k:'own']` — вариант из пометки под E1: «А вот что нашлось на странице героя: элемент в коробке, а на странице он в синей рамке.»
- Механика и порядок причин — по п. 3 этого документа.
- Коды экранов, остановки показов, журнал и payload — по `01`.
- Движок — по п. 4.3 этого документа.

## 1. Правки редактора

### Раздел 4 (A–J) и раздел 5: принимаю все, A — с поправкой
- **A — принимаю с поправкой.** Тексты `noHash`, `dotId`, `noDot`, `hashCls` — общие, без имени. В таком виде они правдивы в S5, S6 и S8.
  - Поправка: в S5 `noHash` срабатывает только на поле ровно `start`, `noDot` — только ровно `hint`. Регистр не игнорируется.
  - В `01` было «в любом регистре». Тогда на `Start` текст «в HTML это имя записано как id» был бы неточен: в HTML имя написано по-другому.
  - `Start` и `Hint` уходят в `nullOther` / `nullOther2`: «посмотри в HTML, как записан…» — правда.
- **B — принимаю.** В S8 свой `noQuotes2`, без имени. Он срабатывает только на ReferenceError «… is not defined».
- **C — принимаю.** TypeError «… is not a function» в S8 делится:
  - вызов ровно `document.<имя>(…)` → `qsName`;
  - иначе → `notDoc`. Сюда попадают `console.querySelector(…)`, `"#buy".querySelector(…)`, `document.body.querySelectr(…)`.
- **D — принимаю.** В близнецах S3 при промахе звучит `C.s3.twinNo`, затем `twin.why`. Реакции основного раунда к близнецам не применяются.
- **E — принимаю и расширяю.** При входе в S5, S6 и S7 страница меню сбрасывается в исходный порядок (`p#score` выше `p.hint`). На этом порядке держатся `firstP` (S5 R2), `first` (S5 R1) и ответ S6.
- **F — принимаю в редакции раздела 5.3.**
  - S1 `say` повторяет мостик `urok-22/03`, п. 4: «код доберётся до страницы и научится находить на ней нужное».
  - Обещание сдержано в S2 (заголовок) и S5 R1 (кнопка «Boshlash»).
- **G — принимаю.** Карточка S8 «Birinchi ko'rsatkich» заменена на «Jonlar» / «Жизни» / “Lives”.
  - Пунктир — на `p.stat` «Jon: 3».
  - Засчитываются `.stat`, `p`, `p.stat`: все три находят верхний абзац. `h1` абзацем не считается, поэтому `p` находит именно «Jon: 3».
- **H — принимаю.** `JE_UI.nullType` — «hech narsa» / «ничего» / “nothing”.
- **I — принимаю.** Регистр на слух не различается. Ни одна реплика на него не опирается: везде сказано словами — «katta harf», «S harfi katta», «kichik harflar bilan».
- **J — принимаю.** Список проверок перенесён в итог (п. 5).
- **5.1 и 5.2 — принимаю.** Новые `C.s1.say` и `C.s2.say` дословно. Зачин «O'tgan safar aytgandim» не совпадает с Уроками 13–22.

### Раздел 1 — ответы на 11 вопросов: согласен со всеми
1. «qidiradi», «topadi», «topildi / topilmadi»; «element» без «sahifa»; «ko'k ramka» / «синяя рамка», «punktir ramka» / «пунктир».
2. `document`, `querySelector` звучат как написаны, без «kveri». Вызов — «document nuqta querySelector». Длинное чтение с аргументом — не больше раза на экран. Плохое чтение голосом чинится в каноне, не текстом урока.
3. `null` — как есть, один раз «ya'ni «hech narsa»» (S4 `steps[0]`). Слово «nol» в уроке не звучит вообще.
4. DOM — один раз в S2 `steps[0]`: «Buni DOM deyishadi.» Дальше — только печатно.
5. Селекторы — слова CSS Урока 3: «teg / class / id selektori», «nuqta», «panjara belgisi», «qo'shtirnoq ichida».
6. Правило поиска — «HTML kodini yuqoridan pastga o'qiydi va birinchi mos keladiganini oladi».
7. Зачины — новые. «Kutgan kunimiz keldi» убрано разделом 5.1.
8. `OUT` страниц — как в разделе 3; карточка «Jonlar» (правка G).
9. «DOM: querySelectorAll» — печатно на трёх языках.
10. Образы: продавец и куртка; «yelkasini qisib, «yo'q» deydi».
11. Аффикс к `querySelector`, `null`, `document`, `h1`, `#start` не клеим.

### Раздел 2 — замечания: принимаю целиком
- п. 1 — мостик (правка F);
- п. 2 — регистр на слух (I);
- п. 3 — общие тексты (A);
- п. 4 — `noQuotes2` (B);
- п. 5 — `notDoc` (C);
- п. 6 — близнецы (D);
- п. 7 — `cyrSel` до `badSel`, текст просит латиницу и ничего не обещает;
- п. 8 — RU без рода, `own` в E1;
- п. 9 — ввод ученика не звучит;
- п. 10 — длина строк уходит в раскладку;
- п. 11 — новые слова помечены как draft.

О `nameBusy` для `console`: Chrome разрешил бы `let console`, но тогда сломалась бы строка 2 с `console.log`. «Это имя занято» правдиво в смысле урока: `console` — встроенная коробка. Отдельный текст не нужен.

## 2. Что меняется в механике по сравнению с `01`

**Из `02`:** правки A (с поправкой), B, C, D, E, F, G, H, I, J, разделы 5.1–5.3.

**Моё (по сверке «тексты не врут на любом вводе»):**
1. **S5:** `noHash` / `noDot` срабатывают только на точное имя (поправка к A).
2. **S8: новый ключ `otherMethod`** (п. 4.1). Он стоит до `noQs` и срабатывает, если в ¤2 есть `getElementById`, `getElementsByClassName`, `getElementsByTagName` или `getElementsByName`.
   - Движок выполняет эти команды, как Chrome (п. 4.3).
   - Без отдельной причины `document.getElementById("buy")` прошёл бы успехом, хотя чек-лист [1] требует `querySelector`.
   - Успех S8 теперь включает условие: в ¤2 есть `document.querySelector(`.
3. **S8: ReferenceError «Cannot access … before initialization»** (`let pic = document.querySelector(pic)`) уходит в `other`. Текст `noQuotes2` («JavaScript принял за имя коробки») о ней был бы неправдой: коробка есть, просто ещё не готова. Так же сделано в Уроке 21, п. 2.1.
4. **S8: `notEl`** срабатывает на любое значение в коробке, кроме элемента и `null`: список `querySelectorAll`, строку, число, `undefined`.
5. **Селекторы, которые Chrome принимает, а движок `01` не знал**, больше не дают ложный `badSel`. Так бывает, если ученик напишет `[id=start]` или `button:last-child`. Движок разбирает их честно (п. 4.3).
6. **S5–S7: страница сбрасывается в исходный порядок** (расширение E).

**Без изменений с `01`:**
- дуга из 9 экранов;
- коды S1–S8;
- раунды и близнецы S3;
- запуски S2 и S4;
- кусочки S6, раунды S7;
- страница профиля S8;
- `store.j13Prog`, `artifact js-dom-select`;
- «успех до причин», `lad.clear()`, `zwOdd`.

## 3. Окончательный порядок причин для исполнителя

**Обозначения:**
- `v` — ввод после trim, без «;» в конце;
- `CYR_JS` — кириллица вне кавычек; `cyrSel` — кириллица внутри кавычек селектора;
- «найдено» — значение коробки после строки 1;
- причины проверяются только при неуспехе и строго по порядку.

### S3 — нажатие на странице: причина по нажатому элементу

| Раунд | Код (страница) | Верно | Нажатие → ключ | Близнец |
|---|---|---|---|---|
| R1 | `"button"` (исходная) | `1-daraja` | «Boshlash» → `kodi`; «2-daraja», «3-daraja» → `notFirst`; `h1`, `p` → `notBtn` | `".level"` → `1-daraja` |
| R2 | `"#start"` (исходная) | «Boshlash» | любой другой → `idOnly` | `"#score"` → абзац с очками |
| R3 | `"p"` (строки `p#score` и `p.hint` поменяны) | «Darajani tanlang» | «Ochko: 0» → `order`; другие → `notP` | `"button"` (строка `button#start` первой среди кнопок) → «Boshlash» |

- После любого ответа R1: запуск → реакция → `C.s3.riddle` со сканом → близнец, если был промах.
- Промах в близнеце: `C.s3.twinNo`, затем `twin.why`, в журнал — `correct: false`.
- После R3 — `C.s3.ok`.
- **Сверено:** каждая реакция правдива для своей страницы.
  - `kodi` и `notFirst` — выше нажатой кнопки правда есть первая.
  - `order` — строки правда поменяны.
  - `twinNo` ничего не утверждает.

### S5 R1 — `document.querySelector("¤")`, цель `button#start`
**Успех:** найден `button#start`. Засчитываются `#start`, `button#start` (тег в любом регистре) и любой другой допустимый селектор, который находит именно его.

1. `empty`
2. `cyrSel`
3. `whole` — в поле есть `"`, `'`, `` ` ``, `(`, `)`, `;` или слово `document` / `queryselector` (в любом регистре)
4. `badSel` — Chrome: «… is not a valid selector» (`#`, `.`, `#1`, `start#`, `1-daraja`)
5. Найдено `null`:
   - поле ровно `start` → `noHash`;
   - поле ровно `.start` → `dotId`;
   - поле в нижнем регистре — `#start` или `button#start` → `case`;
   - иначе → `nullOther`
6. Найден другой элемент:
   - найдена первая кнопка (`1-daraja`), в поле нет `#` → `first`;
   - иначе → `wrongEl`
7. `other`

**Почему тексты не врут:**
- тега `start` нет, класса `start` на странице нет;
- `case` и `nullOther` говорят «в консоли null», и строка 2 правда печатает `null`;
- `first` — только когда найдена первая кнопка селектором без id;
- `*` и `body` находят `html` / `body`: это `wrongEl`, рамка правда не на пунктире.

### S5 R2 — цель `p.hint` (исходный порядок страницы)
**Успех:** найден `p.hint` (`.hint`, `p.hint`).

1. `empty`
2. `cyrSel`
3. `whole`
4. `badSel`
5. Найдено `null`:
   - поле ровно `hint` → `noDot`;
   - поле ровно `#hint` → `hashCls`;
   - поле в нижнем регистре — `.hint` или `p.hint` → `case`;
   - иначе → `nullOther2`
6. Найден другой элемент:
   - найден `p#score`, в поле нет `#` → `firstP`;
   - иначе → `wrongEl`
7. `other`

**Почему тексты не врут:** тега `hint` и `id="hint"` нет; `firstP` — только на верхнем абзаце, найденном не по id.

### S6 — сборка `document.querySelector(".level")` (место × кусочек → ключ)

| Место | Кусочек | Ключ |
|---|---|---|
| 1 | `Document` | `docCase` |
| 1 | `console` | `consoleObj` |
| 1 | другие | `p1` |
| 2 | `.queryselector` | `qsCase` |
| 2 | `.log` | `log` |
| 2 | другие | `p2` |
| 3 | `(level)` | `noQuotes` (текст S6, с «level») |
| 3 | `("level")` | `noDot` (общий, A) |
| 3 | `("#level")` | `hashCls` (общий, A) |
| 3 | другие | `p3` |

- Места заполняются по порядку. Второй промах на месте → `hints[1]`, третий → `hints[2]` (образец), четвёртый → `hintLit` и подсветка кусочка.
- После сборки — запуск. Найдена `1-daraja`, затем `C.s6.ok`.
- **Сверено:** тега `level` и `id="level"` на странице нет.

### S7 — найди и почини (тексты из `02`, раздел 3)

| Раунд | Строка 1 | Верное исправление | Неверные исправления | Строка 2 |
|---|---|---|---|---|
| R1 | `querySelector(#start)` — SyntaxError :1 («Private field '#start' must be declared in an enclosing class») | `("#start")` | `("start")` → `fixNo.noHash` (`null`); `('#start)` → `fixNo.oneQuote` (SyntaxError) | `below` |
| R2 | `querySelector(".Hint")` → `null` | `(".hint")` | `("hint")` → `fixNo.tag`; `("#hint")` → `fixNo.hash` (оба `null`) | `msgOk` |
| R3 | `document.queryselector("h1")` — TypeError :1 | `document.querySelector("h1")` | `Document.querySelector("h1")` → `fixNo.doc` (ReferenceError); `document.querySelector(h1)` → `fixNo.quotes` (ReferenceError) | `below` |

- `why` звучит после верного исправления. Третья ступень — `hint3Line` / `hint3` Урока 11.
- **Сверено:**
  - строка 2 при ошибке на строке 1 не выполняется, поэтому `below` правдив;
  - в R2 консоль печатает `null`;
  - элемента с `id="h1"` на странице нет, поэтому `fixNo.quotes` правдив.

### S8 — свой поиск на странице профиля
**Код:** `let ¤1 = ¤2;` и печатная строка 2 `console.log(<имя>);`.

**Успех:**
- ошибки нет;
- в ¤2 есть `document.querySelector(`;
- коробка ¤1 держит именно элемент карточки.

Засчитываются:
- «Avatar»: `#avatar`, `img`, `img#avatar`;
- «Jonlar»: `.stat`, `p`, `p.stat`;
- «Tugma»: `#buy`, `button`, `button#buy`.

1. `empty1` / `empty2`
2. `CYR_JS` в обоих полях; `cyrSel` — кириллица внутри кавычек ¤2
3. ¤1:
   - `document`, `console`, `window`, `let`, `const` или другое занятое слово → `nameBusy`;
   - не имя коробки (пробел, знак, кавычка, начинается с цифры) → `nameBad`
4. `whole2` — ¤2 начинается со слова `let`
5. ¤2 до запуска:
   - есть `getElementById`, `getElementsByClassName`, `getElementsByTagName` или `getElementsByName` → `otherMethod` (новый, п. 4.1);
   - иначе нет `queryselector` ни в каком регистре → `noQs`
6. SyntaxError:
   - в ¤2 после `(` сразу `#` или `.` → `noQuotesSel`;
   - иначе → `syntax`
7. ReferenceError:
   - «… is not defined», неизвестное имя `Document` → `docCase`;
   - «… is not defined», неизвестное имя внутри скобок вызова → `noQuotes2`;
   - «… is not defined», иначе → `name`;
   - «Cannot access … before initialization» → `other`
8. TypeError «… is not a function»:
   - вызов ровно `document.<имя>(…)` → `qsName`;
   - иначе → `notDoc`
9. `badSel` — Chrome «… is not a valid selector»
10. `other` — другая ошибка выполнения
11. `notEl` — в коробке не элемент и не `null`
12. Найдено `null`:
    - селектор — одно слово из латинских букв, совпадающее с id или class этой страницы → `noMark`;
    - `.X`, где X — id на странице → `dotId2`;
    - `#X`, где X — class на странице → `hashCls2`;
    - без учёта регистра селектор нашёл бы элемент → `case`;
    - иначе → `nullOther3`
13. `wrongEl` — найден другой элемент
14. `other`

**Почему тексты не врут:**
- `otherMethod` срабатывает до запуска и не называет команду неверной.
- `qsName` говорит «у document нет такой команды», и вызов правда сделан у `document`.
- `notDoc` для `console.querySelector` правдив: страницу знает `document`.
- `noQuotes2` — только на «is not defined» внутри скобок вызова.
- `noMark`, `dotId2`, `hashCls2` проверяются по именам этой страницы. Тегов `avatar`, `stat`, `buy` нет.
- `case` и `nullOther3` говорят «в консоли null»: строка 2 печатает коробку, и в ней `null`.
- Имена, селекторы и тексты ученика не звучат, `sayHide` не нужен. Сообщения Chrome с селектором ученика видны только в консоли, печатно.

**Чек-лист:**
- [0] ¤1 — допустимое имя;
- [1] в ¤2 есть `document.querySelector(`;
- [2] аргумент — строка в кавычках;
- [3] в коробке элемент карточки.

## 4. Что ещё поменять

### 4.1. Новый ключ (uz первым)
**`C.s8.msgs.otherMethod`:**
- uz: «Bunday buyruq ham bor, lekin bugun biz querySelector bilan ishlaymiz: u CSS selektorlarini tushunadi.»
- ru: «Такая команда тоже есть, но сегодня мы учим querySelector — он понимает селекторы CSS.»
- en: “That command exists too, but today we’re learning querySelector: it understands CSS selectors.”

### 4.2. Данные
- **Страница меню** — `01`. На ней нет `class="start"`, `id="hint"`, `id="level"`, `id="h1"`. Порядок сбрасывается при входе в S5, S6 и S7.
- **Страница профиля** — `01`. Карточки: «Avatar» / «Jonlar» / «Tugma» (`02`, правка G).
- **Запасная программа E1** — `let buy = document.querySelector("#buy");`.
- **`OUT`, `UI`, `JE_UI`** — `02`, раздел 3.

### 4.3. Слой DOM в движке — окончательно (`01`, раздел 5, с поправками)
1. **Модель страницы** из строк `index.html`:
   - дерево `html` → `head` (свёрнут, с `title`) → `body` → элементы;
   - у узла: тег, `id`, классы, атрибуты, текст, дети, номер строки, порядок в документе;
   - разбор HTML для набора курса;
   - редактор `index.html` и страница рисуются из одной модели;
   - смена страницы (S3 R3, близнец R3) строит модель заново, сменившиеся строки — `is-new`;
   - каждый экран начинает со своей исходной модели (правка E).
2. **`document`** — встроенная коробка, в «Памяти» её нет:
   - `document.body`, `document.head`, `document.documentElement` отдают узлы, `document.title` — текст `title`;
   - прочие неизвестные свойства → `undefined`;
   - `console.log(document)` → `#document`;
   - `let` / `const document` и `window` → `SyntaxError: Identifier '…' has already been declared`;
   - `let console` движок разрешает, как Chrome; урок ловит его причиной `nameBusy` до запуска.
3. **`querySelector(sel)`** — у `document` и у элемента; у элемента ищет среди потомков.
   - Аргумент приводится к строке.
   - Отдаёт первый подходящий элемент в порядке документа или `null`.
   - Шаг получает `scan` (проверенные узлы до найденного) и `found`.
4. **Селекторы:**
   - тег (без учёта регистра), `.class`, `#id` (с учётом регистра), `*`;
   - составные; потомок (пробел), ребёнок (`>`), список через запятую;
   - атрибуты: `[a]`, `[a=v]`, `[a="v"]`;
   - структурные: `:first-child`, `:last-child`, `:only-child`, `:nth-child(an+b)`, `:first-of-type`, `:last-of-type`, `:not(простой)`, `:empty`, `:root`;
   - состояния, которые Chrome знает (`:hover`, `:focus`, `:active`, `:checked`, `:disabled`, `:enabled`, `:visited`, `:link`), на статичной странице ничего не находят, ошибки нет;
   - псевдоэлементы (`::before`, `::after`) ничего не находят;
   - неизвестный псевдокласс и синтаксически неверный селектор → `SyntaxError: Failed to execute 'querySelector' on 'Document': '<sel>' is not a valid selector.`, как в Chrome;
   - кириллица в имени — допустимый селектор, находит `null`.
5. **`getElementById`, `getElementsByClassName`, `getElementsByTagName`** — как в Chrome: элемент или `null`; `HTMLCollection(n) [...]`. Урок их не учит, но консоль не должна врать «is not a function».
6. **Значение-элемент `el`:**
   - `typeof` → `"object"`; в склейке — `[object HTMLButtonElement]` и т. д. по тегу;
   - неизвестное свойство → `undefined`;
   - чтение свойства у `null` → `TypeError: Cannot read properties of null (reading '<имя>')`. В этом уроке не используется, нужно Урокам 25+;
   - неизвестная команда → `TypeError: <полный путь> is not a function`.
7. **Консоль:**
   - элемент — как в Chrome, `<button id="start">Boshlash</button>` с раскраской Elements; элемент с детьми-элементами свёрнут;
   - `null` — серым;
   - строка консоли знает свой узел.
8. **«Память»:**
   - коробка-элемент — ярлык DevTools (`button#start`), подпись `JE_UI.elType`, синяя рамка;
   - коробка `null` — серая, подпись `JE_UI.nullType` («hech narsa»).
9. **«Hisob»:** `document.querySelector("#start") → button#start` / `→ null`.
10. **Ошибки Chrome без кавычек:**
    - `(#start)` → «Private field '#start' must be declared in an enclosing class»;
    - `(.hint)` → «Unexpected token '.'»;
    - `(h1)` → «h1 is not defined».
11. **Именованный доступ `window.<id>`** не повторяем (допущение `01`).
12. **Случаи для `test/cases.mjs`:**
    - все ошибки п. 10;
    - `[id=start]`, `button:last-child`, `p:hover` (→ `null`), `p::before` (→ `null`), `:foo` (→ ошибка селектора);
    - `document.body.querySelector("button")`;
    - `getElementById("buy")`;
    - `let document = 1` (→ SyntaxError);
    - `let pic = document.querySelector(pic)` (→ before initialization).

**Экраны** — по `01`, раздел 5: `DomPage` (`pick`, `target`, `found`, `chosen`, `scan`), `HtmlPane`, `JsWin`, GapTask, `BuildTokens`, FixLine, OwnFn, E1.

### 4.4. Что из этого затрагивает Урок 24 (`urok-24/01`)
1. **`case` Урока 23 говорит «Konsolda null».** В Уроке 24 при пустом списке консоль печатает `NodeList []` или число, и там этот текст был бы неправдой. Уроку 24 нужен свой `caseA` (S4 R1 и S7, группа 13).
   - Общие `noDot`, `hashCls`, `noMark`, `dotId2`, `hashCls2` слова `null` не содержат — их можно брать ссылкой.
2. **`noQuotes` Урока 23 называет «level».** В Уроке 24, S7, на ReferenceError внутри скобок вызова берётся `noQuotes2` (правка B).
3. **TypeError в Уроке 24, S7, делится так же:** вызов ровно `document.<имя>(…)` → `qsaName`; иначе — свой `notDoc` под `querySelectorAll`.
4. **`otherMethod`:**
   - теперь есть и в Уроке 23 (S8, про `querySelector`);
   - в Уроке 24 свой текст (про `querySelectorAll`), конфликта нет;
   - в Уроке 24, S7, нужно и условие успеха «в ¤2 есть `document.querySelectorAll(`».
5. **«Cannot access … before initialization» → `other`** — так же в Уроке 24, S7.
6. **Сброс страницы при входе на экран (правка E)** — так же в Уроке 24 (S2, S4–S6).
7. **Слой движка п. 4.3** (селекторы, `getElementsBy…`, `element.querySelector(All)`, `document.body`) — общий для Уроков 23–27. Урок 24 добавляет к нему `querySelectorAll` и NodeList (`urok-24/01`, п. 5).
8. **Без изменений для Урока 24:**
   - страница меню и ключи `cyrSel`, `whole` (S5), `badSel`, `docCase`, `nameBusy`, `nameBad`, `whole2`, `noQuotesSel`;
   - мостик E1 (Урок 24, H2, отвечает на него);
   - `UI.next` «DOM: querySelectorAll»;
   - `JE_UI.nullType` «hech narsa» — в Уроке 24 его видно в S3, запуск 3.

## 5. Итог для исполнителя
- **Главнее всего — этот документ:**
  - порядок причин из п. 3;
  - поправки п. 2: точное имя для `noHash` / `noDot`, `otherMethod` и условие `document.querySelector(` в успехе S8, «before initialization» → `other`, `notEl` на любое не-элемент, сброс страницы в S5–S7;
  - новый ключ из п. 4.1;
  - движок из п. 4.3.
- **Затем `02`, раздел 5:** `C.s1.say`, `C.s2.say`, правка F.
- **Затем `02`, раздел 4:** правки A–J (A — с поправкой п. 1).
- **Затем `02`, раздел 3:** остальные тексты дословно. RU `C.e1.say[k:'own']` — вариант «что нашлось».
- **Затем `01`:** коды экранов, остановки показов, журнал, payload.
- **Проверить по всему уроку** (`02`, правки I и J):
  - «nol» не звучит; `null` с «ya'ni» — один раз (S4); DOM — один раз (S2);
  - `#` — «panjara belgisi», `.` — «nuqta», кавычки — «qo'shtirnoq»;
  - аффикс не клеится к коду: нет «null ni», «querySelector ga», «HTML'dan», «document da»;
  - в речи нет «xato», только «qizil xabar»;
  - регистр в репликах — словами, не на слух;
  - RU без рода ученика; род есть только у Коди;
  - тексты страниц, карточек, целей и образцов — из `OUT` своего языка; имена class и id английские;
  - третьи ступени (`#menu`, `.title`, `.coin`, `#photo`) не совпадают с ответами;
  - имена, селекторы и тексты ученика не звучат.
- **Раскладка на 360×640:**
  - четыре панели (`index.html` до 8 строк, `script.js`, Chrome со страницей и консолью, «Память»);
  - кнопки уровней в один ряд;
  - ярлык синей рамки не закрывает соседей;
  - аватар не выше 64 px;
  - в две строки — `C.s5.rounds[*].goal`, `C.s8.checklist[3]` (uz), плашки E1 `sel` и `first`;
  - клавиатура: S5 (поле в кавычках и ряд `#` `.`), S8 (два поля и чек-лист).

Открытых вопросов нет.
