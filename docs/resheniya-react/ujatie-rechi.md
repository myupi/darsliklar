# React: ожидание без действий ученика (21.12.2026)

Заказчик, 21.12.2026: «так а мы делали такое в реакте как в остальных модулях с репликами?» → «а на практиках реакта» → «а без действия ученик сколько проводит тоже просмотри в полном курсе реакта» → «что предлагаешь сделать» → «Да, три места». Та же задача, что в Bootstrap, JavaScript и Git (`docs/resheniya-bootstrap/ujatie-rechi.md`, `docs/resheniya-js/ujatie-rechi.md`, `docs/resheniya-git/ujatie-rechi.md`), но курс React писался уже после них — полного ужатия не нужно.

## Замер до правки (uz, 485 экранов: 30 уроков и 29 практик)

Скрипт: каждый экран в режиме «Тихо» (тишина длиной реплики, 62 мс на знак), ноутбук 1440 × 900. Показ и итог — время до живой «Davom etish» (с паузами курсора); задание — речь до первой тишины дольше 7,5 с (дальше экран ждёт ученика; подсказка, открывающаяся сама через 8 с, не считается).

| | экранов | без действий | ≥ 60 с | ≥ 40 с | показ в среднем | задание в среднем |
|---|---|---|---|---|---|---|
| Уроки | 311 | ~79 мин | 2 | 10 | 27 с | 7 с |
| Практики | 174 | ~34 мин | 0 | 0 | 22 с | 10 с |

Для сравнения, до ужатия: Git — 17 экранов дольше минуты, Bootstrap — 14, JavaScript — 35.

Дольше 40 с — только показы: урок 2 «Ставим Node.js» (68 с) и «Внутри проекта» (68 с), урок 13 «React Developer Tools» (58 с), урок 25 «Внутри React: сравнение» (51 с), урок 28 «Проверяем дома» (45 с), урок 2 «Проект открыт» (41 с), урок 16 «Зачем нужен key» (41 с), урок 13 «Внутри React: память» (40 с), урок 20 «Новый массив» (40 с), урок 2 «Создаём проект» (40 с). Тишина между репликами дольше 8 с — один показ: урок 20 «Очистка и проверка» (9,9 с).

## Решение методиста и редактора узбекского

Методист: курс в норме, показы по 40–50 с оставляем — в них рассказ, который ученик слушает, глядя, как меняется экран. Правим три места, где ученик ждёт заметно дольше остального.

1. **Урок 20, «Очистка и проверка».** Причина тишины — порядок: Коди говорит «поля очистились» в первой реплике, а курсор очищает поля уже после неё, молча (~9 с). Первая реплика делится на две по точке: первая звучит, пока курсор добавляет Ali (поля остаются полными), вторая — пока курсор добавляет Bo и поля очищаются. Курсор во втором добавлении быстрее. Слова не меняются. Цель — тишина не дольше ~4 с.
2. **Урок 2, «Ставим Node.js».** Речь не меняется. Курсор больше не ждёт, пока Коди договорит, там, где реплика описывает сами нажатия: «Google'da nodejs deb yozamiz…» — курсор ищет и открывает сайт под эту реплику; «Fayl yuklandi, uni ochamiz. Keyin «Next»ni bosib boramiz» — курсор листает страницы установщика под неё; «Install, keyin Finish» — тоже под неё. В репликах про LTS и про галочку инструментов указатель нажимает к концу фразы («Shuni bosamiz»), а не после паузы. Цель — около 50 с.
3. **Урок 2, «Внутри проекта».** Цепочка index.html · root → main.jsx → App.jsx остаётся целиком. Второстепенное ужимается: CSS, assets, public — по одной короткой фразе, «остальные файлы» — одна фраза без перечисления; подписи у файлов на экране остаются («sozlama», «aniq versiyalar», «loyiha haqida», «tegmaymiz»). Цель — 40–45 с.

Редактор узбекского: апостроф ASCII, обращение «Siz», без тире; аффикс — при английском слове через апостроф (public'dagi). «root'ni» не берём — оставляем «root qutisini», как в решении урока 2 (`urok-02/05-loyiha-tuzilishi.md`). «varaqdagi belgi» — вкладка в уроках React называется «varaq» (как в уроке 1 HTML), «favicon.svg» остаётся подписью на экране.

### Урок 20, S7 — реплики (слова прежние, деление по точке)

1. uz: «Qo'shgandan keyin maydonlar to'la qolyapti.» · ru: «После добавления поля остаются заполненными.» · en: «After adding, the fields stay filled.»
2. uz: «setName va setPower'ga bo'sh matn beramiz, maydonlar tozalandi.» · ru: «Даём setName и setPower пустой текст — поля очистились.» · en: «We give setName and setPower empty text, and the fields are cleared.»
3. Прежняя вторая реплика без изменений («Bo'sh ism bilan qahramon qo'shilmasin…»).

### Урок 2, «Внутри проекта» — реплики

| | было | стало |
|---|---|---|
| 0 | Endi loyiha papkasini to'liq ochamiz. Fayllar ko'p, lekin har birining o'z ishi bor. | Loyiha papkasini to'liq ochamiz. Har bir faylning o'z ishi bor. |
| 1 | index.html'ni eslaysizmi? U bo'sh edi. Ichida faqat root degan bo'sh div turibdi. Sayt aynan shu qutiga chiziladi. | index.html ichida faqat root degan bo'sh div bor. Sayt aynan shu qutiga chiziladi. |
| 2 | Bu qutiga App'ni kim qo'yadi? main.jsx! U root qutisini topadi va ichiga App'ni chizadi. Ya'ni main.jsx saytni ishga tushiradi. | Bu qutiga App'ni kim qo'yadi? main.jsx! U root qutisini topadi va ichiga App'ni chizadi. |
| 3 | App.jsx esa sahifaning o'zi. Undagi har bir teg brauzerda chiqadi. Biz shu faylda ishlaymiz. | App.jsx esa sahifaning o'zi. Biz shu faylda ishlaymiz. |
| 4 | Ko'rinish CSS fayllarda: App.css faqat App uchun, index.css butun sahifa uchun. | Ko'rinish CSS fayllarda: App.css App uchun, index.css butun sahifa uchun. |
| 5 | assets papkasida rasmlar turadi. App ularni import qatori bilan oladi. | Rasmlar assets papkasida turadi. |
| 6 | public papkasidagi fayllar brauzerga o'zgarmasdan beriladi. Masalan, varaqdagi kichik belgi favicon.svg. | public'dagi fayllar brauzerga o'zgarmasdan beriladi, masalan varaqdagi belgi. |
| 7 | Qolgan fayllarda sozlamalar va loyiha haqida yozuv bor. Ularni hozircha o'zgartirmaymiz, node_modules'ga esa umuman tegmaymiz. | Qolgan fayllar sozlamalar, ularga hozircha tegmaymiz. |

ru: 0 «Откроем папку проекта целиком. У каждого файла своя работа.» · 1 «В index.html только пустой div с id root. Сайт рисуется как раз в эту коробку.» · 2 «Кто кладёт App в эту коробку? main.jsx! Он находит коробку root и рисует в ней App.» · 3 «А App.jsx — это сама страница. Мы работаем в этом файле.» · 4 «Внешний вид — в CSS-файлах: App.css для App, index.css для всей страницы.» · 5 «Картинки лежат в папке assets.» · 6 «Файлы из public браузер получает как есть, например значок на вкладке.» · 7 «Остальные файлы — настройки, их пока не трогаем.»

en: 0 «Let's open the whole project folder. Every file has its own job.» · 1 «index.html holds only an empty div with the id root. The site is drawn right into this box.» · 2 «Who puts App into this box? main.jsx! It finds the root box and draws App inside it.» · 3 «And App.jsx is the page itself. We work in this file.» · 4 «The look lives in CSS files: App.css is for App, index.css is for the whole page.» · 5 «Pictures live in the assets folder.» · 6 «Files in public go to the browser as they are, like the icon on the tab.» · 7 «The other files are settings, we don't touch them for now.»

Лампочка, 2/3 «что это значит» — дописывается то, что ушло из речи:
uz «Zanjirga qarang: index.html, main.jsx, App.jsx va sahifa. Qolgan fayllar sozlamalar, node_modules'ga esa umuman tegmaymiz.» · ru «Посмотри на цепочку: index.html, main.jsx, App.jsx и страница. Остальные файлы — настройки, а node_modules не трогаем вовсе.» · en «Look at the chain: index.html, main.jsx, App.jsx and the page. The other files are settings, and we never touch node_modules.»

## Проверка

`tekshir.mjs` по текстам уроков 2 и 20; сборка обоих уроков; показы глазами в браузере (курсор и реплики в лад, ничего не обрывается); тот же замер до и после.

## Сделано (21.12.2026)

- Урок 20, S7 (`tools/react20/r20-texts.part.jsx`, `r20-screens.jsx`): реплика разделена, курсор добавляет Bo и очищает поля под вторую половину (быстрее, `A.run(B2, null, true)`), третья реплика — после конца добавления.
- Урок 2, S2 (`tools/react2/r2-screens.jsx`, `S2_SCRIPT`): реплика без ожидания — новый необязательный ключ `go` у шага `{ say }` в `GkShow` (`tools/gitkit/gk-screens.jsx`; без `go` всё как раньше, Git не затронут); паузы указателя чуть короче (LTS, msi, загрузка, страница установки).
- Урок 2, S8b: реплики по таблице выше, лампочка 2/3 — по решению; шаги указателя к файлу — 0,3 с вместо 0,7 (указатель доезжает, пока Коди начинает фразу).

Замер после правки (тот же скрипт):

| | было | стало |
|---|---|---|
| Урок 2, «Ставим Node.js» | 68 с (uz) | 49 с (uz), 46 с (ru, en) |
| Урок 2, «Внутри проекта» | 68 с (uz) | 49 с (uz), 43 с (ru), 46 с (en) |
| Урок 20, «Очистка и проверка» | 32 с, тишина 9,9 с | 30 с, тишина 1,9 с |

Кадры показов в фоновом Chrome (1366 × 768): курсор и реплики в лад, ничего не обрывается. `tekshir.mjs` — ошибок 0. Вес: урок 2 — 386 КБ gzip, урок 20 — 363 КБ.
