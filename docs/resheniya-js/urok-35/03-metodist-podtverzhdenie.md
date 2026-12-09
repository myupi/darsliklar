Методист · Область: Урок 35 JS «Поиск: find» (`lessons/javascript/20q1-poisk-i-filtraciya.jsx`, n: 20, часть k: 1), шаг 3 «В0» — подтверждение
Запуск: 07.12.2026 · Версия: подтверждение к `01-metodist.md` (v1 + «Поправки» П1–П8) и `02-redaktor.md` (разделы 1–5, правки A–J). Написано в основной сессии без агентов (решение заказчика 07.12.2026), кратко: всё, что не названо, — как в `01` с правками `02`.

**Главенство для исполнителя:** это подтверждение > `02` раздел 5 > раздел 4 > раздел 3 > `01` «Поправки» П1–П8 > `01`.

**Итог:** passed — можно собирать.

## 1. Правки редактора A–J — все приняты

| Правка | Решение | Довод |
|---|---|---|
| A — общий текст `parens` / `parens7` | принято | На `isKey(bag[1])` «вещи нет» было бы неправдой; имя в S7 пишет ученик. |
| B — `noReturn35`: нет `return` в ¤1 и нет `=>` во всём коде | принято | Стрелку засчитываем (34/03), до запуска её отвергать нельзя. |
| C — `alwaysFirst` «birinchi narsadayoq true dedi» | принято | Правда при любой функции, которая выбрала первую вещь. |
| D — новый `nullEq` (`res === null`), `res == undefined` → `flip` | принято | `res === null` ни разу не true — это не «наоборот». |
| E — `noQuote` без названного слова | принято | — |
| F — S1: `riddle` «Hozirgina…», «navbatma-navbat», «xato» нет нигде | принято | `find` останавливается — «для каждого» было бы неправдой (34/03 п. 4.5 (3)). |
| G — конец H2 «Qani, topib ko'ring…», «Shunday-a?» в `say[1]` | принято | «Taxmin qiling!» был в Уроке 33. |
| H — концовка моста «Javobi — keyingi darsda!» | принято | Не повторяет Уроки 31–34. |
| I — `UI.next` «Mosini ajratib olamiz: filter» | принято | «saralash» = и «сортировка»; META Урока 36 должна совпасть (`urok-36/03`). |
| J — `OUT` на языке урока (яблоко / apple …) | принято | — |

Замечания `02` раздела 2 (п. 1–12) приняты; окончательная строка `byHand35` — по `02` разделу 5 п. 6 («Maydondagi qiymat bilan solishtiring.» вместо «value si»).

## 2. Порядок причин

По `01` п. 3 с изменениями:
- **S3 R1:** успех → `empty` → `CYR_JS` → `whole35` → `assign35` → `gtEq` → `noItem` → `noQuote` (любое слово без кавычек, давшее ReferenceError) → `wholeObj` → `arrName` → `alwaysTrue` → `alwaysFalse` → `table35` → `hidden35` → `other`.
- **S3 R2:** успех (`isKey`, анонимная функция, стрелка) → `empty` → `CYR_JS` → `parens` (общий) → `quoted` → `caseFn` → `otherFn` → `notFn` → `other`.
- **S3 R3:** успех (`res`, `res !== undefined`, `res != undefined`, `res != null`) → `empty` → `CYR_JS` → `whole35b` → `assign` → `flip` (`res === undefined`, `res == undefined`, `!res`) → `readFirst` → `nullCmp` (`res !== null`) → `nullEq` (`res === null`) → `isTrue` → `table35` → `other`.
- **S5, S6** — по `01`.
- **S7:** до запуска `empty1` / `empty2` → `CYR_JS` → `noFind` → `noReturn35` (условие B); при запуске `syntax8` → `name27` → `notFn` → `parens7` → `other8`; после видимой `assign35` → `alwaysFirst` → `none35` → `table35`; скрытая `byHand35b` → `edge35` → `hidden35` → `other8`.

## 3. Ключи
- Ссылкой: Урок 34 — `caseFn34`, `UI.callNo`, `UI.calledN`, `UI.paramKind`; Урок 12 — `UI.unchecked`, `UI.truthy`, `gtEq`; Урок 10 — `assign`; Урок 27 — `syntax8`, `name27`, `other8`; Урок 28 — `hintLit`, `C.e1.eyebrow`, `C.s7.hints[2]`, `OUT.namePh`; Урок 29 — `C.s2.hint3`; Урок 25 — `C.s6.hint3Line`, `hint3`.
- Свои — по `02` разделу 3.

### 3.5 Что затрагивает Урок 36 «Фильтрация: filter» (n: 20, k: 2)

**Ученик знает:** функция-проверка с `return` и `true`/`false` («tekshiruvchi funksiya»); `find(имя)` — первый с `true`, остальные «so'ralmadi»; ничего — `undefined`, проверка `if (res)`; таблица «Tekshiruv» (Nechanchi marta · Element · Javob, «topildi»); `forEach(имя)` (Урок 34).

**Не учили:** анонимная функция, `=>`, индекс (засчитываются по результату), `break`, `map`, `splice`, `some`/`every`, цепочки методов.

**Ключи Урока 35:** **годятся дословно** — `quoted`, `notFn` (S3 R2 «нужна функция-проверка»), `caseFn`, `gtEq`, `UI.checkTable`, `UI.itemCol`, `UI.ansCol`; **не годятся** — `noItem` (в тексте find и item), `wholeObj` (в тексте «kalit»), `arrName` (в тексте bag и item); всё со словом find в тексте (`parens`, `parens7`, `noReturn35`, `noFind`, `nullCmp`, `nullEq`, `readFirst`, `isTrue`, `alwaysFirst`, `none35`), привязанное к карточкам и ключу (`assign35`, `assign35b`, `table35`, `hidden35`, `byHand35*`, `edge35`, `alwaysTrue`, `alwaysFalse`, `otherFn`).

**Мост дословно** (`C.e1.say.bridge`) — последний вопрос:
- uz «Mos kelganlarning hammasini qanday yig'ib olamiz?»
- ru «Как собрать все подходящие?»
- en “How do we collect all the ones that match?”

Концовка — «Javobi — keyingi darsda!»; у Урока 36 своя.

**`UI.next`** = META Урока 36 без номера: «Mosini ajratib olamiz: filter» / «Фильтрация: filter» / “Filtering: filter”.

**Payload:** `store.j20Prog = { card, code }` — Урок 36 его не читает.

**Правки к черновику Урока 36** (`urok-36/01`; П9–П13 остаются):
1. H2 `say[0]` — вторая фраза «O'tgan dars shu savol bilan tugagandi» почти совпадает с Уроками 32–33, конец «Taxmin qiling!» — Урок 33. Заменить (окончательно — в `urok-36/02`).
2. «Tekshiruv» у filter — те же столбцы, что в Уроке 35; метка отобранных «olindi».
3. Мост E2 Урока 36 — концовка не «Keyingi darsda ko'ramiz!» (Урок 33).

## 4. Движок
По `01` п. 5 (35); метка у функции — `UI.calledN`; столбец номера — `UI.callNo`. Глобальное `name` — пустая строка; `res === null` для `undefined` — `false`.

## 5. Сверки
- **H2 ↔ мост E2 Урока 34:** первая фраза дословно (34/03 п. 4.5, `02` раздел 5 п. 1) — совпадает на трёх языках.
- **META ↔ `UI.next` Урока 34:** совпадает.
- **E1 ↔ Урок 36:** вопрос моста — первая фраза H2 Урока 36 (`urok-36/01` H2 `say[0]`) — совпадает; `UI.next` = META Урока 36 без номера (решается в `urok-36/03`).

## 6. Для исполнителя
- Разборы ошибок полей — скриптом в node, 30–60 вводов на поле, в том числе все вводы `01` и `02`.
- Раскладка 360×640: «Tekshiruv» + «Память» с массивом объектов; S5 — 12 строк кода и страница; S7 с клавиатурой — поле и кнопка проверки видны.
- `lad.clear()`, `zwOdd`; после образца — `correct: false`.

Открытых вопросов нет.
