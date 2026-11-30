# Модуль Bootstrap · Практика 7 «Навигация сайта» двумя частями (к уроку 7 «Navbar и Pagination»)

Файлы: `lessons/bootstrap/07p1-navbar-i-pagination.jsx`, `07p2-navbar-i-pagination.jsx` · данные частей `tools/bsp/parts/07-p1.part.jsx`, `07-p2.part.jsx`, конфиг `tools/bsp/parts/07.mjs` · сборка `node tools/bsp/build-parts.mjs 07` · автопроверки `bootstrap-07p1-…qa.mjs`, `bootstrap-07p2-…qa.mjs` (`node tools/bsp/mkqa-parts.mjs 07`).

Сделано 29.11.2026 (заказчик: «нужно теперь и практики разделить»), по образцу практик CSS. Целая практика `07p-navbar-i-pagination.jsx` (`tools/bsp/p07.jsx`) не меняется. Сквозные номера практик — 13 и 14 (как части урока 7). Окно страницы — 800 px, ящик ☰ — `bpUiClick` (работает при верной строке `script`).

**Деление.** Все пять прежних заданий, кроме своей страницы, — про Navbar (часть 1 урока), номера страниц были только в дополнительных задачах. Поэтому часть 1 — прежние т1–т4 с новыми дополнительными задачами про Navbar, часть 2 — три новых задания про Pagination и прежняя своя страница (в ней и Navbar, и номера).

## Часть 1 · «Практика 13. Навигация сайта: строка меню» (uz: «13-amaliyot. Sayt menyusi: Navbar satri», en: «Practice 13. Site navigation: the menu bar»)

Вкладки: Цвет, Ссылки, Navbar, Починка. Крючок: тёмный Navbar и новость (номеров нет); после «Обновить» у Navbar нет слов.

| # | Слайд | Что делает ученик | Ответ | Доп. задача |
|---|---|---|---|---|
| 1 | хук | «Обновить» — слова меню пропали | — | — |
| 2 | т1 Цвет (прежнее) | рамка в `data-bs-theme` | `light` → `dark` | `nav-link` → `navbar-brand` у названия |
| 3 | т2 Ссылки (прежнее) | пустой class третьей ссылки | `nav-link` (ветка: `nav-item` — слово для li) | **новая:** `active` у первой ссылки |
| 4 | т3 Navbar (прежнее) | пример Navbar с сайта: копировать, вставить, своё название и ссылки | без Navbar / Link / Disabled, ☰ находит ящик | **новая:** `bg-1` → `bg-primary` (Color schemes) |
| 5 | т4 Починка (прежнее) | две поломки | `navbar-expand-lg` → `md:navbar-expand`, `menyu` → `#menyu` | **новая:** `data-bs-dismiss="modal"` → `drawer` |
| 6 | вывод E1 | страница т4, плашки: navbar · brand · nav-link, dark · active, md:navbar-expand, data-bs-target; интрига — «как листать новости» | — | — |

Карточка сайта части 1 — только Navbar и Color schemes (Pagination убран); у т4 — слова Navbar и Drawer.

## Часть 2 · «Практика 14. Навигация сайта: номера страниц» (uz: «14-amaliyot. Sayt menyusi: sahifa raqamlari», en: «Practice 14. Site navigation: page numbers»)

Вкладки: Номера, Посередине, Pagination, Мой сайт. Крючок: Коди уверен, что «ничего не сломается»; меню цело, у номеров пропали слова.

| # | Слайд | Что делает ученик | Ответ | Доп. задача |
|---|---|---|---|---|
| 1 | хук | «Обновить» — номера стали списком | — | — |
| 2 | т1 Номера (**новое**) | пустой class у `ul` (рамка) | `pagination` | `active` у li номера 2 (рамка) |
| 3 | т2 Посередине (**новое**) | рамка; слова раздела Alignment на карточке сайта | `justify-content-start` → `justify-content-center` | `justify-content-end` |
| 4 | т3 Pagination (**новое**) | пример Pagination с сайта: копировать, свои слова вместо Previous / Next (uz, ru), `active` у li первой страницы | ветки: нет номеров; слова сайта; `active` у `a` → перенести к `li` | номера посередине `justify-content-center` |
| 5 | т4 Мой сайт (прежнее т5) | своя страница: Navbar, номера с `active`, строка `script` с сайта; четыре условия под окном | как в целой практике | — |
| 6 | вывод Fin | все вкладки, своя страница; плашки: pagination · page-item · page-link, active · center, navbar, «с сайта: копия и подгонка»; дальше — «Формы» | — | — |

Подсказки третьей ступени и разборы у заданий разные (рамка, сверка строчками, «active — у li, не у a», порядок пяти строк). Коди ошибается в крючке части 2 и в т4 части 1, не подряд.
