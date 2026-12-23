Методист + редактор узбекского + программист · **Урок 19 «Данные от ребёнка к родителю»** (`lessons/react/18-dannye-ot-rebyonka.jsx`, n: 18), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-19/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет. Тему добавил заказчик 14.12.2026.

## 1. Методист
- **Знает:**
  - props вниз (Уроки 7–8);
  - `useState`, управляемое поле (Уроки 13, 18);
  - стрелки;
  - `map` с компонентами (Урок 17).
- **Новое:**
  - **функция в props** (`onAdd`, `onSearch`);
  - ребёнок вызывает функцию родителя;
  - **state живёт у родителя** («поднять состояние вверх»), если он нужен двоим.
- **Цели:**
  1. Props идут только сверху вниз: ребёнок не может поменять переменную родителя.
  2. Родитель передаёт функцию: `<BuyButton onBuy={buy} />`; ребёнок вызывает `onBuy()`.
  3. Через аргумент ребёнок передаёт значение вверх: `onBuy(50)`.
  4. Если state нужен двум детям (поле и список), он хранится у общего родителя. Детям — значение и функция.
  5. Имена `on…` для функций-props — принятое правило.
- **Загадка:** «каждый ребёнок держит свои монеты — `useState` у каждой кнопки; родитель и так узнает». Разгадка — S2: у каждого своя копия, вверх ничего не идёт.
- **Дуга (10 экранов):** S1 крючок → S2 показ «функция в props» → S3 поле → S4 предсказание → S5 показ «значение вверх» → S6 показ «state у родителя» → S7 поле → S8 найди и почини → S9 свой магазин → E1.

### Карточки
- **S1 · HOOK.**
  - Лавка: сверху «Tanga: 100» (в `App`), ниже три `BuyButton` — у каждой свой `useState(100)` и `setCoins(coins - 50)`.
  - Ученик нажимает «Qilich» и «Qalqon» — каждая кнопка пишет свои монеты (50, 50), верхний счёт по-прежнему 100.
  - В Components — четыре разных `State`. Загадка.
- **S2 · SHOW.**
  - `useState` остаётся только в `App`.
  - `App`: `function buy() { setCoins((c) => c - 50); }` и `<BuyButton onBuy={buy} />`. `BuyButton({ onBuy })`: `<button onClick={onBuy}>`.
  - Курсор жмёт — верхний счёт 50, 0. Стрелка в дереве Components: нажатие у ребёнка → функция родителя → state родителя → вниз новое число.
  - Разгадка: «копия у каждого — это не общий кошелёк».
  - Помощь 1-2-3.
- **S3 · GAP** (2 раунда, проверка нажатиями).
  - R1 — в `App`: `<BuyButton ¤={buy} />` → `onBuy`. Причины:
    - `called` — `onBuy={buy()}` → бесконечные перерисовки ``Too many re-renders`` (настоящее!);
    - `nameMismatch` — `onClick={buy}`: у компонента это просто prop, кнопка его не ждёт → ничего.
  - R2 — в `BuyButton`: `<button onClick={¤}>` → `onBuy`. Причины:
    - `called` — `onBuy()`: ``Cannot update a component (`App`) while rendering a different component (`BuyButton`)``, затем ``Maximum update depth exceeded`` (сверить с React 19);
    - `parentName` — `buy` → ``buy is not defined``: функция живёт в родителе;
    - `propsDot` — `props.onBuy` при деструктуризации.
- **S4 · PREDICT** (3 раунда, близнецы):
  - `useState` в каждой кнопке → верх не меняется;
  - `onBuy={buy}` и нажатие → верх −50;
  - `onClick={onBuy()}` в ребёнке → при загрузке красный цикл (``Cannot update a component…``, ``Maximum update depth exceeded``).
- **S5 · SHOW «Значение вверх».**
  - У товаров разные цены: `<BuyButton price={50} onBuy={buy} />`, в ребёнке `onClick={() => onBuy(price)}`, в родителе `function buy(price) { setCoins((c) => c - price); }`.
  - Цена идёт вниз props, при нажатии — вверх аргументом.
- **S6 · SHOW «State у родителя».**
  - `SearchBox` (поле) и `HeroList` (список) — братья в `App`. Поле хранило `query` у себя — список не знал.
  - Переносим `const [query, setQuery]` в `App`: `<SearchBox value={query} onChange={setQuery} />` и `<HeroList query={query} />`.
  - Курсор печатает — под полем в `HeroList` строка «Qidiruv: Ro» меняется. Фильтр — Урок 21.
  - «Holat ikkalasiga kerak bo'lsa, umumiy ota komponentda yashaydi».
- **S7 · GAP** (2 раунда).
  - R1 — в `SearchBox({ value, onChange })`: `<input value={value} onChange={(e) => ¤} />` → `onChange(e.target.value)`. Причины:
    - `setQuery` — not defined;
    - `noValue` — `onChange(e)`: в state попал объект события, белая страница ``Objects are not valid as a React child``;
    - `noCall` — `onChange` без скобок: ничего.
  - R2 — в `App`: `<HeroList ¤={query} />` → `query`. Причины:
    - `otherName` — `text`: в списке пусто, он читает `query`.
- **S8 · FIX** (3 раунда):
  - R1 — `useState` в ребёнке, верх не меняется → перенести (выбор из трёх правок);
  - R2 — `onBuy={buy()}`;
  - R3 — в ребёнке `onClick={() => onBuy}`.
- **S9 · OWN «Своя лавка».**
  - `App` держит `coins`, три `BuyButton` со своими ценами.
  - Ученик пишет функцию `buy(price)` в `App`, передачу `onBuy` и вызов в ребёнке с ценой.
  - Чек-лист: монеты только в `App` · цены разные · после трёх нажатий число верное · у ребёнка нет `useState`.
- **E1** — плашки: props pastga · funksiya props'da · onBuy(price) yuqoriga · holat umumiy otada. Мост к формам.

## 2. Программист
- **`rxengine`:** функция-prop — обычное значение. `Too many re-renders` — когда `set` вызывается во время отрисовки (защита React, текст сверить).
- **Components:** у выбранного видны props-функции как `onBuy: ƒ buy()` — так пишет настоящий React DevTools.
- **Стрелка «вверх»** — анимация по трассе: нажатие → вызов `onBuy` (ребёнок) → вызов `buy` (родитель) → `setCoins` → перерисовка `App` и детей.
- **Термин «lifting state up»** — по-русски «поднять состояние», по-узбекски «holatni yuqoriga ko'tarish». Только в выводе, одной фразой.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("19-dars. Boladan ota komponentga ma'lumot", 'Урок 19. Данные от ребёнка к родителю', 'Lesson 19. From child to parent')
UI.next → L3("React'da formalar", 'Формы в React', 'Forms in React')
```
**S1**
- s1.say[0] uz: "Yana ko'rishdik! Do'kon tepasida umumiy tangalar turibdi. Har bir sotib olish tugmasini alohida komponent qildim va har biriga o'z tanga holatini berdim."
- s1.say[1] uz: "Taxminim bunday: tugma tangani kamaytirsa, App ham buni biladi va tepadagi son o'zgaradi. Qani, qilich va qalqonni sotib olib ko'ring."
- s1.ask uz: "«Qilich» va «Qalqon» tugmalarini bosing"
- s1.say[2] uz: "Tepada hali ham yuzta! Har bir tugma o'z tangasini sanayapti. Components oynasida to'rtta alohida holat. Bular qanday birlashadi? Bugun ko'ramiz."
- s1.askDone uz: "Topishmoq: bola komponent o'z holatini o'zgartirsa, ota komponent biladimi?"

**S2**
- s2.say[0] uz: "Props faqat pastga oqadi: otadan bolaga. Bola esa otaning holatini o'zi o'zgartira olmaydi. Har bir tugmadagi holat esa alohida nusxa, umumiy hamyon emas."
- s2.say[1] uz: "Yechim: holat App ichida qoladi. App buy funksiyasini yozadi va uni props bilan tugmaga beradi: onBuy. Tugma bosilganda shu funksiyani chaqiradi."
- s2.say[2] uz: "Kuzatib turing: bola tugmani bosdi, otaning funksiyasi ishladi, otaning holati o'zgardi va yangi son pastga tushdi. Tepada ellik, keyin nol!"
- s2.help[0] uz: "Components daraxtidagi strelkaga qarang: bosish yuqoriga, son pastga."
- s2.help[1] uz: "Ota funksiyani props bilan beradi, bola esa uni chaqiradi."
- s2.help[2] uz: "Uyda pulni ota-ona saqlaydi. Siz faqat «sotib olsam bo'ladimi?» deb so'raysiz."

**S3**
- s3.ask[0] uz: "App ichida tugmaga sotib olish funksiyasini bering: props nomini yozing"
- s3.ask[1] uz: "Endi tugma ichida shu props'ni bosilganda ishlating"
- s3.no.called uz: "Oz qoldi! Qavslar bilan funksiya chizish paytida ishladi, holat o'zgardi, yana chizildi va shu tarzda to'xtamay ketdi. Faqat nomini bering."
- s3.no.nameMismatch uz: "Hechqisi yo'q! Tugma komponenti onBuy nomli props'ni kutyapti. Nom aynan shunday bo'lsin."
- s3.no.parentName uz: "Unday emas: buy funksiyasi App ichida yashaydi, tugma uni ko'rmaydi. Unga props bilan kelgan nomni yozing."
- s3.no.propsDot uz: "Oz qoldi! props degan quti yo'q, onBuy allaqachon jingalak qavs bilan olingan."
- s3.ok uz: "Barakalla! Tugma bosildi va tepadagi tangalar kamaydi."

**S4**
- s4.ask uz: "Nima bo'ladi? Variantni tanlang"
- s4.right uz: "To'ppa-to'g'ri! Ma'lumot qaysi tomonga oqishini tushundingiz."
- s4.no uz: "Oz qoldi! Holat qayerda turibdi? Funksiya qavs bilan berilmaganmi?"

**S5**
- s5.say[0] uz: "Narsalar har xil turadi: qilich ellik, kalit yigirma. Narx tugmaga props bilan pastga tushadi."
- s5.say[1] uz: "Tugma bosilganda onBuy'ni narx bilan chaqiradi: strelka, onBuy va qavs ichida narx. Ota esa narxni parametr sifatida oladi va shuncha tanga ayiradi."
- s5.help[0] uz: "price props'iga va onBuy chaqiruvidagi narxga qarang."
- s5.help[1] uz: "Bola funksiya chaqirib, qavs ichida qiymatni yuqoriga yuboradi."
- s5.help[2] uz: "Ota-onangizga «menga yigirma kerak» deb aniq aytgandek."

**S6**
- s6.say[0] uz: "Endi qidiruv. SearchBox maydoni va HeroList ro'yxati aka-uka kabi yonma-yon turibdi. Maydon o'z holatini o'zida saqlasa, ro'yxat nima yozilganini bilmaydi."
- s6.say[1] uz: "Holatni umumiy otaga, App ichiga ko'chiramiz. Maydonga qiymat va o'zgartiruvchi funksiya, ro'yxatga esa faqat qiymat beramiz."
- s6.say[2] uz: "Yozamiz: Ro. Ro'yxat ham ko'rdi! Qoida: holat ikki komponentga kerak bo'lsa, u umumiy ota komponentda yashaydi."
- s6.help[0] uz: "App ichidagi holatga va ikki bolaga ketayotgan props'ga qarang."
- s6.help[1] uz: "Umumiy holat otada, bolalar uni props bilan oladi va funksiya bilan o'zgartiradi."
- s6.help[2] uz: "Uydagi umumiy doskaga o'xshaydi: hamma ko'radi, yozish esa bitta flomaster bilan."

**S7**
- s7.ask[0] uz: "SearchBox ichida maydondagi yangi matnni otaga yuboring"
- s7.ask[1] uz: "App ichida ro'yxatga qidiruv matnini bering: props nomini yozing"
- s7.no.setQuery uz: "Oz qoldi! setQuery App ichida yashaydi. Bu yerga u onChange nomli props bo'lib keldi."
- s7.no.noValue uz: "Hechqisi yo'q! Butun hodisa yuborildi, matn emas. Maydondagi value'ni yuboring."
- s7.no.noCall uz: "Unday emas: funksiya nomi bor, lekin u chaqirilmagan."
- s7.no.otherName uz: "Oz qoldi! Ro'yxat query nomli props'ni o'qiydi."
- s7.ok uz: "Barakalla! Maydonga yozilgani ro'yxatga ham yetib bordi."

**S8**
- s8.ask uz: "Buzilgan joyni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Ma'lumot yana to'g'ri oqyapti."

**S9**
- s9.say[0] uz: "Endi o'z do'koningiz! Tangalar faqat App ichida. buy funksiyasi narxni olib ayirsin, har bir tugma esa o'z narxini yuqoriga yuborsin."
- s9.ask uz: "buy funksiyasini, onBuy props'ini va tugmadagi chaqiruvni yozing"
- s9.no.childState uz: "Oz qoldi! Tugmada yana o'z holati paydo bo'ldi. Tangalar faqat App ichida bo'lsin."
- s9.no.noPrice uz: "Hechqisi yo'q! Narx yuqoriga yetib bormadi, hamma narsa bir xil narxda sotildi."
- s9.ok uz: "Ajoyib! Uch marta xarid qildik, tangalar aniq hisoblandi."

**E1**
- e1.say[0] uz: "Esingizdami, bola o'z holatini o'zgartirsa, ota biladi degandim? Adashibman! Har bir bolaning holati alohida. Ota esa faqat o'zi bergan funksiya chaqirilsa biladi."
- e1.say[1] uz: "Ma'lumot props bilan pastga tushadi, funksiya chaqiruvi bilan esa yuqoriga chiqadi. Ikki komponentga kerak bo'lgan holat ularning umumiy otasida turadi. Buni holatni yuqoriga ko'tarish deyishadi."
- e1.say[2] uz: "Endi bir nechta maydonli forma yasasak-chi? Masalan, yangi qahramon qo'shish formasi. Keyingi darsda!"

## 4. Общее решение
1. **«aka-uka»** для компонентов-братьев — образ один раз (S6). Термины — только «ota komponent / bola komponent».
2. **`Too many re-renders`** в S3 R1 — показываем честно: это та самая ловушка из Урока 12 в новом месте.
3. **Мост:** S1 Урока 20 — форма «Yangi qahramon» (имя, сила, кнопка), которая при отправке перезагружает страницу.
4. **По итогам раунда (`urok-19/04-metodist-otvet.md`):** вызов функции родителя при отрисовке ребёнка — «Cannot update a component…» и «Maximum update depth exceeded», а не «Too many re-renders»; объект события в state — белая страница.
