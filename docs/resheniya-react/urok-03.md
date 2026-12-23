Методист + редактор узбекского + программист · **Урок 3 «JSX»** (`lessons/react/02-jsx.jsx`, n: 2), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-03/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - теги HTML, `class`, `img`, `input`;
  - проект `kodi-run` и `App.jsx` (Урок 2);
  - функции и `return` из JS.
- **Новое:** JSX в `return ( … )` компонента и три отличия от HTML:
  - `className`;
  - каждый тег закрыт (`<img />`);
  - один общий родитель (`<div>` или пустой тег `<>…</>`).
- **Цели:**
  1. Видеть, что теги в `return` — это и есть страница.
  2. Писать `className` вместо `class`.
  3. Закрывать одиночные теги: `<img />`, `<input />`, `<br />`.
  4. Оборачивать соседей в один родитель.
- **Загадка:** «JSX — тот же HTML, старую карточку из курса HTML вставлю как есть». Разгадка — S8 и E1: три отличия.
- **Дуга (10 экранов):** S1 крючок → S2 показ «JSX в return» → S3 предсказание → S4 показ «className» → S5 поле → S6 показ «закрытые теги» → S7 найди и почини → S8 показ «один родитель» → S9 своя карточка → E1.

### Карточки
- **S1 · HOOK.**
  - В `App.jsx` Коди вставляет свою карточку из курса HTML:
    ```
    <div class="card"> <img src="kodi.png"> <h2>Kodi</h2> </div>
    <p>Kuch: 90</p>
    ```
  - Проект — очищенный шаблон Vite: плашка «Vite namunasi tozalandi» без речи; `App.css`, `index.css` пусты; в `h1` — название ученика из Урока 2 (`store.r2Title`).
  - Ученик жмёт «Сохранить» — красная плашка Vite поверх страницы (текст про незакрытый `<img>` — первая ошибка разбора; остальное видно позже). Загадка.
  - Готово: сохранил. Журнал `hook-paste`.
- **S2 · SHOW «JSX в return».** `function App() { return ( <h1>Kodi Run</h1> ); }`
  - Строки `return` загораются, `h1` появляется в окне.
  - Слово JSX — через «ya'ni». После `return` — круглые скобки: так JSX можно писать в несколько строк.
  - Помощь 1-2-3.
- **S3 · PREDICT** (3 раунда, близнецы). Что будет на странице?
  - R1 — `<h1>` + `<p>` внутри `<div>`;
  - R2 — `<ul>` с тремя `<li>`;
  - R3 — `<button>Boshlash</button>`.

  Варианты — мини-страницы.
- **S4 · SHOW «className».**
  - `<h1 class="title">` — стиль работает, но в консоли React: ``Invalid DOM property `class`. Did you mean `className`?``
  - Меняем на `className` — предупреждение уходит.
  - Почему: `class` — служебное слово JavaScript (в JS-курсе его не было — одной фразой).
- **S5 · GAP** (2 раунда).
  - R1 — `<div ¤="card">`;
  - R2 — `<p ¤="power">Kuch: 90</p>`.

  Успех — `className`. Причины:
  - `class` — предупреждение;
  - `classname` / `ClassName` — своё предупреждение React;
  - `hyphen` — `class-name` (React, скорее всего, молчит — причина без ссылки на консоль);
  - `quotes` — значение вписано в поле;
  - `cyr`.
- **S6 · SHOW «Закрытые теги».**
  - `<img src="kodi.png">` → плашка ``Expected corresponding JSX closing tag for <img>``.
  - Ставим ` />` — картинка появилась. Так же `<input />`, `<br />`.
- **S7 · FIX** (3 раунда: нажать строку с красной плашкой или жёлтой строкой консоли → выбрать исправление из 3).
  - R1 — `<img src="robo.png">`;
  - R2 — `<input type="text">`;
  - R3 — `class="hero"`: плашки нет, только жёлтая строка в консоли; у раунда своя цель `s7.ask3`.

  Нажатие строки ниже сломанной — `below`.
- **S8 · SHOW «Один родитель».**
  - `return ( <h1>…</h1> <p>…</p> );` → ``Adjacent JSX elements must be wrapped in an enclosing tag. Did you want a JSX fragment <>...</>?``
  - Оборачиваем в `<div>` — работает. Ещё лучше пустой тег `<>…</>`: лишнего `div` на странице нет — показать в Elements.
  - Разгадка звучит здесь.
- **S9 · OWN «Карточка героя».** Карточка с тремя полями:
  - имя в `<h2>`;
  - сила в `<p>`;
  - значение `className`.

  Чек-лист: есть `className` · картинка закрыта (дана) · всё внутри одного `div` · имя и сила видны. Если по ошибке вписаны теги — причины `tags`.
- **E1** — разгадка. Плашки: JSX · className · /> · bitta ota teg. Мост.

## 2. Программист
- **С этого урока — движок `tools/rxengine/`:** разбор JSX → дерево → настоящий React в iframe, ошибки разбора — плашкой Vite (`ViteOverlay`).
  - Тексты ошибок сверить с живым Vite и `@vitejs/plugin-react` на день сборки: Babel и Oxc пишут чуть по-разному. Брать дословно то, что выдаёт текущий шаблон `create-vite`.
- **Предупреждения React** — в консоли DevTools жёлтым или красным, как в Chrome. ``Invalid DOM property `class`…`` настоящее. При `class` React 19 атрибут всё же ставит, поэтому стиль работает. Честно так и показываем.
- **Ловушка `return` + перенос строки без скобки:** функция вернёт `undefined`, страница пустая. В этом уроке не трогаем, только скобки в образце. Если ученик в S9 сотрёт скобку — причина `returnParen`.
- **Пустой тег `<>`** — в Elements не появляется. Проверка — по дереву DOM iframe.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("3-dars. JSX", 'Урок 3. JSX', 'Lesson 3. JSX')
UI.next → L3("JSX ichida ma'lumotlar", 'Данные в JSX', 'Data in JSX')
```
**S1**
- s1.say[0] uz: "Yana ko'rishdik! Loyihamiz ishlayapti, endi unga qahramon kartochkasini qo'shaman. HTML kursida yaxshi kartochka yasagandim, uni App.jsx ichiga ko'chirib qo'ydim."
- s1.say[1] uz: "Ishonchim komil: JSX bu o'sha HTML, demak, eski kodim o'zgarishsiz ishlaydi. Qani, «Saqlash»ni bosing-chi, men haqmanmi?"
- s1.ask uz: "«Saqlash»ni bosing"
- s1.say[2] uz: "Voy, qizil oyna chiqdi! Demak, JSX bilan HTML o'rtasida farq bor ekan. Qanaqa farq? Dars davomida bittalab topamiz."
- s1.askDone uz: "Topishmoq: JSX va HTML bir xilmi?"

**S2**
- s2.say[0] uz: "Komponent bu funksiya, u sahifaga nima chiqishini qaytaradi. return so'zidan keyingi teglarga qarang."
- s2.say[1] uz: "Mana shu JSX, ya'ni JavaScript ichida yozilgan teglar degani. React ularni o'qib, sahifaga chizadi."
- s2.say[2] uz: "return so'zidan keyin dumaloq qavs ochamiz, shunda JSX'ni bir necha qatorga yozsa bo'ladi."
- s2.help[0] uz: "return ichidagi teglarga va brauzerga qarang: ular bir xil."
- s2.help[1] uz: "Funksiya qaytargan JSX sahifaga aylanadi."
- s2.help[2] uz: "Xuddi chizmaga o'xshaydi: chizmani berasiz, React esa uyni quradi."

**S3**
- s3.ask uz: "Bu JSX sahifada nima chiqaradi? Variantni tanlang"
- s3.right uz: "To'ppa-to'g'ri! JSX'dagi teglar sahifada xuddi shunday chiqadi."
- s3.no uz: "Oz qoldi! Teglarni tepadan pastga o'qing: har biri sahifada o'z joyida chiqadi."

**S4**
- s4.say[0] uz: "Birinchi farq: class. Sarlavhaga class yozdim. Rangi chiqdi, lekin konsolga qarang: React ogohlantiryapti."
- s4.say[1] uz: "Gap shundaki, class so'zi JavaScript'ning o'ziga band. Shuning uchun JSX'da className deb yozamiz. Mana, ogohlantirish yo'qoldi."
- s4.help[0] uz: "Konsoldagi sariq yozuvga qarang: u className'ni so'rayapti."
- s4.help[1] uz: "JSX'da class nomi className atributiga yoziladi."
- s4.help[2] uz: "Telegram'da username band bo'lsa, boshqasini tanlaysiz-ku. Bu ham shunday."

**S5**
- s5.ask[0] uz: "Kartochkaga card degan class bering: atribut nomini yozing"
- s5.ask[1] uz: "Abzasga ham class bering"
- s5.no.class uz: "Oz qoldi! Bu HTML'dagi nom. JSX'da boshqacha yoziladi, konsol ham shuni aytyapti."
- s5.no.caseWrong uz: "Hechqisi yo'q! Katta va kichik harfga qarang: N harfi katta bo'ladi."
- s5.no.hyphen uz: "Oz qoldi! Chiziqcha kerak emas: ikki so'z qo'shib yoziladi, N harfi katta."
- s5.no.quotes uz: "Unday emas: maydonga faqat atribut nomini yozing, qiymati allaqachon turibdi."
- s5.ok uz: "Barakalla! Konsol jim, stil joyida."

**S6**
- s6.say[0] uz: "Ikkinchi farq: yopilmagan teglar. HTML'da img tegini yopmasdan yozsa ham bo'lardi. JSX esa uning yopilishini kutdi va qizil oyna chiqdi."
- s6.say[1] uz: "Yechimi oddiy: teg oxiriga qiya chiziq qo'yamiz. Mana, rasm chiqdi. input va br teglari ham xuddi shunday yopiladi."
- s6.help[0] uz: "Qizil yozuvdagi img so'ziga qarang: JSX uning yopilishini kutyapti."
- s6.help[1] uz: "JSX'da har bir teg yopiladi. HTML'da yopuvchi tegi bo'lmagan img, input va br qiya chiziq bilan tugaydi."
- s6.help[2] uz: "Eshikni ochdingizmi, yoping. JSX bunga qattiq qaraydi."

**S7**
- s7.ask uz: "Qizil oyna yoki ogohlantirish beradigan qatorni bosing, keyin to'g'ri variantni tanlang"
- s7.ask3 uz: "Konsolda sariq yozuv bor. Qaysi qator?"
- s7.no.below uz: "Bu qator yaxshi. Undan tepadagi qatorlarga qarang."
- s7.no.fix uz: "Hechqisi yo'q! Bu variant ham JSX qoidasiga to'g'ri kelmaydi. Teg yopilganmi, atribut nomi qanaqa?"
- s7.ok uz: "Juda zo'r! Qizil oyna yo'qoldi."

**S8**
- s8.say[0] uz: "Uchinchi farq: sarlavha va abzasni yonma-yon qaytardim. Yana qizil oyna! Funksiya bitta narsa qaytaradi-ku."
- s8.say[1] uz: "Ikkalasini bitta div ichiga o'raymiz va ishladi. Yana yaxshi yo'li bor: bo'sh teg. U sahifada ko'rinmaydi, faqat o'rab turadi."
- s8.say[2] uz: "Topishmoq yechildi! JSX HTML'ga juda o'xshaydi, lekin uchta qoidasi bor: className, yopilgan teglar va bitta ota teg."
- s8.help[0] uz: "Qizil yozuvga qarang: u qo'shni teglarni o'rashni so'rayapti."
- s8.help[1] uz: "return bitta narsa qaytaradi, shuning uchun hamma teglar bitta ota teg ichida turadi."
- s8.help[2] uz: "Do'konda bir nechta narsani bitta xaltaga solib berishadi-ku."

**S9**
- s9.say[0] uz: "Endi o'z qahramoningiz kartochkasini yasang! Ismini va kuchini yozing, kartochkaga class bering."
- s9.ask uz: "Kartochkani to'ldiring: ism, kuch va class"
- s9.no.tags uz: "Oz qoldi! Teglar tayyor turibdi, maydonlarga faqat matn yozing."
- s9.no.returnParen uz: "Hechqisi yo'q! return so'zidan keyingi qavs o'chib ketibdi. Uni qaytaring."
- s9.ok uz: "Ajoyib! Kartochka tayyor, qizil oyna yo'q, konsol jim."

**E1**
- e1.say[0] uz: "Esingizdami, eski HTML kodim o'zgarishsiz ishlaydi degandim? Adashibman! JSX'ning uchta qoidasi bor."
- e1.say[1] uz: "class o'rniga className yozamiz. Har bir tegni yopamiz. Hamma teglarni bitta ota teg ichiga o'raymiz."
- e1.say[2] uz: "Hozircha kartochkadagi ism qo'lda yozilgan. Agar ism qutida tursa-chi? Keyingi darsda JSX ichiga ma'lumot qo'yamiz!"

## 4. Общее решение
1. **Апостроф-аффикс:** «JSX'da», «JSX'ni», «HTML'da», «className'ni» допустимы. Это не пробел и не склейка, так пишут в узбекских текстах про технологии.
   Решение: в этом курсе английское имя + `'` + аффикс разрешено для JSX, HTML, CSS, React и имён атрибутов (`tekshir.mjs` их не ругает). Формы «HTML ga», «useStateni» — нельзя.
2. **«return so'zidan keyin»** — не «return dan» (S2, S9).
3. **Порядок причин в S5:**

   | Ключ | Условие |
   |---|---|
   | `empty` | — |
   | `cyr` | — |
   | `quotes` | в поле есть `=` или `"` |
   | `class` | — |
   | `caseWrong` | — |
   | `other` | — |

   Успех — точное `className`.
4. **Мост:** S1 Урока 4 начинается с карточки ученика из S9 (`store.r3Card`), запасная — Kodi, 90.
5. **По итогам раунда (`urok-03/04-metodist-otvet.md`):** «class» вместо «klass», как в CSS и Bootstrap; «yopuvchi tegi bo'lmagan» вместо «yolg'iz teg»; очищенный шаблон Vite; S7 R3 — предупреждение, не плашка; причина `hyphen`.
