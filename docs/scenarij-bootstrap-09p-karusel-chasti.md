# Практика 9 «Выставка роботов» двумя частями (29.11.2026)

Целая практика — `lessons/bootstrap/09p-karusel.jsx` (`tools/bsp/p09.jsx`, сценарий `docs/scenarij-bootstrap-09p-karusel.md`) не меняется.
Части — `tools/bsp/parts/09.mjs`, `09-p1.part.jsx`, `09-p2.part.jsx`; сборка `node tools/bsp/build-parts.mjs 09` →
`lessons/bootstrap/09p1-karusel.jsx`, `09p2-karusel.jsx`; автопроверки `node tools/bsp/mkqa-parts.mjs 09` →
`tools/qa/lesson-team/scenarios/bootstrap-09p1|p2-karusel.qa.mjs`. Окно страницы — 480 px; карусель работает только при верной строке `script`.

Каждая часть: хук → 4 задания → вывод (6 слайдов), карта из четырёх вкладок.

## Часть 1 — практика 17 «Robotlar ko'rgazmasi: slaydlar va tugmalar» / «Выставка роботов: слайды и кнопки» / «The robot show: slides and buttons»

К уроку 17 «Карусель: слайды и кнопки». Хук — прежний, но карусель без точек; «Yangilash» стирает слова карусели.

| № | Вкладка | Задание | Ответ | Дополнительная |
|---|---|---|---|---|
| т1 (прежнее т1) | Tugmalar | правая кнопка листает назад | `data-bs-slide="prev"` → `next` (рамка) | левая кнопка: `next` → `prev` |
| т2 (прежнее т2) | Slaydlar | пустой class у обёртки слайдов | `carousel-inner` (рамка) | `carousel-item` у второго слайда |
| т3 (прежнее т3) | Ko'rgazma | карусель с сайта (Bottom controls): копировать, вставить, свои файлы вместо `...` | `slayd1.jpg`, `slayd2.jpg`, `slayd3.jpg` | начать с третьего фото: `active` у слайда с `slayd3.jpg` |
| т4 **НОВОЕ** | Mukofotlar | кнопки Bottom controls с карточки сайта; в скопированном `data-bs-target="#carouselStackedBottom"` — чужая карусель | обеим кнопкам `data-bs-target="#korgazma"` | другая карусель `id="mukofot"` → `#mukofot` |

Вывод E1 — страница наград (т4), роли: carousel · inner · item, active, data-bs-slide · data-bs-target, id своей карусели; «Следующая практика: точки, автопрокрутка и плавная смена».

## Часть 2 — практика 18 «Robotlar ko'rgazmasi: nuqtalar, avtomat va silliq o'tish» / «Выставка роботов: точки, автопрокрутка и плавная смена» / «The robot show: dots, autoplay and fade»

К уроку 18. Хук — второе «обновление»: Коди уверен, что ничего не сломается; карусель на месте (её чинил ученик), но точки — пустые кнопочки, автопрокрутки и fade нет.

| № | Вкладка | Задание | Ответ | Дополнительная |
|---|---|---|---|---|
| т1 **НОВОЕ** | Nuqtalar | первая точка открывает второе фото | `data-bs-slide-to="1"` → `0` (рамка) | третья точка `3` → `2` |
| т2 **НОВОЕ** | G'oliblar | плавная смена; слово — с карточки сайта (Crossfade) | class `carousel` → `carousel carousel-fade` (рамка) | `data-bs-interval="3"` → `3000` у трёх слайдов (миллисекунды) |
| т3 (прежнее т4) | Avtomat | код из старого учебника | `data-bs-ride` → `data-bs-autoplay="true"`, `data-bs-target="korgazma"` → `#korgazma` | `carousel-control-prev/next` → `btn-icon btn-sm` |
| т4 (прежнее т5) | Mening albomim | свой альбом, пять условий | `carousel slide`, `carousel-inner`, один `active`, **`data-bs-autoplay="true"` (новое условие)**, `data-bs-target="#albom"`, строка `script` с сайта | — |

Вывод — прежний Fin (4 вкладки), роли: data-bs-slide-to с нуля, autoplay · interval, carousel-fade, data-bs-ride — старое имя; дальше — «Menu: выпадающее меню».
