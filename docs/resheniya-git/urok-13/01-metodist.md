Методист · Область: Урок 13 курса «Git и GitHub» — «Pull Request: ветка на GitHub и слияние» (`lessons/git/07q1-pull-request.jsx`, n: 7, часть k: 1), черновик
Запуск: 11.12.2026 · Версия: черновик v1. Без агентов.

**Опора:** Урок 7 (branch, `switch -c`), Урок 8 (merge, `branch -d`), Урок 9 (конфликт), Урок 10 (push, симулятор GitHub), Урок 12 (pull; мост «Uning o'zgarishini saytga qo'shishdan oldin qanday tekshiraman?»).
**Номера:** **Урок 13** — этот (часть 1 урока n: 7); Урок 14 — финальный проект.
**Итог:** passed.

## 1. Паспорт
**Не учим:** fork, Issues, ревью с обязательными одобрениями, защиту веток, Actions, «Squash» и «Rebase» (одной фразой — у кнопки есть варианты, берём обычный).
**Цели:**
1. Pull Request — просьба на GitHub: «посмотри мою ветку и влей её в main». Работу показывают до того, как она попадёт на сайт.
2. Порядок: `git switch -c ism` → commit → `git push -u origin ism` → на GitHub «Compare & pull request» → заголовок и описание → «Create pull request».
3. На странице PR: вкладка «Files changed» (как diff Урока 5: зелёное и красное), комментарий.
4. Если просят поправить — новый commit в ту же ветку и `git push`: PR обновится сам, новый PR не нужен.
5. «Merge pull request» → «Confirm merge» сливает на GitHub; дома после этого `git switch main` и `git pull`, ветку можно удалить.

**Затруднения → где:**
- «Pull Request = git pull» → загадка S1, разгадка E1;
- push в main вместо ветки → S5, S7;
- «для правки нужен новый PR» → S4, S6;
- забыли pull после merge на GitHub → S4, S8.

**Ситуация:** одноклассник Коди предлагает добавить на сайт раздел «Galereya»; Коди отвечает за проверку.

## 2. Дуга (9 экранов)
S1 крючок → S2 показ «открыть PR» → S3 показ «проверить и слить» → S4 предсказание (3 раунда) → S5 поле (3 раунда) → S6 порядок → S7 найди и почини → S8 свой PR от начала до конца → E1 вывод.

## 3. Карточки
### Общее
- **Симулятор GitHub** (Уроки 10–12) получает страницу PR:
  - заголовок и метка «Open» (зелёная) → «Merged» (фиолетовая);
  - вкладки «Conversation | Commits | Files changed»;
  - лента комментариев;
  - кнопка «Merge pull request».
- **Граф GitHub:** ветка `galereya` над main. После merge — кружок слияния с двумя стрелками (как в Уроке 8).
- **Компьютер:** терминал и граф, как в Уроке 12.

### S1 · HOOK
На GitHub жёлтая полоса: «galereya had recent pushes — Compare & pull request». Коди: «Pull request… Это же git pull, только на английском! Saytga o'zi tushib keladi, bosmasam ham bo'ladi» — загадка, ответ в E1.
**Журнал:** `hook-pr`.

### S2 · SHOW «Открыть PR» (4 шага, `useShowHelp`)
1. Терминал: `git switch -c galereya` → commit «Add gallery» → `git push -u origin galereya`.
2. На GitHub жёлтая полоса → «Compare & pull request».
3. Форма: base `main` ← compare `galereya`, заголовок «Galereya bo'limi», описание «Uchta rasm qo'shdim».
4. «Create pull request» → страница PR, метка «Open».

Помощь 1-2-3:
- смотреть — base и compare, стрелку между ними;
- значит — PR просит влить одну ветку в другую, но пока ничего не сливает;
- жизнь — сдать сочинение учителю на проверку, а не вклеить его сразу в журнал.

### S3 · SHOW «Проверить и слить» (4 шага)
1. «Files changed»: зелёные строки `+ <section id="galereya">` (как diff).
2. Комментарий Коди: «Rasmlarga alt yozing» → автор добавляет commit «Add alt» и push → в PR появился второй commit, новый PR не нужен.
3. «Merge pull request» → «Confirm merge» → метка «Merged», на графе кружок слияния, кнопка «Delete branch».
4. Дома: `git switch main`, `git pull` → галерея пришла на компьютер.

### S4 · PREDICT (3 раунда)
- R1 — PR создан, но не слит. Что на сайте? → старая версия: PR ещё ничего не сливал (· галерея уже есть · сайт пустой · ошибка).
- R2 — после комментария сделали commit в ту же ветку и push → PR обновился сам (· нужен новый PR · commit пропал · PR закрылся).
- R3 — merge нажали на GitHub. Что дома до pull? → старое (· новое · ветка удалилась дома · конфликт).

**Журнал:** `predict-pr`.

### S5 · Fill (3 раунда; ответы по заданию из карточки)
- R1 — «Создай ветку для своей правки» → `git switch -c menyu`.
- R2 — «Отправь ветку на GitHub» → `git push -u origin menyu`.
- R3 — после merge на GitHub: «Забери сайт домой» → `git pull` (стоя на main; если на menyu — `notMain`).

**Причины:**
- `pushMain` — `git push origin main` вместо ветки → в PR будет нечего сравнивать, а main изменится без проверки;
- `noBranchName` — `git push -u origin` без имени;
- `notMain` — pull на menyu → «Oldin main ustiga o'ting»;
- `glued`, `cyr`, `noC`.

**Журнал:** `pr-fill`.

### S6 · ORDER (6 карточек: команды и действия на GitHub)
1. `git switch -c galereya`
2. `git commit -m "Add gallery"`
3. `git push -u origin galereya`
4. «Create pull request»
5. «Merge pull request»
6. `git pull`

Карточки — с иконками «терминал» и «GitHub».
**Причины:**
- `prBeforePush` — GitHub ещё не знает ветку;
- `pullBeforeMerge` — дома ничего нового.

**Журнал:** `order-pr`.

### S7 · FIX (3 раунда)
- R1 — история `git switch -c rang`, commit, `git push origin main` → в PR нечего показывать → строка push: `git push -u origin rang`.
- R2 — после комментария автор открыл новый PR на ту же ветку → выбор исправления: «commit + push в ту же ветку» (· удалить ветку · новый репозиторий).
- R3 — после merge на GitHub дома старый сайт → нажать недостающее место и вставить `git pull`.

**Журнал:** `fix-pr`.

### S8 · OWN «Свой PR»
**Задание:**
1. Своя правка — карточки «Menyu», «Aloqa tugmasi», «Footer».
2. Ветка → commit → push → PR с заголовком.
3. Комментарий Коди «Bitta so'zni o'zgartiring» → commit → push.
4. Merge → pull дома.

**Чек-лист** (по графам и странице PR):
1. ветка создана;
2. PR открыт;
3. правка по комментарию в том же PR;
4. PR слит;
5. дома pull.

**Журнал:** `own-pr`, `artifact: { type: 'git-pr', title }`.

### E1 · FINAL (разгадка)
- **Разгадка:** Pull Request — не `git pull`. Это просьба проверить ветку и влить её. Ничего не сливается само, пока не нажали «Merge».
- **Плашки:** ветка и push, PR, Files changed и комментарий, правка — commit в ту же ветку, Merge, дома pull.
- **Мост:** «Теперь ты знаешь весь путь. Пора собрать свой сайт-портфолио от первой строки до ссылки!»
- **Следующий урок:** «Финальный проект: портфолио на GitHub Pages».
