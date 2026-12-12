# Набор курса «Git и GitHub» (Уроки 2–14)

Урок 1 собран отдельно (`tools/git1/`). Уроки 2–14 — на этом наборе: учебный Git, терминал Git Bash, граф коммитов, симулятор GitHub.

## Сборка

```bash
node tools/gitkit/build.mjs 10        # один урок
node tools/gitkit/build.mjs 10,11     # несколько
node tools/gitkit/build.mjs all       # все 2–14
node tools/gitkit/test/run.mjs        # проверка движка Git (51 проверка)
```

`build.mjs` берёт тексты из решения (`docs/resheniya-git/urok-NN/02-redaktor.md`, раздел 3 — через `texts.mjs`, в урок попадают как `TX`), экраны `lessons/uNN.jsx` и стили `lessons/uNN.css`, кладёт исходник в `gen/` и собирает `lessons/git/<файл>.jsx` (канон `canon/git`). С урока 10 подключается симулятор GitHub (`gk-hub.jsx`, `gk-hub.css`).

| NN | файл | тема |
|---|---|---|
| 02 | 01q2-zachem-git | терминал: cd, ls |
| 03 | 02q1-pervyj-kommit | config, main, init, status |
| 04 | 02q2-pervyj-kommit | add и commit |
| 05 | 03q1-istoriya | log, diff |
| 06 | 03q2-istoriya | restore |
| 07 | 04q1-vetki | switch -c |
| 08 | 04q2-vetki | merge |
| 09 | 05q1-konflikt-i-github | конфликт |
| 10 | 05q2-konflikt-i-github | GitHub, вход, remote, push |
| 11 | 06q1-pages-i-pull | GitHub Pages |
| 12 | 06q2-pages-i-pull | clone и pull, два компьютера |
| 13 | 07q1-pull-request | Pull Request |
| 14 | 07q2-pull-request | финальный проект: портфолио (12 экранов) |

## Файлы

- `gk-engine.jsx` — учебный Git, чистые функции: `gkRun(S, line)` → `{ S, out, code, r }`, `r` — флаги для разбора ошибки (`noUrl`, `rejected`, `divergent`, `editor`, `near`…). Состояние `S`: файловая система, `cwd`, репозитории, `cfg` (`pull.rebase` → `pullRebase`), `hub` — сторона GitHub (репозитории, ветки, Pages, Pull Request), `proj` — папка проекта (по умолчанию `sayt`, в финале `portfolio`). Слияние — настоящий diff3 (`gkMerge3`); `merge` и `commit` без `-m` и `pull` двух разошедшихся историй без `--no-edit` отвечают «hint: Waiting for your editor…»; разошедшийся `pull` без `pull.rebase` — «Need to specify how to reconcile divergent branches».
- `gk-ui.jsx` — терминал `GTerm`, дерево `GTree`, граф `GGraph` (main — нижняя полоса, ужимается по месту), окно сайта `GPage` (`ci` — компьютер прощает регистр букв в именах файлов, Pages — нет), конфликт как в VS Code `GConflict`, правки сайта `GK_ED`, готовые истории `gkSiteHist`.
- `gk-hub.jsx` — симулятор github.com: `GHub` (главная, новый репозиторий, пустой репозиторий с адресом, файлы и кнопка Code, Settings → Pages, новый запрос, страница запроса с вкладками), указатель `data-pt` (курсор на компьютере, палец на телефоне), вход через VS Code `GVsSign`, сайт по адресу Pages или 404 `GPagesSite`, значок сборки `GPagesBadge`, короткий список файлов `GHubFiles`; шаги показа `ghSet` / `ghClick` / `ghType`.
- `gk-screens.jsx` — виды экранов: `show`, `guess`, `predict` (раунды, близнецы, `noOf` — свой разбор для каждого варианта), `fill`, `fix`, `order`, `own`, `tf`, `final`, `tap`, `conf` (конфликт кнопками или вручную), `hub` (задание по шагам на GitHub и в терминале; `later` — сборка Pages заканчивается сама). Свой экран — `Comp` в описании экрана.

## Два компьютера (Урок 12)

Оба состояния — в одном `S`: второй компьютер лежит в `S.other = { S, hist }`, общий GitHub — `S.hub`. `pcSwap` меняет местами и переносит `hub`; вкладки «Uy» / «Maktab» — `PcTabs`.

## Проверка

```bash
node tools/bootstrap/sweep.mjs --course git --lessons <файлы через запятую> --screens 0-11 --sizes 360x640,768x1024,1280x720 --langs uz,ru,en --base http://localhost:5176 --out <папка>
```

Узбекские строки экранов пишутся через `P(…)` — `tekshir.mjs` их не видит; проверять копией с заменой `P(` на `L3(`.
