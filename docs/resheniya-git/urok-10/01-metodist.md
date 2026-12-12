Методист · Область: Урок 10 курса «Git и GitHub» — «GitHub: репозиторий, вход и push» (`lessons/git/05q2-konflikt-i-github.jsx`, n: 5, часть k: 2), черновик
Запуск: 11.12.2026 · Версия: черновик v1. Без агентов.

**Опора:** Урок 1 (Git — компьютер, GitHub — копия в интернете с историей), Урок 3 (config: имя и почта), Урок 4 (add, commit), Урок 9 (мост «Kompyuter buzilsa-chi? Do'stlar qanday ko'radi?»).
**Номера:** Урок 9 — часть 1; **Урок 10** — этот (часть 2, начинается с H2); Урок 11 — GitHub Pages.
**Итог:** passed.

## 1. Паспорт
**Не учим:** SSH-ключи, токены вручную, README и лицензии при создании, `git remote -v` (одной фразой можно), приватные репозитории (одной фразой).
**Цели:**
1. GitHub — сайт, где лежит копия репозитория с историей. Аккаунт — с 13 лет, младше — с родителем или учителем.
2. Создать репозиторий на GitHub: «New» → имя `sayt` → Public → «Create repository» (без README).
3. `git remote add origin <адрес>` — запомнить адрес GitHub под именем `origin`.
4. `git push -u origin main` — отправить commit; первый раз VS Code просит войти в GitHub через браузер (пароль в терминале не работает с 2021 года). Дальше хватает `git push`.
5. Push отправляет только commit — несохранённое не уходит.
6. Почта в commit видна всем — в GitHub включают приватную почту (`…@users.noreply.github.com`) и ставят её в `git config`.
**Затруднения → где:**
- «GitHub сам заберёт сайт» → загадка H2, разгадка E2;
- push без remote → H2, S7;
- `remote origin already exists` → S5;
- `master` вместо `main` → S5, S7;
- push до commit → «Everything up-to-date» → S6.

**Ситуация:** сайт Коди переезжает в интернет — пока как файлы на GitHub.

## 2. Дуга (10 экранов)
H2 угадай → S1 показ «репозиторий на GitHub» → S2 создать репозиторий → S3 показ remote, push и вход → S4 предсказание (3 раунда) → S5 поле (2 раунда) → S6 порядок строк → S7 найди и почини → S8 своё обновление → E2 итог.

## 3. Карточки
### Общее
Две площадки из Урока 1: «Kompyuter» (терминал, граф) и «GitHub» (похожая на настоящую страница github.com, светлая тема: шапка, «New», страница репозитория со списком файлов, счётчик commit и последняя подпись).

push — стрелка уносит кружки с компьютера в GitHub, и там появляются те же кружки.

Указатель Урока 1 Tilda: курсор на компьютере, палец на телефоне. Он показывает, куда нажать на GitHub: в показах нажимает сам, в заданиях только стоит у нужной вещи.

Аккаунт и вход — **симулятор**: ничего настоящего не создаётся.

### H2 · HOOK (`h2Guess`)
Коди: «Я зарегистрировался на GitHub!» — пишет `git push`.
Вопрос: что будет?
- A — файлы появятся на GitHub;
- B — `fatal: No configured push destination` (верно);
- C — откроется браузер;
- D — ничего.

Коди-загадка: «GitHubda ro'yxatdan o'tdim — saytim o'zi o'sha yerga chiqadi».
**Журнал:** `hook-guess`.

### S1 · SHOW «Репозиторий на GitHub» (3 шага, `useShowHelp`)
Шаги:
1. Страница github.com с фразой про возраст: аккаунт с 13 лет, младше — с родителем или учителем.
2. Кнопка «New» → поле «Repository name» → `sayt`.
3. «Public», галочку «Add a README» не ставим — у нас уже есть файлы → «Create repository».
4. Страница с адресом `https://github.com/kodi/sayt.git` и тремя готовыми командами.

Помощь 1-2-3:
- смотреть — адрес нового репозитория;
- значит — на GitHub создают пустой репозиторий, а файлы отправляют командой;
- жизнь — ящик в камере хранения: сначала получаешь номер ящика, потом кладёшь вещи.

### S2 · ACTION «Создай репозиторий» (по шагам, как задания Tilda)
Шаги:
1. «New».
2. Ввод имени: `sayt`.
3. «Create repository».

Шаг 2 проверяет имя. Причины:
- `spaces` — пробелы GitHub заменит дефисами;
- `cyr` — кириллица;
- `empty`.

**Журнал:** `create-repo`.

### S3 · SHOW «Связать и отправить» (4 шага)
Шаги:
1. `git remote add origin https://github.com/kodi/sayt.git` — копируется кнопкой с GitHub. `origin` — короткое имя этого адреса.
2. `git push -u origin main` → окно VS Code «Sign in with GitHub» → браузер «Authorize» → готово. Пароль в терминал не вводят: так не работает с 2021 года.
3. Ответ push (`* [new branch] main -> main`, `branch 'main' set up to track 'origin/main'`). Страница GitHub обновляется: файлы и «4 commits».
4. Почта: GitHub → Settings → Emails → «Keep my email addresses private» → своя почта noreply → `git config --global user.email "…noreply…"`.

### S4 · PREDICT (3 раунда)
- R1 — `style.css` изменён, но commit не было, `git push` → на GitHub уйдут только commit, правка останется дома (· уйдёт и правка · ошибка · всё удалится).
- R2 — следующий раз после `-u` → хватает `git push` (· снова `-u origin main` · `git remote add` · ничего не нужно).
- R3 — что такое `origin` → короткое имя адреса GitHub (· название ветки · имя автора · команда).

**Журнал:** `predict-push`.

### S5 · Fill (2 раунда)
- R1 — «Запомни адрес GitHub» → `git remote add origin <адрес>`. Адрес вставляется кнопкой «Nusxalash» с GitHub или печатается.
- R2 — «Отправь сайт» → `git push -u origin main`.

Причины:
- `noAdd` — `git remote origin …`;
- `remoteExists` — `error: remote origin already exists`;
- `badUrl` — `repository … not found`: адрес с опечаткой;
- `master` — `error: src refspec master does not match any`;
- `noOrigin` — `git push -u main` → `does not appear to be a git repository`;
- `password` — попытка ввести пароль → фраза про вход через браузер;
- `glued`, `cyr`.

**Журнал:** `push-fill`.

### S6 · ORDER (4 строки)
Порядок «Обновить сайт на GitHub»:
1. `# index.html o'zgardi`;
2. `git add .`;
3. `git commit -m "Add photo"`;
4. `git push`.

Причины:
- `pushFirst` — «Everything up-to-date», ничего не ушло;
- `commitBeforeAdd` — nothing added.

**Журнал:** `order-push`.

### S7 · FIX (3 раунда)
- R1 — `git push` без remote → добавить строку remote выше: нажать `git push` и исправить на `git remote add origin …`; затем строка push появляется сама.
- R2 — `git remote add orign …`, затем `git push -u origin main` → `'origin' does not appear…` → поломка в имени `orign`.
- R3 — `git push -u origin master` → `main`.

**Журнал:** `fix-push`.

### S8 · OWN «Своё обновление»
Задание: добавить на сайт свою вещь (кнопка «O'zgartirish», три карточки), сохранить и отправить на GitHub.

Чек-лист:
1. commit с подписью;
2. push выполнен;
3. на странице GitHub — подпись ученика и счётчик commit +1.

**Журнал:** `own-push`, `artifact: { type: 'git-push', message }`.

### E2 · FINAL
- **Разгадка:** GitHub сам ничего не берёт: нужно связать адрес (`remote add`) и отправить (`push`).
- **Плашки:** репозиторий на GitHub, `remote add origin`, `push -u origin main`, дальше `git push`, вход через браузер.
- **Мост:** «Файлы на GitHub. Но где ссылка на сам сайт?»
- **Следующий урок:** «GitHub Pages: сайт по ссылке».
