# Практика 10 «Страница турнира» двумя частями (29.11.2026)

Целая практика — `lessons/bootstrap/10p-menu-i-dialog.jsx` (`tools/bsp/p10.jsx`, сценарий `docs/scenarij-bootstrap-10p-menu-i-dialog.md`) не меняется.
Части — `tools/bsp/parts/10.mjs`, `10-p1.part.jsx`, `10-p2.part.jsx`; сборка `node tools/bsp/build-parts.mjs 10` →
`lessons/bootstrap/10p1-menu-i-dialog.jsx`, `10p2-menu-i-dialog.jsx`; автопроверки `node tools/bsp/mkqa-parts.mjs 10`. Окно страницы — 480 px;
меню и окно работают только при верной строке `script` (`bpUiClick`).

Каждая часть: хук → 4 задания → вывод (6 слайдов), карта из четырёх вкладок.

## Часть 1 — практика 19 «Musobaqa sahifasi: ochiladigan menyu» / «Страница турнира: выпадающее меню» / «The contest page: a dropdown menu»

К уроку 19 «Menu: выпадающее меню». Окна в части 1 нет: хук и страницы заданий — только с меню.

| № | Вкладка | Задание | Ответ | Дополнительная |
|---|---|---|---|---|
| т1 (прежнее т1, переделано) | Menyu | Коди написал слово кнопки по-узбекски (вместо прежнего «dialog» — окно ещё не пройдено) | `data-bs-toggle="menyu"` → `menu` (рамка) | `Menu` с большой буквы → `menu` |
| т2 (прежнее т2) | Bo'limlar | пустой class у списка | `menu` (рамка) | `menu-item` у второго пункта |
| т3 **НОВОЕ** | Kun tartibi | меню с сайта (Components → Menu): копировать, вставить, подогнать | на кнопке «Bo'limlar» вместо Toggle menu, пункты Qoidalar / Jadval / G'oliblar вместо Menu item | четвёртый пункт `menu-item` |
| т4 **НОВОЕ** | Guruhlar | меню открыто на месте (`menu show position-static`, как в уроке); две группы — заголовки h6 без class; слово — с карточки сайта (Headers) | `class="menu-header"` у обоих h6 | черта `<hr class="menu-divider">` между группами |

Вывод E1 — страница групп (т4), роли: data-bs-toggle: menu, menu · menu-item, menu-header · menu-divider, с сайта: копия и подгонка; «Следующая практика: окно на странице».

## Часть 2 — практика 20 «Musobaqa sahifasi: sahifadagi oyna» / «Страница турнира: окно на странице» / «The contest page: a window on the page»

К уроку 20 «Dialog: окно на странице». Хук — второе «обновление»: меню работает (его чинил ученик), у кнопки «Yozilish» и окна пропали слова; в «done» — загадка урока (окну не нужна отдельная страница).

| № | Вкладка | Задание | Ответ | Дополнительная |
|---|---|---|---|---|
| т1 **НОВОЕ** | Yozilish | кнопку окна скопировали с кнопки меню | `data-bs-toggle="menu"` → `dialog` (рамка) | пустой class у `<dialog>` → `dialog` |
| т2 (прежнее т3) | Oyna | окно с сайта (Components → Dialog), свой заголовок и текст | заголовок и текст о турнире вместо Dialog title и английского текста | вместо Save changes своя надпись («Yuborish») |
| т3 (прежнее т4) | Tuzatish | код из старого учебника | `dropdown` → `menu`, `data-bs-target="yozilish"` → `#yozilish` | `dropdown-item` → `menu-item` |
| т4 (прежнее т5) | Mening sahifam | своя страница, четыре условия | меню (`data-bs-toggle="menu"`, `menu`), свой текст окна, `data-bs-target="#xabar"`, строка `script` с сайта | — |

Вывод — прежний Fin (4 вкладки), роли: dialog — спрятанное окно, data-bs-target: #id, header · body · footer, script без старых имён; дальше — «Финальный проект».
