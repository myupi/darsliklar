Методист + редактор узбекского + программист · **Урок 10 «CSS в React»** (`lessons/react/09-css-v-react.jsx`, n: 9), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-10/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - CSS курса (селекторы, цвета, размеры);
  - `className` (Урок 3), `{ }` (Урок 4), props (Уроки 7–8), `import` (Урок 6).
- **Новое:**
  - `import "./HeroCard.css";` — файл стилей подключают строкой без имени;
  - `style={{ … }}` — объект, свойства `camelCase`, число — пиксели;
  - стиль из данных: полоска силы `width: power + "%"`.
- **Цели:**
  1. Свой CSS-файл компонента и `import "./…css"`.
  2. Класс из CSS — через `className`.
  3. `style` в JSX — объект: две пары скобок, `backgroundColor`, а не `background-color`.
  4. Когда что: общий вид — класс в CSS; значение, зависящее от данных, — `style`.
- **Загадка:** «`style` в React пишется как в HTML: `style="background: gold"`». Разгадка — S4.
- **Дуга (10 экранов):** S1 крючок → S2 показ «CSS-файл» → S3 поле → S4 показ «style-объект» → S5 предсказание → S6 показ «стиль из данных» → S7 поле «полоска силы» → S8 найди и почини → S9 своя кнопка → E1.

### Карточки
- **S1 · HOOK.**
  - Кнопка лавки серая. Коди пишет `<button style="background: gold">`.
  - Ученик жмёт «Сохранить» — белая страница, в консоли ``The `style` prop expects a mapping from style properties to values, not a string.``
  - Загадка.
- **S2 · SHOW.**
  - Новый файл `ShopButton.css` с правилом `.shop-btn { background: gold; border-radius: 8px; }`.
  - В `ShopButton.jsx` сверху `import "./ShopButton.css";`, у кнопки `className="shop-btn"` — кнопка золотая.
  - Коди: «шаблон уже так делает: `App.css` в `App.jsx`».
  - Помощь 1-2-3.
- **S3 · GAP** (2 раунда).
  - R1 — `import "¤";` → `./ShopButton.css`. Причины:
    - `noDot` — плашка Vite;
    - `noExt` — `./ShopButton` открывает `.jsx`, стиль не пришёл;
    - `withName` — `import s from …`: «имя не нужно».
  - R2 — `className="¤"` → `shop-btn`. Причины:
    - `dot` — `.shop-btn`: стиля нет;
    - `typo` — класс есть, правила нет;
    - `class` — Урок 3.
- **S4 · SHOW «style-объект».**
  - `style={{ backgroundColor: "gold", fontSize: 20 }}`.
  - Подсвечено: внешние скобки — «JavaScript в JSX», внутренние — «объект».
  - `background-color` → `backgroundColor`: «дефис в имени — нельзя, вторая часть с большой буквы». `20` → 20 px.
  - Разгадка.
- **S5 · PREDICT** (3 раунда, близнецы):
  - `style={{ color: "red" }}` → красный;
  - `style={{ font-size: 20 }}` → плашка Vite: синтаксис;
  - `style={{ fontSize: 30 }}` → 30 px.
- **S6 · SHOW «Стиль из данных».**
  - Под каждой карточкой героя полоска силы `<div className="bar" style={{ width: power + "%" }}>`. У Kodi (90) почти вся, у Bulut (60) — больше половины.
  - Меняем силу — полоска сама. Правило «когда что».
- **S7 · GAP** (2 раунда, скрытый прогон с другой силой).
  - R1 — `style={{ width: ¤ }}` → `power + "%"` (шаблонная строка тоже успех). Причины:
    - `px` — `power`: 90 пикселей, не проценты;
    - `text` — `"power%"`;
    - `byHand` — `"90%"`.
  - R2 — `style={{ ¤: "gold" }}` у полоски → `backgroundColor`. Причины:
    - `dash` — `background-color` (синтаксис);
    - `quotedDash` — `"background-color"`: работает, засчитать с пометкой: в консоли жёлтое ``Unsupported style property background-color. Did you mean backgroundColor?``
- **S8 · FIX** (3 раунда):
  - R1 — `style="color: red"`;
  - R2 — `{ font-size: 18 }`;
  - R3 — `className="shop-btn"` без `import` CSS: стиля нет, ошибки нет.
- **S9 · OWN.**
  - Своя кнопка: ученик пишет цвет фона в правиле `.my-btn { background: ¤; }`, класс у кнопки и `style={{ fontSize: ¤ }}` числом.
  - Чек-лист: CSS-файл подключён · класс совпадает · размер — число · кнопка видна.
- **E1** — плашки: import "./…css" · className · style={{ }} · camelCase. Мост к Styled Components.

## 2. Программист
- **`rxengine` / CSS:** импорт `.css` подключает лист в iframe. Порядок импорта — порядок стилей. Стили глобальные для всей страницы (одной фразой в S2.help: «класс виден во всём сайте»).
- **`style`-строка:** React 19 бросает ошибку с текстом выше. Сверить точный текст в живом React 19.
- **`font-size: 20` без кавычек в объекте** — синтаксическая ошибка JS. Плашка Vite с ``Unexpected token`` (сверить с Oxc).
- **Число в `style`** — px для большинства свойств, кроме безразмерных (`opacity`, `zIndex`, `flex`, `lineHeight`). Ученик пишет только `fontSize` и `width`.
- **`import s from "./a.css"`** в современных Vite не даёт объект стилей. Причина `withName` без запуска.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("10-dars. React'da CSS", 'Урок 10. CSS в React', 'Lesson 10. CSS in React')
UI.next → L3("Styled Components", 'Styled Components', 'Styled Components')
```
**S1**
- s1.say[0] uz: "Do'kon tugmalari kulrang va zerikarli. HTML kursida style atributini yozardik-ku. Tugmaga oltin rangli fon beraman."
- s1.say[1] uz: "Men aniq bilaman: React'da ham style xuddi HTML'dagidek yoziladi. Qani, «Saqlash»ni bosing-chi."
- s1.ask uz: "«Saqlash»ni bosing"
- s1.say[2] uz: "Voy, sahifa oppoq bo'lib qoldi! Konsol aytyapti: style matn emas, boshqa narsa bo'lishi kerak. Qanaqa narsa? Hozir topamiz."
- s1.askDone uz: "Topishmoq: React'da style HTML'dagidek yoziladimi?"

**S2**
- s2.say[0] uz: "Oldin eng qulay yo'l: CSS fayli. Tugma uchun ShopButton.css faylini yaratamiz va unga oddiy CSS qoidasini yozamiz."
- s2.say[1] uz: "Faylni komponentga ulash uchun tepaga import yozamiz, nomsiz, faqat yo'li bilan. Tugmaga className beramiz va mana, tugma oltin rangda!"
- s2.say[2] uz: "Shablonda App.css ham xuddi shunday ulangan. Bir narsani eslab qoling: ulangan class butun saytda ishlaydi."
- s2.help[0] uz: "CSS faylidagi qoidaga, import qatoriga va className atributiga qarang."
- s2.help[1] uz: "CSS fayli import bilan ulanadi, class nomi esa className orqali beriladi."
- s2.help[2] uz: "Bootstrap kursida ham shunday edi: oldin ulaymiz, keyin class beramiz."

**S3**
- s3.ask[0] uz: "CSS faylini tugma komponentiga ulang: yo'lini yozing"
- s3.ask[1] uz: "Endi tugmaga CSS fayldagi class nomini bering"
- s3.no.noDot uz: "Oz qoldi! Yo'l nuqta va qiya chiziq bilan boshlanadi."
- s3.no.noExt uz: "Hechqisi yo'q! Fayl nomining oxiri yo'q, shuning uchun jsx fayli ochildi. CSS faylini to'liq nomi bilan yozing."
- s3.no.withName uz: "Unday emas: CSS faylidan hech narsa olmaymiz, faqat ulaymiz. Nom kerak emas."
- s3.no.dot uz: "Oz qoldi! Nuqta faqat CSS faylida, selektorda yoziladi. className atributiga class nomining o'zi yoziladi."
- s3.no.typo uz: "Hechqisi yo'q! Bunday class CSS faylida yo'q. Nomlarni solishtirib ko'ring."
- s3.ok uz: "Barakalla! Fayl ulandi, class ishladi."

**S4**
- s4.say[0] uz: "Endi topishmoq! React'da style matn emas, obyekt. Shuning uchun ikkita jingalak qavs: tashqisi JSX ichida JavaScript degani, ichkisi esa obyekt."
- s4.say[1] uz: "Xususiyat nomida chiziqcha bo'lmaydi: background-color o'rniga backgroundColor yozamiz, ikkinchi so'z katta harf bilan. Son esa piksel bo'ladi."
- s4.help[0] uz: "Ikkita jingalak qavsga va backgroundColor so'ziga qarang."
- s4.help[1] uz: "style obyekt qabul qiladi, nomlar chiziqchasiz, son piksel."
- s4.help[2] uz: "JavaScript'dagi hero obyektini esladingizmi? Bu ham xuddi shunday obyekt."

**S5**
- s5.ask uz: "Nima bo'ladi? Variantni tanlang"
- s5.right uz: "To'ppa-to'g'ri! style obyektini yaxshi tushundingiz."
- s5.no uz: "Oz qoldi! Xususiyat nomiga qarang: chiziqcha bormi? Qiymat qanaqa?"

**S6**
- s6.say[0] uz: "style qachon kerak? Mana, qahramonlar ostida kuch chizig'i. Uning uzunligi kuchga bog'liq: to'qson foiz, oltmish foiz."
- s6.say[1] uz: "Kengligini style bilan beramiz: kuchga foiz belgisini qo'shamiz. Kuch o'zgarsa, chiziq o'zi o'zgaradi."
- s6.say[2] uz: "Qoida oddiy: umumiy ko'rinish CSS faylida, ma'lumotga bog'liq qiymat esa style ichida."
- s6.help[0] uz: "Chiziqlarning uzunligiga va width qiymatiga qarang."
- s6.help[1] uz: "style ma'lumotdan keladigan qiymatlar uchun qulay."
- s6.help[2] uz: "O'yindagi jon chizig'i kabi: jon kamaysa, chiziq qisqaradi."

**S7**
- s7.ask[0] uz: "Chiziq kengligini kuchdan foizda bering"
- s7.ask[1] uz: "Endi chiziqqa oltin rangli fon bering: xususiyat nomini yozing"
- s7.no.px uz: "Oz qoldi! Son piksel bo'lib qoldi. Foiz belgisini qo'shing."
- s7.no.text uz: "Hechqisi yo'q! Qo'shtirnoq ichida bu oddiy matn bo'lib qoldi. power qutisini qo'shtirnoqdan tashqarida yozing."
- s7.no.byHand uz: "Unday emas: son qo'lda yozildi, endi hamma chiziq bir xil."
- s7.no.dash uz: "Oz qoldi! Nomda chiziqcha bo'lmaydi. Ikkinchi so'zni katta harf bilan yozing."
- s7.okQuoted uz: "Ishladi! Lekin konsolda sariq yozuv: React backgroundColor yozuvini kutadi. Chiziqchasiz, katta harf bilan yozamiz."
- s7.ok uz: "Barakalla! Har bir qahramonning chizig'i o'z kuchida."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.r[2].say uz: "Class bor, qoida bor, lekin tugma oddiy. Qizil oyna ham yo'q. Nimasi yetishmayapti?"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Bu ham chiroyli bo'ldi."

**S9**
- s9.say[0] uz: "Endi o'z tugmangizni bezang! CSS qoidasiga fon rangini yozing, tugmaga class bering va style bilan yozuv o'lchamini bering."
- s9.ask uz: "Fon rangi, class va yozuv o'lchamini yozing"
- s9.no.classMiss uz: "Oz qoldi! Tugmadagi class CSS fayldagi bilan bir xil emas."
- s9.no.sizeText uz: "Hechqisi yo'q! O'lchamni son bilan yozing, qo'shtirnoqsiz."
- s9.ok uz: "Ajoyib! Tugmangiz o'z rangida."

**E1**
- e1.say[0] uz: "Esingizdami, style HTML'dagidek yoziladi degandim? Adashibman! React'da style obyekt: ikkita jingalak qavs, nomlar chiziqchasiz."
- e1.say[1] uz: "Umumiy ko'rinishni CSS fayliga yozamiz va import bilan ulaymiz. Ma'lumotga bog'liq qiymatni esa style bilan beramiz."
- e1.say[2] uz: "CSS'ni komponentning o'zi ichiga yozib bo'lsa-chi? Bunga maxsus kutubxona bor. Keyingi darsda styled-components bilan tanishamiz!"

## 4. Общее решение
1. **«yetishmayapti»** в S8 — про поломку страницы, а не про ученика. По словарю допустимо.
2. **`quotedDash` — успех с пометкой**, не промах: так в React тоже работает.
3. **Мост:** S1 Урока 11 — та же кнопка, но CSS-файлов стало много (`ShopButton.css`, `HeroCard.css`, `Panel.css`) и имена классов пересеклись.
4. **По итогам раунда (`urok-10/04-metodist-otvet.md`):** «class» вместо «klass»; полоска силы — «chiziq», дефис — «chiziqcha»; `quotedDash` — успех с жёлтой строкой консоли.
