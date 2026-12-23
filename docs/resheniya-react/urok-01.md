Методист + редактор узбекского + программист · **Урок 1 «Что такое React»** (`lessons/react/01q1-chto-takoe-react.jsx`, n: 1, часть 1), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-01/` (черновик v1, замечания редактора и программиста, ответ методиста) · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:** сайт из HTML, CSS, JS; карточки Bootstrap; игру «Kodi Run» из JS.
- **Не учим здесь:**
  - установку и терминал — Урок 2;
  - писать JSX — Урок 3.

  Кода ученик не пишет: урок про идею.
- **Цели:**
  1. Одинаковые куски сайта, скопированные руками, трудно менять — это проблема.
  2. Компонент — свой названный кусок сайта: сделали один раз — используем много раз. Поменяли компонент — поменялось везде.
  3. Сайт — дерево компонентов (App → Header, HeroList → HeroCard, Footer).
  4. React — библиотека JavaScript. Когда данные меняются, она сама перерисовывает страницу.
  5. Внутри проекта всё знакомое: функция JS, теги как в HTML (JSX), CSS.
- **Затруднения:**
  - «React — новый язык, HTML и JS больше не нужны» → загадка S1, разгадка E1;
  - «поменяю компонент — поменяется одна карточка» → S4.
- **Дуга (9 экранов):** S1 крючок → S2 показ «компонент» → S3 найди одинаковые куски → S4 предсказание → S5 показ «что такое React» → S6 дерево компонентов → S7 показ «внутри проекта» → S8 верно или нет → E1 разгадка и вывод.

### Карточки
- **S1 · HOOK «Двадцать карточек».**
  - Окно Chrome: фан-сайт «Kodi Run» — 4 карточки героев (Kodi, Robo, Uchqun, Bulut).
  - Ученик сам добавляет звёздочку каждой, по нажатию на карточку.
  - После четырёх сайт вырастает до 20 мини-карточек (значок + имя), сетка 5×4 без прокрутки; у четырёх уже звёздочка.
  - Коди: «а если двадцать?», затем загадка.
  - Готово: 4 нажатия. Журнал `hook-copies`.
- **S2 · SHOW «Компонент»** (`useKzDemo`, помощь 1-2-3).
  - На карточках проявляется общая рамка с подписью `HeroCard`, внутри подсвечено разное: имя, сила.
  - Звёздочка добавляется в одну рамку-образец — и сразу во все 20 карточек.
  - Сайт раскрашивается на блоки Header / HeroList / Footer.
- **S3 · ACTION «Найди одинаковые»** (нажатия, однозначно).
  - Сайт «KodiGram»: шапка, меню, 3 одинаковых поста, подвал.
  - Нажать все 3 поста.
  - Промахи — шапка (`unique`), меню (`unique`), подвал (`unique`).
  - Готово — 3 из 3. `ok` называет компонент: Post (нужно для S4).
- **S4 · PREDICT** — на KodiGram из S3. «В компоненте Post кнопка лайка стала синей. Сколько постов изменится?»
  - Варианты 1 / 3 / 0, верно 3.
  - Любой ответ → анимация: синяя кнопка у всех трёх постов.
  - Журнал по первому ответу.
- **S5 · SHOW «React».**
  - Свой значок-атом React. Плашки Instagram, Facebook, Netflix — название и свой простой значок, без настоящих логотипов; разбираются на компоненты: пост, кнопка, меню.
  - Затем кнопка «Like»: число растёт само, меняется только оно, страница не перезагружается — показ, кода нет.
- **S6 · ACTION «Дерево».**
  - Блоки `Header`, `HeroCard`, `Footer`, гнёзда `App` и `HeroList`. Ставим нажатием: блок → гнездо.
  - Верно: Header → App, Footer → App, HeroCard → HeroList.
  - Промахи: HeroCard → App (`notList`), Header → HeroList (`notCard`).
  - Готово — дерево целое и показывает сайт.
- **S7 · SHOW «Внутри проекта».**
  - Окно VS Code: проводник `kodi-run/src/App.jsx`, код:
    ```
    import "./App.css";
    3 ta import ▸

    function App() { return ( <div> <Header /> <HeroList /> <Footer /> </div> ); }

    export default App;
    ```
    «3 ta import ▸» — свёрнутые импорты `Header`, `HeroList`, `Footer` (как свёрнутый head в уроках DOM JS).
  - Подсвечиваются по очереди: `function` → «функция JS», теги → «как HTML», строка `import "./App.css"` и файл в проводнике → «CSS».
  - Ученик код не трогает.
- **S8 · TRUE/FALSE** (4 раунда, журнал по первому ответу).
- **E1** — разгадка. Плашки: komponent · daraxt · kutubxona · JSX. Мост.

## 2. Программист
- **Движок не нужен.** Сайты S1–S6 — статичные страницы. На S2 и S4 «один компонент — много карточек» рисуется настоящим React урока: одна функция `HeroCard`, 20 вызовов. Значит, звёздочка в образце правда меняет все карточки.
- **S7:** код — только показ, подсветка как в редакторе JS. Имя файла `.jsx`. Код честный: импорт CSS, свёрнутые импорты компонентов, `export default App` — как ученик увидит в Уроке 2 у Vite.
- **Факты:**
  - React создан в Facebook (сейчас Meta), открыт в 2013 году. С 2025 года им управляет React Foundation. Поэтому говорим «Facebook kompaniyasida yaratilgan», а не «принадлежит Meta».
  - Instagram, Facebook и Netflix на вебе используют React — верно.
  - «react» — «откликаться, реагировать».
- **Раскладка:** ноутбук 1280×720 и 1440×900. В S1 20 мини-карточек 5×4 помещаются без прокрутки.
- **Значки:** настоящих логотипов Instagram, Facebook, Netflix, React нет — свои SVG.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("1-dars. React nima?", 'Урок 1. Что такое React', 'Lesson 1. What is React')
UI.next → L3("Birinchi React loyihasi", 'Первый проект React', 'Your first React project')
UI.stars → L3("Yulduzcha: 4 tadan {n} tasi", 'Звёздочки: {n} из 4', 'Stars: {n} of 4')
```
**S1**
- s1.say[0] uz: "Salom! Esingizdami, JavaScript darslarida «Kodi Run» o'yinini yasagandik? Endi o'yinning saytini qilyapman. Mana, to'rtta qahramon kartochkasi: Kodi, Robo, Uchqun va Bulut."
- s1.say[1] uz: "O'yinchilar yozishibdi: har bir kartochkaga yulduzcha qo'shing! Qani, yordam bering: kartochkalarni bittalab bosing."
- s1.ask uz: "Har bir kartochkani bosib, yulduzcha qo'shing"
- s1.say[2] uz: "Rahmat! Lekin qarang: endi qahramonlar yigirmata bo'ldi. Hammasiga yana qo'lda qo'shamizmi? Bittasini albatta unutib qo'yamiz-ku."
- s1.say[3] uz: "Bir do'stim aytdi: React bilan bunday ish bir joyda qilinadi. Men esa shunday o'ylayman: React yangi dasturlash tili, demak, HTML va JavaScript'ni unutish kerak. Siz nima deysiz? Javobini dars oxirida topamiz."
- s1.askDone uz: "Topishmoq: React yangi tilmi, HTML va JavaScript endi kerak emasmi?"

**S2**
- s2.say[0] uz: "Keling, saytga boshqacha qaraymiz. Kartochkalar bir xil-ku: rasm, ism, kuch. Faqat ichidagi ma'lumot har xil."
- s2.say[1] uz: "Shunday bir xil bo'lakni bir marta yasab, unga nom beramiz: HeroCard. Bunday bo'lakni komponent deyishadi, ya'ni nomi bor va qayta-qayta ishlatiladigan bo'lak degani."
- s2.say[2] uz: "Endi kuzatib turing: yulduzchani faqat HeroCard komponentiga qo'shaman. Voy-voy, yigirmatasi ham bir zumda o'zgardi!"
- s2.say[3] uz: "Butun sayt ham komponentlardan yig'iladi: tepada Header, o'rtada qahramonlar ro'yxati, pastda Footer. Xuddi LEGO g'ishtchalaridek."
- s2.help[0] uz: "Kartochkalarga qarang: ramkasi bir xil, ichidagi ism va kuch har xil."
- s2.help[1] uz: "Komponent bir marta yasaladi. Uni o'zgartirsak, u turgan hamma joy o'zgaradi."
- s2.help[2] uz: "O'yindagi qahramon kiyimiga o'xshaydi: kiyimni bir marta chizasiz, hamma qahramon kiyadi."

**S3**
- s3.say[0] uz: "Mana, boshqa sayt: KodiGram. Bu yerda ham bir xil bo'laklar yashiringan. Qani, topa olasizmi?"
- s3.ask uz: "Sahifadagi bir xil bo'laklarni toping va hammasini bosing"
- s3.no.unique uz: "Hechqisi yo'q! Bu qism sahifada bitta, boshqasiga o'xshamaydi. Takrorlanadigan bo'laklarni qidiring."
- s3.ok uz: "Barakalla! Uchala post bitta komponentdan chiqqan, uning nomi Post. Faqat rasm va matni har xil."

**S4**
- s4.ask uz: "Post komponentida layk tugmasi ko'k bo'ldi. Nechta post o'zgaradi?"
- s4.right uz: "To'ppa-to'g'ri! Komponent bitta, demak, uni ishlatgan uchala post ham o'zgaradi."
- s4.no.one uz: "Unday emas: postlar alohida chizilmagan, uchalasi ham bitta Post komponentidan chiqadi."
- s4.no.zero uz: "Oz qoldi! Komponent o'zgarsa, uni ishlatgan hamma joy darrov o'zgaradi."

**S5**
- s5.say[0] uz: "Xo'sh, React o'zi nima? React bu JavaScript kutubxonasi, ya'ni boshqa dasturchilar yozib qo'ygan tayyor kodlar to'plami degani. U Facebook kompaniyasida yaratilgan."
- s5.say[1] uz: "Instagram, Facebook, Netflix saytlari ham React'dan foydalanadi. Ular ham komponentlardan yig'iladi: post, tugma, menyu."
- s5.say[2] uz: "Nomi ham bejiz emas: «react» inglizcha javob qaytarmoq degani. Ma'lumot o'zgarsa, React sahifadagi kerakli joyni o'zi yangilaydi. Mana, layk bosildi va son o'zi oshdi!"
- s5.help[0] uz: "Har bir saytda bir xil bo'laklarni ko'ryapsizmi? Post, tugma, menyu."
- s5.help[1] uz: "React bu kutubxona, ya'ni JavaScript ustiga qo'shilgan tayyor yordamchi degani."
- s5.help[2] uz: "Telefoningizdagi Instagram'da layk bosganda son o'zi o'zgaradi-ku, sahifa qayta ochilmaydi."

**S6**
- s6.say[0] uz: "Komponentlar bir-birining ichida yashaydi. Eng kattasi App, ya'ni butun sayt degani. Qani, har bir bo'lakni o'z uyiga joylang."
- s6.ask uz: "Komponentni bosing, keyin u turadigan joyni bosing"
- s6.no.notList uz: "Hechqisi yo'q! Qahramon kartochkalari to'g'ridan-to'g'ri App ichida emas, qahramonlar ro'yxati ichida turadi."
- s6.no.notCard uz: "Oz qoldi! Ro'yxat ichida faqat kartochkalar yashaydi. Header esa saytning shapkasi, u App ichida turadi."
- s6.ok uz: "Juda zo'r! Mana, bu komponentlar daraxti: App ichida Header, ro'yxat va Footer, ro'yxat ichida kartochkalar."

**S7**
- s7.say[0] uz: "Endi React loyihasining ichiga bir qarang-chi. Bu App.jsx fayli, ya'ni butun saytning bosh komponenti degani."
- s7.say[1] uz: "Tanish narsalar bormi? function bu JavaScript'dagi funksiya. Ichida esa HTML teglariga o'xshagan narsalar turibdi. Buni JSX deyishadi."
- s7.say[2] uz: "Eng tepada esa App.css fayli ulangan, u chap tomonda ham turibdi. Ha, CSS ham joyida! Bularning hammasini keyingi darslarda o'zingiz yozasiz."
- s7.help[0] uz: "Rangli qatorlarga qarang: funksiya, teglar va CSS fayli."
- s7.help[1] uz: "JSX bu JavaScript ichida HTML teglariga o'xshab yoziladigan kod."
- s7.help[2] uz: "Xuddi Bootstrap kabi: kutubxona yangi, lekin HTML va CSS o'sha-o'sha."

**S8**
- s8.ask uz: "Gap to'g'rimi? «Ha» yoki «Yo'q»ni bosing"
- s8.r[0] uz: "Komponent saytning qayta ishlatiladigan bo'lagi." (Ha)
- s8.r[1] uz: "Komponentni o'zgartirsak, faqat bitta joy o'zgaradi." (Yo'q)
- s8.r[2] uz: "React bu JavaScript kutubxonasi." (Ha)
- s8.r[3] uz: "React bilan ishlash uchun CSS kerak emas." (Yo'q)
- s8.why[1] uz: "Komponent bitta, u turgan hamma joy birga o'zgaradi."
- s8.why[3] uz: "CSS joyida turibdi: React saytida ham sahifa CSS bilan bezatiladi."

**E1**
- e1.say[0] uz: "Esingizdami, men React yangi til, HTML va JavaScript'ni unutamiz degandim? Adashibman! React bu JavaScript kutubxonasi. Ichida o'sha funksiyalar, HTML teglariga o'xshagan JSX va CSS."
- e1.say[1] uz: "Demak, sayt komponentlardan yig'iladi. Bitta komponent ko'p joyda ishlaydi, uni o'zgartirsak, hamma joy o'zgaradi."
- e1.say[2] uz: "React loyihasini o'z kompyuteringizda qanday ochamiz? Keyingi darsda birinchi loyihani yaratamiz!"

## 4. Общее решение
1. **Терминов три:** komponent, kutubxona, JSX. «Компонентное дерево» — словами «komponentlar daraxti», без «render».
2. **Аффикс у «HTML»** — только через узбекское слово: «HTML teglariga o'xshagan JSX» (S7, E1).
3. **Проверки:**
   - S3 — каждый промах своей причиной, повтор той же причины снова открывает панель (`zwN`);
   - S6 — неверное гнездо не занимается, на 4-м промахе блок встаёт сам, `correct: false`.
4. **Мост:** первая реплика Урока 2 отвечает на вопрос «как открыть React на своём компьютере».
5. **По итогам раунда (`urok-01/04-metodist-otvet.md`):**
   - S4 перенесён на KodiGram (Post, 1 / 3 / 0): новый сайт проверяет перенос идеи, а не память S2;
   - в речи «layk», на картинке «Like»;
   - «react» — «javob qaytarmoq»: «ta'sirlanmoq» для 11 лет абстрактно;
   - React «sahifadagi kerakli joyni yangilaydi», а не «sahifani qayta chizadi»: иначе спорит с Уроками 13 и 22;
   - сайты «React'dan foydalanadi», а не «React bilan qilingan»;
   - код S7 честный: импорт CSS, свёрнутые импорты, `export default`;
   - логотипов нет — свои значки;
   - слитный аффикс к «JavaScript» скрипт не ловит — проверять глазами.
