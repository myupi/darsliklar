Программист · **Урок 7 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 1 замечание; остальное сверено.

**П1. S3 R2, причина `braces` — это не «пусто», а сломанный JSX.**
- `<HeroCard {name}="Uchqun" />` — синтаксическая ошибка, красная плашка Vite.
- У причины нет текста в разделе 3 — дописать:
  > «Unday emas: atribut nomi jingalak qavssiz yoziladi, qavs faqat qiymat uchun.»

**Проверено:**
- `this.props.name` в функции → ``Cannot read properties of undefined (reading 'props')`` — верно;
- `{props}` → «Objects are not valid as a React child»;
- `props.Name`, `kuch={75}` с `props.power` — пусто без ошибки;
- `"90" + 10` → «9010».
