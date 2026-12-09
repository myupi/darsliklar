Методист · Область: Урок 37 JS «Преобразование массива: map» (`lessons/javascript/21-preobrazovanie-massiva.jsx`, n: 21), шаг 3 «В0» — подтверждение
Запуск: 07.12.2026 · Версия: подтверждение к `01-metodist.md` (v1) и `02-redaktor.md` (правки A–E). Без агентов, кратко.

**Главенство:** это подтверждение > `02` раздел 5 > раздел 4 > раздел 3 > `01`.

**Итог:** passed — можно собирать.

## 1. Правки A–E — все приняты

| Правка | Решение | Довод |
|---|---|---|
| A — H2: «Har biridan yangisini yasaydigan buyruq bor — map.», конец «Qaysi javobni tanlaysiz?» | принято | Не повторяет H2 32–36. |
| B — `filterLike` общий текст | принято | Правдив при любой функции, отдающей непустую строку; при других — `table37`. |
| C — S6 R3 свой `belowMap` | принято | В `below` Урока 33 речь об удалении. |
| D — S7 `say`/`ok` без «map'ingiz» | принято | Аффикс к коду запрещён. |
| E — концовка «Bu — keyingi darsning mavzusi!», `UI.next` «Shablon stringlar» | принято | «string» — слово курса (Урок 3), не «satr». |

## 2. Порядок причин
- **S3 R1:** успех → `empty` → `CYR_JS` → `whole37` → запуск: `caseM` → `noMethod37`; без ошибки — `forEachUndef` → `findLike` → `filterLike` → `table37` → `other`.
- **S3 R2:** успех → `empty` → `CYR_JS` → `quoted` → запуск: ReferenceError `noItem37`; без ошибки — `wholeObj37` → `arrName37` → `cond37` → `wrongKey37` → `typoKey` → `table37`; скрытый — `byHand37` → `hidden37` → `other`.
- **S3 R3:** успех (два прогона) → `empty` → `CYR_JS` → `origArr37` → `wholeArr` → `idx1` → `noIdx37` → `typo2` → `table37` → `other`.
- **S5:** по месту (`01`).
- **S7:** по `01` с правкой: `filterLike7` / `forEachLike7` раньше `noMap37`.

## 3. Ключи
Ссылкой: Урок 36 — `UI.same`, `UI.result`, `wholeArr`, `empty1`/`empty2`; Урок 35 — `UI.checkTable`/`itemCol`/`ansCol`, `quoted`, `OUT.names`; Урок 34 — `UI.calledN`, `UI.callNo`; Урок 20 — `typo2`, `call`; Урок 27 — `syntax8`, `name27`, `other8`; Урок 28 — `hintLit`, `C.e2.eyebrow`, `C.s7.hints[2]`; Урок 29 — `C.s2.hint3`; Урок 25 — `C.s6.hint3Line`, `hint3`. Свои — `02` раздел 3.

### 3.5 Что затрагивает Урок 38 «Шаблонные строки» (n: 22, одна тема)
**Знает:** склейка строк плюсом (Урок 3–4), `textContent` (Урок 25), функции, `map` и `forEach`, массив объектов.
**Не учили:** шаблонные строки, многострочные строки, `join`, тернарный оператор, `toUpperCase`.
**Ключи 37, годятся дословно:** `wholeArr`, `typo2`, `call`, `parens37`, `UI.calledN`. Остальное — про map.
**Мост дословно** (последний вопрос `C.e2.say.bridge`):
- uz «Qutini to'g'ridan-to'g'ri matn ichiga, pluslarsiz qo'yib bo'lmaydimi?»
- ru «А можно вставить коробку прямо в текст, без плюсов?»
- en “Can we put a box right inside the text, without pluses?”
Концовка — «Bu — keyingi darsning mavzusi!»; у 38 своя.
**`UI.next`** = META 38 без номера: «Shablon stringlar» / «Шаблонные строки» / “Template strings”.
**Payload:** `store.j21Prog` — Урок 38 не читает.
**Правки к черновику 38:** H2 опирается на табло S5 (`h.name + ": " + h.power`); на телефоне обратную кавычку набрать трудно — нужен ряд знаков с `` ` ``, `${`, `}`.

## 4. Движок
`map` — по `01` п. 4.

## 5. Сверки
- H2 ↔ мост Урока 36 — совпадает; META ↔ `UI.next` 36 — совпадает; `UI.next` 37 = META 38 без номера.

## 6. Для исполнителя
- Разборы ошибок — скриптом в node, 30–60 вводов на поле.
- 360×640: таблица + два массива в «Памяти»; S5 и страница; S7 с клавиатурой — поле и кнопка видны.
- `lad.clear()`, `zwOdd`; после образца — `correct: false`.

Открытых вопросов нет.
