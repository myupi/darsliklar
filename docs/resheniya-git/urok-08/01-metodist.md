Методист · Область: Урок 8 курса «Git и GitHub» — «Сливаем ветки: merge» (`lessons/git/04q2-vetki.jsx`, n: 4, часть k: 2), черновик
Запуск: 11.12.2026 · Версия: черновик v1. Без агентов.

**Опора:** Урок 4 (commit `-m`; без `-m` Git открыл бы редактор), Урок 5 (`log --oneline`), Урок 7 (branch, `switch -c`, `switch main`, `git branch`, «… ustida»; мост «Uni ishlab turgan saytga qanday o'tkazamiz?»).
**Номера:** Урок 7 — часть 1; **Урок 8** — этот (часть 2, начинается с H2); Урок 9 — конфликт.
**Итог:** passed.

## 1. Паспорт
**Не учим:** `rebase`, `--no-ff`, `-D`, `merge --abort` (Урок 9), удалённые ветки.
**Цели:**
1. Слияние делают **на той ветке, которая принимает**: сначала `git switch main`, потом `git merge dizayn`.
2. Fast-forward: на main нового не было — ярлык main просто переезжает вперёд.
3. Если обе ветки получили свои commit — Git делает commit слияния с двумя «родителями»; в курсе пишем `git merge dizayn -m "Merge dizayn"`, чтобы не открывался редактор.
4. После слияния ветка остаётся; `git branch -d dizayn` удаляет слитую (не слитую — не даст).
5. «Already up to date» — сливать нечего (часто — merge не с той ветки).
**Затруднения → где:**
- «merge работает с любой ветки» → загадка H2, разгадка E2;
- `git branch -d main` на main → S4, S6;
- «после merge ветка исчезнет» → S3;
- опечатка в имени → S6.

**Ситуация:** тёмный дизайн Коди переезжает на рабочий сайт.

## 2. Дуга (10 экранов)
H2 угадай → S1 показ fast-forward → S2 показ «commit слияния» → S3 предсказание (3 раунда) → S4 поле (3 раунда) → S5 порядок строк → S6 найди и почини → S7 своё слияние → S8 верно или нет (4) → E2 итог.

## 3. Карточки
### Общее
Граф Урока 7: main внизу, `dizayn` вверху, метка `HEAD`.
- Fast-forward: ярлык `main` скользит по линии к последнему кружку `dizayn`, и линии сливаются в одну.
- Commit слияния: новый кружок на main, к нему две стрелки — от main и от dizayn.
- `branch -d`: ярлык `dizayn` тает, кружки остаются.

Сайт в окне — состояние текущей ветки.

### H2 · HOOK (`h2Guess`)
Мы на `dizayn`. Коди: «Тёмный дизайн — на рабочий сайт!» — пишет `git merge dizayn`. Вопрос: что будет?
- A — main станет тёмным;
- B — Git: «Already up to date» (верно);
- C — ветка удалится;
- D — красная ошибка.

Коди-загадка: «merge qayerda yozilsa ham, dizayn main ustiga o'tadi».
**Журнал:** `hook-guess`.

### S1 · SHOW fast-forward (3 шага, `useShowHelp`)
`git switch main` (сайт светлый) → `git merge dizayn` → `Updating … Fast-forward`, ярлык main переезжает, сайт тёмный → `git log --oneline`: «Dark theme» сверху, `HEAD -> main, dizayn`.
Помощь 1-2-3: смотреть — ярлык main; значит — merge приносит commit другой ветки в текущую; жизнь — переписать удачный черновик в чистовик.

### S2 · SHOW «Commit слияния» (3 шага)
Пока шла работа на dizayn, на main появился commit «Add footer». Ход показа:
1. `git switch main`, затем `git merge dizayn`. Учебный терминал отвечает: «Git yozuv uchun muharrir ochardi».
2. `git merge dizayn -m "Merge dizayn"` → «Merge made by the 'ort' strategy.»
3. На графе появляется кружок с двумя стрелками. Сайт тёмный и с футером: изменения обеих веток вместе.

### S3 · PREDICT (3 раунда)
- R1 — на dizayn `git merge dizayn` → «Already up to date» (· main станет тёмным · ошибка · ветка удалится).
- R2 — после merge `git branch` → обе ветки на месте (· только main · только dizayn · ни одной).
- R3 — `git branch -d tajriba` для не слитой ветки → Git откажет: «not fully merged» (· удалит · сольёт · ничего).

**Журнал:** `predict-merge`.

### S4 · Fill (3 раунда)
- R1 — «Перейди на ветку, которая принимает» → `git switch main`.
- R2 — «Принеси тёмный дизайн» → `git merge dizayn` (fast-forward).
- R3 — «Удали ненужную ветку» → `git branch -d dizayn`.

**Причины:**
- `mergeHere` — merge на dizayn → «Already up to date»;
- `mergeMain` — `git merge main` на main;
- `deleteCurrent` — `git branch -d main` → `Cannot delete branch 'main' checked out`;
- `notMergeable` — опечатка → `merge: dizyan - not something we can merge`;
- `noDash` — `git branch d dizayn`;
- `glued`, `cyr`.

**Журнал:** `merge-fill`.

### S5 · ORDER (4 строки)
Порядок:
1. `git switch main`
2. `git merge katta-sarlavha`
3. `git branch -d katta-sarlavha`
4. `git log --oneline`

Причины по запуску:
- `deleteFirst` — удаление до слияния: «not fully merged»;
- `mergeBeforeSwitch` — «Already up to date».

**Журнал:** `order-merge`.

### S6 · FIX (3 раунда)
- R1 — история `git switch dizayn`, `git merge dizayn` → поломка в первой строке: нужно `git switch main`.
- R2 — `git merge dizyan` → имя ветки.
- R3 — `git branch -d main` → `git branch -d dizayn`.

**Журнал:** `fix-merge`.

### S7 · OWN «Своё слияние»
Ветка ученика из Урока 7 — `store.gitBranch`; если её нет, берётся `katta-tugma` с одним commit.
**Задание:** слить ветку в main и удалить её.
**Чек-лист:**
1. на main;
2. ветка слита, и сайт на main с изменением;
3. ветка удалена.

**Проверка:** по графу.
**Журнал:** `own-merge`.

### S8 · TRUE/FALSE (4)
1. Сливают, стоя на принимающей ветке — верно.
2. После merge ветка удаляется сама — неверно.
3. `-d` не удалит не слитую ветку — верно.
4. «Already up to date» — нечего приносить — верно.

**Журнал:** `tf-merge`.

### E2 · FINAL
- **Разгадка:** merge приносит другую ветку **в текущую**. Поэтому сначала встают на main.
- **Плашки:** `switch main` → `merge`, fast-forward, commit слияния, `branch -d`.
- **Мост:** «А если обе ветки поменяли одну и ту же строку? Что выберет Git?»
- **Следующий урок:** «Конфликт: прочитать и решить».
