Методист + редактор узбекского + программист · **Урок 24 «Сайт на нескольких языках»** (`lessons/react/23-i18n.jsx`, n: 23), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-24/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет. Библиотеку выбрал заказчик: react-i18next.

## 1. Методист
- **Знает:**
  - объекты и вложенность (JS, тема 21);
  - `npm install` (Урок 9);
  - import (Урок 6);
  - Router (Уроки 22–23);
  - события (Урок 12).
- **Новое:**
  - `npm install i18next react-i18next`;
  - файл `i18n.js` со словарями `resources`;
  - `import "./i18n"` в `main.jsx`;
  - `const { t, i18n } = useTranslation()`;
  - `t("ключ")`;
  - `i18n.changeLanguage("ru")`;
  - запасной язык.
- **Цели:**
  1. Тексты не пишут прямо в JSX — пишут ключ, а словарь каждого языка даёт слово.
  2. Ключ в `t()` должен точно совпадать с ключом словаря. Опечатка — на странице видно сам ключ.
  3. Смена языка — `i18n.changeLanguage`, весь сайт перерисовывается сам.
  4. Нет слова в словаре языка — берётся `fallbackLng` (узбекский).
- **Загадка:** «для трёх языков нужно три копии сайта». Разгадка — S3.
- **Дуга (10 экранов):** S1 крючок → S2 показ «установка и словари» → S3 показ `t()` → S4 поле → S5 показ «переключатель» → S6 предсказание → S7 сборка словаря → S8 найди и почини → S9 свой перевод → E1.

### Карточки
- **S1 · HOOK.**
  - Друзья Коди из Москвы и Лондона хотят читать сайт. Коди копирует папку `kodi-run` в `kodi-run-ru` и начинает переводить каждый файл вручную.
  - Ученик жмёт «Narx o'zgardi» (цена меча 50 → 60) — в узбекской копии поменялось, в русской осталось 50. Загадка.
- **S2 · SHOW «Установка и словари».**
  - Терминал: `npm install i18next react-i18next`.
  - Файл `src/i18n.js`: `resources = { uz: { translation: { title: "Kodi Run", buy: "Sotib olish" } }, ru: { translation: { title: "Kodi Run", buy: "Купить" } }, en: { … "Buy" } }`, затем `i18n.use(initReactI18next).init({ resources, lng: "uz", fallbackLng: "uz" })`.
  - В `main.jsx` — `import "./i18n";`.
  - Строку `init` дать готовой — разбираем только `resources`, `lng`, `fallbackLng`.
  - Помощь 1-2-3.
- **S3 · SHOW «t()».**
  - В `ShopItem`: `const { t } = useTranslation();` и `<button>{t("buy")}</button>`.
  - В «Памяти»: `t("buy")` → смотрит язык `uz` → «Sotib olish».
  - Курсор меняет в `i18n.js` `lng: "ru"` → «Купить». Цена — одна, в коде одна.
  - Разгадка: «sayt bitta, lug'at uchta».
- **S4 · GAP** (2 раунда, скрытый прогон на трёх языках).
  - R1 — `<h1>{¤}</h1>` → `t("title")`. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `str` | `"title"` | слово «title» |
    | `noQuotes` | `t(title)` | ``title is not defined`` |
    | `typo` | `t("titel")` | на странице «titel» — ключ не найден |
  - R2 — в словаре `ru`: `buy: ¤` → `"Купить"`. Причины:
    - `key` — `"buy"`;
    - `uzWord` — `"Sotib olish"`: русская страница по-узбекски;
    - `noQuotes`.
- **S5 · SHOW «Переключатель».**
  - В шапке три кнопки: `<button onClick={() => i18n.changeLanguage("ru")}>RU</button>` и т. д.; `const { t, i18n } = useTranslation()`.
  - Курсор жмёт RU, EN, UZ — весь сайт меняется сразу, на всех страницах Router, монеты в state не сбрасываются.
- **S6 · PREDICT** (3 раунда, близнецы):
  - `t("bye")` при ключе `buy` → «bye» на странице;
  - в `en` нет ключа `title`, язык `en` → узбекский «Kodi Run» (fallback);
  - `changeLanguage("de")` (нет словаря) → узбекский.
- **S7 · BUILD «Словарь меню».**
  - Из кусочков собрать для `ru` и `en`: `home`, `shop`, `profile` (`"Главная"`, `"Магазин"`, `"Профиль"`; `"Home"`, `"Shop"`, `"Profile"`) и в меню `t("home")` и т. д.
  - Лишние: `"home": "home"`, ключ на русском `главная:`, `t(home)`.
  - Проверка нажатиями переключателя.
- **S8 · FIX** (3 раунда):
  - R1 — нет `import "./i18n"` → везде ключи и предупреждение `You will need to pass in an i18next instance` (сверить);
  - R2 — опечатка ключа `t("profle")`;
  - R3 — кнопка `onClick={i18n.changeLanguage("en")}`: вызов при каждой отрисовке, в консоли ``Expected `onClick` listener to be a function, instead got a value of `object` type.``, возможна бесконечная перерисовка (сверить с живыми i18next / react-i18next).
- **S9 · OWN «Свой перевод».**
  - Страница профиля ученика (Урок 14) — 3 текста.
  - Ученик пишет ключи в `uz`, `ru`, `en`, `t()` в JSX, переключатель.
  - Чек-лист: три языка · ключей не видно · смена без перезагрузки · один пропущенный ключ — узбекский.
- **E1** — плашки: kalit · t("kalit") · changeLanguage · zaxira til. Мост к `useEffect`.

## 2. Программист
- **`rxengine`:** маленькая честная копия `i18next` + `react-i18next`:
  - `use`, `init`, `t` с поиском ключа и `fallbackLng`;
  - если ключ не найден — возвращает сам ключ (так в настоящем);
  - `changeLanguage` с перерисовкой подписчиков `useTranslation`.
- **`interpolation: { escapeValue: false }`** в init — дать в готовой строке без объяснения (React сам экранирует). Сверить, нужен ли в текущей версии — в документации react-i18next он есть в примере.
- **Имя файла `i18n.js`**, `import "./i18n"` — импорт ради выполнения, без имени. Одна фраза: «fayl ishga tushsin uchun».
- **Без `Suspense` и загрузки с сервера** — словари в файле.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("24-dars. Bir nechta tilli sayt", 'Урок 24. Сайт на нескольких языках', 'Lesson 24. A website in several languages')
UI.next → L3("useEffect: asoslar", 'useEffect: основы', 'useEffect: the basics')
```
**S1**
- s1.say[0] uz: "Moskva va Londondagi do'stlarim ham saytimizni o'qimoqchi. Butun papkani nusxalab, rus tilidagi nusxasini qo'lda tarjima qilyapman."
- s1.say[1] uz: "Menga shunday tuyuladi: uch til uchun saytning uchta nusxasi kerak. Qani, qilich narxini o'zgartiring-chi."
- s1.ask uz: "«Narx o'zgardi» tugmasini bosing"
- s1.say[2] uz: "O'zbekcha saytda oltmish, ruscha nusxada esa hali ham ellik! Har bir o'zgarishni uch joyda qilish kerak ekan. Boshqa yo'li bormi? Bugun ko'ramiz."
- s1.askDone uz: "Topishmoq: uch til uchun saytning uch nusxasi kerakmi?"

**S2**
- s2.say[0] uz: "Tillar uchun tayyor kutubxona bor: react-i18next. Terminalda ikkita paketni o'rnatamiz."
- s2.say[1] uz: "i18n.js faylida lug'atlar: har bir tilda bir xil kalitlar, qiymatlari esa o'z tilida. buy kalitining o'zbekchasi Sotib olish, ruschasi esa kupit."
- s2.say[2] uz: "lng boshlang'ich til, fallbackLng esa zaxira til. Bu fayl main.jsx ichida import qilinadi, ishga tushishi uchun."
- s2.help[0] uz: "Uchta lug'atdagi bir xil kalitlarga qarang."
- s2.help[1] uz: "Kalit bitta, har bir tilda unga o'z so'zi bog'langan."
- s2.help[2] uz: "Uch tilli lug'at kitobi kabi: so'z bitta, tarjimasi uchta."

**S3**
- s3.say[0] uz: "Komponentda useTranslation'dan t funksiyasini olamiz. Matn o'rniga t va qavs ichida kalit yoziladi."
- s3.say[1] uz: "t kalitni joriy tildagi lug'atdan qidiradi va so'zni qaytaradi. Tilni ruschaga almashtiramiz: tugmada endi ruscha so'z. Narx esa bitta, kodda bitta joyda."
- s3.say[2] uz: "Topishmoq yechildi: sayt bitta, lug'at uchta. Nusxalar kerak emas."
- s3.help[0] uz: "t chaqiruviga va lug'atdan kelgan so'zga qarang."
- s3.help[1] uz: "Matn kodda emas, lug'atda. Kodda faqat kalit turadi."
- s3.help[2] uz: "Muzeydagi audiogid kabi: eksponat bitta, tilni tanlaysiz."

**S4**
- s4.ask[0] uz: "Sarlavha lug'atdan olinsin: yozing"
- s4.ask[1] uz: "Rus lug'atida buy kalitiga so'z bering"
- s4.no.str uz: "Oz qoldi! Bu shunchaki so'z bo'lib qoldi. Kalitni t funksiyasiga bering."
- s4.no.noQuotes uz: "Hechqisi yo'q! Kalit matn, qo'shtirnoqqa oling."
- s4.no.typo uz: "Oz qoldi! Sahifada kalitning o'zi chiqdi, demak, lug'atda bunday kalit yo'q. Harflarni solishtiring."
- s4.no.noT uz: "Unday emas: t funksiyasi useTranslation'dan olinmagan."
- s4.no.key uz: "Oz qoldi! Bu kalitning o'zi. Rus tilidagi so'zni yozing."
- s4.no.uzWord uz: "Hechqisi yo'q! Rus lug'atida o'zbekcha so'z turibdi."
- s4.ok uz: "Barakalla! Uchala tilda ham to'g'ri chiqyapti."

**S5**
- s5.say[0] uz: "Endi tilni almashtirish tugmalari. useTranslation'dan t bilan birga i18n ham olinadi. Tugma bosilganda changeLanguage chaqiriladi."
- s5.say[1] uz: "RU bosamiz: butun sayt ruscha. EN: inglizcha. Do'konga o'tamiz, til saqlanib qoldi, tangalar ham joyida."
- s5.help[0] uz: "Tugmalardagi changeLanguage chaqiruviga qarang."
- s5.help[1] uz: "Til almashsa, t ishlatgan hamma komponent o'zi qayta chiziladi."
- s5.help[2] uz: "Televizorda subtitr tilini almashtirgandek."

**S6**
- s6.ask uz: "Sahifada nima chiqadi? Variantni tanlang"
- s6.right uz: "To'ppa-to'g'ri! Lug'at qanday ishlashini tushundingiz."
- s6.r[1].why uz: "Qiziq-a? Inglizcha lug'atda bu kalit yo'q, shuning uchun zaxira til ishladi."
- s6.no uz: "Oz qoldi! Kalit lug'atda bormi? Bu til uchun lug'at bormi?"

**S7**
- s7.ask uz: "Menyu uchun rus va ingliz lug'atlarini yig'ing"
- s7.no.sameWord uz: "Oz qoldi! Qiymat kalitning o'zi bo'lib qoldi. Tilga mos so'zni oling."
- s7.no.ruKey uz: "Hechqisi yo'q! Kalitlar hamma tilda bir xil va lotincha bo'ladi."
- s7.no.noQuotes uz: "Unday emas: qo'shtirnoqsiz kalit quti nomi bo'lib qoldi."
- s7.ok uz: "Juda zo'r! Menyu uch tilda gapiryapti."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Tarjima yana ishlayapti."
- s8.r[2].ok uz: "Barakalla! Qavs bilan til darrov almashardi. Strelka bilan esa faqat bosilganda almashadi."

**S9**
- s9.say[0] uz: "Endi profilingizni uch tilda gapirtiring! Uchta matn uchun kalitlar, uchala lug'at va tugmalar."
- s9.ask uz: "Kalitlarni, lug'atlarni va t chaqiruvlarini yozing"
- s9.no.keyShown uz: "Oz qoldi! Sahifada kalit ko'rinyapti. Lug'atda shunday kalit bormi?"
- s9.no.sameLang uz: "Hechqisi yo'q! Til almashdi, lekin matn o'zgarmadi."
- s9.no.noT uz: "Unday emas: t funksiyasi useTranslation'dan olinmagan."
- s9.ok uz: "Ajoyib! Profilingiz endi uch tilda."

**E1**
- e1.say[0] uz: "Esingizdami, uch til uchun uch nusxa kerak degandim? Adashibman! Sayt bitta, so'zlar lug'atda. Kodda faqat kalit turadi."
- e1.say[1] uz: "t kalitni joriy tildan qidiradi, topmasa zaxira tildan oladi. changeLanguage esa butun saytni bir zumda boshqa tilga o'tkazadi."
- e1.say[2] uz: "Sahifa ochilishi bilan biror ish qilish kerak bo'lsa-chi? Masalan, xabar chiqarish yoki ma'lumot so'rash. Keyingi darsda useEffect!"

## 4. Общее решение
1. **Слова:** «lug'at» — словарь, «kalit» — ключ, «zaxira til» — запасной язык. «Kalit» уже значит предмет в лавке; путаницы нет — в уроке нет предмета kalit, примеры — qilich.
2. **Русские слова в узбекской речи — латиницей или описанием** («ruschasi esa kupit»): кириллица в голос uz не идёт.
3. **Строку `init` даём целиком** — 11–14 лет не разбирают цепочку `use().init()`.
4. **Мост:** Урок 25 — `document.title` и «Xush kelibsiz» при открытии страницы.
5. **По итогам раунда (`urok-24/04-metodist-otvet.md`):** `noT` — в S9; S8 R3 — вызов при каждой отрисовке и Promise в `onClick`, исход сверить; «useTranslation'dan» без слова «hook».
