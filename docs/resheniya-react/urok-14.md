Методист + редактор узбекского + программист · **Урок 14 «useState — часть 2»** (`lessons/react/13-usestate-2.jsx`, n: 13), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-14/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:** `useState`, `setX`, перерисовка, панель Components (Урок 13); стрелки (Урок 12); из JS — типы, `"10" + 5`.
- **Новое:**
  - несколько `useState` в одном компоненте;
  - текст и `true` / `false` в state;
  - `!` — «наоборот» (переключатель);
  - новое значение из старого — `setCoins((c) => c + 10)`.
- **Цели:**
  1. У каждого значения — свой `useState`.
  2. Начальное значение — правильного типа: `"Kodi"` в кавычках, `false` без кавычек, `100` числом.
  3. Переключатель: `setShield(!shield)`.
  4. Два `setCoins(coins + 10)` подряд дают +10, а не +20: `coins` — значение с прошлой отрисовки. Решение — функция `(c) => c + 10`.
  5. `true` / `false` на странице не печатаются — мост к Уроку 15.
- **Загадка:** «напишу `setCoins(coins + 10)` дважды — прибавится 20». Разгадка — S6.
- **Дуга (10 экранов):** S1 крючок → S2 показ «несколько holat» → S3 поле → S4 показ «переключатель» → S5 предсказание → S6 показ «из старого» → S7 поле → S8 найди и почини → S9 свой профиль → E1.

### Карточки
- **S1 · HOOK.**
  - Профиль героя: «Tanga: 100». Кнопка «Bonus» с двумя строками `setCoins(coins + 10);` — «двойной бонус».
  - Ученик жмёт — «Tanga: 110». Ещё раз — 120. Загадка.
- **S2 · SHOW.**
  - Три `useState`: `name` («Kodi»), `coins` (100), `shield` (false). Панель Components — три строки `State`.
  - Кнопки «Robo bo'lish» (`setName("Robo")`) и «+5» меняют каждая своё.
  - Помощь 1-2-3.
- **S3 · GAP** (2 раунда).
  - R1 — `useState(¤)` для имени → `"Kodi"`. Причины:
    - `noQuotes` — `Kodi` → ``Kodi is not defined``;
    - `empty`.
  - R2 — `useState(¤)` для щита → `false`. Причины:
    - `strBool` — `"false"`: в Components значение в кавычках — текст (переключатель потом работает: `!"false"` — `false`; ловушка проявится в Уроке 15);
    - `case` — `False` → not defined;
    - `num` — `0`: засчитать с пометкой «лучше false».
- **S4 · SHOW «Переключатель».**
  - `function toggle() { setShield(!shield); }` — `!` читается «наоборот».
  - Нажатия: в Components `false → true → false`.
  - Коди: «а на странице?» `<p>{shield}</p>` — пусто: React не печатает `true` / `false`. Как показать «Qalqon: bor» — следующий урок.
- **S5 · PREDICT** (3 раунда, близнецы):
  - два `setCoins(coins + 10)`, одно нажатие при 100 → 110;
  - `useState("5")` и `setCoins(coins + 1)` → «51»;
  - `setShield(!shield)` два нажатия от `false` → `false`.
- **S6 · SHOW «Из старого».**
  - Лента: оба `setCoins(coins + 10)` видят `coins = 100` с этой отрисовки → оба просят 110.
  - Замена: `setCoins((c) => c + 10);` ×2 — React по очереди даёт каждой функции самое свежее значение: 100 → 110 → 120. «c — eng so'nggi qiymat».
  - Разгадка.
- **S7 · GAP** (2 раунда).
  - R1 — `setCoins(¤);` (двойной бонус) → `(c) => c + 10`; `c => c + 10` и любое имя параметра — успех. Причины:
    - `noArrow` — `c + 10` → ``c is not defined``;
    - `old` — `coins + 10`: +10 вместо +20 (проверка нажатием);
    - `str` — `c + "10"`.
  - R2 — переключатель через функцию: `setShield(¤)` → `(s) => !s`; `!shield` тоже успех с пометкой «здесь можно и так».
- **S8 · FIX** (3 раунда):
  - R1 — `useState(Kodi)`;
  - R2 — `setShield(shield)`: ничего не меняется;
  - R3 — `useState("100")` и `+ 1` → «1001».
- **S9 · OWN «Профиль».** Три поля:
  - `useState` для имени (своё, в кавычках);
  - обработчик «Super bonus» — **три** прибавки по 5 (должно стать +15);
  - переключатель щита.

  Проверка — нажатия курсором. Чек-лист: имя — текст · бонус +15 · щит переключается.
- **E1** — плашки: bir nechta holat · "matn" / false / 100 · !qiymat · (c) => c + 10. Мост к условному рендерингу.

## 2. Программист
- **`rxengine`:**
  - очередь обновлений в обработчике, пакетирование как в React 18+ — значение-аргумент заменяет, функция-аргумент получает свежее;
  - `true` / `false` / `null` в JSX не рисуются.
- **В S6 лента «очередь»** рисуется по трассе движка: каждый `set` — карточка в очереди, затем одна перерисовка.
- **Факт:** имя параметра в функции-обновлении любое; принято первая буква или `prev`. В курсе — первая буква (`c`, `s`).

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("14-dars. useState: 2-qism", 'Урок 14. useState — часть 2', 'Lesson 14. useState, part 2')
UI.next → L3("Shartli ko'rsatish", 'Условный рендеринг', 'Conditional rendering')
UI.queue → L3("Navbat", 'Очередь', 'Queue')
```
**S1**
- s1.say[0] uz: "Qahramon profilida yuzta tanga bor. Bonus tugmasini yasadim: ikki marta o'n tanga qo'shadi, jami yigirma."
- s1.say[1] uz: "Menimcha, setCoins'ni ikki marta yozdim, demak, ikki marta qo'shiladi. Qani, bonusni bosib ko'ring."
- s1.ask uz: "«Bonus» tugmasini ikki marta bosing"
- s1.say[2] uz: "Yuz o'n, keyin yuz yigirma. Har safar faqat o'n! Ikkinchi qator qayerga ketdi? Dars davomida topamiz."
- s1.askDone uz: "Topishmoq: setCoins ikki marta yozilsa, ikki marta qo'shiladimi?"

**S2**
- s2.say[0] uz: "Oldin oddiyroq narsa. Profilda uchta ma'lumot bor: ism, tangalar va qalqon. Har biriga o'z useState holati."
- s2.say[1] uz: "Ism matn, shuning uchun qo'shtirnoq ichida. Tanga son. Qalqon esa yo'q yoki bor, ya'ni false yoki true degani."
- s2.say[2] uz: "Har bir tugma faqat o'z holatini o'zgartiradi. Components oynasida uchta holat alohida turibdi."
- s2.help[0] uz: "Uchta useState qatoriga va Components oynasidagi uchta holatga qarang."
- s2.help[1] uz: "Har bir qiymat o'z holatida yashaydi va o'z set funksiyasi bilan o'zgaradi."
- s2.help[2] uz: "Ryukzakdagi har xil cho'ntaklar kabi: har birida o'z narsasi."

**S3**
- s3.ask[0] uz: "Ism holati Kodi bilan boshlansin: boshlang'ich qiymatni yozing"
- s3.ask[1] uz: "Qalqon holati boshida yo'q bo'lsin"
- s3.no.noQuotes uz: "Oz qoldi! Qo'shtirnoqsiz Kodi quti nomi bo'lib qoldi. Ism matn, qo'shtirnoq ichida yoziladi."
- s3.no.strBool uz: "Hechqisi yo'q! Qo'shtirnoq ichida bu matn, boolean emas. Components oynasiga qarang: qiymat qo'shtirnoq ichida turibdi."
- s3.no.case uz: "Unday emas: false kichik harflar bilan yoziladi."
- s3.okNum uz: "Ishladi! Lekin yo'q yoki bor uchun false yozish aniqroq."
- s3.ok uz: "Barakalla! Turlar to'g'ri: matn, son, boolean."

**S4**
- s4.say[0] uz: "Qalqonni kiyib-yechadigan tugma yasaymiz. Undov belgisi teskari degani: false bo'lsa true, true bo'lsa false bo'ladi."
- s4.say[1] uz: "Bosamiz: Components oynasida false, true, false. Sahifaga ham chiqaraman. Voy, bo'm-bo'sh! React true va false so'zlarini sahifaga yozmaydi. Ularni qanday ko'rsatishni keyingi darsda o'rganamiz."
- s4.help[0] uz: "Undov belgisiga va Components oynasida qiymat almashishiga qarang."
- s4.help[1] uz: "Undov belgisi boolean qiymatni teskarisiga aylantiradi."
- s4.help[2] uz: "Chiroq tugmasi kabi: bir bosish yoqadi, yana bir bosish o'chiradi."

**S5**
- s5.ask uz: "Nima chiqadi? Variantni tanlang"
- s5.right uz: "To'ppa-to'g'ri! Holat turlarini va o'zgarishini tushundingiz."
- s5.no uz: "Oz qoldi! Boshlang'ich qiymat turiga va set nechta marta chaqirilishiga qarang."

**S6**
- s6.say[0] uz: "Endi topishmoq. coins qutisi shu chizilish uchun qotib qolgan: unda yuz. Ikkala qator ham yuz qo'shuv o'n deydi, demak, ikkalasi ham yuz o'n so'raydi."
- s6.say[1] uz: "Yechim: set funksiyasiga son emas, kichik strelkali funksiya beramiz. React unga eng so'nggi qiymatni beradi. Birinchisi yuz o'n qiladi, ikkinchisi yuz yigirma."
- s6.help[0] uz: "Navbatga qarang: har bir funksiya oldingisining natijasini oladi."
- s6.help[1] uz: "Yangi qiymat eskisidan hisoblansa, set ichiga funksiya beramiz."
- s6.help[2] uz: "Navbatda turgandek: har kim oldingi odamdan keyin kiradi."

**S7**
- s7.ask[0] uz: "Ikki marta bonus ishlasin: set ichiga strelkali funksiya yozing"
- s7.ask[1] uz: "Qalqon tugmasini ham funksiya bilan yozing"
- s7.no.noArrow uz: "Oz qoldi! c degan quti yo'q. Uni strelkali funksiyaning parametri qilib yozing."
- s7.no.old uz: "Hechqisi yo'q! coins qutisi eski qiymatni beryapti, shuning uchun faqat o'n qo'shildi. Funksiya parametrini ishlating."
- s7.no.str uz: "Unday emas: o'n qo'shtirnoq ichida, son yopishib qoldi."
- s7.okBang uz: "Ishladi! Bitta set bo'lsa, shunday yozsa ham bo'ladi."
- s7.ok uz: "Barakalla! Endi bonus haqiqatan ikki marta."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Profil yana to'g'ri."

**S9**
- s9.say[0] uz: "Endi o'z profilingizni yasang! O'z ismingizni holatga yozing. Super bonus uch marta besh tanga qo'shsin. Qalqon tugmasi esa kiyib-yechsin."
- s9.ask uz: "Ism holatini, super bonusni va qalqon tugmasini yozing"
- s9.no.bonusOld uz: "Oz qoldi! Super bonus faqat besh qo'shdi. Har bir qo'shishga funksiya bering."
- s9.no.shieldStuck uz: "Hechqisi yo'q! Qalqon almashmayapti. Undov belgisi joyidami?"
- s9.ok uz: "Ajoyib! Profilingiz to'liq ishlayapti."

**E1**
- e1.say[0] uz: "Esingizdami, set ikki marta yozilsa, ikki marta qo'shiladi degandim? Adashibman! Ikkalasi ham eski qiymatni ko'rdi. Yangi qiymat eskisidan hisoblansa, set ichiga funksiya beramiz."
- e1.say[1] uz: "Har bir ma'lumotga o'z holati: matn qo'shtirnoqda, son va false esa qo'shtirnoqsiz. Undov belgisi bilan qiymat teskarisiga almashadi."
- e1.say[2] uz: "Qalqon bor-yo'qligini sahifada qanday ko'rsatamiz? Keyingi darsda shartli ko'rsatishni o'rganamiz!"

## 4. Общее решение
1. **«boolean»** — как в JS-курсе (пояснение «ha yoki yo'q»); `true` / `false` словами не переводим, называем как есть.
2. **Порядок урока:** S4 (переключатель) до S6 нарочно. Первое знакомство с функцией в `set` — на простом случае, где без неё можно.
3. **Мост:** S1 Урока 15 — профиль с `shield`, `{shield}` пустое.
4. **По итогам раунда (`urok-14/04-metodist-otvet.md`):** «boolean» вместо «rost-yolg'on» (так в JS); `strBool` — видно по кавычкам в Components, переключатель при этом работает.
