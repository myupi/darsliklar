Агент: методист · Область: подтверждение Урока 31 JS «Простая проверка формы» (`lessons/javascript/17q2-formy.jsx`, n: 17, часть k: 2) · Итог: passed. Файлы не менял, ничего не коммитил.

**Что сверено:**
- `docs/resheniya-js/urok-31/02-redaktor.md` целиком: разделы 1 (ответы), 2 (19 мест «неправда на части ввода», 9 расхождений, таблица вводов), 3 (тексты), 4 (правки A–P), 5 (сверка с 30/03).
- Мой `urok-31/01-metodist.md`.
- `urok-30/03`:
  - п. 3 — порядок причин S8, условие `pressForm` (правка B);
  - п. 4.5 — мост E1 и ключи «годятся / не годятся»;
  - п. 5 — движок формы.
- Черновик Урока 32 `urok-32/01-metodist.md`: шапка, «Общее», S1, раздел 6.

**Порядок главенства для исполнителя:** это подтверждение > `02` разд. 5 > разд. 4 > разд. 3 > `01`.
- Тексты — дословно из `02` разд. 3.
- Механика и порядок причин — по п. 2–3 этого документа.
- Коды экранов, остановки показов, серии и журнал — по `01` с поправками п. 2.
- Ключи прошлых уроков ссылкой — дословно из их документов.

## 1. Правки редактора

### Раздел 4 (A–P)

- **A — принимаю.** Довод: на `size()` текст «length — не команда» был бы не о том. На `lenght` неверно «нужно маленькими». На `trim` без скобок неверно «нет свойства».
  - `callLen` звучит, только если имя перед «(» — `length` с точностью до регистра или 1–2 букв; иначе `other`.
  - `nearLen` — «harfma-harf».
  - `undefLen` — текст по «Hisob».
- **B — принимаю.**
  - `bareValue30` (ссылкой) стоит раньше `noBox31`. Его текст правдив на «Turnir», ошибка правда приходит при отправке.
  - `noBox31` не называет коробку.
  - `formCond` и `elCond` — без исхода. На `form.value == null` и `nameInp !== ""` выходит отказ всем, а не «пустая прошла».
- **C — принимаю.** JavaScript сравнивает текст с числом и даёт false, а «не сравнивается» неверно.
- **D — принимаю.** `¤1` — тело функции, имя `check` печатное. Поэтому вместо `empty1` Урока 28 берём `emptyBody31` / `emptyListen31` с текстами `empty2` / `empty3` Урока 30. `nameBadFn` / `nameBusyFn` / `nameTaken` не нужны.
- **E — принимаю с уточнением условия `preventLate`.** Порядок: `noParens30` → ключи события (+ `evTail`) → `otherEvent30` → `preventLate` → `stopProp` → `noPrevent` → `reload30`.
  - `preventLate`: функция вызвана на каждой отправке `submit`, и `preventDefault` выполнился **хотя бы на одной и не на всех**. Иначе «ba'zilarida» было бы неправдой.
  - `preventDefault` есть в коде, но не выполнился ни разу (стоит в ветке, куда серия не зашла) → `reload30`. Текст `noPrevent` («нет preventDefault») здесь был бы неправдой.
  - `stopProp` и `noPrevent` — только если в `¤1` нет ни `preventDefault`, ни `returnValue` (30/03 п. 1, «Что ещё меняю», 7).
- **F — принимаю с уточнением `noIf31`.**
  - `pressForm` — первым в группе «без перезагрузки», по условию B 30/03.
  - `noLen31` — только у коробок полей ввода (`nickInp`, `nameInp`, `textInp`). У `<select>` `length` — число вариантов.
  - `orderEmpty`, `andOr`, `dishText` — нейтральные тексты.
  - `noIf31`: в `¤1` нет `if`, `?`, `switch`, `&&`, `||`, и все отправки приняты. Через `cond && (…)` проверку можно написать без `if`, и тогда «Kodda tekshiruv yo'q» было бы неправдой.
- **G — принимаю с уточнением условий.** Вместо `edge31` — ключи по таблице.
  - Все четыре звучат **только в «Laqab» и «Fikr»**: в «Buyurtma» нет ни числа, ни знака, и «qaysi son va qaysi belgi» было бы не о том.
  - «Подходящая не принята» значит: подходящая анкета получила **предупреждение о длине** (`OUT.nickMin3` / `OUT.reviewLong`). Если ей пришло другое (например, `OUT.needNick` при перевёрнутом условии), это не граница → `table31` / `hidden31`.
  - Порядок: `dir31` (короткая или длинная принята **и** подходящая получила предупреждение о длине) → `shortPass31` («Laqab») / `longPass31` («Fikr») → `okRejected31`.
  - `okRejected31`, `shortPass31` и `longPass31` есть и в группе скрытой серии, до `hidden31`.
- **H — принимаю.** Текст `byHand31` правдив и для условия, и для сообщения.
- **I — принимаю.** `form#nick` повторял бы id поля, и `querySelector("#nick")` вернул бы форму. Форма — `form#profile`, печатная строка — `let form = document.querySelector("#profile");`.
- **J — принимаю.** Успех «Buyurtma» не смотрит на поле имени после принятия. Если ученик очистил имя, шаг видимой серии «стереть имя до пустого» на пустом поле не выполняется (стирание — только непустого, 28/03 п. 1), а Enter даёт отправку с пустым именем: ожидание то же, `OUT.needBoth`.
- **K — принимаю.**
  - Разгадка — «Nol ham son ekan-ku!», E2 — «Nolni hisobga olmagan ekanman!», конец H2 — «Boshqacha bo'lishi mumkin emas! Yoki adashyapmanmi? Hademay ko'ramiz.»
  - «yoki» в речи здесь значит «или». Правило Урока 12 («yoki» — термин `||`) не нарушено: в Уроке 31 «yoki» везде совпадает со смыслом `||` (`andOr`, `cardGoal[1]`), противопоставления «бери одно» нет.
- **L — принимаю.**
  - Одно «ya'ni» — на «matn uzunligi» (S1 `steps[0]`).
  - «harflar soni» всегда звучит вместе с «probel ham sanaladi».
  - «belgilar soni» не звучит: «belgi» в курсе — знак сравнения.
- **M — принимаю.** Мост: «bo'sh va juda qisqa» (проверка смотрит только на длину), «bo'sh joy» вместо «qator» («qator» в курсе — строка кода), «yangi element». Сверка с Уроком 32 — п. 6.2.
- **N — принимаю.** `UI.spaceRow` — для шага `type(" ")`.
- **O — принимаю.**
  - `short2` — «Oy» / «Ян» / «Al»; `ko` + `di`.
  - Длины по п. 1.4 `02`: все `longMsg*` / `longFb*` от 23 до 31 знака, ни одна не равна 20; `hi`, `thanks`, `great`, `nice` — 2–7 знаков.
- **P — принимаю.** Образцы третьей ступени — «город» на языке урока, параметр `event`.

### Раздел 5 (сверка с 30/03): согласен со всеми 9 пунктами
1. **Мост E1.** H2 `say[0]` содержит оба вопроса моста дословно (п. 6.1).
2. **META** — «31-dars. Formani oddiy tekshirish» (= `UI.next` Урока 30 с номером). «forma» — только печатно.
3. **Известное** из Урока 30 — без повторного объяснения.
4. **Не учили.** `trim()` и `return` засчитываются, но не звучат.
5. **Пара `oneA` + `li` вместо `aliAdd`.** Нужен шаг из одной буквы; `aliAdd` урок не использует.
6. **Ключи «годятся / не годятся»** — использованы с их условиями. К пункту `02` «`empty1` Урока 28 тоже не годится» (D) согласен.
7. **Payload** — `store.j17bProg`; `j17Prog` не нужен.
8. **Одно «ya'ni».**
9. **Движок:** шаги Урока 30, `type` одной строкой, `UI.spaceRow`, `UI.unchecked` и `JE_UI.prevented` ссылкой. Новых строк `JE_UI` нет.

### Раздел 1 (9 ответов): согласен со всеми
- «tekshiruv» — вещь, «tekshirish» — действие и печатное название.
- Отказ — «qabul qilinmadi» («rad etish» книжное, «qaytarish» занято под `return`).
- Сообщение страницы в речи — «ogohlantirish» / «предупреждение» / “warning”.
- `min2` — «Ismda kamida 2 harf bo'lsin».
- Строки серий и длины — п. 3–4 `02`.
- `length` — «harflar soni», новое слово — «matn uzunligi».
- `UI.next` Урока 32 — «Elementlar yaratamiz: createElement va append» / «Создаём элементы: createElement и append» / “Creating elements: createElement and append”.
- `UI.spaceRow`, карточки — по `02`.
- Живость: «sezmaydi» и «Yuz birinchi o'yinchi kelsa-chi?» остаются.

### Раздел 2
- **19 мест «неправда на части ввода» — подтверждаю все.** Пункты 9, 12, 16 — с уточнениями E, F, G выше.
- **9 расхождений — подтверждаю все:**
  - зачины;
  - «belgi»;
  - «bo'sh joy» вместо «qator»;
  - ветка — «yo'l», как в Уроке 11;
  - «oldin» вместо «avval»;
  - образец S4 R1 со словом `length` неизбежен: слот — одно слово, образец — целая другая строка (как правка M Урока 30);
  - «Buyurtma» без проверки поля (J);
  - `UI.spaceRow`;
  - тексты на языке урока.
- **Таблица вводов** сходится с п. 3. Исключения — три строки, где я уточнил условия выше:
  - `preventLate`, когда отмена не выполнилась ни разу → `reload30`;
  - `noIf31` с `&&` → `table31`;
  - «Buyurtma» с отвергнутой подходящей анкетой → `table31` / `hidden31`.

### «Не проверено» у редактора
- Голос («length», «value», «Rahmat, A!» внутри узбекской фразы) — на слух на платформе при сборке; правит только редактор.
- `tekshir.mjs` — при сборке.
- Черновик Урока 32 — сверен мной (п. 6.2).
- Ключ строки стирания (Урок 28) и `hint3Line` / `hint3` Урока 25 — ссылкой, дословно.

## 2. Что меняется в механике по сравнению с `01`
1. **S4 R1:** условие `callLen` (A); `nearLen` — только при «A» принято; `undefLen` — по таблице.
2. **S4 R2:** `bareValue30` раньше `noBox31`.
   - `form.value = …` и `nameInp = …` с одним «=» → `other`: `assign` говорит о записи в поле, а здесь пишут в анкету или в коробку.
3. **S7:**
   - `emptyBody31` / `emptyListen31`;
   - группа перезагрузки по E с новым условием `preventLate`;
   - `pressForm` первым в группе без перезагрузки;
   - условия `noLen31`, `noIf31`;
   - ключи границ по G (только «Laqab» и «Fikr», только по предупреждению о длине);
   - `byHand31` по H;
   - `form#profile` (I);
   - «Buyurtma» без проверки поля после принятия (J).
4. **Таблица:** строка `UI.spaceRow`.
5. **Без изменений с `01`:**
   - 9 экранов (H2, S1–S7, E2), коды, остановки показов;
   - серии и скрытые серии, кусочки S5, раунды S2, S4, S6, карточки S7;
   - `store.j17bProg`, `artifact js-form-check`;
   - «успех до причин», `lad.clear()`, `zwOdd`, сброс при входе и запуске.

## 3. Окончательный порядок причин

**Общее:**
- успех — по результату серии, проверяется первым;
- `v` — после trim, «;» в конце срезается, «умные» кавычки — как обычные;
- ранняя SyntaxError, «Cannot access … before initialization» и другая ошибка выполнения → `other` (в S7 — `other8`);
- ни одна причина не повторяет ввод;
- «по таблице» — по строкам, которые ученик видит.

### H2, S1, S3 — без ввода
Ход и речь — по `01` и текстам `02`.

### S2 — выбор мини-страницы
Раунды, варианты и ключи — по `01`, реакции, близнецы, `riddle`, `why`, подсказки — по `02`.
- После R1 при любом ответе звучит `C.s2.riddle`, «Hisob» подсвечивает `"".length → 0` и `0 < 2 → true`.
- Третья ступень — `C.s2.hint3`; при промахе на близнеце — `twinNo`.

### S4 R1 — `if (nameInp.value.¤ < 2) {`
0. **Успех:** «A» → `OUT.min2`, «Ali» → «Rahmat, Ali!»; в скрытой серии пусто → `OUT.min2`, `OUT.madina` → принято. Засчитываются `length` и `trim().length`.
1. `empty`.
2. `CYR_JS`.
3. `dotTwice31` — `v` начинается с «.».
4. `valueTwice` — `v` без учёта регистра начинается с `value`.
5. `wholeLen` — в `v` есть пробел, `<`, `>`, `=` или `;`.
6. Запуск и серия:
   - ранняя SyntaxError → `other`;
   - TypeError «… is not a function», имя перед «(» — `length` с точностью до регистра или 1–2 букв → `callLen`;
   - другая ошибка → `other`.
7. `nearLen` — `v` ≠ `length`, но совпадает без учёта регистра или отличается на 1–2 буквы, и «A» принято.
8. `undefLen` — «A» принято.
9. `other`.

### S4 R2 — `if (¤) {`
0. **Успех:** пусто → `OUT.needName`, имя → «Rahmat, …!» в обеих сериях.
1. `empty`.
2. `CYR_JS`.
3. `wholeIf` — `v` начинается с `if` или в нём есть `{`.
4. Запуск и серия:
   - ранняя SyntaxError → `other`;
   - ReferenceError «value is not defined» → `bareValue30`;
   - другая ReferenceError → `noBox31`;
   - другая ошибка → `other`.
5. `assign` — трасса: условие записало значение в `nameInp.value`.
6. `formCond` — в `v` есть `form.value` без одиночного «=» после него.
7. `elCond` — `v` начинается с `nameInp` и сразу знак сравнения.
8. `spaceStr` — сравнение с кавычками, где только пробелы.
9. `inverted` — пусто принято, имя получило `OUT.needName`.
10. `nameCaught` — пусто поймано, но и имя получило `OUT.needName`.
11. `emptyMissed` — пусто принято.
12. `other`.

### S4 R3 — `} else if (nameInp.value.length ¤) {`
0. **Успех:** пусто → `OUT.needName`, «A» → `OUT.tooShort`, «Ali» → принято и поле пустое; в скрытой серии `OUT.short2` → принято, «A» → `OUT.tooShort`. Засчитываются `< 2`, `<= 1`, `=== 1`, `== 1`, `< "2"`.
1. `empty`.
2. `CYR_JS`.
3. `wholeLen3` — в `v` есть `length`, `nameInp`, `)` или `{`.
4. `gtEq` (Урок 12).
5. `signGap` (Урок 19).
6. Ошибка запуска или серии → `other`.
7. `assign3` — `v` начинается с одиночного «=».
8. `edge` — «A» поймано, «Ali» принято, `OUT.short2` получило `OUT.tooShort`.
9. `dir` — «A» принято, «Ali» получило `OUT.tooShort`.
10. `never` — «A» принято.
11. `always` — каждое непустое получило `OUT.tooShort`.
12. `other`.

### S5 — сборка (место × кусочек)
Тексты описывают итог при верных остальных местах.
- **Место 1:** `textInp.value.length` → `lenEmpty` · `chat.value` → `formPiece31` · `textInp` → `elPiece31` · другие → `p1`.
- **Место 2:** `textInp.value` → `textCmp` · `textInp.length` → `elLen` · `textInp.value.length()` → `callPiece` · другие → `p2`.
- **Место 3:** `last.textContent = ""` → `clearMsg` · `textInp.value`, `textInp.value.length` → `noAssign` · другие → `p3`.
- Второй промах на месте → `hints[1]`, третий → `hints[2]`, четвёртый → `hintLit` (Урок 28).
- После сборки — видимая и скрытая серии, таблица, `ok`.

### S6 — FixLine
- Строка → исправление → серия → `why` после верного.
- Неверные строки — `msgOk` / `msgOk2` (строка 4 в R2) / `msgOk3`.
- Неверные исправления — `fixNo.*` по `02`.
- Третья ступень — `hint3Line` / `hint3` Урока 25.

### S7 — своя проверка (`¤1` — тело `check`, `¤2` — подписка)
0. **Успех:**
   - ошибок нет;
   - в `¤2` есть `addEventListener(`;
   - «↻» нет ни в одной отправке;
   - после каждой отправки обеих серий `#msg` и поле — как в мини-таблице карточки (у «Buyurtma» поле имени после принятия не проверяется).

   Засчитываются `||`, `else if`, отдельные `if`, `trim()`, `return`, анонимная функция, `returnValue = false`, `click` у кнопки с отменой (после успеха — `UI.clickToo30`).

*До запуска:*
1. `emptyBody31` / `emptyListen31`.
2. `CYR_JS` / `cyrSel` / `cyrEv`.
3. `noListen30`.

*Запуск:*

4. Ранняя SyntaxError: `dupBox` / `syntax8`.
5. Ошибка при запуске внутри вызова `check` со строки `¤2` → `called30` (путь 1).
6. ReferenceError: `noFn8` / `name27` / `other8`.
7. TypeError: `strFn` / `constBox` / `listenCase` / `notEl30` / `other8`.
8. Другая ошибка → `other8`.

*Красное при отправке:*

9. По порядку: `noParam30` · `bareCmd` · `bareValue30` · `typeName30` · before initialization → `other8` · `constBox` · `caseCmd` · `cmdNotEvent` · `callLen31` («… .length is not a function») · `callValue` · `typeNull30` · `typeType30` · `other8`.

*Функция ни разу не вызвана:*

10. По порядку: `called30` (путь 2) · `submitNotForm` · `onPrefix28` / `caseEv28` / `otherEvent30` / `noEvent30` · `silent30`.

*Вызвана, но была перезагрузка:*

11. По порядку:
    - `noParens30`;
    - `pressForm` / `inputForm` / `changeForm` / `keyForm` (+ `evTail`) — условия 30/03 п. 3;
    - `otherEvent30`;
    - `preventLate` — на отправках `submit` функция вызывалась каждый раз, `preventDefault` выполнился хотя бы раз и не каждый раз;
    - `stopProp` — `stopPropagation(` есть, `preventDefault` и `returnValue` нет;
    - `noPrevent` — `preventDefault` и `returnValue` в `¤1` нет;
    - `reload30`.

*Без перезагрузки, но не как на карточке:*

12. По порядку:
    - `pressForm` (+ `evTail`);
    - `assignIf`;
    - `noLen31` — только коробки полей ввода;
    - `formValue` / `eventValue` / `elInText30`;
    - `noIf31` — нет `if`, `?`, `switch`, `&&`, `||`, и все отправки приняты;
    - `orderEmpty` — «Laqab», пусто → `OUT.nickMin3`;
    - `andOr` — «Buyurtma», в `¤1` есть `&&`, и анкета с одной пустой частью принята;
    - `dishText` — «Buyurtma», в `¤1` строка, равная тексту `OUT.pickFood`;
    - `dir31` — «Laqab» / «Fikr»: короткая (длинная) принята, и подходящая получила предупреждение о длине;
    - `shortPass31` — «Laqab», 1–2 буквы приняты;
    - `longPass31` — «Fikr», длинный принят;
    - `okRejected31` — «Laqab» / «Fikr», подходящая получила предупреждение о длине;
    - `clearBad` — после непринятой поле пустое;
    - `noClear31` — «Laqab» / «Fikr», принято, а поле не пустое;
    - `table31`.

*Скрытая серия (видимая верна):*

13. По порядку:
    - `byHand31` — в `¤1` строка в кавычках, равная строке видимой серии этой карточки (`OUT.ko`, `OUT.ko` + `OUT.di`, `OUT.ali`, `OUT.great`, `pizza`);
    - `indexOrder` (Урок 29) — `selectedIndex`;
    - `okRejected31` (например, «Ali» в «Laqab»);
    - `shortPass31` / `longPass31`;
    - `hidden31`.
14. `other8`.

### Почему тексты не врут
- **Строки:** `"".length` = 0, `" ".length` = 1, `"Kodi Run".length` = 8. `undefined < 2` и `"Kodi, …" > 20` дают false. `0 === ""` — false.
- **Элементы:** у `<input>` нет `length`, у `<select>` `length` — число вариантов. Поэтому `noLen31` ограничен полями ввода.
- **Запись в условии:** присваивание в `if` пишет в поле, `""` — ложное значение. Запись `length` у строки в обычном скрипте тихо пропускается.
- **Отмена:** без неё (или с отменой не на этой ветке) Chrome отправляет форму. `preventLate` и `reload30` различаются тем, сколько раз отмена реально выполнилась.
- **Границы:** ключи границ говорят о числе и знаке только там, где анкету отвергло предупреждение о длине.
- **«и» и «или»:** «va» belgisi правда true только при двух true; `option value=""` правда даёт `value === ""`.
- **По таблице:** `orderEmpty`, `clearBad`, `noClear31`, `table31`, `hidden31` — ученик видит их основание.

## 4. Ключи

### 4.1. Принимаются
Все ключи `02` разд. 3 (META, `UI.spaceRow`, `UI.next`, `OUT`, H2, S1–S7, E2) — дословно.

### 4.2. Изменённые
Текстов нет. Изменены только условия звучания: `callLen`, `nearLen`, `preventLate`, `noIf31`, `dir31`, `shortPass31`, `longPass31`, `okRejected31` (п. 1, 3).

### 4.3. Не используются
- `edge31`, `empty1` (Урок 28), `nameBadFn`, `nameBusyFn`, `nameTaken`;
- `formPiece` и `elPiece30` (Урок 30);
- `OUT.aliAdd`, `OUT.kodiAdd`;
- ключи Урока 30 «не годятся» (30/03 п. 4.5 (6)).

### 4.4. Ссылкой
- **Урок 30:**
  - `UI.pickTable`, `UI.didWhat`, `UI.tapRow`, `UI.typedRow`, `UI.sendRow`, `UI.pickRow`, `UI.enterRow`, `UI.reloaded`, `UI.formLbl`, `UI.trySend`, `UI.clickToo30`, `UI.now`, `UI.later`, `JE_UI.prevented`, `JE_UI.reload`;
  - `OUT` «Turnir», «Xabar», «Buyurtma», «Fikr»;
  - ключи S7: `called30`, `submitNotForm`, `otherEvent30`, `noEvent30`, `silent30`, `noParens30`, `pressForm`, `inputForm`, `changeForm`, `keyForm`, `evTail`, `stopProp`, `noPrevent`, `reload30`, `noParam30`, `bareCmd`, `bareValue30`, `typeName30`, `caseCmd`, `cmdNotEvent`, `typeNull30`, `typeType30`, `formValue`, `eventValue`, `elInText30`, `noListen30`, `notEl30`;
  - тексты `empty2` / `empty3` для `emptyBody31` / `emptyListen31`.
- **Урок 29:** `indexOrder`, `C.s2.hint3`.
- **Урок 28:**
  - `strFn`, `onPrefix28`, `caseEv28`, `callValue`, `hintLit`;
  - `C.s8.hints[2]`, `C.e1.eyebrow`, `JE_UI.valueLine`;
  - строка шага `erase`;
  - `OUT.namePh`, `OUT.ali`, `OUT.madina`, `OUT.nickPh`.
- **Урок 27:** `cyrEv`, `dupBox`, `syntax8`, `noFn8`, `name27`, `constBox`, `listenCase`, `other8`.
- **Урок 25:** `hint3Line` / `hint3`.
- **Урок 23:** `cyrSel`, `OUT.title`, `OUT.redErr`.
- **Урок 19:** `signGap`. **Урок 12:** `gtEq`.
- **Уроки 23–27:** `UI.unchecked`, `UI.expected`, `UI.got`, `UI.nextLesson`, `UI.finish`.

### 4.5. Что затрагивает Урок 32 «Создаём элементы: createElement и append»

1. **Мост E2** (дословно из `02`):
   - uz «Endi turnir bo'sh va juda qisqa ismlarni qabul qilmaydi. Lekin har bir yangi «Rahmat» oldingisining o'rniga chiqadi: o'yinchilar ro'yxati hech qayerda ko'rinmaydi. Sahifaga oldindan yuzta bo'sh joy tayyorlab qo'yamizmi? Yuz birinchi o'yinchi kelsa-chi? Kod har bir o'yinchi uchun sahifada yangi elementni o'zi yarata oladimi? Buni keyingi darsda bilib olamiz!»
   - ru «Теперь турнир не принимает пустые и слишком короткие имена. Но каждое новое «Спасибо» встаёт на место прошлого: списка игроков нигде не видно. Заранее приготовить на странице сто пустых мест? А если придёт сто первый игрок? Может ли код сам создать на странице новый элемент для каждого игрока? Узнаем в следующем уроке!»
   - en “Now the tournament refuses empty and very short names. But each new “Thanks” takes the place of the last one: the player list isn’t shown anywhere. Should we set up a hundred empty spots on the page in advance? What if a hundred and first player comes? Can the code create a new element on the page for each player by itself? We’ll find out in the next lesson!”
2. **Название печатно** — `UI.next` (п. 1, раздел 1). В META Урока 32 — «32-dars. …» / «Урок 32. …» / “Lesson 32. …”.
3. **Урок 32 может считать известным:**
   - всё из 30/03 п. 4.5 (3);
   - `length` у текста (`nameInp.value.length`, пробел считается, у пустого — 0);
   - проверку анкеты через `if` / `else if` в функции `submit`: не подходит — предупреждение, написанное остаётся в поле; подходит — принимаем и очищаем поле;
   - «первое true выигрывает» (Урок 11);
   - `||` — из Урока 12. В Уроке 31 он был только в карточке «Buyurtma», на выбор.
4. **Не учили:**
   - `trim()`, `return` для раннего выхода — засчитывались по результату;
   - `required`, `type="email"`, `invalid`;
   - `FormData`, `form.elements`, `event.target`;
   - список принятых анкет: на страницах Урока 31 его нет, это тема Урока 32.
5. **Ключи ссылкой.**
   - **Годятся** (с их условиями):
     - `preventLate`, `assignIf`, `noLen31`, `callLen31`, `noIf31`, `formCond`, `elCond`, `spaceStr`;
     - `andOr` — если проверяют две части анкеты;
     - `clearBad`, `noClear31` — если поле после отправки очищают;
     - `emptyBody31` / `emptyListen31` — если слоты «тело функции» и «последняя строка — подписка анкеты»;
     - `byHand31`, `hidden31` — при сериях с отправкой;
     - `table31` — только при карточках и отправках.
   - **Не годятся** — привязаны к раунду, карточке или странице Урока 31:
     - реакции S2;
     - причины S4: `dotTwice31`, `valueTwice`, `wholeLen`, `wholeLen3`, `wholeIf`, `nearLen`, `undefLen`, `noBox31`, `assign`, `assign3`, `inverted`, `nameCaught`, `emptyMissed`, `edge`, `dir`, `never`, `always`;
     - кусочки S5, `fixNo` S6;
     - `orderEmpty`, `dishText`, `shortPass31`, `longPass31`, `okRejected31`, `dir31` — названы «Laqab», «Fikr», «Taomni tanlang» или границы карточки.
6. **Payload:** `store.j17bProg = { card, code }`. Урок 32 его не использует.

## 5. Что нужно движку сверх слоя Уроков 23–30
1. **`length` у строки** — свойство только для чтения.
   - `.length()` → TypeError «<путь>.length is not a function».
   - Запись в обычном скрипте тихо пропускается.
   - «Hisob»: `nameInp.value.length → "Ali".length → 3`.
2. **`length` у `<select>`** — число вариантов, честно, как в Chrome. У `<input>` — нет (undefined).
3. **`trim()`** и другие методы строк — честно, если нетрудно; иначе ошибка как в Chrome.
4. **Сравнения смешанных типов как в Chrome:**
   - `undefined < 2`, `"Kodi, …" > 20`, `<функция> < 2` → false;
   - `"1" < "2"`;
   - `0 === ""` → false;
   - `element === ""` → false, `element !== ""` → true;
   - `form.value == null` → true.
5. **Присваивание в условии** пишет в поле (страница, `JE_UI.valueLine`), значение выражения — присвоенное. Трасса помечает «условие записало в поле» (для `assign`, `assignIf`).
6. **Метки веток внутри вызова от события:** true / false, `UI.unchecked`, гаснущая ветка; на каждой отправке — заново.
7. **Учёт выполнения `preventDefault` по отправкам** — для различия `preventLate` и `reload30`.
8. **`option value=""` и шаг `pick("")`.** Шаг `erase` на пустом поле не выполняется (28/03).
9. **Шаг `type(" ")`** — строка `UI.spaceRow`, во второй строке `value: " "`.
10. **Мини-страницы для `h2Guess`** — один кадр (по S3 Урока 30).
11. **Таблица:** «↻» и «что в поле после отправки».
12. **Страница «Laqab»** — `form#profile`, `input#nick`.
13. **Случаи для `test/cases.mjs`:**
    - `"".length` → 0; `" ".length` → 1; `"Kodi Run".length` → 8;
    - `nameInp.length` → undefined; `food.length` → 4 (с `option value=""`);
    - `nameInp.value.length()` → TypeError с текстом Chrome;
    - `if (nameInp.value = "")` — поле пустеет, ветка else;
    - `if (nameInp.value.length = 1)` — тихо, ветка if;
    - `undefined < 2`, `"Kodi, bugun birga o'ynaymiz!" > 20` → false;
    - `nameInp !== ""` → true; `form.value == null` → true;
    - `preventDefault` только в else: пустая анкета даёт перезагрузку, анкета с именем — нет;
    - `preventDefault` в ветке, куда серия не заходит: перезагрузка на каждой отправке;
    - `food.value` у `option value=""` → `""`;
    - `nameInp.value === "" || food.value === ""` и тот же с `&&` на четырёх сочетаниях;
    - `nameInp.value.trim().length`;
    - `erase` на пустом поле — без событий.

**Экраны** — по `01` п. 5: `h2Guess` с курсором и мини-страницами; RunShow (S1, S3); Predict с близнецами (S2); GapTask с серией и таблицей (S4); `BuildTokens` со скрытой серией (S5); FixLine (S6); OwnFn с двумя полями, карточками, чек-листом и `store.j17bProg` (S7); E2 с `finalKeys`.

## 6. Сверки

### 6.1. H2 ↔ мост E1 Урока 30 (30/03 п. 4.5 (1))
- **Сходится дословно на трёх языках.** В H2 `say[0]` стоят оба вопроса моста:
  - uz «O'yinchi hech narsa yozmay, darrov «Yuborish» tugmasini bossa-chi?» и «Ismga bitta harf yozsa-chi?»;
  - ru «А если игрок ничего не написал и сразу нажал «Отправить»?» и «А если в имени всего одна буква?»;
  - en “But what if a player types nothing and taps Send right away?” и “And what if the name is just one letter?”.
- **Оба случая показаны:** пустое — H2 (курсор), S2 R1, S3; одна буква — H2, S1, S3.
- Страница — «Turnir» Урока 30, кнопка `OUT.send`. META = `UI.next` Урока 30 с номером.

### 6.2. E2 ↔ Урок 32
Что сходится с черновиком Урока 32:
- в голосе моста нет номера урока, `createElement` и `append`;
- вопрос моста («может ли код сам создать новый элемент для каждого игрока») ведёт к загадке Урока 32 («createElement сам ставит элемент на страницу»);
- «сто пустых мест заранее» сходится с S1 `say[1]` Урока 32 («в index.html всего два пункта, и сам список не вырастет»);
- `ul#players` с двумя пунктами, написанными в HTML руками, — те самые «заранее приготовленные места»;
- «элемент» — слово уроков DOM.

**Правка S1 Урока 32** (по его же разделу 6, п. 1: если мост задаёт вопрос, первая фраза S1 повторяет его дословно). Заменить `say[0]` на текст ниже; остальное в S1 не меняется:
- uz «Kod har bir o'yinchi uchun sahifada yangi elementni o'zi yarata oladimi? O'tgan darsni shu savol bilan tugatgandik. Mana turnir sahifasi, endi unda ishtirokchilar ro'yxati bor. Yangi o'yinchi shu ro'yxatda paydo bo'lishi kerak. Ismingizni yozib, anketani yuboring!»
- ru «Может ли код сам создать на странице новый элемент для каждого игрока? Этим вопросом закончился прошлый урок. Вот страница турнира, теперь на ней есть список участников. Новый игрок должен появиться в этом списке. Напиши имя и отправь анкету!»
- en “Can the code create a new element on the page for each player by itself? That’s the question the last lesson ended with. Here’s the tournament page, and now it has a list of players. A new player has to show up in that list. Type a name and send the form!”

Пометки к S1 Урока 32:
- Фраза «Anketani yuborishni ham, tekshirishni ham o'rgandik…» уходит: вопрос моста её заменяет.
- Окончательные слова — за редактором Урока 32, первая фраза — дословно.
- Остальные пункты раздела 6 черновика Урока 32:
  - S1 без кода проверки — согласен. Проверка не нужна для загадки, а «с именем или без» там честно: `append` ещё нет, список не меняется при любом вводе;
  - страница без списка сложности — согласен;
  - `length` текста Урок 32 не использует — согласен.

## 7. Итог для исполнителя
- **Экраны:** H2, S1–S7, E2 — 9 экранов. Тексты — дословно из `02` разд. 3, условия — по п. 1–3 этого документа.
- **Payload:**
  - `solved` (сам / с помощью / не сделал) по S2, S4, S5, S6, S7;
  - `hook-guess` (H2, не оценка);
  - `riddleAnswer`, `twinMisses` (S2);
  - `hiddenFail` (S7);
  - `ownCheck` { `card`, `code` — текстом };
  - `artifact: { type: 'js-form-check', code }`;
  - `store.j17bProg = { card, code }` — только при успехе S7;
  - напечатанное, выбранное и отправленное на странице — ни в журнал, ни в payload, ни в голос.
- **Проверить по всему уроку:**
  - «ya'ni» — один раз (S1 `steps[0]`);
  - «xato» в речи нет;
  - «harflar soni» — с «probel ham sanaladi», «belgilar soni» не звучит;
  - ветка — «yo'l»; «oldin», а не «avval»;
  - сообщение страницы в речи — «ogohlantirish», цифры из `OUT` в речи не цитируются;
  - «anketa» в речи, «forma» — только печатно;
  - аффикс не клеится к коду («length xususiyati», «value xususiyati»);
  - RU на «ты» без рода ученика;
  - символов `+ = < > / { } ( ) ;` и квадратных скобок в звучащих строках нет;
  - третья ступень ≠ ответ (образцы — анкета города), вторые ступени — вопросы;
  - зачины не повторяют прошлые уроки (K).
- **Числа в русских текстах:** «2 буквы», «3 буквы», «20 букв» — печатно, согласовано («хотя бы 2 буквы», «хотя бы 3 буквы», «длиннее 20 букв»); в речи — словами, через предлог «меньше двух», без согласования с числительным.
- **Раунды:** `lad.clear()`, `zwOdd`.
- **Раскладка 360×640** — по `01` и рискам `02`:
  - S3 и S4 R3 — 13–15 строк, окно кода листается к горящей строке, метки true / false не закрывают конец строки;
  - S5 — кусочки в две строки, «Память» прячется на низком телефоне;
  - мини-страницы S2 — столбиком, R2 — полосы из двух кадров;
  - `cardGoal` «Laqab» и «Fikr» в uz и RU — по три строки;
  - плашка E2 `keep` — две строки;
  - `longFb` в ячейке таблицы — переносом;
  - разборы `preventLate`, `orderEmpty`, `andOr` и мост E2 помещаются в панель.
- **Клавиатура:**
  - S4 — над клавиатурой поле и кнопка проверки;
  - S7 (тело до 8 строк) — карточки, чек-лист, «Память» и DevTools прячутся;
  - поле страницы (`UI.trySend`) — по 30/03 п. 5.14.
- **CSS урока** — после CSS Урока 30, последним — `../js1/jfix.css`.

Открытых вопросов нет.
