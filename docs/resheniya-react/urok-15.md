Методист + редактор узбекского + программист · **Урок 15 «Условный рендеринг»** (`lessons/react/14-uslovnyj-rendering.jsx`, n: 14), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-15/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - `useState`, текст / число / `true` / `false`, `!` (Уроки 13–14);
  - из JS: `if` / `else`, сравнения, `&&` как «и».
- **Новое:**
  - `if` до `return` (ранний `return`);
  - тернарный `условие ? A : B` внутри JSX;
  - `условие && <Teg />` — «показать или ничего»;
  - ловушка `0 &&`.
- **Цели:**
  1. Внутри `{ }` в JSX — только выражения, `if` туда не пишут.
  2. Два варианта — `? :`.
  3. Показать или спрятать — `&&`.
  4. Совсем другой вид — `if` с `return` до основного JSX.
  5. Слева от `&&` — настоящее сравнение (`> 0`), не просто число.
- **Загадка:** «в фигурных скобках JSX можно написать `if`, как в JS». Разгадка — S3.
- **Дуга (10 экранов):** S1 крючок → S2 показ `if` + `return` → S3 показ `? :` → S4 поле → S5 показ `&&` → S6 предсказание → S7 найди и почини → S8 сборка «Game over» → S9 свой профиль → E1.

### Карточки
- **S1 · HOOK.**
  - Профиль с `shield` (Урок 14). Коди пишет `<p>{if (shield) { "Qalqon: bor" }}</p>`.
  - Ученик жмёт «Сохранить» — плашка Vite «Unexpected token». Загадка.
- **S2 · SHOW «if до return».**
  - Лавка: `if (coins < 50) { return <p>Tanga yetmaydi</p>; }` перед основным `return` и **после** `useState` (иначе ``Rendered fewer hooks than expected``).
  - Кнопка «Sarflash» уменьшает монеты; на 40 вид меняется целиком.
  - «Komponent ikki xil yo'l bilan qaytishi mumkin».
  - Помощь 1-2-3.
- **S3 · SHOW «? :».**
  - `<p>{shield ? "Qalqon: bor" : "Qalqon: yo'q"}</p>` — переключатель меняет текст.
  - Подсвечено: условие · `?` («agar shunday bo'lsa») · A · `:` («aks holda») · B.
  - Разгадка: «внутри скобок — выражение, `? :` и есть if-выражение».
- **S4 · GAP** (2 раунда, скрытые прогоны).
  - R1 — `{shield ¤ "bor" : "yo'q"}` → `?`. Причины:
    - `qq` — `??`: синтаксис (после `??` двоеточию места нет), плашка Vite;
    - `colon` — `:`.
  - R2 — `{¤ ? "Sotib olsa bo'ladi" : "Tanga yetmaydi"}` (меч за 50) → `coins >= 50`. Прогоны 49 / 50 / 80. Причины:

    | Ключ | Что ввёл ученик |
    |---|---|
    | `edge` | `coins > 50` |
    | `assign` | `coins = 50` |
    | `dir` | `coins <= 50` |
    | `byHand` | `true` |
    | `noCoins` | — |
- **S5 · SHOW «&&».**
  - `{coins >= 50 && <button>Qilich</button>}` — кнопка появляется и исчезает при изменении монет.
  - Правило: два вида — `? :`; «показать или ничего» — `&&`.
- **S6 · PREDICT** (3 раунда, близнецы):
  - `{false && <p>A</p>}` → ничего;
  - `{items.length && <p>Bor</p>}` при пустой сумке → **«0»** на странице;
  - `{lives > 0 ? <p>O'yin</p> : <p>Tamom</p>}` при 0 → «Tamom».
- **S7 · FIX** (3 раунда):
  - R1 — `if` в скобках;
  - R2 — `{bag.length && <p>…</p>}` — «0»;
  - R3 — `{shield ? "bor"}` без `:` → синтаксис.
- **S8 · BUILD «Game over».** Кусочки:
  - `{lives > 0`, `?`, `<Game />`, `:`, `<GameOver />`, `}`.
  - Лишние: `if`, `&&`, `lives = 0`, `else`.

  Кнопка «Jon −1»: три нажатия → экран «O'yin tugadi».
- **S9 · OWN.** Профиль ученика (Урок 14, `store.r14Profile`):
  - текст щита через `? :`;
  - значок «Boy!» через `&&` при монетах ≥ 200.

  Проверка нажатиями. Чек-лист: текст меняется · значок появляется только от 200 · нет «0» и пустых слов.
- **E1** — плашки: if + return · shart ? A : B · shart && Teg · 0 tuzog'i. Мост к `map`.

## 2. Программист
- **`rxengine`:** тернарник и `&&` — выражения `jsengine`, результат в JSX:
  - `false` / `null` — ничего;
  - `0` — «0»;
  - `""` — ничего.
- **`if` в `{ }`** — синтаксическая ошибка разбора. Текст Oxc / Babel сверить.
- **`??`** не проходим. В R1 причина без запуска.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("15-dars. Shartli ko'rsatish", 'Урок 15. Условный рендеринг', 'Lesson 15. Conditional rendering')
UI.next → L3("Massivlar va map", 'Массивы и map()', 'Arrays and map()')
```
**S1**
- s1.say[0] uz: "Salom! Qalqon bor yoki yo'qligini sahifada ko'rsatmoqchiman. JavaScript'da shart uchun if yozardik-ku. Uni jingalak qavs ichiga yozdim."
- s1.say[1] uz: "Ishonchim komil: jingalak qavs ichida JavaScript ishlaydi, demak, if ham ishlaydi. Qani, «Saqlash»ni bosing-chi."
- s1.ask uz: "«Saqlash»ni bosing"
- s1.say[2] uz: "Qizil oyna! Vite if so'zini kutmagan ekan. Unda shartni JSX'da qanday yozamiz? Bugun uch xil yo'lini ko'ramiz."
- s1.askDone uz: "Topishmoq: JSX'dagi jingalak qavs ichiga if yozsa bo'ladimi?"

**S2**
- s2.say[0] uz: "Birinchi yo'l: if'ni return so'zidan oldin yozamiz. Tanga ellikdan kam bo'lsa, komponent boshqa narsani qaytaradi: tanga yetmaydi degan yozuvni."
- s2.say[1] uz: "Sarflash tugmasini bosamiz. Qirqqa tushdi va butun do'kon o'rnida bitta yozuv qoldi. Komponent ikki xil yo'l bilan qaytishi mumkin."
- s2.help[0] uz: "return'dan oldingi if'ga va do'kon o'rnidagi yozuvga qarang."
- s2.help[1] uz: "if va return bilan komponent butunlay boshqa narsa ko'rsatadi. if va return holatlardan keyin yoziladi."
- s2.help[2] uz: "Do'kon yopiq bo'lsa, eshikda faqat «Yopiq» yozuvi turadi-ku."

**S3**
- s3.say[0] uz: "Ikkinchi yo'l jingalak qavs ichida ishlaydi. Shart, savol belgisi, keyin birinchi variant, ikki nuqta va ikkinchi variant."
- s3.say[1] uz: "Savol belgisi agar shunday bo'lsa degani, ikki nuqta esa aks holda. Qalqonni kiyamiz: bor. Yechamiz: yo'q."
- s3.say[2] uz: "Topishmoq yechildi: jingalak qavsga if yozilmaydi, chunki u yerda faqat qiymat beradigan ifoda turadi. Savol belgili shart esa aynan qiymat beradi."
- s3.help[0] uz: "Savol belgisiga va ikki nuqtaga qarang: ular ikki variantni ajratadi."
- s3.help[1] uz: "Shart true bo'lsa birinchi, false bo'lsa ikkinchi variant chiqadi."
- s3.help[2] uz: "Yomg'ir yog'sa soyabon, yog'masa ko'zoynak olasiz."

**S4**
- s4.ask[0] uz: "Qalqon yozuvi uchun belgi yetishmayapti: uni yozing"
- s4.ask[1] uz: "Qilich ellik tanga turadi. Sotib olsa bo'lishi uchun shartni yozing"
- s4.no.qq uz: "Oz qoldi! Bu boshqa belgi. Ikki variant uchun bitta savol belgisi kerak."
- s4.no.colon uz: "Hechqisi yo'q! Ikki nuqta allaqachon turibdi. Shartdan keyin boshqa belgi kerak."
- s4.no.edge uz: "Oz qoldi! Roppa-rosa ellik tanga bo'lganda ham qilich olsa bo'ladi. Tenglikni ham qo'shing."
- s4.no.assign uz: "Unday emas: bitta teng belgisi qiymat beradi. Solishtirish uchun boshqa belgi kerak."
- s4.no.dir uz: "Hechqisi yo'q! Belgi teskari bo'lib qoldi: tangasi ko'p odamga yetmaydi deyilyapti."
- s4.no.byHand uz: "Oz qoldi! Shart doim true bo'lib qoldi. Shart tangalarga qarab o'zgarishi kerak."
- s4.ok uz: "Barakalla! Qirq to'qqizda yetmaydi, ellikda esa olsa bo'ladi."

**S5**
- s5.say[0] uz: "Uchinchi yo'l, eng qisqasi: shart, ikkita va belgisi, keyin teg. Shart true bo'lsa teg chiqadi, false bo'lsa hech narsa."
- s5.say[1] uz: "Tanga ellikka yetganda qilich tugmasi paydo bo'ladi, kamaysa yo'qoladi. Qoida: ikki variant bo'lsa savol belgisi, ko'rsatish yoki yashirish bo'lsa ikkita va belgisi."
- s5.help[0] uz: "Ikkita va belgisiga va tugmaning paydo bo'lishiga qarang."
- s5.help[1] uz: "Chap tomon true bo'lsa, o'ng tomondagi teg ko'rinadi."
- s5.help[2] uz: "Eshik oldida «faqat chiptasi borlar uchun» degandek."

**S6**
- s6.ask uz: "Sahifada nima chiqadi? Variantni tanlang"
- s6.right uz: "To'ppa-to'g'ri! Shartli ko'rsatishni yaxshi tushundingiz."
- s6.r[1].why uz: "Qiziq-a? Nol ham qiymat, React uni sahifaga yozib qo'yadi. Shuning uchun chap tomonda aniq solishtirish bo'lsin: noldan katta."
- s6.no uz: "Oz qoldi! Chap tomonda nima turibdi: boolean qiymatmi yoki sonmi?"

**S7**
- s7.ask uz: "Buzilgan qatorni bosing va tuzating"
- s7.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s7.ok uz: "Barakalla! Shart endi to'g'ri ishlayapti."

**S8**
- s8.ask uz: "Jon qolsa o'yin, qolmasa «O'yin tugadi» chiqsin: bo'laklardan yig'ing"
- s8.no.ifIn uz: "Oz qoldi! if jingalak qavs ichida ishlamaydi. Savol belgili shartni oling."
- s8.no.andTwo uz: "Hechqisi yo'q! Bu yerda ikki variant bor, shuning uchun ikkita va belgisi emas, savol belgisi kerak."
- s8.no.assign uz: "Unday emas: bitta teng belgisi bilan jon nolga aylanib qoladi."
- s8.ok uz: "Juda zo'r! Uch marta jon yo'qotdik va o'yin tugadi."

**S9**
- s9.say[0] uz: "Endi o'z profilingizga shart qo'shing! Qalqon yozuvi savol belgisi bilan o'zgarsin. Tanga ikki yuzga yetsa, «Boy!» belgisi ko'rinsin."
- s9.ask uz: "Qalqon yozuvini va «Boy!» belgisini shart bilan yozing"
- s9.no.zero uz: "Oz qoldi! Sahifada nol chiqib qoldi. Chap tomonda aniq solishtirish bo'lsin."
- s9.no.always uz: "Hechqisi yo'q! Belgi doim ko'rinyapti. Shart tangaga bog'liqmi?"
- s9.ok uz: "Ajoyib! Profilingiz endi vaziyatga qarab o'zgaradi."

**E1**
- e1.say[0] uz: "Esingizdami, jingalak qavs ichiga if yozaman degandim? Adashibman! U yerda faqat qiymat beradigan ifoda turadi. Shuning uchun savol belgili shart bor."
- e1.say[1] uz: "Ikki variant uchun savol belgisi va ikki nuqta. Ko'rsatish yoki yashirish uchun ikkita va belgisi. Butunlay boshqa ko'rinish uchun if va return. Chap tomonda nol emas, aniq shart bo'lsin."
- e1.say[2] uz: "Do'konda o'nta narsa bo'lsa-chi? Har biriga tugma yozamizmi? Keyingi darsda massivdan ro'yxat yasaymiz!"

## 4. Общее решение
1. **Слова для `&&`:** «ikkita va belgisi» — как в JS-курсе («va» belgisi). `? :` — «savol belgisi va ikki nuqta».
2. **«if'ni», «return'dan»** — апостроф-аффикс по решению Урока 3.
3. **Мост:** S1 Урока 16 — массив `items` в коде и пять одинаковых строк `<li>` руками.
4. **По итогам раунда (`urok-15/04-metodist-otvet.md`):** «true / false bo'lsa» и «boolean», как в JS; «ellikka yetganda», «ikki yuzga yetsa» — как `>=`; `??` — синтаксис; `if` с `return` — после хуков.
