Программист · **Урок 29 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 2 замечания, одно меняет раунд.

**П1. S10 R1 — «вернуть строку в `.gitignore`» не уберёт `node_modules` с GitHub.**
- Если папка уже закоммичена, Git продолжает её хранить. Убрать — `git rm -r --cached node_modules`, а этого не проходили (курс Git — только ежедневное).
- Предложение: поломку ловим **до** коммита. `git status` показывает тысячи файлов `node_modules`, в `.gitignore` стёрта строка. Ученик чинит `.gitignore`, `git status` снова чистый.

**П2. S4 — в дереве будут и другие файлы.**
- Настоящий проект Vite: `public`, `src`, `.gitignore`, `eslint.config.js`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, `README.md`, `node_modules`, `dist`.
- Правило ответа: уходит всё, кроме `node_modules` и `dist`. Особенно `package-lock.json` — по нему `npm install` ставит те же версии.
- Причина `missed` — для любого из них.

**Проверено:**
- `.gitignore` от Vite уже содержит `node_modules` и `dist`;
- `npm create vite` не делает `git init`;
- Vercel с пресетом Vite без `rewrites`: прямой `/shop` → `404: NOT_FOUND`;
- с `rewrites` `/abc` уходит в `index.html` → наша страница 404 из Урока 23;
- регистр импорта: на Mac / Windows dev работает, сборка на Linux — ``Could not resolve "./pages/shop" from "src/App.jsx"`` (сверить);
- размер `node_modules` — сверить на живом проекте.
