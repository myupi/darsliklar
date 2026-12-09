Методист · Область: Урок 40 JS «Мини-игры со случайностью» (`lessons/javascript/23q2-sluchajnye-znacheniya.jsx`, n: 23, часть 2), шаг 3 «В0» — подтверждение
Запуск: 07.12.2026 · Версия: подтверждение к `01-metodist.md` (v1) и `02-redaktor.md` (правки A–C). Без агентов, кратко.

**Главенство:** это подтверждение > `02` раздел 5 > раздел 4 > раздел 3 > `01`.

**Итог:** passed — можно собирать.

## 1. Правки A–C — все приняты
| Правка | Решение | Довод |
|---|---|---|
| A — H2: «Kubikdagi formulani massivga moslab ko'rdim…», конец «Konsolda kimlar chiqishi mumkin?» | принято | Загадка из 39/03 п. 3.5 («нужен + 1»); не повторяет 32–39. |
| B — «Победа твоя!» | принято | RU на «ты» без рода. |
| C — концовка «Keyingi dars — vaqt haqida!», `UI.next` Урока 41 | принято | Не повторяет 31–39; RU = `_course.js`. |

## 2. Порядок причин
- **S3 R1:** успех → `empty` → `CYR_JS` → `whole40` → запуск: `noArr40` → `call` → `typo2`; без ошибки — `undefIn` → `short40` → скрытый `byHand40` → `other`.
- **S3 R2:** успех → `empty` → `CYR_JS` → запуск: `caseF39` / `mathCase` → `nan` → `idxOnly` → `noFloor40` → `plus1` → `short40` → скрытый `byHand40` → `other`.
- **S3 R3:** успех → `empty` → `CYR_JS` → `quoted40` → запуск: `idxOnly` → `constOut` → `noFloor40` → `plus1` → `other`.
- **S5:** по месту. **S7:** по `01`.
- Все проверки — 5000 прогонов на скрытых зёрнах; `constOut` — только если за 5000 прогонов одно значение.

## 3. Ключи
Ссылкой: Урок 39 — `caseF39`, `mathCase`, `nan`, `constOut`, `UI.rolls`, `minMax`, `never`, `fracs`, `always`, `OUT.heads`/`tails`; Урок 38 — `notDef7`; Урок 37 — `OUT.heroes`, `call`, `typo2`; Урок 27 — `syntax8`, `other8`, клики; Урок 28 — `hintLit`, `C.e2.eyebrow`, `C.s7.hints[2]`; Урок 29 — `C.s2.hint3`; Урок 25 — `C.s6.hint3Line`, `hint3`.

### 3.5 Что затрагивает Урок 41 «Таймер setTimeout» (n: 24, часть 1)
**Знает:** функции и передача по имени без скобок (Уроки 27, 34–37: со скобками функция вызывается сразу), клик, `textContent`, `classList`, шаблоны, случайный выбор.
**Не учили:** `setTimeout`, миллисекунды, порядок «код не ждёт», `clearTimeout`, `setInterval` (Урок 42).
**Ключи 40, годятся дословно:** `caseF39`, `mathCase`, `nan`, `constOut`, `call`, `typo2`. Остальное — про индексы.
**Мост дословно** (последний вопрос `C.e2.say.bridge`):
- uz «Kompyuter kutishni biladimi?»
- ru «Умеет ли компьютер ждать?»
- en “Can the computer wait?”
Концовка — «Keyingi dars — vaqt haqida!»; у 41 своя.
**`UI.next`** Урока 40 = META 41 без номера: «Taymer: setTimeout» / «Таймер setTimeout» / “The setTimeout timer”.
**Payload:** `store.j23bProg` — Урок 41 не читает.
**Правки к черновику 41:** сундук «через три секунды» из моста — в сюжете; загадка — «программа ждёт три секунды и идёт дальше» (на деле код не ждёт); функция без скобок — как в `addEventListener`.

## 4. Движок
По `01` п. 4.

## 5. Сверки
H2 ↔ мост 39 — совпадает; META ↔ `UI.next` 39 — совпадает; `UI.next` 40 = META 41 без номера.

## 6. Для исполнителя
- Разборы — скриптом в node, 30–60 вводов на поле, каждая причина — на нескольких зёрнах.
- 360×640: полоса по именам и цветам помещается; S3 R3 — окно страницы видно над полем.
- `lad.clear()`, `zwOdd`; после образца — `correct: false`.

Открытых вопросов нет.
