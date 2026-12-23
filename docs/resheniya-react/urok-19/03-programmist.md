Программист · **Урок 19 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 2 замечания — неверные исходы ошибок.

**П1. Вызов `onBuy()` в ребёнке — не ``Too many re-renders``.**
- Касается S3 R2 `called` и S4 R3.
- `Too many re-renders` — когда компонент меняет **свой** state во время отрисовки. Это верно для `onBuy={buy()}` в `App` (S3 R1, S8 R2).
- Ребёнок, вызывающий функцию **родителя** при отрисовке, даёт другое:
  - сначала ``Cannot update a component (`App`) while rendering a different component (`BuyButton`)``;
  - затем цикл обрывается ``Maximum update depth exceeded``.
- Точный вид сверить с живым React 19. Вариант S4 R3 и показ S3 R2 — по нему; текст `s3.no.called` (про цикл) остаётся верным.

**П2. S7 R1 `noValue` (`onChange(e)`) — белая страница.**
- В `query` попадает объект события. `HeroList` рисует «Qidiruv: {query}», React падает: ``Objects are not valid as a React child``.
- Это не «[object Object]» в строке. Тот же случай, что `event.target` в Уроке 18.

**Проверено:**
- `onBuy={buy()}` в `App` → ``Too many re-renders`` (свой `setCoins` при отрисовке);
- `onClick={buy}` вместо `onBuy` → кнопка мёртвая, prop не тот;
- `buy` в ребёнке → ``buy is not defined``;
- `(e) => onChange` без вызова → поле не печатает;
- функции-props в DevTools — `onBuy: ƒ buy()`.
