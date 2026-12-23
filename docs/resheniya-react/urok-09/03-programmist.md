Программист · **Урок 9 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 3 замечания — 2 о неправде, 1 о недостижимой причине.

**П1. S9, причина `sizeText` — неправда.**
- В react-icons `size="40"` работает: значение уходит в `height` и `width` SVG, звезда 40 px.
- Сказать «son jingalak qavsda bo'lsin», когда на экране всё вышло, — ученик увидит противоречие.
- Предложение: засчитывать с пометкой.

**П2. S8 R3 `size="big"` — в консоли Chrome есть ошибка.**
- ``Error: <svg> attribute height: Expected length, "big".`` Иконка остаётся обычного размера (1em).
- Показать эту строку: «размер не понят» видно, а не только сказано.

**П3. S6 — `noBraces` недостижима.**
- Поле внутри `{ ¤ }`, убрать скобки ученик не может (та же история, что в Уроке 8).
- `fullPath` возможна только в R2.
- Предложение: в S6 R1 причины `case`, `other`; в R2 — `prefix`, `fullPath`, `case`. `noBraces` остаётся в S8 R2, где её правда можно сделать.

**Проверено:**
- `npm i` = `npm install`;
- «added 1 package»;
- `Failed to resolve import "react-icons/fa"` без установки;
- `does not provide an export named 'GiBroadsword'` при `fa`;
- Vite после установки — `new dependencies optimized` и перезагрузка;
- имена: FaStar, FaCoins — `fa`; GiBroadsword, GiCheckedShield — `gi`. Сверить при сборке.
