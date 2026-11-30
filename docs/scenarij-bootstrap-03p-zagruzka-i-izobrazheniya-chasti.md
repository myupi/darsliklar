# Практика 3 модуля Bootstrap «Galereya» — двумя частями (29.11.2026)

Целая практика — `lessons/bootstrap/03p-zagruzka-i-izobrazheniya.jsx` (`tools/bsp/p03.jsx`, сценарий
`docs/scenarij-bootstrap-03p-zagruzka-i-izobrazheniya.md`) — не меняется. Части собирает `node tools/bsp/build-parts.mjs 03`
(конфиг `tools/bsp/parts/03.mjs`, код частей `03-p1.part.jsx`, `03-p2.part.jsx`) → `lessons/bootstrap/03p1-…`, `03p2-…`;
автопроверки — `node tools/bsp/mkqa-parts.mjs 03` → `tools/qa/lesson-team/scenarios/bootstrap-03p1|p2-zagruzka-i-izobrazheniya.qa.mjs`.
Страница — в окне телефона 360 px, как в уроке 3. Разрез — по частям урока 3 (`tools/qism/conf-bootstrap/03.mjs`).

## Часть 1 — «5-amaliyot. Galereya: img-fluid va yumaloq burchaklar» / «Практика 5. Галерея: img-fluid и круглые углы»

| № | Слайд | Задание | Ответ |
|---|---|---|---|
| 1 | Хук (прежний) | «Yangilash» — у фото пропали классы; тексты — на 4 страницы | касание |
| 2 | Murabbiy (прежнее т1) | рамка: `rounded` → | `rounded-circle`; доп.: `rounded-pill` у фото команды |
| 3 | Jamoa (прежнее т2) | рамка в пустом class | `img-fluid`; доп.: то же у фото робота |
| 4 | Robotlar (**новое**) | пример Images с сайта (`<img src="..." class="img-fluid" alt="...">`): копировать → «Qo'yish» → `src` = `robot.jpg`, добавить угол | `<img src="robot.jpg" class="img-fluid rounded" alt="Robot">`; причины: нет фото, в src три точки, нет файла, нет img-fluid, острые углы; доп.: фото тренера кругом (`murabbiy.jpg`, `img-fluid rounded-circle`) |
| 5 | Albom (**новое**, проверка) | два пустых class: команда помещается и со скруглёнными углами, тренер — круг | `img-fluid rounded` и `rounded-circle`; `rounded-pill` у тренера — своя причина; доп.: фото робота `img-fluid rounded-pill` |
| 6 | Вывод E1 | альбом ученика (т4), 4 умения, «Следующая практика: spinner и placeholder» | — |

## Часть 2 — «6-amaliyot. Galereya: spinner va placeholder» / «Практика 6. Галерея: spinner и placeholder»

| № | Слайд | Задание | Ответ |
|---|---|---|---|
| 1 | Хук (**новый**) | страница соревнования: фото на месте, после «Yangilash» у спиннера и полоски нет class — страница пустая | касание |
| 2 | Musobaqa (**новое**) | рамка в готовом спиннере: вид кольца → пульсирующая точка | `spinner-border` → `spinner-grow`; доп.: рамка `fg-warning` → `fg-danger` |
| 3 | Yuklanish (прежнее т3) | спиннер с сайта, зелёный | `spinner-border fg-success`, `role="status"`; доп.: красный `spinner-grow` |
| 4 | Yangiliklar (прежнее т4) | `img-responsive` → `img-fluid`, заглушка без ширины → `col-6` | доп.: `img-circle` → `rounded-circle` |
| 5 | Mening sahifam (прежнее т5) | своя страница: фото, спиннер, заглушка | 4 условия «готово» |
| 6 | Вывод Fin (прежний) | своя страница, 4 умения, следующий урок «Flex» | — |

Третьи ступени подсказки и связки прежних заданий переписаны под части (у каждого задания своя рамка ступени 3).
