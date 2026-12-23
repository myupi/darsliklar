Программист · **Урок 22 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 3 замечания.

**П1. S4 R1 — пустые столбцы и недостижимая причина.**
- `bare` (`element={Shop}`): функция вместо элемента. Страница пуста, в консоли ``Functions are not valid as a React child``.
- `str` (`element={"Shop"}`): строка — допустимое содержимое. На странице просто слово **«Shop»** вместо лавки. Это и показать.
- `lower` (`<shop />`): пусто и ``The tag <shop> is unrecognized in this browser``.
- `noImport` поле дать не может: импорт в коде есть. Перенести в S10, где ученик сам пишет `import`.

**П2. S9 R1 — первой упадёт `Link`, а не `Routes`.**
- Меню с `Link` стоит выше `Routes`, поэтому первая ошибка будет ``useHref() may be used only in the context of a <Router> component.``
- Сверить с живым v7. Текст раунда и вариант — по тому, что покажет.

**П3. S5 R3 — текст ошибки.**
- `Route` вне `Routes`: ``A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.``
- Сверить с v7.

**Проверено:**
- `shop.html` в корне Vite отдаёт как есть, `<Shop />` — неизвестный тег, пусто;
- `/kontakt` → ``No routes matched location "/kontakt"``;
- `Link` — `pushState` без перезагрузки, `<a href>` — перезагрузка, state сброшен;
- Vite dev отдаёт `index.html` на любой адрес.
