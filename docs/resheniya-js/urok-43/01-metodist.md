Методист · Область: Урок 43 JS «Финальный проект» (`lessons/javascript/25-final-proekt.jsx`, n: 25, `final: true`), черновик
Запуск: 07.12.2026 · Версия: черновик v1. Без агентов (решение заказчика 07.12.2026), кратко.

**Опора:** весь курс (42/03 п. 3.5 — что ученик знает); финалы других курсов — CSS 17 (станции по урокам, карта пути `StMap`), HTML 9 (один проект растёт).

**Номера:** Урок 42 — setInterval; **Урок 43** — этот, последний урок курса. Моста дальше нет.

**Число экранов:** 12 — финальный проект, как финалы HTML и CSS длиннее обычных тем; если нужно ровно 10 — объединить станции S3 и S4.

**Итог:** passed — черновик готов, нужны тексты редактора.

## 1. Паспорт
**Ситуация:** мост Урока 42 — всё в одну игру. Игра Коди «Tanga ovi» (Охота за монетами): поле 3×3, монета каждую секунду прыгает в случайную клетку, нажал на монету — очко, 10 секунд, в конце — итог. Коди «потерял» код игры: ученик возвращает его по станциям.
**Загадка (S1):** Коди: «для настоящей игры нужны новые, сложные команды». Разгадка (S12): ни одной новой — каждая строка из пройденных тем.
**Цели:** узнать в настоящей программе темы курса; самому дописать ключевую строку каждой части; найти три поломки на стыке тем; настроить свою игру.
**Не учим нового.** `localStorage` нет (решение заказчика 26.11.2026).

## 2. Дуга (12 экранов)
S1 крючок (готовая игра играет сама → код пропал, загадка) → S2–S8 семь станций (каждая — одна строка игры, игра на странице растёт) → S9 игра целиком (играет ученик) → S10 «Nega ishlamayapti?» (3 раунда) → S11 своя игра (три настройки) → S12 итог курса.

## 3. Код игры (целиком; станции заполняют места ¤)
```
let score = 0;                                   // S2
let time = 10;
const board = document.querySelector("#board");  // S3
for (let i = 0; i < 9; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  board.append(cell);
}
const cells = document.querySelectorAll(".cell");
let coinCell = null;
function moveCoin() {                            // S4, S5
  cells.forEach(clearCoin);
  coinCell = cells[Math.floor(Math.random() * cells.length)];
  coinCell.classList.add("coin");
}
function clearCoin(c) {
  c.classList.remove("coin");
}
function hit(event) {                            // S6, S7
  if (event.target === coinCell) {
    score++;
    scoreEl.textContent = `Ochko: ${score}`;
    moveCoin();
  }
}
board.addEventListener("click", hit);
function tick() {                                // S8
  time--;
  timeEl.textContent = `Vaqt: ${time}`;
  if (time === 0) {
    clearInterval(coinId);
    clearInterval(timeId);
    info.textContent = `O'yin tugadi! ${score} ochko`;
  }
}
const coinId = setInterval(moveCoin, 1000);
const timeId = setInterval(tick, 1000);
```
`event.target` — из Урока 30 (`submit`, объект события). Тексты на странице — по языку урока (`OUT`).
Код длинный: в каждой станции редактор показывает только свою часть (свёрнутые блоки — «…» с подписью части), карта станций `StMap` сверху.

## 4. Карточки экранов

### S1 · HOOK
Первая фраза — вопрос моста Урока 42 дословно. Показ: игра идёт сама, курсор ловит монеты (3–4 очка), «O'yin tugadi!». Затем код «рассыпается» — страница пустая, карта из семи станций. Загадка Коди — п. 1. Выбор ученика: «Kerak — yangi buyruqlar» / «Bilganlarimiz yetadi» (мнение, без проверки; ответ — в S12).
**Журнал:** `hook-opinion`.

### Станции S2–S8 (`StationFill`: одно поле, 1–2 раунда; после успеха часть игры оживает на странице и станция на карте отмечается)
| Экр. | Станция | Поле | Успех | Главные причины |
|---|---|---|---|---|
| S2 | «Ma'lumotlar» (коробки) | R1 `let score = ¤;` · R2 `let time = ¤;` (цель — 10 секунд) | 0 · 10 | `quotedNum` («"0"» — потом ochko «01»), `constLet` (в R2 `const` нельзя — `time--` даст красное; проверка запуском), `cyr` |
| S3 | «Kataklar» (цикл, createElement) | `for (let i = 0; i < ¤; i++)` | 9 клеток | `lte`-подобные по числу клеток (8 / 10), `forever` |
| S4 | «Tasodifiy katak» (Math.random, индекс) | `coinCell = ¤;` | случайный элемент `cells` (5000 прогонов) | `plus1`, `noFloor40`, `byHand40` (9 руками — проверка на скрытом поле 4×4), `idxOnly` |
| S5 | «Tanga» (classList, forEach) | `cells.forEach(¤);` | `clearCoin` — одна монета на поле | `parens` (вызов сразу — красное), `quotedFn`, `twoCoins` (без очистки — монет становится больше: проверка после трёх шагов) |
| S6 | «Bosish» (событие, условие) | `if (¤) {` | `event.target === coinCell` (клик по монете +1, мимо — 0) | `anyClick` (очко за любую клетку), `assign` (одиночное `=`), `never6` (очков нет), `noEvent` (`target` без `event` — красное) |
| S7 | «Ochko» (шаблон) | `scoreEl.textContent = ¤;` | «Ochko: N» шаблоном или плюсом (`UI.plusToo`) | `plainQuotes`, `noDollar`, `textDiff`, `byHand38` |
| S8 | «Vaqt» (setInterval, clearInterval) | R1 `if (time ¤ 0)` · R2 `clearInterval(¤); clearInterval(timeId);` | игра кончается на нуле · монета перестаёт прыгать | `stopEarly`/`stopLate`/`never42`, `fnName`, `assign42` |

Прогон станции — честный движок на странице игры; после S8 — вся игра работает.
**Журнал:** `station-<имя>` с `missesByRound`, `depth`.

### S9 · PLAY «Играем!»
Ученик сам играет 10 секунд (настоящие нажатия, на телефоне — касания). Итог на странице и в журнале. «Ещё раз» — по кнопке. Засчитывается любой результат.
**Журнал:** `play`, `score`.

### S10 · CHECK «Nega ishlamayapti?» (FixLine, 3 раунда, поломки на стыке тем)
- **R1** — `score + 1;` вместо `score++` → нажатия есть, очки 0 (тихо; «Hisob»: значение посчитано и выброшено).
- **R2** — `cells[Math.floor(Math.random() * cells.length) + 1]` → иногда монеты нет (полоса: `undefined`), красное `Cannot read properties of undefined (reading 'classList')`.
- **R3** — нет `clearInterval(coinId)` → время 0, «O'yin tugadi!», а монета прыгает дальше (тихо).
**Журнал:** `fix-final`.

### S11 · TRANSFER «Своя игра» (три поля; чек-лист; образца нет — это настройки)
- ¤1 `let time = ¤;` — от 5 до 30 секунд.
- ¤2 `const coinId = setInterval(moveCoin, ¤);` — от 400 до 1500 мс.
- ¤3 `info.textContent = ¤;` — свой итог шаблоном, обязательно со `${score}`.
Чек-лист: время в пределах · скорость в пределах · в итоге есть очки · игра запускается и кончается.
Причины: вне пределов (`tooShort`, `tooLongT`, `tooFast`, `tooSlow` — с причиной «играть будет невозможно / скучно»), `seconds` (1 вместо 1000), `noScore` (в итоге нет `${score}`), `plainQuotes`, `syntax8`, `other8`.
После — ученик играет в свою игру.
**Журнал:** `own-final`, `artifact: js-game`, `store.j25Prog = { time, speed, end, score }`.

### S12 · FINAL «Итог курса»
Разгадка: каждая строка игры подсвечивается цветом своей темы, плашки тем курса: «qutilar», «shartlar», «funksiyalar», «massivlar va sikllar», «obyektlar», «sahifa», «hodisalar», «massiv buyruqlari», «shablonlar», «tasodif», «taymerlar». Своя игра ученика на странице. Без «следующего урока» и без названий других модулей; финальная фраза — ученик теперь сам может сделать игру.
`onFinished` — один раз, `final: true`.

## 5. Движок
- Вся игра — на уже готовых слоях `tools/jsengine` (dom–dom8, таймеры Уроков 41–42, Math Урока 39): нужны `event.target` у клика по делегированию (`board` → клетка; Урок 27 давал клик по кнопке — проверить всплытие), `classList` у созданных элементов, `querySelectorAll` после `append`.
- Виртуальное время в станциях S8, S10 R3; в S9 и S11 — реальное (ученик играет).
- Вес — следить: страница игры, весь движок и тексты; при нехватке — без полосы «100 marta» (кроме S4).

## 6. Вопросы редактору
1. META «43-dars. Yakuniy loyiha» (= `UI.next` 42); название игры «Tanga ovi».
2. Названия станций.
3. Финальная фраза курса.
