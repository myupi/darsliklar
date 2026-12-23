Методист + редактор узбекского + программист · **Урок 16 «Массивы и map()»** (`lessons/react/15-massivy-i-map.jsx`, n: 15), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-16/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - из JS — массивы, `map` / `forEach` / `filter` / `find` с функцией по имени (JS, темы 34–37);
  - стрелки (Урок 12);
  - JSX и `{ }`.
- **Новое:**
  - список в JSX: `{items.map((item) => <li key={item}>{item}</li>)}`;
  - `key`;
  - ловушки: `forEach` (ничего), стрелка с `{ }` без `return`.
- **Цели:**
  1. Список на странице строится из массива: добавили элемент — пункт появился сам.
  2. Нужен `map`: он возвращает новый массив JSX. `forEach` возвращает `undefined`.
  3. Стрелка без фигурных скобок сама возвращает. Со скобками нужен `return`.
  4. У каждого пункта уникальный `key`. Без него React путает пункты.
- **Загадка:** «`key` — просто украшение, список без него работает так же». Разгадка — S6.
- **Дуга (10 экранов):** S1 крючок → S2 показ `map` → S3 поле → S4 показ `key` → S5 предсказание → S6 показ «зачем key» → S7 сборка списка героев → S8 найди и почини → S9 свой список → E1.

### Карточки
- **S1 · HOOK.**
  - Лавка: в коде массив `const items = ["qilich", "qalqon", "kalit"];`, а в JSX три `<li>` руками.
  - Коди добавляет в массив «sehrli tosh» — страница не изменилась. Ученик жмёт «Saqlash», видит это.
  - Затем загадка про `key`.
- **S2 · SHOW.**
  - Функция по имени, как в JS: `function toLi(item) { return <li>{item}</li>; }` и `{items.map(toLi)}` — четыре пункта, «sehrli tosh» тоже.
  - Коротко стрелкой: `{items.map((item) => <li>{item}</li>)}`.
  - В консоли предупреждение ``Each child in a list should have a unique "key" prop.``
  - Помощь 1-2-3.
- **S3 · GAP** (2 раунда, скрытый прогон с другим массивом).
  - R1 — `{items.¤(toLi)}` → `map`. Причины:
    - `forEach` — пусто;
    - `filter` — слова слиплись в строку;
    - `find` — одно слово;
    - `case` — `Map` → ``items.Map is not a function``.
  - R2 — `items.map((item) => ¤)` → `<li>{item}</li>`. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `noBraces` | `<li>item</li>` | «item» столько раз, сколько вещей |
    | `noLi` | `item` | слова слиплись |
    | `block` | `{item}`, `{<li>{item}</li>}` | пусто: после `=>` открылось тело функции без `return` |
    | `str` | `"<li>" + item` | видны теги текстом |
    | `whole` | `<li>{items}</li>` | всё в каждом пункте |
- **S4 · SHOW «key».**
  - `<li key={item}>` — предупреждение ушло.
  - `key` — «паспорт» пункта, уникальный среди соседей. У объектов — `id` или имя.
  - На странице `key` не виден (Elements).
- **S5 · PREDICT** (3 раунда, близнецы):
  - `forEach` вместо `map` → пусто;
  - `(item) => { <li>{item}</li> }` → пусто;
  - два одинаковых `key` («qilich» дважды) → предупреждение ``Encountered two children with the same key``.
- **S6 · SHOW «Зачем key».**
  - Список «Sumkani yig'» с галочками, `key={index}` (номер). Код удаления свёрнут («o'chirish kodi ▸»): состояние со списком — Урок 20. Курсор ставит галочку у «qalqon», затем удаляет первый пункт — галочка «перепрыгнула» на «kalit».
  - С `key={item}` — галочка осталась у «qalqon».
  - Почему: React узнаёт пункт по `key`; номер у всех сдвинулся. Разгадка.
- **S7 · BUILD «Герои».** Из `heroes = ["Kodi", "Robo", "Uchqun", "Bulut"]`:
  - кусочки: `<ul>`, `{heroes.map(`, `(hero) =>`, `<li key={hero}>`, `{hero}`, `</li>`, `)}`, `</ul>`;
  - лишние: `forEach(`, `(hero) => {`, `key={1}`.

  Скрытый прогон — 6 героев.
- **S8 · FIX** (3 раунда):
  - R1 — `.forEach`;
  - R2 — стрелка с `{ }` без `return`;
  - R3 — без `key`: страница верна, но консоль жёлтая — нажать строку `<li>` и добавить `key`.
- **S9 · OWN.**
  - Свой массив из 3–6 своих предметов (поле массива), список через `map` с `key` и строка «Jami: {items.length} ta».
  - Чек-лист: всё из массива · у каждого `key` · число верное · консоль чистая.
  - Скрытый прогон добавляет элемент.
- **E1** — плашки: massiv → ro'yxat · map, forEach emas · key · `{ }` bo'lsa return. Мост.

## 2. Программист
- **`rxengine`:** массив JSX рисуется как дети. `forEach` даёт `undefined` → ничего.
  - Проверка ключей — как в React: отсутствует → предупреждение; повтор → предупреждение `same key`. Точный текст сверить с React 19.
- **S6:** галочка — неуправляемый `<input type="checkbox">`, его состояние живёт в DOM. При `key={index}` React переиспользует узлы по позиции — честный эффект. Индекс берём вторым параметром `map((item, i) => …)`. Одной фразой: «map второй параметром даёт номер».
- **`filter(toLi)`** — JSX-объект истинный, массив строк печатается слитно. Честно.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("16-dars. Massivlar va map", 'Урок 16. Массивы и map()', 'Lesson 16. Arrays and map()')
UI.next → L3("Komponentlar, props va map", 'Компоненты, props и map', 'Components, props and map')
```
**S1**
- s1.say[0] uz: "Do'kondagi narsalar items massivida turibdi. Lekin sahifadagi ro'yxatni qo'lda yozganman. Massivga sehrli toshni qo'shdim. Qani, «Saqlash»ni bosing."
- s1.ask uz: "«Saqlash»ni bosing"
- s1.say[1] uz: "Sahifa o'zgarmadi! Qo'lda yozilgan ro'yxat massivni bilmaydi. Bugun ro'yxatni massivning o'zidan yasaymiz."
- s1.say[2] uz: "Do'stim aytdi: ro'yxatdagi har bir elementga key kerak. Men aniq bilaman: key shunchaki bezak, ro'yxat usiz ham xuddi shunday ishlaydi. Siz nima deysiz? Tekshirib ko'ramiz."
- s1.askDone uz: "Topishmoq: key shunchaki bezakmi?"

**S2**
- s2.say[0] uz: "JavaScript darslaridagi map'ni eslaysizmi? U massivning har bir elementidan yangi narsa yasaydi. Bu yerda har bir narsadan li tegini yasaymiz."
- s2.say[1] uz: "Oldin nomli funksiya bilan, keyin qisqa strelka bilan. Mana, to'rtta narsa, sehrli tosh ham chiqdi! Massivga qo'shsak, ro'yxat o'zi o'sadi."
- s2.say[2] uz: "Lekin konsolda sariq yozuv: har bir elementga key kerak. Hozircha bunga qaramay turamiz."
- s2.help[0] uz: "map ichidagi strelkaga va sahifadagi ro'yxatga qarang."
- s2.help[1] uz: "map massivdagi har bir narsadan JSX yasaydi va ularni yangi massivga yig'adi."
- s2.help[2] uz: "Har bir o'quvchiga bittadan kartochka tarqatgandek."

**S3**
- s3.ask[0] uz: "Nuqtadan keyin kerakli nomni yozing: u har bir narsadan li yasasin"
- s3.ask[1] uz: "Strelkadan keyin har bir narsadan nima yasalishini yozing"
- s3.no.forEach uz: "Oz qoldi! forEach har bir narsani aylanib chiqadi, lekin hech narsa qaytarmaydi. Sahifa bo'sh qoldi."
- s3.no.filter uz: "Hechqisi yo'q! filter narsalarni ajratib oladi, teg yasamaydi. So'zlar bir-biriga yopishib qoldi."
- s3.no.find uz: "Unday emas: find faqat bitta narsani topadi."
- s3.no.case uz: "Oz qoldi! map kichik harflar bilan yoziladi."
- s3.no.noBraces uz: "Oz qoldi! Jingalak qavssiz item so'zining o'zi chiqdi. Qutini jingalak qavs ichiga oling."
- s3.no.noLi uz: "Hechqisi yo'q! So'zlar chiqdi, lekin bir qatorga yopishib qoldi. Har birini li tegiga o'rang."
- s3.no.block uz: "Oz qoldi! Strelkadan keyin jingalak qavs ochildi, endi u funksiya tanasi: return yo'q, sahifa bo'sh. Qavssiz li tegini yozing."
- s3.no.str uz: "Unday emas: qo'shtirnoq ichidagi teglar matn bo'lib chiqdi. JSX tegini qo'shtirnoqsiz yozing."
- s3.no.whole uz: "Oz qoldi! Har bir qatorga butun massiv tushib qoldi. Strelkadagi bitta narsa nomini yozing."
- s3.ok uz: "Barakalla! Ro'yxat massivdan yasaldi."

**S4**
- s4.say[0] uz: "Endi key. Har bir li tegiga key atributini beramiz: narsaning nomi. Sariq yozuv yo'qoldi."
- s4.say[1] uz: "key bu elementning pasporti, ya'ni React uni shu orqali taniydi degani. Qo'shnilar o'rtasida key takrorlanmasligi kerak. Sahifada esa u ko'rinmaydi."
- s4.help[0] uz: "li tegidagi key atributiga va toza konsolga qarang."
- s4.help[1] uz: "key har bir elementni boshqalardan ajratib turadi."
- s4.help[2] uz: "Sinfda har bir o'quvchining o'z raqami bor, adashtirib bo'lmaydi."

**S5**
- s5.ask uz: "Nima bo'ladi? Variantni tanlang"
- s5.right uz: "To'ppa-to'g'ri! Massivdan ro'yxat yasash qoidalarini bilasiz."
- s5.r[1].why uz: "Qiziq-a? Strelkadan keyin jingalak qavs ochilsa, return yozish shart. Usiz funksiya hech narsa qaytarmaydi."
- s5.no uz: "Oz qoldi! Nuqtadan keyin nima turibdi: map yoki forEach? Strelkadan keyin nima turibdi?"

**S6**
- s6.say[0] uz: "Endi topishmoqni tekshiramiz. Sumka ro'yxatida galochkalar bor, key sifatida esa tartib raqami turibdi. Qalqonga galochka qo'yamiz va birinchi narsani o'chiramiz."
- s6.say[1] uz: "Voy, galochka kalitga sakrab o'tdi! React raqamga qaradi, raqamlar esa siljib ketdi. Endi key sifatida narsa nomini beramiz va yana sinaymiz: galochka qalqonda qoldi."
- s6.say[2] uz: "Topishmoq yechildi: key bezak emas. React key orqali qaysi element qaysi ekanini biladi."
- s6.help[0] uz: "Galochkaga qarang: birinchi safar sakradi, ikkinchi safar joyida qoldi."
- s6.help[1] uz: "key o'zgarmas va takrorlanmas bo'lishi kerak, masalan nom yoki id."
- s6.help[2] uz: "Navbatda raqam bilan emas, ism bilan chaqirishgandek: bittasi ketsa ham hech kim adashmaydi."

**S7**
- s7.ask uz: "Qahramonlar ro'yxatini bo'laklardan yig'ing"
- s7.no.forEach uz: "Oz qoldi! forEach hech narsa qaytarmaydi. map kerak."
- s7.no.block uz: "Hechqisi yo'q! Jingalak qavs bilan return kerak bo'ladi. Qavssiz strelkani oling."
- s7.no.sameKey uz: "Unday emas: hamma elementga bir xil key berildi. Har biriga o'z nomini bering."
- s7.ok uz: "Juda zo'r! Oltita qahramon bo'lsa ham, ro'yxat o'zi o'sadi."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.r[2].say uz: "Sahifa joyida, lekin konsol sariq. Kichik ogohlantirish ham katta xatoga olib kelishi mumkin. Qaysi qatorda key yo'q?"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Konsol toza."

**S9**
- s9.say[0] uz: "Endi o'z ro'yxatingiz! Massivga uchtadan oltitagacha narsa yozing, ularni map bilan chiqaring va pastida nechta ekanini ko'rsating."
- s9.ask uz: "Massivni, map qatorini va sonini yozing"
- s9.no.noKey uz: "Oz qoldi! Konsolda key haqida ogohlantirish bor."
- s9.no.count uz: "Hechqisi yo'q! Son massivga mos emas. Massivning uzunligini oling."
- s9.ok uz: "Ajoyib! Massivga narsa qo'shsangiz, ro'yxat ham, son ham o'zi o'zgaradi."

**E1**
- e1.say[0] uz: "Esingizdami, key shunchaki bezak degandim? Adashibman! key bo'lmasa, React elementlarni adashtiradi. Har bir elementga takrorlanmas key beramiz."
- e1.say[1] uz: "Ro'yxatni massivdan map bilan yasaymiz, forEach bilan emas. Strelkadan keyin jingalak qavs bo'lsa, return yozamiz."
- e1.say[2] uz: "Hozircha ro'yxatda oddiy so'zlar. Har bir narsa chiroyli kartochka bo'lsa-chi? Keyingi darsda map bilan komponentlarni birlashtiramiz!"

## 4. Общее решение
1. **META:** «map()» в узбекском названии без скобок — «Massivlar va map». Скобки в речи `tekshir.mjs` не пропускает; в ru/en на экране — со скобками, как в плане.
2. **S6 — сильная разгадка, оставить «как на видео»** (курсор). Индекс вторым параметром — только здесь, в заданиях не нужен.
3. **Мост:** Урок 17 — массив объектов героев (`name`, `power`, `photo`) и `HeroCard` из Урока 8.
4. **По итогам раунда (`urok-16/04-metodist-otvet.md`):** `{item}` после стрелки — пусто (причина `block`); «galochka», как в Bootstrap и JS; без термина «usul»; код удаления в S6 свёрнут.
