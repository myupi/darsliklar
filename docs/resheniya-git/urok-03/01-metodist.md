Методист · Область: Урок 3 курса «Git и GitHub» — «Первый репозиторий: config, init, status» (`lessons/git/02q1-pervyj-kommit.jsx`, n: 2, часть k: 1), черновик
Запуск: 11.12.2026 · Версия: черновик v1. Без агентов.

**Опора:** Урок 1 (commit, «Tarix»), Урок 2 (терминал, `ls`, `cd`, `cd ..`; `git status` в чужой папке — `fatal: not a git repository`; мост «Gitni bu papkaga qanday ulaymiz?»).
**Номера:** **Урок 3** — этот (часть 1 урока n: 2); Урок 4 — add и commit.
**Итог:** passed — нужны тексты редактора.

## 1. Паспорт
**Не учим:** `git add`, `git commit` (Урок 4), `.gitignore`, `--local`.
**Цели:**
1. Один раз на компьютере: `git config --global user.name "Ism"`, `user.email "pochta"`, `init.defaultBranch main` — зачем: у каждого commit есть автор.
2. `git init` в папке сайта — создаёт пустой репозиторий: скрытую папку `.git` (видна по `ls -a`), в приглашении появляется `(main)`.
3. `git init` ничего не сохраняет: «No commits yet», «Tarix» пустая.
4. `git status` читать: ветка, «No commits yet», красные «Untracked files» — Git файлы видит, но ещё не хранит.
5. `git init` — только в папке проекта (не в `~`).
**Затруднения → где:** «init сразу сохраняет сайт» → загадка S1, разгадка E1; `git int`/`git stauts` → S8; init не в той папке → S6, S8; кавычки вокруг имени из двух слов → S3.
**Ситуация:** Коди знакомит папку своего сайта с Git.

## 2. Дуга (9 экранов)
S1 крючок → S2 показ config → S3 поле config (3 раунда) → S4 показ init → S5 предсказание (3 раунда + близнецы) → S6 поле init и status (2 раунда) → S7 показ «читаем status» → S8 найди и почини (3 раунда) → E1 вывод.

## 3. Карточки
### Общее
Терминал Урока 2 + дерево папок + панель «Tarix» Урока 1 (пустая до Урока 4). После `git init` в дереве у `sayt` появляется полупрозрачная `.git` (скрытая — бледная, с пометкой «yashirin»), в приглашении — `(main)`. В `status` красные строки — красным, как в Git Bash.

### S1 · HOOK
Терминал в `~/sayt`. Коди: «git init — и сайт сохранён в машине времени!» Пишет `git init` → `Initialized empty Git repository in …/sayt/.git/`. Вопрос-загадка: сохранён ли сайт? «Tarix» пуста — но Коди уверен. Ответ — в E1.
**Журнал:** `hook-init`.

### S2 · SHOW config (`useShowHelp`)
Три строки по очереди, на каждой — что запомнил Git (карточка «Muallif: Kodi · kodi@example.com · branch: main»). Ошибка `Author identity unknown` — одной фразой: без имени Git не даст сделать commit. Помощь 1-2-3: смотреть — карточку автора; значит — Git подписывает каждый commit именем и почтой, настройка один раз на компьютер; жизнь — подпись в тетради.

### S3 · Fill config (3 раунда, ввод целиком или поле в строке)
- R1 — `git config --global user.name "¤"` — своё имя (любое непустое, латиница/кириллица допустимы). Причины: `noQuotes2` (два слова без кавычек — Git возьмёт только первое… — в учебном терминале: предупреждение), `empty`.
- R2 — `git config --global user.email "¤"` — почта с `@`. Причины: `noAt`, `spaces`.
- R3 — `git config --global init.defaultBranch ¤` → `main`. Причины: `master` (раньше так называли — у нас main), `case` (`Main` — ветка будет называться с большой буквы).
**Журнал:** `config-fill`.

### S4 · SHOW init
`cd sayt` → `git init` → ответ → `.git` бледная в дереве → `ls` (её не видно) → `ls -a` (видна) → приглашение `(main)` → «Tarix» пустая с подписью «Hali commit yo'q». Не трогать `.git` руками — одной фразой.

### S5 · PREDICT (3 раунда)
- R1 — после `git init` в «Tarix»: «пусто» (· один кружок · три кружка по файлам · ошибка).
- R2 — `git status` сразу после init: красные файлы «Untracked» (· «nothing to commit» · зелёные · «not a git repository»).
- R3 — `git init` в `~`: «Git начнёт следить за всей домашней папкой» (· только за sayt · ничего · ошибка). Близнец R1: init во второй раз — `Reinitialized existing Git repository`, история не стирается.
**Журнал:** `predict-init`.

### S6 · Fill (2 раунда)
- R1 — стоим в `~`. «Подключи Git к папке sayt» → `cd sayt`, затем `git init` (две команды). `git init` в `~` — причина `wrongPlace`, учебный терминал не выполняет (защита) и объясняет.
- R2 — «Узнай, что Git думает о папке» → `git status`.
Причины: `cyr`, `glued` (`gitinit`), `typo` (`git int` — честный ответ Git «The most similar command is init»), `case` (`GIT`).
**Журнал:** `init-status-fill`.

### S7 · SHOW «Читаем status»
Строки ответа по очереди подсвечиваются: `On branch main` — ветка; `No commits yet` — commit нет; `Untracked files` — красные файлы: Git их видит, но не хранит; подсказка Git `use "git add"` — что делать дальше (Урок 4).

### S8 · FIX (3 раунда)
- R1 `git int` → `git init`.
- R2 `git stauts` → `git status`.
- R3 история: `cd Desktop`, `git status` → `fatal: not a git repository` — поломка в строке `cd Desktop`, исправить на `cd sayt`. Нажатие на `git status` — причина `below`/`place` («команда верная, папка не та»).
**Журнал:** `fix-init`.

### E1 · FINAL (разгадка)
- **Разгадка:** `git init` ничего не сохранил — он создал пустой репозиторий; «Tarix» пуста, файлы красные.
- **Плашки:** config, init, `.git`, status.
- **Мост:** «Git файлы видит, но не хранит. Как сохранить первую версию?»
- **Следующий урок:** «Сохраняем версию: add и commit».
