Методист + редактор узбекского + программист · **Урок 4 «Данные в JSX»** (`lessons/react/03-dannye-v-jsx.jsx`, n: 3), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-04/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:** JSX и три его правила (Урок 3); из JS — коробки, объекты через точку, выражения.
- **Новое:** `{ }` в JSX — вставка значения; выражения в скобках; атрибут из данных `src={photo}` без кавычек.
- **Цели:**
  1. `{name}` показывает значение коробки, `name` без скобок — просто текст.
  2. В скобках любое выражение: `{coins + 10}`, `{hero.name}`.
  3. Атрибут из данных — `src={hero.photo}`, без кавычек вокруг скобок.
  4. Ловушки: `${name}` из шаблонных строк, `{hero}` целиком, `{hero.coin}` → пусто без ошибки.
- **Загадка:** «`<h2>name</h2>` покажет имя из коробки». Разгадка — S2.
- **Дуга (10 экранов):** S1 крючок → S2 показ `{ }` → S3 предсказание → S4 поле → S5 показ «объект и выражения» → S6 показ «атрибуты» → S7 сборка `img` → S8 найди и почини → S9 своя карточка → E1.

### Карточки
- **S1 · HOOK.**
  - Карточка ученика из Урока 3. Коди выносит данные в коробку `const name = "Kodi";` и пишет `<h2>name</h2>`.
  - Ученик жмёт «Сохранить» — на странице слово «name». Загадка.
- **S2 · SHOW.**
  - `<h2>{name}</h2>` → «Kodi».
  - Меняем коробку на «Robo» — карточка меняется сама.
  - Слово «jingalak qavs». Разгадка.
  - Помощь 1-2-3.
- **S3 · PREDICT** (3 раунда, близнецы):
  - `<p>{coins}</p>` при `coins = 50`;
  - `<p>coins</p>`;
  - `<p>{coins + 10}</p>`.
- **S4 · GAP** (2 раунда, скрытый прогон с другой коробкой):
  - R1 — `<h2>¤</h2>` → `{name}`;
  - R2 — `<p>Kuch: ¤</p>` → `{power}`.

  Причины:

  | Ключ | Что ввёл ученик | Что видно |
  |---|---|---|
  | `noBraces` | без скобок | на странице слово |
  | `dollar` | `${name}` | на странице «$Kodi» |
  | `quotes` | `"{name}"` | значение в кавычках |
  | `caseName` | `{Name}` | белая страница и красное ``Uncaught ReferenceError: Name is not defined`` в консоли (оверлей Vite — сверить) |
  | `byHand` | `Kodi` руками | скрытый прогон с «Robo» не совпал |
  | `cyr` | кириллица | — |
- **S5 · SHOW «Объект и выражения».**
  - `const hero = { name: "Robo", power: 75, coins: 30, photo: "/robo.png" };` (путь картинки с «/» — правило курса) → `{hero.name}`, `{hero.power * 2}`, `{hero.coins + 20}`.
  - `{hero}` целиком → ``Objects are not valid as a React child (found: object with keys {name, power, coins, photo})``.
- **S6 · SHOW «Атрибуты».**
  - `<img src={hero.photo} alt={hero.name} />` — картинка есть.
  - `src="hero.photo"` — сломанная картинка: браузер ищет файл с таким именем.
  - `src="{hero.photo}"` — тоже сломана.
- **S7 · BUILD «img из кусочков».**
  - Места: `src=` ¤, `alt=` ¤.
  - Кусочки: `{hero.photo}`, `{hero.name}`, `"hero.photo"`, `"{hero.name}"`, `{hero.Photo}`, `${hero.name}`.
  - Причина — по месту.
  - Скрытый прогон на другом герое.
- **S8 · FIX** (3 раунда):
  - R1 — `<h2>hero.name</h2>`;
  - R2 — `src="{hero.photo}"`;
  - R3 — `<p>{hero.coin}</p>`: пусто, ошибки нет. Коди: «тишина опаснее ошибки».
- **S9 · OWN «Свой герой».**
  - Поля: объект героя (имя, сила, монеты) и две строки JSX: `<h2>¤</h2>`, `<p>Tanga: ¤</p>`.
  - Чек-лист: имя из объекта · монеты из объекта · без чисел руками.
  - Скрытый прогон с другим объектом.
- **E1** — плашки: jingalak qavs · ifoda · atribut · bo'sh joy. Мост к компонентам.

## 2. Программист
- `rxengine`: в `{ }` выражение выполняет `tools/jsengine`. В JSX-тексте и в атрибуте:
  - строка и число печатаются;
  - `undefined`, `null`, `true`, `false` — ничего;
  - объект — ошибка React (как выше, ключи — в порядке объекта).
- `${name}` в тексте JSX: `$` — обычный символ, потом значение. Честно «$Kodi».
- `{Name}` — ошибка выполнения в браузере (не Vite). Показываем красную плашку ошибки выполнения и строку в консоли ``Uncaught ReferenceError: Name is not defined``.
- В S9 проверка «без чисел руками» — прогон с объектом `{ name: "Uchqun", power: 64, coins: 12 }`.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("4-dars. JSX ichida ma'lumotlar", 'Урок 4. Данные в JSX', 'Lesson 4. Data in JSX')
UI.next → L3("Komponentlar", 'Компоненты', 'Components')
```
**S1**
- s1.say[0] uz: "Kartochkamiz tayyor, lekin ism qo'lda yozilgan. Qahramon o'zgarsa, kodni qidirib yuramizmi? Ismni qutiga solib qo'ydim: name qutisi."
- s1.say[1] uz: "Sarlavhaga esa name deb yozdim. Men aniq bilaman: React qutini o'zi topadi va ichidagi ismni chiqaradi. Qani, «Saqlash»ni bosib ko'ring-chi."
- s1.ask uz: "«Saqlash»ni bosing"
- s1.say[2] uz: "Voy, sahifada name so'zining o'zi chiqdi! React buni oddiy matn deb o'yladi. Qutini qanday chaqiramiz? Hozir ko'ramiz."
- s1.askDone uz: "Topishmoq: React teg ichidagi name so'zini quti deb biladimi?"

**S2**
- s2.say[0] uz: "Qutini chaqirish uchun JSX'da jingalak qavslar bor. name so'zini ular ichiga olamiz va mana, sahifada Kodi chiqdi!"
- s2.say[1] uz: "Endi qutidagi ismni Robo qilaman. Kartochka o'zi o'zgardi! Demak, topishmoqning javobi shu: qavssiz so'z oddiy matn, jingalak qavs ichida esa quti."
- s2.help[0] uz: "Sarlavhadagi jingalak qavslarga va sahifadagi ismga qarang."
- s2.help[1] uz: "Jingalak qavs ichida JavaScript ishlaydi: React qutining qiymatini qo'yadi."
- s2.help[2] uz: "Telefondagi o'yin hisobi kabi: so'z o'sha, raqam esa o'zgarib turadi."

**S3**
- s3.ask uz: "Sahifada nima chiqadi? Variantni tanlang"
- s3.right uz: "To'ppa-to'g'ri! Jingalak qavs ichidagi ifoda hisoblanadi, natijasi sahifaga chiqadi."
- s3.no uz: "Oz qoldi! Qavs bormi, yo'qmi, shunga qarang: qavssiz so'z matn bo'lib chiqadi."

**S4**
- s4.ask[0] uz: "Sarlavhaga name qutisidagi ismni chiqaring"
- s4.ask[1] uz: "Endi kuchni power qutisidan chiqaring"
- s4.no.noBraces uz: "Oz qoldi! Qavssiz yozilgan so'z sahifaga matn bo'lib chiqdi. Qutini jingalak qavs bilan chaqiring."
- s4.no.dollar uz: "Hechqisi yo'q! Dollar belgisi teskari qo'shtirnoqli shablonda kerak edi. JSX'da u sahifaga oddiy belgi bo'lib chiqdi."
- s4.no.quotes uz: "Unday emas: qo'shtirnoqlar ham sahifaga chiqib qoldi. Faqat jingalak qavs yetarli."
- s4.no.caseName uz: "Hechqisi yo'q! Brauzer bunday qutini topmadi. Katta va kichik harfga qarang."
- s4.no.byHand uz: "Oz qoldi! Siz qiymatni qo'lda yozdingiz. Quti o'zgarsa, sahifa eski qoladi. Qutining nomini yozing."
- s4.ok uz: "Barakalla! Qutidagi qiymat sahifaga chiqdi."

**S5**
- s5.say[0] uz: "Qahramon haqida ma'lumot ko'p bo'lsa, obyekt qulay. Esingizdami, JavaScript'da nuqta bilan o'qirdik? JSX'da ham xuddi shunday: hero nuqta name."
- s5.say[1] uz: "Qavs ichida hisoblasa ham bo'ladi: kuchni ikkiga ko'paytiramiz, tangalarga yigirma qo'shamiz. Natija darrov sahifada."
- s5.say[2] uz: "Lekin obyektni butunligicha qo'ysak, React qizil oyna chiqaradi. U obyektni sahifaga chiza olmaydi, unga aniq qiymat kerak."
- s5.help[0] uz: "Nuqtadan keyingi so'zga qarang: obyektdan aynan shu qiymat olinadi."
- s5.help[1] uz: "Jingalak qavsga matn yoki son beradigan ifoda yoziladi."
- s5.help[2] uz: "Ryukzakni emas, ichidan bitta narsani olib ko'rsatgandek."

**S6**
- s6.say[0] uz: "Atributlar ham ma'lumotdan olinadi. Rasm manzilini src atributiga jingalak qavs bilan beramiz. Qo'shtirnoq kerak emas."
- s6.say[1] uz: "Qo'shtirnoq qo'ysam-chi? Rasm sindi! Brauzer hero.photo degan faylni qidirdi. Qavsni qo'shtirnoq ichiga olsam ham, xuddi shunday sinadi."
- s6.help[0] uz: "src atributiga qarang: qavs bor, qo'shtirnoq yo'q."
- s6.help[1] uz: "Qo'shtirnoq bu matn degani, jingalak qavs esa JavaScript."
- s6.help[2] uz: "Manzil o'rniga «manzil» so'zini yozib yuborgandek."

**S7**
- s7.ask uz: "Rasm tegini to'g'ri bo'laklar bilan yig'ing"
- s7.no.quoted uz: "Hechqisi yo'q! Qo'shtirnoq ichida bu oddiy matn bo'lib qoldi. Jingalak qavsli bo'lakni tanlang."
- s7.no.caseKey uz: "Oz qoldi! Obyektda bunday xususiyat yo'q, katta harfga qarang."
- s7.no.dollar uz: "Unday emas: dollar belgisi JSX atributida kerak emas."
- s7.ok uz: "Juda zo'r! Rasm ham, alt matni ham obyektdan keldi."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.r[2].say uz: "Qarang, tangalar umuman chiqmayapti, qizil oyna ham yo'q. Bunday jimlik xatodan ham xavfliroq. Obyektda coin degan xususiyat bormi?"
- s8.no.below uz: "Bu qator yaxshi ishlayapti. Boshqasini qarang."
- s8.ok uz: "Barakalla! Endi hammasi joyida."

**S9**
- s9.say[0] uz: "Endi o'z qahramoningizni yarating! Obyektga ism, kuch va tangalarni yozing, keyin kartochkaga ulardan ism va tangani chiqaring."
- s9.ask uz: "Obyektni to'ldiring va kartochkaga ism bilan tangani chiqaring"
- s9.no.byHand uz: "Oz qoldi! Kartochkada son qo'lda yozilgan. Obyekt o'zgarsa, u eskicha qoladi. Obyektdan nuqta bilan oling."
- s9.ok uz: "Ajoyib! Obyektni o'zgartirsangiz, kartochka ham o'zgaradi."

**E1**
- e1.say[0] uz: "Esingizdami, React name so'zini o'zi quti deb biladi degandim? Adashibman! Qutini jingalak qavs bilan chaqiramiz, qavssiz so'z esa oddiy matn."
- e1.say[1] uz: "Qavs ichida hisoblash mumkin, obyektdan nuqta bilan olish mumkin. Atributga ham qavs bilan beramiz, qo'shtirnoqsiz."
- e1.say[2] uz: "Endi to'rtta qahramon kerak bo'lsa-chi? Kodni to'rt marta ko'chiramizmi? Keyingi darsda o'z komponentimizni yasaymiz!"

## 4. Общее решение
1. **Порядок причин S4:**

   | Шаг | Ключ |
   |---|---|
   | 1 | `empty` |
   | 2 | `cyr` |
   | 3 | `dollar` |
   | 4 | `quotes` |
   | 5 | `noBraces` |
   | 6 | `caseName` |
   | 7 | `byHand` |
   | 8 | `other` |

   Успех — по прогону (видимый и скрытый), до причин. Так засчитываются и `{ name }`, и `{"" + name}`.
2. **R3 в S8 — без красной плашки нарочно.** Коди проговаривает тишину (реплика `s8.r[2].say`), иначе ученик решит, что всё хорошо.
3. **Мост:** S1 Урока 5 — та же карточка, но героев четыре.
4. **По итогам раунда (`urok-04/04-metodist-otvet.md`):** ключ объекта — «xususiyat»; у `hero` есть `photo`; пути картинок с «/» (иначе сломаются страницы Урока 23); `{Name}` — белая страница и консоль.
