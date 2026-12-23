Методист + редактор узбекского + программист · **Урок 25 «useEffect: основы»** (`lessons/react/24-useeffect.jsx`, n: 24), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-25/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет. Заказчик просил не забыть двойной `console.log` (14.12.2026).

## 1. Методист
- **Знает:**
  - `useState` и перерисовка (Уроки 13–14);
  - StrictMode упомянут одной фразой (Урок 12);
  - `setTimeout` / `setInterval` (JS, темы 41–42);
  - `document.title` — новое, одной строкой.
- **Новое:**
  - `useEffect(() => { … }, [])`;
  - массив зависимостей: без него — после каждой отрисовки, `[]` — один раз, `[coins]` — когда меняется `coins`;
  - **почему в `npm run dev` `console.log` пишет дважды** (StrictMode).
- **Цели:**
  1. Тело компонента — только «что нарисовать». Действия «после показа» (заголовок вкладки, таймер, запрос) — в `useEffect`.
  2. Второй аргумент решает, когда запускать.
  3. `setState` в эффекте без зависимостей — бесконечный цикл.
  4. Двойной запуск в dev — проверка React (StrictMode), а не ошибка ученика. В собранном сайте — один раз.
- **Загадка:** «`useEffect` запускается один раз, а тут два раза — значит, сломался». Разгадка — S6.
- **Дуга (11 экранов):** S1 крючок → S2 показ `useEffect` → S3 показ «массив зависимостей» → S4 поле → S5 предсказание → S6 показ «почему дважды» → S7 показ «бесконечный цикл» → S8 сборка → S9 найди и почини → S10 своё → E1.

### Карточки
- **S1 · HOOK.**
  - Коди хочет, чтобы во вкладке браузера было «Tanga: 100» и менялось.
  - Пишет `document.title = "Tanga: " + coins;` прямо в теле `App` и `console.log("Sahifa ochildi")` там же.
  - Ученик жмёт «Sotib olish» трижды — в консоли «Sahifa ochildi» уже 8 раз (2 при открытии + по 2 на нажатие). Вид повторов — как решено в Уроке 12 (по живому React 19).
  - Коди: «sahifa bir marta ochildi-ku!» Подводка к `useEffect`.
- **S2 · SHOW.**
  - `useEffect(() => { console.log("Sahifa ochildi"); }, []);` — импорт `import { useState, useEffect } from "react";`.
  - Строка горит после того, как страница нарисована (лента: «chizildi → effekt»). Нажатия — консоль молчит.
  - Но при открытии — **две строки**. Коди: «buzildi!» Это загадка (`s2.say` в конце).
  - Помощь 1-2-3.
- **S3 · SHOW «Массив зависимостей»** — три запуска:
  - без массива — после каждой отрисовки;
  - `[]` — один раз при открытии;
  - `[coins]` — при открытии и каждый раз, когда меняется `coins`.

  Пример: `useEffect(() => { document.title = "Tanga: " + coins; }, [coins]);` — вкладка «Tanga: 50». Курсор жмёт «Ism o'zgarsin» (другой state) — эффект молчит.
- **S4 · GAP** (2 раунда, проверка — нажатия и счёт запусков).
  - R1 — «xush kelibsiz» один раз: `}, ¤);` → `[]`. Причины:
    - `none` — без массива: после каждого нажатия;
    - `coins` — `[coins]`;
    - `obj` — `{}`: эффект срабатывает **один раз** (у объекта нет `length`), но в консоли ``useEffect received a final argument that is not an array``. Не засчитывается.
  - R2 — вкладка за монетами: `}, [¤]);` → `coins`. Причины:
    - `name` — другой state;
    - `setter` — `setCoins`: один раз;
    - `str` — `"coins"`: один раз.
- **S5 · PREDICT** (3 раунда, близнецы, **в собранном сайте** — без StrictMode-двойки, на картинке вкладка «build»):
  - `[]` и 3 нажатия → 1 строка;
  - без массива и 3 нажатия → 4;
  - `[coins]`, 2 нажатия «Sotib olish» и 1 «Ism» → 3.
- **S6 · SHOW «Почему дважды».**
  - `main.jsx`: `<StrictMode><App /></StrictMode>` — стоит с первого урока.
  - В `npm run dev` React для проверки **запускает эффект, отменяет и запускает снова** — чтобы найти эффекты, которые ломаются от повтора (будут видны два таймера, Урок 28).
  - Сравнение: dev — «Sahifa ochildi» ×2; `npm run build` и `npm run preview` — ×1.
  - Разгадка: «ikki marta = React tekshiryapti, xato emas». Убирать `StrictMode` не нужно.
- **S7 · SHOW «Бесконечный цикл».**
  - `useEffect(() => { setCoins(coins + 1); });` без массива: эффект → set → отрисовка → эффект…
  - Монеты бегут, в консоли `Maximum update depth exceeded` (сверить).
  - Правило: set внутри эффекта — только с массивом.
- **S8 · BUILD «Таймер похода»** (мост к таймерам JS):
  - кусочки `useEffect(() => {`, `const id = setInterval(() => {`, `setSeconds((s) => s + 1);`, `}, 1000);`, `return () => clearInterval(id);`, `}, []);`;
  - лишние: `setSeconds(seconds + 1)`, `}, [seconds]);` (счёт верный, таймер пересоздаётся — успех с пометкой), без `return`.

  Строка `return () => clearInterval(id)` — «tozalash»: с ней в dev один таймер, без неё — секунды скачут по 2 (два интервала от StrictMode). Это вторая половина разгадки.
- **S9 · FIX** (3 раунда):
  - R1 — `document.title` в теле, нужно в эффект;
  - R2 — `[]` вместо `[coins]`: вкладка застыла на 100;
  - R3 — без `return () => clearInterval(id)`: секунды по 2 в dev.
- **S10 · OWN.**
  - Профиль ученика: при открытии в консоль «Profil ochildi» (`[]`), вкладка — имя героя и монеты (`[name, coins]`).
  - Чек-лист: в собранном виде 1 строка · вкладка меняется с монетами и именем · нет бесконечного цикла.
- **E1** — плашки: effekt chizishdan keyin · [] bir marta · [coins] o'zgarganda · dev'da ikki marta · tozalash. Мост к API.

## 2. Программист
- **`rxengine`:** честный `useEffect`:
  - после коммита;
  - сравнение зависимостей `Object.is`;
  - функция очистки;
  - режим StrictMode в dev — монтирование, размонтирование, монтирование (эффект, очистка, эффект);
  - переключатель «dev / build» в симуляторе (вкладка терминала `npm run dev` / `npm run preview`).
- **`document.title`** — заголовок вкладки симулятора Chrome.
- **`Maximum update depth exceeded`** — сверить точный текст React 19. Движок останавливает цикл на ~50 обновлений и пишет ошибку.
- **`{}` в зависимостях** — честно «каждый раз»; `"coins"` строкой — константа → один раз.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("25-dars. useEffect: asoslar", 'Урок 25. useEffect: основы', 'Lesson 25. useEffect: the basics')
UI.next → L3("API nima?", 'Что такое API', 'What is an API')
```
**S1**
- s1.say[0] uz: "Yana ko'rishdik! Brauzer varag'ida tangalar soni yozilib tursin deb, document.title qatorini komponent ichiga yozdim. Yana konsolga sahifa ochildi deb yozdirdim."
- s1.say[1] uz: "Qani, uch marta sotib olib ko'ring va konsolga qarang."
- s1.ask uz: "«Sotib olish»ni uch marta bosing"
- s1.say[2] uz: "Sahifa ochildi degan yozuv sakkiz marta! Lekin sahifa bir marta ochildi-ku. Komponent har bir chizishda butunlay qayta ishlaydi. Bir marta ishlaydigan joy kerak."

**S2**
- s2.say[0] uz: "Buning uchun useEffect funksiyasi bor. Ichiga strelkali funksiya beramiz, u sahifa chizilgandan keyin ishlaydi. Ikkinchi qismi bo'sh kvadrat qavs."
- s2.say[1] uz: "Tugmalarni bosamiz: konsol jim. Lekin ochilganda, qarang, ikki marta yozildi! Taxminim bunday: useEffect buzildi, u bir marta ishlashi kerak edi. Siz nima deysiz?"
- s2.askDone uz: "Topishmoq: useEffect ikki marta ishladi, demak, buzildimi?"
- s2.help[0] uz: "Lentaga qarang: oldin chizish, keyin effekt."
- s2.help[1] uz: "useEffect ichidagi ish sahifa ekranga chiqqandan keyin bajariladi."
- s2.help[2] uz: "Uyga kirib, chiroqni yoqqandek: oldin eshikdan kirasiz, keyin yoqasiz."

**S3**
- s3.say[0] uz: "Ikkinchi qism, ya'ni bog'liqliklar massivi degani, effekt qachon ishlashini aytadi. Massiv yo'q bo'lsa, har chizishdan keyin. Bo'sh massiv bo'lsa, faqat ochilganda."
- s3.say[1] uz: "Massiv ichida coins bo'lsa, ochilganda va tangalar har o'zgarganda. Sotib olamiz: varaqda ellik. Ismni o'zgartiramiz: effekt jim, chunki ism massivda yo'q."
- s3.help[0] uz: "Uchta ishga tushirishdagi konsol yozuvlarini solishtiring."
- s3.help[1] uz: "Massivdagi qutilar o'zgarsa, effekt yana ishlaydi."
- s3.help[2] uz: "Budilnik kabi: har kuni, bir marta yoki faqat dushanbada."

**S4**
- s4.ask[0] uz: "Xush kelibsiz yozuvi faqat ochilganda chiqsin: massivni yozing"
- s4.ask[1] uz: "Varaqdagi yozuv tangalar o'zgarganda yangilansin: massivga nima kiradi?"
- s4.no.none uz: "Oz qoldi! Massivsiz effekt har bir bosishdan keyin ishladi."
- s4.no.coins uz: "Hechqisi yo'q! Bunda effekt tangalar o'zgarganda ham ishlaydi. Faqat ochilganda kerak."
- s4.no.obj uz: "Unday emas: konsolda sariq ogohlantirish chiqdi, React bu yerda massiv kutadi. Kvadrat qavs yozing."
- s4.no.name uz: "Oz qoldi! Varaqda tangalar yozilgan, ism emas."
- s4.no.setter uz: "Hechqisi yo'q! Bu o'zgartiruvchi funksiya, u o'zgarmaydi. Qutining o'zini yozing."
- s4.no.str uz: "Unday emas: qo'shtirnoqdagi so'z doim bir xil, effekt boshqa ishlamaydi."
- s4.ok uz: "Barakalla! Effekt aynan kerakli paytda ishlayapti."

**S5**
- s5.ask uz: "Tayyor saytda konsolga necha marta yoziladi? Variantni tanlang"
- s5.right uz: "To'ppa-to'g'ri! Effekt qachon ishlashini bilasiz."
- s5.no uz: "Oz qoldi! Massiv bormi? Unda nima turibdi va u o'zgardimi?"

**S6**
- s6.say[0] uz: "Endi topishmoq. main.jsx faylida App StrictMode ichida, birinchi darsdan beri. npm run dev paytida React tekshiradi: effektni ishga tushiradi, bekor qiladi va yana ishga tushiradi."
- s6.say[1] uz: "Nega? Takrordan buziladigan effektni darrov ko'rsatish uchun. Tayyor saytda, ya'ni npm run build'dan keyin degani, qarang: bir marta."
- s6.say[2] uz: "Topishmoq yechildi: ikki marta bu xato emas, bu React'ning tekshiruvi. StrictMode'ni o'chirmaymiz, u bizga yordam beradi."
- s6.help[0] uz: "Ikki konsolni solishtiring: dev'da ikki, tayyor saytda bir yozuv."
- s6.help[1] uz: "StrictMode faqat ishlab chiqish paytida effektni ikki marta sinab ko'radi."
- s6.help[2] uz: "Haydovchi mashinani ikki marta tekshirgandek: yo'lga esa bir marta chiqadi."

**S7**
- s7.say[0] uz: "Effekt ichida holatni o'zgartirsak va massiv yozmasak-chi? Effekt tangani oshiradi, sahifa qayta chiziladi, effekt yana ishlaydi va yana oshiradi."
- s7.say[1] uz: "Tangalar to'xtamay yugurdi va konsol qizil bo'ldi. Qoida: effekt ichida holat o'zgarsa, massiv albatta bo'lsin."
- s7.help[0] uz: "Yugurayotgan tangalarga va qizil yozuvga qarang."
- s7.help[1] uz: "Massivsiz effekt holatni o'zgartirsa, aylana hech qachon tugamaydi."
- s7.help[2] uz: "Ikki ko'zgu bir-biriga qaratilsa, aks cheksiz takrorlanadi."

**S8**
- s8.ask uz: "Sayohat sekundomerini bo'laklardan yig'ing"
- s8.no.stale uz: "Oz qoldi! Bunda sekund bitta joyda qotib qoladi. Strelkali yangilashni oling: s plyus bir."
- s8.okDeps uz: "Ishladi! Lekin har sekundda taymer yangidan qo'yilyapti. Bo'sh massiv yetadi."
- s8.no.noClean uz: "Unday emas: tozalashsiz dev'da ikkita taymer ishladi va sekundlar ikkitadan sakradi."
- s8.say uz: "return ichidagi funksiyani tozalash deyishadi. React effektni bekor qilganda taymerni to'xtatadi. Shuning uchun ikki marta ishga tushsa ham, taymer bitta."
- s8.ok uz: "Juda zo'r! Sekundomer bir-bir sanayapti."

**S9**
- s9.ask uz: "Buzilgan qatorni bosing va tuzating"
- s9.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s9.ok uz: "Barakalla! Effekt to'g'ri ishlayapti."

**S10**
- s10.say[0] uz: "Endi profilingiz! Ochilganda konsolga bir marta yozsin, varaqda esa qahramon ismi va tangalari tursin va ular bilan birga o'zgarsin."
- s10.ask uz: "Ikkita useEffect yozing"
- s10.no.everyTime uz: "Oz qoldi! Ochilish yozuvi har bosishda chiqyapti."
- s10.no.stuck uz: "Hechqisi yo'q! Varaqdagi yozuv o'zgarmayapti. Massivda kerakli qutilar bormi?"
- s10.no.loop uz: "Unday emas: aylana to'xtamay ketdi. Massivni tekshiring."
- s10.ok uz: "Ajoyib! Profilingiz varaqda ham ko'rinyapti."

**E1**
- e1.say[0] uz: "Esingizdami, ikki marta ishladi, demak, buzildi degandim? Adashibman! Bu StrictMode tekshiruvi, faqat npm run dev paytida. Tayyor saytda effekt bir marta ishlaydi."
- e1.say[1] uz: "useEffect sahifa chizilgandan keyin ishlaydi. Bo'sh massiv bir marta, massivdagi qutilar o'zgarganda yana. Taymerni esa tozalash funksiyasi to'xtatadi."
- e1.say[2] uz: "Ko'pincha ochilish paytida internetdan ma'lumot so'raladi. Internetdagi ma'lumot qayerda turadi va qanday so'raladi? Keyingi darsda API nima ekanini bilamiz!"

## 4. Общее решение
1. **Загадка в S2, а не в S1** — двойка видна только после первого `useEffect`. S1 — подводка («8 раз»).
2. **«Bog'liqliklar massivi»** — один раз через «ya'ni». Дальше — «massiv».
3. **Очистка (`return () => …`)** — нужна, чтобы честно закрыть двойку StrictMode с таймером. Только на таймере, без общей теории.
4. **Мост:** Урок 26 — JSONPlaceholder в браузере, JSON глазами.
5. **По итогам раунда (`urok-25/04-metodist-otvet.md`):** `{}` вместо `[]` срабатывает один раз — ловим по предупреждению; `[seconds]` в S8 — успех с пометкой; «useEffect funksiyasi», «ko'zgu».
