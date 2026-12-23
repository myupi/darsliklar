Методист + редактор узбекского + программист · **Урок 13 «useState — часть 1»** (`lessons/react/12-usestate-1.jsx`, n: 12), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-13/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - `onClick` и функции-обработчики, стрелки (Урок 12);
  - `{ }` (Урок 4);
  - из JS — `let`, `const`, «Память», ошибка `Assignment to constant variable`.
- **Новое:**
  - `import { useState } from "react"`;
  - `const [coins, setCoins] = useState(100)` — пара: значение и функция-изменитель (квадратные скобки — «берём два по порядку»);
  - `setCoins(coins - 50)` → React перерисовывает компонент;
  - панель **React DevTools — Components** со state — с этого урока.
- **Цели:**
  1. Обычная коробка `let` меняется, но страница — нет.
  2. Holat (state) — значение, которое компонент помнит. Меняем только через `setCoins`.
  3. После `setCoins` React вызывает компонент заново и рисует новое значение.
  4. `useState` стоит в начале компонента, не в обработчике и не снаружи.
- **Загадка:** «поменяю коробку `coins` — страница сама покажет новое число». Разгадка — S2 и S6.
- **Дуга (10 экранов):** S1 крючок → S2 показ `useState` → S3 поле → S4 показ «пара» → S5 предсказание → S6 показ «перерисовка» → S7 сборка счётчика лайков → S8 найди и почини → S9 свой счётчик → E1.

### Карточки
- **S1 · HOOK.**
  - Лавка: «Tanga: 100», кнопка «Qilich — 50». В коде внутри компонента: `let coins = 100;` и `function buy() { coins = coins - 50; console.log(coins); }`.
  - Ученик нажимает три раза: в консоли 50, 0, −50, на странице всё «Tanga: 100». Загадка.
- **S2 · SHOW.**
  - Сверху `import { useState } from "react";`. Вместо `let` — `const [coins, setCoins] = useState(100);`, в `buy` — `setCoins(coins - 50);`.
  - Курсор жмёт — на странице 50. Компонент вспыхивает «qayta chizildi».
  - Справа появляется панель **Components**: `ShopButton` → `hooks: State: 100 → 50`.
  - Разгадка (половина: «нужен state»).
  - Помощь 1-2-3.
- **S3 · GAP** (2 раунда).
  - R1 — `const [coins, setCoins] = ¤(100);` → `useState`. Причины:
    - строка `import` уже стоит (показана в S2), поле одно; «нет import» — в S8 R1;
    - `case` — `UseState`, `usestate`.
  - R2 — в `buy`: `¤(coins - 50);` → `setCoins`. Причины:
    - `assign` — `coins = coins - 50` → ``TypeError: Assignment to constant variable.``;
    - `coinsCall` — `coins(…)` → ``coins is not a function``;
    - `case` — `setcoins`;
    - `minus` — `setCoins(50)`: первое нажатие верно, второе нет. Проверка — двумя нажатиями.
- **S4 · SHOW «Пара».**
  - `useState(100)` отдаёт два предмета в коробке-паре: `[100, функция]`. Квадратные скобки раскладывают по порядку: первое — в `coins`, второе — в `setCoins`.
  - Имена можно свои: `[gold, setGold]`. Принято так: «имя» и «set + Имя».
- **S5 · PREDICT** (3 раунда, близнецы):
  - `setCoins(coins - 10)` и два нажатия при 100 → 80;
  - `useState(5)` → «Tanga: 5»;
  - `coins = 0` в `buy` → ошибка, страница прежняя.
- **S6 · SHOW «Перерисовка».**
  - Лента «chizish»: каждое нажатие → `setCoins` → `ShopButton()` выполняется снова (счётчик «3 marta chizildi») → `useState` отдаёт уже новое значение.
  - Рядом вариант с `let`: при каждой перерисовке `let coins = 100` начинается сначала. Поэтому обычная коробка не годится. Разгадка целиком.
- **S7 · BUILD «Лайки».** Счётчик `LikeButton` из кусочков:
  - `import { useState } from "react";`;
  - `const [likes, setLikes] = useState(0);`;
  - `function addLike() { setLikes(likes + 1); }`;
  - `<button onClick={addLike}>`;
  - `<p>{likes}</p>`.

  Лишние: `likes = likes + 1`, `useState(likes)`, `onClick={addLike()}`. Проверка — три нажатия → 3.
- **S8 · FIX** (3 раунда):
  - R1 — нет `import`;
  - R2 — `likes++` → ошибка `const`;
  - R3 — `useState` внутри `addLike` → белая страница, ``ReferenceError: likes is not defined`` на строке `<p>{likes}</p>`; сломана строка `useState` (нажатие на строку `{likes}` — причина `elsewhere`).
- **S9 · OWN.**
  - Карточки: «Sakrash» (прыжки +1), «Jon» (жизни −1 от 3), «Tanga yomg'iri» (+10).
  - Ученик пишет `useState(начало)`, тело обработчика `setX(…)` и вывод `{x}`.
  - Проверка — нажатия курсором и сверка с образцом.
  - Чек-лист: начальное число · меняется через `set` · видно на странице.
- **E1** — плашки: holat (state) · [qiymat, setQiymat] · qayta chizish · faqat set orqali. Мост к части 2.

## 2. Программист
- **`rxengine`:** хуки по порядку вызова в компоненте. `setX` планирует перерисовку компонента.
  - `useState` вне компонента или в обработчике → ошибка React (текст выше, сверить).
  - `const`-коробка — ошибка JS из `tools/jsengine`.
- **Панель Components** — дерево компонентов; у выбранного `props` и `hooks: State`. Новое значение мигает, компонент вспыхивает при перерисовке. Это «Память» курса React.
- **Пакетирование обновлений** (`setCoins(coins - 10)` дважды в одном обработчике) — Урок 14, «новое значение из старого».
- **StrictMode** в разработке рисует дважды. Счётчик «chizildi» показывает перерисовки от `set`, двойные от StrictMode не считаем — так понятнее. Подробно — Урок 25.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("13-dars. useState: 1-qism", 'Урок 13. useState — часть 1', 'Lesson 13. useState, part 1')
UI.next → L3("useState: 2-qism", 'useState — часть 2', 'useState, part 2')
UI.components → L3("Components", 'Components', 'Components')
UI.redrawn → L3("Qayta chizildi: {n} marta", 'Перерисован: {n} раз', 'Re-rendered: {n} times')
```
**S1**
- s1.say[0] uz: "Xush kelibsiz! Do'konda yuzta tangam bor. Qilich ellik tanga turadi. buy funksiyasi tangalarni kamaytiradi va konsolga yozadi. Qani, qilichni sotib olib ko'ring."
- s1.ask uz: "«Qilich» tugmasini uch marta bosing"
- s1.say[1] uz: "Konsolga qarang: ellik, nol, hatto minus ellik! Sahifada esa hali ham yuzta. Taxminim bunday: quti o'zgardi, sahifa ham o'zgarishi kerak edi. Nimaga o'zgarmadi? Bugun topamiz."
- s1.askDone uz: "Topishmoq: qutini o'zgartirsak, sahifa o'zi yangilanadimi?"

**S2**
- s2.say[0] uz: "React oddiy qutini kuzatmaydi. Unga holat kerak, ya'ni komponent eslab qoladigan qiymat degani. Holat useState funksiyasi bilan yaratiladi, uni React'dan import qilamiz."
- s2.say[1] uz: "useState bizga ikkita narsa beradi: coins qiymatini va uni o'zgartiradigan setCoins funksiyasini. buy ichida setCoins'ni chaqiramiz."
- s2.say[2] uz: "Bosamiz va sahifada ellik! O'ngdagi Components oynasiga qarang: holat yuzdan ellikka o'zgardi, komponent qayta chizildi."
- s2.help[0] uz: "useState qatoriga, setCoins chaqiruviga va Components oynasiga qarang."
- s2.help[1] uz: "Holat faqat set funksiyasi bilan o'zgaradi, shunda React sahifani qayta chizadi."
- s2.help[2] uz: "O'yinda tanga ko'payganini ekrandagi hisob darrov ko'rsatadi-ku."

**S3**
- s3.ask[0] uz: "Holat yarating: qaysi funksiya kerak, nomini yozing"
- s3.ask[1] uz: "Endi buy ichida tangalarni ellikka kamaytiring"
- s3.no.case uz: "Hechqisi yo'q! Nomdagi harflarga qarang: use kichik harflar bilan, State esa katta S bilan boshlanadi."
- s3.no.assign uz: "Unday emas: holatni teng belgisi bilan o'zgartirib bo'lmaydi. Uni o'zgartiradigan funksiyani chaqiring."
- s3.no.coinsCall uz: "Oz qoldi! coins bu son, funksiya emas. O'zgartiruvchi funksiyaning nomi set bilan boshlanadi."
- s3.no.minus uz: "Hechqisi yo'q! Birinchi bosishda to'g'ri, ikkinchisida esa yana ellik. Hozirgi tangadan ellikni ayiring."
- s3.ok uz: "Barakalla! Har bosishda tangalar kamayyapti."

**S4**
- s4.say[0] uz: "Kvadrat qavslarga qarang. useState juftlik beradi: oldin qiymat, keyin funksiya. Kvadrat qavslar ularni tartib bilan ikkita qutiga soladi."
- s4.say[1] uz: "Nomlarni o'zingiz tanlaysiz: gold va setGold desa ham bo'ladi. Lekin odatda shunday yoziladi: nom va set bilan boshlanadigan nom."
- s4.help[0] uz: "Kvadrat qavsdagi ikkita nomga va useState qaytargan juftlikka qarang."
- s4.help[1] uz: "Birinchi nomga qiymat, ikkinchisiga o'zgartiruvchi funksiya tushadi."
- s4.help[2] uz: "Ikki qo'lingizga ikkita narsa olgandek: chap qo'lingizga bittasi, o'ng qo'lingizga ikkinchisi."

**S5**
- s5.ask uz: "Nima bo'ladi? Variantni tanlang"
- s5.right uz: "To'ppa-to'g'ri! Holat qanday o'zgarishini tushundingiz."
- s5.no uz: "Oz qoldi! Holat qaysi qiymatdan boshlanadi va qanday o'zgaradi?"

**S6**
- s6.say[0] uz: "Sir mana bunda: setCoins chaqirilsa, React komponent funksiyasini boshidan qayta ishlatadi. Hisoblagichga qarang: uch marta chizildi."
- s6.say[1] uz: "Oddiy let qutisi har safar yana yuzdan boshlanadi. useState esa oxirgi qiymatni eslab turadi. Topishmoq yechildi: oddiy quti o'zgaradi, lekin React buni bilmaydi va sahifani chizmaydi."
- s6.help[0] uz: "Chizilishlar hisobiga va har safar qaytgan qiymatga qarang."
- s6.help[1] uz: "Har bir set chaqiruvi komponentni qayta chizadi, holat esa yo'qolmaydi."
- s6.help[2] uz: "O'yinni saqlab qo'ygandek: qayta ochsangiz ham, tangalar joyida."

**S7**
- s7.ask uz: "Layk tugmasini bo'laklardan yig'ing: u har bosishda bittaga oshsin"
- s7.no.assign uz: "Oz qoldi! Holat teng belgisi bilan o'zgarmaydi. setLikes kerak."
- s7.no.badStart uz: "Hechqisi yo'q! Holat noldan boshlanishi kerak."
- s7.no.called uz: "Unday emas: qavs bilan funksiya darrov ishlab ketadi. Nomini qavssiz bering."
- s7.ok uz: "Juda zo'r! Uch marta bosildi, uchta layk."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.no.elsewhere uz: "Qizil yozuv shu qatorni ko'rsatyapti, lekin sababi boshqa joyda: likes qayerda yaratilgan?"
- s8.ok uz: "Barakalla! Hisoblagich yana ishlayapti."

**S9**
- s9.say[0] uz: "Endi o'z hisoblagichingizni yasang! Topshiriqni tanlang, boshlang'ich qiymatni, tugma bosilganda nima bo'lishini va sahifaga chiqishini yozing."
- s9.ask uz: "Boshlang'ich qiymat, set chaqiruvi va chiqishni yozing"
- s9.no.noSet uz: "Oz qoldi! Holat set funksiyasisiz o'zgarmaydi."
- s9.no.step uz: "Hechqisi yo'q! O'zgarish topshiriqdagidek emas. Har bosishda qancha qo'shilishi yoki ayrilishini yana bir qarang."
- s9.no.notShown uz: "Unday emas: holat o'zgaryapti, lekin sahifada ko'rinmayapti. Uni jingalak qavs bilan chiqaring."
- s9.ok uz: "Ajoyib! Hisoblagichingiz ishlayapti, Components oynasi ham buni ko'rsatyapti."

**E1**
- e1.say[0] uz: "Esingizdami, qutini o'zgartirsam, sahifa o'zi yangilanadi degandim? Adashibman! React oddiy qutini kuzatmaydi. Sahifa faqat holat set funksiyasi bilan o'zgarganda qayta chiziladi."
- e1.say[1] uz: "useState juftlik beradi: qiymat va uni o'zgartiruvchi funksiya. Holat komponentning boshida yaratiladi."
- e1.say[2] uz: "Bitta komponentda bir nechta holat bo'lsa-chi? Masalan, tanga ham, ism ham. Keyingi darsda bilib olamiz!"

## 4. Общее решение
1. **Слово:** «holat» в речи, «state» — подписи DevTools (`hooks: State`). Через «ya'ni» — один раз (S2).
2. **Проверка S3 R2 и S9** — по нажатиям (2–3), а не по тексту. Так ловится `setCoins(50)`.
3. **Мост:** S1 Урока 14 — профиль героя: имя, монеты, «щит надет: да / нет».
4. **По итогам раунда (`urok-13/04-metodist-otvet.md`):** S8 R3 — честная ошибка `likes is not defined` и причина «ошибка видна в другом месте»; в S3 R1 одно поле; `let coins` внутри компонента.
