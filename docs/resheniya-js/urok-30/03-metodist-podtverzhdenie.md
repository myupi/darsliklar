Агент: методист · Область: подтверждение Урока 30 JS «Формы: submit» (`lessons/javascript/17q1-formy.jsx`, n: 17, часть k: 1) · Итог: passed. Файлы не менял.

Документ отвечает на тексты редактора `docs/resheniya-js/urok-30/02-redaktor.md` к моему черновику `urok-30/01-metodist.md`. Из `02` прочитаны целиком все разделы:
- 1 — ответы;
- 2 — 17 мест, где текст был бы неправдой, 12 расхождений и таблица вводов;
- 3 — тексты;
- 4 — правки A–N;
- 5 — сверка с 29/03.

**Что сверено:**
- `urok-29/03`:
  - п. 1–2 — что меняется у списка и `click`;
  - п. 4.2 — мост E2;
  - п. 4.4–4.5 — ключи ссылкой, ответы Уроку 30;
  - п. 5 — шаги серии `pick` / `enter` / `leave`, таблица, «Hodisalar»;
  - п. 6.2, 7;
- `urok-28/03`:
  - п. 1 «Что ещё меняю» — серия, ярлык, `change`;
  - п. 4.2 — нейтральные `strFn` / `called28`;
  - п. 4.4–4.5;
  - п. 5 — поле, таблица, «Hodisalar»;
- `urok-28/02` — тексты ключей, которые беру ссылкой (`onPrefix28`, `caseEv28`, `textOfInput8`, `caseValue`, `whole`, `wholeEv`, `C.s5.msgs.other`, `hintLit`, `C.s8.hints[2]`);
- `urok-27/03` (п. 3–5: события, ключи ссылкой; `event` и анонимную функцию там не учили), `urok-26/03`, `urok-25/03` (решение G), `urok-24/03` п. 5, `urok-23/03` п. 4.3.

**Что главнее чего для исполнителя:** этот документ > `02` раздел 5 > `02` раздел 4 > `02` раздел 3 > `01`.
- Тексты — дословно из `02` раздела 3, с правками раздела 4 и п. 4.2 этого документа.
- Механика и порядок причин — по п. 2–3 этого документа.
- Коды экранов, остановки показов, серии, журнал и payload — по `01` с поправками п. 2.
- Движок — слои Уроков 23–29 и п. 5 этого документа.
- Ключи прошлых уроков, взятые ссылкой, — дословно из их документов.

## 1. Правки редактора

### Раздел 4 (A–N)

**A — принимаю.**
- В S5 R1 и S8 `onPrefix30` / `caseEv30` заменяются ссылкой на `onPrefix28` / `caseEv28`. Их тексты («…brauzer bunday hodisani bilmaydi va funksiya chaqirilmaydi») правдивы и для анкеты: функция правда не вызывается, а «форма молчит» было бы неправдой.
- `noEvent30` и `otherEvent30` — свои, без ответа и без `evTail`.
- `evTail` звучит только после `pressForm`, `inputForm`, `changeForm`, `keyForm`.

**B — принимаю, с условием по журналу.**
- Тексты `pressForm`, `inputForm`, `changeForm`, `keyForm` одни для S5 и S8. «Rahmat» и «Yuborish» в них не звучат.
- `pressForm` опирается на «функция вызвалась до нажатия кнопки». Условие звучания (п. 3):
  - слушатель стоит у анкеты, её предка, `document` или `window`;
  - в журнале есть вызов функции **раньше первого шага `press` или `enter`**.
- В каждой серии S5 и S8 до букв есть шаг `tap` (п. 3, «Серии»), поэтому условие достижимо.

**C — принимаю.**
- Свой `dotTwice30`.
- `whole30`, `noCmd30`, `reload30` — без ответа.
- `caseCmd` — без фразы о перезагрузке: в S8 ошибка может прийти после верного `preventDefault()`.
- `noCmd30` звучит только в S5 R2. Там строка 5 первая в функции, отмены до ошибки не было, поэтому фраза о перезагрузке правдива.
- `noParens30` — аналогия «как функция без скобок не вызывается». Правдива и на `event.preventDefault = true` в S8.

**D — принимаю.**
- `noBox30`, `undef30`, `wrongProp30` нейтральны.
- `bareValue30`, `eventValue`, `elInText30` годятся для «Fikr» и для списка.
- `caseValue` Урока 28 — только когда перед точкой коробка поля. `form.Value` → `undef30`.
- `bareValue30` — только на событии. При запуске голое `value` идёт по общему порядку: `noFn8` / `name27` (как B Урока 28 и A Урока 29).

**E — принимаю.**
- `fixNo.text` S7 R3 — новый текст: подпись, варианты, надпись кнопки.
- На «Turnir» `form.textContent` — это «Qiyinlik», «Oson», «Qiyin», «Yuborish» с пробелами разметки. Случай в `test/cases.mjs` — по этой странице (п. 5.15).

**F — принимаю, с уточнением условия при запуске.** `called30` — свой, правдив на обоих путях. Ни с `called28`, ни с `strFn` (28/03 п. 4.2) не спорит.
- **Путь 1.** Второй аргумент `¤3` — вызов `¤1`, и при запуске случилась **любая ошибка внутри этого вызова**: «reading 'preventDefault'», ReferenceError, другая TypeError → `called30`. Стоит раньше разбора ReferenceError и TypeError при запуске.
- **Путь 2.** Ошибки при запуске нет, трасса показывает вызов `¤1` со строки `¤3`, а за видимую серию функция ни разу не вызвана → `called30` первым в группе «ни разу не вызвана», раньше `submitNotForm` и `silent30`.
- `strFn` — ссылкой (28/03 п. 4.2).
- **По WebIDL `addEventListener(тип, undefined)` ошибки не даёт** (колбэк допускает null): Chrome молча ничего не добавляет. Движок обязан делать так же. TypeError «parameter 2 is not of type 'Object'» — только на строку, число или логическое значение. Поправка к общим случаям Уроков 28–29 — п. 5.16.

**G — принимаю: решение G оставляем.**
- Довод: одно правило для всех глобальных свойств `window` (25/03); `event` параметром — правильная привычка.
- Отличие от Chrome (там сработал бы `window.event`) записывается в `test/cases.mjs`.
- Путь к `noParam30` один — анонимная функция без параметра в `¤3` (у `¤1` параметр `(event)` печатный). Текст «funksiya qavsida» — без «после имени функции».
- `noPrevent` и `reload30` — без ответа.

**H — принимаю.**
- Скрытая серия «Buyurtma»:
  - `selectedIndex` в `¤2` → `indexOrder` Урока 29;
  - текст варианта (`.text`, `textContent` варианта, строка в кавычках, равная тексту варианта этой страницы) → `labelHidden` Урока 29. Скрытая страница правда меняет текст варианта: `osh` — «Milliy osh» → «Palov».
- `byHand30` — текст про код.

**I — принимаю.**
- Имена — ссылкой `OUT.ali` + `OUT.aliAdd` («Alisher» / «Аня7» / «Amy7»), `OUT.kodi` + `OUT.kodiAdd`.
- Тексты блюд не совпадают с `value` ни в каком регистре ни на одном языке.
- Начальный текст «Fikr» — `OUT.lastReviewPre` + «—».
- Список «Buyurtma» — `<label>Taom <select id="food">…</select></label>`, ярлык — по правилу F.

**J — принимаю.**
- В речи — «anketa».
- `UI.formLbl` — «anketa» / «анкета» / “form”.
- `JE_UI.prevented` — «odatiy ish bekor qilindi».
- «quti / коробка» про форму не говорим.
- Ярлык формы в «Hodisalar» — `UI.formLbl` без `#id`: на каждой странице урока одна форма.

**K — принимаю.** У S3 свои `hint3` (текст `C.s2.hint3` Урока 29, «bashorat»), `twinNo`, у каждого раунда `hints[0]`, `hints[1]`. `C.s3.hint3` Урока 27 не используется.

**L — принимаю.**
- S1 `say[1]` — без «и имя, и сложность».
- S3 `riddle` и E1 `riddle` — без «только»: `returnValue = false` и `click` у кнопки с отменой тоже работают.

**M — принимаю, с уточнением о третьей ступени.**
- Параметр в образцах везде `event`.
- В S5 R2 образец — **целая другая функция** (`function keep(event) { event.preventDefault(); note.textContent = "Shahar: " + cityInp.value; }` / `cityForm.addEventListener("submit", keep);`), а не одна строка.
- Совпадение строки `event.preventDefault();` с ответом неизбежно: команда у события одна. Образец в целом с заданием не совпадает — правило «третья ступень ≠ ответ» соблюдено.

**N — принимаю.** В S6 — «chat», не «анкета» (`formPiece`, `clickPiece30`, `p3`, `say`).

### Раздел 5 (сверка с 29/03): согласен со всеми 8 пунктами
1. **Мост E2** в редакции 29/03 п. 4.2, без «ovoz»:
   - S1 `say[0]` начинается его вопросом дословно (п. 6.1);
   - флажка на странице нет; кнопка — `OUT.send`;
   - слова перезагрузки — из моста.
2. **META** — «30-dars. Formalar: submit» / «Урок 30. Формы: submit» / “Lesson 30. Forms: submit”. «Formalar» — только печатно.
3. **«Turnir»:**
   - ссылкой `OUT.namePh`, `OUT.levelLabel`, `OUT.easy`, `OUT.hard`, `value` `easy` / `hard`;
   - `label` вокруг списка; «variant matni»;
   - отсюда — правка E.
4. **Тексты от порядка Enter / `change` не зависят:** `changeForm` — «maydon o'zgartirib bo'lingach».
5. **Таблица:**
   - `UI.pickTable` ссылкой;
   - строки: свои `UI.tapRow`, `UI.typedRow`, `UI.sendRow`; ссылкой `UI.pickRow`, `UI.enterRow`;
   - столбец «↻» — данные урока.
6. **«Hodisalar»:** всегда — `click`, `input`, `change`, `submit`; разделитель — «↻ » + `UI.reloaded`; ярлык формы — `UI.formLbl` (J).
7. **Ключи:**
   - `allText7`; `labelHidden` (H); `strFn` — ссылкой;
   - вместо `called28` — свой `called30` (F).
8. **`UI.trySend`** — по образцу `UI.tryPick`, RU без рода.

### Раздел 1 (ответы на 14 вопросов): согласен со всеми
1. «anketa» в речи; `form` — как тег («form tegi», «form qutisi»); RU «анкета»; «forma» — только печатно; данные анкеты — «anketadagi ma'lumot».
2. «yuborish»; `submit` — «anketa yuborilganda keladigan hodisa»; перевод «topshirish» — только в подсказках и `evTail`.
3. `preventDefault` — «odatiy ishni bekor qiladi». Единственное «ya'ni» урока — в S2 `steps[2]`.
4. «sahifa qaytadan ochildi» / «открылась заново» / “opened again”.
5. `event` — «hodisa haqidagi obyekt», с опорой на Урок 21 описанием.
6. «birinchi parametrga tushadi» (Урок 14).
7. «brauzer «Yuborish» tugmasini o'zi bosadi».
8. Печатные строки — по разделу 3.
9. `OUT` — по I.
10. Карточки «Ro'yxat» / «Buyurtma» / «Fikr».
11. Урок 31 печатно — «Formani oddiy tekshirish» / «Простая проверка формы» / “Simple form check”.
12. Зачины.
13. Образы помощи: мессенджер, «grafa» анкеты у врача.
14. RU — «анкета», «отправить», без рода.

К п. 6.1 черновика (флажок в мосте) — решено в 29/03 п. 4.2, правка не нужна.

### Раздел 2

**Все 17 мест, где текст был бы неправдой, подтверждаются:**
1. `fixNo.text` (E).
2. S1 `say[1]` (L).
3. `onPrefix` / `caseEv` (A).
4. `noParam30` (G).
5. `called30` (F).
6. `bareValue30` только на событии (D).
7. «только» (L).
8. Нейтральные `inputForm` / `changeForm` / `keyForm` / `pressForm` (B).
9. `caseCmd` (C).
10. `eventValue` (D).
11. `elInText30` (D).
12. `dotTwice30` (C).
13. `undef30` (D).
14. `indexOrder` (H).
15. `byHand30` (H).
16. `reload30` (G).
17. `noParens30` (C).

**Все 12 расхождений подтверждаются:**
- ответ в причинах — по списку `02` п. 18;
- «quti» про форму не звучит;
- «odatiy», а не «oddiy»;
- «открывается заново»;
- «javob» — ни в одной строке урока (в `called30` его нет);
- свой `hint3` S3;
- «matn», а не «yozuv»;
- одно слово на одно: «anketa», «chat»;
- аффиксы — к узбекскому слову;
- RU без рода;
- образцы с `event` (M);
- `UI.pickTable`.

**Таблица проверки вводов** сходится с порядком п. 3, кроме трёх строк, где я уточняю условие (ниже, «Что ещё меняю», 2–4):
- `click` у анкеты;
- редкие известные события;
- `form.preventDefault()`.

**«Не проверено редактором» — решение по каждому пункту:**
1. **Голос** (`preventDefault`, `submit`, `event`, `Enter` внутри узбекской фразы) — проверить на слух на платформе при сборке. Если звучит неверно, правит только редактор; механику это не трогает.
2. **Порядок на Enter** — по 29/03 п. 4.5 (4):
   - `keydown` → `keypress` → `change` (если значение менялось) → неявная отправка на том же `keypress`: синтетический `click` кнопки → `submit`;
   - `keyup` — только если страница не открылась заново.

   Это случай `test/cases.mjs` (п. 5.15). Тексты от порядка не зависят.
3. **`addEventListener(тип, undefined)`** — без ошибки, как в Chrome (F, п. 5.16).
4. **Пробелы `form.textContent`** — тексты говорят о содержимом, не о пробелах.
5. **`tekshir.mjs`** — при сборке.
6. **Шаг «Maydon bosildi» до букв** — есть в каждой видимой и скрытой серии S5, S6, S8 (п. 3, «Серии»).

### Что ещё меняю после своей сверки
1. **S5 R1 и R2: часть Б серии — без новых букв** (нажали в поле, Enter). `goal` R1 / R2 «…«Rahmat, Ali!»…» при старой серии («sher») был бы неверен на второй отправке. В R3 часть Б с `OUT.aliAdd` остаётся — его `goal` называет оба имени.
2. **`otherEvent30`** («u anketa yuborilishi haqida emas») не звучит на `formdata` и `invalid`: первое приходит во время отправки, второе — при проверке анкеты.
   - S5 R1 → `other`;
   - S8: `invalid` (не приходит) → `silent30`, `formdata` (приходит, отправку не отменяет) → `reload30`.

   `beforeinput` → `otherEvent30` (правило 29/03 п. 1, «Что ещё меняю», 3).
3. **`cmdNotEvent`** звучит, только если перед `.preventDefault` стоит одна из коробок печатных строк карточки (элементы страницы). Другой путь (`document`, `window`, своё имя) → `typeType30`.
4. **`pressForm`** — по условию B. Слушатель нажатия у кнопки или поля, вызванный только на нажатии кнопки, сюда не попадает:
   - без перезагрузки — `table30`;
   - с перезагрузкой — `reload30`.
5. **`submitNotForm`** — только если первый аргумент `"submit"`, а слушает элемент, который не анкета и не её предок, не `document` и не `window` (кнопка, поле, абзац). `submit` всплывает: слушатель на `body`, `document`, `window` засчитывается.
6. **`elInText30`** — во всём уроке, `elInText28` не используется. Заголовок S5 в `02` («`elInText28` — Урок 28, дословно») — опечатка, ключ в R3 и S8 — `elInText30`.
7. **S8, группа «функция вызывалась, но перезагрузка»:**
   - ключи события — раньше `noPrevent`: они точнее;
   - `stopProp` — раньше `noPrevent`, с условием «нет `preventDefault` и `returnValue`»: иначе `stopProp` был бы недостижим.
8. **Таблица:** слово серии — одна строка `UI.typedRow`, а не строки по буквам. Вызовы на буквах видны в ячейке «получилось» этой строки (снимок вызовов, 28/03 п. 5.9).
9. **S2 `help[1]` uz — без «ya'ni»**, как предложил редактор (п. 4.2).

## 2. Что меняется в механике по сравнению с `01`
1. **Ключи события у анкеты:**
   - `onPrefix28` / `caseEv28` ссылкой;
   - `evTail` только после четырёх ключей;
   - `otherEvent30` без `formdata` / `invalid` (A, п. 1 «Что ещё меняю», 2).
2. **S5:**
   - часть Б серии R1–R2 без новых букв;
   - свой `dotTwice30`;
   - `caseCmd` без фразы о перезагрузке;
   - R3: `elInText30`, `caseValue` только у коробки поля.
3. **S8:**
   - `called30` на два пути;
   - `strFn` ссылкой;
   - `bareValue30` только на событии;
   - условия `pressForm`, `submitNotForm`, `cmdNotEvent`;
   - порядок группы перезагрузки;
   - скрытая серия: `indexOrder` / `labelHidden` / `byHand30`.
4. **S7 R3 `fixNo.text`** (E).
5. **S3:** подсказки раундов, `hint3`, `twinNo` (K).
6. **Таблица** — `UI.pickTable`, строки `UI.tapRow` / `UI.typedRow` / `UI.pickRow` / `UI.sendRow` / `UI.enterRow`, столбец «↻».
7. **«Hodisalar»:** `submit` всегда, разделитель, `UI.formLbl`.
8. **`OUT`** (I), **образцы** (M), **чат** (N).
9. **Движок:**
   - `addEventListener(тип, undefined)` без ошибки;
   - `window.event` нет (G);
   - шаги `tap` / `press` / `enter` (п. 5).

**Без изменений с `01`:**
- 9 экранов (S1–S8, E1), коды, остановки показов;
- кто действует: S1 — ученик, показы — курсор, задания — серия, после проверки — ученик (`UI.trySend`);
- раунды S3, S5, S7, кусочки S6, карточки S8;
- `store.j17Prog`, `artifact js-form-submit`;
- «успех до причин», `lad.clear()`, `zwOdd`, сброс страницы при входе и запуске.

## 3. Окончательный порядок причин для исполнителя

**Общее:**
- **успех проверяется первым**, причины — только при неуспехе и строго по порядку;
- `v` — ввод после trim, **запуск идёт по обрезанному значению**; «;» в конце срезается; «умные» кавычки — как обычные;
- **«ранняя SyntaxError»** — код не выполнялся ни одной строкой;
- «Cannot access … before initialization» и **другая ошибка выполнения → `other`** (в S8 — `other8`);
- напечатанное, выбранное, имена и код ученика не звучат ни в одной причине, `sayHide` не нужен;
- `EVENTS` — список Урока 27;
- «перезагрузка» — в серии была строка «↻»;
- «вызов» — по журналу «Hodisalar».

**Серии** (шаги — п. 5.6; строки — из `OUT` своего языка):

| Где | Видимая | Скрытая |
|---|---|---|
| S1 | ученик сам | — |
| S2 | курсор: `tap`, `OUT.kodi`, `press`; `tap`, `OUT.kodiAdd`, `enter` | — |
| S3 R1 / близнец | `tap`, `OUT.ali`, `press` / `tap`, `OUT.ali`, `enter` | — |
| S3 R2 / близнец, R3 / близнец | `tap`, `OUT.ali`, `press` | — |
| S4 | курсор: запуск 1 — `tap`, `OUT.ali`, `pick(hard)`, `press`; `tap`, `OUT.aliAdd`, `enter`; запуски 2–3 — `tap`, `OUT.ali`, `press` | — |
| S5 R1, R2 | `tap`, `OUT.ali`, `press`; `tap`, `enter` | — |
| S5 R3 | `tap`, `OUT.ali`, `press`; `tap`, `OUT.aliAdd`, `enter` | — |
| S6 | `tap`, `OUT.hi`, `press`; `tap`, «!», `enter` | новый запуск: `tap`, `OUT.thanks`, `enter` |
| S7 R1–R3 | `tap`, `OUT.ali`, `press` | — |
| S8 «Ro'yxat» | `tap`, `OUT.ali`, `press`; `tap`, `OUT.aliAdd`, `enter` | `tap`, `OUT.madina`, `enter` |
| S8 «Buyurtma» | `tap`, `OUT.ali`, `pick(pizza)`, `press`; `pick(somsa)`, `tap`, `enter` | варианты `somsa` «Tandir somsa», `osh` «Palov», `pizza` «Pitsa»; `tap`, `OUT.madina`, `pick(osh)`, `press` |
| S8 «Fikr» | `tap`, `OUT.great`, `press`; `tap`, `OUT.awesome`, `enter` | `tap`, `OUT.nice`, `enter` |

**Таблица:**
- первая ячейка — действие (`UI.tapRow` / `UI.typedRow` / `UI.pickRow` / `UI.sendRow` / `UI.enterRow`) и второй печатной строкой `value: "…"` поля;
- `UI.expected` — от действия, как у верной программы;
- `UI.got` — текст `#msg`, значения полей, «↻» или красное.

### S1 — живой код (ввода в поле кода нет)
Шаги по `01`. Тексты `02`: `ask[0..2]`, `say[0..2]`, `riddle`, `askDone`.
- Шаг 1 засчитывает любую отправку (кнопка или Enter, с именем и без).
- `riddle` звучит после перезагрузки шага 3; перед ним поле теряет фокус.

### S2, S4 — показы (ввода нет)
- Остановки — по `01`, тексты `02`.
- S2 `help[1]` uz — по п. 4.2.

### S3 — что будет после отправки (мини-полосы «сразу → через миг» + близнецы)
- Раунды, варианты и ключи — по `01`.
- Порядок R1: реакция → `C.s3.riddle` при любом ответе (журнал подсвечивает `submit · anketa → thanks` и разделитель) → близнец при промахе.
- В R2, R3 — реакция, близнец при промахе, `why`.
- Подсказки — `hints[0..1]` раунда, третья ступень — `C.s3.hint3`.

### S5 R1 — `form.addEventListener("¤", send);`
0. **Успех:** после каждой отправки `#msg` = `OUT.thanksPre` + `OUT.ali` + «!», «↻» нет; до первой отправки `#msg` прежний; ошибок нет. По сути — только `submit`.
1. `empty`.
2. `cyrEv` (Урок 27).
3. `wholeEv` (Урок 28).
4. Запуск и серия: ранняя SyntaxError или любая ошибка → `other`.
5. `onPrefix28`.
6. `caseEv28`.
7. `pressForm` + `evTail` — `click`, `mousedown`, `mouseup`, `pointerdown`, `pointerup`; вызов раньше первого `press` / `enter`.
8. `inputForm` + `evTail` — `input`.
9. `changeForm` + `evTail` — `change`.
10. `keyForm` + `evTail` — `keydown`, `keyup`, `keypress`.
11. `otherEvent30` — другое событие из `EVENTS`, кроме `formdata` и `invalid`, и была перезагрузка.
12. `noEvent30` — события нет в `EVENTS`.
13. `other`.

### S5 R2 — `event.¤;` (строка 5, первая в функции)
0. **Успех:** как R1 (засчитывается и `returnValue = false`).
1. `empty`.
2. `CYR_JS`.
3. `dotTwice30` — `v` начинается с «.».
4. `whole30` — в `v` есть пробел, `;`, `=` или слово `event`.
5. Запуск и серия:
   - ранняя SyntaxError → `other`;
   - TypeError «event.<X> is not a function», где `X` без учёта регистра `preventdefault` → `caseCmd`;
   - другая TypeError «… is not a function» → `noCmd30`;
   - другая ошибка → `other`.
6. `noParens30` — `v` ровно `preventDefault`.
7. `caseNoParens` — `v` без учёта регистра `preventdefault`, но не ровно.
8. `stopProp` — `v` начинается с `stopPropagation(` или `stopImmediatePropagation(`.
9. `reload30` — была перезагрузка.
10. `other`.

### S5 R3 — `msg.textContent = "Rahmat, " + ¤ + "!";`
0. **Успех:** после первой отправки `#msg` = `OUT.thanksPre` + `OUT.ali` + «!», после второй — `OUT.thanksPre` + `OUT.ali` + `OUT.aliAdd` + «!», «↻» нет, ошибок нет. Засчитывается любая запись с этим результатом.
1. `empty`.
2. `CYR_JS`.
3. `callValue` (28/03 A) — `v` без учёта регистра кончается на «value, необязательные пробелы, `(`».
4. `whole3` — в `v` есть кавычка, `+`, `;` или `=`.
5. Запуск и серия:
   - ранняя SyntaxError → `other`;
   - ReferenceError «value is not defined» → `bareValue30`;
   - другая ReferenceError → `noBox30`;
   - другая ошибка → `other`.
6. `formValue` — `v` ровно `form.value`.
7. `eventValue` — `v` начинается с `event`.
8. `textOfInput8` (Урок 28) — `v` ровно `nameInp.textContent`, `nameInp.innerText`, `nameInp.innerHTML`.
9. `elInText30` — в таблице `[object HTMLInputElement]` или другое `[object HTML…Element]`.
10. `caseValue` (Урок 28) — `v` = `nameInp.` + без учёта регистра `value`, но не ровно.
11. `undef30` — в таблице `undefined`.
12. `wrongProp30`.
13. `other`.

### S6 — сборка (место × кусочек → ключ), страница «Xabar»
По `01`, тексты `02` с правкой N:
- место 1: `event.preventDefault` → `noParensPiece`, другие → `p1`;
- место 2: `chat.value` → `formPiece`, `textInp` → `elPiece30`, другие → `p2` (Урок 28 `C.s6.msgs.p1`);
- место 3: `"click"` → `clickPiece30`, другие → `p3`.

Второй промах на месте → `hints[1]`, третий → `hints[2]`, четвёртый → `hintLit`. После сборки — видимая и скрытая серии, таблица, `ok`.

### S7 — найди и почини (FixLine, серия)
По `01`, тексты `02` (R3 `fixNo.text` — E). Ход: строка → исправление → серия → `why` после верного. Третья ступень — `hint3Line` / `hint3` Урока 25.

### S8 — своя анкета (`¤1` — имя, `function ¤1(event) {` печатно; `¤2` — тело до 5 строк; `¤3` — подписка)
0. **Успех:**
   - ошибок нет ни при запуске, ни на событиях;
   - в `¤3` есть `addEventListener(`;
   - ни в одной отправке нет «↻»;
   - на каждую отправку обеих серий вызвана функция;
   - после каждой отправки состояние как на карточке (текст `#msg`; у «Fikr» ещё и пустое поле);
   - до первой отправки `#msg` прежний.

   Засчитываются:
   - `preventDefault` в любом месте функции, если до него нет ошибки;
   - `returnValue = false`;
   - анонимная функция;
   - `submit` у `body` / `document` / `window`;
   - `click` у кнопки отправки с отменой — после успеха печатно `UI.clickToo30`.

*До запуска:*
1. `empty1` (Урок 28) / `empty2` / `empty3`.
2. `CYR_JS`; кириллица в кавычках — только в трёх местах:
   - `cyrSel` — аргумент `querySelector(`;
   - `cyrEv` — первый аргумент `addEventListener(`;
   - `cyrCls` — аргумент команды `classList`.
3. `¤1` → `nameBadFn` / `nameBusyFn` / `nameTaken` (имена печатных строк).
4. `noListen30` — в `¤3` нет `addeventlistener` ни в каком регистре.

*Запуск:*

5. Ранняя SyntaxError: «… has already been declared» → `dupBox`; иначе → `syntax8`.
6. Ошибка при запуске внутри вызова `¤1` со строки `¤3` (второй аргумент `¤3` — вызов `¤1`) → `called30` (F, путь 1).
7. ReferenceError при запуске:
   - неизвестное имя начинает второй аргумент `¤3` → `noFn8`;
   - иначе «is not defined» (в том числе `value`) → `name27`;
   - before initialization → `other8`.
8. TypeError при запуске:
   - «parameter 2», второй аргумент — строка → `strFn` (28/03);
   - «Assignment to constant variable» → `constBox`;
   - «<путь>.value is not a function» → `callValue`;
   - имя метода отличается от `addEventListener` только регистром → `listenCase`;
   - «<X>.addEventListener is not a function» → `notEl30`;
   - иначе → `other8`.
9. Другая ошибка при запуске → `other8`.

*Видимая серия — красное при отправке:*

10. Причины:
    - «event is not defined» → `noParam30`;
    - «preventDefault is not defined» → `bareCmd`;
    - «value is not defined» → `bareValue30`;
    - другое «is not defined» → `typeName30`;
    - before initialization → `other8`;
    - «Assignment to constant variable» → `constBox`;
    - «event.<X> is not a function», `X` без учёта регистра `preventdefault` → `caseCmd`;
    - «<коробка печатной строки>.preventDefault is not a function» → `cmdNotEvent`;
    - «<путь>.value is not a function» → `callValue`;
    - «… of null», и в `¤2` есть `querySelector(` → `typeNull30`;
    - другая TypeError → `typeType30`;
    - иначе → `other8`.

*Функция ни разу не вызвана (по журналу):*

11. По порядку:
    - `called30` — трасса показывает вызов `¤1` со строки `¤3` при запуске (F, путь 2);
    - `submitNotForm` — п. 1 «Что ещё меняю», 5;
    - `onPrefix28` / `caseEv28` — по первому аргументу;
    - `otherEvent30` — событие из `EVENTS`, кроме `formdata` и `invalid`;
    - `noEvent30` — события нет в `EVENTS`;
    - `silent30`.

*Функция вызывалась, но была перезагрузка:*

12. По порядку:
    - `noParens30` — в `¤2` есть `preventDefault`, а за ним (после необязательных пробелов) не `(`;
    - `pressForm` + `evTail` — условие B;
    - `inputForm` + `evTail` — первый аргумент `input`;
    - `changeForm` + `evTail` — `change`;
    - `keyForm` + `evTail` — `keydown`, `keyup`, `keypress`;
    - `otherEvent30` — другое событие из `EVENTS`, кроме `formdata`, `invalid`, `submit` и `click` у кнопки отправки;
    - `stopProp` — в `¤2` есть `stopPropagation(` / `stopImmediatePropagation(`, нет `preventDefault` и `returnValue`;
    - `noPrevent` — в `¤2` нет `preventDefault` и `returnValue`;
    - `reload30`.

*Перезагрузки нет, но состояние не как на карточке:*

13. По порядку:
    - `pressForm` + `evTail` — условие B, и после строки `tap` `#msg` изменился;
    - `formValue` — в `¤2` есть `form.value`, в таблице `undefined`;
    - `eventValue` — в `¤2` вместо поля читается `event…`, в таблице `undefined` или `[object`;
    - `textOfInput8` — у коробки поля читается `textContent`, `innerText`, `innerHTML`;
    - `allText7` — у `food` читается `textContent` / `innerHTML`; на `innerText` — по условию 29/03 п. 1 («Что ещё меняю», 4);
    - `elInText30` — в таблице `[object HTMLInputElement]` / `[object HTMLSelectElement]`;
    - `noClear` — «Fikr»: `#msg` верен во всех строках, а поле после отправки не пустое;
    - `table30`.

*Скрытая серия* (видимая верна, скрытая нет; таблица — видимая и ниже помеченные строки скрытой, 29/03 п. 1, «Что ещё меняю», 5):

14. По порядку:
    - `byHand30` — в `¤2` есть строка в кавычках, равная данным видимой серии (`OUT.ali`, «Alisher», `OUT.great`, `OUT.awesome`, `pizza`, `somsa`);
    - «Buyurtma»: `selectedIndex` → `indexOrder`; текст варианта → `labelHidden` (H);
    - `hiddenSend`.
15. `other8`.

### E1 — итог
По `01`, тексты `02`:
- плашки `submit` / `prevent` / `event` / `data`;
- речь: `riddle` → четыре плашки → `own` (`ownKodi`, если нет `j17Prog`) → `bridge`;
- внизу печатно `UI.nextLesson` + `UI.next`.

### Почему тексты не врут
- **Отправка в Chrome** (п. 5.2):
  - кнопка без `type` в форме отправляет;
  - Enter в поле — синтетический `click` кнопки, затем `submit`;
  - `submit` приходит к форме и не спускается к кнопке и полю, поэтому `works`, `submitNotForm`, `fixNo.case` / `fixNo.field` и `why` S3 R2 / S7 R2 правдивы.
- **Нажатие в поле в каждой серии** — до кнопки. `click` / `mouse*` / `pointer*` у анкеты правда приходят на нём (`pressForm` с условием по журналу).
- **Остальные ключи событий:**
  - `input` всплывает на каждую букву;
  - `change` приходит при `mousedown` на кнопке или на Enter, до `submit`;
  - `keydown` / `keyup` / `keypress` приходят на буквах, а нажатие кнопки их не даёт, и в первой части каждой серии кнопку нажимают;
  - все четыре текста о перезагрузке звучат только в группе «перезагрузка» или в S5 R1, где она правда была.
- **Отмена:**
  - `preventDefault` без скобок, присваивание `event.preventDefault = true`, `return false`, `stopPropagation()` отправку не отменяют;
  - `returnValue = false` и `click` у кнопки с отменой — отменяют, поэтому они засчитываются, а `riddle` без «только».
- **Ошибки:**
  - ошибка в слушателе прерывает его до отмены — поэтому `noCmd30` (строка 5 первая) правдив о перезагрузке;
  - `caseCmd`, `bareCmd`, `cmdNotEvent`, `typeName30`, `typeNull30`, `typeType30`, `noParam30` о перезагрузке не говорят.
- **`called30`** правдив на обоих путях:
  - при запуске функция правда выполнилась;
  - события не было;
  - анкета функцию не получила: на пути 1 `addEventListener` не выполнился, на пути 2 получил `undefined` и ничего не добавил.
- **Данные анкеты:**
  - у формы нет `value`;
  - `form.textContent` «Turnir» — подпись, тексты вариантов, «Yuborish»;
  - `event.value`, `event.target.value` (target — форма) — `undefined`;
  - `event`, `event.target` в склейке — `[object …]`.
- **`noParam30`** — только на пути решения G, отличие от Chrome записано в случаях.
- **`otherEvent30`** не звучит на `formdata` / `invalid`; на остальных «не про отправку» правда.
- **`byHand30` / `labelHidden` / `indexOrder`** — по признакам в коде, при верной видимой серии; скрытая страница правда меняет порядок и текст `osh`.
- **`silent30`, `table30`, `hiddenSend`** — по журналу и таблице, ученик их видит.

## 4. Ключи (uz первым)

### 4.1. Из `02` принимаются
Все ключи раздела 3 и правок A–N, с одной правкой строки (п. 4.2).

### 4.2. Изменённые
```
C.s2.help[1] → L3("submit har qanday yuborishda anketaning o'ziga keladi. Brauzer hodisani birinchi parametrga — event parametriga soladi. event, nuqta, preventDefault buyrug'i odatiy ishni bekor qiladi: sahifa qaytadan ochilmaydi.",
 'submit приходит к самой анкете при любой отправке. Браузер кладёт событие в первый параметр — event. Команда event, точка, preventDefault отменяет обычное: страница не открывается заново.',
 'submit comes to the form itself on any sending. The browser puts the event in the first parameter, event. The command event, dot, preventDefault cancels the default: the page doesn’t open again.')
```
- Изменён только uz: убрано второе «ya'ni» (замечание редактора в разделе 3).
- Новых текстов нет: все условия п. 3 опираются на тексты `02`.

### 4.3. Не используются
- `onPrefix30`, `caseEv30`, `strFn30`, `elInText28` (в Уроке 30 — `elInText30`), `UI.sendTable`.
- `called28` — на пути 1 его «uning javobini oldi» неправда.
- `C.s3.hint3` Урока 27 в S3.
- Ключи Уроков 28–29 про поле, букву, выбор и флажок:
  - `noListen28` / `29`, `notEl28` / `29`, `bareValue`, `bareProp`;
  - `typeName` / `typeName29`, `typeNull*`, `typeType*`;
  - `silent28` / `29`, `table28` / `29`, `hiddenType`, `hiddenPick`, `hiddenBox`;
  - `early`, `keyupEv`, `changeEv`, `clickEv`, `clickSel`, `pressBox`, `otherEvent28` / `29`, `noEvent28` / `29`.

### 4.4. Ссылкой
- **Общие:** `empty`, `CYR_JS`.
- **Урок 23:** `cyrSel`, `OUT.title`, `OUT.redErr`.
- **Урок 25:** `hint3Line` / `hint3` (S7), `is-ch` / `is-old`.
- **Урок 26:** `cyrCls`, `style.css` меню.
- **Урок 27:**
  - `cyrEv`, `nameBadFn`, `nameBusyFn`, `nameTaken`, `dupBox`, `syntax8`, `noFn8`, `name27`, `constBox`, `listenCase`, `other8`;
  - `UI.waiting` / `done` / `stopped`, `JE_UI.noListener`.
- **Урок 28:**
  - `whole`, `wholeEv`, `callValue` (28/03 A), `onPrefix28`, `caseEv28`, `textOfInput8`, `caseValue`, `strFn` (28/03 п. 4.2), `empty1`;
  - `C.s5.msgs.other`, `C.s5.rounds[0].hints[2]`, `C.s6.msgs.p1`, `hintLit`, `C.s8.checklist[0]`, `C.s8.hints[2]`, `C.e1.eyebrow`;
  - `UI.events`, `UI.onPage`, `JE_UI.valueLine`;
  - `OUT.namePh`, `OUT.ali`, `OUT.madina`, `OUT.kodi`, `OUT.cityLabel`.
- **Урок 29:**
  - `allText7`, `indexOrder`, `labelHidden`, `C.s2.hint3` (текст для `C.s3.hint3`);
  - `UI.pickTable`, `UI.didWhat`, `UI.pickRow`, `UI.enterRow`;
  - `OUT.levelLabel`, `OUT.easy`, `OUT.hard`.
- **Уроки 23–27:** `UI.nextLesson`, `UI.expected`, `UI.got`, `UI.mem`, `UI.conEmpty`, `UI.run`, `UI.finish`, `UI.twinNext`, `UI.unchecked`.

### 4.5. Что затрагивает Урок 31 «Простая проверка формы»
1. **Мост E1** (дословно из `02`):
   - uz «Endi anketa yuboriladi va hech narsani yo'qotmaydi. O'yinchi hech narsa yozmay, darrov «Yuborish» tugmasini bossa-chi? Sahifada ismsiz «Rahmat» chiqadi. Ismga bitta harf yozsa-chi? Bunday anketani qanday qabul qilmaymiz? Buni keyingi darsda hal qilamiz!»
   - ru «Теперь анкета отправляется и ничего не теряет. А если игрок ничего не написал и сразу нажал «Отправить»? На странице — «Спасибо» без имени. А если в имени всего одна буква? Как не принять такую анкету? Разберёмся в следующем уроке!»
   - en “Now the form sends and loses nothing. But what if a player types nothing and taps Send right away? The page shows “Thanks” with no name. And what if the name is just one letter? How do we refuse a form like that? We’ll work that out in the next lesson!”

   Что следует для Урока 31:
   - H2 Урока 31 (`h2Guess`) опирается на один из двух вопросов моста дословно: пустая анкета или имя из одной буквы;
   - урок обязан показать оба случая: пустое поле и короткое имя.
2. **Название Урока 31** печатно — `UI.next` Урока 30: «Formani oddiy tekshirish» / «Простая проверка формы» / “Simple form check”. В META Урока 31 — с номером: «31-dars. …» / «Урок 31. …» / “Lesson 31. …”.
3. **Что Урок 31 может считать известным:**
   - `form.addEventListener("submit", f)` — слушает анкета, а не кнопка; `submit` приходит и по кнопке, и по Enter;
   - `event` — первый параметр («birinchi parametrga tushadi»); `event.preventDefault()` — страница не открывается заново; без отмены — открывается, поля очищаются, скрипт выполняется заново;
   - данные анкеты — `value` каждого поля его коробкой, внутри функции, в момент отправки; у анкеты `value` нет; очистить поле — `value = ""`;
   - пустое поле — `""` (Урок 28); `value` списка и `checked` (Урок 29);
   - `if` / `else`, `===`, `&&`, `||` (Уроки 9–12);
   - `length` у **массива** (Урок 17).
4. **Не учили:**
   - `length` у **текста** — Урок 31 вводит его сам, если проверяет короткое имя;
   - `FormData`, `form.elements`, атрибут `name`;
   - `required`, `type="email"` и проверку браузера (`invalid`);
   - `reset()`, `requestSubmit()`, `submit()`;
   - `event.target`, `event.type` (тип виден в «Памяти»), `stopPropagation`;
   - анонимная функция — засчитывается по результату;
   - `window.event` — по решению G его нет.
5. **Подача:**
   - страница «Turnir», имена `OUT.ali` + `OUT.aliAdd`;
   - шаги `tap` / `press` / `enter` и таблица `UI.pickTable` со строками `UI.tapRow` / `UI.typedRow` / `UI.sendRow` и столбцом «↻»;
   - «Hodisalar» с `submit` и разделителем, `UI.formLbl`, `UI.trySend`;
   - «Hisob» `event.preventDefault() → odatiy ish bekor qilindi`.
6. **Ключи ссылкой — годятся:**
   - `called30`, `strFn`, `noParam30`, `bareCmd`, `caseCmd`, `cmdNotEvent`, `noParens30`, `noPrevent`, `reload30`, `stopProp`, `silent30`;
   - `submitNotForm`, `onPrefix28`, `caseEv28`, `otherEvent30`, `noEvent30`;
   - `formValue`, `eventValue`, `elInText30`, `bareValue30`, `typeName30`, `typeNull30`, `typeType30` — эти говорят «при отправке», звучат только на событии;
   - `noListen30`, `notEl30` — только если коробка анкеты называется `form`;
   - `pressForm`, `inputForm`, `changeForm`, `keyForm` — только при сериях с нажатием в поле до кнопки и с перезагрузкой там, где текст о ней говорит;
   - `evTail` — только когда ответ — `submit`.

   **Не годятся** (говорят о конкретной карточке, слоте или раунде):
   - `noClear`, `whole3`, `whole30`, `dotTwice30`, `noCmd30` (опирается на «строка 5 первая»), `noBox30` (говорит о поле);
   - `table30`, `hiddenSend`, `byHand30` — тексты Урока 30 про его карточки;
   - реакции S3, S7.
7. **Payload Урока 30:** `store.j17Prog = { card, code }` — только при успехе S8.

## 5. Что нужно движку сверх слоя Уроков 23–29

1. **`<form>`, как в Chrome:**
   - `submit` — всплывает, отменяемое, объект `SubmitEvent` с `type`, `target` (форма), `submitter`, `defaultPrevented`;
   - `form.value` — нет (`undefined`, запись — свойство-expando);
   - `form.textContent` — тексты потомков: подпись, тексты вариантов, надпись кнопки, пробелы разметки;
   - `form.elements`, `reset()`, `requestSubmit()`, `submit()` — честно, если нетрудно (не учим). `submit()` — без события `submit`.
2. **Когда форма отправляется:**
   - кнопка без `type` или с `type="submit"` → `submit`; `type="button"` — нет;
   - **Enter в поле** (по 29/03 п. 4.5 (4)):
     1. `keydown` Enter → `keypress`;
     2. `change`, если значение не такое, как при фокусе или после прошлого `change`;
     3. на том же `keypress` — неявная отправка: синтетический `click` на первой кнопке отправки (`detail` 0) → `submit`;
     4. `keyup` — только если страница не открылась заново;
   - формы без кнопки: с одним полем — сразу `submit`; иначе — ничего;
   - Enter на списке — ничего;
   - **`required` / `type="email"`** — честно: неверное поле даёт `invalid`, `submit` не приходит, подсказка Chrome. На страницах Урока 30 этих атрибутов нет.
3. **Объект события** — первым параметром у всех событий (`SubmitEvent`, `PointerEvent`, `MouseEvent`, `KeyboardEvent`, `InputEvent`, `Event`):
   - `type`, `target`, `defaultPrevented`, `preventDefault()`, `stopPropagation()`, `stopImmediatePropagation()`;
   - запись `returnValue = false` отменяет;
   - запись своего свойства (`event.preventDefault = true`) — expando, команда не выполняется;
   - в консоли `SubmitEvent {isTrusted: true, …}`;
   - **`window.event` нет** (решение G).
4. **Обычные действия и их отмена:**
   - `submit` → перезагрузка;
   - `click` кнопки отправки → отправка (и на синтетическом `click` от Enter);
   - `keydown` / `keypress` буквы → ввод буквы; `keydown` Enter → неявная отправка;
   - `beforeinput` → ввод;
   - `mousedown` → фокус (отменён — фокуса нет, буквы шага `type` никуда не попадают);
   - `return false` в слушателе ничего не отменяет;
   - `formdata` и `change` не отменяются.
5. **Перезагрузка без отмены:**
   1. пауза не меньше 700 мс после слушателей;
   2. окно страницы мигает, на вкладке значок загрузки;
   3. новый документ из `index.html` (значения из атрибутов, список на первом варианте), адрес `index.html?`;
   4. `script.js` выполняется заново без анимации строк (слушатели, «Память»);
   5. статус: `UI.reloaded`, затем «Kod tugadi · sahifa kutyapti» (без скрипта — только `UI.reloaded`);
   6. «Hodisalar» и Konsol не очищаются: разделители «↻ » + `UI.reloaded` / `Navigated to index.html?`;
   7. Elements — новый документ;
   8. серия продолжается на новой странице.
6. **Шаги серии** — к шагам Уроков 28–29 (`type`, `erase`, `pick`, `enter`, `leave`):
   - **`tap(el)`** — то же, что `leave(el)` Урока 29: `pointerdown` → `mousedown` на `el` → уход с прежнего (`change` при условии, `blur`, `focusout`) → `focus` / `focusin` на `el` → `pointerup` → `mouseup` → `click`. Строка `UI.tapRow`;
   - **`press(btn)`** — `leave(btn)` + обычное действие кнопки отправки (`submit`). Строка `UI.sendRow` с текстом кнопки со страницы;
   - **`enter`** — п. 2. Строка `UI.enterRow`;
   - **`type(s)`** — в элемент с фокусом, одной строкой `UI.typedRow`;
   - промежуток не меньше 400 мс (`pick` — 600 мс); скрытая серия — без анимации, с нового запуска.
7. **Таблица** — общий компонент 28/03 п. 5.9:
   - заголовок `UI.pickTable`, первый столбец `UI.didWhat`, дальше `UI.expected` · `UI.got`;
   - вторая строка первой ячейки — `value: "…"` поля;
   - в «получилось» — `#msg`, значения полей, «↻», красное, число вызовов;
   - строки скрытой серии — ниже, помечены.
8. **«Hodisalar»:**
   - всегда пишутся `click`, `input`, `change`, `submit`, остальные — при слушателе;
   - ярлык — правило F, у формы — `UI.formLbl`;
   - разделитель перезагрузки.
9. **«Память»:** коробка-параметр `event` в кадре функции (`JE_UI.param`, кадр «{fn} ichida») — объект с `type`; кадр снимается после возврата. После перезагрузки коробки новые.
10. **«Hisob»:**
    - регистрация `form#reg ← submit: send`;
    - `event.preventDefault() → ` + `JE_UI.prevented`;
    - без отмены — `JE_UI.reload`;
    - `form.value → undefined`;
    - чтение и запись `value` (Урок 28).
11. **Ошибки Chrome:**
    - `preventDefault()` → «preventDefault is not defined» (на событии);
    - `event.preventdefault()` → «event.preventdefault is not a function»;
    - `form.preventDefault()` → «form.preventDefault is not a function»;
    - `addEventListener("submit", send())` при теле с `event.preventDefault()` → «Cannot read properties of undefined (reading 'preventDefault')» при запуске;
    - `event` без параметра → «event is not defined» (G).

    Ошибка в слушателе прерывает его — без отмены форма отправляется.
12. **`addEventListener(тип, null | undefined)`** — без ошибки и без слушателя. TypeError «parameter 2 is not of type 'Object'» — только на строку, число, логическое значение.
13. **DevTools** — автопереключение Уроков 28–29; перезагрузка без красного → Hodisalar.
14. **Раскладка с настоящим вводом** (`is-kbd`):
    - над клавиатурой поле, кнопка и `#msg`, код свёрнут;
    - Enter клавиатуры телефона отправляет форму;
    - в S1 перед `riddle` поле теряет фокус.
15. **Случаи для `test/cases.mjs`** — список `01` п. 5.14, плюс:
    - Enter в поле формы с кнопкой: порядок `keydown`, `keypress`, `change`, синтетический `click`, `submit`; `keyup` после перезагрузки не приходит;
    - `form.textContent` «Turnir» — «Qiyinlik», «Oson», «Qiyin», «Yuborish» с пробелами;
    - `addEventListener("submit", undefined)` — без ошибки; `addEventListener("submit", "send")` — TypeError parameter 2;
    - `send()` в подписке: тело с `event.preventDefault()` — TypeError при запуске; тело без `event` — выполняется при запуске, слушателя нет;
    - `formdata` у формы приходит при отправке, отправку не отменяет;
    - `mousedown` у формы с `preventDefault` — поле без фокуса, буквы не вводятся;
    - `click` у кнопки отправки с отменой — нет `submit` ни на нажатии, ни на Enter;
    - `submit` у `body` / `document` / `window` срабатывает;
    - `return false`, `event.preventDefault = true`, `stopPropagation()` — перезагрузка; `returnValue = false` — нет;
    - `event` без параметра — ReferenceError (G; в Chrome сработал бы `window.event`).
16. **Поправка к общим случаям Уроков 28–29** (для координатора; тексты тех уроков не меняются):
    - 28/03 п. 5.13 ждёт «`document.addEventListener("input", f())` → TypeError parameter 2»;
    - 29/03 п. 5.12 ждёт «`addEventListener("change", f())` → TypeError parameter 2».

    В Chrome это верно, только если `f` возвращает не объект и не `undefined`. Если `f` ничего не возвращает, ошибки нет. Их `called28` достижим и на этом пути («по трассе», 28/03 п. 3 S8, шаг 9), поэтому меняются только ожидания случаев, а не тексты.

**Экраны** — по `01`:
- живой код S1 с настоящей отправкой и перезагрузкой;
- RunShow с курсором (`tap`, буквы, `pick`, `press`, `enter`), остановка внутри кадра функции (S2, S4);
- Predict с мини-полосами из двух кадров и близнецами (S3) — новое для Predict;
- GapTask с серией и таблицей (S5);
- `BuildTokens` со скрытой серией (S6);
- FixLine с серией (S7);
- OwnFn с печатным `function ¤1(event) {`, сменой страницы по карточке, 3–4 печатными строками, двумя сериями, чек-листом и `store.j17Prog` (S8);
- E1 с `finalKeys` и курсором.

## 6. Сверки

### 6.1. S1 ↔ мост E2 Урока 29 (29/03, п. 4.2 и 4.5 (1))
**Сходится дословно** на трёх языках. Первая фраза S1 `say[0]`:
- uz «Anketani birorta so'zini yo'qotmasdan qanday yuboramiz?»;
- ru «Как отправить анкету и не потерять ни слова?»;
- en “How do we send the form without losing a single word?”.

Что ещё сходится:
- **«ism, qiyinlik — va «Yuborish» tugmasi»** → на странице «Turnir» поле имени, список сложности и кнопка `OUT.send`; флажка нет.
- **Перезагрузка — словами моста.** Мост: «sahifa qaytadan ochiladi, maydonlar esa tozalanib qoladi». S1 `say[1]`: «Sahifa qaytadan ochildi, maydon esa tozalanib qoldi, qiyinlik ham boshidagi holiga qaytdi» — одно поле и список. RU и EN — те же слова.
- **`UI.next` Урока 29** «Formalar: submit» = META Урока 30 без номера.
- **Известное из Уроков 28–29** используется без повторного объяснения: `value` поля и списка, `""`, чтение вне функции один раз (S3 R3), `change` на Enter и при уходе (`changeForm`).

### 6.2. E1 ↔ Урок 31
Мост — п. 4.5 (1):
- в голосе нет номера и названия урока, нет `if` и `length`;
- тема — пустая анкета и имя из одной буквы.

Что сходится с планом:
- `_course.js`: Урок 31 — «Простая проверка формы», тема «простая проверка» = `UI.next`;
- проверка опирается на то, что Урок 30 дал: данные — в `value` в момент отправки, страница остаётся благодаря `preventDefault`;
- пустое поле — `""` (Урок 28).

Длину текста Урок 30 не вводил (п. 4.5 (4)).

## 7. Итог для исполнителя
- **Экраны:** S1–S8, E1 — 9 экранов. Тексты — по порядку главенства из шапки.
- **Payload:**
  - `solved` (сам / с помощью / не сделал) по S3, S5, S6, S7, S8;
  - `hook-send` (S1, не оценка);
  - `riddleAnswer`, `twinMisses` (S3);
  - `hiddenFail` (S8);
  - `ownSubmit` { `card`, `code` — текстом, `target`, `event` };
  - `artifact: { type: 'js-form-submit', code }`;
  - `store.j17Prog = { card, code }` — только при успехе S8;
  - напечатанное, выбранное и отправленное на странице — ни в журнал, ни в payload, ни в голос.
- **Проверить по всему уроку:**
  - «ya'ni» — один раз, в S2 `steps[2]`;
  - «javob» / «ответ» / “answer” — ни в одной строке;
  - в речи «anketa» / «анкета»; «forma» — только печатно (META, `UI.next`); у чата — «chat»;
  - «quti» / «коробка» — только про переменные, не про форму;
  - «odatiy ish», а не «oddiy ish»; «yozuv» не звучит, текст — «matn»; вариант — «variant»;
  - аффикс не клеится к коду: «event parametriga», «preventDefault buyrug'i», «form qutisi», «submit hodisasini», «send funksiyasi», «thanks chaqiruvi»;
  - «xato» в речи нет;
  - RU на «ты», без рода ученика; род только у Коди («я был уверен»);
  - номера урока в речи нет;
  - символов `+ = < > / { } ( ) ;` и квадратных скобок в звучащих строках нет (`goal`, `cardGoal`, `E1.roles`, `UI.*`, `JE_UI.*` — печатные);
  - строки в коде, тексты страниц, вариантов и серий — из `OUT` своего языка; `id`, `class`, `value` — английские;
  - третья ступень не совпадает с ответом: образцы — другие формы и карточки; в S5 R2 — целая другая функция (M).
- **Числа в русских текстах:** счётчиков в уроке нет. «Аня7», «Kodi7» — имена, без согласования.
- **Раунды:** `lad.clear()` при новом раунде, `zwOdd`.
- **Раскладка 360×640** — по `01` и рискам `02`:
  - сверху вниз: код, страница с формой, статус, DevTools с одной вкладкой, «Память» (сворачивается);
  - «Turnir» — пять строк страницы, «Buyurtma» — шесть;
  - мигание перезагрузки не меняет высоту окна;
  - метка `submit` в углу рамки формы не закрывает поле и кнопку;
  - мини-полосы S3 — столбиком, два кадра в строку («Bir lahzadan keyin» помещается);
  - S4, запуск 1 — 9 строк: окно кода листается к горящей строке;
  - таблица после серии — на месте DevTools, две строки в первой ячейке не рвут ширину (««Buyurtma berish» bosildi» — 25 знаков);
  - `UI.clickToo30`, `C.s8.checklist[2]`, `cardGoal[1]` в RU — по две строки.
- **Клавиатура:**
  - в поле кода S5 (одно поле) и S8 (три поля) видны поле и кнопка проверки, «Память», DevTools и чек-лист прячутся;
  - в поле страницы (S1, свободная отправка) — п. 5.14.
- **CSS урока** — после CSS Урока 29, последним — `../js1/jfix.css`.
- **Новые причины на телефоне:** проверить, что разбор с `called30`, `pressForm` + `evTail`, `inputForm` + `evTail` и мост E1 помещаются в панель.

Открытых вопросов нет.
