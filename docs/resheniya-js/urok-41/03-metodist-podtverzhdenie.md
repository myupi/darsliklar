Методист · Область: Урок 41 JS «Таймер setTimeout» (`lessons/javascript/24q1-tajmery.jsx`, n: 24, часть 1), шаг 3 «В0» — подтверждение
Запуск: 07.12.2026 · Версия: подтверждение к `01-metodist.md` (v1) и `02-redaktor.md` (правки A–D). Без агентов, кратко.

**Главенство:** это подтверждение > `02` раздел 5 > раздел 4 > раздел 3 > `01`.

**Итог:** passed — можно собирать.

## 1. Правки A–D — все приняты
| Правка | Решение | Довод |
|---|---|---|
| A — H2: «setTimeout funksiyani keyinroq ishga tushiradi.», конец «Konsolda qaysi tartibda chiqadi?» | принято | Не повторяет 32–40. |
| B — `quotedFn` | принято | Правдив в нашем движке: строку-код не выполняем. |
| C — `UI.numToo` | принято | `"2000"` в Chrome работает; засчитываем с плашкой. |
| D — концовка «Buni keyingi darsda sanab ko'ramiz!», `UI.next` Урока 42 | принято | Не повторяет 31–40. |

## 2. Порядок причин
- **S3 R1:** успех (число 2000; `"2000"` — с `UI.numToo`; `2 * 1000` — тоже) → `empty` → `CYR_JS` → `unit` → запуск: `seconds` (< 100 мс) → `tooLong` → `wrongTime` → `other`.
- **S3 R2:** успех → `empty` → `CYR_JS` → `quotedFn` → `parens41` → запуск: `notDef` → `caseFn` → `other`.
- **S3 R3, S7:** `empty` → `CYR_JS` → запуск: `caseST` → `notDef7` → `syntax8` → `parens41` → `swap` → `noTime` → `seconds` → `wrongTime` → (S7) `noLater` → `other8`.
- Проверка — по трассе с метками времени: вызов нужной функции один раз в нужный момент.

## 3. Ключи
Ссылкой: Урок 40 — `call`, `typo2`; Урок 39 — `OUT.chest`, случайный приз; Урок 38 — `notDef`, `notDef7`; Урок 35 — `caseFn`; Урок 27 — `syntax8`, `other8`, клики, `UI.codeDone` по образцу «Kod tugadi · sahifa kutyapti»; Урок 28 — `hintLit`, `C.s7.hints[2]`; Урок 29 — `C.s2.hint3`; Урок 25 — `C.s6.hint3Line`, `hint3`; E1 — оболочка вывода части.

### 3.5 Что затрагивает Урок 42 «setInterval и обратный отсчёт» (n: 24, часть 2)
**Знает:** `setTimeout(имя, мс)`, миллисекунды, «код не ждёт», полоса «Vaqt», «Taymerlar»; функция по имени без скобок; `if`; `n--`; `textContent`; шаблоны.
**Не учили:** `setInterval`, `clearInterval`, номер таймера (id), `clearTimeout`.
**Ключи 41, годятся дословно:** `UI.time`, `UI.timers`, `UI.waiting`, `UI.fired`, `UI.noFn`, `UI.codeDone`, `UI.numToo`, `parens41`, `quotedFn`, `seconds`, `unit`, `swap`, `caseST` (в тексте нет имени команды). Не годятся — про сундук и подсказку (`noLater`, `wrongTime` — «maslahat»).
**Мост дословно** (последний вопрос `C.e1.say.bridge`):
- uz «Bir marta emas, har soniyada takrorlansa-chi — masalan, o'n, to'qqiz, sakkiz…?»
- ru «А если повторять не один раз, а каждую секунду — например, десять, девять, восемь…?»
- en “What if it repeats every second instead of once, like ten, nine, eight…?”
Концовка — «Buni keyingi darsda sanab ko'ramiz!»; у 42 своя.
**`UI.next`** Урока 41 = META 42 без номера: «setInterval va teskari sanoq» / «setInterval и обратный отсчёт» / “setInterval and the countdown”.
**Payload:** `store.j24Prog` — Урок 42 не читает.
**Правки к черновику 42:** загадка — «setInterval сам остановится на нуле»; бесконечный интервал показывать сжато (как бесконечный цикл Урока 19); `clearInterval` берёт номер таймера, а не имя функции.

## 4. Движок
По `01` п. 4.

## 5. Сверки
H2 ↔ мост 40 — совпадает; META ↔ `UI.next` 40 — совпадает; `UI.next` 41 = META 42 без номера.

## 6. Для исполнителя
- Разборы — скриптом в node, 30–60 вводов на поле.
- Показ без речи — не дольше ~6 с (таймеры до 3 с).
- 360×640: полоса «Vaqt» и консоль помещаются; S7 с клавиатурой — поля и кнопка видны.
- `lad.clear()`, `zwOdd`; после образца — `correct: false`.

Открытых вопросов нет.
