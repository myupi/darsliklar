Методист · Область: Урок 12 курса «Git и GitHub» — «clone и pull: дома и в школе» (`lessons/git/06q2-pages-i-pull.jsx`, n: 6, часть k: 2), черновик
Запуск: 11.12.2026 · Версия: черновик v1. Без агентов.

**Опора:** Урок 2 (cd), Урок 8 (commit слияния, без `-m` открылся бы редактор), Урок 10 (remote, origin, push, симулятор GitHub), Урок 11 (Pages; мост «Ertaga maktabda boshqa kompyuterda davom ettirmoqchisiz. Qanday?»).
**Номера:** Урок 11 — часть 1; **Урок 12** — этот (часть 2, начинается с H2); Урок 13 — Pull Request.
**Итог:** passed.

## 1. Паспорт
**Не учим:** `fetch`, `rebase`, `pull --rebase`, разрешение конфликта при pull (отсылка к Уроку 9 одной фразой).
**Цели:**
1. `git clone <адрес>` — один раз на новом компьютере: появляется папка с файлами и всей историей, `origin` уже настроен.
2. Компьютеры сами не синхронизируются: изменения со школы приходят домой только через `git pull`.
3. Привычка: пришёл — `git pull`, поработал — add, commit, `git push`.
4. Push отклонён (`! [rejected] … (fetch first)`), если на GitHub есть commit, которых нет у тебя: сначала pull, потом push.
5. Один раз: `git config --global pull.rebase false`; если pull должен соединить две истории — `git pull --no-edit` (без редактора).
**Затруднения → где:**
- «компьютеры обновятся сами» → загадка H2, разгадка E2;
- clone без адреса → S4;
- pull не в папке проекта → S4, S7;
- «push отклонён — значит что-то сломалось» → S5.

**Ситуация:** Коди работает над сайтом дома и в школе.

## 2. Дуга (10 экранов)
H2 угадай → S1 показ clone → S2 показ «школа → дом» → S3 предсказание (3 раунда) → S4 поле (3 раунда) → S5 показ «push отклонён» → S6 порядок «день в школе» → S7 найди и почини → S8 два компьютера → E2 итог.

## 3. Карточки
### Общее
**Три площадки:** «Uy» (компьютер), «GitHub» (облако), «Maktab» (компьютер). У каждого компьютера свой терминал и свой граф, переключение вкладками. Сайт в окне показывает версию выбранного компьютера.

**Стрелки:**
- push — с компьютера в GitHub;
- pull — из GitHub на компьютер;
- clone — большая стрелка «вся папка».

### H2 · HOOK (`h2Guess`)
Школьный компьютер пустой. Коди пишет `git clone https://github.com/kodi/sayt.git`.
Вопрос: что появится?
- A — папка sayt со всеми файлами и историей (верно);
- B — только index.html;
- C — пустая папка;
- D — откроется сайт.

После запуска Коди-загадка: «Maktabda o'zgartirib, push qilaman — uydagi kompyuterda ham sayt o'zi yangilanadi».
**Журнал:** `hook-guess`.

### S1 · SHOW clone (3 шага, `useShowHelp`)
Ход показа:
1. На GitHub зелёная кнопка «Code» → HTTPS → «Copy» → `git clone …` → `Cloning into 'sayt'...` → в дереве `sayt`.
2. `cd sayt` → `git log --oneline` — вся история.
3. `git remote -v` — origin уже есть (одной фразой).

Помощь 1-2-3:
- смотреть — папку и историю на школьном компьютере;
- значит — clone копирует весь репозиторий с историей и сам запоминает адрес;
- жизнь — скачать любимую игру на новый телефон вместе с сохранениями.

### S2 · SHOW «Школа → дом» (3 шага)
Шаги:
1. В школе: новый абзац → add → commit → push. GitHub получил кружок.
2. Дома сайт старый: на графе «Uy» кружка нет.
3. Дома `git pull` → `Updating … Fast-forward` → кружок пришёл, сайт новый.

### S3 · PREDICT (3 раунда)
- R1 — после clone нужен ли `git remote add`? → нет, origin уже настроен (· да · нужен push · нужен init).
- R2 — школа сделала push. Что дома до pull? → старая версия (· новая · пусто · ошибка).
- R3 — дома сделали commit без pull, `git push` → Git откажет, «rejected» (· отправит · удалит школьное · ничего).

**Журнал:** `predict-pull`.

### S4 · Fill (3 раунда; на «Maktab» и «Uy»)
- R1 — «Скачай сайт на школьный компьютер» → `git clone <адрес>` (адрес кнопкой «Nusxalash»).
- R2 — «Зайди в папку сайта» → `cd sayt`.
- R3 — дома: «Забери изменения со школы» → `git pull`.

Причины:
- `noUrl` — `fatal: You must specify a repository to clone`;
- `badUrl` — `repository not found`;
- `notRepo` — pull вне папки: `fatal: not a git repository`, сначала `cd sayt`;
- `cloneAgain` — clone дома, где папка уже есть: `destination path 'sayt' already exists` → нужен pull;
- `glued`, `cyr`.

**Журнал:** `clone-pull-fill`.

### S5 · SHOW «Push отклонён» (4 шага)
Шаги:
1. Дома commit «Add footer» без pull → push → `! [rejected] main -> main (fetch first)` и подсказка «Updates were rejected because the remote contains work that you do not have locally». Это не поломка: Git бережёт школьную работу.
2. Один раз: `git config --global pull.rebase false`.
3. `git pull --no-edit` → две истории соединяются кружком с двумя стрелками (как в Уроке 8).
4. `git push` → принят.

Если обе стороны поменяли одну строку, будет конфликт, как в Уроке 9 — одной фразой.

### S6 · ORDER «День в школе» (5 строк)
Порядок:
1. `git pull`;
2. `# index.html o'zgardi`;
3. `git add .`;
4. `git commit -m "Add news"`;
5. `git push`.

Причины по запуску:
- `pullLast` — push отклонён: pull был в конце;
- `pushBeforeCommit` — «Everything up-to-date».

**Журнал:** `order-day`.

### S7 · FIX (3 раунда)
- R1 — история `cd ~`, `git pull` → `not a git repository` → первая строка должна быть `cd sayt`.
- R2 — `git clone` (без адреса) → вставить адрес.
- R3 — `git push` → rejected → нажать push и исправить на `git pull --no-edit`, затем push появляется сам.

**Журнал:** `fix-pull`.

### S8 · OWN «Два компьютера»
Задание:
1. На «Maktab» — clone.
2. Своя новинка (кнопка «O'zgartirish») → commit → push.
3. Перейти на вкладку «Uy» → pull.

Чек-лист:
1. clone на школьном;
2. push;
3. pull дома;
4. на обоих компьютерах сайт с новинкой.

Проверка — по графам трёх площадок.
**Журнал:** `own-two-pcs`.

### E2 · FINAL
- **Разгадка:** компьютеры сами не обновляются — домой изменения приходят через `git pull`.
- **Плашки:** clone (один раз), pull (в начале), push (в конце), rejected → pull.
- **Мост:** «Друг хочет помочь с сайтом. Как проверить его правку до того, как она попадёт на сайт?»
- **Следующий урок:** «Pull Request: ветка на GitHub и слияние».
