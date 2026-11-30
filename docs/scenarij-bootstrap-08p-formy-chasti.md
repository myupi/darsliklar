# Модуль Bootstrap · Практика 8 «Анкета записи» двумя частями (к уроку 8 «Формы»)

Файлы: `lessons/bootstrap/08p1-formy.jsx`, `08p2-formy.jsx` · данные частей `tools/bsp/parts/08-p1.part.jsx`, `08-p2.part.jsx`, конфиг `tools/bsp/parts/08.mjs` · сборка `node tools/bsp/build-parts.mjs 08` · автопроверки `bootstrap-08p1-formy.qa.mjs`, `bootstrap-08p2-formy.qa.mjs` (`node tools/bsp/mkqa-parts.mjs 08`).

Сделано 29.11.2026, по образцу практик CSS. Целая практика `08p-formy.jsx` (`tools/bsp/p08.jsx`) не меняется. Сквозные номера практик — 15 и 16. Окно страницы — 480 px.

**Деление.** Часть 1 урока — `form-control` и `form-label` (поля, textarea, select); часть 2 — check, radio, switch и кнопка. Прежние т1–т2 — в часть 1, прежние т3–т5 — в часть 2; новые: два в части 1, одно в части 2.

## Часть 1 · «Практика 15. Анкета записи: поля и подписи» (uz: «15-amaliyot. Ro'yxat formasi: maydonlar va yozuvlar», en: «Practice 15. The sign-up form: fields and labels»)

Вкладки: Имя, Комментарий, Почта, Родителям. Крючок: подписи и поля (имя, комментарий, группа) без галочки и кнопки.

| # | Слайд | Что делает ученик | Ответ | Доп. задача |
|---|---|---|---|---|
| 1 | хук | «Обновить» — поля сжались | — | — |
| 2 | т1 Имя (прежнее) | рамка в class у label | `form-control` → `form-label` | подпись телефона |
| 3 | т2 Комментарий (прежнее) | пустой class у textarea | `form-control` (ветка: `form-label`) | у select — `form-control` |
| 4 | т3 Почта (**новое**) | пример Form control с сайта: копировать, вставить, своя подпись вместо Email address | `label.form-label mb-2` + `input.form-control`, своя подпись | ещё пара «подпись + поле телефона» |
| 5 | т4 Родителям (**новое**) | анкета: шесть пустых class — три label и input, textarea, select | `form-label` ×3, `form-control` ×3 (ветки: подпись, поле, select) | опечатка `form-contol` → `form-control` |
| 6 | вывод E1 | анкета т4; плашки: form-label, form-control (input, textarea, select), «с сайта: Form control»; дальше — галочка и кнопка | — | — |

## Часть 2 · «Практика 16. Анкета записи: галочка, кружок и переключатель» (uz: «16-amaliyot. Ro'yxat formasi: galochka, tanlov va yoqib-o'chirgich», en: «Practice 16. The sign-up form: checkbox, radio and switch»)

Вкладки: Согласие, Новости, Группа, Моя анкета. Крючок: Коди уверен, что «ничего не сломается»; поле имени цело, у галочки, переключателя и кнопки пропали слова.

| # | Слайд | Что делает ученик | Ответ | Доп. задача |
|---|---|---|---|---|
| 1 | хук | «Обновить» | — | — |
| 2 | т1 Согласие (**новое**) | пустой class у галочки (рамка), слова Checkbox · Radio на карточке сайта | `check` (ветка: `radio` — для кружка) | `form-field` у обёртки div |
| 3 | т2 Новости (прежнее т3) | Switch с сайта, своя подпись | как в целой практике | Checkbox с сайта |
| 4 | т3 Группа (прежнее т4) | имена версии 5 | `form-select` → `form-control`, `form-check` → `form-field`, `form-check-input` → `check` | кружок: `form-check-input` → `radio` |
| 5 | т4 Моя анкета (прежнее т5) | своя анкета, четыре условия | как в целой практике | — |
| 6 | вывод Fin | плашки: check · radio · switch, form-field, form-control · form-label, Forms без старых имён; дальше — «Карусель» | — | — |

Прежние задания в части 2 переименованы (t3→t2, t4→t3, t5→t4): их цели читают фразы по старым ключам `C.t3/C.t4/C.t5`, поэтому в файле части 2 цели обёрнуты — на время проверки старый ключ указывает на тексты нового задания.
