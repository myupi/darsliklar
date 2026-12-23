Методист + редактор узбекского + программист · **Урок 22 «React Router — часть 1»** (`lessons/react/21-router-1.jsx`, n: 21), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-22/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - компоненты, import / export (Уроки 5–6);
  - `npm install` (Урок 9);
  - условный рендеринг (Урок 15);
  - из HTML — ссылка `<a href>` (HTML, тема 7).
- **Новое:**
  - `npm install react-router`;
  - страница = компонент;
  - `BrowserRouter`, `Routes`, `Route path="…" element={<Shop />}`;
  - `Link to="…"` вместо `<a href>`.
- **Цели:**
  1. В React-сайте одна HTML-страница. Router по адресу решает, какой компонент показать.
  2. Каждая страница — свой компонент в папке `pages`.
  3. `Route` связывает адрес и компонент. Все `Route` — внутри `Routes`, всё приложение — внутри `BrowserRouter`.
  4. `Link` меняет адрес без перезагрузки — state живёт. `<a href>` перезагружает сайт, state сбрасывается.
- **Загадка:** «чтобы сделать три страницы, нужно три HTML-файла, как в курсе HTML». Разгадка — S3.
- **Дуга (11 экранов):** S1 крючок → S2 показ «установка» → S3 показ «Routes и Route» → S4 поле → S5 предсказание → S6 показ «Link» → S7 показ «a против Link» → S8 сборка меню → S9 найди и почини → S10 свои страницы → E1.

### Карточки
- **S1 · HOOK.**
  - Сайт Kodi Run разросся: в `App` подряд главная, лавка, профиль, поиск — длинная лента. Коди хочет «отдельные страницы»: создаёт `shop.html` рядом с `index.html` и пишет туда `<Shop />`.
  - Ученик открывает `localhost:5173/shop.html` — пустая страница. Загадка.
- **S2 · SHOW «Установка».**
  - Терминал: `npm install react-router` (как на видео, `added … packages`). В `package.json` появилась строка `"react-router"`.
  - Одной фразой: «в старых видео и статьях — `react-router-dom`; в новой версии всё в `react-router`».
  - Папка `src/pages`: `Home.jsx`, `Shop.jsx`, `Profile.jsx` (каждый с `export default`).
  - Помощь 1-2-3.
- **S3 · SHOW «Routes и Route».**
  - В `main.jsx` — `<BrowserRouter><App /></BrowserRouter>`.
  - В `App`: `<Routes><Route path="/" element={<Home />} /><Route path="/shop" element={<Shop />} /><Route path="/profile" element={<Profile />} /></Routes>`.
  - Курсор пишет адрес `/shop` — показывается лавка, `/profile` — профиль. В Components видно, какой компонент живёт.
  - Разгадка: «HTML-файл один, компоненты меняет Router».
- **S4 · GAP** (2 раунда, проверка — переход по адресам).
  - R1 — `<Route path="/shop" element={¤} />` → `<Shop />`. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `bare` | `Shop` | пусто, ``Functions are not valid as a React child`` |
    | `str` | `"Shop"` | на странице слово «Shop» вместо лавки |
    | `lower` | `<shop />` | пусто, ``The tag <shop> is unrecognized in this browser`` |

    `noImport` поле дать не может — проверяется в S10.
  - R2 — `<Route path={¤} element={<Profile />} />` → `"/profile"`. Причины:
    - `noSlash` — `profile`: работает (Router дописывает), засчитать с пометкой;
    - `file` — `"Profile.jsx"`;
    - `html` — `"/profile.html"`: по `/profile` пусто.
- **S5 · PREDICT** (3 раунда, близнецы):
  - адрес `/shop` → лавка;
  - адрес `/kontakt` (нет такого Route) → ничего, предупреждение ``No routes matched location "/kontakt"`` — мост к Уроку 23;
  - `Route` вне `Routes` → ошибка ``A <Route> is only ever to be used as the child of <Routes> element…`` (сверить с v7).
- **S6 · SHOW «Link».**
  - Над `Routes` — меню: `<Link to="/">Bosh sahifa</Link> <Link to="/shop">Do'kon</Link> <Link to="/profile">Profil</Link>`, импорт `import { Link } from "react-router"`.
  - Курсор нажимает — адрес меняется, страница сменилась без белой вспышки.
  - Меню стоит вне `Routes` → видно на всех страницах.
- **S7 · SHOW «a против Link».**
  - В меню счётчик монет (state в `App`, 120). Курсор по `Link` → монеты 120 на всех страницах.
  - Заменяем на `<a href="/shop">` → белая вспышка (перезагрузка), монеты снова 100. В Network — заново загружаются файлы.
  - «Saytning ichida Link, boshqa saytga a».
- **S8 · BUILD «Меню».**
  - Кусочки: `<nav>`, `<Link to="/">`, `Bosh sahifa`, `</Link>`, `<Link to="/shop">`, `Do'kon`, `</Link>`, `</nav>`.
  - Лишние: `<a href="/shop">`, `<Link href="/shop">`, `<Link to="shop.html">`.
  - Проверка: нажатия по меню, монеты не сбросились.
- **S9 · FIX** (3 раунда):
  - R1 — нет `BrowserRouter` в `main.jsx` → первой падает `Link` в меню: ``useHref() may be used only in the context of a <Router> component.`` (сверить с v7);
  - R2 — `<Link href="/shop">` (ничего не происходит);
  - R3 — `element={Shop}`.
- **S10 · OWN «Свои страницы».**
  - Ученик делает страницу `About` (своя, текст «Men haqimda»): файл с `export default`, `import` в `App`, `Route path="/about"`, `Link` в меню.
  - Чек-лист: адрес `/about` открывает страницу · ссылка в меню · монеты не сбрасываются · главная работает.
- **E1** — плашки: bitta HTML · Route path + element · Link to · a = qayta yuklash. Мост к Уроку 23.

## 2. Программист
- **Пакеты:** `react-router` v7 в `rxengine` — маленькая честная копия: `BrowserRouter` (history API iframe-окна), `Routes`, `Route`, `Link`, `useParams`, `NavLink`, `useNavigate` (не проходим).
- **Адресная строка** симулятора Chrome — своя (`localhost:5173/…`); ввод адреса и Enter = навигация с перезагрузкой (как в настоящем браузере), `Link` — `pushState`.
- **Ошибки сверить с v7:**
  - вне Router: `useRoutes() may be used only in the context of a <Router> component.`;
  - нет совпадения: `No routes matched location "/kontakt"` — предупреждение в консоли.
- **`path` без `/` в начале** в v7 работает для вложенных и верхних маршрутов — проверить на живом.
- **Vite dev** отдаёт `index.html` на любой адрес (поэтому `/shop` работает в `npm run dev`). На Vercel это не так — Урок 29, `vercel.json`. Одной строкой в лампочке S3: «dev-server shunday qiladi».

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("22-dars. React Router: 1-qism", 'Урок 22. React Router — часть 1', 'Lesson 22. React Router, part 1')
UI.next → L3("React Router: 2-qism", 'React Router — часть 2', 'React Router, part 2')
```
**S1**
- s1.say[0] uz: "Saytimiz katta bo'lib ketdi: bosh sahifa, do'kon, profil, qidiruv, hammasi bitta uzun lentada. Alohida sahifalar kerak!"
- s1.say[1] uz: "HTML kursida har bir sahifa alohida fayl edi-ku. Men aniq bilaman: shop.html faylini yaratib, ichiga do'konni qo'ysam bo'ldi. Qani, shu manzilni ochib ko'ring."
- s1.ask uz: "Manzil satriga shop.html yozib oching"
- s1.say[2] uz: "Bo'm-bo'sh! React bu faylni bilmaydi ham. Unda React saytida sahifalar qanday yasaladi? Bugun bilib olamiz."
- s1.askDone uz: "Topishmoq: har bir sahifa uchun alohida HTML fayl kerakmi?"

**S2**
- s2.say[0] uz: "Sahifalar uchun maxsus kutubxona bor: React Router. Terminalda npm install react-router yozamiz. package.json faylida yangi qator paydo bo'ldi."
- s2.say[1] uz: "Eski videolarda react-router-dom deb yozilgan bo'lishi mumkin. Yangi versiyada hammasi react-router ichida."
- s2.say[2] uz: "Har bir sahifa bu oddiy komponent. Ularni pages papkasiga qo'yamiz: Home, Shop va Profile."
- s2.help[0] uz: "Terminaldagi buyruqqa va pages papkasidagi uchta faylga qarang."
- s2.help[1] uz: "Sahifa React'da alohida fayl emas, alohida komponent."
- s2.help[2] uz: "Bitta kitob, ichida boblar bor: varaqlaysiz, kitob o'sha-o'sha."

**S3**
- s3.say[0] uz: "Butun ilova BrowserRouter ichiga o'raladi, bu main.jsx faylida. App ichida esa Routes, uning ichida har bir sahifa uchun Route."
- s3.say[1] uz: "Route ikki narsani bog'laydi: path, ya'ni manzil degani, va element, ya'ni shu manzilda qaysi komponent chiqishi degani."
- s3.say[2] uz: "Manzilga shop yozamiz: do'kon chiqdi. profile yozamiz: profil. Topishmoq yechildi: HTML fayl bitta, Router manzilga qarab komponentni almashtiradi."
- s3.help[0] uz: "Har bir Route'dagi path va element juftiga qarang."
- s3.help[1] uz: "Manzil o'zgarsa, Router mos komponentni chiqaradi. Bu dev-server'da ham shunday ishlaydi."
- s3.help[2] uz: "Liftdagi tugmalar kabi: qavat raqamini bossangiz, o'sha qavat ochiladi."

**S4**
- s4.ask[0] uz: "Do'kon manzilida qaysi komponent chiqsin? Yozing"
- s4.ask[1] uz: "Profil sahifasiga manzil bering"
- s4.no.bare uz: "Oz qoldi! element atributiga komponent nomi emas, uning tegi kerak."
- s4.no.str uz: "Hechqisi yo'q! Qo'shtirnoq ichida bu oddiy so'z: sahifada do'kon emas, Shop so'zi chiqdi."
- s4.no.lower uz: "Unday emas: kichik harf bilan React buni HTML tegi deb o'ylaydi."
- s4.no.noImport uz: "Oz qoldi! Shop komponenti App fayliga import qilinmagan."
- s4.okSlash uz: "Ishladi! Lekin odatda manzil qiya chiziq bilan boshlanadi."
- s4.no.file uz: "Hechqisi yo'q! Bu fayl nomi. Manzil saytdagi yo'l: qiya chiziq va profile."
- s4.no.html uz: "Unday emas: React saytida manzil oxirida html bo'lmaydi."
- s4.ok uz: "Barakalla! Manzil yozildi va sahifa ochildi."

**S5**
- s5.ask uz: "Nima chiqadi? Variantni tanlang"
- s5.right uz: "To'ppa-to'g'ri! Router qanday ishlashini tushundingiz."
- s5.r[1].why uz: "Qiziq-a? Bunday manzilli Route yo'q, shuning uchun sahifa bo'sh qoldi. Bunday paytda nima ko'rsatishni keyingi darsda o'rganamiz."
- s5.no uz: "Oz qoldi! Shu manzilli Route bormi? Route qayerda turibdi?"

**S6**
- s6.say[0] uz: "Manzilni har safar qo'lda yozmaymiz, menyu kerak. Router'da buning uchun Link bor. to atributiga manzil yoziladi."
- s6.say[1] uz: "Bosamiz: do'kon, profil, bosh sahifa. Manzil o'zgaryapti, sahifa almashyapti va oq miltillash yo'q. Menyu Routes'dan tashqarida, shuning uchun u hamma sahifada ko'rinadi."
- s6.help[0] uz: "Menyudagi Link teglariga va manzil satriga qarang."
- s6.help[1] uz: "Link sahifani qayta yuklamay, faqat manzil va komponentni almashtiradi."
- s6.help[2] uz: "Xonalar orasidagi eshik kabi: ko'chaga chiqmay, boshqa xonaga o'tasiz."

**S7**
- s7.say[0] uz: "Nega oddiy a tegi emas? Tekshiramiz. Menyuda tangalar bor, ular App holatida. Link bilan yuramiz: tangalar bir yuz yigirma, joyida."
- s7.say[1] uz: "Endi a tegini qo'yamiz. Oq miltillash, ya'ni sayt boshidan yuklandi degani. Tangalar yana yuzta bo'lib qoldi! Holat o'chib ketdi."
- s7.say[2] uz: "Qoida: o'z saytingiz ichida Link, boshqa saytga a tegi."
- s7.help[0] uz: "Tangalar soniga va oq miltillashga qarang."
- s7.help[1] uz: "a tegi saytni qayta yuklaydi va holat yo'qoladi. Link esa yo'q."
- s7.help[2] uz: "Boshqa xonaga o'tish uchun uydan chiqib, qaytadan kirishga hojat yo'q."

**S8**
- s8.ask uz: "Saytga menyu yig'ing: tangalar o'tishda saqlansin"
- s8.no.aTag uz: "Oz qoldi! a tegi bilan sayt qayta yuklandi va tangalar yo'qoldi."
- s8.no.href uz: "Hechqisi yo'q! Link'da manzil to atributiga yoziladi."
- s8.no.html uz: "Unday emas: React saytida manzil oxirida html bo'lmaydi."
- s8.ok uz: "Juda zo'r! Menyu ishlayapti, tangalar joyida."

**S9**
- s9.ask uz: "Buzilgan qatorni bosing va tuzating"
- s9.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s9.ok uz: "Barakalla! Sahifalar yana ochilyapti."

**S10**
- s10.say[0] uz: "Endi o'z sahifangiz! Men haqimda sahifasini yasang: fayl, import, Route va menyudagi Link."
- s10.ask uz: "About sahifasini yarating va menyuga qo'shing"
- s10.no.notFound uz: "Oz qoldi! about manzilida sahifa bo'sh. Route joyidami?"
- s10.no.noMenu uz: "Hechqisi yo'q! Sahifa ochilyapti, lekin menyuda unga yo'l yo'q."
- s10.no.reload uz: "Unday emas: o'tishda tangalar yo'qoldi. Link ishlating."
- s10.no.noImport uz: "Oz qoldi! About komponenti App fayliga import qilinmagan."
- s10.ok uz: "Ajoyib! Saytingizda endi to'rtta sahifa bor."

**E1**
- e1.say[0] uz: "Esingizdami, har bir sahifa uchun HTML fayl kerak degandim? Adashibman! React saytida HTML fayl bitta. Router manzilga qarab kerakli komponentni ko'rsatadi."
- e1.say[1] uz: "Route manzil va komponentni bog'laydi, hammasi Routes ichida. Sayt ichida Link bilan yuramiz, shunda holat saqlanadi."
- e1.say[2] uz: "Har bir qahramonga alohida sahifa kerak bo'lsa-chi? Yuzta Route yozamizmi? Yo'q! Keyingi darsda manzildagi parametrlar."

## 4. Общее решение
1. **11 экранов** — сравнение `a` и `Link` (S7) оставлено отдельным экраном: это главная ошибка новичков.
2. **«Qiya chiziq»** для `/` — в речи, как в прошлых курсах; на экране знак как есть.
3. **Мост:** Урок 23 — `/hero/robo`, `useParams`, страница 404 вместо пустоты из S5.
4. **По итогам раунда (`urok-22/04-metodist-otvet.md`):** исходы S4 R1 записаны («Shop» словом на странице); без Router первой падает `Link` (`useHref()`); «qiya chiziq», как в прошлых курсах; `noImport` — в S10.
