Программист · **Урок 27 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 3 замечания; открытый вопрос раздела 2 закрыт.

**П1. S4 — пустые клетки.**
- R1 `fetch` (`axios.fetch(url)`): ``TypeError: axios.fetch is not a function``.
- R2 `users` — ввод `users`. До S5 такой коробки нет: ``Uncaught (in promise) ReferenceError: users is not defined``.

**П2. Promise в `tools/jsengine` нет** (проверено: ни `Promise`, ни `then`). Добавить:
- микрозадачи;
- `then`, а для Урока 28 — `catch` и `finally`;
- вид `Promise {<pending>}` в консоли.

С тестами, как для таймеров Урока 41 JS.

**П3. «Serverda yangi mehmon» — учебный сервер, не JSONPlaceholder.**
- Настоящий JSONPlaceholder запись не сохраняет: POST отвечает 201, но `/users` дома всегда 10.
- В лампочке S5 одной фразой: «bu darsdagi o'quv server, haqiqiy JSONPlaceholder yangi mehmonni saqlamaydi».
- Иначе ученик дома не повторит и решит, что ошибся.

**Проверено:**
- `axios.post` → 201 и `{ id: 11 }`;
- объект ответа `{ data, status, statusText, headers, config }`;
- `setUsers(res)` → ``users.map is not a function``;
- `useState()` + `map` → ``Cannot read properties of undefined (reading 'map')``;
- запрос в теле → запросы без конца (без ошибки React: ответ приходит позже);
- `<h1>{user.name}</h1>` без проверки → ``Cannot read properties of null (reading 'name')`` (начальное `null`).
