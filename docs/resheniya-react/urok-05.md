Методист + редактор узбекского + программист · **Урок 5 «Компоненты»** (`lessons/react/04-komponenty.jsx`, n: 4), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-05/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - идею компонента (Урок 1);
  - JSX (Урок 3);
  - `{ }` (Урок 4);
  - функции из JS.
- **Новое:**
  - своя функция-компонент;
  - имя с большой буквы;
  - вызов тегом `<HeroCard />`;
  - компонент внутри компонента.
- **Цели:**
  1. Компонент — функция, которая возвращает JSX.
  2. Имя только с большой буквы. `<heroCard />` React принимает за неизвестный HTML-тег.
  3. Компонент ставят тегом `<HeroCard />`, а не вызывают `HeroCard()` в тексте.
  4. Один компонент можно поставить много раз.
  5. Компоненты вкладываются: `App` → `Header`, `HeroList` → `HeroCard`.
- **Загадка:** «если вставлю `<HeroCard />` четыре раза, получится четыре разные карточки». Разгадка — S4: все четыре одинаковые, разные данные — это props, Урок 7.
- **Дуга (10 экранов):** S1 крючок → S2 показ «своя функция» → S3 поле → S4 показ «много раз» + разгадка → S5 предсказание → S6 показ «большая буква» → S7 сборка `Header` → S8 найди и почини → S9 свой компонент → E1.

### Карточки
- **S1 · HOOK.** `App` с карточкой. Нужно четыре — Коди копирует JSX карточки четыре раза, `App` растягивается на 40 строк. Ученик листает код. Загадка: «давай сделаем компонент — и будет четыре разных героя».
- **S2 · SHOW.**
  - Код карточки уезжает в `function HeroCard() { return ( … ); }`, в `App` остаётся `<HeroCard />`. Страница не изменилась.
  - Подсвечено: `function` → имя → `return` → JSX.
  - Помощь 1-2-3.
- **S3 · GAP** (2 раунда):
  - R1 — `function ¤() {` → `HeroCard` (имя дано на карточке-подсказке «так назовём»);
  - R2 — в `App`: `<¤ />` → `HeroCard`.

  Причины:
  - `lower` — `heroCard` → предупреждение React ``The tag <heroCard> is unrecognized in this browser…``;
  - `call` — `HeroCard()` в R2;
  - `noSlash` — `<HeroCard>` без закрытия: сломан JSX;
  - `typo` — `ReferenceError: HeroCrd is not defined`.
- **S4 · SHOW «Много раз».** `<HeroCard />` ×4 — четыре **одинаковые** карточки «Kodi». Разгадка: компонент повторяет одно и то же. Как дать каждой свои данные — Урок 7 (props).
- **S5 · PREDICT** (3 раунда, близнецы):
  - R1 — `<HeroCard />` трижды: сколько карточек;
  - R2 — `function HeroCard` без `return`: пусто;
  - R3 — `<herocard />`: ничего не видно + предупреждение.
- **S6 · SHOW «Большая буква».** `heroCard` → в Elements тег `<herocard>` пустой, в консоли предупреждение (`<heroCard />` — «incorrect casing», `<herocard />` — «unrecognized in this browser»; оба сверить с React 19). `HeroCard` → карточка. Правило: маленькие буквы — теги HTML, большая — наш компонент.
- **S7 · BUILD «Header».** Собрать компонент из кусочков: `function` · `Header` · `()` · `{` · `return (` · `<header><h1>Kodi Run</h1></header>` · `);` · `}`. Лишние: `header` с маленькой буквы, `function Header {`, `return <header>` без скобки. Затем поставить `<Header />` в `App`, на страницу.
- **S8 · FIX** (3 раунда):
  - R1 — `function footer()` + `<footer />` в `App`: подвал пустой, ни ошибки, ни предупреждения — React рисует HTML-тег `<footer>`; после исправления — `s8.why[0]`;
  - R2 — `<HeroCard>` без `/`;
  - R3 — `HeroCard` без `return`.
- **S9 · OWN «Свой компонент».**
  - Ученик выбирает карточку задания: `Footer` (подвал с текстом) / `Badge` («Yangi!» значок) / `Banner` (большая надпись).
  - Пишет имя функции, JSX в `return` (одна строка с тегом) и ставит компонент в `App` дважды.
  - Чек-лист: имя с большой буквы · есть `return` · стоит в `App` · на странице 2 раза.
- **E1** — плашки: funksiya · katta harf · `<Teg />` · ichma-ich. Мост к Уроку 6 «Import и export»: файл `App.jsx` стал длинным.

## 2. Программист
- `rxengine`: функции с большой буквы, вызванные тегом, — компоненты. Тег с маленькой буквы — DOM-элемент.
  - Неизвестный тег React 19 создаёт и предупреждает: ``The tag <heroCard> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.`` Сверить точный текст.
- Компонент без `return` возвращает `undefined`. В React 19 это пустота без ошибки.
- `{HeroCard()}` в JSX работает, но так не пишут. В S3 R2 причина `call`: засчитывать нельзя, это учит неверной привычке.
- Компонент внутри компонента — каждая функция объявлена на верхнем уровне файла. Объявление функции внутри `App` не показываем.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("5-dars. Komponentlar", 'Урок 5. Компоненты', 'Lesson 5. Components')
UI.next → L3("Import va export", 'Import и export', 'Import and export')
```
**S1**
- s1.say[0] uz: "Xush kelibsiz! Saytga to'rtta qahramon kerak. Men kartochka kodini to'rt marta ko'chirib qo'ydim. Qarang, App qanchalik uzun bo'lib ketdi!"
- s1.ask uz: "Kodni pastgacha ko'rib chiqing"
- s1.say[1] uz: "Birinchi darsda komponent haqida gaplashgandik. O'ylashimcha, kartochkani komponent qilsam, to'rt marta qo'ysam, to'rtta har xil qahramon chiqadi. Rostdanmi? Hozir tekshiramiz."
- s1.askDone uz: "Topishmoq: bitta komponent to'rt marta qo'yilsa, to'rtta har xil kartochka chiqadimi?"

**S2**
- s2.say[0] uz: "Komponent bu oddiy JavaScript funksiyasi, u JSX qaytaradi. Kartochka kodini HeroCard funksiyasiga ko'chiramiz."
- s2.say[1] uz: "App ichida esa bitta qisqa teg qoldi: HeroCard. React uni ko'rsa, funksiyani ishlatadi va qaytgan JSX'ni sahifaga chizadi."
- s2.help[0] uz: "Tepadagi funksiyaga va App ichidagi qisqa tegga qarang."
- s2.help[1] uz: "Komponent funksiya. Uni teg qilib yozamiz, React o'zi chaqiradi."
- s2.help[2] uz: "O'yindagi tayyor qahramonni bitta tugma bilan maydonga chiqargandek."

**S3**
- s3.ask[0] uz: "Funksiyaga komponent nomini yozing"
- s3.ask[1] uz: "Endi komponentni App ichiga teg qilib qo'ying"
- s3.no.lower uz: "Oz qoldi! React kichik harfli tegni HTML tegi deb o'yladi. Komponent nomi katta harf bilan boshlanadi."
- s3.no.call uz: "Hechqisi yo'q! Komponentni oddiy funksiyadek chaqirmaymiz. Uni teg qilib yozamiz."
- s3.no.noSlash uz: "Unday emas: teg yopilmay qoldi. Bitta tegni qiya chiziq bilan yopamiz."
- s3.no.typo uz: "Hechqisi yo'q! Brauzer bunday nomni topmadi. Funksiya nomi bilan solishtirib ko'ring."
- s3.ok uz: "Barakalla! Kartochka joyida, App esa qisqa va toza."

**S4**
- s4.say[0] uz: "Endi topishmoqni tekshiramiz: HeroCard tegini to'rt marta qo'yaman. Mana, to'rtta kartochka!"
- s4.say[1] uz: "Lekin qarang: to'rttasida ham Kodi! Komponent har safar bir xil narsani chizadi. Har biriga o'z ma'lumotini qanday beramiz? Buni ikki darsdan keyin props bilan o'rganamiz."
- s4.help[0] uz: "To'rtta kartochkaga qarang: ism, kuch, rasm bir xil."
- s4.help[1] uz: "Komponent qolip: u har safar bir xil kartochka chizadi."
- s4.help[2] uz: "Muhr bosgandek: muhr bitta, iz esa hamma joyda bir xil."

**S5**
- s5.ask uz: "Sahifada nima chiqadi? Variantni tanlang"
- s5.right uz: "To'ppa-to'g'ri! React qoidasini tushundingiz."
- s5.no uz: "Oz qoldi! Komponent nomiga va return so'ziga yana bir qarang."

**S6**
- s6.say[0] uz: "Katta harf nimaga kerak? Komponent nomini kichik harf bilan yozib ko'raman. Kartochka o'rni bo'm-bo'sh, konsolda esa ogohlantirish."
- s6.say[1] uz: "React kichik harfli tegni oddiy HTML tegi deb biladi va brauzerdan shunday tegni qidiradi. Katta harf esa bu bizning komponentimiz degani."
- s6.help[0] uz: "Elements oynasidagi bo'sh tegga va konsolga qarang."
- s6.help[1] uz: "Kichik harf bu HTML tegi, katta harf bu komponent."
- s6.help[2] uz: "Ismingiz katta harf bilan yoziladi-ku. Komponentlar ham o'z ismiga ega."

**S7**
- s7.say[0] uz: "Endi sayt shapkasi uchun Header komponentini yig'amiz. Bo'laklarni tartib bilan bosing, ortiqchalari ham bor."
- s7.ask uz: "Header komponentini bo'laklardan yig'ing va uni App ichiga qo'ying"
- s7.no.lower uz: "Oz qoldi! Bu nom kichik harf bilan. Komponentga katta harfli nom kerak."
- s7.no.noParens uz: "Hechqisi yo'q! Funksiya nomidan keyin dumaloq qavslar turadi."
- s7.ok uz: "Juda zo'r! Sayt tepasida endi o'z Header komponentimiz turibdi."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.why[0] uz: "Kichik harfli footer bu HTML'ning o'z tegi. React bo'sh footer tegini chizdi, bizning funksiyamizni esa chaqirmadi."
- s8.ok uz: "Barakalla! Bu ham tuzaldi."

**S9**
- s9.say[0] uz: "Endi o'z komponentingizni yasang! Topshiriqni tanlang, funksiyani yozing va uni App ichiga ikki marta qo'ying."
- s9.ask uz: "Komponent yozing va uni sahifaga ikki marta qo'ying"
- s9.no.lower uz: "Oz qoldi! Komponent nomi kichik harf bilan boshlanibdi."
- s9.no.noReturn uz: "Hechqisi yo'q! Funksiya hech narsa qaytarmayapti. return so'zini qo'shing."
- s9.no.once uz: "Unday emas: komponent sahifada faqat bir marta turibdi. Yana bittasini qo'ying."
- s9.ok uz: "Ajoyib! Sizning komponentingiz ikki joyda ishlayapti."

**E1**
- e1.say[0] uz: "Esingizdami, bitta komponent to'rtta har xil kartochka chizadi degandim? Adashibman! Komponent har safar bir xil narsa chizadi. Har xil ma'lumotni props beradi, uni tez orada o'rganamiz."
- e1.say[1] uz: "Bugun bildik: komponent bu JSX qaytaradigan funksiya. Nomi katta harf bilan, sahifaga esa teg qilib qo'yiladi. Komponentlar bir-birining ichida yashaydi."
- e1.say[2] uz: "App.jsx fayli yana uzunlashyapti. Har bir komponentni o'z fayliga ko'chirsak-chi? Keyingi darsda import va export bilan shuni qilamiz!"

## 4. Общее решение
1. **«Ikki darsdan keyin»** (S4) верно: props — Урок 7. Номер урока в речи не называем, только «ikki darsdan keyin».
2. **В S9 проверка:**
   - разбор `rxengine`;
   - на странице ≥ 2 вхождения элемента компонента;
   - имя с большой буквы;
   - в JSX один корень.

   Порядок причин: `empty` → `cyr` → `lower` → `noReturn` → `jsx` (ошибки Урока 3: `class`, незакрытый тег, соседи) → `once` → успех.
3. **Мост:** S1 Урока 6 — `App.jsx` этого урока длиной 60 строк.
4. **По итогам раунда (`urok-05/04-metodist-otvet.md`):** `<footer />` — тишина, объяснение `s8.why[0]`; два разных предупреждения о регистре; «Kartochka o'rni bo'm-bo'sh»; «shapka»; без кальки «qoidani ushladingiz».
