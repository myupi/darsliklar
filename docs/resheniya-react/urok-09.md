Методист + редактор узбекского + программист · **Урок 9 «React Icons и npm»** (`lessons/react/08-react-icons-npm.jsx`, n: 8), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-09/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - npm как «магазин» и `node_modules` (Урок 2);
  - именованный `import { … } from` (Урок 6);
  - props (Уроки 7–8).
- **Новое:**
  - `npm install react-icons` во втором терминале;
  - строка в `package.json`;
  - поиск иконки на сайте react-icons «как на видео»;
  - путь по приставке: `Fa…` → `react-icons/fa`, `Gi…` → `react-icons/gi`;
  - иконка — компонент с props `size`, `color`.
- **Цели:**
  1. Брать готовое из npm, а не писать самому.
  2. Ставить пакет, пока сайт работает: второй терминал «+».
  3. Найти иконку на сайте и узнать её имя.
  4. Подключить: `import { FaStar } from "react-icons/fa"` и `<FaStar />`.
  5. Иконка — компонент: размер и цвет через props.
- **Загадка:** «поставлю пакет — иконки сами появятся на сайте». Разгадка — S5: пакет лежит в `node_modules`, на страницу его зовут `import` и тег.
- **Дуга (10 экранов):** S1 крючок → S2 показ «сайт react-icons» → S3 установка → S4 показ «package.json» → S5 показ «import и тег» → S6 поле → S7 предсказание → S8 найди и почини → S9 своя иконка → E1.

### Карточки
- **S1 · HOOK.**
  - Кнопки лавки без иконок. Коди хочет звёздочку и вставляет код SVG звезды: 12 строк с `path d="M12 2l3.09…"`.
  - Ученик листает. Коди: «каждую так рисовать?» Есть npm.
  - Загадка.
- **S2 · SHOW «как на видео».**
  - Google → `react-icons` → сайт react-icons.github.io/react-icons.
  - Раздел «Installation»: строка `npm install react-icons`.
  - Поиск «star» → сетка иконок → нажатие FaStar → всплывашка «Copied FaStar».
  - Над сеткой набора Font Awesome — строка `import { IconName } from "react-icons/fa";`. Коди: «приставка Fa — набор fa».
  - Курсор `tools/mysh`. Помощь 1-2-3.
- **S3 · ACTION «Установка».**
  - Терминал занят: идут логи `npm run dev`. Ученик нажимает «+» — новый терминал в папке `kodi-run`.
  - Пишет `npm install react-icons`. Ответ — `added 1 package, and audited … packages`.
  - Причины:
    - `busy` — пишет в занятый терминал: ничего не происходит;
    - `typo` — `react-icns` → ``npm error 404 Not Found - GET https://registry.npmjs.org/react-icns - Not found``;
    - `noInstall` — `npm react-icons`.

    `npm i react-icons` засчитывается.
- **S4 · SHOW «Что изменилось».**
  - `package.json`: в `dependencies` новая строка `"react-icons": "^5.x.x"` горит.
  - В проводнике `node_modules/react-icons` (серая).
  - Коди: npm записал пакет в список — по нему `npm install` восстановит всё на другом компьютере (мост к Уроку 29).
  - Опечатку в названии пакета не исправлять наугад: в npm может быть чужой пакет с похожим именем. Имя — с сайта.
- **S5 · SHOW «import и тег».**
  - Звёздочки на кнопках всё ещё нет — разгадка.
  - В `ShopButton.jsx` сверху `import { FaStar } from "react-icons/fa";`, в кнопке `<FaStar />` — звезда появилась.
  - Затем `<FaStar size={20} color="gold" />`. Иконка — тот же компонент, у неё свои props.
- **S6 · GAP** (2 раунда).
  - R1 — `import { ¤ } from "react-icons/fa";` → `FaStar`.
  - R2 — для меча `GiBroadsword`: `import { GiBroadsword } from "react-icons/¤";` → `gi`.
  - Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `prefix` | `fa` для `Gi…` | ``The requested module … does not provide an export named 'GiBroadsword'`` |
    | `case` | `fastar` (R1, R2) | — |
    | `fullPath` | весь путь в R2 | своя причина |

    `noBraces` здесь недостижима (поле внутри `{ }`) — она в S8 R2.
- **S7 · PREDICT** (3 раунда, близнецы):
  - `import` без `npm install` → плашка Vite ``Failed to resolve import "react-icons/fa"``;
  - `<FaStar size={40} />` → большая звезда;
  - `<faStar />` → ничего + предупреждение о теге.
- **S8 · FIX** (3 раунда):
  - R1 — `from "react-icon/fa"`;
  - R2 — `import FaStar from "react-icons/fa"` без скобок;
  - R3 — `<FaStar size="big" />`: размер не понят, в консоли ``Error: <svg> attribute height: Expected length, "big".``
- **S9 · OWN.**
  - Ученик выбирает иконку из четырёх: звезда, монета, меч, щит — у каждой видно имя.
  - Пишет строку `import` и тег с `size` и `color` в своей кнопке.
  - Чек-лист: путь по приставке · имя в скобках · иконка видна · размер задан (`size="40"` работает — успех с пометкой `sizeText`).
- **E1** — плашки: npm install · package.json · import { Icon } · size / color. Мост к CSS.

## 2. Программист
- **Пакет `react-icons` в симуляторе** — маленькая копия: набор нужных иконок (FaStar, FaCoins, GiBroadsword, GiCheckedShield и ещё 6–8 для S2 и S9) как компоненты SVG с `size` и `color`.
  - Имена сверить с сайтом react-icons на день сборки: «Gi» — Game Icons, путь `react-icons/gi`.
  - Без `npm install` модуль не разрешается.
- **Терминал:**
  - «+» открывает второй Git Bash в той же папке, первый продолжает `npm run dev`;
  - после установки Vite в первом терминале печатает `✨ new dependencies optimized: react-icons/fa` и страница перезагружается — показываем, это правда.
- **Сайт react-icons** — похожая копия в окне Chrome:
  - поиск;
  - сетка иконок по наборам;
  - «Copied!» по нажатию;
  - блок Installation.
- **Факт:** `--save` в старых инструкциях больше не нужен. Не показываем — на сайте может стоять, Коди не читает его вслух.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("9-dars. React Icons va npm", 'Урок 9. React Icons и npm', 'Lesson 9. React Icons and npm')
UI.next → L3("React'da CSS", 'CSS в React', 'CSS in React')
UI.copied → L3("Nusxalandi", 'Скопировано', 'Copied')
```
**S1**
- s1.say[0] uz: "Salom! Do'kon tugmalariga yulduzcha ikonkasini qo'shmoqchiman. Mana, bitta yulduzchaning kodi. O'n ikki qator, hammasi qandaydir raqamlar!"
- s1.ask uz: "Yulduzcha kodini oxirigacha ko'rib chiqing"
- s1.say[1] uz: "Har bir ikonkani shunday chizamizmi? Yo'q! Esingizdami, npm do'koni bor edi. U yerda tayyor ikonkalar to'plami turibdi: React Icons."
- s1.say[2] uz: "Ishonchim komil: paketni o'rnatsam, ikonkalar saytimizda o'zi paydo bo'ladi. Rostdanmi? Dars davomida ko'ramiz."
- s1.askDone uz: "Topishmoq: paket o'rnatilsa, ikonkalar sahifaga o'zi chiqadimi?"

**S2**
- s2.say[0] uz: "Google'da react icons deb qidiramiz va kutubxona saytiga kiramiz. Tepada o'rnatish buyrug'i yozilgan: npm install react-icons."
- s2.say[1] uz: "Qidiruvga star deb yozamiz. Mana, yuzlab yulduzchalar! Bittasini bosamiz va sayt uning nomini nusxaladi: FaStar."
- s2.say[2] uz: "Nomning boshiga qarang: Fa. Bu ikonkalar to'plami. Tepada yozilibdi: bu to'plamdan react-icons qiya chiziq fa orqali olinadi."
- s2.help[0] uz: "Qidiruvga, ikonka nomiga va to'plamning import qatoriga qarang."
- s2.help[1] uz: "Ikonka nomining boshi to'plamni bildiradi. import yo'li ham shu to'plam bilan tugaydi."
- s2.help[2] uz: "Kutubxonada kitob qidirgandek: oldin javon, keyin kitob nomi."

**S3**
- s3.say[0] uz: "Birinchi terminal band: u saytni ishlatyapti, uni to'xtatmaymiz. Plyus tugmasini bosib, yangi terminal ochamiz."
- s3.ask uz: "Yangi terminal oching va react-icons paketini o'rnating"
- s3.no.busy uz: "Hechqisi yo'q! Bu terminal saytni ishlatish bilan band, u buyruqni eshitmaydi. Plyus bilan yangisini oching."
- s3.no.typo uz: "Oz qoldi! npm do'konida bunday paket topilmadi. Nomini saytdagidek, harfma-harf yozing."
- s3.no.noInstall uz: "Unday emas: paketni olish buyrug'ida install so'zi bo'ladi."
- s3.ok uz: "Barakalla! Terminal yozdi: bitta paket qo'shildi."

**S4**
- s4.say[0] uz: "Nima o'zgardi? package.json faylida yangi qator paydo bo'ldi: react-icons va uning versiyasi. Bu loyihaga kerakli paketlar ro'yxati."
- s4.say[1] uz: "Paketning o'zi node_modules papkasiga tushdi. Boshqa kompyuterda npm install qilsak, npm shu ro'yxatga qarab hammasini qayta olib keladi."
- s4.say[2] uz: "Bitta maslahat: paket nomini taxmin qilib yozmang. Do'konda o'xshash nomli begona paket bo'lishi mumkin. Nomni doim saytdan oling."
- s4.help[0] uz: "package.json faylidagi yangi qatorga va node_modules ichidagi papkaga qarang."
- s4.help[1] uz: "package.json paketlar ro'yxati, node_modules esa paketlarning o'zi."
- s4.help[2] uz: "Xarid ro'yxati va sumkadagi narsalar kabi."

**S5**
- s5.say[0] uz: "Paket o'rnatildi, yulduzcha esa hali yo'q. Topishmoqning javobi shu: paket node_modules ichida turibdi, sahifaga esa uni o'zimiz chaqiramiz."
- s5.say[1] uz: "Tugma fayliga import yozamiz: FaStar'ni react-icons qiya chiziq fa yo'lidan olamiz. Keyin tugma ichiga FaStar tegini qo'yamiz. Mana, yulduzcha!"
- s5.say[2] uz: "Ikonka ham komponent, uning ham props'i bor: size bilan o'lchamini, color bilan rangini beramiz. Oltin rangli yulduzcha tayyor."
- s5.help[0] uz: "Tepadagi import qatoriga va tugma ichidagi tegga qarang."
- s5.help[1] uz: "Paket o'rnatiladi, ikonka esa import va teg bilan sahifaga chiqadi."
- s5.help[2] uz: "Do'kondan bo'yoq olib keldingiz, endi uni chiziq tortish uchun qo'lga olasiz."

**S6**
- s6.ask[0] uz: "Yulduzcha ikonkasining nomini import qatoriga yozing"
- s6.ask[1] uz: "Qilich ikonkasi Gi to'plamida. Import yo'lining oxirini yozing"
- s6.no.prefix uz: "Oz qoldi! Bu to'plamda bunday ikonka yo'q. Nomning boshidagi harflar to'plamni aytadi."
- s6.no.case uz: "Hechqisi yo'q! Ikonka nomidagi katta harflar saytdagidek bo'lsin."
- s6.no.noBraces uz: "Unday emas: ikonka nomli eksport, u jingalak qavs ichida olinadi."
- s6.no.fullPath uz: "Oz qoldi! Maydonga faqat yo'lning oxirini yozing, boshi allaqachon turibdi."
- s6.ok uz: "Barakalla! Ikonka tugmada paydo bo'ldi."

**S7**
- s7.ask uz: "Nima bo'ladi? Variantni tanlang"
- s7.right uz: "To'ppa-to'g'ri! npm, import va teg qoidalarini bilasiz."
- s7.no uz: "Oz qoldi! Paket o'rnatilganmi, nom qanday yozilgan, shularga qarang."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Ikonka joyida."

**S9**
- s9.say[0] uz: "Endi o'z tugmangizga ikonka tanlang! To'rttasidan birini bosing, import qatorini yozing va tegini o'lchami, rangi bilan qo'ying."
- s9.ask uz: "Ikonkani tanlang, import qatorini va tegni yozing"
- s9.no.prefix uz: "Oz qoldi! Import yo'li ikonka nomining boshiga mos emas."
- s9.okNote.sizeText uz: "Ishladi! Lekin sonni jingalak qavs ichida yozamiz, shunda u haqiqiy son bo'ladi."
- s9.ok uz: "Ajoyib! Tugmangiz endi ikonkali."

**E1**
- e1.say[0] uz: "Esingizdami, paket o'rnatilsa, ikonkalar o'zi chiqadi degandim? Adashibman! npm paketni node_modules papkasiga olib keladi, sahifaga esa uni import va teg bilan o'zimiz qo'yamiz."
- e1.say[1] uz: "Ikonka nomini saytdan olamiz, nomning boshi to'plamni aytadi. Ikonka ham komponent: o'lcham va rang props bilan beriladi."
- e1.say[2] uz: "Tugmalarimiz hali oddiy ko'rinyapti. React loyihasida CSS qanday ulanadi? Keyingi darsda bilib olamiz!"

## 4. Общее решение
1. **Аффиксы у путей и файлов** — через узбекское слово: «fa yo'lidan», «package.json faylidagi».
2. **Второй терминал**, а не Ctrl + C. Сайт не гасим — ученик видит, как Vite сам подхватил пакет.
3. **Порядок причин S6:** R1 — `empty` → `case` → `other`; R2 — `empty` → `fullPath` → `case` → `prefix` → `other`. Успех — по разрешению модуля и экспорта.
4. **По итогам раунда (`urok-09/04-metodist-otvet.md`):** `size="40"` — успех с пометкой (он работает); S8 R3 — настоящая строка консоли; причины S6 разведены по раундам.
