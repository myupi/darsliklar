Методист + редактор узбекского + программист · **Урок 11 «Styled Components»** (`lessons/react/10-styled-components.jsx`, n: 10), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-11/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - CSS-файл и `className` (Урок 10);
  - `npm install` во втором терминале (Урок 9);
  - шаблонные строки в обратных кавычках (JS);
  - `:hover` и `transform` (CSS 13).
- **Новое:**
  - `npm install styled-components`;
  - `import styled from "styled-components"`;
  - `const Title = styled.h2` + CSS в обратных кавычках;
  - `&:hover`;
  - `styled(ShopButton)` — своя версия готового.
- **Решение трёх ролей:** «стиль от props» (`${(p) => …}`) требует стрелочной функции, а стрелки вводим в Уроке 12. Поэтому он переносится в Урок 17 «Компоненты, props и map» одной темой. Здесь — без функций в стилях. Тема в `_course.js` поправлена.
- **Цели:**
  1. Классы из разных CSS-файлов могут столкнуться: CSS глобален.
  2. Styled component — компонент со своим стилем: класс уникальный, столкновений нет.
  3. Внутри обратных кавычек — обычный CSS: дефисы, точки с запятой, не `camelCase`.
  4. `&:hover` внутри.
  5. `styled(ShopButton)` — новая версия на основе готовой.
- **Загадка:** «стиль из `HeroCard.css` действует только на HeroCard». Разгадка — S2.
- **Дуга (10 экранов):** S1 крючок → S2 показ «установка и первый styled» → S3 поле → S4 предсказание → S5 показ `&:hover` → S6 сборка кнопки → S7 показ `styled(…)` → S8 найди и почини → S9 свой styled → E1.

### Карточки
- **S1 · HOOK.**
  - `HeroCard.css`: `.title { color: green; }`. `Panel.css`: `.title { color: red; font-size: 40px; }`.
  - В `App.jsx` `HeroCard` подключён раньше `Panel`, поэтому `Panel.css` идёт позже и побеждает.
  - Ученик жмёт «Сохранить» — имена героев тоже красные и огромные. Загадка.
- **S2 · SHOW.**
  - Второй терминал: `npm install styled-components`.
  - В `HeroCard.jsx`: `import styled from "styled-components";`, `const Title = styled.h2\` color: green; \`;`, `<Title>{name}</Title>`.
  - В Elements у тега класс вида `sc-bdVaJa kNhy` — уникальный. Имена героев зелёные, панель красная. Разгадка.
  - Помощь 1-2-3.
- **S3 · GAP** (2 раунда).
  - R1 — `const Title = styled.¤\`` → `h2`. Причины:
    - `upper` — `H2`: ``styled.H2 is not a function``;
    - `angle` — `<h2>`.
  - R2 — внутри: `¤: green;` → `color`. Причины:
    - `notCss` — `textColor` / `fontColor`: CSS молча пропускает, текст обычный;
    - `quoted` — `"color"`.
- **S4 · PREDICT** (3 раунда, близнецы):
  - `const title = styled.h2` и `<title>Kodi</title>` → на странице имени нет, React 19 переносит `<title>` в `head` — вкладка браузера называется «Kodi»;
  - `<Title>Robo</Title>` → зелёное «Robo»;
  - `const Btn = styled.button\`…\`` и `<Btn>Sotib olish</Btn>` → кнопка.
- **S5 · SHOW «&:hover».**
  - В `ShopButton`: `&:hover { transform: scale(1.1); }`.
  - Курсор наводит — кнопка растёт. `&` — «сама эта кнопка».
- **S6 · BUILD «Кнопка лавки».** Кусочки по порядку:
  - `const ShopButton = styled.button\``;
  - `background: gold;`;
  - `border-radius: 8px;`;
  - `&:hover {`, `transform: scale(1.1);`, `}`;
  - `` \`; ``.

  Лишние: `backgroundColor: gold;`, `:hover {` без `&`, `styled.Button`. Проверка — наведение курсора в окне.
- **S7 · SHOW «styled(…)».**
  - `const BigButton = styled(ShopButton)\` font-size: 24px; \`;` — та же золотая кнопка, крупнее.
  - «Взяли готовое и добавили своё». Скобки, потому что внутри — наш компонент, а не тег.
- **S8 · FIX** (3 раунда):
  - R1 — нет `import styled` → ``ReferenceError: styled is not defined``;
  - R2 — `background-color` написано как `backgroundColor:`;
  - R3 — `<shopButton>` с маленькой буквы → обычная кнопка (Урок 5).
- **S9 · OWN.**
  - Свой styled-компонент на выбор: `Badge` (`span`) / `Card` (`div`) / `IconButton` (`button`).
  - Ученик пишет имя (с большой буквы), тег после `styled.`, два свойства CSS и правило `&:hover`.
  - Чек-лист: имя с большой буквы · обычный CSS · есть `&:hover` · стоит на странице.
- **E1** — плашки: styled.teg · `` `css` `` · &:hover · styled(Komponent). Мост к событиям.

## 2. Программист
- **`styled-components` в симуляторе** — маленькая копия:
  - `styled.tag\`…\`` и `styled(Comp)\`…\``;
  - CSS разбирается движком CSS из курса, вставляется `<style>` с уникальным классом `sc-xxxx yyyy`;
  - `&` → этот класс; вложенный `&:hover`.

  Без установки — ``Failed to resolve import "styled-components"``.
- **Факты:**
  - Библиотека в режиме поддержки с 2025 года. Заказчик решил оставить; в уроке не упоминаем.
  - `styled.H2` — не функция: имя тега с маленькой буквы.
  - `const title = styled.h2` и `<title>` — JSX с маленькой буквы делает HTML-тег `<title>`, браузер не показывает его в `body`. Честно пусто.
- **Тегированный шаблон** (`` styled.h2`…` ``) — одной фразой: «шаблонная строка, приклеенная к функции, — так styled получает CSS».
- **Мост Урока 17:** там «стиль от props» `${(props) => props.$color}`, с `$` — transient-prop, чтобы React не ругался на неизвестный атрибут.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("11-dars. Styled Components", 'Урок 11. Styled Components', 'Lesson 11. Styled Components')
UI.next → L3("Hodisalar", 'События', 'Events')
```
**S1**
- s1.say[0] uz: "Yana ko'rishdik! Kartochka uchun HeroCard.css faylida title degan class bor: yashil sarlavha. Panel uchun ham title degan class yozdim: qizil va katta."
- s1.say[1] uz: "O'ylashimcha, HeroCard.css faqat HeroCard komponentiga tegadi. Qani, «Saqlash»ni bosing-chi."
- s1.ask uz: "«Saqlash»ni bosing"
- s1.say[2] uz: "Voy, qahramonlarning ismlari ham qizil va ulkan bo'ldi! Ikkita title class'i to'qnashib ketdi. Buni qanday hal qilamiz? Hozir ko'ramiz."
- s1.askDone uz: "Topishmoq: komponentning CSS fayli faqat o'ziga ta'sir qiladimi?"

**S2**
- s2.say[0] uz: "Javob: yo'q, CSS'dagi class butun saytga ta'sir qiladi. Shuning uchun dasturchilar styled-components kutubxonasini o'ylab topishgan. Ikkinchi terminalda uni o'rnatamiz."
- s2.say[1] uz: "Endi styled'ni import qilamiz va Title komponentini yasaymiz: styled nuqta h2, keyin teskari qo'shtirnoq ichida oddiy CSS."
- s2.say[2] uz: "Elements oynasiga qarang: tegga g'alati, takrorlanmaydigan class berildi. Shuning uchun boshqa CSS bilan to'qnashmaydi. Ismlar yashil, panel qizil!"
- s2.help[0] uz: "styled nuqta h2 qatoriga va Elements'dagi g'alati class'ga qarang."
- s2.help[1] uz: "Styled komponent o'z stili bilan keladi, uning class'i takrorlanmaydi."
- s2.help[2] uz: "Har bir o'quvchining formasida o'z ismi yozilgandek: adashtirib bo'lmaydi."

**S3**
- s3.ask[0] uz: "Title bo'lim uchun kichik sarlavha bo'lsin: nuqtadan keyin teg nomini yozing"
- s3.ask[1] uz: "Endi sarlavha rangini yashil qiling: xususiyat nomini yozing"
- s3.no.upper uz: "Oz qoldi! Bu yerda HTML tegining nomi yoziladi, u kichik harflar bilan."
- s3.no.angle uz: "Hechqisi yo'q! Burchakli qavslar kerak emas, faqat teg nomi."
- s3.no.notCss uz: "Unday emas: teskari qo'shtirnoq ichida oddiy CSS yoziladi. CSS'da yozuv rangi bitta so'z: color."
- s3.no.quoted uz: "Oz qoldi! CSS'da xususiyat nomi qo'shtirnoqsiz yoziladi."
- s3.ok uz: "Barakalla! Sarlavha yashil, boshqalarga esa tegmaydi."

**S4**
- s4.ask uz: "Nima chiqadi? Variantni tanlang"
- s4.right uz: "To'ppa-to'g'ri! Styled komponent ham komponent: nomi katta harf bilan."
- s4.r[0].opt uz: "Ism sahifada yo'q, u brauzer varag'iga chiqib ketdi."
- s4.r[0].why uz: "Kichik harfli title bu HTML'ning o'z tegi: u varaq nomini yozadi."
- s4.no uz: "Oz qoldi! Nom katta harf bilanmi? Teg ichida nima turibdi?"

**S5**
- s5.say[0] uz: "Styled ichida hover ham yoziladi. Ampersand belgisi shu tugmaning o'zi degani. Undan keyin ikki nuqta va hover."
- s5.say[1] uz: "Sichqoncha tugmaga keldi va tugma biroz kattalashdi. CSS kursidagi transform shu yerda ham ishlaydi."
- s5.help[0] uz: "Ampersand belgisiga va tugma kattalashishiga qarang."
- s5.help[1] uz: "Ampersand komponentning o'zini bildiradi, hover esa sichqoncha ustida bo'lganini."
- s5.help[2] uz: "Tugma sizga «meni bos» deb qo'l silkitgandek."

**S6**
- s6.ask uz: "Do'kon tugmasini bo'laklardan tartib bilan yig'ing"
- s6.no.camel uz: "Oz qoldi! Bu style obyektidagi yozuv. Styled ichida oddiy CSS yoziladi."
- s6.no.noAmp uz: "Hechqisi yo'q! Ampersandsiz hover tugmaning o'ziga tegmaydi."
- s6.no.upper uz: "Unday emas: nuqtadan keyin kichik harfli teg nomi yoziladi."
- s6.ok uz: "Juda zo'r! Sichqonchani olib keling: tugma kattalashadi."

**S7**
- s7.say[0] uz: "Katta tugma kerak bo'lsa, uni boshidan yozmaymiz. styled qavs ichida ShopButton deymiz va faqat yangi o'lchamni qo'shamiz."
- s7.say[1] uz: "Bu safar nuqta emas, qavs: chunki ichida HTML tegi emas, bizning komponentimiz turibdi. Oltin rang ham, hover ham meros bo'lib o'tdi."
- s7.help[0] uz: "styled qavs ichidagi ShopButton'ga va yangi font-size qatoriga qarang."
- s7.help[1] uz: "Tayyor styled komponentdan yangi versiya yasash mumkin."
- s7.help[2] uz: "Telefoningizga yangi g'ilof kiydirgandek: telefon o'sha, ko'rinishi yangi."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Bu ham tuzaldi."

**S9**
- s9.say[0] uz: "Endi o'z styled komponentingizni yasang! Turini tanlang, nom bering, ikkita CSS xususiyati va hover yozing."
- s9.ask uz: "Nom, teg, ikkita xususiyat va hover qoidasini yozing"
- s9.no.lower uz: "Oz qoldi! Komponent nomi katta harf bilan boshlanadi."
- s9.no.noHover uz: "Hechqisi yo'q! Hover qoidasi hali yo'q. Ampersand, ikki nuqta va hover."
- s9.ok uz: "Ajoyib! Komponentingiz o'z stili bilan va hech kimga xalaqit bermaydi."

**E1**
- e1.say[0] uz: "Esingizdami, komponentning CSS fayli faqat o'ziga ta'sir qiladi degandim? Adashibman! Oddiy CSS'dagi class butun saytga ta'sir qiladi. Styled komponentning esa class'i o'ziga xos."
- e1.say[1] uz: "styled nuqta teg, teskari qo'shtirnoq ichida oddiy CSS. Ampersand bilan hover, styled qavs bilan esa tayyor komponentning yangi versiyasi."
- e1.say[2] uz: "Tugmalarimiz chiroyli, lekin bosilganda hech narsa qilmaydi. Keyingi darsda React'da hodisalar bilan ishlaymiz!"

## 4. Общее решение
1. **«styled'ni», «Elements'dagi»** — апостроф-аффикс по решению Урока 3.
2. **`_course.js`, урок 10:** тема «стиль от props» → «styled(Komponent) и &:hover». В урок 16 (Урок 17) добавить «стиль от props в styled».
3. **Мост:** S1 Урока 12 — кнопка «Sotib olish» из S6, которая ничего не делает.
4. **По итогам раунда (`urok-11/04-metodist-otvet.md`):** «class» вместо «klass»; h2 — «kichik sarlavha»; S4 R1 — `<title>` уходит на вкладку (React 19); порядок import в S1 записан; в S3 R2 вместо недостижимой `camel` — `notCss`.
