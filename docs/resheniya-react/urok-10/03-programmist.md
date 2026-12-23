Программист · **Урок 10 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 1 замечание; остальное сверено.

**П1. S7 R2 `quotedDash` — в консоли будет предупреждение.**
- `style={{ "background-color": "gold" }}` правда красит: React ставит свойство, браузер понимает имя с дефисом.
- Но React в dev пишет ``Unsupported style property background-color. Did you mean backgroundColor?``
- Пометка `okQuoted` должна сказать про жёлтую строку, иначе ученик увидит её без объяснения.

**Проверено:**
- `style="background: gold"` в React 19 — ошибка, белая страница: «The `style` prop expects a mapping from style properties to values, not a string» (сверить точный хвост сообщения);
- `{ font-size: 20 }` — синтаксис, плашка Vite;
- `import "./ShopButton"` подхватывает `.jsx`, стиля нет;
- число в `fontSize` и `width` — пиксели;
- CSS глобальный — мост к Уроку 11 честный.
