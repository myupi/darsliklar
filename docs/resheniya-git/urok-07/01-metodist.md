Методист · Область: Урок 7 курса «Git и GitHub» — «Ветки: switch -c и switch main» (`lessons/git/04q1-vetki.jsx`, n: 4, часть k: 1), черновик
Запуск: 11.12.2026 · Версия: черновик v1. Без агентов.

**Опора:** Урок 1 (копии файлов — плохо, «Tarix»), Уроки 3–4 (приглашение `(main)`, ветка main, add/commit), Урок 5 (`log --oneline`, `HEAD -> main`), Урок 6 (мост: «попробовать новый дизайн, не трогая рабочий сайт»).
**Номера:** **Урок 7** — этот (часть 1 урока n: 4); Урок 8 — merge.
**Итог:** passed.

## 1. Паспорт
**Не учим:** `git branch -m`, удаление веток (Урок 8: `git branch -d`), `checkout` кроме одной фразы, `stash`, удалённые ветки.
**Цели:**
1. Branch — отдельная линия истории в той же папке; main — рабочий сайт.
2. `git switch -c имя` — создать ветку и перейти; приглашение `(имя)`.
3. Commit на ветке не меняют main.
4. `git switch main` — вернуться; файлы в папке меняются мгновенно (сайт в окне — старый дизайн).
5. `git branch` — список, `*` — где мы.
6. `git checkout -b` — старое имя одной фразой; несохранённые правки могут помешать переходу — сначала commit.
**Затруднения → где:**
- «для эксперимента копируют папку» → загадка S1, разгадка E1;
- `git switch имя` для новой ветки без `-c` → S5, S7;
- `git switch -c main` → S7;
- имя с пробелом → S5, S8;
- «на main тоже будут новые commit» → S4.

**Ситуация:** Коди хочет тёмный дизайн, но сайт должен работать.

## 2. Дуга (9 экранов)
S1 крючок → S2 показ «новая ветка» → S3 показ «туда и обратно» → S4 предсказание (3 раунда) → S5 поле (3 раунда) → S6 порядок строк → S7 найди и почини → S8 свой эксперимент → E1 вывод.

## 3. Карточки
### Общее
«Tarix» превращается в граф: линия main внизу, новая ветка поднимается от кружка вверх своей линией, у каждой линии ярлык с именем. Оранжевая метка `HEAD` («Siz shu yerdasiz», как в Уроке 2) — у текущей ветки. При `switch` метка перепрыгивает, файлы в «Papka» мигают, сайт в окне меняется в тот же миг. Терминал, приглашение `(main)` / `(dizayn)`.

### S1 · HOOK
Коди хочет тёмную тему. «Agar buzsam-chi? Endi sayt-dizayn degan papkaga butun saytni nusxalayman» — загадка: «yangi dizayn uchun butun papkani nusxalash kerak». Ответ — в E1.
**Журнал:** `hook-branch`.

### S2 · SHOW (3 шага, `useShowHelp`)
`git switch -c dizayn` → `Switched to a new branch 'dizayn'`, линия-ветка, приглашение `(dizayn)` → правка (тёмный фон) + add + commit «Dark theme» → кружок на ветке, main не двинулся.
Помощь 1-2-3: смотреть — две линии и метку; значит — branch — своя линия истории, main не меняется; жизнь — черновик рядом с чистовиком.

### S3 · SHOW «Туда и обратно» (3 шага)
`git switch main` → сайт в окне снова светлый, метка на main → `git switch dizayn` → тёмный → `git branch` → `* dizayn`, `main`.

### S4 · PREDICT (3 раунда)
- R1 — после commit «Dark theme» на dizayn, `git switch main`: сайт → светлый (· тёмный · пустой · ошибка).
- R2 — `git branch` на dizayn → звезда у dizayn.
- R3 — на dizayn изменён `style.css` без commit, `git switch main` → Git может не пустить: «Your local changes … would be overwritten» — сначала commit (· перейдёт молча · удалит правки · создаст ветку).

**Журнал:** `predict-branch`.

### S5 · Fill (3 раунда)
- R1 — «Создай ветку tungi и перейди в неё» → `git switch -c tungi` (`git checkout -b tungi` — с пометкой `oldWay`).
- R2 — «Вернись на рабочий сайт» → `git switch main`.
- R3 — «Покажи все ветки» → `git branch`.

**Причины:**
- `noC` — `git switch tungi` для несуществующей → `fatal: invalid reference: tungi`;
- `branchOnly` — `git branch tungi`: ветка создана, но мы остались на main (засчитано не сразу: «теперь перейди»);
- `spaceName` — `git switch -c tungi dizayn` → `fatal: invalid reference: dizayn`; в кавычках — `is not a valid branch name`;
- `cyr` — кириллица в имени ветки (Git примет, но в курсе — латиница);
- `glued`, `typo`.

**Журнал:** `branch-fill`.

### S6 · ORDER (5 строк)
«Попробовать большой заголовок, не трогая main»:
1. `git switch -c katta-sarlavha`;
2. `# index.html o'zgardi`;
3. `git add .`;
4. `git commit -m "Big title"`;
5. `git switch main`.

Причины:
- `commitOnMain` — правка до создания ветки: commit ушёл в main;
- `switchEarly` — `switch main` раньше commit: правка «приехала» на main (или Git не пустил).

**Журнал:** `order-branch`.

### S7 · FIX (3 раунда)
- R1 — `git switch dizayn2` (нет такой) → `git switch -c dizayn2`.
- R2 — `git switch -c main` → `fatal: a branch named 'main' already exists` → `git switch main`.
- R3 — `git switch maim` → `invalid reference` → `main`.

**Журнал:** `fix-branch`.

### S8 · OWN «Свой эксперимент»
**Карточки:** «Tungi tema», «Katta tugma», «Yangi shrift».

**Задание:** ветка со своим именем (латиница, без пробелов, дефис можно) → кнопка «O'zgartirish» → add и commit на ветке → `git switch main`.

**Чек-лист:**
1. своя ветка;
2. commit на ней;
3. вернулся на main;
4. сайт на main прежний.

**Проверка:** по графу.

**Журнал:** `own-branch`, `artifact: { type: 'git-branch', name }`.

### E1 · FINAL (разгадка)
- **Разгадка:** копировать папку не нужно — branch живёт в той же папке, `switch` меняет файлы за секунду.
- **Плашки:** `switch -c`, `switch main`, `git branch`, `*`.
- **Мост:** «Тёмный дизайн понравился. Как перенести его на рабочий сайт?»
- **Следующий урок:** «Сливаем ветки: merge».
