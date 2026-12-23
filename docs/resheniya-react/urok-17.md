Методист + редактор узбекского + программист · **Урок 17 «Компоненты, props и map»** (`lessons/react/16-komponenty-props-map.jsx`, n: 16), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-17/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - `HeroCard({ name, power, photo })` (Урок 8);
  - `map` и `key` (Урок 16);
  - styled (Урок 11), стрелки (Урок 12);
  - из JS — массив объектов (JS, тема 22).
- **Новое:**
  - массив объектов → `heroes.map((hero) => <HeroCard key={hero.id} name={hero.name} … />)`;
  - `key` ставится на то, что возвращает `map`;
  - данные отдельно от вида;
  - **стиль от props в styled** — `${(props) => props.$color}` и `$`-props (перенос из Урока 11).
- **Цели:**
  1. Карточки строятся из данных: новый объект — новая карточка.
  2. Props берутся из объекта через точку: `name={hero.name}`.
  3. `key` — на `<HeroCard>` в `map`, а не внутри `HeroCard`.
  4. Styled-стиль зависит от props через стрелку; имя с `$`, чтобы prop не ушёл в HTML.
- **Загадка:** «`key` можно поставить внутри `HeroCard` — какая разница где». Разгадка — S2.
- **Дуга (10 экранов):** S1 крючок → S2 показ «map + компонент» → S3 поле → S4 предсказание → S5 показ «данные отдельно» → S6 показ «стиль от props» → S7 поле → S8 найди и почини → S9 свой магазин → E1.

### Карточки
- **S1 · HOOK.**
  - Массив `heroes` из 4 объектов: `id`, `name`, `power`, `photo`, `color`. В `App`: `{heroes.map((hero) => <HeroCard />)}` — четыре пустые карточки.
  - Коди добавляет `key={hero.id}` внутрь `HeroCard` на `div`. Ученик жмёт «Saqlash» — в консоли то же предупреждение. Загадка.
- **S2 · SHOW.**
  - `name={hero.name} power={hero.power} photo={hero.photo}` — четыре разных героя.
  - Затем `key` переезжает из `HeroCard` на `<HeroCard key={hero.id} … />` — консоль чистая.
  - «Key turadi map qaytargan narsada». Разгадка.
  - Помощь 1-2-3.
- **S3 · GAP** (2 раунда, скрытый прогон — 6 героев).
  - R1 — `name={¤}` → `hero.name`. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `bare` | `name` | ``name is not defined`` |
    | `quoted` | `"hero.name"` | — |
    | `arr` | `heroes.name` | пусто |
    | `obj` | `hero` | ошибка объекта внутри карточки |
  - R2 — `key={¤}` → `hero.id`; `hero.name` — успех. Причины:
    - `wholeObj` — `hero`: все ключи «[object Object]» → предупреждение same key;
    - `fixed` — `1`.
- **S4 · PREDICT** (3 раунда, близнецы):
  - `power={hero.Power}` → пустая сила;
  - `key` внутри `HeroCard` → предупреждение остаётся;
  - объект добавлен в массив → 5 карточек.
- **S5 · SHOW «Данные отдельно».**
  - Курсор добавляет в массив пятый объект «Shamol» — карточка появилась. Меняет `power` у Robo — меняется его полоска (Урок 10).
  - Коди: «вид — в компоненте, данные — в массиве; позже данные придут с сервера» — мост к Урокам 26–28.
- **S6 · SHOW «Стиль от props».**
  - `const Card = styled.div\` border: 3px solid ${(props) => props.$color}; \`;`, в `HeroCard` — `<Card $color={color}>`. Рамки разного цвета по данным.
  - Без `$`: `color={color}` — атрибут уходит в HTML: в Elements `<div color="gold">` (предупреждение консоли сверить с живой библиотекой; `color` — допустимый атрибут, его может не быть). Значок `$` — «только для стиля».
- **S7 · GAP** (2 раунда).
  - R1 — `${(props) => ¤}` → `props.$color`. Причины:
    - `noDollar` — `props.color`: пусто, нет такого prop;
    - `bare` — `$color` → not defined;
    - `noArrow` — `${props.$color}` → ``props is not defined``.
  - R2 — в `HeroCard`: `<Card ¤={color}>` → `$color`. Причины:
    - `noDollar` — `color`: работает, но в Elements у `div` лишний атрибут `color`;
    - `style` — `style=…`.
- **S8 · FIX** (3 раунда):
  - R1 — `key` внутри карточки;
  - R2 — `name={hero}`;
  - R3 — `${props.$color}` без стрелки.
- **S9 · OWN «Лавка».**
  - Свой массив из 3 товаров `{ id, name, price, color }`.
  - Строка `map` с `ItemCard` и props.
  - Рамка `ItemCard` цветом из `$color`.
  - Чек-лист: 3 карточки · у каждой свои цена и цвет · `key` на месте · консоль чистая.
  - Скрытый прогон — 4-й товар.
- **E1** — плашки: obyektlar massivi · hero.name → props · key map'da · ${(props) => …}. Мост к вводу.

## 2. Программист
- **`rxengine`:**
  - проверка `key` — на уровне детей, которые вернул `map`;
  - `key` внутри компонента — для React это `key` другого списка (одиночного `div`), предупреждение остаётся. Честно;
  - `key` не попадает в props (`props.key` — `undefined`). Если ученик читает его в карточке — одна фраза.
- **styled:** функции внутри шаблона вызываются с props. Предупреждение v6 про неизвестный prop — текст сверить с живой библиотекой.
- **Факт:** `$`-props (transient props) — возможность styled-components v5.1+.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("17-dars. Komponentlar, props va map", 'Урок 17. Компоненты, props и map', 'Lesson 17. Components, props and map')
UI.next → L3("Input va useState", 'Input и useState', 'Input and useState')
```
**S1**
- s1.say[0] uz: "Qaytganingizdan xursandman! Endi qahramonlar haqidagi ma'lumot obyektlar massivida: id, ism, kuch, rasm va rang. map bilan har biriga HeroCard chizdim. Lekin qarang, kartochkalar bo'm-bo'sh!"
- s1.say[1] uz: "Konsolda yana key haqida yozuv. Men key'ni HeroCard ichidagi div tegiga qo'ydim. O'ylashimcha, key qayerda tursa ham farqi yo'q. Qani, «Saqlash»ni bosing."
- s1.ask uz: "«Saqlash»ni bosing"
- s1.say[2] uz: "Sariq yozuv joyida! Demak, key'ning joyi muhim ekan. Kartochkalar nimaga bo'sh? Ikkalasini ham hal qilamiz."
- s1.askDone uz: "Topishmoq: key qayerda tursa ham farqi yo'qmi?"

**S2**
- s2.say[0] uz: "Kartochka bo'sh, chunki unga props berilmagan. Obyektdan nuqta bilan olib beramiz: ism hero nuqta name, kuch hero nuqta power. Mana, to'rtta har xil qahramon!"
- s2.say[1] uz: "Endi key. map har bir aylanishda HeroCard qaytaryapti, React aynan shularni solishtiradi. Shuning uchun key HeroCard tegining o'ziga yoziladi. Konsol toza!"
- s2.help[0] uz: "HeroCard tegidagi props'ga va key atributiga qarang."
- s2.help[1] uz: "Props obyektdan olinadi, key esa map qaytargan tegga qo'yiladi."
- s2.help[2] uz: "Har bir kartochka konvertiga ism yozilgandek: konvert ichiga emas, ustiga."

**S3**
- s3.ask[0] uz: "Kartochkaga ism bering: obyektdan oling"
- s3.ask[1] uz: "Endi har bir kartochkaga key bering"
- s3.no.bare uz: "Oz qoldi! name degan quti yo'q, ism hero obyektida turibdi."
- s3.no.quoted uz: "Hechqisi yo'q! Qo'shtirnoq ichida bu oddiy matn bo'lib qoldi."
- s3.no.arr uz: "Unday emas: heroes bu butun massiv. Strelkadagi bitta qahramonni oling."
- s3.no.obj uz: "Oz qoldi! Butun obyekt berildi, kartochka uni sahifaga chiza olmadi. Nuqtadan keyin kerakli nomni yozing."
- s3.no.wholeObj uz: "Hechqisi yo'q! Obyekt key bo'la olmaydi, hammasi bir xil bo'lib qoldi. Uning id qiymatini bering."
- s3.no.fixed uz: "Oz qoldi! Hamma kartochkaga bir xil key berildi. Har birining o'z id qiymati bor."
- s3.ok uz: "Barakalla! Har bir qahramon o'z ma'lumoti bilan."

**S4**
- s4.ask uz: "Nima bo'ladi? Variantni tanlang"
- s4.right uz: "To'ppa-to'g'ri! Ma'lumot kartochkaga qanday yetishini tushundingiz."
- s4.no uz: "Oz qoldi! Nom aynan obyektdagidek yozilganmi? key qayerda turibdi?"

**S5**
- s5.say[0] uz: "Massivga yangi qahramon qo'shaman: Shamol. Kartochka o'zi paydo bo'ldi! Robo'ning kuchini o'zgartiraman va uning chizig'i ham o'zgardi."
- s5.say[1] uz: "Ko'rinish komponentda, ma'lumot esa massivda. Kursning oxirida ma'lumot serverdan keladi, kartochkalar esa xuddi shunday chiziladi."
- s5.help[0] uz: "Massivdagi yangi obyektga va sahifadagi yangi kartochkaga qarang."
- s5.help[1] uz: "Ma'lumot o'zgarsa, kartochkalar o'zi o'zgaradi. Komponentni qayta yozish kerak emas."
- s5.help[2] uz: "Qolip bitta, xamir har safar boshqa."

**S6**
- s6.say[0] uz: "Har bir qahramon kartochkasining ramkasi o'z rangida bo'lsin. Styled ichida props'ga qarab stil berish mumkin: dollar va jingalak qavs ichiga strelkali funksiya."
- s6.say[1] uz: "Funksiya props'ni oladi va rangni qaytaradi. Props nomi oldida dollar belgisi bor: bu faqat stil uchun degani, HTML tegiga o'tmaydi."
- s6.say[2] uz: "Mana, ramkalar oltin, ko'k va yashil! Dollarsiz yozsam, rang HTML tegiga ham o'tib ketadi: Elements oynasida ko'rinadi."
- s6.help[0] uz: "Styled ichidagi strelkali funksiyaga va Card tegidagi dollarli props'ga qarang."
- s6.help[1] uz: "Strelkali funksiya props'dan qiymat olib, stilga qo'yadi."
- s6.help[2] uz: "Har bir o'yinchi o'z rangidagi formani kiygandek."

**S7**
- s7.ask[0] uz: "Strelkali funksiya ramka rangini props'dan olsin"
- s7.ask[1] uz: "Endi Card tegiga rangni bering: props nomini yozing"
- s7.no.noDollar uz: "Oz qoldi! Props nomi dollar belgisi bilan boshlanadi."
- s7.no.bare uz: "Hechqisi yo'q! Rang props obyektining ichida turibdi."
- s7.no.noArrow uz: "Unday emas: props faqat strelkali funksiya ichida bor."
- s7.okWarn uz: "Ishladi! Lekin Elements oynasiga qarang: color HTML tegiga ham o'tib ketdi. Dollar belgisi bilan u faqat stil uchun qoladi."
- s7.ok uz: "Barakalla! Har bir ramka o'z rangida."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Kartochkalar to'g'ri."

**S9**
- s9.say[0] uz: "Endi o'z do'koningizni yasang! Massivga uchta narsa yozing: id, nom, narx va rang. Keyin ularni map bilan ItemCard qilib chiqaring, ramka rangi ma'lumotdan kelsin."
- s9.ask uz: "Massivni, map qatorini va ramka rangini yozing"
- s9.no.noKey uz: "Oz qoldi! Konsolda key haqida yozuv bor."
- s9.no.sameData uz: "Hechqisi yo'q! Hamma kartochka bir xil. Props'ni har bir obyektdan oling."
- s9.ok uz: "Ajoyib! Massivga to'rtinchi narsa qo'shilsa ham, do'kon o'zi o'sadi."

**E1**
- e1.say[0] uz: "Esingizdami, key qayerda tursa ham farqi yo'q degandim? Adashibman! key map qaytargan tegga yoziladi: HeroCard tegining o'ziga."
- e1.say[1] uz: "Kartochkalar obyektlar massividan yasaladi: props nuqta bilan olinadi. Styled stili ham props'ga qarab o'zgara oladi."
- e1.say[2] uz: "Qahramon qidirish uchun maydon kerak. Unga yozilgan matnni React qanday biladi? Keyingi darsda input va useState!"

## 4. Общее решение
1. **«key'ning», «props'ga»** — апостроф-аффикс по решению Урока 3.
2. **Стиль от props — здесь, а не в Уроке 11** (решение трёх ролей). В `_course.js` тема добавлена.
3. **Мост:** S1 Урока 18 — поле «Qahramon qidirish» над карточками, текст в нём «не слышен» React.
4. **По итогам раунда (`urok-17/04-metodist-otvet.md`):** без `$` показываем лишний атрибут в Elements (предупреждения для `color` может не быть); полоска — «chizig'i».
