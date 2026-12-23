Методист + редактор узбекского + программист · **Урок 8 «Props и повторное использование»** (`lessons/react/07-props-povtornoe-ispolzovanie.jsx`, n: 7), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-08/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:** props, `props.name`, текст и число (Урок 7).
- **Новое:**
  - короткая запись `function HeroCard({ name, power })` — деструктуризация, одной идеей: «достали из props по имени»;
  - один компонент на разные случаи (кнопка лавки);
  - `children` — то, что написано между открывающим и закрывающим тегом компонента.
- **Цели:**
  1. Писать `{ name, power }` вместо `props` и `props.name`.
  2. Делать компонент гибким: текст и вид — из props (`<ShopButton text="Sotib olish" />`).
  3. Пропускать содержимое внутрь: `<Panel> … </Panel>` и `{children}` в компоненте.
- **Загадка:** «внутрь своего компонента ничего не напишешь — всё, что между тегами, пропадёт». Разгадка — S6.
- **Дуга (10 экранов):** S1 крючок → S2 показ «короткая запись» → S3 поле → S4 предсказание → S5 показ «одна кнопка — много дел» → S6 показ `children` → S7 поле `children` → S8 найди и почини → S9 свой компонент-рамка → E1.

### Карточки
- **S1 · HOOK.**
  - `HeroCard` с пятью `props.…` подряд. Коди: «длинно».
  - Затем Коди делает рамку `Panel` для новостей и пишет `<Panel><p>Yangi qahramon: Uchqun!</p></Panel>`. Ученик жмёт «Сохранить» — пустая рамка. Загадка.
- **S2 · SHOW.**
  - `function HeroCard(props)` → `function HeroCard({ name, power })`, в JSX `{props.name}` → `{name}`. Карточки те же.
  - Слова: «фигурные скобки в скобках функции — достаём из props по имени».
  - Помощь 1-2-3.
- **S3 · GAP** (2 раунда).
  - R1 — `function HeroCard(¤)`: поле — всё содержимое скобок, ответ `{ name, power }` (пробелы не важны).
  - R2 — `<p>Kuch: {¤}</p>` → `power`.

  Причины:

  | Ключ | Что ввёл ученик | Что видно |
  |---|---|---|
  | `noBraces` | `function HeroCard(name, power)` | `name` = весь объект → ``Objects are not valid…`` |
  | `oneOnly` | только `{ name }` | белая страница, красное ``power is not defined`` |
  | `propsDot` | `props.power` в R2 | ``props is not defined`` |
  | `otherName` | `{ ism }` | пусто |
- **S4 · PREDICT** (3 раунда, близнецы):
  - `({ name })` и `<p>{power}</p>` → ``power is not defined``;
  - `({ power, name })` — порядок не важен;
  - `(name)` и `{name}` → ошибка объекта.
- **S5 · SHOW «Одна кнопка — много дел».**
  - Лавка: `ShopButton({ text, price })` → `<ShopButton text="Qilich" price={50} />` ×3.
  - Затем prop `kind="buy"` / `"sell"` → `className={kind}` (зелёная / красная).
  - Один компонент — три разные кнопки.
- **S6 · SHOW «children».**
  - Рамка `Panel` пустая. В `Panel({ children })` добавляем `{children}` внутрь `div` — новость появилась.
  - Вторая `Panel` с картинкой и текстом внутри.
  - `children` — особый prop: всё, что между тегами. Разгадка.
- **S7 · GAP** (2 раунда).
  - R1 — `<div className="panel">{¤}</div>` → `children`. Причины:
    - `props` — ``props is not defined``;
    - `Children` — пусто;
    - `child` — пусто;
    - `byHand` — текст руками.
  - R2 — в `App` между `<Panel>` и `</Panel>` написать свою новость. Причины:
    - `attr` — `text="…"`, внутри пусто;
    - `selfClose` — `<Panel />`.
- **S8 · FIX** (3 раунда):
  - R1 — `function Panel(children)`: страница с ошибкой объекта;
  - R2 — `<Panel />` с содержимым рядом снаружи;
  - R3 — `{props.text}` при `({ text })`.
- **S9 · OWN «Своя рамка».**
  - Компонент `Box({ title, children })`: ученик пишет `{title}` в `h3` и `{children}` в `div`, затем две `Box` в `App` с разным содержимым.
  - Чек-лист: два заголовка разные · внутри разное · `children` читается · без `props.`.
- **E1** — плашки: `{ name }` · bir komponent — ko'p ish · children. Мост к npm и иконкам.

## 2. Программист
- `rxengine`:
  - деструктуризация параметра-объекта (только плоская, с запятой);
  - `children` — содержимое тега; один элемент или массив, без ключа.
- `function HeroCard(name, power)` — `name` получает весь объект props, `power` — `undefined` (второй аргумент). Честно так и выполнять.
- Значения по умолчанию `{ power = 50 }` в курсе пока не нужны. Если ученик напишет — работает, не причина.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("8-dars. Props va qayta ishlatish", 'Урок 8. Props и повторное использование', 'Lesson 8. Props and reuse')
UI.next → L3("React Icons va npm", 'React Icons и npm', 'React Icons and npm')
```
**S1**
- s1.say[0] uz: "Kartochkada props nuqta degan so'z besh marta takrorlanyapti. Biroz uzun-a? Buni keyin qisqartiramiz."
- s1.say[1] uz: "Yangiliklar uchun Panel degan ramka yasadim. Ichiga yangilik yozdim. Qani, «Saqlash»ni bosib ko'ring."
- s1.ask uz: "«Saqlash»ni bosing"
- s1.say[2] uz: "Ramka chiqdi, ichi esa bo'm-bo'sh! Menimcha, o'z komponentimiz ichiga hech narsa yozib bo'lmaydi, teglar o'rtasidagi hamma narsa yo'qoladi. Siz nima deysiz? Buni dars davomida tekshiramiz."
- s1.askDone uz: "Topishmoq: komponent teglari o'rtasiga yozilgan narsa yo'qoladimi?"

**S2**
- s2.say[0] uz: "Oldin qisqa yo'l. Funksiya qavsi ichiga jingalak qavs qo'yamiz va kerakli nomlarni yozamiz: name, power. Bu props ichidan shu nomlar olinadi degani."
- s2.say[1] uz: "Endi JSX'da shunchaki name va power deb yozamiz. Kartochkalar xuddi oldingidek, kod esa ancha qisqa."
- s2.help[0] uz: "Funksiya qavsidagi jingalak qavslarga va JSX'dagi qisqa nomlarga qarang."
- s2.help[1] uz: "Jingalak qavs props obyektidan kerakli qiymatlarni nomi bilan oladi."
- s2.help[2] uz: "Ryukzakdan kerakli narsalarni oldindan olib, stolga qo'ygandek."

**S3**
- s3.ask[0] uz: "Funksiya qavsiga props ichidan ism va kuchni oling"
- s3.ask[1] uz: "Endi kuchni sahifaga chiqaring"
- s3.no.noBraces uz: "Oz qoldi! Jingalak qavs yo'q, shuning uchun name ichiga butun props tushib qoldi. Nomlarni jingalak qavs ichiga oling."
- s3.no.oneOnly uz: "Hechqisi yo'q! Kuch hali olinmadi. Vergul bilan ikkinchi nomni ham yozing."
- s3.no.propsDot uz: "Unday emas: endi props degan quti yo'q. Nomning o'zini yozing."
- s3.no.otherName uz: "Oz qoldi! Tegda name va power deb berilgan. Aynan shu nomlar bilan oling."
- s3.ok uz: "Barakalla! Kod qisqardi, kartochkalar joyida."

**S4**
- s4.ask uz: "Nima chiqadi? Variantni tanlang"
- s4.right uz: "To'ppa-to'g'ri! Qaysi nom olinsa, faqat o'sha ishlaydi."
- s4.no uz: "Oz qoldi! Jingalak qavs ichida qaysi nomlar turibdi, shunga qarang."

**S5**
- s5.say[0] uz: "Props komponentni moslashuvchan qiladi. Do'kon uchun bitta ShopButton tugmasini yasadim. Matni va narxi props'dan keladi."
- s5.say[1] uz: "Yana bitta props qo'shaman: kind. Uni className atributiga beraman. Sotib olish yashil, sotish esa qizil. Bitta komponent, uch xil tugma!"
- s5.help[0] uz: "Uchta tugmaga va har biridagi props'ga qarang."
- s5.help[1] uz: "Komponent bir marta yoziladi, farqni props beradi."
- s5.help[2] uz: "Bitta qolipdan har xil rangli pechenye pishirgandek."

**S6**
- s6.say[0] uz: "Endi topishmoq! Komponent teglari o'rtasiga yozilgan narsa ham props bo'lib keladi. Uning maxsus nomi bor: children."
- s6.say[1] uz: "Panel funksiyasida children'ni olib, uni ramka ichiga qo'yamiz. Mana, yangilik chiqdi! Demak, hech narsa yo'qolmagan, komponent uni ko'rsatmagan, xolos."
- s6.help[0] uz: "Panel teglari o'rtasidagi matnga va ramka ichidagi children so'ziga qarang."
- s6.help[1] uz: "children bu komponent teglari o'rtasidagi hamma narsa degani."
- s6.help[2] uz: "Sovg'a qutisiga o'xshaydi: qutini siz yasaysiz, ichiga har safar boshqa sovg'a solinadi."

**S7**
- s7.ask[0] uz: "Panel ramkasi ichiga teglar o'rtasidagi narsani chiqaring"
- s7.ask[1] uz: "Endi App ichida Panel teglari o'rtasiga o'z yangiligingizni yozing"
- s7.no.props uz: "Oz qoldi! props degan quti bu yerda yo'q. Funksiya qavsida olingan nomni yozing."
- s7.no.caseKey uz: "Hechqisi yo'q! Bu maxsus nom aynan children, hammasi kichik harflar bilan."
- s7.no.byHand uz: "Unday emas: yangilik ramkaning o'zida yozildi. Endi hamma Panel bir xil bo'lib qoladi."
- s7.no.attr uz: "Oz qoldi! Matn atributga yozildi. U teglar o'rtasida turishi kerak."
- s7.no.selfClose uz: "Hechqisi yo'q! Teg o'zi yopilib qolgan, ichiga joy yo'q. Ochuvchi va yopuvchi tegni yozing."
- s7.ok uz: "Barakalla! Ramka bir xil, ichi har safar boshqa."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Bu ham ishladi."

**S9**
- s9.say[0] uz: "Endi o'z ramkangizni yasang! Box komponentiga sarlavha va ichidagi narsani chiqaring, keyin uni ikki marta, har xil ichi bilan qo'ying."
- s9.ask uz: "Box ichiga title va children'ni chiqaring, App ichiga ikkita Box qo'ying"
- s9.no.same uz: "Oz qoldi! Ikkala Box ichida bir xil narsa. Har biriga o'zinikini yozing."
- s9.no.noChildren uz: "Hechqisi yo'q! Ramka ichi bo'sh. children'ni chiqarishni unutmang."
- s9.ok uz: "Ajoyib! Bitta Box, ikki xil ichki dunyo."

**E1**
- e1.say[0] uz: "Esingizdami, komponent ichiga yozilgan narsa yo'qoladi degandim? Adashibman! U children bo'lib keladi, faqat uni ko'rsatish kerak."
- e1.say[1] uz: "Props'ni jingalak qavs bilan qisqa olamiz. Bitta komponentga har xil props berib, ko'p joyda ishlatamiz."
- e1.say[2] uz: "Kartochkalarga chiroyli ikonkalar qo'shsak-chi? Ularni boshqa dasturchilar allaqachon chizib qo'yishgan. Keyingi darsda npm orqali olib kelamiz!"

## 4. Общее решение
1. **`s7.no.caseKey`** — слово целиком («aynan children»), без подсказки по буквам; вырезать из голоса нечего.
2. **Деструктуризация — без термина.** Слово «destrukturizatsiya» не вводим, только «jingalak qavs bilan olib olish».
3. **Мост:** Урок 9 открывается кнопками лавки из S5 — без иконок.
4. **По итогам раунда (`urok-08/04-metodist-otvet.md`):** поле S3 R1 — всё содержимое скобок; `oneOnly` — белая страница; без «ты»-повелительных; «Nomning o'zini».
