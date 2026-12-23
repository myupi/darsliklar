Методист + редактор узбекского + программист · **Урок 21 «Поиск и фильтрация»** (`lessons/react/20-poisk-i-filtraciya.jsx`, n: 20), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-21/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - `SearchBox` и `query` у родителя (Урок 19);
  - `heroes` в state (Урок 20);
  - `&&` (Урок 15);
  - из JS — `filter` (JS, тема 36).
- **Новое:**
  - `includes` — «текст содержит»;
  - `toLowerCase` — «маленькими буквами»;
  - **отфильтрованный список считается при отрисовке**, а не пишется в state;
  - сообщение «ничего не найдено».
- **Цели:**
  1. `heroes.filter((hero) => hero.name.includes(query))`.
  2. Не затирать исходные данные: `const shown = …`, рисуем `shown`.
  3. Поиск без учёта регистра: `toLowerCase()` с обеих сторон.
  4. Пустой результат — понятное сообщение.
  5. Пустой `query` — показываются все (`includes("")` — `true`).
- **Загадка:** «отфильтрованный список надо положить в `setHeroes`». Разгадка — S3: сотрёшь текст — герои не вернутся.
- **Дуга (10 экранов):** S1 крючок → S2 показ `includes` → S3 показ «считаем при отрисовке» → S4 поле → S5 показ `toLowerCase` → S6 предсказание → S7 показ «ничего не найдено» → S8 найди и почини → S9 поиск по лавке → E1.

### Карточки
- **S1 · HOOK.**
  - В `App` в `onChange` поиска: `setQuery(text); setHeroes(heroes.filter(…))` — внутри `filter` новый `text`, не старый `query` (иначе фильтр отстаёт на букву).
  - Ученик печатает «Ro» — остался Robo. Стирает — Robo один, остальные пропали.
  - Загадка: Коди уверен, что так и надо.
- **S2 · SHOW «includes».**
  - Консоль: `"Robo".includes("Ro")` → `true`, `"Bulut".includes("Ro")` → `false`, `"Robo".includes("ro")` → `false` (запомнить на S5).
  - `includes` — «ichida bormi».
  - Помощь 1-2-3.
- **S3 · SHOW «Считаем при отрисовке».**
  - `const shown = heroes.filter((hero) => hero.name.includes(query));` перед `return`, в JSX — `shown.map(…)`. `heroes` не трогаем.
  - Печатаем «Ro» — Robo; стираем — все четыре вернулись.
  - Components: `heroes` всегда 4, `query` меняется. Разгадка: «ajratib olingan ro'yxat har chizishda hisoblanadi».
- **S4 · GAP** (2 раунда, скрытый прогон с другими героями и запросами).
  - R1 — `heroes.filter((hero) => ¤)` → `hero.name.includes(query)`. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `obj` | `hero.includes(query)` | ``hero.includes is not a function`` |
    | `exact` | `hero.name === query` | только точное имя |
    | `reversed` | `query.includes(hero.name)` | пусто, даже при пустом поиске |
    | `arr` | `heroes.name…` | белая страница, ``Cannot read properties of undefined (reading 'includes')`` |
    | `noReturn` | `{ hero.name.includes(query) }` | пусто: тело-блок без `return` |
  - R2 — `{¤.map((hero) => …)}` → `shown`. Причины:
    - `heroes` — фильтр не действует;
    - `query` — ``query.map is not a function``.
- **S5 · SHOW «toLowerCase».**
  - Печатаем «robo» — пусто.
  - `hero.name.toLowerCase().includes(query.toLowerCase())` — нашёлся. Обе стороны в маленьких буквах.
- **S6 · PREDICT** (3 раунда, близнецы):
  - `query = ""` → все;
  - «UCH» без `toLowerCase` → ничего;
  - `setHeroes(filter)` и стирание → герои не вернулись.
- **S7 · SHOW «Ничего не найдено».**
  - `{shown.length === 0 && <p>Hech narsa topilmadi</p>}` под списком.
  - И счётчик «Topildi: {shown.length} ta».
- **S8 · FIX** (3 раунда):
  - R1 — `setHeroes(heroes.filter(…))` в `onChange` → убрать, `shown`;
  - R2 — `hero.name === query`;
  - R3 — `toLowerCase` только с одной стороны.
- **S9 · OWN «Поиск по лавке».**
  - Поле и `items` (6 товаров).
  - Ученик пишет `const shown = items.filter(…)` без учёта регистра, вывод `shown` и сообщение для пустого.
  - Проверка серией: «QI», «tosh», «zzz», «».
  - Чек-лист: регистр не важен · стирание возвращает всё · пустой — сообщение.
- **E1** — плашки: includes · hisoblanadi, saqlanmaydi · toLowerCase · topilmadi. Мост к Router.

## 2. Программист
- **`rxengine`:** `includes`, `toLowerCase` у строк — в `tools/jsengine` уже есть (`STR_M`); добавить случаи урока в тесты.
- **Скрытые прогоны** — серией ввода в поле (`dom6`) и сравнением отрисованного списка с эталоном.
- **Факт:** `"abc".includes("")` → `true`, поэтому пустой поиск показывает всё — без особого кода.
- **«Derived state»** термином не называем.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("21-dars. Qidiruv va ajratish", 'Урок 21. Поиск и фильтрация', 'Lesson 21. Search and filtering')
UI.next → L3("React Router: 1-qism", 'React Router — часть 1', 'React Router, part 1')
UI.found → L3("Topildi: {n} ta", 'Найдено: {n}', 'Found: {n}')
```
**S1**
- s1.say[0] uz: "Salom! Qidiruv maydoni tayyor. Yozilgan matn bo'yicha qahramonlarni ajratib olaman va ajratib olingan ro'yxatni setHeroes'ga beraman."
- s1.say[1] uz: "Qani, qidiruvga Ro deb yozing, keyin o'chirib tashlang."
- s1.ask uz: "Qidiruvga «Ro» deb yozing, keyin uni o'chiring"
- s1.say[2] uz: "Robo topildi. Lekin matnni o'chirdik, qolgan qahramonlar qaytmadi! Ishonchim komil: ajratib olingan ro'yxatni holatga yozish to'g'ri. Siz nima deysiz? Bugun tekshiramiz."
- s1.askDone uz: "Topishmoq: ajratib olingan ro'yxatni holatga yozish kerakmi?"

**S2**
- s2.say[0] uz: "Oldin yangi so'z: includes, ya'ni ichida bormi degani. Robo so'zida Ro bormi? Ha, true. Bulut so'zida-chi? Yo'q, false."
- s2.say[1] uz: "Diqqat qiling: kichik ro bilan qidirsak, false chiqdi. includes katta va kichik harfni farqlaydi. Buni birozdan keyin hal qilamiz."
- s2.help[0] uz: "Konsoldagi uchta javobga qarang: true, false va yana false."
- s2.help[1] uz: "includes matn ichida boshqa matn borligini tekshiradi."
- s2.help[2] uz: "Kitobdan so'z qidirgandek: bor yoki yo'q."

**S3**
- s3.say[0] uz: "Endi topishmoq. setHeroes ajratib olingan ro'yxatni eski ro'yxat o'rniga yozib qo'ydi. Qolgan qahramonlar holatdan butunlay o'chib ketdi, qaytaradigan joy yo'q."
- s3.say[1] uz: "To'g'ri yo'li: heroes'ga tegmaymiz. return'dan oldin shown qutisini hisoblaymiz va sahifaga shown'ni chiqaramiz."
- s3.say[2] uz: "Ro yozamiz: Robo. O'chiramiz: hammasi qaytdi! Components'ga qarang: heroes doim to'rtta. Ajratib olingan ro'yxat holatda saqlanmaydi, har chizishda qaytadan hisoblanadi."
- s3.help[0] uz: "shown qutisiga va Components'dagi o'zgarmas heroes'ga qarang."
- s3.help[1] uz: "Asl ma'lumot holatda qoladi, ajratib olingani esa har safar hisoblanadi."
- s3.help[2] uz: "Javonni ko'zdan kechirgandek: kerakli kitoblarni ko'rasiz, qolganlari javonda turaveradi."

**S4**
- s4.ask[0] uz: "Qahramon ismida qidiruv matni bo'lsa, u ro'yxatda qolsin: shartni yozing"
- s4.ask[1] uz: "Sahifaga qaysi ro'yxatni chiqaramiz? Nomini yozing"
- s4.no.obj uz: "Oz qoldi! Butun obyektda includes yo'q. Uning ismini oling."
- s4.no.exact uz: "Hechqisi yo'q! Teng belgisi faqat to'liq ismni topadi. Ro yozilganda Robo topilmayapti."
- s4.no.reversed uz: "Unday emas: teskari bo'lib qoldi, hatto qidiruv bo'sh bo'lsa ham hech kim chiqmayapti. Ism ichida qidiruv matni bormi, shuni so'rang."
- s4.no.arr uz: "Oz qoldi! heroes bu butun massiv. Strelkadagi bitta qahramonni oling."
- s4.no.noReturn uz: "Hechqisi yo'q! Jingalak qavs bilan return kerak bo'ladi. Qavssiz yozing."
- s4.no.heroes uz: "Oz qoldi! Bu asl ro'yxat, u ajratilmagan. Ajratib olingan qutini chiqaring."
- s4.ok uz: "Barakalla! Qidiruv ishlayapti va hech kim yo'qolmayapti."

**S5**
- s5.say[0] uz: "Endi harflar. Kimdir robo deb kichik harf bilan yozadi. Ikkala tomonni ham kichik harfga aylantiramiz: toLowerCase."
- s5.say[1] uz: "Ism ham, qidiruv ham kichik harflarda solishtiriladi. robo, ROBO, Robo, hammasi topiladi!"
- s5.help[0] uz: "Ikkala tomondagi toLowerCase'ga qarang."
- s5.help[1] uz: "Ikkala matn bir xil harflarda bo'lsa, katta-kichik farqi yo'qoladi."
- s5.help[2] uz: "Ism yozilgan qog'ozni qanday harfda yozsangiz ham, odam o'sha."

**S6**
- s6.ask uz: "Nima chiqadi? Variantni tanlang"
- s6.right uz: "To'ppa-to'g'ri! Qidiruv qoidalarini bilasiz."
- s6.r[0].why uz: "Qiziq-a? Bo'sh matn har qanday so'z ichida bor. Shuning uchun bo'sh qidiruv hammani ko'rsatadi."
- s6.no uz: "Oz qoldi! Harflar bir xilmi? Ro'yxat holatda saqlanganmi?"

**S7**
- s7.say[0] uz: "Hech kim topilmasa, sahifa bo'm-bo'sh qolmasin. shown uzunligi nolga teng bo'lsa, hech narsa topilmadi degan yozuv chiqadi."
- s7.say[1] uz: "Yana tepada nechta topilgani yozilgan. Foydalanuvchi doim nima bo'layotganini bilsin."
- s7.help[0] uz: "Yozuvga va topilganlar soniga qarang."
- s7.help[1] uz: "Bo'sh natija uchun ham tushunarli xabar ko'rsatamiz."
- s7.help[2] uz: "Do'konda «bu narsa tugadi» degan yozuv bo'ladi-ku."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Qidiruv yana to'g'ri ishlayapti."

**S9**
- s9.say[0] uz: "Endi do'kon uchun qidiruv yozing! Katta-kichik harf farq qilmasin, matn o'chirilsa hammasi qaytsin, hech narsa topilmasa xabar chiqsin."
- s9.ask uz: "Ajratish qatorini, chiqishni va bo'sh natija xabarini yozing"
- s9.no.lost uz: "Oz qoldi! Matn o'chirildi, narsalar esa qaytmadi. Asl ro'yxatga tegmang."
- s9.no.case uz: "Hechqisi yo'q! QI deb yozilganda qilich topilmadi."
- s9.no.noMsg uz: "Unday emas: hech narsa topilmaganda sahifa jim qoldi."
- s9.ok uz: "Ajoyib! Do'koningizda endi qulay qidiruv bor."

**E1**
- e1.say[0] uz: "Esingizdami, ajratib olingan ro'yxatni holatga yozamiz degandim? Adashibman! Asl ma'lumot holatda qoladi, ajratib olingani esa har chizishda hisoblanadi."
- e1.say[1] uz: "includes matn ichida qidiradi, toLowerCase harflarni tenglashtiradi. Hech narsa topilmasa, buni aytamiz."
- e1.say[2] uz: "Saytimizda bitta sahifa bor. Do'kon va qahramonlar alohida sahifalarda bo'lsa-chi? Keyingi darsda React Router bilan sahifalar yasaymiz!"

## 4. Общее решение
1. **Слово:** «ajratish / ajratib olish» для фильтрации — как в JS-курсе (тема 36). Название — «Qidiruv va ajratish».
2. **«heroes'ga», «shown'ni»** — апостроф-аффикс по решению Урока 3.
3. **Мост:** Урок 22 — `App` стал огромным: поиск, лавка, профиль на одной странице.
4. **По итогам раунда (`urok-21/04-metodist-otvet.md`):** в S1 фильтр по новому `text`; исходы S4 R1 записаны; «ajratish», а не «saralash».
