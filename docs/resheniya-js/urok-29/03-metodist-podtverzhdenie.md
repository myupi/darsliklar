Агент: методист · Область: подтверждение Урока 29 JS «Выбор: событие change» (`lessons/javascript/16q2-vvod-i-vybor.jsx`, n: 16, часть k: 2) · Итог: passed. Файлы не менял.

Документ отвечает на тексты редактора `docs/resheniya-js/urok-29/02-redaktor.md` к моему черновику `urok-29/01-metodist.md`. Из `02` прочитаны целиком разделы 1–5: ответы, замечания и таблица вводов, тексты, правки A–L, сверка с 28/03.

**Что сверено:**
- мои `urok-28/03`:
  - п. 1 «Что ещё меняю» — общее правило ярлыка, серия, `change`;
  - п. 4.2 и 4.4–4.5 — нейтральные `strFn` / `called28`, ключи ссылкой, мост E1, ответы Уроку 29;
  - п. 5 — движок поля, таблица, «Hodisalar»;
  - п. 6.2;
- мои `urok-27/03` (п. 3, 4.4–4.5, 5), `urok-26/03` (п. 4.5, 5), `urok-25/03` (п. 5), `urok-24/03` п. 5, `urok-23/03` п. 4.3;
- `urok-30/01-metodist.md`, п. 6 «Что жду от предыдущих уроков» (Урок 29, пункты 1–8). По каждому — одно решение (п. 4.5).

**Что главнее чего для исполнителя:** этот документ > `02` раздел 5 > `02` раздел 4 > `02` раздел 3 > `01`.
- Тексты — дословно из `02`, раздел 3, с правками раздела 4 и п. 4.2 этого документа.
- Механика и порядок причин — по п. 2–3 этого документа.
- Коды экранов, остановки показов, серии, журнал и payload — по `01`, с поправками п. 2.
- Движок — слои Уроков 23–28 и п. 5 этого документа.
- Ключи прошлых уроков, взятые ссылкой, — дословно из их документов.

## 1. Правки редактора

### Раздел 4 (A–L)

**A — принимаю.**
- `bareProp` звучит только на событии.
- ReferenceError на `value` / `checked` при запуске идёт по общему порядку: если неизвестное имя начинает второй аргумент `¤3` → `noFn8`, иначе → `name27`.

**B — принимаю.** Условие `silent29`: за видимую серию в журнале нет ни одного вызова функции.

**C — принимаю.**
- `callChecked` звучит, если `v` без учёта регистра подходит под «checked, необязательные пробелы, `(`»: `checked()`, `checked( )`, `checked("")`.
- Проверка стоит до `whole`. Текст «checked — buyruq emas, xususiyat» правдив на всех таких записях и звучит до запуска.
- `callValue` в S4 R1 берётся ссылкой, в широкой форме 28/03 (A).

**D — принимаю, с уточнением, откуда берутся подпись строки и «Kerak».**
- Шаг серии у флажка — нажатие `click(box)`.
- Подпись строки (`UI.tickOn` / `UI.tickOff`) и «Kerak» считаются от состояния галочки сразу после нажатия, до кода ученика. Это то, что сделал игрок (как правка E Урока 28).
- В той же строке печатно стоит настоящее `checked` после обработки (п. 5.6).
- При `if (tips.checked = true)` строка выглядит так: «Galochka olib tashlandi», `checked: true`. Противоречие видно прямо в таблице.
- `assignCheck` — **первым** в группе флажка. Условие:
  - в `¤2` внутри `if (…)` есть `.checked =` с одним знаком равно (не `==`, `===`, `!=`);
  - после какого-то нажатия настоящее `checked` не совпадает с состоянием сразу после нажатия.

  Запись `tips.checked = …` вне условия под `assignCheck` не попадает: текст говорит про условие.

**E — принимаю, с точным условием.** `textNotValue` звучит у «Rang» и «Qiyinlik» при двух признаках:
- в `¤2` строка в кавычках без учёта регистра равна тексту варианта этой страницы;
- эта строка — сторона сравнения `===`, `==`, `!==`, `!=`.

Без второго признака текст «в кавычках — текст варианта, а список отдаёт value» был бы неправдой. Пример: `info.textContent = "Qiyin"`.

Порядок группы списка: `allText7` → `colorIgnored` → `textNotValue` → `noElse` → `table29`.

**F — принимаю как уточнение общего правила движка** (28/03, п. 1 «Что ещё меняю», 3).
- Ярлык строки «Hodisalar» берётся по порядку: `placeholder` → текст `label` → текст элемента → `#id`.
- Текст `label` — без текста полей внутри него (`select` с вариантами, `textarea`), с ужатыми пробелами. `label` — внешний или по `for`.
- Текст элемента берётся только у элемента без вложенных полей (кнопка, абзац).
- На Урок 28 не влияет: там нет `label` с полем внутри.

**G — принимаю.**
- Таблица — общий компонент 28/03 п. 5.9: заголовок `UI.pickTable`, первый столбец `UI.didWhat`, дальше `UI.expected` · `UI.got`.
- Строки: `UI.pickRow`, `UI.tickOn`, `UI.tickOff`, `UI.letterRow`, `UI.enterRow`, `UI.leaveRow`.
- Настоящее состояние элемента — второй печатной строкой в ячейке «Nima qilindi» (п. 5.6).

**H — принимаю.** Подпись живых элементов — по странице: `UI.tryPick` (список), `UI.tryTick` (флажок), `UI.tryType` Урока 28 (поле). Места — по списку `02`.

**I — принимаю.** `C.s7.checklist[3]` — `.pick` у «Rang» / «Qiyinlik», `.box` у «Maslahatlar».

**J — принимаю.**
- EN-тексты вариантов не совпадают с `value` ни в каком регистре.
- EN-цвета — не имена CSS.
- RU-тексты без рода.
- `OUT.timesPre` / `OUT.timesPost`.

**K — принимаю.**
- У S2 свои `C.s2.hint3`, `C.s2.ask`, `C.s2.twinNo`; у каждого раунда — `hints[0]`, `hints[1]`.
- `C.s3.hint3` Урока 27 в S2 не используется: там «variant» — вариант ответа.

**L — принимаю.**
- S1 `help[2]` — кодовое имя блюда в чеке, без номера: номер вёл бы к `selectedIndex`.
- S3 `help[2]` — строчка бумажной анкеты.

### Раздел 5 (сверка с 28/03): согласен со всеми 7 пунктами
1. H2 `say[0]` начинается вопросом моста дословно (сверено, п. 6.1). Флажок — «o'sha ovoz yoqib-o'chirgichi». «ro'yxat» только с «ochiladigan».
2. META «29-dars. Tanlov: change hodisasi» / «Урок 29. Выбор: событие change» / “Lesson 29. Choice: the change event”. Без номера совпадает с `UI.next` Урока 28.
3. «yozuv» в уроке не звучит, текст варианта — «variant matni».
4. Ключи Урока 28:
   - ссылкой: `whole`, `dotTwice`, `callValue`, `wholeEv`, `onPrefix28`, `caseEv28`, `strFn`, `called28` (в редакции 28/03 п. 4.2);
   - свои: `caseValue` и `undef` Урока 29 — со своими текстами.
5. Подача: «Hodisalar» (`click`, `input`, `change` — всегда), ярлык по F, серия, таблица по G, «Память» (`JE_UI.valueLine` у списка и флажка, `JE_UI.checkedLine`), `UI.tryPick` без рода.
6. `changeEv` Урока 28 совпадает с S2 `riddle`, E2 `riddle` и плашкой `field` теми же словами.
7. Страница с полем Урока 28 — без изменений. В S4 R2 и S6 R2 вместо `#hello` стоит `#saved`.

### Раздел 1 (ответы на вопросы): согласен со всеми
1. select — «ochiladigan ro'yxat» / «выпадающий список», дальше «список» / “dropdown”; повторно в реплике — «u» / «uning».
2. option — «variant» / «вариант» / “option”.
3. Текст пункта — «variant matni» / «текст варианта» / “option text”. Атрибут — «value atributi», одно «ya'ni» — в S1 `steps[0]`.
4. Флажок — «galochka» / «флажок» / “checkbox”, «qo'yildi / olib tashlandi».
5. `checked` — «true yoki false, qo'shtirnoqsiz».
6. `change` — «o'zgarish yakunlandi»; у списка — «tanlov qilindi»; уход — «maydondan chiqib ketish».
7. Печатные строки `UI.*`, `JE_UI.checkedLine`.
8. `OUT` (с правкой J).
9. Карточки, META, `UI.next`.
10. Мост словами HTML-курса.
11. Зачины.
12. Образы (L).

### Раздел 2

**Все 10 мест, где текст был бы неправдой на части ввода, подтверждаются:**
1. `noEvent29` — «funksiya chaqirilmaydi».
2. `bareProp` только на событии (A).
3. Условие `silent29` (B).
4. «value у **этого** флажка».
5. H2 `right` / `wrong` в будущем времени.
6. EN-тексты (J).
7. Ярлык у элемента внутри `label` (F).
8. `assignCheck` нейтральный и первым, «Kerak» от действия (D).
9. `caseValue` / `caseChecked` — «nomi faqat kichik harflardan iborat».
10. `textNotValue` у обеих карточек (E).

**Все 10 расхождений с прошлыми уроками подтверждаются:**
- «javob» — только в `called28`;
- ответ в причинах — по списку `02`;
- «yozuv»;
- `collection` — «bir nechta narsa birga»;
- «variant»;
- образы;
- «ro'yxat» только с «ochiladigan»;
- «galochka»;
- аффиксы при коде;
- RU без рода.

**Таблица проверки вводов** сходится с порядком п. 3, кроме двух строк, которые я меняю (см. ниже, 1 и 4):
- `"click"` у списка (S5 / S7);
- `innerText` у списка.

**«Не проверено редактором»** — решение по каждому пункту:
1. **«on» в узбекской речи** (не прозвучит ли как «o'n»). Проверить на слух на платформе при сборке; в эмуляции голоса нет. Если звучит неверно, правит только редактор. Механику не трогает.
2. **`innerText` у списка в Chrome.** Причины «все варианты сразу» звучат на `innerText`, только если движок отдаёт тексты всех вариантов (п. 3, S4 R1 и S7). Так текст правдив при любом поведении Chrome.
3. **Когда приходит `click` у списка.** Это зависит от устройства. По исходникам Chromium, как я их помню (InternalPopupMenu на Windows и Linux), при выборе приходит `input` → `change` → `mouseup` → `click`, а `mouseup` / `click` — и при выборе того же варианта. На телефоне `click` приходит при открытии, до выбора. Ловушка «тема отстанет на один выбор» неверна на компьютере, поэтому тексты я заменил на правдивые везде (ниже, 1).

### Что ещё меняю после своей сверки

1. **`click` у списка — не ловушка «отстанет», а «нажатие, не выбор».** Общее правдивое свойство на любом устройстве: события нажатия приходят и тогда, когда выбор не изменился.
   - S5: новый текст `clickPiece` (п. 4.2).
   - S7: новый текст `clickSel` (п. 4.2). Звучит по записи, после чистого запуска, на `click`, `mousedown`, `mouseup`, `pointerdown`.
   - У карточек со списком такой первый аргумент `¤3` исключён из успеха. Иначе на модели компьютера `click` прошёл бы серию.
   - У флажка `click` по-прежнему засчитывается (`UI.clickToo`): там он правда приходит после смены галочки на любом устройстве.
   - `pointerup`, `touchstart`, `touchend`, `dblclick` у списка → `otherEvent29s` («не про выбор» — правда при любой модели).
2. **`pressBox` — без «страница показывает наоборот»** (п. 4.2). С `toggle` на `mousedown` видимая серия проходит, и та фраза была бы неправдой. Остаётся правда: «бывает раньше, чем галочка поменялась».
3. **`beforeinput` уходит из «клавишных» групп.** «Har bir klaviatura tugmasida» для него неточно.
   - S4 R2: `beforeinput` → `otherEvent29` («не про конец ввода» — правда).
   - S7: `beforeinput` → `otherEvent29s`.
   - Тексты `keyEach` и `keyEv29` не меняются.
4. **`allText` (S4 R1) и `allText7` (S7) на `innerText`** — только если в таблице на странице тексты всех вариантов (см. выше, «Не проверено», 2). Иначе `innerText` → `wrongProp29` / `table29`.
5. **Какую таблицу показывают после причины S7.** Начиная с шага 10 — строки видимой серии. Если видимая верна, ниже добавляются помеченные строки скрытой: тексты `hiddenPick` / `hiddenBox` говорят «Jadvalning oxirgi qatorlari».
6. **Шаг `pick(value)`, а варианта с таким `value` к этому шагу нет** (код ученика менял список) → `other` (в S7 — `other8`). Строку не пропускаем, иначе дыра в успехе.
7. **Вкладка `index.html` в окне кода** — в S2 R1 (и близнеце), S5, S6 R1, S7 у «Rang» / «Qiyinlik», как в S1. На неё ссылаются `no.text`, `hints[0]` (S2), `p2` (S5), `hint2` (S6), `textNotValue`.
8. **Мост E2 — «ism, qiyinlik» без «ovoz»** (п. 4.2, ответ Уроку 30, п. 4.5 (1)). На странице Урока 30 флажка нет, мост должен совпадать с тем, что ученик там увидит.
9. **Модель выбора в движке — по Chrome на компьютере** (п. 5.3): список нарисован как на компьютере, ведёт курсор. Тексты урока от модели не зависят (1–3 выше), меняется только порядок строк в «Hodisalar». Сверка — `test/cases.mjs`.

## 2. Что меняется в механике по сравнению с `01`
1. **S7, причины при запуске и на событии:**
   - `bareProp` — только на событии (A);
   - условие `silent29` (B);
   - `callProp` — по тексту ошибки, как в `01`.
2. **S4 R3:** `callChecked` в широкой форме, до `whole` (C).
3. **Флажок:**
   - подпись строки и «Kerak» — от состояния после нажатия;
   - настоящее `checked` — в строке таблицы;
   - `assignCheck` первым, с условием «внутри `if`» (D).
4. **Списки в S7:**
   - `textNotValue` у обеих карточек, только как сторона сравнения, без учёта регистра;
   - порядок группы (E).
5. **Ярлык «Hodisalar»** (F).
6. **Таблица** — общий компонент, состояние второй строкой в первой ячейке (G).
7. **Подписи живых элементов** (H), **чек-лист** (I), **`OUT`** (J), **ключи и подсказки S2** (K), **образы** (L).
8. **`click` у списка:**
   - S5 `clickPiece` и S7 `clickSel` — новые тексты;
   - S7: исключение из успеха, `clickSel` по записи на `click`, `mousedown`, `mouseup`, `pointerdown`;
   - `pointerup`, `touch*`, `dblclick` у списка → `otherEvent29s`.
9. **`pressBox`** — короче (п. 4.2); **`beforeinput`** → `otherEvent29` / `otherEvent29s`.
10. **`innerText` у списка** — причины «все сразу» только по результату.
11. **Таблица после причин S7** — видимая, при верной видимой — плюс скрытая внизу.
12. **Нет варианта для шага `pick`** → `other` / `other8`.
13. **Вкладка `index.html`** — в S2 R1, S5, S6 R1, S7 (списки).
14. **Мост E2** — п. 4.2.
15. **Модель выбора** — п. 5.3: `click` у списка после `change`, а при выборе того же варианта — без `input` и `change`.

**Без изменений с `01`:**
- 9 экранов (H2, S1–S7, E2), коды, остановки показов;
- кто выбирает:
  - показы — курсор;
  - задания — серия;
  - после проверки — ученик (`UI.tryPick` / `UI.tryTick` / `UI.tryType`);
- раунды S2, S4, S6; кусочки S5; карточки и серии S7;
- `store.j16bProg`, `artifact js-change`;
- «успех до причин», `lad.clear()`, `zwOdd`, сброс страницы при входе.

## 3. Окончательный порядок причин для исполнителя

**Общее:**
- **успех проверяется первым**, причины — только при неуспехе и строго по порядку;
- `v` — ввод после trim, **запуск идёт по обрезанному значению**; «;» в конце срезается; «умные» кавычки — как обычные;
- **«ранняя SyntaxError»** — код не выполнялся ни одной строкой;
- «Cannot access … before initialization» и **другая ошибка выполнения → `other`** (в S7 — `other8`);
- выбор ученика, напечатанное, имена и код ученика не звучат ни в одной причине, `sayHide` не нужен;
- `EVENTS` — список известных событий Урока 27.

**Серии** (подробно — п. 5.3):

| Где | Видимая | Скрытая |
|---|---|---|
| H2, S1 | курсор: «Qiyin» (S1 запуск 1: «Qiyin», «Oson»; запуск 2: то же) | — |
| S2 R1 / близнец | «Qiyin», «Oson» | — |
| S2 R2 / близнец | `OUT.ali`, `enter` / `OUT.ali`, `leave(h1)` | — |
| S2 R3 / близнец | «Qiyin», «Qiyin», «O'rtacha» / «Oson», «Qiyin» | — |
| S3 | курсор: поставить, снять (запуски 1–3) | — |
| S4 R1 | «Qiyin», «Oson», «O'rtacha» | — |
| S4 R2 | `OUT.ali`, `enter` | — |
| S4 R3 | нажатия на флажок: три | — |
| S5 | «Dengiz», «Oddiy», «Dengiz» | другая страница: «Oddiy», «Moviy dengiz», «O'rmon» |
| S6 R1 / R2 / R3 | «Qiyin» / `OUT.ali`, `enter` / два нажатия | — |
| S7 «Rang» | «Oltin», «Yashil», «Kulrang» | «Quyosh», «Osmon» (варианты `lightblue` «Osmon», `gold` «Quyosh», `lightgray` «Kulrang») |
| S7 «Qiyinlik» | «Qiyin», «O'rtacha», «Qiyin» | обратный порядок, у `hard` — «Juda qiyin»; «Juda qiyin», «Oson» |
| S7 «Maslahatlar» | три нажатия (поставить, снять, поставить) | у флажка атрибут `checked`, подсказка спрятана; два нажатия |

- Тексты вариантов и строки серий в RU и EN — из `OUT` своего языка.
- **Таблица:** «Nima qilindi» (действие + печатно `value: "…"` / `checked: …`) · `UI.expected` (от действия) · `UI.got`.

### H2 — угадайка (ввода в поле кода нет)
1. `say[0]`, выбор варианта.
2. `right` или `wrong` — до запуска, в будущем времени.
3. Запуск по строкам: метка `change` у списка, статус «Kod tugadi · sahifa kutyapti».
4. Курсор выбирает «Qiyin»: в «Hodisalar» строки по модели п. 5.3, «Hisob» `level.value → "hard"`, консоль `hard`.
5. `say[1]` → `askDone` → `UI.tryPick`.

Журнал `hook-guess` (ответ, совпал ли).

**Почему тексты не врут:**
- варианты фиксированы;
- `input` и `change` у списка правда приходят вместе;
- `wrong` правдив при любом неверном выборе.

### S1, S3 — показы (ввода нет)
- Остановки — по `01`, тексты — по `02`.
- Курсор кнопок урока не трогает. Пока идёт показ, ввод ученика не принимается.
- После показа — `UI.tryPick` (S1) / `UI.tryTick` (S3).
- В S1 горящая строка варианта — во вкладке `index.html`.

### S2 — что будет после действий (мини-консоли / мини-страницы + близнецы)

| Раунд | Верно | Неверные → ключ | Близнец (верно) |
|---|---|---|---|
| R1 (`"Tanlandi: " + level.value`) | `Tanlandi: hard` / `Tanlandi: easy` | тексты `OUT.hard` / `OUT.easy` → `text` · «2» / «0» → `index` · красное → `err` | у вариантов нет `value` → тексты вариантов |
| R2 (`change` у поля, `OUT.ali` + `enter`) | `OUT.helloStart` ×3, затем «Salom, Ali!» | приветствие на каждой букве и на Enter → `likeInput` · ×4 без изменений → `never` · красное → `err2` | `OUT.ali` + `leave(h1)` → то же |
| R3 (счётчик `change`) | `Tanlov: 1`, `Tanlov: 2` | `Tanlov: 1` → `once` · `1, 2, 3` → `each` · красное → `err3` | «Oson» (уже выбран), «Qiyin» → `Tanlov: 1` |

**Ход раунда:** выбор → запуск → серия → `right` или `no.<ключ>`.
- R2: реакция → `riddle` при любом ответе (в «Hodisalar» подсвечены строки `input` и строка `change`) → близнец при промахе.
- R1, R3: `why`; при промахе — `twinNo` + `twin.why`.
- Подсказки — `hints[0]`, `hints[1]`, затем `C.s2.hint3`. После R3 — `C.s2.ok`.

**Почему тексты не врут:**
- варианты фиксированы, во вкладке `index.html` видны строки вариантов;
- в серии R2 нет нажатий, а из «всегда пишущихся» на буквах приходит только `input` — `likeInput` правдив;
- Enter в поле вне формы правда даёт `change`; уход из поля — тоже, если значение изменилось, а оно изменилось;
- при выборе того же варианта `input` и `change` не приходят;
- вариант без `value` отдаёт свой текст;
- RU и EN тексты не совпадают с `value` (J).

### S4 R1 — `info.textContent = "Qiyinlik: " + level.¤;`
0. **Успех:** после каждого выбора `#info` = `OUT.levelPre` + `value` варианта, ошибок нет. Засчитываются `value` и любая запись с этим результатом.
1. `empty`.
2. `CYR_JS`.
3. `dotTwice` — `v` начинается с «.».
4. `callValue` — широкая форма 28/03 (A).
5. `whole` — в `v` есть кавычка, пробел, `(`, `)`, `+`, `=`, `;` или слово `level`.
6. Запуск и серия: ранняя SyntaxError или любая ошибка → `other` (`C.s4.msgs.other`).

Дальше — только без ошибки:

7. `allText` — `v` ровно `textContent` или `innerText`, и в таблице на странице тексты всех вариантов.
8. `allHtml` — `v` ровно `innerHTML`.
9. `noText` — `v` ровно `text`.
10. `index` — `v` ровно `selectedIndex`.
11. `checkedSel` — `v` ровно `checked`.
12. `caseValue` — `v` без учёта регистра `value`, но не ровно.
13. `collection` — в таблице `[object …Collection]` или `[object NodeList]`.
14. `undef` — в таблице `undefined`.
15. `wrongProp29`.
16. `other`.

**Почему тексты не врут:**
- `textContent` списка — тексты всех вариантов; `innerText` попадает в `allText` только при том же результате;
- `text`, `checked`, `Value` у списка — `undefined`;
- `id`, `type`, `length`, `name`, `form` — «не про выбранный вариант»;
- `options`, `selectedOptions`, `labels` → `collection`;
- `callValue` звучит по записи, до запуска.

### S4 R2 — `nameInp.addEventListener("¤", save);`
0. **Успех:** после букв `#saved` прежний (`OUT.savedPre` + «—»), после Enter — `OUT.savedPre` + `OUT.ali`, ошибок нет.
1. `empty`.
2. `cyrEv`.
3. `wholeEv` — в `v` есть кавычка, `(`, `)`, `,` или `;`.
4. Запуск и серия: любая ошибка → `other`.
5. `onPrefix28`.
6. `caseEv28`.
7. `inputEach` — `v` ровно `input`.
8. `keyEach` — `keydown`, `keypress`, `keyup`.
9. `blurEv` — `blur`, `focusout`.
10. `clickEv29` — `click`, `dblclick`, `mousedown`, `mouseup`, `pointerdown`, `pointerup`, `touchstart`, `touchend`.
11. `otherEvent29` — другое известное событие (в том числе `beforeinput`, `focus`, `focusin`, `select`, `submit`).
12. `noEvent29`.
13. `other`.

**Почему тексты не врут:**
- в серии нет нажатий и ухода из поля, после серии фокус не уходит;
- `keydown` / `keypress` на первой букве уже пишут «Saqlandi: » с пустым значением, `keyup` — «Saqlandi: A»;
- `focus` случается один раз, в начале, — «не про конец ввода» правда;
- формы нет — `submit` не приходит.

### S4 R3 — `snd.textContent = "Ovoz: " + sound.¤;`
0. **Успех:** после каждого нажатия `#snd` = `OUT.sndPre` + `true` / `false` по галочке, ошибок нет. Засчитывается любая запись с этим результатом.
1. `empty`.
2. `CYR_JS`.
3. `dotTwice`.
4. `callChecked` (C).
5. `whole` — как в R1, слово `sound`.
6. Запуск и серия: любая ошибка → `other`.

Дальше — только без ошибки:

7. `valueOn` — `v` ровно `value`.
8. `textOfBox` — `v` ровно `textContent`, `innerText` или `innerHTML`.
9. `caseChecked`.
10. `undefBox` — в таблице `undefined`.
11. `wrongPropBox`.
12. `other`.

После R3 — `C.s4.ok`.

**Почему тексты не врут:**
- у флажка нет атрибута `value` — «on» в обоих состояниях;
- у `<input>` нет детей, «Ovoz» лежит в `label`;
- `defaultChecked`, `type`, `id`, `indeterminate`, `labels` не говорят, стоит ли галочка.

### S5 — сборка (место × кусочек → ключ), страница «Mavzu»

| Место | Кусочек → ключ |
|---|---|
| 1 (`theme.▢ === …`) | `textContent` → `allText5` · `checked` → `checkedSel5` · другие → `p1` |
| 2 (`… === ▢`) | `"Dengiz"` (`OUT.sea`) → `textPiece` · другие → `p2` |
| 3 (`(▢, paint)`) | `"click"` → `clickPiece` (новый текст, п. 4.2) · другие → `p3` |

- Ответ: `value`, `"sea"`, `"change"`. Места заполняются по порядку.
- Второй промах на месте → `hints[1]`, третий → `hints[2]`, четвёртый → `hintLit`.
- После сборки:
  - запуск, видимая серия, скрытая страница (строки помечены);
  - таблица `UI.pickTable` (все строки верны);
  - `ok`.
- Вкладка `index.html` видна (её называет `p2`).

**Почему тексты не врут:**
- тексты места 1 описывают итог с верными местами 2–3;
- `textContent` списка никогда не равен «sea»; `checked` у списка — `undefined`;
- `"Dengiz"` не равно `value` ни одного варианта;
- `clickPiece` говорит только то, что правда на любом устройстве: нажатие приходит и без смены выбора.

### S6 — найди и почини (FixLine, серия)

| Раунд | Верная строка | Не та строка → ключ | Исправления → ключ |
|---|---|---|---|
| R1 («Menyu», `=== "Qiyin"`) | 4 | 1–3, 5–7 → `msgOk` · 8 → `msgOk8` | **`level.value === "hard"`** · `=== "qiyin"` (RU «сложно», EN “expert”) → `fixNo.lower` · `level.textContent === "Qiyin"` → `fixNo.text` |
| R2 (`#saved`, `"input"`) | 8 | 1–7 → `msgOk2` | **`"change"`** · `"keydown"` → `fixNo.key` · `"Change"` → `fixNo.case` |
| R3 («Ovoz», `sound.checked()`) | 4 | 1–3, 5–10 → `msgOk3` | **`sound.checked`** · `=== "true"` → `fixNo.str` · `sound.value` → `fixNo.on` |

- Подсказки — `hint1`, `hint2`, затем `hint3Line` / `hint3` Урока 25.
- `why` — после верного исправления, после R3 — `ok`.

**Почему тексты не врут:**
- R1: «Hisob» `"hard" === "Qiyin" → false`; `"hard"` не равно тексту ни в каком регистре (J);
- R2: `keydown` — три буквы и Enter, четыре раза; `input` — три;
- R3: запуск чистый, TypeError — только на нажатии; `"true"` не равно `true`, `"on"` — истина в условии;
- исходы раундов подряд разные: никогда, слишком часто, красное.

### S7 — своя настройка (`¤1` — имя, `¤2` — тело до 5 строк, `¤3` — подписка)
0. **Успех:**
   - ошибок нет ни при запуске, ни на событиях;
   - в `¤3` есть `addEventListener(`;
   - **у «Rang» и «Qiyinlik» первый аргумент `addEventListener` в `¤3` — не `click`, `mousedown`, `mouseup`, `pointerdown`** (новое);
   - на каждое действие обеих серий вызвана функция;
   - после каждого действия состояние как на карточке:
     - «Rang» — вычисленный фон `#start` = цвет из `value` выбранного варианта;
     - «Qiyinlik» — текст `#info`;
     - «Maslahatlar» — вычисленный `display` подсказки по состоянию галочки после нажатия.

   До первого действия состояние не проверяется. Засчитываются:
   - `input` у списка и флажка, `click` у флажка (после успеха печатно `UI.inputToo` / `UI.clickToo`);
   - `if` / `else`, `style`, `classList.toggle(t, условие)`;
   - анонимная функция;
   - слушатель на `document`.

*До запуска:*

1. `empty1` / `empty2` / `empty3`.
2. `CYR_JS` (вне кавычек); кириллица в кавычках — только `cyrSel`, `cyrEv`, `cyrCls`. Тексты в кавычках в теле — не ошибка.
3. `¤1` → `nameBadFn` / `nameBusyFn` / `nameTaken` (имена из строк 1–2).
4. В `¤3` нет `addeventlistener` ни в каком регистре → `noListen29`.

*Запуск:*

5. Ранняя SyntaxError: «… has already been declared» → `dupBox`; иначе → `syntax8`.
6. ReferenceError при запуске:
   - неизвестное имя начинает второй аргумент `¤3` → `noFn8`;
   - иначе «is not defined» → `name27` (в том числе `value` и `checked`, правка A);
   - before initialization → `other8`.
7. TypeError при запуске:
   - «parameter 2…»: второй аргумент — строка → `strFn`; вызов функции `¤1` → `called28`; иначе → `other8`;
   - «Assignment to constant variable» → `constBox`;
   - «<путь>.value is not a function» или «<путь>.checked is not a function» → `callProp`;
   - имя метода отличается от `addEventListener` только регистром → `listenCase`;
   - «<X>.addEventListener is not a function» → `notEl29`;
   - иначе → `other8`.
8. Другая ошибка при запуске → `other8`.

*Без ошибки при запуске:*

9. `called28` — второй аргумент `¤3` — вызов функции `¤1`, и трасса показывает этот вызов при запуске.
10. Первый аргумент `¤3` — строка, и это не `change` и не `input` (у флажка — ещё и не `click`):
    - `onPrefix28`, `caseEv28`;
    - список: `click`, `mousedown`, `mouseup`, `pointerdown` → `clickSel`;
    - флажок: `mousedown`, `mouseup`, `pointerdown`, `pointerup` → `pressBox`;
    - `keydown`, `keyup`, `keypress` → `keyEv29`;
    - другое известное событие (в том числе `beforeinput`, `dblclick`, `touchstart`, `touchend`, у списка — `pointerup`) → `otherEvent29s`;
    - иначе → `noEvent29`.

*Видимая серия:*

11. Красное на событии:
    - «value is not defined» / «checked is not defined» → `bareProp`;
    - другое «is not defined» → `typeName29`;
    - before initialization → `other8`;
    - «Assignment to constant variable» → `constBox`;
    - «<путь>.value / .checked is not a function» → `callProp`;
    - «… of null», и в `¤2` есть `querySelector(` → `typeNull29`;
    - другая TypeError → `typeType29`;
    - иначе → `other8`.
12. Для шага `pick` нет варианта с таким `value` → `other8`.
13. `silent29` — за видимую серию в журнале нет ни одного вызова функции (B).
14. Состояние не как на карточке:
    - **список:**
      - `allText7` — в `¤2` читается `textContent` / `innerHTML` коробки строки 1 или её `innerText`, если движок отдаёт тексты всех вариантов;
      - `colorIgnored` — «Rang»: в серии была пометка `JE_UI.styleIgnored`;
      - `textNotValue` — условие правки E;
      - `noElse` — «Qiyinlik»: в `¤2` есть `if` без `else`, и после другого выбора осталось `OUT.careful`;
      - иначе → `table29`;
    - **флажок:**
      - `assignCheck` (D);
      - `valueOn7` — в `¤2` читается `.value` коробки строки 1;
      - `strBool` — `checked` сравнивается со строкой `"true"` / `"false"`;
      - `textOfBox7` — `textContent`, `innerText` или `innerHTML` коробки строки 1;
      - `flipBox` — `.toggle(` с одним аргументом;
      - иначе → `table29`.

*Скрытая серия* (видимая верна, скрытая нет):

15. Причины:
    - **список:**
      - `indexOrder` — в `¤2` есть `selectedIndex`;
      - `labelHidden` — в `¤2` читается текст варианта (`.text`, `.label`, `textContent` / `innerText` не коробки строки 1) или есть строка в кавычках, равная тексту варианта видимой страницы без учёта регистра;
      - иначе → `hiddenPick`;
    - **флажок:** `flipBox`; иначе → `hiddenBox`.
16. `other8`.

**Таблица после причин 10–15:**
- строки видимой серии;
- если видимая верна — ниже помеченные строки скрытой.

**Почему тексты не врут:**
- `called28` — только по трассе или на настоящем «parameter 2»; его текст (28/03 п. 4.2) правдив и для слушателя на `document`;
- ключи события звучат только после чистого запуска и только для событий, которые не могут дать успех;
- `clickSel` говорит про нажатия, а они на любом устройстве приходят на каждое нажатие списка, даже без смены выбора;
- `pressBox` говорит только «раньше, чем галочка поменялась» — правда для `mousedown`, `mouseup`, `pointerdown`, `pointerup`;
- в серии нет клавиш — `keyEv29` правдив;
- `bareProp` — только на событии; `silent29` — только когда вызовов не было совсем;
- `assignCheck`, `textNotValue`, `noElse`, `valueOn7`, `strBool`, `flipBox`, `indexOrder`, `labelHidden` — только при названных признаках в коде и таблице;
- «Kerak» флажка — от нажатия, а в таблице видно настоящее `checked`;
- EN-цвета не принимает CSS (J), поэтому `colorIgnored` и `textNotValue` не расходятся с экраном.

**Чек-лист** — `C.s7.checklist[0..2]` и `[3].pick` / `[3].box` по `02`.

### E2 — итог
- Страница карточки и программа ученика из `j16bProg`: запуск, метка, статус. Курсор выбирает дважды или ставит и снимает галочку.
- Если программы нет — запасная «Rang» и `ownKodi`.
- Речь: `riddle` → `value` → `change` → `field` → `checked` → `own` / `ownKodi` → мост (п. 4.2).
- Внизу печатно `UI.nextLesson` + `UI.next`, кнопка «Завершить урок» → `p.finish`.

## 4. Ключи (uz первым)

### 4.1. Из `02` принимаются
Все ключи раздела 3 и правок A–L, кроме четырёх заменённых (п. 4.2).

### 4.2. Заменённые
```
C.s5.msgs.clickPiece → L3("click — bu bosish, tanlov emas: u tanlov o'zgarmaganda ham keladi.", 'click — это нажатие, а не выбор: он приходит и тогда, когда выбор не поменялся.', 'click is a press, not a choice: it comes even when the choice hasn’t changed.')
C.s7.msgs.clickSel → L3("Bu bosish hodisasi, tanlov hodisasi emas: u tanlov o'zgarmaganda ham keladi. Tanlov qilindi — bu change.", 'Это событие нажатия, а не выбора: оно приходит и тогда, когда выбор не поменялся. Выбор сделан — это change.', 'That’s a press event, not a choice event: it comes even when the choice hasn’t changed. The choice is made: that’s change.')
C.s7.msgs.pressBox → L3("Bu hodisa galochka almashishidan oldin yuz beradi. Jadvalga qarang. Galochka almashdi — bu change.", 'Это событие бывает раньше, чем галочка поменялась. Посмотри на таблицу. Галочка поменялась — это change.', 'That event happens before the tick changes. Look at the table. The tick changed: that’s change.')
C.e2.say[k:null] → L3("Endi sahifa harflarni ham, tanlovni ham, galochkani ham eshitadi. Haqiqiy o'yinda bular bitta anketaga yig'iladi: ism, qiyinlik — va «Yuborish» tugmasi. HTML darslarida ko'rgandik: anketa tugmasi bosilsa, sahifa qaytadan ochiladi, maydonlar esa tozalanib qoladi. Anketani birorta so'zini yo'qotmasdan qanday yuboramiz? Keyingi darsda shuni o'rganamiz!",
 'Теперь страница слышит и буквы, и выбор, и галочки. В настоящей игре их собирают в одну анкету: имя, сложность — и кнопка «Отправить». Мы видели это в уроках HTML: нажмёшь кнопку анкеты — страница открывается заново, а поля очищаются. Как отправить анкету и не потерять ни слова? Это узнаем в следующем уроке!',
 'Now the page hears letters, choices, and ticks. In a real game, they go into one form: name, difficulty, and a Send button. We saw it in the HTML lessons: press the form’s button, and the page opens again, with the fields wiped clean. How do we send the form without losing a single word? We’ll find out in the next lesson!')
```
- В мосте изменена одна фраза (без «ovoz» / «звук» / “sound” и без «hammasi» / «всё это» / “all of this”). Остальное — дословно `02`.
- Слова новых текстов — из словаря урока: «bosish» (Урок 27), «tanlov», «galochka almashdi», «Jadvalga qarang».
- Голос ученика в текстах не звучит; символов нет.

### 4.3. Не используются
- `C.s3.hint3` Урока 27 в S2 (K).
- «Tanlov jadvali» (G).
- `UI.typeTable` / `UI.inField` Урока 28 — вместо них `UI.pickTable` / `UI.didWhat`.
- Ключи Урока 28 про поле и буквы: `noListen28`, `notEl28`, `bareValue`, `typeName`, `typeNull`, `typeType`, `silent28`, `table28`, `hiddenType`, `early`, `keyupEv`, `changeEv`, `clickEv`, `otherEvent28`, `noEvent28`. У Урока 29 свои.

### 4.4. Ссылкой
- **Общие:** `empty`, `CYR_JS`.
- **Урок 23:** `cyrSel`, `OUT.title`, `OUT.redErr`.
- **Урок 25:** `hint3Line` / `hint3` (S6), `is-ch` / `is-old`.
- **Урок 26:** `cyrCls`, `JE_UI.styleIgnored`, `style.css` меню с `.hidden`.
- **Урок 27:**
  - `cyrEv`, `nameBadFn`, `nameBusyFn`, `nameTaken`, `dupBox`, `syntax8`, `noFn8`, `name27`, `constBox`, `listenCase`, `other8`;
  - `UI.waiting` / `done` / `stopped`, `JE_UI.noListener`, `JE_UI.frame`, `OUT.start`, `OUT.hidden` / `shown`.
- **Урок 28:**
  - `whole`, `dotTwice`, `callValue`, `wholeEv`, `onPrefix28`, `caseEv28`, `strFn`, `called28` (28/03 п. 4.2), `empty1`;
  - `C.s5.msgs.other`, `C.s5.rounds[1].hints[2]`, `C.s8.hints[2]`, `hintLit`, `C.e2.eyebrow`;
  - `UI.events`, `UI.tryType`, `UI.onPage`, `JE_UI.valueLine`;
  - `OUT.namePh`, `helloStart`, `helloPre`, `ali`, `cityLabel`.
- **Уроки 23–27:** `UI.nextLesson`, `UI.expected`, `UI.got`, `UI.mem`, `UI.conEmpty`, `UI.run`, `UI.finish`, `UI.twinNext`, `UI.unchecked`.

### 4.5. Что затрагивает Урок 30 — ответ на `urok-30/01`, п. 6 (Урок 29)

1. **Мост E2** — в редакции п. 4.2.
   - S1 `say[0]` Урока 30 цитирует вопрос дословно: «Anketani birorta so'zini yo'qotmasdan qanday yuboramiz?» / «Как отправить анкету и не потерять ни слова?» / “How do we send the form without losing a single word?”.
   - **Решение по флажку:** мост называет «ism, qiyinlik» — флажок «Ovoz» на странице Урока 30 не нужен.
   - Кнопка анкеты на странице Урока 30 — дословно «Yuborish» / «Отправить» / “Send”, как в мосте.
   - Перезагрузка — словами моста: «sahifa qaytadan ochiladi» / «страница открывается заново» / “the page opens again”, поля очищаются. В S1 `say[1]` Урока 30 — те же слова, а не «начинается заново».
   - В голосе моста нет `submit`, названия и номера урока.
2. **Название Урока 30:**
   - `UI.next` Урока 29 печатно — «Formalar: submit» / «Формы: submit» / “Forms: submit” (совпадает с `_course.js`);
   - META Урока 30 — «30-dars. Formalar: submit» / «Урок 30. Формы: submit» / “Lesson 30. Forms: submit”.
3. **`value` у списка:**
   - список отдаёт `value` выбранного варианта, у варианта без `value` — его текст (S1);
   - вариант — «variant», его текст — «variant matni», атрибут — «value atributi»; «yozuv» не годится (28/03 п. 4.5 (13));
   - `value` — английские слова; если Урок 30 опирается на «текст ≠ value», тексты не совпадают с `value` ни в каком регистре ни на одном языке (J);
   - атрибута `selected` нет: в начале выбран первый вариант.

   **Страница «Turnir»:** берёт ссылкой `OUT.namePh` (Урок 28), `OUT.levelLabel`, `OUT.easy`, `OUT.hard` (и при нужде `OUT.normal`) с `value` `easy` / `hard`. Разметка `<label>Qiyinlik <select id="level">…</select></label>` — как в Уроке 29; ярлык — по правилу F.
4. **Enter и `change`:**
   - `change` в поле — Enter или уход из поля, только если значение изменилось (п. 5.4);
   - на Enter `change` приходит на `keypress`, до `keyup`;
   - в форме неявная отправка идёт сразу после `change` на том же `keypress` (по исходникам Chromium, как я их помню: «отправка завершает ввод так же, как уход из поля»); `keyup` — только если страница не открылась заново. Сверить в Chrome — случай `test/cases.mjs` Урока 30;
   - `change` всплывает до `document`, поэтому `form.addEventListener("change", f)` срабатывает. `changeForm` Урока 30 при уходе на кнопку правдив: нажатие на кнопку — шаг `leave` с этой кнопкой (п. 5.3).
5. **Серия и таблица — одна:**
   - действия — `type`, `erase`, `click` (Урок 28), `pick`, `enter`, `leave` (Урок 29);
   - `tap` Урока 30 по полю, где есть фокус, — то же, что `leave(кнопка)`, плюс `click` на кнопке; Enter Урока 30 — `enter` плюс неявная отправка;
   - **`UI.sendTable` не заводить:** таблица — `UI.pickTable` «Harakatlar jadvali» ссылкой (строки — тоже действия);
   - строки `UI.enterRow`, `UI.leaveRow` — ссылкой; свои — `UI.tapRow`, `UI.sendRow`;
   - столбец «↻» — данными урока, компонент это позволяет.
6. **«Hodisalar»:**
   - в Уроке 29 всегда пишутся `click`, `input`, `change`; Урок 30 добавляет `submit` и разделитель перезагрузки;
   - ярлык у `form` — по правилу F: текст элемента берётся только у элемента без вложенных полей, поэтому у формы — `UI.formLbl` из данных урока, затем `#id`.
7. **Ключи ссылкой:**
   - `allText7` — годится для любого списка, если код читает `textContent` / `innerHTML` (или `innerText` при условии п. 3) коробки списка;
   - `labelHidden` — только если скрытая страница Урока 30 меняет тексты вариантов, иначе текст неправдив;
   - `strFn` / `called28` после 28/03 п. 4.2 нейтральные, «полю» в них нет. Свои `strFn30` / `called30` не нужны: можно брать ссылкой. Если Урок 30 всё же пишет свои, они не должны спорить с этими.
8. **`UI.tryPick`** — образец для `UI.trySend`: uz «Endi o'zingiz … ko'ring», RU без рода «Теперь попробуй …», EN “Now try … yourself”.

Сверх списка:
- **анонимная функция** в Уроке 29 не вводится, в S7 засчитывается по результату;
- **`store.j16bProg = { card, code }`** — для Урока 30, только при успехе S7.

## 5. Что нужно движку сверх слоя Уроков 23–28

1. **`<select>` / `<option>`** — по `01` п. 5.1:
   - `select.value` — `value` выбранного варианта или `""`;
   - `option.value` — атрибут или текст с ужатыми пробелами;
   - `selectedIndex`, `options`, `selectedOptions`, `length`, `type` «select-one», `labels`;
   - у `option`: `text`, `label`, `selected`, `index`, `defaultSelected`;
   - запись `value` выбирает вариант без событий;
   - `textContent` — все тексты с пробелами разметки; `innerHTML` — разметка; **`innerText` — как в Chrome** (сверить);
   - `select.text` / `select.checked` — `undefined` / expando;
   - выбор не меняет атрибуты в Elements.
2. **Флажок** — по `01` п. 5.2:
   - `checked` (boolean), `defaultChecked`, `value` (атрибут или «on»), `type` «checkbox», `indeterminate`;
   - запись `checked = x` → `Boolean(x)`, без событий;
   - нажатие на текст `label` = нажатие на флажок;
   - нажатия не меняют атрибут `checked` в Elements.
3. **Шаги серии** (один `focus` в начале, без настоящего фокуса; промежуток не меньше 600 мс; скрытая серия — без анимации):
   - **`pick(value)`** — модель Chrome на компьютере:
     - `pointerdown` → `mousedown` (фокус, рисуется открытый список);
     - выбор варианта: если вариант другой — значение меняется → `input` → `change`; если тот же — ни `input`, ни `change`;
     - затем `mouseup` → `click` на списке (и при том же варианте);
     - `pointerup` на список не приходит;
     - варианта с таким `value` нет → ошибка шага → `other` / `other8`;
     - **сверить в Chrome на Windows** (`test/cases.mjs`). Если порядок окажется другим, меняется только порядок строк «Hodisalar»: тексты урока от модели не зависят (п. 1, «Что ещё меняю», 1–3);
   - **`click(box)`** — `clickSeries` Урока 27: `pointerdown` → `mousedown` → `pointerup` → `mouseup` → галочка меняется → `click` → `input` → `change`. `preventDefault` в `click` возвращает галочку, тогда `input` и `change` не приходят. Подпись строки и «Kerak» — по состоянию сразу после смены галочки;
   - **`type(s)`, `erase(n)`** — Урок 28;
   - **`enter`** — `keydown` Enter → `keypress` → `change` (если значение не такое, как при фокусе или после прошлого `change`) → `keyup`;
   - **`leave(el)`** — нажатие на другой элемент: `pointerdown` → `mousedown` на нём → `change` (при том же условии) → `blur` → `focusout` → (`focus` / `focusin` на `el`, если он фокусируемый) → `pointerup` → `mouseup` → `click` на нём.

   `input` и `change` всплывают до `document`, `focus` и `blur` — нет.
4. **`change`** — условие 28/03 п. 5.4, плюс сразу при выборе другого варианта и при смене галочки; порядок `input` → `change`.
5. **Открытый список** рисуется поверх окна страницы, как у Chrome на компьютере (под элементом, нет места — над ним), выбранный вариант с отметкой. Опора — курсор HTML-урока 7. Ученик сам выбирает в настоящем списке браузера.
6. **Таблица** — общий компонент 28/03 п. 5.9:
   - заголовок `UI.pickTable`, первый столбец `UI.didWhat`, дальше `UI.expected` · `UI.got`;
   - в первой ячейке — подпись действия (`UI.pickRow` с текстом варианта со страницы, `UI.tickOn` / `UI.tickOff`, `UI.letterRow`, `UI.enterRow`, `UI.leaveRow`) и второй печатной строкой настоящее состояние: `value: "…"` (`JE_UI.valueLine`) или `checked: …` (`JE_UI.checkedLine`);
   - строка — на действие;
   - снимок: вызовы, новые строки консоли, ошибка, тексты, классы, вычисленные `background-color` и `display`;
   - в S5 и S7 — по варианту страницы (`runSet`); в S7 — правило показа п. 3.
7. **«Hodisalar»:**
   - всегда пишутся `click`, `input`, `change`, остальные — при слушателе;
   - ярлык — правило F;
   - в конце строки: список `"value"`, флажок `checked: …`, поле `"value"` или первая строка вывода.
8. **«Память»:** у списка `value: "…"`; у флажка `checked: …` (цвет boolean) и `value: "on"`. Меняется на каждом событии и при записи.
9. **«Hisob»:**
   - чтение `level.value → "hard"`, `sound.checked → true`;
   - сравнения с подстановкой;
   - `style` с `JE_UI.styleIgnored`;
   - регистрация `select#level ← change: show` (27/03 п. 5.8).
10. **Окно кода** — вкладки `script.js` и `index.html`; в S1, S2 R1, S5, S6 R1, S7 (списки) видны строки вариантов, `is-ch` у горящей.
11. **Варианты страниц:** другой порядок и тексты вариантов (S5, S7); флажок с атрибутом `checked` при спрятанной подсказке (S7).
12. **Ошибки Chrome:**
    - `sound.checked()` / `level.value()` → «… is not a function» на событии;
    - `value` / `checked` без коробки → ReferenceError;
    - `addEventListener("change", f())` → TypeError parameter 2;
    - `if (tips.checked = true)` возвращает галочку на каждом событии.
13. **DevTools:** автопереключение Урока 28 (событие без смены класса → Hodisalar; красное → Konsol; смена `class` / `style` → Elements).
14. **Случаи для `test/cases.mjs`** — список `01` п. 5.12, плюс:
    - выбор мышью в Chrome на Windows: порядок `pointerdown`, `mousedown`, `input`, `change`, `mouseup`, `click`; при том же варианте — `mouseup` и `click` без `input` и `change`; приходит ли `pointerup` на список;
    - `innerText` списка;
    - Enter в поле вне формы: `change` на `keypress`, до `keyup`;
    - `leave`: `change` → `blur` → `focusout` раньше `mouseup` / `click` нажатого элемента;
    - флажок: в `click` `checked` уже новый, в `mousedown` / `pointerup` — прежний;
    - `if (tips.checked = true)` → строка «Galochka olib tashlandi» с `checked: true`;
    - `pick` без такого варианта → ошибка шага;
    - `style.backgroundColor` = “Golden”, “Stone”, “Mint”, “Sky”, “Sunshine”, «Oltin» → не принято;
    - `keydown` на `OUT.ali` + Enter → четыре вызова.

**Экраны** — по `01`:
- `h2Guess` с мини-консолями и выбором курсором после запуска (новое для `h2Guess`);
- RunShow с курсором (S1, S3);
- Predict с мини-консолями, мини-страницами и близнецами (S2);
- GapTask с сериями и таблицей (S4);
- `BuildTokens` со скрытой страницей (S5);
- FixLine с сериями (S6);
- OwnFn с тремя полями, сменой страницы по карточке, двумя сериями, чек-листом и `store.j16bProg` (S7);
- E2 с `finalKeys` и курсором.

CSS урока — после CSS Урока 28, последним — `../js1/jfix.css`.

## 6. Сверки

### 6.1. H2 ↔ мост E1 Урока 28 (28/03, п. 4.5 (1))
**Сходится дословно** на трёх языках. Первая фраза H2 `say[0]`:
- uz «O'yinchi nimani tanlaganini qanday bilamiz?»;
- ru «Как узнать, что выбрал игрок?»;
- en “How do we know what the player picked?”.

Что ещё сходится:
- «qiyinlikni variantlar orasidan tanlashadi» → список сложности с вариантами (H2, S1);
- «ovozni yoqib-o'chirgich bilan yoqishadi» → S3 `steps[0]` «Mana o'sha ovoz yoqib-o'chirgichi» / «Вот тот самый переключатель звука» / “Here’s that sound switch”;
- `UI.next` Урока 28 = META Урока 29 без номера;
- страница с полем, `OUT.ali`, `changeEv` Урока 28 совпадают с S2 R2, S4 R2, S6 R2 и разгадкой.

### 6.2. E2 ↔ Урок 30
Мост — п. 4.2:
- в голосе нет `submit`, названия и номера урока;
- тема — анкета и кнопка «Yuborish».

Сверено с черновиком Урока 30 (`urok-30/01`):
- S1 `say[0]` цитирует вопрос моста — RU у Урока 30 уже дословно тот же;
- на странице «Turnir» имя и сложность, флажка нет — мост называет «ism, qiyinlik»;
- кнопка «Yuborish» / «Отправить» / “Send”;
- «sahifa qaytadan ochiladi» — вопрос 4 Урока 30 своему редактору предлагает те же слова;
- `UI.next` = «Formalar: submit» совпадает с названием части в `_course.js`.

Остальные ожидания Урока 30 — ответы п. 4.5 (3–8).

## 7. Итог для исполнителя
- **Экраны:** H2, S1–S7, E2 — 9 экранов. Тексты — по порядку главенства из шапки.
- **Payload:**
  - `solved` (сам / с помощью / не сделал) по S2, S4, S5, S6, S7;
  - `hook-guess` (H2);
  - `riddleAnswer`, `twinMisses` (S2);
  - `hiddenFail` (S7);
  - `ownChange` { `card`, `code` — текстом, `event` };
  - `artifact: { type: 'js-change', code }`;
  - `store.j16bProg = { card, code }` — только при успехе S7;
  - выбор ученика на странице — ни в журнал, ни в payload, ни в голос.
- **Проверить по всему уроку:**
  - «ya'ni» — один раз, в S1 `steps[0]`;
  - «javob» / «ответ» / “answer” — только в `called28`;
  - «ro'yxat» — только как «ochiladigan ro'yxat»; «yozuv» не звучит; вариант — «variant», флажок — «galochka»;
  - аффикс не клеится к коду: «value xususiyati», «change hodisasi», «index.html faylidagi», «style xususiyatiga», «Enter tugmasida», «else bloki»;
  - «xato» в речи нет;
  - RU без рода ученика, род только у Коди;
  - номера урока в речи нет;
  - символов `+ = < > / { } ( ) ;` и квадратных скобок в звучащих строках нет (`goal`, `cardGoal`, `E2.roles`, `UI.*`, `JE_UI.*` — печатные);
  - строки в коде, тексты страниц, вариантов и строки серий — из `OUT` своего языка;
  - ни одна третья ступень не совпадает со строкой ответа (образцы — другие элементы и карточки).
- **Числа в русских текстах:**
  - «Сохранено раз: N», «Выбор: N» — без согласования;
  - «три сохранения», «четыре сохранения» — верно.
- **Раунды:** `lad.clear()` при новом раунде, `zwOdd`.
- **Раскладка 360×640** — по `01` и рискам `02`:
  - сверху вниз: код, страница, статус, DevTools с одной вкладкой, «Память» (сворачивается);
  - открытый список не выходит за окно страницы;
  - метка `change` не закрывает список и `label`;
  - мини-консоли столбиком; мини-страницы S2 R2 — по две в ряд;
  - 10 строк в S3 и S6 R3 — окно кода листается к горящей строке;
  - таблица после серии — на месте DevTools; две строки в первой ячейке не рвут ширину;
  - с клавиатурой в S4 и S7 видны поле и кнопка проверки.
- **Новые причины на телефоне:** проверить, что разбор с `clickSel`, `pressBox` и мостом E2 помещается в панель.

Открытых вопросов нет.
