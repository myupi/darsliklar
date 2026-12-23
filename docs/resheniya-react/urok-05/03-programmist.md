Программист · **Урок 5 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 3 замечания.

**П1. S8 R1 — `<footer />` это настоящий тег HTML.**
- React молча рисует пустой `<footer>`: ни предупреждения, ни ошибки, функция `footer` не вызывается. Ученик не поймёт, почему пусто.
- Предложение: у раунда своё объяснение после исправления — `s8.why[0]`.

**П2. S6 — предупреждений два, и они разные.**
- `<heroCard />` — с заглавной внутри: React пишет ``<heroCard /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.``
- `<herocard />` — всё маленькими: ``The tag <herocard> is unrecognized in this browser…``

Причина S3 `lower` и раунд S5 R3 должны показывать ту строку, что настоящая. Сверить оба на React 19.

**П3. S6 «Sahifa bo'm-bo'sh» — неточно.** Пусто только место карточки, остальная страница (`Header`) на месте.
- Предложение: «Kartochka o'rni bo'm-bo'sh».

**Проверено:**
- `HeroCard()` в фигурных скобках работает — причина `call` верно не засчитывает;
- `<HeroCrd />` — белая страница и ``ReferenceError: HeroCrd is not defined``;
- без `return` — `undefined`, пусто без ошибки.
