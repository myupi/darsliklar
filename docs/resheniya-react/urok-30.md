Методист + редактор узбекского + программист · **Урок 30 «Финальный проект»** (`lessons/react/29-final-proekt.jsx`, n: 29, `final: true`), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-30/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет. Практики и тестов у финала нет.

## 1. Методист
- **Знает:** всё — Уроки 1–29.
- **Новое:** ничего. Сборка своего сайта из пройденного и выход в интернет.
- **Цели:**
  1. Ученик сам собирает маленький сайт по выбранной теме, проходя станции: компоненты → props и `map` → state и события → форма → поиск → Router → useEffect + Axios с загрузкой и ошибкой → языки → публикация.
  2. На каждой станции — одно действие, сайт растёт на глазах.
  3. В конце — свой адрес `….vercel.app`.
- **Тема сайта** — выбор ученика (S1), данные из JSONPlaceholder подстраиваются:

  | Тема | Данные |
  |---|---|
  | «Klub» | `/users` — участники |
  | «Blog» | `/posts` |
  | «Vazifalar» | `/todos` |
- **Загадка:** «настоящий сайт пишут месяцами и командой; мне это не под силу». Разгадка — итог: сайт собран за урок из того, что уже умеешь.
- **Дуга (14 экранов):** S1 выбор темы → S2 карта станций → S3–S11 девять станций → S12 «найди и почини» (сталкиваются темы) → S13 публикация → E1 итог.

### Карточки
- **S1 · HOOK + выбор.**
  - Коди: «давай сделаем твой сайт».
  - Три карточки темы, у каждой превью готового сайта. Ученик выбирает — сохраняется `store.r30Theme`.
  - Загадка.
- **S2 · SHOW «Карта».**
  - Девять станций кружками: Komponent · Props va map · Holat · Forma · Qidiruv · Sahifalar · Server · Tillar · Internet.
  - Сверху — пустой проект `create vite` (Урок 2). Помощь 1-2-3.
- **S3 · Станция 1 «Komponent»** (Уроки 3–6).
  - Ученик пишет `Header` с названием своего сайта (поле — название) и `export default`, импорт в `App`.
  - Проверка — шапка на странице.
- **S4 · Станция 2 «Props va map»** (Уроки 7–8, 16–17).
  - Карточка `Card({ title, text })` и строка `items.map((item) => <Card key={item.id} … />)` по стартовому массиву из 3 объектов темы.
  - Поле — строка `map`.
- **S5 · Станция 3 «Holat»** (Уроки 12–15).
  - Кнопка-сердце на карточке — значок `FaHeart` из `react-icons` (Урок 9; эмодзи и «♥» не ставим): `useState(0)`, `onClick` со стрелкой, `{likes > 0 && <span>{likes}</span>}`.
  - Проверка нажатиями.
- **S6 · Станция 4 «Forma»** (Уроки 18–20).
  - Форма «Yangi» в `App`: поле, `onSubmit` с `preventDefault`, `setItems([...items, newItem])`, очистка, пустое не добавляется.
  - Проверка серией.
- **S7 · Станция 5 «Qidiruv»** (Уроки 19, 21).
  - `query` в `App`, `const shown = items.filter(…toLowerCase().includes(…))`, «Hech narsa topilmadi».
  - Проверка вводом.
- **S8 · Станция 6 «Sahifalar»** (Уроки 22–23).
  - `Routes`: `/` и `/about`, `NavLink` в шапке, `path="*"`.
  - Ученик пишет два `Route` и `NavLink`; остальное готово.
- **S9 · Станция 7 «Server»** (Уроки 25–28).
  - Стартовый массив заменяется запросом: `useEffect` с `[]`, `axios.get(адрес темы)`, `.then` → `res.data.slice(0, 6)`, `.catch`, `.finally`, `loading`, `error`.
  - Проверка переключателем интернета (tez / sekin / yo'q).
- **S10 · Станция 8 «Tillar»** (Урок 24).
  - Словари `uz` и `ru` для трёх своих строк (шапка, кнопка формы, «Hech narsa topilmadi»), `t()`, переключатель.
  - Чек-лист станции.
- **S11 · Станция 9 «Uslub»** (Уроки 10–11, 17).
  - Свой вид: цвет темы `$color` в styled `Card` из трёх образцов и иконка из `react-icons` в шапке.
  - Не обязательна для «готово», но меняет сайт.
- **S12 · FIX «Сталкиваются темы»** (3 раунда):
  - R1 — `setItems(items.push(…))` + `map` → `map is not a function` (формы + массивы);
  - R2 — `axios.get` в теле компонента → бесконечные запросы (useEffect + Axios);
  - R3 — фильтр пишет в `setItems` → после стирания элементы пропали (поиск + state).
- **S13 · SHOW+DO «В интернет»** (Урок 29).
  - Курсор делает `npm run build`, `git push`, Vercel Import (пресет Vite).
  - Ученик сам: добавляет `vercel.json` (кнопка «Fayl qo'shish» — готовый текст, нажатием), commit, push.
  - Затем адрес: `<тема>-<ник>.vercel.app` (ник — поле, латиница и дефис), открытие `/about` напрямую — работает.
- **E1 · Итог.**
  - Сайт ученика по шагам, в рамке Chrome с его адресом.
  - Девять станций — плашками. Разгадка.
  - Что дальше: «свой проект — своя идея».

## 2. Программист
- **Один проект на урок** — состояние сайта ученика между станциями живёт в `store.r30` (тема, название, ник, код станций); каждая станция начинает с кода предыдущей, если она не пройдена — с готового эталона.
- **Данные темы** — копия JSONPlaceholder из Урока 26 (уже есть в движке): `users` поля `name` / `email`, `posts` `title` / `body`, `todos` `title` / `completed`. `Card` получает `title`, `text` — маппинг поля в станции 7 (`title={item.name}` и т. п.) — дан строкой, ученик пишет только `map` в станции 2 по стартовым данным.
- **Вес:** все пакеты урока (router, axios, i18next, styled-components, react-icons — 2–3 иконки) в одном файле — следить за 400 КБ gzip, иконки урезать.
- **Ник** в адресе — проверка `/^[a-z0-9-]{2,20}$/`, кириллица — своя причина.
- **Симуляторы** GitHub и Vercel — из Урока 29.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("30-dars. Yakuniy loyiha", 'Урок 30. Финальный проект', 'Lesson 30. Final project')
UI.themes → [L3("Klub", 'Клуб', 'Club'), L3("Blog", 'Блог', 'Blog'), L3("Vazifalar", 'Задачи', 'Tasks')]
UI.stations → [L3("Komponent", 'Компонент', 'Component'), L3("Props va map", 'Props и map', 'Props and map'), L3("Holat", 'Состояние', 'State'), L3("Forma", 'Форма', 'Form'), L3("Qidiruv", 'Поиск', 'Search'), L3("Sahifalar", 'Страницы', 'Pages'), L3("Server", 'Сервер', 'Server'), L3("Tillar", 'Языки', 'Languages'), L3("Internet", 'Интернет', 'Online')]
```
**S1**
- s1.say[0] uz: "Xush kelibsiz! Bugun maxsus kun: o'z saytingizni yasaymiz, boshidan oxirigacha. Mavzuni tanlang: klub, blog yoki vazifalar ro'yxati."
- s1.ask uz: "Saytingiz mavzusini tanlang"
- s1.say[1] uz: "Zo'r tanlov! Rostini aytsam, men shunday o'ylardim: haqiqiy saytni jamoa oylab yozadi, bizga bu og'irlik qiladi. Qani, tekshirib ko'ramiz."
- s1.askDone uz: "Topishmoq: haqiqiy saytni bir darsda yasash mumkinmi?"

**S2**
- s2.say[0] uz: "Mana yo'limiz: to'qqizta bekat. Har bir bekat bitta mavzu: komponent, props, holat, forma, qidiruv, sahifalar, server, tillar va internet."
- s2.say[1] uz: "Har bekatda saytingiz bir qadam o'sadi. Bo'sh Vite loyihasidan boshlaymiz."
- s2.help[0] uz: "Xaritadagi to'qqizta bekatga qarang."
- s2.help[1] uz: "Har bir bekatda bitta o'rgangan narsangizni ishlatasiz."
- s2.help[2] uz: "Uy g'ishtma-g'isht quriladi."

**S3**
- s3.ask uz: "Header komponentini yozing: saytingiz nomi chiqsin"
- s3.no.noExport uz: "Oz qoldi! Komponent eksport qilinmagan, App uni ko'rmayapti."
- s3.no.lower uz: "Hechqisi yo'q! Komponent nomi katta harf bilan boshlanadi."
- s3.ok uz: "Barakalla! Saytingizning shapkasi tayyor."

**S4**
- s4.ask uz: "Kartochkalarni massivdan map bilan chiqaring"
- s4.no.noKey uz: "Oz qoldi! Konsolda key haqida yozuv bor."
- s4.no.noProps uz: "Hechqisi yo'q! Kartochkalar bo'sh. Props'ni obyektdan bering."
- s4.ok uz: "Barakalla! Uchta kartochka chiqdi."

**S5**
- s5.ask uz: "Kartochkaga yurakcha tugmasini qo'shing: bosilganda son oshsin"
- s5.no.called uz: "Oz qoldi! Funksiya darrov ishlab ketdi. Strelka bilan bering."
- s5.no.zero uz: "Hechqisi yo'q! Nol ham ko'rinib qoldi. Shart aniq bo'lsin: noldan katta."
- s5.ok uz: "Barakalla! Yurakchalar sanayapti."

**S6**
- s6.ask uz: "Yangi narsa qo'shadigan forma yozing"
- s6.no.reload uz: "Oz qoldi! Sahifa qayta ochildi."
- s6.no.push uz: "Hechqisi yo'q! Holatga yangi massiv bering: uch nuqta bilan."
- s6.no.empty uz: "Unday emas: bo'sh narsa ham qo'shildi."
- s6.ok uz: "Barakalla! Saytingiz to'ldirilyapti."

**S7**
- s7.ask uz: "Qidiruv qo'shing: katta-kichik harf farq qilmasin"
- s7.no.lost uz: "Oz qoldi! Matn o'chirilganda narsalar qaytmadi. Asl ro'yxatga tegmang."
- s7.no.noMsg uz: "Hechqisi yo'q! Hech narsa topilmaganda sahifa jim."
- s7.ok uz: "Barakalla! Qidiruv ishlayapti."

**S8**
- s8.ask uz: "Ikki sahifa va menyu qo'shing: bosh sahifa va «Men haqimda»"
- s8.no.aTag uz: "Oz qoldi! Sahifa qayta yuklandi. Menyuda NavLink bo'lsin."
- s8.no.no404 uz: "Hechqisi yo'q! Noma'lum manzilda ekran bo'sh."
- s8.ok uz: "Barakalla! Saytingizda endi sahifalar bor."

**S9**
- s9.ask uz: "Ma'lumotni serverdan oling: yuklanish va xatoni ham ko'rsating"
- s9.no.loop uz: "Oz qoldi! So'rovlar to'xtamay ketdi. So'rov useEffect ichida bo'lsin."
- s9.no.noData uz: "Hechqisi yo'q! Holatga butun javob tushdi. data qismini oling."
- s9.no.forever uz: "Unday emas: internet yo'q bo'lganda yuklanish abadiy qoldi."
- s9.ok uz: "Barakalla! Saytingiz serverdan ma'lumot olyapti."

**S10**
- s10.ask uz: "Uchta matnni o'zbek va rus tilida lug'atga yozing"
- s10.no.keyShown uz: "Oz qoldi! Sahifada kalit ko'rinyapti."
- s10.no.sameLang uz: "Hechqisi yo'q! Til almashdi, matn esa o'zgarmadi."
- s10.ok uz: "Barakalla! Saytingiz ikki tilda gapiryapti."

**S11**
- s11.say[0] uz: "Endi saytingizga o'z ko'rinishini bering: rang va shapkadagi ikonka. Bu bekat majburiy emas, lekin chiroyli!"
- s11.ask uz: "Rang va ikonkani tanlang"
- s11.ok uz: "Ajoyib! Sayt endi aynan sizniki."

**S12**
- s12.ask uz: "Buzilgan qatorni bosing va tuzating"
- s12.r[0].say uz: "Bu yerda ikki mavzu to'qnashdi: forma va massiv. Qaysi qator ro'yxatni buzdi?"
- s12.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s12.ok uz: "Barakalla! Saytingiz yana ishlayapti."

**S13**
- s13.say[0] uz: "Oxirgi bekat: internet! build, push va Vercel. Bularni bilasiz, men tez ko'rsataman."
- s13.say[1] uz: "Endi siz: vercel.json faylini qo'shing va push qiling. Keyin saytingiz manzilini o'ylab toping."
- s13.ask uz: "vercel.json qo'shing, push qiling va manzilni yozing"
- s13.no.cyr uz: "Oz qoldi! Manzilda faqat lotin harflari, raqam va chiziqcha bo'ladi."
- s13.no.space uz: "Hechqisi yo'q! Manzilda bo'sh joy bo'lmaydi. Chiziqcha qo'ying."
- s13.no.noJson uz: "Unday emas: Men haqimda sahifasi to'g'ridan-to'g'ri ochilmadi. vercel.json joyidami?"
- s13.help[1] uz: "Bu nom band bo'lsa, Vercel manzil oxiriga o'zi qo'shimcha qo'shadi."
- s13.ok uz: "Saytingiz internetda! Havolani do'stlaringizga yuboring."

**E1**
- e1.say[0] uz: "Esingizdami, haqiqiy saytni bir darsda yasab bo'lmaydi degandim? Adashibman! Siz to'qqizta bekatdan o'tdingiz va saytingiz internetda."
- e1.say[1] uz: "Komponentlar, props, holat, forma, qidiruv, sahifalar, server, tillar va internet. Hammasini o'zingiz yozdingiz."
- e1.say[2] uz: "Endi o'z g'oyangizni o'ylab toping va uni React'da yasang. Siz bunga tayyorsiz! Omad!"

## 4. Общее решение
1. **14 экранов** — финал, как в Git (12) и JS (12), допустимо больше 8–10.
2. **«Bekat»** — станция (как карта в JS-финале). «Majburiy emas» у S11 — честно, «готово» без неё.
3. **Тема сайта меняет только данные и подписи**, код станций одинаковый — один эталон на три темы.
4. **Без моста** — курс React заканчивается; что дальше, решит заказчик.
5. **По итогам раунда (`urok-30/04-metodist-otvet.md`):** приветствие «Xush kelibsiz!» (правило частоты «Salom!»); сердце — `FaHeart`, без «♥»; дома адрес Vercel может получить добавку — сказано в лампочке; зачин загадки в прошедшем времени — исключение финала.
