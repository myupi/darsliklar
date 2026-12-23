Методист + редактор узбекского + программист · **Урок 2 «Первый проект React»** (`lessons/react/01q2-chto-takoe-react.jsx`, n: 1, часть 2), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-02/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
**Знает:**
- что такое компонент (Урок 1);
- терминал VS Code с Git Bash, `cd`, `ls` (Git);
- показы «как на видео» с установкой (Git, Урок 2).

**Новое:**
- Node.js;
- npm;
- `npm create vite@latest` с выбором React и JavaScript (решение заказчика — «как на видео»);
- `npm install`, `npm run dev`;
- `localhost:5173`;
- папки проекта;
- первая правка — браузер обновляется сам.

**Цели:**
1. Браузер не понимает React-проект «как есть». Нужны Node.js и npm.
2. Поставить Node.js и проверить: `node -v`, `npm -v`.
3. Создать проект через `create-vite`: имя, React, **JavaScript** (не TypeScript).
4. Запустить в нужном порядке: `cd kodi-run` → `npm install` → `npm run dev`.
5. Знать папки: `src/App.jsx` — здесь работаем, `node_modules` — не трогаем, `package.json` — список пакетов.
6. Правка и сохранение — страница обновляется сама. Пока идёт `npm run dev`, терминал не закрывать.

**Затруднения:**

| Затруднение | Где |
|---|---|
| «запустил — и друзья уже видят мой сайт» | загадка S1, разгадка S8 и E1 |
| выбрал TypeScript | S6 |
| `npm run dev` вне папки или до `npm install` | S7 |
| закрыл терминал — сайт пропал | S10 |

**Дуга (11 экранов):** S1 крючок → S2 показ «Node.js» → S3 проверка версий → S4 показ «npm» → S5 показ «create vite» → S6 выбор варианта → S7 порядок команд → S8 показ «проект открыт» → S9 первая правка → S10 верно или нет → E1.

### Карточки
- **S1 · HOOK.**
  - Папка `namuna` (образец из Урока 1: `index.html`, `src/App.jsx`; не `kodi-run` — так назовём проект в S5). Ученик открывает `App.jsx` двойным щелчком — браузер показывает текст кода, а не сайт.
  - Открывает `index.html` — белая пустая страница.
  - Коди: браузеру нужен помощник. Затем загадка.
  - Готово: оба файла открыты. Журнал `hook-open`.
- **S2 · SHOW «Node.js» как на видео.**
  - Google → nodejs.org → кнопка «Download Node.js (LTS)» → файл `node-vXX-x64.msi` → установщик (Next, I accept, Next ×3, Install, Finish).
  - Курсор `tools/mysh`. Версию LTS берём на день сборки.
  - Помощь 1-2-3.
- **S3 · ACTION «Проверь».** Терминал VS Code, Git Bash, папка `~/Desktop`.
  - R1 — `node -v` → `vXX.Y.Z`.
  - R2 — `npm -v` → `11.x`.
  - Причины:
    - `case` — `Node -v` → `bash: Node: command not found` (Mac); если на Windows сработает — успех с плашкой `caseOk`;
    - `space` — `node-v`;
    - `noDash` — `node v`, `npm v`;
    - `npmVersion` — `npm --version` засчитывается.
- **S4 · SHOW «npm».**
  - «Магазин кода»: витрина npmjs.com с пакетами (react, axios, react-icons) и числом скачиваний.
  - npm пришёл вместе с Node.js. `npm install` = «взять пакет в проект», пакеты кладутся в `node_modules`.
- **S5 · SHOW «create vite» как на видео.** Терминал в `~/Desktop`.
  - `npm create vite@latest` → «Ok to proceed? (y)» → `y`.
  - Project name: `kodi-run`.
  - Select a framework: стрелками до **React**. Если есть «Use rolldown-vite (Experimental)?» — показ отвечает No, без речи.
  - Select a variant — стоп. Коди: «вот тут важно». Выбор делает ученик в S6.
- **S6 · ACTION «Вариант».**
  - Список вариантов как в живом `create-vite` (TypeScript, TypeScript + React Compiler, JavaScript, JavaScript + React Compiler, React Router v7 …), стрелки ↑↓ и Enter нажатием.
  - Верно — **JavaScript**. Причины:
    - `ts` — TypeScript;
    - `extra` — любой «JavaScript + …» / «TypeScript + …» (React Compiler, SWC);
    - `router` — React Router.
  - После верного:
    - если `create-vite` спрашивает «Install with npm and start now?» — показ выбирает **No**: команды ученик сделает сам в S7;
    - затем «Done. Now run: cd kodi-run, npm install, npm run dev».
- **S7 · ORDER «Команды по порядку».**
  - Три карточки-команды, нажать по порядку.
  - После верного порядка команды выполняются: `added 150+ packages`, в проводнике появляется `node_modules`, `VITE vX ready in 300 ms  ➜  Local: http://localhost:5173/`.
  - Причины:

    | Ключ | Когда |
    |---|---|
    | `devFirst` | `npm run dev` первым, сначала нужен `cd` → `npm error Missing script: "dev"` |
    | `installFirst` | `npm install` до `cd` |
    | `devBeforeInstall` | `vite` не найден |

  - На 4-м промахе порядок встаёт сам.
- **S8 · SHOW «Проект открыт».**
  - Ctrl + щелчок по ссылке → Chrome `localhost:5173`: страница Vite + React, кнопка `count is 0`. Курсор жмёт — число растёт.
  - Затем проводник по очереди: `node_modules` (серая, «не трогаем»), `package.json`, `index.html`, `src/main.jsx` («запускает App»), `src/App.jsx` («работаем здесь»).
  - Разгадка про localhost звучит здесь.
- **S9 · ACTION «Первая правка».**
  - В `App.jsx` строка `<h1>¤</h1>`, в поле стоит `Vite + React`. Ученик пишет своё название сайта и нажимает «Сохранить» (Ctrl + S).
  - Браузер меняет заголовок без перезагрузки — вспышка «обновилось само».
  - Причины:
    - `empty`;
    - `same` — не поменял;
    - `tags` — вписал `<h1>`;
    - `cyr` засчитывается: текст на любом языке можно.
- **S10 · TRUE/FALSE**, 4 раунда.
- **E1** — разгадка. Плашки: Node.js · npm · create vite · npm run dev · App.jsx. Мост.

## 2. Программист
- **Установщик Node.js** — копия сцены «Git'ni o'rnatamiz» (`tools/gitkit/lessons/u02.jsx`, `GInstallScene`): окно Windows, страницы установщика как у настоящего `.msi` Node.js.
  - Страница «Tools for Native Modules» — галочку **не** ставить, Коди: «bizga kerak emas».
  - Mac — одной фразой: «Mac'da ham shu sayt, .pkg fayli».
- **Терминал** — `tools/gitkit` (Git Bash, приглашение `~/Desktop $`). Ответы:
  - `node -v` → `v24.x` / `v26.x` (сверить LTS);
  - `npm -v` → `11.x`;
  - `npm create vite@latest` — живые вопросы `create-vite`.

  Тексты и порядок вопросов (есть ли «Install with npm and start now?», список вариантов) снять с живого `create-vite` на день сборки и вставить дословно.
- **`create-vite` кладёт в проект `.gitignore`** с `node_modules` и `dist`. Это пригодится в Уроке 29: файл уже есть, ученик его не пишет.
- **`npm run dev`** — Vite печатает `VITE v… ready in … ms`, `➜  Local:   http://localhost:5173/`, `➜  Network: use --host to expose`. Сохраняем строки как есть.
- **Страница шаблона** — два логотипа, `<h1>Vite + React</h1>`, кнопка `count is {count}`. Рисуется настоящим React.
- **S9 — HMR:** заголовок меняется без мигания всей страницы, в консоли `[vite] hot updated: /src/App.jsx`.
- **Факты:**
  - npm — менеджер пакетов, ставится вместе с Node.js;
  - `localhost` — этот компьютер, адрес не открывается с другого устройства без `--host`;
  - Ctrl + C останавливает сервер.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("2-dars. Birinchi React loyihasi", 'Урок 2. Первый проект React', 'Lesson 2. Your first React project')
UI.next → L3("JSX: JavaScript ichida HTML", 'JSX: HTML внутри JavaScript', 'JSX: HTML inside JavaScript')
UI.terminal → L3("Terminal", 'Терминал', 'Terminal')
UI.save → L3("Saqlash", 'Сохранить', 'Save')
```
**S1**
- s1.say[0] uz: "O'tgan darsda React loyihasining ichini ko'rdik. Mana, o'sha App.jsx fayli. Qani, uni brauzerda ochib ko'ring-chi."
- s1.ask uz: "App.jsx va index.html fayllarini bittalab oching"
- s1.say[1] uz: "Voy, brauzer saytni emas, kodni ko'rsatyapti! index.html esa bo'm-bo'sh. Demak, brauzerga React kodini tushuntiradigan yordamchi kerak ekan."
- s1.say[2] uz: "Bugun o'sha yordamchini o'rnatib, saytni ishga tushiramiz. Menimcha, sayt ishga tushgan zahoti uni do'stlarim ham o'z telefonlaridan ochadi. Siz nima deysiz? Buni dars davomida tekshiramiz."
- s1.askDone uz: "Topishmoq: sayt ishga tushsa, do'stlarimiz ham ko'radimi?"

**S2**
- s2.say[0] uz: "Birinchi yordamchi Node.js deyiladi, ya'ni JavaScript'ni brauzerdan tashqarida, kompyuterning o'zida ishlatadigan dastur degani. Keling, uni o'rnatamiz."
- s2.say[1] uz: "Google'da nodejs deb yozamiz va nodejs.org saytini ochamiz. Mana, yashil tugma: LTS, ya'ni uzoq qo'llab-quvvatlanadigan, eng ishonchli versiya degani. Shuni bosamiz."
- s2.say[2] uz: "Fayl yuklandi, uni ochamiz. Keyin «Next»ni bosib boramiz. Bu sahifadagi qo'shimcha asboblar belgisini qo'ymaymiz, bizga kerak emas."
- s2.say[3] uz: "«Install», keyin «Finish». Tayyor! Endi VS Code'ni yopib, qaytadan ochamiz, shunda terminal Node.js dasturini taniydi."
- s2.help[0] uz: "Yashil LTS tugmasiga va o'rnatish sahifalariga qarang."
- s2.help[1] uz: "Node.js JavaScript'ni kompyuterning o'zida ishlatadi. React loyihasi aynan shu bilan ishga tushadi."
- s2.help[2] uz: "O'yin uchun oldin o'yin dasturini o'rnatasiz-ku. Bu ham shunday: oldin Node.js, keyin loyiha."

**S3**
- s3.say[0] uz: "Node.js o'rnatildimi, yo'qmi? Buni terminal aytib beradi. Qani, versiyasini so'rab ko'ring."
- s3.ask[0] uz: "Terminalga Node.js versiyasini so'raydigan buyruqni yozing"
- s3.ask[1] uz: "Endi npm versiyasini so'rang"
- s3.no.case uz: "Hechqisi yo'q! Terminal katta va kichik harfni farqlaydi. Buyruq kichik harf bilan yoziladi."
- s3.no.space uz: "Oz qoldi! Buyruq nomi va chiziqcha o'rtasida bo'sh joy bo'lishi kerak."
- s3.no.noDash uz: "Unday emas: versiyani so'rash uchun harf oldidan chiziqcha qo'yiladi."
- s3.caseOk uz: "Ishladi! Lekin buyruqlarni doim kichik harf bilan yozing: boshqa kompyuterlarda katta harf ishlamaydi."
- s3.ok[0] uz: "Barakalla! Raqam chiqdi, demak, Node.js joyida."
- s3.ok[1] uz: "Juda zo'r! npm ham bor. U Node.js bilan birga keldi."

**S4**
- s4.say[0] uz: "npm nima ekan? Tasavvur qiling: dasturchilar uchun ulkan do'kon. Unda millionlab tayyor kod paketlari turibdi, hammasi bepul."
- s4.say[1] uz: "Mana, React ham shu yerda, axios ham, chiroyli ikonkalar ham. Paketni loyihaga olish uchun npm install buyrug'ini yozamiz."
- s4.say[2] uz: "Olingan paketlar loyihadagi node_modules papkasiga tushadi. Bu papka juda katta, uni qo'lda ochmaymiz va o'zgartirmaymiz."
- s4.help[0] uz: "Do'kon vitrinasiga qarang: har bir kartochka bu bitta paket."
- s4.help[1] uz: "npm paketlarni olib keladi, ular node_modules papkasida yashaydi."
- s4.help[2] uz: "Telefonga ilova yuklagandek: do'kondan olasiz va u telefonda turadi."

**S5**
- s5.say[0] uz: "Endi loyihani yaratamiz. Terminal ish stolida turibdi. npm create vite buyrug'ini yozamiz. Vite bu React loyihasini tez yig'ib beradigan asbob."
- s5.say[1] uz: "Terminal savol beryapti: loyiha nomi nima? Yozamiz: kodi-run. Bo'sh joysiz, kichik harflar bilan."
- s5.say[2] uz: "Keyingi savol: qaysi kutubxona? Strelkalar bilan React'ga tushamiz va Enter bosamiz."
- s5.say[3] uz: "Diqqat qiling, mana muhim joy! Endi variant so'ralyapti. To'g'risini o'zingiz tanlaysiz."
- s5.help[0] uz: "Terminaldagi savollarga qarang: nom, kutubxona, variant."
- s5.help[1] uz: "create vite bo'sh React loyihasini tayyorlab beradi: papkalar, fayllar, sozlamalar."
- s5.help[2] uz: "Yangi o'yinda qahramon yaratgandek: nomini yozasiz, turini tanlaysiz, o'yin tayyor."

**S6**
- s6.ask uz: "Strelkalar bilan JavaScript variantini tanlang va Enter bosing"
- s6.no.ts uz: "Unday emas: TypeScript boshqa til. Unda fayllar boshqacha bo'ladi. Biz JavaScript bilan yozamiz."
- s6.no.extra uz: "Oz qoldi! Bu qo'shimcha asbobli variant. Bizga oddiy JavaScript kerak."
- s6.no.router uz: "Hechqisi yo'q! Bu tayyor sahifalari bor katta loyiha. Sahifalarni keyinroq o'zimiz qo'shamiz."
- s6.ok uz: "Xuddi shunday! Terminal yozdi: loyiha tayyor, endi uchta buyruqni bajaring."

**S7**
- s7.say[0] uz: "Terminal bizga uchta buyruq berdi. Ularni qaysi tartibda yozamiz? O'ylab ko'ring-chi."
- s7.ask uz: "Buyruqlarni bajariladigan tartibda bosing"
- s7.no.devFirst uz: "Hechqisi yo'q! Oldin loyiha papkasiga kirish kerak. Terminal hali ish stolida, u yerda loyiha yo'q-ku."
- s7.no.installFirst uz: "Oz qoldi! Paketlarni loyiha papkasining ichida o'rnatamiz. Oldin cd bilan kiramiz."
- s7.no.devBeforeInstall uz: "Unday emas: saytni ishga tushirish uchun Vite kerak, u hali o'rnatilmagan. Oldin npm install."
- s7.ok uz: "Barakalla! Paketlar o'rnatildi, mana, node_modules papkasi ham paydo bo'ldi. Terminal manzil berdi: localhost:5173."

**S8**
- s8.say[0] uz: "Manzilni Ctrl bosib turib bosamiz va brauzerda birinchi React saytimiz ochildi! Tugmani bosib ko'ramiz: son o'zi oshyapti."
- s8.say[1] uz: "Endi topishmoqqa qaytamiz. localhost bu sizning kompyuteringiz degani. Bu manzil faqat shu kompyuterda ochiladi, do'stingizning telefonida emas."
- s8.say[2] uz: "Loyiha papkasiga qarang. node_modules papkasiga tegmaymiz. package.json ichida paketlar ro'yxati turibdi. src papkasidagi App.jsx faylida esa biz ishlaymiz."
- s8.help[0] uz: "Brauzerdagi manzilga va chapdagi papkalarga qarang."
- s8.help[1] uz: "npm run dev ishlab turgan paytda sayt sizning kompyuteringizda ochiladi."
- s8.help[2] uz: "Shaxsiy kundalikka o'xshaydi: u faqat sizning stolingizda turadi."

**S9**
- s9.say[0] uz: "Endi saytni o'zimizniki qilamiz! App.jsx faylida sarlavha qatori bor. Unda hozir Vite plus React deb yozilgan."
- s9.ask uz: "Sarlavhaga o'z saytingiz nomini yozing va «Saqlash»ni bosing"
- s9.no.empty uz: "Sarlavha bo'sh qoldi. Unga biror nom yozing."
- s9.no.same uz: "Oz qoldi! Bu hali eski nom. O'z saytingiz nomini yozing."
- s9.no.tags uz: "Hechqisi yo'q! Teglar allaqachon turibdi. Ular o'rtasiga faqat nomni yozing."
- s9.ok uz: "Voy-voy, qarang! Saqladik va brauzer o'zi yangilandi. Hech narsani qayta ochmadik!"

**S10**
- s10.ask uz: "Gap to'g'rimi? «Ha» yoki «Yo'q»ni bosing"
- s10.r[0] uz: "Terminalni yopsak ham, sayt ishlayveradi." (Yo'q)
- s10.r[1] uz: "node_modules papkasini o'zimiz qo'lda yozamiz." (Yo'q)
- s10.r[2] uz: "Do'stim localhost:5173 manzilini o'z telefonida ochadi." (Yo'q)
- s10.r[3] uz: "Faylni saqlasak, brauzer o'zi yangilanadi." (Ha)
- s10.why[0] uz: "npm run dev to'xtasa, sayt ham to'xtaydi. Ishlayotganda terminalni yopmaymiz."
- s10.why[1] uz: "Bu papkani npm install o'zi to'ldiradi."
- s10.why[2] uz: "localhost bu o'z kompyuteringiz. Internetga keyinroq chiqaramiz."

**E1**
- e1.say[0] uz: "Esingizdami, sayt ishga tushsa, do'stlarim ham ko'radi degandim? Adashibman! localhost faqat o'z kompyuterimizda ochiladi. Saytni internetga chiqarishni kursning oxirida o'rganamiz."
- e1.say[1] uz: "Bugun Node.js va npm o'rnatdik, create vite bilan loyiha yaratdik, uni npm run dev bilan ishga tushirdik. Ishimiz esa App.jsx faylida bo'ladi."
- e1.say[2] uz: "App.jsx ichidagi HTML teglariga o'xshagan kod qanday ishlaydi? Keyingi darsda JSX bilan tanishamiz!"

## 4. Общее решение
1. **Аффиксы** — через узбекское слово: «HTML teglariga o'xshagan», «Node.js dasturini».
2. **Что ученик печатает сам:** только `node -v` и `npm -v`. Длинную `npm create vite@latest` не печатает — она в показе, ученик выбирает вариант. Так урок не тонет в опечатках, а главное решение (JavaScript) — его.
3. **«Ctrl + C»** — одной фразой в S10.why[0] не нужно. Хватит «terminalni yopmaymiz». Остановку сервера покажем, когда она понадобится — Урок 9, установка пакета.
4. **Не забыть:** после выбора React и JavaScript в `create-vite` экран повторяет решение заказчика: «как на видео».
5. **Мост:** S1 Урока 3 начинается с `App.jsx` этого проекта и строки `<h1>` ученика. Его название сайта сохраняется в `store.r2Title`, запасное — «Kodi Run».
6. **По итогам раунда (`urok-02/04-metodist-otvet.md`):** папка образца — `namuna`; `Node -v` на Windows сверить, при успехе — `caseOk`; localhost — «shaxsiy kundalik», не Wi-Fi; вопросы и ошибки `create-vite` и npm — снять с живых; приветствия по новому правилу 00.
