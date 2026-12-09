Методист · Область: Урок 39 JS «Случайные числа: Math.random и Math.floor» (`lessons/javascript/23q1-sluchajnye-znacheniya.jsx`, n: 23, часть 1), шаг 3 «В0» — подтверждение
Запуск: 07.12.2026 · Версия: подтверждение к `01-metodist.md` (v1) и `02-redaktor.md` (правки A–D). Без агентов, кратко.

**Главенство:** это подтверждение > `02` раздел 5 > раздел 4 > раздел 3 > `01`.

**Итог:** passed — можно собирать.

## 1. Правки A–D — все приняты

| Правка | Решение | Довод |
|---|---|---|
| A — H2: «Bunga tayyor buyruq bor — Math.random.», конец «Siz qanday son kutyapsiz?» | принято | Не повторяет 32–38; предсказание Коди звучит в `say[0]`. |
| B — «bir hech qachon chiqmaydi» в речи, «hech chiqmadi» — на полосе | принято | 100 прогонов — наблюдение, правило — в речи. |
| C — «Gerb» / «Raqam» | принято | — |
| D — концовка моста E1, `UI.next` Урока 40 | принято | Не повторяет 31–38; RU = `_course.js`. |

Вторая ступень S3 R2 — вопрос («какая команда в показе отбрасывала дробную часть?»), не подсказка-слово: исправлено в `02` разделе 3.

## 2. Порядок причин
- **S3 R1:** успех → `empty` → `CYR_JS` → `whole39` → запуск: `nan` → `constOut` → `fraction` → `zeroIn` → `short` → `over` → `other`.
- **S3 R2:** успех → `empty` → `CYR_JS` → запуск: `caseF39` → `noMethod39` → `notMath` (дробные) → `over` → `short` → `other`.
- **S3 R3, S7:** `empty` → `CYR_JS` → запуск: `caseF39` / `mathCase` → `syntax8` → `nan` → `constOut` → `fraction` → `zeroIn` → `short` → `over` → (S7) `cardMax` → `other`.
- **S5:** по месту.
- Проверка диапазона — 5000 прогонов на скрытых зёрнах: целые, min, max, все значения (для 1…100 — не обязательно все).

## 3. Ключи
Ссылкой: Урок 38 — `notDef`; Урок 27 — `syntax8`, `name27`, `other8`, клики `clickSeries`; Урок 28 — `hintLit`, `C.s7.hints[2]`; Урок 29 — `C.s2.hint3`; Урок 25 — `C.s6.hint3Line`, `hint3`; E1 — оболочка вывода части (как E1 Урока 35). Свои — `02` раздел 3.

### 3.5 Что затрагивает Урок 40 «Мини-игры со случайностью» (n: 23, часть 2)
**Знает:** `Math.random()`, `Math.floor`, `* N`, `+ 1`; полоса «100 marta»; монетка `Math.random() < 0.5`; массивы, `length`, индексы с нуля; клик; шаблоны; `if`/`else if`.
**Не учили:** случайный элемент массива, случайный цвет, `Math.round`/`ceil`, перемешивание.
**Ключи 39, годятся дословно:** `caseF39`, `mathCase`, `nan`, `constOut`, `fraction`, `UI.rolls`, `UI.minMax`, `UI.never`, `UI.fracs`, `UI.always`, `OUT.heads`/`tails`. Не годятся — про кубик и сундук (`short`, `over`, `zeroIn`, `cardMax` — в тексте «kubik»).
**Мост дословно** (последний вопрос `C.e1.say.bridge`):
- uz «Son emas, rang yoki qahramonni tasodifan tanlab bo'ladimi?»
- ru «А можно случайно выбрать не число, а цвет или героя?»
- en “Can we randomly pick not a number, but a color or a hero?”
Концовка — «Buni keyingi darsda o'ynab ko'ramiz!»; у 40 своя.
**`UI.next`** Урока 39 = META 40 без номера: «Tasodif bilan mini-o'yinlar» / «Мини-игры со случайностью» / “Mini-games with randomness”.
**Payload:** `store.j23Prog` — Урок 40 не читает.
**Правки к черновику 40:** главная формула — `arr[Math.floor(Math.random() * arr.length)]`: опереться на `+ 1` Урока 39 — у индекса `+ 1` не нужен (индексы с нуля), это главное затруднение; загадка — «нужен `+ 1`, как у кубика».

## 4. Движок
По `01` п. 4: зерно, `Math.random`/`floor`, ошибки Chrome, прогон строки N раз.

## 5. Сверки
H2 ↔ мост 38 — совпадает; META ↔ `UI.next` 38 — совпадает; `UI.next` 39 = META 40 без номера.

## 6. Для исполнителя
- Разборы — скриптом в node, 30–60 вводов на поле; каждая причина проверена на нескольких зёрнах (не врёт из-за случайности).
- 360×640: полоса «100 marta» помещается над консолью; S7 с клавиатурой — поле, ряд знаков и кнопка видны.
- `lad.clear()`, `zwOdd`; после образца — `correct: false`.

Открытых вопросов нет.
