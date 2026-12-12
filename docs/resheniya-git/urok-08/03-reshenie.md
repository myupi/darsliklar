Методист + редактор узбекского · Область: Урок 8 «Сливаем ветки: merge», шаг 3 «В0» — общее решение
Запуск: 11.12.2026 · Без агентов. **Главенство:** решение > `02` раздел 3 > `02` разделы 1–2 > `01`. **Итог:** passed — можно собирать.

## 1. Правки A–C — приняты.

## 2. Решения
1. **Commit слияния — всегда с `-m`** (`git merge dizayn -m "Merge dizayn"`): без него Git Bash открывает редактор (vim). Учебный терминал на `git merge` без `-m` в этом случае отвечает фразой «Git yozuv uchun muharrir ochardi — minus m bilan yozing», как commit в Уроке 4. Для fast-forward `-m` не нужен (засчитывается и с ним).
2. `git branch -D` (принудительное удаление) не учим; на него — фраза «bu majburan o'chiradi, kursda faqat minus d».
3. Стратегия `'ort'` в выводе — как в Git 2.4x, в речи не звучит.
4. S7 читает `store.gitBranch` Урока 7; нет — запасная ветка `katta-tugma`.

## 3. Порядок причин S4
успех → `empty` → `cyr` → `glued` → `noDash` → `deleteCurrent` → `mergeHere` → `mergeMain` → запуск: `notMergeable` → `typo` → `other`.

## 4. Для Урока 9
Мост: uz «Git qaysi birini tanlaydi? Keyingi darsda!» · ru «Что выберет Git? На следующем уроке!» · en “Which one will Git choose? In the next lesson!” Исходное состояние Урока 9: main и ветка `sarlavha`, обе поменяли строку `<h1>`.
