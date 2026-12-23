Программист · **Урок 18 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 2 замечания — в таблице S3 R2 два исхода неверны.

**П1. `noValue` (`setName(event.target)`) — белая страница, а не текст в поле.**
- В state попадает сам элемент. Строка `<p>Salom, {name}!</p>` рисует DOM-узел.
- React падает: ``Objects are not valid as a React child``. Белая страница с первой же буквой.
- Текст причины («Maydonning o'zi berildi, matni emas») верный, меняется только столбец «что видно».

**П2. `noTarget` (`setName(event.value)`) — поле не пустеет.**
- `value` становится `undefined`, React перестаёт управлять полем.
- Буквы в поле **остаются** (DOM держит их сам), но приветствие пустое.
- В консоли: ``A component is changing a controlled input to be uncontrolled``.
- Видно так: «пишу — в поле есть, а Salom, ! пустое».

**Проверено:**
- `value` без `onChange` → поле только для чтения и ``You provided a `value` prop to a form field without an `onChange` handler…``;
- `handleChange()` → ``Cannot read properties of undefined (reading 'target')`` при загрузке;
- `onchange` → ``Invalid event handler property `onchange`. Did you mean `onChange`?``;
- `onInput` в React работает так же.
