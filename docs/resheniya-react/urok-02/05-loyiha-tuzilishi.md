# Урок 2 · новые экраны «Внутри проекта» и «Найди файл» (21.12.2026)

Заказчик: «структуру файлов и папок объяснялось в реакте?» → «Да, добавь». До этого папки проекта показывал только
экран S8 «Проект открыт» (три фразы: node_modules не трогаем, package.json — список пакетов, работаем в src/App.jsx);
public, src/assets, index.css, vite.config.js и связь index.html → root → main.jsx → App не объяснялись нигде.
Без агентов: методист и редактор узбекского — по очереди в одном документе, решение внизу.

## 1. Методист — черновик

Место: сразу после S8, до первой правки S9 (ученик только что открыл проект и ещё ничего не менял).

**S8b · SHOW «Внутри проекта».** Тот же VS Code (проводник раскрыт целиком: public, src, src/assets), справа сайт
шаблона. Курсор идёт по дереву, у файла появляется ярлык, в окне кода открыт этот файл и горит нужная строка; под
окном сайта — цепочка «index.html · root → main.jsx → App.jsx → sahifa», звенья загораются по ходу.
Порядок: index.html (пустая коробка root — разгадка того, почему в S1 index.html был пустым) → main.jsx (находит root
и кладёт туда App) → App.jsx (сама страница, работаем здесь) → App.css и index.css (вид) → src/assets (картинки для
кода, строка import в App.jsx) → public (отдаётся браузеру как есть: значок вкладки favicon.svg, строка link в
index.html) → остальное (настройки и описание; node_modules не трогаем).
Цель: ученик видит, что у каждого файла своя работа, и понимает цепочку запуска.

**S8c · LEVEL «Найди файл».** Три раунда нажатием в проводнике: файл с кодом страницы (App.jsx) → файл, который кладёт
App в root (main.jsx) → файл с пустой коробкой root (index.html). Верный — звено цепочки встаёт на место, файл
открывается в окне кода. Неверный — панель говорит, что это за файл (своя фраза на каждый файл и папку).
Подсказки — три ступени на раунд, последняя называет файл. Последнее действие за учеником.

Риски: ученик путает App.jsx и App.css (одно имя) — у CSS своя фраза «тут только вид, кода нет»; путает src и файл в
нём — у папки своя фраза «найди файл внутри».

## 2. Редактор узбекского — замечания

- «Коробка» — `quti` (как «Память» в JS: «quti»), root не переводим: «root qutisi».
- Расширение файла — `kengaytma`; в речи «.jsx» не читаем знаком: «nomi App, kengaytmasi jsx».
- «Отдаётся как есть» — «brauzerga o'zgarmasdan beriladi».
- Ярлыки короткие, без глаголов в конце там, где можно: «bo'sh quti: root», «kod uchun rasmlar».
- Без «xato», «noto'g'ri», «avval», тире; обращение «Siz»; термин main.jsx вводим через «ya'ni».
- Неверное нажатие — не «не то», а что это за файл: «Bu App.css: unda faqat ko'rinish, kod yo'q.»

## 3. Решение (тексты дословно)

### S8b · «Loyiha ichida» / «Внутри проекта» / «Inside the project»
ask: «Kuzating: har bir faylning o'z ishi bor» · «Смотри: у каждого файла своя работа» · «Watch: every file has its own job»
askDone: «Zanjir: index.html, main.jsx, App.jsx» · «Цепочка: index.html, main.jsx, App.jsx» · «The chain: index.html, main.jsx, App.jsx»

steps:
0. Endi loyiha papkasini to'liq ochamiz. Fayllar ko'p, lekin har birining o'z ishi bor. · Теперь откроем папку проекта целиком. Файлов много, но у каждого своя работа. · Now let's open the whole project folder. There are many files, but each one has its own job.
1. index.html'ni eslaysizmi? U bo'sh edi. Ichida faqat root degan bo'sh div turibdi. Sayt aynan shu qutiga chiziladi. · Помнишь index.html? Он был пустым. Внутри только пустой div с id root. Сайт рисуется как раз в эту коробку. · Remember index.html? It was empty. Inside there's only an empty div with the id root. The site is drawn right into this box.
2. Bu qutiga App'ni kim qo'yadi? main.jsx! U root qutisini topadi va ichiga App'ni chizadi. Ya'ni main.jsx saytni ishga tushiradi. · Кто кладёт App в эту коробку? main.jsx! Он находит коробку root и рисует в ней App. То есть main.jsx запускает сайт. · Who puts App into this box? main.jsx! It finds the root box and draws App inside it. So main.jsx starts the site.
3. App.jsx esa sahifaning o'zi. Undagi har bir teg brauzerda chiqadi. Biz shu faylda ishlaymiz. · А App.jsx — это сама страница. Каждый его тег появляется в браузере. Мы работаем в этом файле. · And App.jsx is the page itself. Every tag in it shows up in the browser. We work in this file.
4. Ko'rinish CSS fayllarda: App.css faqat App uchun, index.css butun sahifa uchun. · Внешний вид — в CSS-файлах: App.css только для App, index.css для всей страницы. · The look lives in CSS files: App.css is just for App, index.css is for the whole page.
5. assets papkasida rasmlar turadi. App ularni import qatori bilan oladi. · В папке assets лежат картинки. App берёт их строкой import. · The assets folder holds pictures. App takes them with an import line.
6. public papkasidagi fayllar brauzerga o'zgarmasdan beriladi. Masalan, varaqdagi kichik belgi favicon.svg. · Файлы из папки public браузер получает как есть. Например, маленький значок на вкладке — favicon.svg. · Files in the public folder go to the browser as they are. For example, the little icon on the tab is favicon.svg.
7. Qolgan fayllarda sozlamalar va loyiha haqida yozuv bor. Ularni hozircha o'zgartirmaymiz, node_modules'ga esa umuman tegmaymiz. · В остальных файлах — настройки и описание проекта. Их пока не меняем, а node_modules не трогаем вовсе. · The other files hold settings and a description of the project. We don't change them for now, and we never touch node_modules.

help (лампочка 1-2-3):
1. Ko'k chiziq qaysi faylda turibdi? O'sha faylning ishini tinglang. · На каком файле горит подсветка? Послушай, какая у него работа. · Which file is highlighted? Listen to what its job is.
2. Zanjirga qarang: index.html, main.jsx, App.jsx va sahifa. · Посмотри на цепочку: index.html, main.jsx, App.jsx и страница. · Look at the chain: index.html, main.jsx, App.jsx and the page.
3. Uyga o'xshaydi: index.html bo'sh xona, main.jsx kalit, App.jsx esa xonadagi narsalar. · Как дом: index.html — пустая комната, main.jsx — ключ, а App.jsx — вещи в комнате. · Like a house: index.html is an empty room, main.jsx is the key, and App.jsx is the things in the room.

Ярлыки проводника: index.html «bo'sh quti: root» · «пустая коробка root» · «empty root box»; src/main.jsx «App'ni ishga tushiradi» · «запускает App» · «starts App» (как в S8); src/App.jsx «shu yerda ishlaymiz» (как в S8); src/App.css «App ko'rinishi» · «вид App» · «App's look»; src/index.css «sahifa ko'rinishi» · «вид страницы» · «page look»; src/assets «kod uchun rasmlar» · «картинки для кода» · «pictures for code»; public «o'zgarmasdan beriladi» · «отдаётся как есть» · «served as is»; node_modules, package.json — как в S8; vite.config.js, .gitignore, .oxlintrc.json «sozlama» · «настройка» · «settings»; README.md «loyiha haqida» · «о проекте» · «about»; package-lock.json «aniq versiyalar» · «точные версии» · «exact versions».
Цепочка: «index.html · root» → «main.jsx» → «App.jsx» → «sahifa» · «страница» · «page».

### S8c · «Faylni toping» / «Найди файл» / «Find the file»
say: Endi o'zingiz toping. Papkadagi kerakli faylni bosing. · Теперь найди сам. Нажми на нужный файл в папке. · Now find it yourself. Tap the right file in the folder.
askDone: «Zanjir tayyor: index.html, main.jsx, App.jsx» · «Цепочка готова: index.html, main.jsx, App.jsx» · «The chain is ready: index.html, main.jsx, App.jsx»

Раунды (q — строка задания; right — после верного; hints — три ступени):
- R1 → src/App.jsx. q: Sahifa kodi yoziladigan faylni bosing · Нажми на файл, в котором пишется код страницы · Tap the file where the page code is written. right: Ha, App.jsx sahifaning o'zi. · Да, App.jsx — это сама страница. · Yes, App.jsx is the page itself. hints: Biz qaysi faylda ishlaymiz? Oldingi ekranni eslang. · В каком файле мы работаем? Вспомни прошлый экран. · Which file do we work in? Remember the last screen. / U src papkasida, nomi App, kengaytmasi jsx. · Он в папке src, называется App, расширение jsx. · It's in the src folder, named App, with the jsx extension. / App.jsx faylini bosing. · Нажми на файл App.jsx. · Tap the App.jsx file.
- R2 → src/main.jsx. q: App'ni root qutisiga qo'yadigan faylni bosing · Нажми на файл, который кладёт App в коробку root · Tap the file that puts App into the root box. right: To'g'ri, main.jsx saytni ishga tushiradi. · Верно, main.jsx запускает сайт. · Right, main.jsx starts the site. hints: Qaysi fayl saytni ishga tushiradi? · Какой файл запускает сайт? · Which file starts the site? / U ham src papkasida, nomi main. · Он тоже в папке src, называется main. · It's also in the src folder, named main. / main.jsx faylini bosing. · Нажми на файл main.jsx. · Tap the main.jsx file.
- R3 → index.html. q: Bo'sh root qutisi turgan faylni bosing · Нажми на файл, где стоит пустая коробка root · Tap the file that holds the empty root box. ok (итог): Zanjir tayyor! Brauzer index.html'ni ochadi, main.jsx App'ni root qutisiga qo'yadi. · Цепочка готова! Браузер открывает index.html, а main.jsx кладёт App в коробку root. · The chain is ready! The browser opens index.html, and main.jsx puts App into the root box. hints: Brauzer birinchi bo'lib qaysi faylni ochadi? · Какой файл браузер открывает первым? · Which file does the browser open first? / U src ichida emas, loyiha papkasining o'zida. Kengaytmasi html. · Он не в src, а прямо в папке проекта. Расширение html. · It's not in src but right in the project folder. The extension is html. / index.html faylini bosing. · Нажми на файл index.html. · Tap the index.html file.

Что это за файл (неверное нажатие, своя фраза):
- index.html: Bu index.html: unda faqat bo'sh root qutisi bor. · Это index.html: в нём только пустая коробка root. · This is index.html: it only has the empty root box.
- src/main.jsx: Bu main.jsx: u App'ni root qutisiga qo'yadi. · Это main.jsx: он кладёт App в коробку root. · This is main.jsx: it puts App into the root box.
- src/App.jsx: Bu App.jsx: sahifa kodi shu yerda. · Это App.jsx: здесь код страницы. · This is App.jsx: the page code is here.
- src/App.css, src/index.css: Bu CSS fayl: unda faqat ko'rinish, kod yo'q. · Это CSS-файл: в нём только внешний вид, кода нет. · This is a CSS file: it holds only the look, no code.
- src: Bu src papkasi. Kerakli faylni uning ichidan yoki tashqarisidan qidiring. · Это папка src. Ищи нужный файл внутри неё или рядом. · This is the src folder. Look for the right file inside it or next to it.
- src/assets и его файлы: Bu assets: bu yerda rasmlar turadi. · Это assets: тут лежат картинки. · This is assets: pictures live here.
- public и его файлы: Bu public: fayllar brauzerga o'zgarmasdan beriladi. · Это public: файлы отдаются браузеру как есть. · This is public: files go to the browser as they are.
- node_modules: Bu node_modules: paketlar shu yerda, unga tegmaymiz. · Это node_modules: здесь пакеты, его не трогаем. · This is node_modules: packages live here, we don't touch it.
- package.json, package-lock.json: Bu paketlar ro'yxati, sahifa emas. · Это список пакетов, а не страница. · This is the list of packages, not the page.
- vite.config.js, .gitignore, .oxlintrc.json: Bu sozlama fayli: uni hozircha o'zgartirmaymiz. · Это файл настроек: его пока не меняем. · This is a settings file: we don't change it for now.
- README.md: Bu README: loyiha haqida qisqa yozuv. · Это README: короткое описание проекта. · This is README: a short description of the project.

Повтор того же промаха снова открывает панель (невидимый хвост, как в остальных экранах урока). После двух промахов
подсказка поднимается на ступень. Журнал: `screenId: 's8c', type: 'find-file'`, по первому раунду — `firstTry`.

Шаблон create-vite 9.4.1 в уроке дополняется до настоящих файлов: `index.html` — строки `link rel="icon"` и
`meta viewport`, `src/main.jsx` — `createRoot(document.getElementById('root')).render(…)` со `StrictMode`.
