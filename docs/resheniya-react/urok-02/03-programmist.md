Программист · **Урок 2 React**, к черновику v1 и замечаниям редактора
14.12.2026 · файлы не менял.

**Итог:** 5 замечаний — 2 мешают сборке, 3 о правде на экране.

**П1. S1 — конфликт имён папок.**
- В S1 папка `kodi-sayt` с `App.jsx`, в Уроке 1 показан `kodi-run/src/App.jsx`.
- В S5 ученик создаёт `kodi-run` на рабочем столе. Если папка из S1 тоже называется `kodi-run`, `create-vite` спросит «Target directory "kodi-run" is not empty».
- Предложение: в S1 папка `namuna` (образец из Урока 1) с `index.html` и `src/App.jsx`.

**П2. S3, причина `case` — на Windows, скорее всего, неправда.**
- Git Bash на Windows ищет `node.exe` без учёта регистра: `Node -v` может напечатать версию, а не `command not found`.
- На Mac — `command not found`. Сверить на живом Windows.
- Если работает — засчитывать с пометкой «kichik harf bilan yozing».

**П3. S8.help[2] — Wi-Fi вводит в заблуждение.** «Uy ichida ishlaydi» — а `localhost` не откроется даже с телефона в той же квартире на том же Wi-Fi.
- Предложение: сравнение, где «только этот компьютер»: личный дневник на своём столе.

**П4. S5/S6 — вопросы `create-vite` 2025–2026.**
- Может быть ещё вопрос «Use rolldown-vite (Experimental)?» — в показе отвечаем No.
- Вариантов в списке больше: «TypeScript + SWC», «JavaScript + SWC», ссылки на другие шаблоны. Причины S6 должны их покрыть: `extra` — любой «JavaScript + …».
- Тексты — снять с живого `create-vite` на день сборки (как и было записано).

**П5. S7 — тексты ошибок сверить.**
- `npm run dev` на рабочем столе — без `package.json` npm пишет про отсутствующий `package.json` (ENOENT), а не только `Missing script`.
- `vite` без `npm install` в Git Bash — `sh: vite: command not found` или `'vite' is not recognized…`.
- Снять оба на живом; реплики причин (`devFirst`, `devBeforeInstall`) от этого не меняются.

**Проверено:**
- Node LTS на декабрь 2026 — v26 (сверить при сборке);
- `.gitignore` от `create-vite` с `node_modules` и `dist` есть;
- HMR-строка `[vite] hot updated` верна.
