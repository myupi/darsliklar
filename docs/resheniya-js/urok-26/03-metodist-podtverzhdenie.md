Агент: методист · Область: подтверждение Урока 26 JS «Меняем классы и вид» (`lessons/javascript/14q2-dom-2.jsx`, n: 14, часть k: 2) · Итог: passed. Файлы не менял.

Документ отвечает на тексты редактора `docs/resheniya-js/urok-26/02-redaktor.md` к моему черновику `urok-26/01-metodist.md`. Прочитаны целиком все разделы 02:
1. ответы на вопросы;
2. замечания;
3. тексты;
4. правки A–O;
5. сверка с подтверждением Урока 25 (п. 5.1–5.7).

**Что сверено:**
- `urok-25/03`:
  - п. 1–5 — порядок причин, `noQuote8`, `boxName`, `endOk`, expando, `is-ch` / `is-old` / `is-new`, «Hisob», «Память», решение G;
  - п. 6.2 — мостик E1;
  - п. 6.3 (1)–(9) — ответы на мой `urok-26/01`, п. 6;
- `urok-25/02` — `UI.next` Урока 25 без номера, текст мостика E1;
- `urok-23/03`, п. 4.3 — слой DOM;
- `urok-24/03`:
  - п. 3 — порядок причин S7, на который ссылается S7 Урока 26;
  - п. 5 — NodeList, `runSet`, сброс страницы;
- `urok-23/02`, `urok-24/02` — `OUT.level1–5`, `UI.runs`;
- `urok-27/01`:
  - п. 6 — что Урок 27 ждёт от Урока 26;
  - S1 — ответ на мост;
- `tools/js9/j9.src.jsx` — формат META (с номером) и `UI.next` (без номера).

**Что главнее чего для исполнителя:** этот документ > `02` раздел 5 > `02` раздел 4 > `02` раздел 3 > `01`.
- Тексты берутся дословно из `02`, раздел 3, с заменами раздела 5, правок раздела 4 и п. 4 этого документа.
- Механика и порядок причин — по п. 2–3 этого документа.
- Коды экранов, остановки показов, журнал и payload — по `01`, с поправками п. 2.
- Движок — слой `urok-23/03` п. 4.3, `urok-24/03` п. 5, `urok-25/03` п. 5, плюс п. 5 этого документа.
- Ключи Уроков 23–25, взятые ссылкой, — дословно из их документов.

## 1. Правки редактора

### Раздел 5 (5.1–5.7) — пункты «на подтверждение методисту»

**5.1(а) — принимаю.**
- H2 `say[0]` повторяет мостик E1 целиком («bo'yash yoki yashirish») и связывает лавку с меню.
- Текст — дословно из 5.1(а).

**5.1(б) — решение: H2 и S1–S6 на меню Урока 23, S7 и E2 на лавке Урока 24.**
- Это решение уточняет моё же `urok-25/03`, п. 6.3 (5), где было сказано, что H2 Урока 26 берёт лавку. Причины:
  - мостик E1 говорит о «кнопке», а у меню Урока 23 тоже есть кнопки;
  - `style.css` меню (`.level`, `.active`, `.locked`, `.hidden`), загадка про `gold` и запуск 1 S1 держатся на меню;
  - перенос на лавку сломал бы S1–S6.
- Стык держит фраза H2 «Do'konga keyinroq qaytamiz, oldin o'yin menyusida sinab ko'ramiz». Лавка возвращается в S7.
- На реализацию Урока 25 решение не влияет: его мостик называет только «tugma».

**5.1(в) — принимаю, с уточнением текста `why`.**
- Основной раунд S2 R1 — `.hint` + `hidden`, близнец — `#start` + `locked`. Тогда «yashirish» стоит на основном пути у каждого ученика.
- Ключи `no.same`, `no.locked`, `twin.why` — дословно из 5.1(в). Ключ `no.gold` больше не нужен.
- `why` дополнен: элемент остаётся во вкладке Elements (текст в п. 4.1). На этом держится Урок 27: `toggle("hidden")` возвращает элемент, значит он не удалялся.

**5.1(г) — принимаю.** E2 `say[css]` дословно из 5.1(г).

**5.2 — принимаю.**
- META: `L3("26-dars. Elementning class va ko'rinishini o'zgartiramiz", 'Урок 26. Меняем классы и вид', 'Lesson 26. Changing classes and appearance')` — с номером, как META уроков курса.
- `UI.next` — без номера: `L3('Bosish: addEventListener', 'Клик: addEventListener', 'Click: addEventListener')`. Так же устроены «Keyingi dars: <название>» в `jfix.css`, `UI.next` Урока 25 (`urok-25/02`, 25/03 п. 6.2) и Урока 16.
- Правка N снимается, Урок 25 не меняется.
- Сквозной «Урок N» — правило разговора с заказчиком, а не печатной строки «Следующий урок».

**5.3 — принимаю.**
- Elements вводится в H2 `say[1]`, S1 `say` только напоминает. Тексты — дословно из 5.3.
- «Hisob» сводится к одной форме (п. 5.9): каждая запись в страницу кончается шагом `<ярлык>.<что> ← <значение>`:
  - для класса — `button.level.class ← "level active"`;
  - для `style` — `button#start.style.backgroundColor ← "gold"`;
  - для текста — как в Уроке 25.
- Форма `… → class="level active"` из `01` не используется.

**5.4 — принимаю.**
- `name3` убирается.
- ReferenceError в строке 3 S7:
  - имя внутри скобок ¤3 → `noQuotesCls`;
  - имя стоит перед `.` → `boxName` (Урок 25);
  - иначе → `noQuote8` (Урок 25).

**5.6(а) — принимаю.** Причины про страницу звучат только после запуска без ошибки. Порядок S4 R1 и R2 — в п. 3. Он совпадает с моей сверкой «тексты не врут».

**5.6(б) — принимаю `lostCls` с уточнением условия.**
- Условие: у элементов набора пропал прежний класс, добавился хотя бы один новый, а в ¤3 нет `className`.
- Если класс только пропал (`toggle("item")`), фраза «запись заменила все классы» была бы неточной — тогда звучит `other`.
- Движок повторяет `el.classList = "x"` и `el.classList.value = "x"` (п. 5.2).

**5.6(в) — принимаю.**
- `add(name)` → ReferenceError → `noQuotesCls`.
- Случай записан в `test/cases.mjs`.

**5.6(г)** — согласен, расхождений нет.

**5.7 — принимаю.** `below` в S6 не используется, `endOk` не нужен.

### Раздел 4 (A–O)

**A — принимаю с уточнением.**
- Живой HTML — во вкладке Elements панели DevTools под страницей, рядом с «Konsol».
- `index.html` — файл, от записи не меняется.
- Раскладка и автопереключение вкладок — п. 5.7 и п. 7.

**B — принимаю.** S3, запуск 3 — четыре строки, третья `let start = document.querySelector("#start");`.

**C — принимаю в редакции 5.6(а)** (п. 3, S4 R1). `space` стоит раньше `dot` / `hash`, ранняя SyntaxError → `other`.

**D — принимаю.** `cyrCls` — для кавычек класса (S4 R1, S7 ¤3), `cyrSel` — только для ¤2 в S7.

**E — принимаю в редакции 5.6(а)** (п. 3, S4 R2).

**F — принимаю с уточнением.**
- `camel` — только если `!(v in style)`, а `v` без учёта регистра равно имени, известному у `style`.
- Иначе на именах, которые Chrome знает в двух регистрах (`webkitAppearance` / `WebkitAppearance`), `camel` сказал бы «браузер не узнал», хотя узнал.
- Известность имени — `имя in style` настоящего элемента страницы (п. 5.4), с учётом регистра.

**G — принимаю и расширяю.** Для `whole4`:
- `;` считается только вне кавычек, после среза последней «;»;
- слово `for` — тоже только вне кавычек и отдельным словом.

**H — принимаю.**
- «… is not a function» в строке 3:
  - `className.add(` / `className.remove(` → `cnAdd`;
  - `.add(` / `.remove(` после `classList` в другом регистре → `addCase`;
  - иначе → `other`.

**I — принимаю с переносом.** `noneAdded` стоит вторым в группе 13, после `removeNo`. На `remove("sold")` (такого класса нет) вторая фраза `noneAdded` «впиши имя класса в скобки» была бы советом мимо, а `removeNo` правдив.

**J — принимаю.**
- `extraCls` стоит раньше `dot` / `hash` / `case`.
- `dot` / `hash` / `case` / `otherLook7` / `noRule` звучат, только если добавлен ровно один класс.
- Иначе на `add("sold", ".x")` `dot` сказал бы «вид прежний», а `sold` вид поменял.

**K — снимается правкой 5.4.**

**L — принимаю.** S2 R2: реакция → `riddle` → близнец.

**M — принимаю.**

**N — снимается** (5.2).

**O — принимаю все три пункта.**

### Раздел 1 (ответы на 12 вопросов): согласен со всеми, две поправки
- **П. 8:** уровни 4 и 5 берутся ключами Урока 24 — `OUT.level4` / `OUT.level5` = `L3('4-daraja', 'Уровень 4', 'Level 4')` / `L3('5-daraja', 'Уровень 5', 'Level 5')`. Ключи `OUT.lvl4` / `lvl5` и форма «4-й уровень» из `02` не используются: в меню Урока 23 — «Уровень 1».
- **Ключ таблицы прогонов:** берётся `UI.runs` Урока 24 (`L3('{n} ta element', '{n} элем.', '{n} items')`), `UI.nEls` не вводится.
- **П. 9:** «Bosish» в uz — да. Урок 27 тоже говорит «Bosishlar» (журнал нажатий).

### Раздел 2 (13 замечаний): согласен со всеми
- 1 = A; 2 = M; 4 и 5 — тексты приняты; 6 = B; 7 = L; 8, 9, 10 — тексты приняты.
- Ограничение к 9: «birligi bilan» рядом с `"gold"` — неправда (п. 4.2).
- 12, 13 — в итог.
- **К 11 (RU без рода):** в S1 `help[2]` найдено «Надел бейдж… снял» — это мужской род в обращении на «ты». Берётся запасной вариант редактора (п. 4.2).

### Что ещё меняю после своей сверки
1. **Аффикс к `class`.** В двух строках он нарушает правило самого редактора (ответ 2): S2 `say` «classim» и S2 R2 `no.err` «classni». Замены — в п. 4.2.
2. **«JavaScript ничего не красит» в S2 `riddle` и E2 `riddle`.** После S3, где `style` меняет фон из кода, ученик 11–14 лет услышит в этом противоречие. Утверждение сужено до `add`: «add buyrug'i hech narsani bo'yamaydi» (п. 4.2).
3. **«Значение — с единицей».** Это правда только для размера. S3 `steps[1]`, S3 `help[1]`, E2 `roles.style` и E2 `say[style]` получают «o'lcham bo'lsa — birligi bilan» (п. 4.2).
4. **S7 `dotNoQuotes`.** Текст «nuqtasiz» не отвечает на `add(#sold)`. Новый текст — «без точки и без решётки» (п. 4.2).
5. **S7 `space`.** Звучит, только если в строке в кавычках ¤3 есть пробел. `add(items)` даёт InvalidCharacterError из-за `[object NodeList]`, хотя пробела ученик не писал, — тогда звучит `other`.
6. **Строка `link` в `index.html`.** S1 говорит «uni link qatori ulaydi», поэтому строка `link` видна всегда: `head` свёрнут, кроме неё. На этой фразе строка подсвечивается.

## 2. Что меняется в механике по сравнению с `01`
1. **H2** — меню. Elements вводится в `say[1]` (5.3).
2. **S2 R1** — `.hint` + `hidden`, близнец — `#start` + `locked` (5.1(в)). Порядок картинок — в п. 3.
3. **S3, запуск 3** — четыре строки (B).
4. **S4 R1 и R2** — порядок п. 3 (5.6(а), F).
5. **S5** — скрытая страница с `OUT.level4` / `level5`, таблица — `UI.runs`.
6. **S6** — без `below`.
7. **S7:**
   - `cyrCls` для ¤3;
   - `whole4` по G;
   - строка 3: ReferenceError по 5.4, TypeError по H, `space` по п. 1;
   - группа 13 в новом порядке с `noneAdded` и `lostCls`;
   - один добавленный класс — условие для `dot` / `hash` / `case` / `otherLook7` / `noRule`.
8. **«Hisob»** — одна форма (5.3).
9. **Журнал:** к `predict-look` добавлен `riddleAnswer` — выбор в S2 R2, как в Уроке 25.

**Без изменений с `01`:**
- 9 экранов, коды H2, S1, S2 R2–R3, S4–S7;
- остановки показов;
- кусочки S5, раунды S6;
- карточки и `style.css` S7;
- `store.j14bProg`, `artifact js-dom-class`;
- «успех до причин», `lad.clear()`, `zwOdd`, сброс страницы при входе на экран, каждый запуск от файла.

## 3. Окончательный порядок причин для исполнителя
Общее для всех экранов:
- **успех проверяется первым**, причины — только при неуспехе и строго по порядку;
- `v` — ввод после trim, «;» в конце срезается, «умные» кавычки — как обычные;
- «вне кавычек» — вне `"…"`, `'…'`, `` `…` ``;
- **«ранняя SyntaxError»** — код не выполнялся ни одной строкой. Ошибка `add("")` (DOMException с именем SyntaxError) — это ошибка выполнения, а не ранняя;
- «Cannot access … before initialization» и **другая ошибка выполнения → `other`**;
- ввод ученика не звучит ни в одной причине, `sayHide` не нужен.

### H2 — угадай (`h2Guess`)
Варианты:
- 0 — `class="active"`;
- 1 — `class="level active"`, верный;
- 2 — без изменений;
- 3 — красная строка.

Ход: `say[0]` → выбор → `right` или `wrong` → запуск → `say[1]` → `askDone`.

**Почему тексты не врут:** `right` и `wrong` правдивы при любом выборе.

### S1, S3 — показы (ввода нет)
- S1: три запуска, остановки по `01`.
- S3: три запуска, в запуске 3 четыре строки.
- Каждый запуск начинается с файла.

### S2 — какой станет страница (выбор мини-картинки + близнецы)

| Раунд | Код | Картинки по порядку → ключ |
|---|---|---|
| R1 | `.hint` + `add("hidden")` | 0 без изменений → `same` · **1 подсказки нет** · 2 подсказка серая, зачёркнута → `locked` |
| близнец R1 | `#start` + `add("locked")` | **0 Boshlash серая, зачёркнута** · 1 без изменений · 2 Boshlash исчезла |
| R2 | `.level` + `add("gold")` | 0 кнопка золотая → `gold` · 1 красная строка → `err` · **2 без изменений** |
| близнец R2 | `#start` + `add("blue")` | **0 без изменений** · 1 Boshlash синяя · 2 красная строка |
| R3 | `.level` + `remove("level")` | **0 первая кнопка серая** · 1 кнопка исчезла → `gone` · 2 без изменений → `same` |
| близнец R3 | `#start` + `remove("active")` | 0 Boshlash исчезла · **1 без изменений** · 2 Boshlash золотая |

**Ход:** выбор → запуск → `right[k]` или `no.<ключ>`, затем:
- R1, R3 — `why`;
- R2 — `riddle` (при любом ответе, со сканом `style.css`).

При промахе — близнец: выбор → запуск → `right[k]` или `twinNo` + `twin.why`. Подсказки — `hints[0]`, `hints[1]`, `hint3`. После R3 — `ok`.

**Почему тексты не врут:**
- варианты фиксированы, реакция привязана к выбранной картинке;
- `err` правдив: непустое имя без пробела ошибки не даёт;
- `why` R1 правдив: Elements показывает `<p class="hint hidden">`.

### S4 R1 — `first.classList.add("¤");`
0. **Успех:** у первой кнопки есть класс `active`, ошибки нет.
1. `empty`.
2. `cyrCls` — кириллица в поле.
3. `whole` — в поле кавычка, `(`, `)` или `;`.
4. Запуск:
   - InvalidCharacterError (в поле пробельный знак) → `space`;
   - любая другая ошибка, в том числе ранняя SyntaxError (`active\`), → `other`.

Дальше — только без ошибки:

5. `dot` — `v` начинается с `.`.
6. `hash` — `v` начинается с `#`.
7. `case` — `v` без учёта регистра `active`, но не `active`.
8. `already` — `v` ровно `level`.
9. `otherLook` — `v` ровно `locked` или `hidden`.
10. `noRule`.
11. `other`.

**Почему тексты не врут:**
- все тексты «класс добавился, вид прежний» звучат только после чистого запуска;
- класс со знаком правда добавлен: Elements его показывает;
- страница в стандартном режиме (`<!DOCTYPE html>`), поэтому регистр в селекторах различается;
- `noRule` — только для имён, которых нет в `style.css`; `Level` → `noRule` — правда;
- `space` — только при настоящей красной строке.

### S4 R2 — `start.style.¤ = "gold";`
0. **Успех:** вычисленный фон `#start` — gold, рамка и цвет текста прежние, ошибки нет. Засчитываются `backgroundColor` и `background`.
1. `empty`.
2. `CYR_JS`.
3. `whole3` — в поле `=`, кавычка, `;`, `(` или `)`, либо поле начинается с `.` или со слова `style`.
4. Запуск:
   - ранняя SyntaxError и в поле есть `-` → `dash`;
   - другая ранняя SyntaxError → `syntax4`;
   - ошибка выполнения → `other`.

Дальше — только без ошибки:

5. `camel` — `!(v in style)`, а без учёта регистра `v` равно известному имени.
6. `textColor` — `v` ровно `color`.
7. `otherProp` — `v in style`.
8. `noProp`.
9. `other`.

**Почему тексты не врут:**
- `a.b-c = …` в Chrome всегда ранняя SyntaxError;
- неизвестное имя у `style` Chrome принимает молча, вид не меняется;
- `otherProp` не говорит, что меняет свойство;
- `camel` не звучит на именах, которые браузер знает;
- `background.color` → `noProp` — правда.

### S5 — сборка (место × кусочек → ключ)

| Место | Кусочек → ключ |
|---|---|
| 1 | `levels` → `wholeList` · `levels[0]` → `zeroOnly` · `i` → `idxOnly` · другие → `p1` |
| 2 | `".locked"` → `dot` · `locked` → `noQuotes` · `"Locked"` → `case` · другие → `p2` |

- Второй промах на месте → `hints[1]`, третий → `hints[2]` (образец), четвёртый → `hintLit` и подсветка кусочка.
- После сборки — запуск, скрытый прогон с `OUT.level4` / `level5`, таблица `UI.runs` («3 ta element» / «5 ta element»), `ok`.

**Почему тексты не врут:**
- места заполняются по порядку, тексты места 1 описывают итог с верным `"locked"`;
- `levels.classList` и `i.classList` правда дают TypeError.

### S6 — найди и почини (FixLine)

| Раунд | Верная строка | Строка 1 | Исправления → ключ |
|---|---|---|---|
| R1 | 2 | `msgOk` | **`add("active")`** · `add("Active")` → `fixNo.case` · `remove("active")` → `fixNo.remove` |
| R2 | 2 | `msgOk` | **`"24px"`** · `24` → `fixNo.num` · `"24 px"` → `fixNo.gap` |
| R3 | 2 | `msgOk` | **`"gold"`** · `"gold;` → `fixNo.oneQuote` · `"golden"` → `fixNo.badValue` |

- Перед раундом — `r1say` / `r2say` / `r3say`.
- Подсказки — `hint1`, `hint2`, затем `hint3Line` / `hint3` Урока 25.
- `why` звучит после верного исправления; после R3 — `ok`.
- `below` не используется.

**Почему тексты не врут:** в стандартном режиме `24` и `"24 px"` правда не принимаются; в R1 и R2 консоль правда пуста.

### S7 — лавка: `let ¤1 = ¤2;` / `for (let i = 0; i < <имя>.length; i++) {` / `<имя>[i].¤3;` / `}`
0. **Успех:**
   - ошибки нет ни в одном прогоне;
   - в ¤2 есть `document.querySelectorAll(`;
   - в обоих прогонах у каждого элемента набора карточки классы = прежние + класс карточки;
   - у остальных элементов классы и `style` прежние.

   Засчитываются `add`, `toggle`, `className = "item sold"`, `className += " sold"`, `classList = "item sold"`.

**До запуска:**

1. `empty1` / `empty2` / `empty3`.
2. `CYR_JS` (все поля, вне кавычек); `cyrSel` (в кавычках ¤2); `cyrCls` (в кавычках ¤3).
3. ¤1 → `nameI` / `nameBusy` / `nameBad` (Урок 24).
4. ¤2 начинается со слова `let` → `whole2` (Урок 23).
5. ¤2 → `otherMethod` / `noQsa` (Урок 24).
6. ¤3:
   - начинается с `<имя ¤1>[` или `<имя ¤1>.`, или вне кавычек есть `;` или слово `for` → `whole4`;
   - начинается со слова `style` → `useClass`;
   - вне кавычек нет `classlist` и `classname` ни в каком регистре → `noClassList`.

**После запуска** (состав коробки — до ошибок строк 2–3):

7. Ранняя SyntaxError:
   - в ¤2 сразу после `(` стоит `#` или `.` → `noQuotesSel`;
   - в ¤3 сразу после `(` стоит `.` или `#` → `dotNoQuotes`;
   - иначе → `syntax`.
8. Ошибка в строке 1 (как группы 8–11 S7 Урока 24):
   - ReferenceError:
     - `Document` → `docCase`;
     - имя в скобках вызова ¤2 → `noQuotes2`;
     - иначе → `name`;
     - before initialization → `other`;
   - TypeError «… is not a function»:
     - вызов ровно `document.<имя>(` → `qsaName`;
     - ¤2 не начинается с `document.querySelectorAll(` → `notDoc`;
     - иначе → `other`;
   - `badSel`;
   - другая ошибка → `other`.
9. В коробке не список (видимый прогон): `oneEl` / `oneNull` (в ¤2 `querySelector(` без `All`), иначе `notList`.
10. Список пуст: `noMark` / `dotId2` / `hashCls2` / `caseA` / `emptyOther2`.
11. Видимый список не равен набору карточки → `wrongSet`.
12. Ошибка в строке 3 (видимый прогон):
    - ReferenceError: имя в скобках ¤3 → `noQuotesCls`; имя перед `.` → `boxName`; иначе → `noQuote8`;
    - before initialization → `other`;
    - TypeError «Cannot read properties of undefined (reading '…')», а ¤3 начинается с `classList` в другом регистре → `clCase`;
    - TypeError «… is not a function»:
      - `className.add(` / `className.remove(` → `cnAdd`;
      - `.add(` / `.remove(` после `classList` в другом регистре → `addCase`;
      - иначе → `other`;
    - InvalidCharacterError, и в строке в кавычках ¤3 есть пробельный знак → `space`; иначе → `other`;
    - «The token provided must not be empty» → `emptyTok`;
    - другая ошибка, в том числе в строке 2, → `other`.
13. Итог по классам набора (видимый прогон):
    1. в ¤3 есть `.remove(` → `removeNo`;
    2. ни у одного элемента классы не изменились → `noneAdded`;
    3. в ¤3 есть слово `className` вне кавычек, и прежний класс пропал → `className`;
    4. прежний класс пропал, новый добавился → `lostCls`;
    5. какому-то элементу добавлено больше одного класса → `extraCls`;
    6. добавлен ровно один класс (по первому изменённому элементу):
       - начинается с `.` → `dot`, с `#` → `hash` (тексты S4 R1);
       - класс карточки в другом регистре → `case`;
       - другой класс из `style.css` → `otherLook7`;
       - класс не из `style.css` → `noRule`;
    7. иначе (класс только пропал: `toggle("item")`) → `other`.
14. Видимый прогон верный, скрытый нет → `hidden` (Урок 24), затем таблица `UI.runs`.
15. `other`.

**Почему тексты не врут:**
- `useClass` и `noClassList` стоят до запуска и о странице не говорят;
- на `querySelector` и `null` ученик слышит о коробке, а не о строке 2;
- `dot` / `case` / `noRule` звучат только при одном добавленном классе, поэтому «вид прежний» — правда;
- `className` и `lostCls` звучат, только когда прежний класс правда пропал;
- `space` — только если ученик сам написал пробел;
- `noQuote8` и `boxName` правдивы на любом неизвестном имени;
- группа 13 — по классам в Elements, ученик их видит.

**Чек-лист:**
- [0] имя допустимо;
- [1] в ¤2 есть `document.querySelectorAll(`, список = набор карточки;
- [2] у каждого найденного — класс карточки, остальное не тронуто;
- [3] то же в скрытом прогоне, ошибки нет.

### E2 — итог
- Лавка от файла, программа ученика из `j14bProg` по шагам. Если её нет — запасная программа и `ownKodi`.
- Речь: `riddle` → `cls` → `css` → `style` → `loop` → `own` / `ownKodi` → мост.

## 4. Ключи (uz первым)

### 4.1. Новые и принятые из раздела 5
```
C.s2.rounds[0].no.same → дословно 02, 5.1(в)
C.s2.rounds[0].no.locked → дословно 02, 5.1(в)
C.s2.rounds[0].why → L3("hidden qoidasi ishladi: maslahat sahifadan yo'qoldi, Elements bo'limida esa joyida turibdi. Mana, element yashirindi!", 'Сработало правило hidden: подсказка исчезла со страницы, а во вкладке Elements она на месте. Вот элемент и спрятан!', 'The hidden rule kicked in: the hint vanished from the page, but it’s still there in the Elements tab. There, the element is hidden!')
C.s2.rounds[0].twin.why → дословно 02, 5.1(в)
C.s7.msgs.lostCls → дословно 02, 5.6(б)
C.h2.say[0] → 02, 5.1(а) · C.h2.say[1], C.s1.say → 02, 5.3 · C.e2.say[k:'css'] → 02, 5.1(г)
META.lessonTitle, UI.next → 02, 5.2
```

### 4.2. Заменённые
```
C.s2.say → L3("Uchta qator, uchta taxmin. Ikkinchisida men o'ylab topgan gold degan class bor. Qani, sahifa qanday bo'ladi?", RU и EN — как в 02)
C.s2.rounds[1].no.err → L3("Qizil xabar yo'q: istalgan class nomini qo'shsa bo'ladi, qoidasi bo'lmasa ham.", RU и EN — как в 02)
C.s2.riddle → L3("Adashgan joyim shu ekan! gold degan class qo'shildi, Elements bo'limida u turibdi, ko'rinish esa o'sha-o'sha: style.css faylida gold qoidasi yo'q. add buyrug'i hech narsani bo'yamaydi, u faqat nom qo'shadi. Kiyimni esa CSS kiydiradi, nomga mos qoida bo'lsagina.",
 'Вот где я ошибся! Класс gold добавился, во вкладке Elements он есть, а вид прежний: в style.css нет правила gold. Команда add ничего не красит, она только добавляет имя. А одежду надевает CSS — если для этого имени есть правило.',
 'So that’s where I went wrong! The gold class was added, it’s right there in the Elements tab, but the look is the same: style.css has no gold rule. The add command doesn’t paint anything; it only adds a name. CSS puts on the outfit, but only if there’s a rule for that name.')
C.s3.steps[1] → L3("Qiymat — qo'shtirnoq ichidagi matn. O'lcham bo'lsa, xuddi CSS kodidagidek o'lchov birligi bilan yoziladi: yigirma to'rt, keyin px. Maslahat kattalashdi.",
 'Значение — текст в кавычках. Если это размер — с единицей, как в CSS: двадцать четыре, потом px. Подсказка стала крупнее.',
 'The value is text in quotes. If it’s a size, it has a unit, just like in CSS: twenty-four, then px. The hint got bigger.')
C.s3.help[1] → L3("Element, nuqta, style, nuqta, xususiyat nomi, tenglik belgisi, qo'shtirnoqdagi qiymat. Nom qo'shib yoziladi, keyingi so'z katta harf bilan; o'lcham bo'lsa, birligi bilan.",
 'Элемент, точка, style, точка, имя свойства, знак равно, значение в кавычках. Имя слитно, следующее слово с большой буквы; размер — с единицей.',
 'The element, a dot, style, a dot, the property name, an equals sign, the value in quotes. The name is one word, the next word starts with a capital; a size has a unit.')
C.s1.help[2] (только RU) → 'В жизни так же: бейдж «Дежурный» в школе. Что делает дежурный, записано в школьных правилах. С бейджем правила касаются и тебя, без него — уже нет.'
C.s7.msgs.dotNoQuotes → L3("Class nomi qo'shtirnoqda yoziladi, oldida nuqta ham, panjara belgisi ham bo'lmaydi.", 'Имя класса пишут в кавычках, без точки и без решётки.', 'A class name goes in quotes, with no dot and no hash sign.')
C.e2.roles.style → L3('style.backgroundColor = "gold" — bitta xususiyat: nom qo\'shib, qiymat qo\'shtirnoqda, o\'lcham birligi bilan', 'style.backgroundColor = "gold" — одно свойство: имя слитно, значение в кавычках, размер — с единицей', 'style.backgroundColor = "gold": one property; name as one word, value in quotes, a size with its unit')
C.e2.say[k:'style'] → L3("style bitta xususiyatni to'g'ridan-to'g'ri elementga yozadi: nomi qo'shib yoziladi, qiymati qo'shtirnoqda, o'lcham esa birligi bilan.", 'style пишет одно свойство прямо в элемент: имя слитно, значение в кавычках, а размер — с единицей.', 'style writes one property right onto the element: the name as one word, the value in quotes, and a size with its unit.')
C.e2.say[k:'riddle'] → L3("Endi o'zimga kulaman: class qo'shsam, tugmani JavaScript o'zi bo'yaydi deb o'ylagan ekanman! add faqat nom qo'shadi, kiyimni esa CSS kiydiradi.",
 'Теперь самому смешно: я думал, что стоит добавить класс — и JavaScript сам покрасит кнопку! add только добавляет имя, а одежду надевает CSS.',
 'Now I laugh at myself: I thought that if I added a class, JavaScript would paint the button by itself! add only adds a name; CSS puts on the outfit.')
OUT.lvl4 / lvl5 → OUT.level4 / level5 Урока 24 · UI.nEls → UI.runs Урока 24
```

### 4.3. Не используются
`C.s2.rounds[0].no.gold`, `C.s7.msgs.name3`, `below`, `UI.nEls`, `OUT.lvl4` / `lvl5`.

### 4.4. Ссылкой
- **Урок 23:** `whole2`, `cyrSel`, `noQuotesSel`, `docCase`, `noQuotes2`, `name`, `badSel`.
- **Урок 24:** `nameI`, `nameBusy`, `nameBad`, `otherMethod`, `noQsa`, `qsaName`, `notDoc`, `oneEl`, `oneNull`, `notList`, `noMark`, `dotId2`, `hashCls2`, `caseA`, `emptyOther2`, `wrongSet`, `hidden`, `UI.runs`, `OUT.level4` / `5`, `OUT` лавки.
- **Урок 25:** `boxName`, `noQuote8`, `C.s7.ask` / `askFix` / `hint3Line` / `hint3`.

Все остальные ключи — `02`, раздел 3.

### 4.5. Что затрагивает другие уроки
- **Урок 25:** не меняется. `UI.next` уже без номера. Решение 5.1(б) уточняет 25/03 п. 6.3 (5) только для Урока 26.
- **Урок 27** — ответы на `urok-27/01`, п. 6 (Урок 26), по одному решению:
  1. **`style.css` меню** — пять правил `01` без изменений: `.active` — золотой фон и оранжевая рамка, `.hidden` — `display: none`. Скрытие теперь на основном пути (S2 R1), и Elements показывает, что элемент остался. S4 (запуск 3), S5 R3, «Chiroq» и «Maslahat» Урока 27 могут на это опираться.
  2. **`toggle` в Уроке 26 не учится.** S7 молча засчитывает его по результату, в речи его нет. В Уроке 27 S4 (запуск 3) вводит `toggle` как новое.
  3. **Вкладка `style.css`** — только чтение, строка `link` видна. Подсветка правил — п. 5.8. Урок 27 — тот же вид.
  4. **Подача изменений** — вкладка Elements в DevTools рядом с «Konsol», `index.html` не меняется, `is-ch` на странице, `is-new` / `is-old` в Elements, «Hisob» `<ярлык>.class ← "…"`. Урок 27 берёт это же, в том числе внутри функции-слушателя.
  5. **Мост E2** — дословно в п. 6.2, Урок 27 правит S1 по п. 6.2.
- **Название Урока 27** для его META: uz «27-dars. Bosish: addEventListener», ru «Урок 27. Клик: addEventListener», en «Lesson 27. Click: addEventListener».

## 5. Что нужно движку сверх слоя DOM Уроков 23–25
1. **Честная страница.**
   - iframe srcdoc **с `<!DOCTYPE html>`**, без скриптов: как в каркасе практик CSS, `sandbox` без `allow-scripts`, документ доступен родителю.
   - `style.css` вставляется в srcdoc тегом `<style>`, в `index.html` ученик видит строку `link`.
   - После шага меняются атрибуты в документе iframe, страница не пересобирается.
   - Проверки — по `getComputedStyle`: фон, цвет, `display`, `text-decoration-line`, `font-size`, рамка.
2. **`classList` (DOMTokenList), как в Chrome:**
   - `add` / `remove` с несколькими аргументами, `toggle(t[, force])`, `contains`, `replace`, `item`, `length`, `value`;
   - аргументы приводятся к строке;
   - повтор `add` и `remove` отсутствующего — без изменений;
   - имена с `.`, `#`, `<` — обычные классы;
   - `""` → DOMException SyntaxError «Failed to execute 'add' on 'DOMTokenList': The token provided must not be empty.» (ошибка выполнения);
   - пробельный знак → InvalidCharacterError «… contains HTML space characters, which are not valid in tokens.»;
   - **`el.classList = "x"` и `el.classList.value = "x"` заменяют весь `class`** (PutForwards);
   - после снятия последнего класса остаётся `class=""`;
   - `console.log(el.classList)` → `DOMTokenList(2) ['level', 'active', value: 'level active']`.
3. **`className`** — чтение и запись строки целиком.
4. **`style` (CSSStyleDeclaration):**
   - запись и чтение — через `style` вспомогательного элемента того же документа iframe. Так приём значения, сериализация (`background-color: gold;`) и стандартный режим совпадают с Chrome;
   - непринятое значение — молча, в «Hisob» `JE_UI.styleIgnored`;
   - `""` и `null` убирают свойство;
   - `style["background-color"]`, `cssText`, запись `el.style = "…"`, `setProperty`, `removeProperty`, `getPropertyValue` — честно;
   - неизвестное имя — expando без вида;
   - известность имени — `имя in style`, с учётом регистра.
5. **Разбор.**
   - `a.b-c = …` → ранняя SyntaxError «Invalid left-hand side in assignment».
   - Другие ранние ошибки дают номер строки: `a.1x` — «Invalid or unexpected token», `a.b c =` — «Unexpected identifier».
   - DOMException SyntaxError из `classList` — не ранняя.
6. **Ошибки выполнения:**
   - `levels.classList.add` → «Cannot read properties of undefined (reading 'add')»;
   - `classList.Add(` → «<путь>.classList.Add is not a function»;
   - `className.add(` → «<путь>.className.add is not a function»;
   - `null.classList` → «Cannot read properties of null (reading 'classList')».
7. **DevTools под страницей** — вкладки «Elements» и «Konsol»:
   - Elements — сериализация элементов как в Chrome: новый `style` — последним атрибутом;
   - изменённая часть — `is-new`, снятый класс на миг остаётся зачёркнутым (`is-old`);
   - от 768 px видны обе вкладки;
   - на телефоне вкладка переключается сама: смена `class` / `style` → Elements, вывод или красная строка → Konsol; в конце запуска красная строка всегда на Konsol; ученик может переключить сам.
8. **Подсветка `style.css`** — только на шагах, которые меняют `class`:
   - правила, которые начали подходить, загораются (`is-new`);
   - переставшие гаснут через `is-old`;
   - подходившие и раньше — тонкая обводка, перекрытые объявления бледные (по специфичности и порядку);
   - класс без правила — скан по строкам, ничего не загорается;
   - шаги со `style` и текстом `style.css` не трогают.
9. **«Hisob»:** запись кончается шагом `<ярлык до шага>.<что> ← <значение>`:
   - `button.level.class ← "level active"`;
   - `button#start.style.backgroundColor ← "gold"`;
   - непринятое значение — с `JE_UI.styleIgnored`.
10. **«Память»:** ярлык коробки-элемента — по текущим классам (`button.level.active`), имена через `CSS.escape` (`button.level.\.active`).
11. **На странице:** `is-ch` у элемента, у которого сменились `class` или `style`.
12. **`runSet`:**
    - вариант страницы со своим `style.css` (S5, S7);
    - сброс при входе на экран, каждый запуск от файла;
    - меню — H2–S6, лавка — S7, E2.
13. **`window.name` и глобальные имена не повторяются** (решение G).
14. **Случаи для `test/cases.mjs`:**
    - `add(".x")`, `add("A")` при `.a`;
    - `add("")`, `add("a b")`, повторный `add`, `remove` отсутствующего, `class=""`;
    - `add("a", "b")`, `toggle` дважды, `toggle(t, false)`, `contains`, `replace`;
    - `className = "x"`, `className += " x"`;
    - `classList = "x"`, `classList.value = "x"`;
    - `style.fontSize = "24"` / `24` / `"24 px"` — не принято;
    - `style.color = red` → ReferenceError;
    - `style.background-color = "x"` → ранняя SyntaxError;
    - `style.backgroundcolor` — тихо;
    - `"Color" in style` → false;
    - `style["background-color"] = "gold"` — принято;
    - `style.background = "gold"` — фон gold;
    - `levels.classList.add` → TypeError;
    - `add(name)` → ReferenceError;
    - `add(items)` → InvalidCharacterError;
    - прогон по варианту страницы с добавленным элементом.

**Экраны:**
- `h2Guess` с картинками и строкой Elements;
- RunShow с подсветкой `style.css` (S1, S3);
- Predict с мини-картинками и близнецами;
- GapTask (поле в кавычках и поле имени свойства);
- `BuildTokens`;
- FixLine;
- OwnFn с тремя полями, печатным началом строки 3, скрытым вариантом, чек-листом и `store.j14bProg`;
- таблица `UI.runs`;
- E2 с `finalKeys` (`cls`, `css`, `style`, `loop`).

## 6. Сверки

### 6.1. H2 ↔ мостик E1 Урока 25
- **Мостик E1:** «…Tugmani koddan boshqa rangga bo'yash yoki yashirish mumkinmi? Buni keyingi darsda tekshiramiz!» / «…Можно ли из кода перекрасить кнопку или спрятать её? Проверим на следующем уроке!» / “…Can code repaint the button or hide it? We’ll check next lesson!”
- **H2 `say[0]`:** «Tugmani koddan boshqa rangga bo'yash yoki yashirish mumkinmi? Shu savol bilan xayrlashgan edik. Do'konga keyinroq qaytamiz, oldin o'yin menyusida sinab ko'ramiz…»
- **Итог:** вопрос подхвачен дословно. «Перекрасить» отвечают H2–S2, «спрятать» — S2 R1. E2 `say[css]` закрывает оба. Стык верный.

### 6.2. E2 ↔ Урок 27
**Мост E2** (`C.e2.say[k:null]`, дословно из `02`):
- uz «Sahifa endi o'zgaryapti: matni ham, class nomlari ham, rangi ham. Lekin bularning hammasi faqat «Ishga tushirish» bosilganda bo'ladi. Haqiqiy o'yinda esa menyu o'yinchi daraja tugmasini o'zi bosganda javob beradi. Sahifa bosilishni qanday kutsin? Keyingi darsda sahifani quloq solishga o'rgatamiz!»
- ru «Страница уже меняется: текст, классы, цвет. Но всё это происходит, только когда нажат запуск. А в настоящей игре меню отвечает, когда игрок сам нажимает кнопку уровня. Как странице дождаться нажатия? На следующем уроке научим страницу слушать!»
- en “The page changes now: its text, classes and colour. But all of that only happens when Run is pressed. In a real game, the menu answers when the player taps a level button. How can the page wait for a tap? Next lesson, we’ll teach the page to listen!”

**Сверено с `urok-27/01`:**
- смысл совпадает;
- в голосе нет addEventListener, событий и названия;
- печатно — `UI.nextLesson` + `UI.next`.

**Уроку 27 — три правки по этому решению:**
1. S1 `say[0]` цитирует вопрос моста дословно: «Sahifa bosilishni qanday kutsin?» / «Как странице дождаться нажатия?» / “How can the page wait for a tap?”
2. «только по «Ishga tushirish»» в RU и EN — по своему `UI.run`.
3. S1 `say[1]`, где объясняется addEventListener, берёт тот же глагол, что обещание моста: uz «quloq soladi», ru «слушает», en “listen”. Печатное `JE_UI.noListener` — решение редактора Урока 27.

## 7. Итог для исполнителя
- **Экраны:** H2, S1–S7, E2 — 9 экранов. Тексты — по порядку главенства из шапки.
- **Payload:**
  - `solved` (сам / с помощью / не сделал) по S2, S4, S5, S6, S7;
  - `hook-guess` (H2);
  - `twinMisses`, `riddleAnswer` (S2);
  - `hiddenFail` (S7);
  - `ownClass` { `card`, `name`, `code` };
  - `artifact: { type: 'js-dom-class', code }`;
  - `store.j14bProg = { card, name, code }` — только при успехе S7.
- **Проверить по всему уроку:**
  - «ya'ni» — один раз, у classList (H2 `say[0]`);
  - «ro'yxat» — только NodeList, classList — «to'plam»;
  - аффикс не клеится к `class`, именам файлов и коду: нет «classni», «classim»;
  - «birligi bilan» — только о размере;
  - утверждение «не красит» — только об `add`;
  - «xato» в речи нет;
  - RU без рода ученика (нет «Надел»);
  - символов `+ = < > / { } ( ) ;` и квадратных скобок в звучащих ключах нет;
  - тексты страниц и карточек — из `OUT` своего языка, имена `class` и `id` английские;
  - ни одна третья ступень не совпадает с ответом.
- **Числа в русских текстах:** «Уровень 4», «{n} элем.», «24 пикселя», «Три круга — три закрытых уровня» — согласование верное. Слова «очков» в уроке нет.
- **Раунды:** `lad.clear()` при новом раунде, `zwOdd`.
- **Раскладка 360×640.** Приоритет на телефоне:
  1. текущая строка `script.js`;
  2. страница;
  3. загоревшееся правило;
  4. строка Elements;
  5. консоль;
  6. «Память» сворачивается.

  `style.css` до шести правил — компактным блоком под `script.js` (строки листаются вбок), `index.html` — вкладкой.

  **Риски:**
  - H2 `say[0]` около 55 слов — в норме;
  - мини-картинки S2 — по три в ряд, иначе столбиком;
  - в две строки — плашки E2 `css` и `style`, `C.s7.checklist[2]`;
  - S7 — восемь строк `index.html` со скрытым элементом и шесть правил;
  - клавиатура: S4 (одно поле), S7 (три поля и чек-лист — видны поле и кнопка проверки).
- **Подключение CSS:** CSS урока — после CSS Урока 25, последним — `../js1/jfix.css`.
- **После сборки:**
  - `tekshir.mjs` по исходнику;
  - прогон с сервисом озвучки: как звучат «classList», «backgroundColor», «style.css», «Elements», «px».

Открытых вопросов нет.
