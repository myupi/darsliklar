Методист + редактор узбекского + программист · **Урок 29 «Сайт в интернете: GitHub и Vercel»** (`lessons/react/28-sajt-v-internete.jsx`, n: 28), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-29/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет. Заказчик просил не забыть Vercel и `vercel.json` (14.12.2026).

## 1. Методист
- **Знает:**
  - Git: `init`, `add`, `commit`, `push`, `remote`, GitHub (курс Git, темы 3–11);
  - Vercel: вход через GitHub, Import, Deploy, Preview у веток (Git, тема 14);
  - Router (Уроки 22–23);
  - `npm run dev` (Урок 2).
- **Новое:**
  - `npm run build` и папка `dist` (что попадает в интернет);
  - `.gitignore` с `node_modules` и `dist` — уже есть от Vite;
  - Vercel сам ставит пакеты и собирает (пресет Vite);
  - **404 на страницах Router при открытии адреса напрямую** и готовый `vercel.json`;
  - каждый `push` — новая версия сайта.
- **Цели:**
  1. В интернет идёт не `src`, а собранный `dist`. Собирает Vercel сам.
  2. `node_modules` не кладут в GitHub — он огромный, `npm install` восстанавливает его по `package.json`.
  3. Сайт с Router на Vercel: внутри по `Link` работает, а прямой адрес `/shop` или обновление страницы дают 404 — сервер ищет файл `shop`.
  4. `vercel.json` с `rewrites` отправляет все адреса на `index.html`, а дальше решает Router.
  5. `push` → Vercel собирает → новая версия по тому же адресу.
- **Загадка:** «сайт работает у меня на `localhost` — значит, точно так же заработает в интернете». Разгадка — S7.
- **Дуга (11 экранов):** S1 крючок → S2 показ `npm run build` → S3 показ `.gitignore` → S4 предсказание «что попадёт в GitHub» → S5 показ «на GitHub» (как на видео) → S6 показ «Vercel» (как на видео) → S7 показ «404» → S8 показ `vercel.json` → S9 порядок «обновить сайт» → S10 найди и почини → E1.

### Карточки
- **S1 · HOOK.**
  - Сайт Kodi Run с поиском, страницами, языками и гостями готов. Друг пишет: «ссылку дай!».
  - Коди отправляет `http://localhost:5173/shop`. Ученик нажимает ссылку на «телефоне друга» — «Bu saytga ulanib bo'lmadi».
  - `localhost` — «этот компьютер». Подводка.
- **S2 · SHOW «npm run build».**
  - Терминал: `npm run build` → вывод Vite (`dist/index.html`, `dist/assets/index-….js`, `built in 1.2s`). В дереве — папка `dist`: один `index.html` и сжатые файлы.
  - «Brauzer JSX'ni bilmaydi; build uni oddiy JavaScript'ga aylantiradi».
  - Одной строкой: `npm run preview` показывает собранный (как в Уроке 25).
  - Помощь 1-2-3.
- **S3 · SHOW «.gitignore».**
  - В дереве `node_modules` (размер ~80 МБ, 30 000 файлов) и `.gitignore`. В `.gitignore` уже есть `node_modules` и `dist` — Vite написал сам.
  - `git status` — их нет в списке. Объяснение: `package.json` — «список покупок», `npm install` по нему всё скачает.
  - Ссылка на курс Git: `.gitignore` обещан был здесь.
- **S4 · PREDICT «Что попадёт в GitHub»** (раунды-нажатия по дереву): отметить, что уйдёт в `git push`:
  - `src` ✓;
  - `package.json` ✓;
  - `index.html` ✓;
  - `node_modules` ✗;
  - `dist` ✗;
  - `.gitignore` ✓;
  - остальные файлы дерева (`public`, `package-lock.json`, `vite.config.js`, `eslint.config.js`, `README.md`) ✓.

  Промах — своя причина.
- **S5 · SHOW «На GitHub»** (как на видео, симулятор Git и github.com из курса Git):
  - в терминале VS Code: `git init`, `git add .`, `git commit -m "Kodi Run sayti"`;
  - на GitHub — New repository `kodi-run`;
  - `git remote add origin …`, `git push -u origin main`;
  - на github.com — файлы без `node_modules`.

  Коротко: «Git kursida qilgandik».
- **S6 · SHOW «Vercel»** (как на видео, симулятор vercel.com из Урока 14 курса Git):
  - Add New → Project → Import `kodi-run`;
  - Framework Preset — **Vite** (сам);
  - Build Command `npm run build`, Output `dist`;
  - Deploy → лог: `npm install`, `vite build`, Ready;
  - адрес `kodi-run.vercel.app`.

  Курсор открывает — главная работает, по меню `Do'kon` работает.
- **S7 · SHOW «404».**
  - Друг открывает ссылку `kodi-run.vercel.app/shop` прямо (или нажимает «обновить» на `/shop`) — Vercel 404 NOT_FOUND.
  - Почему: на сервере нет файла `shop`, есть только `index.html`; на `localhost` Vite сам отдавал `index.html` на любой адрес.
  - Разгадка: «localhost va internet bir xil emas».
- **S8 · SHOW «vercel.json».**
  - В корне проекта файл `vercel.json`: `{ "rewrites": [ { "source": "/(.*)", "destination": "/index.html" } ] }` — даём **готовым**: «har qanday manzil — index.html, qolganini Router hal qiladi».
  - `git add`, `commit`, `push` → Vercel сам собирает новую версию (Building → Ready). `/shop` напрямую — открылся. `/abc` — наша страница 404 из Урока 23.
- **S9 · ORDER «Обновить сайт».**
  - Ученик расставляет шаги: поменять текст в `src` → посмотреть в `npm run dev` → `git add .` → `git commit -m "…"` → `git push` → Vercel Building → новый сайт.
  - Лишние: «`node_modules`'ni yuklash», «`dist`'ni GitHub'ga qo'yish».
  - Проверка — анимация по порядку.
- **S10 · FIX** (3 раунда, в репозитории на GitHub):
  - R1 — **до коммита**: `git status` показывает тысячи файлов `node_modules`, в `.gitignore` стёрта строка → вернуть её (закоммиченную папку пришлось бы убирать `git rm --cached` — этого не проходили);
  - R2 — `vercel.json` с опечаткой `"destination": "/index.htm"` → 404 везде;
  - R3 — Vercel «Build Failed»: в коде `import Shop from "./pages/shop"` при файле `Shop.jsx` — на Windows и Mac работало, на сервере Linux регистр важен. Исправить импорт.
- **E1** — плашки: build va dist · .gitignore · push → Vercel · vercel.json · har push yangi versiya. Мост к финальному проекту.

## 2. Программист
- **Симуляторы:** терминал, GitHub и Vercel — из `tools/gitkit` (`gk-hub.jsx`, `u14.jsx`), курсор показа. Мир урока: проект `~/Desktop/kodi-run`.
- **Vercel — пресет Vite.** Без `vercel.json` прямой адрес SPA даёт `404: NOT_FOUND` (вид страницы — как настоящий). `rewrites` — по документации Vercel, сверить формат.
- **Регистр в импорте (S10 R3)** — честный случай: Vercel собирает на Linux. Лог ошибки Vite: `Could not resolve "./pages/shop" from "src/App.jsx"` — сверить текст.
- **Нет 2FA и паролей** — всё симулятор (вход как в Git-уроке 14).
- **Размер `node_modules`** — честная цифра для `react` + `react-router` + `axios` + `i18next` + `styled-components` + `react-icons` (~80–120 МБ; сверить на живом проекте и подставить).

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("29-dars. Sayt internetda: GitHub va Vercel", 'Урок 29. Сайт в интернете: GitHub и Vercel', 'Lesson 29. Your site online: GitHub and Vercel')
UI.next → L3("Yakuniy loyiha", 'Финальный проект', 'Final project')
```
**S1**
- s1.say[0] uz: "Qaytganingizdan xursandman! Saytimiz tayyor: qidiruv, sahifalar, uch til va serverdan mehmonlar. Do'stim havolani so'radi. Men unga localhost havolasini yubordim. Qani, do'stimning telefonida oching."
- s1.ask uz: "Do'stning telefonida havolani bosing"
- s1.say[1] uz: "Ulanib bo'lmadi! localhost bu shu kompyuter degani. Do'stimning telefoni uchun localhost uning telefonining o'zi. Sayt internetda bo'lishi kerak."

**S2**
- s2.say[0] uz: "Brauzer JSX'ni bilmaydi. npm run build buyrug'i saytni yig'adi va oddiy JavaScript'ga aylantiradi. Natija dist papkasida: bitta index.html va siqilgan fayllar."
- s2.say[1] uz: "Internetga aynan dist chiqadi. Yig'ilgan saytni npm run preview bilan ko'rsa ham bo'ladi."
- s2.help[0] uz: "Terminal yozuvlariga va paydo bo'lgan dist papkasiga qarang."
- s2.help[1] uz: "build loyihani brauzer tushunadigan fayllarga aylantiradi."
- s2.help[2] uz: "Retseptdan pishgan tort kabi: do'konga retsept emas, tort boradi."

**S3**
- s3.say[0] uz: "node_modules papkasiga qarang: sakson megabayt, o'ttiz ming fayl! Uni GitHub'ga yuklash shart emas. package.json bu xaridlar ro'yxati, npm install shu ro'yxat bo'yicha hammasini o'zi yuklaydi."
- s3.say[1] uz: "Git kursida aytgan edik: gitignore React'da bo'ladi. Mana u! Vite uni o'zi yaratgan, ichida node_modules va dist bor. git status ularni ko'rmayapti."
- s3.help[0] uz: "gitignore ichidagi qatorlarga va git status ro'yxatiga qarang."
- s3.help[1] uz: "gitignore'dagi papka va fayllar Git'ga qo'shilmaydi."
- s3.help[2] uz: "Sayohatga ro'yxat olasiz, butun do'konni emas."

**S4**
- s4.ask uz: "GitHub'ga ketadigan narsalarni belgilang"
- s4.no.modules uz: "Oz qoldi! node_modules juda katta, u gitignore'da. Uni npm install qayta yuklaydi."
- s4.no.dist uz: "Hechqisi yo'q! dist'ni Vercel o'zi yig'adi, GitHub'ga u kerak emas."
- s4.no.missed uz: "Unday emas: bu fayl kerak. Usiz sayt yig'ilmaydi."
- s4.ok uz: "Barakalla! GitHub'ga faqat kerakli fayllar ketadi."

**S5**
- s5.say[0] uz: "Endi Git kursidagidek: git init, hammasini qo'shamiz va commit qilamiz. GitHub'da kodi-run repozitoriyini ochamiz."
- s5.say[1] uz: "remote qo'shamiz va push. GitHub'da fayllarimiz, node_modules esa yo'q."
- s5.help[0] uz: "Terminal buyruqlariga va GitHub'dagi fayllar ro'yxatiga qarang."
- s5.help[1] uz: "Kod GitHub'da saqlanadi, endi uni Vercel ola oladi."
- s5.help[2] uz: "Kitobingizni kutubxonaga topshirgandek."

**S6**
- s6.say[0] uz: "Vercel'da yangi loyiha, kodi-run'ni import qilamiz. Vercel o'zi bildi: bu Vite loyihasi. Buyruq npm run build, natija dist."
- s6.say[1] uz: "Deploy! Vercel npm install qilyapti, keyin saytni yig'yapti. Tayyor! Havolani ochamiz: bosh sahifa ishlayapti, menyudan do'konga o'tamiz, u ham ishlayapti."
- s6.help[0] uz: "Framework Preset qatoriga va yig'ish yozuvlariga qarang."
- s6.help[1] uz: "Vercel kodni GitHub'dan olib, o'zi yig'adi va internetga chiqaradi."
- s6.help[2] uz: "Tortni do'kon o'zi pishiradi, siz faqat retseptni berasiz."

**S7**
- s7.say[0] uz: "Do'stim do'kon havolasini to'g'ridan-to'g'ri ochdi. O'ylashimcha, localhost'da ishladi, demak, internetda ham ishlaydi. Qani, ko'ramiz."
- s7.say[1] uz: "To'rt yuz to'rt! Serverda shop degan fayl yo'q, faqat bitta index.html bor. localhost'da esa Vite har qanday manzilga index.html berar edi."
- s7.say[2] uz: "Topishmoq yechildi: localhost va internet bir xil emas. Menyu orqali ishladi, chunki u yerda Router ishlaydi. To'g'ridan-to'g'ri ochilganda esa server javob beradi."
- s7.askDone uz: "Topishmoq: localhost'da ishlagan sayt internetda ham xuddi shunday ishlaydimi?"
- s7.help[0] uz: "Manzil satriga va to'rt yuz to'rt sahifasiga qarang."
- s7.help[1] uz: "Server manzilga mos fayl qidiradi, Router esa faqat sahifa ochilgandan keyin ishlaydi."
- s7.help[2] uz: "Bino eshigida qo'riqchi xona raqamini bilmasa, ichkariga kiritmaydi."

**S8**
- s8.say[0] uz: "Yechim tayyor fayl: vercel.json. U serverga aytadi: har qanday manzilga index.html ber, qolganini Router hal qiladi."
- s8.say[1] uz: "Faylni qo'shamiz, commit va push. Vercel o'zi yangi versiyani yig'yapti. Do'kon havolasi endi to'g'ridan-to'g'ri ochildi! Yo'q manzil esa o'zimizning to'rt yuz to'rt sahifamizni ko'rsatdi."
- s8.help[0] uz: "vercel.json ichidagi source va destination'ga qarang."
- s8.help[1] uz: "Hamma manzil index.html'ga yo'naltiriladi va sahifani Router tanlaydi."
- s8.help[2] uz: "Qo'riqchiga «hammani qabulxonaga yubor» deb aytilgandek."

**S9**
- s9.ask uz: "Saytni yangilash qadamlarini tartib bilan bosing"
- s9.no.order uz: "Oz qoldi! Bu qadam hali erta. Oldingi qadam nima edi?"
- s9.no.modules uz: "Hechqisi yo'q! node_modules hech qachon yuklanmaydi."
- s9.no.dist uz: "Unday emas: dist'ni Vercel o'zi yig'adi."
- s9.ok uz: "Barakalla! Har bir push saytning yangi versiyasi."

**S10**
- s10.ask uz: "Muammoli joyni bosing va tuzating"
- s10.r[0].say uz: "git status minglab fayl ko'rsatyapti, hammasi node_modules ichidan! Commit qilishdan oldin to'xtaymiz. Nimasi yetishmayapti?"
- s10.r[2].say uz: "Vercel yig'ishda to'xtadi. Kompyuteringizda hammasi ishlagan edi-ku. Yozuvni o'qing: qaysi faylni topa olmadi?"
- s10.no.below uz: "Bu joy yaxshi. Boshqasini qarang."
- s10.ok uz: "Barakalla! Sayt yana internetda."

**E1**
- e1.say[0] uz: "Esingizdami, localhost'da ishlagani internetda ham ishlaydi degandim? Adashibman! Internetda server bor, unga vercel.json yo'l ko'rsatadi."
- e1.say[1] uz: "build saytni yig'adi, node_modules va dist gitignore'da. GitHub'ga push qilamiz, Vercel o'zi yig'adi va internetga chiqaradi. Har bir push yangi versiya."
- e1.say[2] uz: "Siz endi React saytini noldan internetgacha yetkaza olasiz! Yakuniy loyihada o'z saytingizni yasaymiz va internetga chiqaramiz."

## 4. Общее решение
1. **11 экранов** — тема в два слоя (GitHub + Vercel + 404). Показы «как на видео» короткие: команды Git — повтор, не учим заново.
2. **«Repozitoriy»** — как в курсе Git. «Yig'moq» — собирать (`build`).
3. **«gitignore'da»** — точку в начале имени в речи не произносим.
4. **Мост:** Урок 30 — свой сайт по всем темам и своя ссылка `….vercel.app`.
5. **По итогам раунда (`urok-29/04-metodist-otvet.md`):** поломка `.gitignore` ловится до коммита по `git status`; в S4 всё дерево проекта, уходит всё, кроме `node_modules` и `dist`.
