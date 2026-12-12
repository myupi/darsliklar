Методист + редактор узбекского · Область: Урок 6 «Спасаем испорченный файл: restore», шаг 3 «В0» — общее решение
Запуск: 11.12.2026 · Без агентов. **Главенство:** решение > `02` раздел 3 > `02` разделы 1–2 > `01`. **Итог:** passed — можно собирать.

## 1. Правки A–C — приняты.

## 2. Решения
1. **Термин «branch»** в мосту и в UI.next — по-английски (как в Уроках 7–14); «на ветке» — «… ustida».
2. UI.next: «Branch: switch -c va switch main» / «Ветки: switch -c и switch main» / “Branches: switch -c and switch main”.
3. `git checkout -- файл` засчитывается с пометкой `oldWay` («старое имя, сейчас — restore»); `git reset` — не засчитывается (`reset`: убирает из подготовки, файл не возвращает).
4. `--staged` — один показ в S4 и одна ситуация в S5, без поля ввода: главное — привычка «status → diff → restore».
5. S7: порядок команд свободный, проверка — по итоговому состоянию файлов и «Tarix». При `lostGood` кнопка «Qaytadan» возвращает обе правки (учебный терминал; в настоящем Git потеря необратима — так и сказано в S4).
6. Учебный терминал понимает `git restore .` и два имени через пробел как одно и то же.

## 3. Порядок причин S3
успех → `empty` → `cyr` → `glued` → `oldWay` (успех с пометкой) → `reset` → запуск: `noPath` → `pathspec` → `typo` → `other`.

## 4. Для Урока 7
Мост: uz «Ishlab turgan saytga umuman tegmasdan, yangi dizaynni sinab ko'rsa bo'ladimi? Keyingi darsda!» · ru «Можно ли попробовать новый дизайн, вообще не трогая рабочий сайт? На следующем уроке!» · en “Can you try a new design without touching the working site at all? In the next lesson!” Исходное состояние Урока 7: сайт исправлен и сохранён, `status` clean.
