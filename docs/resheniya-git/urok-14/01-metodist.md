Методист · Область: Урок 14 курса «Git и GitHub» — «Vercel: сайт из GitHub одним нажатием» (`lessons/git/07q2-pull-request.jsx`, n: 7, часть k: 2)
Запуск: 13.12.2026 (заказчик: «есть ли где-то как деплоить в версел? если нет, то куда можем добавить», затем «да, делай между PR и финалом») · Версия: черновик v1. Без агентов.

**Опора:** Урок 10 (репозиторий на GitHub, push, вход через Git Credential Manager), Урок 11 (GitHub Pages — сайт по ссылке), Урок 12 (pull, работа с двух мест), Урок 13 (ветка на GitHub, Pull Request, merge на GitHub).
**Номера:** Урок 13 — часть 1 урока n: 7; **Урок 14** — этот (часть 2, начинается с H2); Урок 15 — финальный проект (до 13.12.2026 — урок 14).
**Итог:** passed.

## 1. Паспорт
**Не учим:** платные тарифы, свои домены, переменные окружения, сборку фреймворков (Next.js, React), Vercel CLI, откат версии кнопкой «Promote / Instant Rollback», команды и роли в Vercel. Фреймворк — «Other»: сайт из обычных html и css.
**Цели:**
1. Vercel — служба, которая берёт сайт прямо из репозитория GitHub и выкладывает его по ссылке `kodi-sayt.vercel.app`. Вход — «Continue with GitHub», регистрация отдельно не нужна.
2. Подключение один раз: «Add New… → Project» → «Import» у репозитория `sayt` → «Deploy» → сборка → «Congratulations!».
3. После этого каждый `git push` в main Vercel выкладывает сам (Production), заходить в Vercel не надо.
4. Push в другую ветку даёт отдельную ссылку Preview — сайт можно посмотреть до слияния; основной сайт не меняется. В Pull Request бот Vercel пишет ссылку Preview.
5. Merge на GitHub — и основной сайт обновляется сам; `git pull` нужен компьютеру, а не сайту.
6. Pages и Vercel: оба бесплатно выкладывают сайт из GitHub; у Vercel — сам после push, Preview у каждой ветки и PR.

**Затруднения → где:**
- «после push надо снова зайти в Vercel и нажать Deploy» → H2, S4 R1, S7 R1;
- «push в ветку меняет основной сайт» → S4 R2, S5 R3;
- «после Merge сайт обновится только после git pull» → S4 R3;
- «Preview нельзя увидеть до слияния» → загадка H2, разгадка E2.

**Ситуация:** Коди хочет показывать сайт друзьям по красивой ссылке и видеть правки до того, как их увидят все.

## 2. Дуга (10 экранов)
- **H2** угадайка: сайт уже на Vercel, Коди пишет `git push` — что будет с сайтом? Потом загадка: «правку нельзя посмотреть до того, как её увидят все».
- **S1** показ «как на видео»: vercel.com → Sign Up → Hobby и имя → Continue with GitHub → Authorize Vercel → Add New… → Project → Import `sayt` → Configure Project → Deploy → сборка → Congratulations → страница проекта.
- **S2** сам: Add New… → Project → Import → Deploy (нажатия, указатель подсказывает).
- **S3** показ: правка → add, commit, push → в Deployments новая строка Building → Ready, сайт обновился сам; ветка `aloqa` → push → Preview со своей ссылкой, основной сайт прежний; в Pull Request — бот Vercel со ссылкой.
- **S4** предсказание, 3 раунда: push в main; push в ветку; Merge на GitHub.
- **S5** терминал, 3 раунда: `git push` (сайт обновится), `git switch -c rang`, `git push -u origin rang` (Preview).
- **S6** порядок: Continue with GitHub → Import → Deploy → commit → push.
- **S7** найди и почини, 3 раунда: pull вместо push; push main вместо ветки; футер для всех ушёл в ветку.
- **S8** своё: правка в ветке → push → Preview → Pull Request → Merge → основной сайт обновился.
- **E2** вывод и разгадка; мост к финальному проекту.
