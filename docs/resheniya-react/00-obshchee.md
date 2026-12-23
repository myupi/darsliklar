Методист + редактор узбекского + программист · Область: курс «React» целиком (`lessons/react/_course.js`, 30 тем) — общее решение для всех сценариев
Запуск: 14.12.2026 · Без агентов. Заказчик: «даю 3 роли — методист, узбекский и программист… пишешь сценарий сообща», «напиши сценарий всех уроков по реакту».

**Главенство:** решения заказчика в `_course.js` > этот файл > сценарий темы (`urok-NN.md`). В сценарии темы: раздел 4 «Общее решение» > раздел 3 (тексты дословно) > разделы 1–2.

**Итог:** passed — общие правила курса согласованы, сценарии тем 1–30 написаны по ним.

## 1. Номера и файлы
Ученику и заказчику — только сквозной «Урок N» (N = 1…30). Файл сценария — `docs/resheniya-react/urok-NN.md`, NN = N.

| Урок N | Файл урока |
|---|---|
| 1 | `lessons/react/01q1-chto-takoe-react.jsx` |
| 2 | `lessons/react/01q2-chto-takoe-react.jsx` |
| 3…30 | `lessons/react/<N−1>-<slug>.jsx` (Урок 3 → `02-jsx.jsx`, Урок 30 → `29-final-proekt.jsx`) |

## 2. Кто ученик и на что опираемся (методист)
- 11–14 лет, у ученика уже ноутбук (как в Git), урок проходит сам.
- Прошёл HTML, CSS, Bootstrap, JS (43 темы), Git (15 тем: терминал, commit, push, Vercel).
- Из JS **знает:**
  - коробки `let` / `const`, функции по имени, параметры, `return`;
  - массивы, объекты через точку, `push`;
  - `forEach` / `find` / `filter` / `map` с функцией по имени;
  - шаблонные строки, `event.target`, `.value`, `submit` и `preventDefault()`;
  - `setTimeout` / `setInterval`.
- Из JS **не знает** — вводим в React одной идеей за раз:

| Новое | В каком уроке |
|---|---|
| `import` / `export` | 6 |
| деструктуризация объекта `{ name }` в параметрах | 8 |
| деструктуризация массива `[coins, setCoins]` | 13, одна идея: «useState отдаёт пару» |
| стрелочная функция `() =>` | 12 — сначала как короткая запись функции, затем внутри `onClick` |
| тернарный `? :` и `&&` в JSX | 15 |
| `includes`, `toLowerCase` | 21 |
| `.then` / `.catch` / `.finally` | 27–28 |

  Вывод: до Урока 12 стрелок в коде нет. Обработчики — функциями по имени, как `addEventListener(..., start)` в JS. `map` до Урока 12 не нужен.
- **Сюжет курса — фан-сайт игры «Kodi Run»** из курса JS. Коди переносит сайт игры на React. Тот же сайт растёт от урока к уроку:
  - карточки героев: Kodi, Robo, Uchqun, Bulut — «сила» и «монеты»;
  - лавка: qilich, qalqon, kalit, sehrli tosh;
  - счётчик монет;
  - поиск героя;
  - страницы «Bosh sahifa / Qahramonlar / Do'kon»;
  - два языка;
  - список игроков с сервера (JSONPlaceholder `/users`).

  Ученик в конце строит свой сайт (Урок 30).
- **Каждая тема — одна загадка:** Коди уверенно ошибается, разгадка — внутри урока или в выводе. Имён персонажей кроме Коди в репликах нет.
- **Дуга темы (9–10 экранов):** крючок с загадкой → показ → предсказание → сам (поле в строке, 2–3 раунда) → показ 2 → сам 2 / сборка из кусочков → «найди и почини» (2–3 раунда) → своё задание с чек-листом → вывод. Помощь 1-2-3 на показах. Сначала показ, потом сам. Задания называют цель, а не диктуют код.

## 3. Где ученик работает (программист)
Решение заказчика 14.12.2026 — симулятор, как в Git. Страница — настоящий React.

### Окна сцены (облик «Редактор», светлые, кроме окна кода)
- **VS Code** (тёмный, как в Git, тема Dark Modern):
  - слева проводник проекта `kodi-run/` — `src/App.jsx`, `src/main.jsx`, `src/components/…`, `index.html`, `package.json`, `node_modules` (свёрнута, серая);
  - вкладки файлов;
  - внизу терминал Git Bash.
- **Chrome** с адресом `localhost:5173`. Как в Vite, ошибку сборки показывает красная плашка поверх страницы (Vite error overlay). Предупреждения React — в консоли DevTools.
- **«React DevTools — Components»** (с Урока 13): дерево компонентов и рядом props и state выбранного. Это «Память» курса: невидимое становится видимым. После `setCoins` число мигает, компонент вспыхивает («qayta chizildi»).

### Движок `tools/rxengine/` (пишется к Уроку 3)
- Разбор подмножества JSX и JS курса поверх `tools/jsengine`. Тот уже честно выполняет функции, массивы, объекты, `map` / `filter`, шаблонные строки, события.
- Новое:
  - JSX → дерево элементов;
  - компоненты-функции, props, `children`;
  - хуки `useState` / `useEffect` (порядок вызовов, перерисовка, StrictMode — двойной эффект при `npm run dev`);
  - модули `import` / `export` между файлами проекта;
  - «пакеты» `react-icons`, `styled-components`, `react-router`, `i18next` / `react-i18next`, `axios`. Это маленькие честные копии только тех возможностей, что проходим. Не установлен пакет — ошибка Vite, как в жизни.
- Дерево рисует **настоящий React** урока — `React.createElement` в окне Chrome, в iframe без скриптов, CSS честный. Вес урока ≤ 400 КБ gzip, поэтому Babel и настоящие библиотеки в урок не кладём.

### Тексты ошибок
Только настоящие, сверить с живыми Vite + React 19 при сборке урока.

| Где | Текст |
|---|---|
| Vite / Oxc | `Adjacent JSX elements must be wrapped in an enclosing tag`, `Expected corresponding JSX closing tag for <img>`, `Failed to resolve import "./Card" from "src/App.jsx". Does the file exist?` |
| Браузер | `The requested module '/src/Card.jsx' does not provide an export named 'Card'` |
| React | `Invalid DOM property \`class\`. Did you mean \`className\`?`, `The tag <card> is unrecognized in this browser…`, `Too many re-renders. React limits the number of renders to prevent an infinite loop.`, `Each child in a list should have a unique "key" prop.`, `Objects are not valid as a React child…`, `Invalid hook call…` |

### Терминал
Как в Git, `tools/gitkit` — ответы правдоподобные и короткие:
- `npm create vite@latest`;
- `npm install` / `npm install <пакет>` — «added N packages», папка `node_modules` растёт;
- `npm run dev` — «VITE vX ready … Local: http://localhost:5173/»;
- `npm run build` (Урок 29), `git …`.

Вопросы `create-vite` и номер версии Node LTS сверить с живыми при сборке Урока 2. В Уроке 29 — GitHub и Vercel из `tools/gitkit` (симулятор `gk-hub.jsx`, Vercel из Урока 14 Git).

## 4. Узбекский (редактор)
- Узбекский пишется первым, живой речью Коди (навык `/uzbekcha`), «Siz», апостроф ASCII.
- **В сценарии темы:**
  - дословно на узбекском — реплики, строки заданий, загадка, мост;
  - на трёх языках — META и подписи;
  - русский и английский реплик пишутся при сборке урока тем же смыслом и той же длиной.
- **Словарь курса React** (дополняет `lugat.md` и слова JS):

| Понятие | Узбекский | Пример |
|---|---|---|
| компонент | **komponent** | komponenti, komponentni, komponentlar |
| props | **props** (англ., аффикс — к узбекскому слову) | «props orqali», «props ichidagi name» |
| state | **holat** (state) | «useState — holat, ya'ni komponent eslab qoladigan qiymat» |
| перерисовать | **qayta chizmoq** | «React sahifani qayta chizdi» |
| родительский / дочерний | **ota komponent / bola komponent** | |
| библиотека, пакет | **kutubxona**, **paket** | «npm kutubxonasi», «axios paketi» |
| команда терминала | **buyruq** | как в Git |
| обработчик | **bosilganda ishlaydigan funksiya** | |
| стрелочная функция | **strelkali funksiya** | |
| запрос / ответ / сервер | **so'rov / javob / server** | как в JS |
| загрузка | **yuklanmoqda** | |
| адрес страницы | **manzil** | |
| страница сайта | **sahifa** | |
| переменная, массив, объект, событие | **quti, massiv, obyekt, hodisa** | как в JS |
| true / false | **boolean** | как в JS: «boolean, ya'ni ha yoki yo'q» (раунд Урока 14; не «rost-yolg'on») |
| «истинное» значение (truthy) | **true kabi hisoblanadi** | как в JS (раунд Урока 28); не «rost» |
| флажок (checkbox) | **galochka** | как в Bootstrap и JS (раунд Урока 16) |
| метод массива | без термина: «massiv, nuqta, map» | как в JS; слово «usul» не вводим (раунд Урока 16) |
| знак `/` | **qiya chiziq** | как в HTML, CSS, JS, Git (раунд Урока 22); не «qiyshiq» |
| hook (`useState`, `useParams`…) | **funksiya**: «useParams funksiyasi» | слово «hook» в речи не вводим (раунд Урока 23); в подписях DevTools — как есть |
| зеркало | **ko'zgu** | «oyna» — только окно (раунд Урока 25) |

- **Английские слова** — латиницей и без аффикса: «useState funksiyasi», «className atributi», «App komponenti», «JSX kodi», «npm buyrug'i». Нельзя «useStateni», «propsni».
- **Речь:**
  - знаки вслух — словами («teng», «katta qavs», «jingalak qavs»);
  - `=>` — «strelka»;
  - `{}` — «jingalak qavslar»;
  - `<>` — «bo'sh teg».
- **Английское имя + апостроф + аффикс** допустимо: «JSX'da», «HTML'da», «React'ga», «className'ni» (решение в Уроке 3); через пробел или слитно — нельзя.
- **Тире в узбекской речи не ставим** (движок делает из него точку): «React bu JavaScript kutubxonasi», пояснение — «ya'ni … degani» (`tekshir.mjs`).
- **Зачины чередуем** (раунд Урока 1, уточнено в раунде Урока 2, 14.12.2026): каждый урок для ученика — новый день, поэтому приветствие нужно, но разное: «Salom!» — не чаще раза на 5–6 уроков, иначе «Yana ko'rishdik!», «Xush kelibsiz!», «Qaytganingizdan xursandman!» или сразу к делу; через урок — без приветствия, сразу к сюжету. Загадку открывают по кругу: «Menimcha,» · «Ishonchim komil:» · «Men aniq bilaman:» · «O'ylashimcha,» · «Menga shunday tuyuladi:» · «Taxminim bunday:» (Урок 1 — «Men esa shunday o'ylayman»). «Bir do'stim aytdi» — не чаще раза на пять уроков. Слитный аффикс к «JavaScript» («JavaScriptni») скрипт не ловит — проверять глазами.
- **«class», не «klass»** (раунд Урока 3), как в CSS и Bootstrap. **Полоска — «chiziq», дефис — «chiziqcha»** (раунд Урока 10).
- **Ключ объекта — «xususiyat»** (раунд Урока 4), как в курсе JS; не «nom» — путается с именем героя.
- **Пути картинок в данных — с «/»** (`"/robo.png"`, файлы в `public/`), иначе на страницах Router (`/hero/robo`) картинка ищется в `/hero/robo.png`.
- **Длина:** реплика ≤ ~25 с. Показ — не дольше ~30–40 с речи (ужатие Bootstrap / Git / JS); длиннее — дробить на слайды. Итог — разгадка + короткий вывод к каждой плашке + мост вопросом.

## 5. Общее для сборки
- Облик «Редактор», голос по языку, «Контракт v1», `useLmsPlatform`. Тексты — в `rN.src.jsx` / `rN.texts.part.jsx`.
- Защита `say-hide-guard` — подключить курс React: ученик печатает имена, и слово ученика в разборе — только в метках `sayHide`.
- Курс под ноутбук (как Git): проверять на 1280×720 и 1440×900, телефон не доводить.
- Каждая тема заканчивается мостом к следующей: `UI.next` = META следующей темы.
- Не забыть (решения заказчика):

| Урок | Что не забыть |
|---|---|
| 2 | `create-vite` — React + JavaScript «как на видео» |
| 22–23 | `react-router`, старое имя `react-router-dom` — одной фразой |
| 25 | двойной `console.log` при `npm run dev` |
| 26–28 | JSONPlaceholder |
| 29 | готовый `vercel.json` |
