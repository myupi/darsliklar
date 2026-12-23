Методист + редактор узбекского + программист · **Урок 23 «React Router — часть 2»** (`lessons/react/22-router-2.jsx`, n: 22), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-23/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - `Routes`, `Route`, `Link` (Урок 22);
  - массив героев и `find` (JS, тема 35);
  - условный рендеринг (Урок 15);
  - шаблонные строки (JS, тема 38).
- **Новое:**
  - параметр в адресе `path="/hero/:id"`;
  - `useParams()`;
  - ссылки в `map`: ``<Link to={`/hero/${hero.id}`}>``;
  - «не найден» внутри страницы;
  - 404: `path="*"`;
  - `NavLink` и класс `active`.
- **Цели:**
  1. Одна страница-шаблон на всех героев: `:id` — место, которое меняется.
  2. `const { id } = useParams()` достаёт кусок адреса — **всегда текст**.
  3. Героя находим `find` по `id`; если нет — «Qahramon topilmadi».
  4. Неизвестный адрес → `path="*"` с ссылкой домой.
  5. `NavLink` сам подсвечивает текущий пункт меню (класс `active`).
- **Загадка:** «для 4 героев — 4 `Route` и 4 файла-страницы». Разгадка — S3.
- **Дуга (10 экранов):** S1 крючок → S2 показ `:id` и `useParams` → S3 показ «одна страница — все герои» → S4 поле → S5 предсказание → S6 показ 404 → S7 показ `NavLink` → S8 найди и почини → S9 свои страницы героев → E1.

### Карточки
- **S1 · HOOK.**
  - Лавка героев: Коди хочет страницу у каждого. Начинает: `pages/Kodi.jsx`, `pages/Robo.jsx`… и `Route path="/kodi"`, `Route path="/robo"`.
  - Ученик жмёт «Qahramon qo'shish» — появился пятый герой (Shamol), а его страница по клику пустая. Загадка: Коди готов писать ещё один файл.
- **S2 · SHOW.**
  - `<Route path="/hero/:id" element={<HeroPage />} />`.
  - В `HeroPage`: `const { id } = useParams();` и `<h1>Qahramon: {id}</h1>`.
  - Курсор пишет `/hero/robo` → «Qahramon: robo», `/hero/uchqun` → «uchqun». Двоеточие — «bu joy o'zgaradi».
  - Помощь 1-2-3.
- **S3 · SHOW «Одна страница — все герои».**
  - `heroes` с `id: "kodi"`, `"robo"`…; `const hero = heroes.find((h) => h.id === id);` и карточка героя.
  - Список: ``heroes.map((hero) => <Link key={hero.id} to={`/hero/${hero.id}`}>{hero.name}</Link>)`` — пять ссылок, Shamol тоже работает.
  - Разгадка: «bitta komponent, besh sahifa».
- **S4 · GAP** (2 раунда, проверка — переходы и скрытый герой).
  - R1 — `const { ¤ } = useParams();` → `id` (имя как после двоеточия). Причины:
    - `other` — `name`: `undefined`, «Qahramon: »;
    - `noBraces` — `const id = useParams()` → белая страница: ``Objects are not valid as a React child``.
  - R2 — ``<Link to={¤}>`` → `` `/hero/${hero.id}` ``. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `literal` | `"/hero/hero.id"` | «Qahramon topilmadi» |
    | `plain` | `"/hero/${hero.id}"` | обычные кавычки: адрес с `$%7Bhero.id%7D`, «topilmadi» |
    | `noSlash` | `` `hero/${hero.id}` `` | список на `/` — работает: успех с пометкой (ловушка — S8 R3) |
    | `name` | `` `/hero/${hero.name}` `` | «Robo» ≠ «robo» → «topilmadi» |
    | `colon` | `"/hero/:id"` | `id` = «:id» → «topilmadi» |
- **S5 · PREDICT** (3 раунда, близнецы):
  - `/hero/bulut` → карточка Bulut;
  - `/hero/ajdar` → «Qahramon topilmadi»;
  - `id` из адреса `"5"` и `h.id === 5` (число) → не найден: параметр — всегда текст.
- **S6 · SHOW «404».**
  - Последним `<Route path="*" element={<NotFound />} />`.
  - `/kontakt` → «Bunday sahifa yo'q» и `<Link to="/">Bosh sahifaga</Link>`. Звёздочка — «qolgan hamma manzil».
  - Разница: `/hero/ajdar` — страница есть, героя нет («topilmadi» внутри); `/kontakt` — нет страницы (404).
- **S7 · SHOW «NavLink».**
  - Меню из Урока 22: `Link` → `NavLink`.
  - На странице Do'kon в Elements у ссылки `class="active"`; в `App.css` `.active { color: orange; }` → текущий пункт оранжевый.
  - Переходы — подсветка едет.
- **S8 · FIX** (3 раунда):
  - R1 — `path="/hero/id"` (без двоеточия): по `/hero/robo` — 404;
  - R2 — `h.id === 5` с числами в данных → привести к одному виду, `id: "5"`;
  - R3 — `path="*"` первым: перехватывает всё? В v7 порядок не важен (ранжирование) — заменить на `Link to="hero/robo"` без `/` на странице героя (в v7 — от маршрута: `/hero/kodi/hero/robo`, 404; сверить).
- **S9 · OWN «Страницы предметов».**
  - Лавка: `items` с `id`, страница `/item/:id`.
  - Ученик пишет `Route`, `useParams` и `find` в `ItemPage`, ссылки в списке, «Narsa topilmadi», `path="*"`.
  - Проверка переходами + скрытый предмет + `/item/yoq` + `/abc`.
  - Чек-лист: каждая ссылка ведёт к своему · неизвестный предмет — сообщение · неизвестный адрес — 404 · меню подсвечено.
- **E1** — плашки: :id · useParams · find + topilmadi · path="*" · NavLink. Мост к языкам.

## 2. Программист
- **`rxengine` / router:**
  - сопоставление `:param`;
  - ранжирование маршрутов как в v7 (статический > динамический > `*`), поэтому порядок `Route` не важен — **сценарий S8 R3 учитывает это**;
  - относительная ссылка `to="hero/robo"` внутри `/hero/kodi` в v7 разрешается относительно маршрута — сверить на живом, что получается `/hero/hero/robo` или `/hero/robo`; выбрать раунд по факту.
- **`NavLink`:** класс `active` при совпадении. У `to="/"` после пути проверяется символ «/», поэтому на `/shop` главная не горит — `end` не нужен (по коду v6–v7; сверить).
- **`useParams`** возвращает строки — честно.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("23-dars. React Router: 2-qism", 'Урок 23. React Router — часть 2', 'Lesson 23. React Router, part 2')
UI.next → L3("Bir nechta tilli sayt", 'Сайт на нескольких языках', 'A website in several languages')
UI.notFound → L3("Qahramon topilmadi", 'Герой не найден', 'Hero not found')
```
**S1**
- s1.say[0] uz: "Xush kelibsiz! Har bir qahramonga alohida sahifa yasayapman: Kodi fayli, Robo fayli va har biriga Route. To'rtta bo'ldi."
- s1.say[1] uz: "Qani, yangi qahramon qo'shing va uning sahifasini oching-chi."
- s1.ask uz: "«Qahramon qo'shish»ni bosing, keyin Shamolni oching"
- s1.say[2] uz: "Shamol sahifasi bo'sh! O'ylashimcha, har bir qahramonga yana bitta fayl va Route yozish kerak. Yuzta qahramon bo'lsa, yuzta fayl. Rostdan shundaymi?"
- s1.askDone uz: "Topishmoq: har bir qahramonga alohida sahifa fayli kerakmi?"

**S2**
- s2.say[0] uz: "Manzilning bir qismi o'zgarishi mumkin. path ichida ikki nuqta va id yozamiz. Ikki nuqta bu joy o'zgaradi degani."
- s2.say[1] uz: "Sahifada useParams funksiyasi manzildagi shu qismni olib beradi. hero, keyin robo yozamiz: Qahramon robo. uchqun yozamiz: Qahramon uchqun."
- s2.help[0] uz: "path'dagi ikki nuqtaga va sahifadagi useParams'ga qarang."
- s2.help[1] uz: "Ikki nuqtali qism manzildan olinadi va komponentga keladi."
- s2.help[2] uz: "Konvertdagi bo'sh joy kabi: ism har safar boshqa, konvert bir xil."

**S3**
- s3.say[0] uz: "Endi id bo'yicha qahramonni topamiz: find, JavaScript darslaridagidek. Sahifa topilgan qahramonning kartochkasini chizadi."
- s3.say[1] uz: "Ro'yxatdagi har bir ism Link bo'ladi, manzil teskari qo'shtirnoq ichida yig'iladi. Shamol ham ishlayapti!"
- s3.say[2] uz: "Topishmoq yechildi: bitta komponent va bitta Route. Qahramon nechta bo'lsa, sahifa ham shuncha."
- s3.help[0] uz: "find qatoriga va ro'yxatdagi Link manzillariga qarang."
- s3.help[1] uz: "Bitta qolip har bir qahramon uchun o'z ma'lumotini ko'rsatadi."
- s3.help[2] uz: "Kutubxonada har kitobga alohida bino qurilmaydi, javonda raqami bor."

**S4**
- s4.ask[0] uz: "Manzildagi o'zgaruvchi qismni oling: nomini yozing"
- s4.ask[1] uz: "Har bir qahramon ismi uning sahifasiga olib borsin: manzilni yozing"
- s4.no.other uz: "Oz qoldi! Nom path'da ikki nuqtadan keyin yozilgan so'z bilan bir xil bo'lishi kerak."
- s4.no.noBraces uz: "Hechqisi yo'q! useParams obyekt qaytaradi. id'ni jingalak qavs bilan oling."
- s4.no.literal uz: "Oz qoldi! Manzil oxirida hero.id so'zining o'zi turibdi. Qiymatni dollar va jingalak qavs bilan qo'ying."
- s4.no.plain uz: "Hechqisi yo'q! Dollar oddiy qo'shtirnoqda ishlamaydi. Teskari qo'shtirnoq kerak."
- s4.okSlash uz: "Ishladi! Lekin manzilni qiya chiziq bilan boshlang: boshqa sahifadan bunday havola adashib ketadi."
- s4.no.name uz: "Oz qoldi! Ism katta harf bilan, id esa kichik. Manzilga id'ni qo'ying."
- s4.no.colon uz: "Hechqisi yo'q! Ikki nuqta faqat path ichida. Link'da aniq qahramonning id qiymati kerak."
- s4.ok uz: "Barakalla! Har bir ism o'z sahifasini ochyapti."

**S5**
- s5.ask uz: "Nima chiqadi? Variantni tanlang"
- s5.right uz: "To'ppa-to'g'ri! Manzil parametrlarini yaxshi tushundingiz."
- s5.r[2].why uz: "Qiziq-a? Manzildan kelgan id doim matn. Matnli besh va son besh uchta teng belgisi bilan teng emas."
- s5.no uz: "Oz qoldi! Bunday qahramon bormi? Manzildan son keladimi yoki matn?"

**S6**
- s6.say[0] uz: "Kimdir manzilni adashib yozsa-chi? Masalan, kontakt. Bunday sahifa yo'q va ekran bo'm-bo'sh. Oxiriga yulduzcha manzilli Route qo'shamiz: qolgan hamma manzil degani."
- s6.say[1] uz: "Endi bunday sahifa yo'q degan yozuv va bosh sahifaga havola chiqadi. Farqiga qarang: hero, keyin ajdar yozsak, sahifa bor, qahramon yo'q. Kontakt yozsak, sahifaning o'zi yo'q."
- s6.help[0] uz: "Yulduzcha manzilli Route'ga va NotFound sahifasiga qarang."
- s6.help[1] uz: "Hech bir Route mos kelmasa, yulduzcha ishlaydi."
- s6.help[2] uz: "Pochtachi manzilni topmasa, xatni qaytarib, sababini yozadi."

**S7**
- s7.say[0] uz: "Menyuda hozir qaysi sahifadamiz? Link o'rniga NavLink yozamiz. U joriy sahifaning havolasiga o'zi active degan class qo'yadi."
- s7.say[1] uz: "CSS'da active class'iga to'q sariq rang berdik. Do'konga o'tamiz: Do'kon yondi. Profilga: Profil yondi."
- s7.help[0] uz: "Elements oynasidagi active class'iga va menyu rangiga qarang."
- s7.help[1] uz: "NavLink manzil mos kelsa, o'zi active class'ini qo'yadi."
- s7.help[2] uz: "Xaritadagi «Siz shu yerdasiz» belgisi kabi."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Sahifalar yana to'g'ri ochilyapti."

**S9**
- s9.say[0] uz: "Endi do'kondagi har bir narsaga o'z sahifasi! Manzil, useParams va find bilan topish, topilmasa xabar, noma'lum manzilga esa to'rt yuz to'rt sahifasi."
- s9.ask uz: "Route'ni, ItemPage ichini va ro'yxatdagi havolalarni yozing"
- s9.no.wrongItem uz: "Oz qoldi! Havola boshqa narsaning sahifasini ochyapti."
- s9.no.noMsg uz: "Hechqisi yo'q! Yo'q narsa so'ralganda sahifa jim qoldi yoki qizil yozuv chiqdi."
- s9.no.no404 uz: "Unday emas: noma'lum manzilda bo'm-bo'sh ekran."
- s9.ok uz: "Ajoyib! Do'koningizdagi har bir narsaning o'z sahifasi bor."

**E1**
- e1.say[0] uz: "Esingizdami, har bir qahramonga alohida fayl kerak degandim? Adashibman! Ikki nuqtali manzil va useParams bilan bitta sahifa hammaga yetadi."
- e1.say[1] uz: "Manzildagi qiymat doim matn. Topilmasa, xabar ko'rsatamiz. Noma'lum manzilga yulduzcha Route, menyuga esa NavLink."
- e1.say[2] uz: "Saytimizni turli mamlakatdagi do'stlar ham o'qisa-chi? Keyingi darsda sayt uch tilda gapiradi!"

## 4. Общее решение
1. **404 в речи** — «to'rt yuz to'rt sahifasi»; на экране — 404.
2. **S8 R3 — по факту живого Router v7** (программист сверяет относительную ссылку; в любом случае — 404).
3. **Мост:** Урок 24 — главная и меню на трёх языках через словари.
4. **По итогам раунда (`urok-23/04-metodist-otvet.md`):** исходы S4 записаны, `noSlash` — успех с пометкой; S8 R3 — 404 от маршрута; `end` у главной не нужен; «class», «qiya chiziq», «useParams funksiyasi».
