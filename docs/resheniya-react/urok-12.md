Методист + редактор узбекского + программист · **Урок 12 «События»** (`lessons/react/11-sobytiya.jsx`, n: 11), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-12/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - из JS: `addEventListener("click", start)` и ловушку `start()` (JS, тема 27), `console.log`;
  - компоненты и props (Уроки 5–8).
- **Новое:**
  - `onClick={buy}` — событие прямо в JSX, имя через `camelCase`;
  - обработчик — функция внутри компонента;
  - **стрелочная функция** `() => buy("qilich")` — короткая запись функции; нужна, чтобы передать значение.
- **Цели:**
  1. Повесить нажатие: `onClick={buy}`.
  2. Функцию отдают по имени, без скобок. `buy()` срабатывает сразу при показе страницы.
  3. Стрелочная функция `() => …` — «функция без имени, коротко».
  4. Аргумент передаём так: `onClick={() => buy("qalqon")}`.
- **Загадка:** «`onClick={buy()}` — вызвал, значит, сработает при нажатии». Разгадка — S4.
- **Дуга (10 экранов):** S1 крючок → S2 показ `onClick` → S3 поле → S4 показ «скобки» + разгадка → S5 предсказание → S6 показ «стрелка» → S7 поле стрелки → S8 найди и почини → S9 своя кнопка → E1.

### Карточки
- **S1 · HOOK.**
  - Кнопка «Sotib olish» (Урок 11). В `ShopButton` есть функция `buy() { console.log("Sotib olindi!"); }` и `onClick={buy()}`.
  - Ученик жмёт «Сохранить» — в консоли сразу «Sotib olindi!» дважды (StrictMode), хотя никто не нажимал. Ученик жмёт кнопку — ничего.
  - Вид двух одинаковых строк (две строки, счётчик «2» или бледная вторая) — как в живом React 19 и Chrome; сверить до сборки.
  - Загадка.
- **S2 · SHOW.**
  - `onClick={buy}` → каждое нажатие курсора — новая строка в консоли, счётчик ×2, ×3.
  - Подсвечено: `on` + `Click` с большой «C», внутри — имя функции.
  - Список «есть ещё `onMouseEnter`, `onChange`» — одной строкой.
  - Помощь 1-2-3.
- **S3 · GAP** (2 раунда).
  - R1 — `<button ¤={buy}>` → `onClick`. Причины:
    - `lower` — `onclick` → ``Invalid event handler property `onclick`. Did you mean `onClick`?``;
    - `click` — нет реакции, в консоли ``Invalid value for prop `click` on <button> tag``;
    - `ael` — `addEventListener`: «в JSX короче».
  - R2 — `onClick={¤}` → `buy`. Причины:
    - `called` — `buy()`: сообщение сразу при загрузке, при нажатии — нет;
    - `quoted` — `"buy"` → ``Expected `onClick` listener to be a function, instead got a value of `string` type.``;
    - `typo` — ``ReferenceError``.

  Проверка — курсор сам нажимает дважды, в консоли должно быть ровно 2 строки после нажатий и 0 при загрузке.
- **S4 · SHOW «Скобки».**
  - Полоса времени: «sahifa chizilyapti» → `buy()` выполняется → вернула `undefined` → `onClick` пустой.
  - Без скобок: React запомнил функцию и вызывает её при нажатии.
  - «Как в JS с `addEventListener`». Разгадка.
- **S5 · PREDICT** (3 раунда, близнецы) — что в консоли после загрузки и двух нажатий:
  - `onClick={buy}` → 2 строки;
  - `onClick={buy()}` → 2 строки сразу при загрузке (StrictMode), при нажатиях — ни одной;
  - `onclick={buy}` → 0 строк и предупреждение.
- **S6 · SHOW «Стрелка».**
  - Три кнопки: qilich, qalqon, kalit — одна функция `buy(item)` с параметром.
  - `onClick={buy("qilich")}` — опять сразу. Решение: обернуть в функцию.
  - Показ сжатия: `function () { buy("qilich"); }` → `() => buy("qilich")`. Подсвечено: `()` — «параметров нет», `=>` — «strelka», дальше — что выполнить.
  - Нажатия → «qilich sotib olindi», «qalqon sotib olindi».
- **S7 · GAP** (2 раунда).
  - R1 — `onClick={¤}` у кнопки «Qalqon» → `() => buy("qalqon")`; `() => { buy("qalqon"); }` тоже успех. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `called` | `buy("qalqon")` | сработало сразу |
    | `noParens` | `=> buy(…)` | синтаксис |
    | `gt` | `() > buy` | — |
    | `noArg` | `() => buy()` | «undefined sotib olindi» |
    | `ref` | `() => buy` | ничего: функция не вызвана |
  - R2 — кнопка «Kalit»: значение `onClick` целиком, поле `onClick={¤}` → `() => buy("kalit")`; причины те же.
- **S8 · FIX** (3 раунда):
  - R1 — `onClick={buy()}`;
  - R2 — `onClick={() => buy}`;
  - R3 — `onClick="buy"`.
- **S9 · OWN.**
  - Кнопка «Salom» (функция `hello` по имени) и кнопка «Kodi» (стрелкой с аргументом в общую функцию `greet(name)`).
  - Чек-лист: при загрузке консоль пустая · первая кнопка пишет своё · вторая передаёт имя · без вызова при загрузке.
- **E1** — плашки: onClick · nomi bilan, qavssiz · () => · argument. Мост к useState: консоль пишет «sotib olindi», а монеты на странице не меняются.

## 2. Программист
- **`rxengine`:** `onClick` и прочие `on*` в `camelCase` — обработчик на элементе iframe. Курсор `tools/mysh` нажимает. Нажатия идут в журнал «Bosishlar», как у `dom5` в JS (можно взять оттуда).
  - Предупреждения React — точный текст сверить в живом React 19.
- **`onClick={buy()}`:** `buy` выполняется во время отрисовки. React 19 при `undefined` в `onClick` молчит, ничего не вешается. Строка в консоли появляется при отрисовке. В разработке StrictMode рисует компонент дважды, поэтому строк две!
  - **Решение трёх ролей:** в уроке показываем честно 2 строки и одной фразой Коди: «React в режиме разработки рисует дважды — подробно в Уроке 25». Это заодно готовит Урок 25.
- **Стрелочная функция** — `tools/jsengine` её уже разбирает (`arrow()` в `jsengine-core.jsx`: тело-выражение и тело-блок). Добавить только случаи урока в `test/cases.mjs`.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("12-dars. Hodisalar", 'Урок 12. События', 'Lesson 12. Events')
UI.next → L3("useState: 1-qism", 'useState — часть 1', 'useState, part 1')
UI.clicks → L3("Bosishlar", 'Нажатия', 'Clicks')
```
**S1**
- s1.say[0] uz: "Do'kon tugmasi chiroyli, endi uni ishlatamiz. buy funksiyasini yozdim: u konsolga sotib olindi deb yozadi. Tugmaga onClick bilan berdim."
- s1.say[1] uz: "Menga shunday tuyuladi: funksiyani qavslar bilan chaqirdim, demak, tugma bosilganda ishlaydi. Qani, «Saqlash»ni bosing, keyin tugmani ham bosib ko'ring."
- s1.ask uz: "«Saqlash»ni bosing, keyin «Sotib olish» tugmasini bosing"
- s1.say[2] uz: "G'alati! Hech kim bosmasidan konsolda yozuv chiqdi. Tugmani bossak esa hech narsa bo'lmayapti. Nimaga shunday? Dars davomida topamiz."
- s1.askDone uz: "Topishmoq: qavsli buy tugma bosilganda ishlaydimi?"

**S2**
- s2.say[0] uz: "React'da hodisa JSX'ning o'zida yoziladi: onClick, ya'ni bosilganda degani. Click so'zi katta harf bilan boshlanadi."
- s2.say[1] uz: "Jingalak qavs ichiga funksiya nomini qavssiz yozamiz. Kuzatib turing: har bosishda konsolda yangi qator chiqyapti."
- s2.help[0] uz: "onClick atributiga va konsoldagi qatorlarga qarang."
- s2.help[1] uz: "onClick atributiga funksiya beriladi, React uni har bosishda chaqiradi."
- s2.help[2] uz: "Eshik qo'ng'irog'iga o'xshaydi: tugmani bosganingizda jiringlaydi."

**S3**
- s3.ask[0] uz: "Tugmaga bosish hodisasini bering: atribut nomini yozing"
- s3.ask[1] uz: "Endi bosilganda ishlaydigan funksiyani bering"
- s3.no.lower uz: "Oz qoldi! React'da hodisa nomidagi ikkinchi so'z katta harf bilan yoziladi. Konsol ham shuni so'rayapti."
- s3.no.click uz: "Hechqisi yo'q! Hodisa nomi on so'zi bilan boshlanadi."
- s3.no.ael uz: "Unday emas: JSX'da addEventListener kerak emas, hodisa atribut bo'lib yoziladi."
- s3.no.called uz: "Oz qoldi! Qavslar bilan funksiya darrov, sahifa chizilayotganda ishlab ketdi. Faqat nomini yozing."
- s3.no.quoted uz: "Hechqisi yo'q! Qo'shtirnoq ichida bu matn, React esa funksiyani kutyapti."
- s3.ok uz: "Barakalla! Ikki marta bosildi, konsolda ikki qator."

**S4**
- s4.say[0] uz: "Endi topishmoq. Qavslar bor joyda funksiya shu zahoti ishlaydi, React sahifani chizayotgan paytda. U hech narsa qaytarmaydi, onClick esa bo'sh qoladi."
- s4.say[1] uz: "Qavssiz nom bersak, React funksiyani eslab qoladi va faqat bosilganda chaqiradi. JavaScript darslarida addEventListener bilan ham xuddi shunday edi, esingizdami?"
- s4.say[2] uz: "Yana bir sir: hozir React yozuvni ikki marta chiqardi. Ishlab chiqish rejimida React komponentni ikki marta chizib tekshiradi. Bu haqda keyinroq batafsil gaplashamiz."
- s4.help[0] uz: "Vaqt chizig'iga qarang: qavsli funksiya chizish paytida ishladi."
- s4.help[1] uz: "Qavs funksiyani hozir ishga tushiradi. Qavssiz nom esa uni faqat bosilganda ishga tushirishni aytadi."
- s4.help[2] uz: "Do'stingizga «qo'ng'iroq qilsam, kel» deysiz. Qavs qo'ysangiz, u darrov kelib qoladi."

**S5**
- s5.ask uz: "Sahifa ochilib, tugma ikki marta bosilgandan keyin konsolda «Sotib olindi!» yozuvi necha marta chiqadi?"
- s5.right uz: "To'ppa-to'g'ri! Qavslarning sirini bilasiz."
- s5.no uz: "Oz qoldi! Funksiya nomidan keyin qavs bormi? Hodisa nomi to'g'rimi?"

**S6**
- s6.say[0] uz: "Do'konda uchta narsa bor: qilich, qalqon va kalit. buy funksiyasiga nima sotib olinganini aytish kerak. Lekin qavs bilan yozsam, yana darrov ishlab ketadi."
- s6.say[1] uz: "Yechim: chaqiruvni boshqa funksiyaga o'raymiz. JavaScript'da buni qisqa yozish mumkin: bo'sh qavs, strelka va bajariladigan ish. Bu strelkali funksiya deyiladi."
- s6.say[2] uz: "Endi har bir tugma o'z narsasini beradi. Qilichni bosdik: qilich sotib olindi. Qalqonni bosdik: qalqon sotib olindi."
- s6.help[0] uz: "Bo'sh qavsga, strelkaga va undan keyingi chaqiruvga qarang."
- s6.help[1] uz: "Strelkali funksiya bosilganda ishlaydi va ichidagi buy'ni kerakli narsa bilan chaqiradi."
- s6.help[2] uz: "Do'konda «qilichni bering» deb aniq aytgandek."

**S7**
- s7.ask[0] uz: "Qalqon tugmasiga strelkali funksiya yozing: u qalqonni sotib olsin"
- s7.ask[1] uz: "Endi kalit tugmasiga onClick qiymatini butunlay o'zingiz yozing"
- s7.no.called uz: "Oz qoldi! Funksiya sahifa ochilishi bilan ishlab ketdi. Uni strelkali funksiyaga o'rang."
- s7.no.noParens uz: "Hechqisi yo'q! Strelkadan oldin bo'sh qavslar turadi."
- s7.no.gt uz: "Unday emas: strelka teng belgisi va katta belgisidan iborat."
- s7.no.noArg uz: "Oz qoldi! buy funksiyasiga narsa nomi berilmadi, konsolda undefined chiqdi."
- s7.no.ref uz: "Hechqisi yo'q! Strelkadan keyin funksiya nomi bor, lekin u chaqirilmagan. Qavs ichida narsa nomini yozing."
- s7.ok uz: "Barakalla! Har bir tugma o'z narsasini sotib oldi."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Tugma endi to'g'ri ishlayapti."

**S9**
- s9.say[0] uz: "Endi o'z tugmalaringizni yozing! Birinchisi hello funksiyasini nomi bilan chaqirsin. Ikkinchisi greet funksiyasiga Kodi ismini strelka orqali bersin."
- s9.ask uz: "Ikkala tugmaga onClick qiymatini yozing"
- s9.no.onLoad uz: "Oz qoldi! Sahifa ochilishi bilan konsolda yozuv chiqdi. Qaysi tugmada qavs qolib ketdi?"
- s9.no.noName uz: "Hechqisi yo'q! greet funksiyasiga ism yetib kelmadi."
- s9.ok uz: "Ajoyib! Sahifa ochilganda jim, bosilganda esa har bir tugma o'z ishini qiladi."

**E1**
- e1.say[0] uz: "Esingizdami, qavsli buy bosilganda ishlaydi degandim? Adashibman! Qavs bilan funksiya shu zahoti ishlaydi. onClick atributiga esa funksiya nomini qavssiz beramiz."
- e1.say[1] uz: "Narsa nomini berish kerak bo'lsa, strelkali funksiya yozamiz: bo'sh qavs, strelka va chaqiruv."
- e1.say[2] uz: "Konsol sotib olindi deyapti, lekin sahifadagi tangalar kamaymayapti. Sahifani qanday o'zgartiramiz? Keyingi darsda useState bilan tanishamiz!"

## 4. Общее решение
1. **Двойной вывод StrictMode** — честно, одной фразой (`s4.say[2]`). Подробно — Урок 25 (решение заказчика про `useEffect`).
2. **S7 R2** — второе поле целиком (без шаблона), это шаг к S9.
3. **Мост:** S1 Урока 13 — кнопка «Sotib olish» и надпись «Tanga: 100», которая не меняется.
4. **По итогам раунда (`urok-12/04-metodist-otvet.md`):** две строки при загрузке (StrictMode), их вид — по живому React 19; S5 спрашивает про «Sotib olindi!»; функция S9 — `hello`; стрелку движок уже разбирает.
