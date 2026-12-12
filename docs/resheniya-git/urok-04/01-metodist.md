Методист · Область: Урок 4 курса «Git и GitHub» — «Сохраняем версию: add и commit» (`lessons/git/02q2-pervyj-kommit.jsx`, n: 2, часть k: 2), черновик
Запуск: 11.12.2026 · Версия: черновик v1. Без агентов.

**Опора:** Урок 1 (commit — версия с подписью, «Tarix», хорошая подпись), Урок 2 (терминал), Урок 3 (config, init, `.git`, status: красные «Untracked», подсказка `git add`; мост «Ularni qanday saqlaymiz?»).
**Номера:** Урок 3 — часть 1; **Урок 4** — этот (часть 2, начинается с H2); Урок 5 — log и diff.
**Итог:** passed.

## 1. Паспорт
**Не учим:** `git add -p`, `git commit -a`, `--amend`, `git restore --staged` (одной фразой в Уроке 6).
**Цели:**
1. Два шага сохранения: `git add` кладёт файлы в «подготовку» (зелёные), `git commit -m "подпись"` делает из подготовки версию — кружок в «Tarix».
2. `git add файл` и `git add .` (всё сразу).
3. После commit: `nothing to commit, working tree clean`; после правки файла — красное `modified`.
4. Ритм работы: изменил → `git status` → `git add` → `git commit -m`.
5. Подпись commit: всегда с `-m` и в кавычках; коротко, что изменилось.
**Затруднения → где:** «commit сохраняет всё сам» → загадка H2, разгадка E2; `git commit "..."` без `-m` → S3, S6; `git add` без пути → S6; commit без подписи (открывается редактор) → S2 близнец.
**Ситуация:** Коди наконец сохраняет первую версию сайта и потом каждое изменение.

## 2. Дуга (9 экранов)
H2 угадай → S1 показ «add и commit» → S2 предсказание (3 раунда + близнец) → S3 поле (3 раунда) → S4 показ «ритм» → S5 порядок строк → S6 найди и почини → S7 своё сохранение → E2 итог.

## 3. Карточки
### Общее
Три зоны слева направо: **«Papka»** (файлы: красные — новые или изменённые) → **«Tayyorlov»** (зелёные, в подготовке) → **«Tarix»** (кружки Урока 1). `git add` — файл перелетает из папки в подготовку и зеленеет; `git commit` — подготовка «фотографируется», появляется кружок с подписью и коротким номером (`a1b2c3d`), подготовка пустеет. Терминал Уроков 2–3 слева сверху, зоны — справа. На телефоне зоны — полосой под терминалом.

### H2 · HOOK (`h2Guess`)
В `~/sayt (main)`: Коди пишет `git commit -m "Sayt ochildi"` (без add). Вопрос: что будет? A — кружок в «Tarix» · B — Git: «nothing added to commit but untracked files present» (верно) · C — файлы удалятся · D — красное `fatal`. Любой ответ засчитан. Коди-загадка: «commit hamma fayllarni o'zi saqlaydi».
**Журнал:** `hook-guess`.

### S1 · SHOW (4 шага, `useShowHelp`)
`git add index.html` → зелёный в подготовке, `status`: «Changes to be committed: new file: index.html», остальные красные → `git add .` → все зелёные → `git commit -m "Add first version"` → ответ `[main (root-commit) a1b2c3d] Add first version` + «3 files changed», кружок → `git status` → «nothing to commit, working tree clean».
**Помощь 1-2-3:** смотреть — три зоны; значит — add кладёт в подготовку, commit сохраняет подготовку версией; жизнь — сначала кладёшь вещи в коробку для посылки, потом заклеиваешь и подписываешь.

### S2 · PREDICT (3 раунда)
- R1 — после `git add index.html`: index зелёный, `style.css` красный (· все зелёные · все красные · ничего).
- R2 — `git commit` сразу после R1: в версию попадёт только index.html (· все файлы · ни одного · ошибка).
- R3 — правим `style.css` после commit, `git status`: «modified: style.css» красным (· clean · new file · кружок исчез).
- Близнец: `git commit` без `-m` → Git откроет редактор для подписи; в курсе всегда пишем `-m`.
**Журнал:** `predict-add-commit`.

### S3 · Fill (3 раунда)
- R1 — «Положи все файлы в подготовку» → `git add .` (`git add -A`, `--all`, все три имени).
- R2 — `git commit -m "¤"` — подпись (непустая).
- R3 — правлен `style.css`: «Сохрани новую версию» — две команды: `git add style.css` (или `.`) и `git commit -m "…"`.
**Причины:**
- `noM` — `git commit "Add menu"` → `error: pathspec … did not match`;
- `noQuotes` — подпись из нескольких слов без кавычек → `pathspec`;
- `emptyMsg` — `-m ""` → `Aborting commit due to empty commit message`;
- `noAdd` — commit без add → `nothing added to commit`;
- `addNothing` — `git add` без пути → `Nothing specified, nothing added`;
- `glued` (`git add.`);
- `cyr`;
- `typo` — честный ответ Git.

**Журнал:** `add-commit-fill`.

### S4 · SHOW «Ритм»
На сайт добавляется меню, и цикл проходит дважды:
- **кнопка-показ «изменение»:** `index.html` краснеет;
- **`status`:** `modified`;
- **`add`:** файл зеленеет;
- **`commit -m "Add menu"`:** второй кружок.

Затем то же для «Change colour». Главная мысль: изменил → add → commit.

### S5 · ORDER (стрелки, 5 строк)
Задача «добавить раздел Aloqa». Верный порядок строк:
1. `# index.html o'zgardi` (серая строка-событие);
2. `git status`;
3. `git add index.html`;
4. `git commit -m "Add contacts"`;
5. `git status`.

Причины по запуску:
- `commitFirst` — nothing added;
- `addFirst` — до изменения добавлять нечего;
- `statusEnd` — последний status показывает clean.

На четвёртый промах строка встаёт на место сама.
**Журнал:** `order-save`.

### S6 · FIX (3 раунда)
- R1 — `git commit "Add menu"` → нужно `-m`.
- R2 — `git add` → нужно `git add .`.
- R3 — `git comit -m "Add photo"` → опечатка.

Строка ниже поломки — `below`.
**Журнал:** `fix-commit`.

### S7 · OWN «Своё сохранение»
Карточки «Menyu», «Rasm», «Aloqa». Ученик нажимает «O'zgartirish», и файл сайта меняется: краснеет `index.html` или `rasmlar/…`. Дальше ученик сам сохраняет версию.

**Чек-лист:**
1. файл в подготовке;
2. commit с подписью;
3. подпись говорит, что изменилось — не короче 5 знаков, не «o'zgarish», «yangi», «asdf», «update»;
4. `status` clean.

**Журнал:** `own-commit`, `artifact: { type: 'git-commit', message }`.

### E2 · FINAL
- **Разгадка:** commit без add ничего не сохранил: сначала add кладёт в подготовку.
- **Плашки:** add, commit -m, подготовка, clean.
- **Мост:** «Commit всё больше. Как посмотреть, кто, когда и что поменял?»
- **Следующий урок:** «История: log и diff».
