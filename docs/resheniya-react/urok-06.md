Методист + редактор узбекского + программист · **Урок 6 «Import и export»** (`lessons/react/05-import-export.jsx`, n: 5), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-06/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:** компоненты `HeroCard`, `Header` (Урок 5); папки проекта (Урок 2).
- **Новое:**
  - файл на компонент `src/components/HeroCard.jsx`;
  - `export default HeroCard`;
  - `import HeroCard from "./components/HeroCard"`;
  - именованный `export function Header` → `import { Header } from …`.
- **Цели:**
  1. Компонент живёт в своём файле — `App` короткий.
  2. Файл отдаёт компонент: `export default`.
  3. `App` берёт его: `import Имя from "./путь"`. Путь начинается с `./`, `.jsx` можно не писать.
  4. Без `import` компонента в `App` нет, даже если файл рядом.
  5. Именованный экспорт берут в фигурных скобках по точному имени. Это пригодится для `react-icons` и `react-router`.
- **Загадка:** «файл в той же папке — React его сам найдёт». Разгадка — S2.
- **Дуга (10 экранов):** S1 крючок → S2 показ export/import → S3 поле → S4 предсказание → S5 показ «в скобках» → S6 со скобками или без → S7 найди и почини → S8 порядок шагов → S9 свой файл → E1.

### Карточки
- **S1 · HOOK.**
  - В проводнике Коди создаёт `src/components/HeroCard.jsx` и переносит туда функцию. В `App` осталось `<HeroCard />`.
  - Ученик жмёт «Сохранить» → белая страница, в консоли ``Uncaught ReferenceError: HeroCard is not defined``.
  - Загадка.
- **S2 · SHOW.**
  - В `HeroCard.jsx` внизу строка `export default HeroCard;` — «файл отдаёт».
  - В `App.jsx` сверху строка `import HeroCard from "./components/HeroCard";` — «App берёт».
  - Карточка вернулась. Путь читается по частям: `./` — «эта папка», `components` — «папка», `HeroCard` — «файл».
  - Разгадка. Помощь 1-2-3.
- **S3 · GAP** (2 раунда).
  - R1 — `export default ¤;`. Причины: `lower`, `call` (`HeroCard()`), `noName`.
  - R2 — `import HeroCard from "¤";`. Успех — `./components/HeroCard`, `.jsx` в конце тоже успех. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `noDot` | без `./` | Vite: ``Failed to resolve import "components/HeroCard" from "src/App.jsx". Does the file exist?`` |
    | `folder` | без `components/` | то же |
    | `case` | `herocard` | страница **работает** (Windows и Mac не различают регистр), но ввод не засчитывается: на сервере Vercel (Linux) путь не найдётся — Урок 29 |
    | `noQuotes` | без кавычек | — |
- **S4 · PREDICT** (3 раунда):
  - R1 — нет `export default`: что будет?
  - R2 — `import Kartochka from "./components/HeroCard"` + `<Kartochka />`. **Работает**: имя при default можно выбрать любое.
  - R3 — путь `./component/HeroCard`: плашка Vite.
- **S5 · SHOW «В фигурных скобках».**
  - `Header.jsx`: `export function Header() {…}`, в `App`: `import { Header } from "./components/Header";`. Работает.
  - Без скобок → ``The requested module '/src/components/Header.jsx' does not provide an export named 'default'``.
  - Правило: default — без скобок, любое имя; именованный — в скобках, точное имя. Коди: «скоро так будем брать иконки и страницы».
- **S6 · SORT** (4 строки → «со скобками» / «без скобок»):
  - `HeroCard` (default) — без;
  - `Header` (named) — со;
  - `Footer` (default) — без;
  - `Logo` (named) — со.

  Под каждой — строка `export …` из её файла.
- **S7 · FIX** (3 раунда):
  - R1 — нет `export default` в `Footer.jsx`;
  - R2 — `import Footer from "components/Footer"`;
  - R3 — `import Header from "./components/Header"` при именованном экспорте.

  Нажать файл и строку, потом выбрать исправление.
- **S8 · ORDER «Перенеси Footer».** Шаги в порядке:
  1. создать файл `Footer.jsx`;
  2. перенести функцию;
  3. `export default Footer;`;
  4. `import Footer from "./components/Footer";` в `App`;
  `<Footer />` в `App` уже стоит — подпись под заданием, не шаг.

  Промах — причина шага, на 4-м шаг встаёт сам.
- **S9 · OWN.**
  - Компонент ученика из Урока 5 (`store.r5Comp`, запасной `Badge`) переезжает в свой файл.
  - Ученик пишет: имя файла, строку `export default …`, строку `import … from "./components/…"`.
  - Чек-лист: файл назван как компонент · export есть · путь с `./components/` · компонент на странице.
- **E1** — плашки: bitta fayl · export default · import · `{ }` nomli. Мост к props.

## 2. Программист
- **`rxengine`:** проект — набор файлов. Разрешение импорта как у Vite: относительный путь, `.jsx` / `.js` подставляются.
  - Нет файла — overlay Vite с текстом выше: путь файла в `from "src/App.jsx"` — от корня проекта.
  - Нет экспорта — ошибка модуля в консоли, страница белая.
  - Сверить точные тексты с Chrome и Vite.
- **Регистр букв в пути:** настоящий Vite на Windows может найти `herocard.jsx` (файловая система без регистра), но сборка на Vercel (Linux) упадёт. Причина `case` честно говорит: «на компьютере может сработать, в интернете — нет». Полезно к Уроку 29.
- **Проводник VS Code:** «New File» в папке `components`, вкладки открытых файлов. Переключение файлов — нажатием на вкладку.
- **`export default function HeroCard()`** (в одну строку) — одной фразой в S5 как «тоже можно». В шаблоне курса — отдельной строкой внизу, так виднее.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("6-dars. Import va export", 'Урок 6. Import и export', 'Lesson 6. Import and export')
UI.next → L3("Props: asoslari", 'Props: основы', 'Props: the basics')
UI.withBraces → L3("Qavs bilan", 'Со скобками', 'With braces')
UI.noBraces → L3("Qavssiz", 'Без скобок', 'Without braces')
```
**S1**
- s1.say[0] uz: "App.jsx fayli juda uzun bo'lib ketdi. Shuning uchun HeroCard komponentini alohida faylga ko'chirdim: components papkasidagi HeroCard.jsx."
- s1.say[1] uz: "Menga shunday tuyuladi: fayl shu loyihada turibdi-ku, React uni o'zi topadi. Qani, «Saqlash»ni bosib ko'ring-chi."
- s1.ask uz: "«Saqlash»ni bosing"
- s1.say[2] uz: "Voy, sahifa oppoq! Konsol yozyapti: HeroCard topilmadi. Fayl yonida tursa ham, React uni ko'rmas ekan. Nimaga? Hozir bilib olamiz."
- s1.askDone uz: "Topishmoq: React boshqa fayldagi komponentni o'zi topadimi?"

**S2**
- s2.say[0] uz: "Har bir fayl o'z dunyosida yashaydi. Komponentni boshqa faylga berish uchun fayl oxirida export default deb yozamiz, ya'ni shu komponentni tashqariga beraman degani."
- s2.say[1] uz: "App esa uni olishi kerak. Tepada import qatori: HeroCard'ni components papkasidagi HeroCard faylidan olamiz. Nuqta va qiya chiziq bu shu papkadan boshlab qidiriladi degani."
- s2.say[2] uz: "Mana, kartochka qaytdi! Topishmoqning javobi: React o'zi qidirmaydi. Bir fayl beradi, ikkinchisi oladi."
- s2.help[0] uz: "HeroCard faylining pastiga va App faylining tepasiga qarang."
- s2.help[1] uz: "export beradi, import oladi. Ikkalasi bo'lmasa, komponent ko'rinmaydi."
- s2.help[2] uz: "Sinfdoshingizga kitob bergandek: siz uzatasiz, u qo'liga oladi."

**S3**
- s3.ask[0] uz: "HeroCard faylida komponentni tashqariga bering: nomini yozing"
- s3.ask[1] uz: "Endi App faylida HeroCard faylining yo'lini yozing"
- s3.no.lower uz: "Oz qoldi! Komponent nomi katta harf bilan, xuddi funksiyadagidek."
- s3.no.call uz: "Hechqisi yo'q! Bu yerda komponentni chaqirmaymiz, faqat nomini beramiz. Qavslar kerak emas."
- s3.no.noDot uz: "Unday emas: yo'l nuqta va qiya chiziq bilan boshlanadi. Shunda Vite faylni shu papkadan qidiradi."
- s3.no.folder uz: "Oz qoldi! Fayl components papkasida turibdi. Yo'lga papka nomini ham yozing."
- s3.no.case uz: "Hechqisi yo'q! Kompyuteringizda ishladi, lekin fayl nomi HeroCard. Internetdagi serverda bunday yo'l topilmay qoladi, harflar aynan bir xil bo'lsin."
- s3.ok uz: "Barakalla! Fayl berdi, App oldi, kartochka joyida."

**S4**
- s4.ask uz: "Nima bo'ladi? Variantni tanlang"
- s4.right uz: "To'ppa-to'g'ri! Import qoidasini yaxshi tushundingiz."
- s4.r[1].why uz: "Qiziq-a? export default bilan berilgan komponentni istalgan nom bilan olsa bo'ladi."
- s4.no uz: "Oz qoldi! export qatori bormi, yo'l to'g'rimi, shularga qarang."

**S5**
- s5.say[0] uz: "Komponentni boshqacha ham berish mumkin: funksiya oldiga export so'zini yozamiz. Bu nomli eksport deyiladi."
- s5.say[1] uz: "Uni olishda esa nom jingalak qavs ichida yoziladi va aynan o'sha nom bo'lishi kerak. Qavssiz yozsam, brauzer default eksportni qidiradi va topa olmaydi."
- s5.say[2] uz: "Bu qoidani eslab qoling: tez orada ikonkalarni ham, sahifalarni ham shunday olamiz."
- s5.help[0] uz: "export qatoriga va import qatoridagi jingalak qavslarga qarang."
- s5.help[1] uz: "default eksport qavssiz olinadi, nomli eksport esa qavs ichida, aynan o'z nomi bilan."
- s5.help[2] uz: "Do'kondan nomi bilan aniq narsani so'ragandek."

**S6**
- s6.ask uz: "Har bir import qatori qavs bilan yoziladimi yoki qavssiz? Fayldagi export qatoriga qarang"
- s6.no.named uz: "Hechqisi yo'q! Bu faylda funksiya oldida export turibdi, demak, nomli eksport. U qavs bilan olinadi."
- s6.no.def uz: "Oz qoldi! Bu faylda export default bor. Uni qavssiz olamiz."
- s6.ok uz: "Juda zo'r! Endi qaysi import qanday yozilishini bilasiz."

**S7**
- s7.ask uz: "Buzilgan faylni va qatorni toping, keyin tuzating"
- s7.no.below uz: "Bu qator yaxshi. Xabardagi fayl nomiga qarang."
- s7.ok uz: "Barakalla! Sahifa yana ishlayapti."

**S8**
- s8.ask uz: "Footer komponentini o'z fayliga ko'chirish qadamlarini tartib bilan bosing"
- s8.no.importFirst uz: "Oz qoldi! Hali fayl ham, export ham yo'q. App nimani olsin?"
- s8.no.exportFirst uz: "Hechqisi yo'q! Oldin fayl va funksiya bo'lishi kerak, keyin uni tashqariga beramiz."
- s8.ok uz: "Barakalla! Footer endi o'z uyida yashaydi."

**S9**
- s9.say[0] uz: "Endi o'z komponentingizni ko'chiring! Unga fayl yarating, export qiling va App ichiga import qiling."
- s9.ask uz: "Fayl nomini, export qatorini va import qatorini yozing"
- s9.no.fileName uz: "Oz qoldi! Fayl nomi komponent nomi bilan bir xil bo'lsa, topish oson."
- s9.no.noExport uz: "Hechqisi yo'q! Fayl komponentni hali tashqariga bermayapti."
- s9.no.path uz: "Unday emas: yo'lni tekshiring. Nuqta, qiya chiziq, papka va fayl nomi."
- s9.ok uz: "Ajoyib! Komponentingiz o'z faylida, App esa uni olib ishlatyapti."

**E1**
- e1.say[0] uz: "Esingizdami, React yonidagi faylni o'zi topadi degandim? Adashibman! Fayl komponentni export bilan beradi, App esa import bilan oladi."
- e1.say[1] uz: "export default qavssiz olinadi va nomini o'zimiz tanlaymiz. Nomli eksport esa jingalak qavs ichida, aynan o'z nomi bilan olinadi."
- e1.say[2] uz: "Hozircha har bir kartochkada yana bir xil Kodi. Har biriga o'z ismini qanday beramiz? Keyingi darsda props bilan tanishamiz!"

## 4. Общее решение
1. **«Nomli eksport»** — термин для named export, «default eksport» оставляем как есть: так пишут в узбекских статьях. «eksport» — узбекское написание, аффиксы клеим свободно. `export` в коде — по-английски.
2. **R2 в S4 нарочно «странный»** (имя по выбору). Ответ «работает» засчитывается, остальные — разбор `s4.r[1].why`.
3. **Порядок причин S3 R2:** `empty` → `cyr` → `noQuotes` → `noDot` → `folder` → `case` → `other`; успех — по разрешению пути.
4. **Мост:** S1 Урока 7 — четыре одинаковые карточки «Kodi» из Урока 5, уже с `import`.
5. **По итогам раунда (`urok-06/04-metodist-otvet.md`):** регистр в пути — страница работает, ввод не засчитан, причина про сервер (мост к Уроку 29); S8 — четыре шага; речь Коди без «ты»-повелительных.
