Методист · Область: Урок 36 JS «Фильтрация: filter» (`lessons/javascript/20q2-poisk-i-filtraciya.jsx`, n: 20, часть k: 2), шаг 3 «В0» — подтверждение
Запуск: 07.12.2026 · Версия: подтверждение к `01-metodist.md` (v1 + «Поправки» П9–П13) и `02-redaktor.md` (разделы 1–5, правки A–H). Написано в основной сессии без агентов (решение заказчика 07.12.2026), кратко: всё, что не названо, — как в `01` с правками `02`.

**Главенство для исполнителя:** это подтверждение > `02` раздел 5 > раздел 4 > раздел 3 > `01` «Поправки» П9–П13 > `01`.

**Итог:** passed — можно собирать.

## 1. Правки редактора A–H — все приняты

| Правка | Решение | Довод |
|---|---|---|
| A — H2: «Men filter degan buyruqni sinab ko'rdim.», конец «Nima deb o'ylaysiz?» | принято | Вторые фразы H2 32–35 и «Taxmin qiling!» (33) не повторяются. |
| B — S6 R2 `fixNo.null` | принято | `rich === null` при пустом массиве — false; текст правдив. |
| C — свои `noReturn36` (нет `return` в ¤1 и нет `=>` в коде) и общий `parens36` | принято | Тексты Урока 35 называют find; стрелку засчитываем по результату (34/03). |
| D — свои `noItem36`, `wholeObj36`, `arrName36` | принято | 35/03 п. 3.5: тексты 35 про find, item, kalit. |
| E — `riddle` E2 «Filter hech narsa qilmaydi, degandim…», концовка моста «Keyingi darsda shuni o'rganamiz!» | принято | Зачин не повторяет E1 Урока 35; концовка — не 31–35. |
| F — META «36-dars. Mosini ajratib olamiz: filter»; `UI.next` Урока 37 «Massivdan yangi massiv: map» / «Преобразование массива: map» / “Transforming an array: map” | принято | META = `UI.next` Урока 35; RU `UI.next` = `_course.js` n: 21. |
| G — S1 `steps[0]` «filter — inglizcha «elak» degani» без «ya'ni» | принято | Новых терминов нет; «ya'ni» не нужно. |
| H — строка 6 S5 по языку (RU — текст перед числом) | принято | Место ▢3 в RU после текста; кусочки сборки строить по языку. |

Замечания `02` раздела 2 (п. 1–10) приняты. Правка аффикса «team massivining» (`02` раздел 5 п. 7) внесена в раздел 3.

## 2. Порядок причин

По `01` п. 3 с изменениями:
- **S3 R1:** успех → `empty` → `CYR_JS` → `whole36` → запуск: `caseF` → `forEachUndef` (без запасного, П11) → `arrCmd36` → `noMethod36`; без ошибки — `findOne36` → `table36` → `other`.
- **S3 R2:** успех → `empty` → `CYR_JS` → `whole35` → `assign36` → `gtEq` → `noItem36` → `arrName36` → `wholeObj36` → `edge36` → `table36` → `hidden36` → `other`.
- **S3 R3:** успех (`rich.length`) → `empty` → `CYR_JS` → `noArr36` → `typo2` → `call` → `origLen` → `wholeArr` → `noName36` → `table36` → `other`.
- **S5:** по `01`; место 2 `push` → `arrCmd36` (`02` п. 2.6).
- **S6:** по `01`; R2 `fixNo.null` — п. B.
- **S7:** до запуска `empty1` / `empty2` → `CYR_JS` → `findOne36b` (есть `.find(` и нет `.filter(`) → `noFilter` (нет `.filter(` ни в каком регистре) → `noReturn36` (условие C); при запуске `syntax8` → `name27` → `notFn` → `parens36` → `other8`; после видимой `assign36b` → `allIn` → `noneIn` → `flipJamoa` (карточка «Jamoa») → `table36`; скрытая `byHand36` → `edge36` → `hidden36` → `other8`.
## 3. Ключи
- Ссылкой: Урок 35 — `whole35`, `quoted`, `caseFn`, `empty1`/`empty2`, `UI.checkTable`/`itemCol`/`ansCol`, `OUT.items`/`names`; Урок 34 — `UI.callNo`, `UI.calledN`; Урок 20 — `typo2`, `call`; Урок 12 — `gtEq`; Урок 27 — `syntax8`, `name27`, `other8`; Урок 28 — `hintLit`, `C.e2.eyebrow`, `C.s7.hints[2]`; Урок 29 — `C.s2.hint3`; Урок 25 — `C.s6.hint3Line`, `hint3`.
- Свои — по `02` разделу 3.

### 3.5 Что затрагивает Урок 37 «Преобразование массива: map» (n: 21, одна тема)

**Ученик знает:** функция с параметром и `return`; `forEach(имя)` — для каждого, ничего не отдаёт; `find(имя)` — первый с `true` или `undefined`; `filter(имя)` — все с `true` в новом массиве, исходный не меняется, пустой — `length` 0; чтение `arr[0].name`, `arr.length`; таблица «Tekshiruv» (Nechanchi marta · Element · Javob), «olindi», «o'zgarmadi».

**Не учили:** анонимная функция, `=>`, индекс-параметр (засчитываются по результату, в голосе не звучат), `map`, `reduce`, `join`, цепочки `filter(...).map(...)`.

**Ключи Урока 36:** **годятся дословно** — `caseF` (общий: «регистр букв другой»), `noMethod36`, `UI.same`, `UI.result`, `typo2`, `call`, `wholeArr`; **не годятся** — всё со словом filter или find в тексте (`noFilter`, `findOne36*`, `forEachUndef` — в нём «length», у map свой случай), привязанное к условию true/false (`allIn`, `noneIn`, `flipJamoa`, `edge36`, `assign36*`), к героям и монетам (`noItem36`, `arrName36`, `wholeObj36`, `table36`, `hidden36`, `byHand36`), `noReturn36` (в тексте «hech kim olinmaydi» — у map будет «undefined» в каждой ячейке).

**Таблица у map:** функция отвечает не true/false, а новым значением — столбец «Javob» переименовать не нужно, метку «olindi» не ставить: каждый ответ идёт в новый массив на своё место.

**Мост дословно** (`C.e2.say.bridge`) — последний вопрос:
- uz «Massivdan yangi ma'lumotni qanday olamiz?»
- ru «Как получить из массива новые данные?»
- en “How do we get new data out of an array?”

Концовка — «Keyingi darsda shuni o'rganamiz!» / «Этому научимся в следующем уроке!» / “That’s what we’ll learn next lesson!”; у Урока 37 своя (не повторять 31–36).

**`UI.next`** = META Урока 37 без номера: «Massivdan yangi massiv: map» / «Преобразование массива: map» / “Transforming an array: map”.

**Payload:** `store.j20bProg = { card, code }` — Урок 37 его не читает.

**Правки к черновику Урока 37** (когда будет `urok-37/01`):
1. H2 `say[0]` — первая фраза = вопрос моста дословно; вторая фраза не повторяет вторые фразы H2 32–36, конец — не «Taxmin qiling!», «Sizningcha, konsolga nima chiqadi?», «Qani, topib ko'ring…», «Nima deb o'ylaysiz?».
2. Примеры моста — «faqat ismlar ro'yxati», «har bir narx ikki baravar»: в Уроке 37 опереться на них (имена из массива объектов, удвоение цен).
3. Загадка — естественное ожидание после filter: «map тоже отбирает часть» или «map меняет исходный массив».

## 4. Движок
По `01` п. 5 (36): `filter` — функция вызывается для каждого элемента (метка `UI.calledN`), отобранные — «olindi», исходный — рамка «o'zgarmadi», пустой — «length 0» без красного. Вызов функции не-функцией — TypeError «… is not a function» как в Chrome.

## 5. Сверки
- **H2 ↔ мост E1 Урока 35:** первая фраза дословно (35/03 п. 3.5) — совпадает на трёх языках.
- **META ↔ `UI.next` Урока 35:** совпадает.
- **E2 ↔ Урок 37:** `UI.next` = META Урока 37 без номера (RU = `_course.js` n: 21); вопрос моста — первая фраза H2 Урока 37.

## 6. Для исполнителя
- Разборы ошибок полей — скриптом в node, 30–60 вводов на поле, в том числе все вводы `01` и `02`.
- Раскладка 360×640: «Tekshiruv» + «Память» с двумя массивами (исходный и отобранный); S5 — сборка и страница; S7 с клавиатурой — поле и кнопка проверки видны.
- `lad.clear()`, `zwOdd`; после образца — `correct: false`.

Открытых вопросов нет.
