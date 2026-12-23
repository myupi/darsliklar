Программист · **Урок 16 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 3 замечания, одно о том, что ученик правда увидит.

**П1. S3 R2 — ответ `{item}` даёт пустую страницу, а не «слова слиплись».**
- Поле стоит после `=>`. Ввод `{item}` — это тело-блок: `(item) => {item}` возвращает `undefined`, список пуст (ловушка S5 R2).
- Слова «слипаются» от ввода `item` без скобок.
- Предложение:
  - `noLi` — `item`;
  - новая причина `block` — `{item}` или `{<li>{item}</li>}`:
    > «Oz qoldi! Strelkadan keyin jingalak qavs ochildi, endi u funksiya tanasi: return yo'q, sahifa bo'sh. Qavssiz li tegini yozing.»

**П2. S3 R2 `noBraces` — «item» не пять раз.**
- В массиве четыре вещи (три + «sehrli tosh»): «item» четыре раза.
- В скрытом прогоне — столько, сколько там вещей. Написать «столько раз, сколько вещей».

**П3. S6 — код удаления в показе свернуть.**
- Кнопка «удалить» требует `setItems(items.filter(…))` — состояние со списком будет только в Уроке 20.
- В показе видны `map` и `key`, строки удаления свёрнуты («o'chirish kodi ▸»).

**Проверено:**
- `forEach` → `undefined` → пусто;
- `filter(toLi)` → массив строк слитно;
- `find` → одно слово;
- `Map` → ``items.Map is not a function``;
- ``Each child in a list should have a unique "key" prop.`` и ``Encountered two children with the same key, `qilich`.``;
- `key={index}` + неуправляемая галочка → «прыжок» — честный эффект.
