# Практика 4 модуля Bootstrap «Hammasi qatorda» — двумя частями (29.11.2026)

Целая практика — `lessons/bootstrap/04p-flex.jsx` (`tools/bsp/p04.jsx`, сценарий `docs/scenarij-bootstrap-04p-flex.md`) —
не меняется. Части собирает `node tools/bsp/build-parts.mjs 04` (конфиг `tools/bsp/parts/04.mjs`, код частей `04-p1.part.jsx`,
`04-p2.part.jsx`) → `lessons/bootstrap/04p1-flex.jsx`, `04p2-flex.jsx`; автопроверки — `node tools/bsp/mkqa-parts.mjs 04` →
`tools/qa/lesson-team/scenarios/bootstrap-04p1|p2-flex.qa.mjs`. Разрез — по частям урока 4 (`tools/qism/conf-bootstrap/04.mjs`).

## Часть 1 — «7-amaliyot. Hammasi qatorda: d-flex, justify-content va align-items» / «Практика 7. Всё в ряд: d-flex, justify-content и align-items»

| № | Слайд | Задание | Ответ |
|---|---|---|---|
| 1 | Хук (**свой**) | шапка (логотип, название, кнопка) и новость с картинкой в ряд — без gap; после «Yangilash» всё столбиком | касание |
| 2 | Shapka (прежнее т1) | рамка: главная ось | `justify-content-start` → `justify-content-between`; доп.: меню `justify-content-end` |
| 3 | Yangilik (**новое**) | рамка: заголовок новости посередине высоты картинки (слова сайта Align items) | `align-items-start` → `align-items-center`; `end` — своя причина; доп.: `align-items-end` |
| 4 | Menyu (прежнее т3) | пример Justify content с сайта: по центру, свои пункты | `d-flex justify-content-center gap-3` + Bosh sahifa, Jadval, Aloqa |
| 5 | Afisha (**новое**, проверка) | пустой class высокого жёлтого блока: робот в самом центре | `d-flex justify-content-center align-items-center`; причины по порядку: нет d-flex, нет центра слева направо, нет центра сверху вниз; доп.: правый нижний угол `justify-content-end align-items-end` |
| 6 | Вывод E1 | афиша ученика (т4), 4 умения, «Следующая практика: gap и flex-wrap» | — |

## Часть 2 — «8-amaliyot. Hammasi qatorda: gap va flex-wrap» / «Практика 8. Всё в ряд: gap и flex-wrap»

| № | Слайд | Задание | Ответ |
|---|---|---|---|
| 1 | Хук (**новый**, телефон 360) | шапка на месте; после «Yangilash» у роботов остался только d-flex — слиплись, третий вылез за экран | касание |
| 2 | Robotlar (прежнее т2) | пустой class | `d-flex gap-5`; доп.: коробки с именами `d-flex gap-3` |
| 3 | Telefon (**новое**, 360) | рамка: третий робот не влез (слова сайта Flex → Wrap) | `flex-nowrap` → `flex-wrap`; доп.: рамка `gap-1` → `gap-9` (номер от 7) |
| 4 | Aloqa (прежнее т4) | две ошибки урока | `justify-content-space-between` → `justify-content-between`, `gap-16` → `gap-5`; доп.: `align-items-middle` → `align-items-center` |
| 5 | Mening sahifam (прежнее т5) | своя страница на телефоне | 4 условия «готово» |
| 6 | Вывод Fin (прежний) | своя страница, 4 умения, следующий урок «Карточки» | — |

Третьи ступени подсказки и связки прежних заданий переписаны под части; в узбекских текстах прежнего т4 исправлены аффиксы
при английских словах («CSS qoidalarini eslab», «gap so'zidagi son», «gap so'ziga»).
