Программист · **Урок 21 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 2 замечания; открытый вопрос раздела 2 закрыт.

**П1. S1 — фильтр по новому тексту, а не по `query`.**
- В обработчике `setQuery(text); setHeroes(heroes.filter(…))` внутри `filter` должен стоять `text`.
- Если там `query`, он ещё старый: фильтр отстаёт на одну букву, и крючок покажет странное.

**П2. S4 R1 — пустые столбцы «что видно».**
- `reversed` (`query.includes(hero.name)`): «Ro» не содержит «Robo» — пусто. Даже при пустом поиске никого нет: `"".includes("Robo")` — `false`.
- `arr` (`heroes.name.includes(query)`): `heroes.name` — `undefined`. Белая страница, ``Cannot read properties of undefined (reading 'includes')``.
- `noReturn` (`{ hero.name.includes(query) }`): тело-блок без `return`, список пуст.

**П3. Раздел 2, «`includes`, `toLowerCase` — проверить в `tools/jsengine`»** — есть (`STR_M`, `ARR_M` в `jsengine-core.jsx`). Нужны только случаи урока в тестах.

**Проверено:**
- `hero.includes` → ``hero.includes is not a function``;
- `query.map` → ``query.map is not a function``;
- `"abc".includes("")` → `true`;
- `setHeroes(filter)` теряет героев навсегда — честно.
