Методист + редактор узбекского + программист · **Урок 26 «Что такое API»** (`lessons/react/25-chto-takoe-api.jsx`, n: 25), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-26/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет. API дома — JSONPlaceholder (решение заказчика).

## 1. Методист
- **Знает:**
  - объекты и массивы объектов (JS, темы 21–22);
  - адрес сайта и ссылки (HTML);
  - `map` с карточками (Урок 17);
  - `useEffect` (Урок 25).
- **Новое (без кода React):**
  - клиент и сервер;
  - запрос и ответ;
  - адрес API (endpoint);
  - JSON — текст в виде объектов и массивов (ключи в двойных кавычках);
  - JSONPlaceholder: `/users`, `/users/1`, `/posts`, `/todos`;
  - вкладка Network.

  `fetch` не проходим (решение заказчика) — код запроса в Уроке 27 через Axios.
- **Цели:**
  1. Данные сайта часто живут не в коде, а на сервере. Сайт спрашивает — сервер отвечает.
  2. API — адрес, по которому сервер отдаёт данные, а не страницу.
  3. JSON читается как объект JavaScript: `[ { "id": 1, "name": "…" } ]`.
  4. Разные адреса — разные данные; `/users/1` — один, `/users` — все.
  5. Запрос идёт не мгновенно — его видно в Network (время, статус 200 / 404).
- **Загадка:** «по адресу API откроется красивая страница с картинками». Разгадка — S3.
- **Дуга (9 экранов):** S1 крючок → S2 показ «клиент и сервер» → S3 показ «адрес API в браузере» → S4 показ «JSON — это объект» → S5 предсказание по JSON → S6 выбор адреса → S7 показ Network → S8 найди в ответе → E1.

### Карточки
- **S1 · HOOK.**
  - Коди открыл приложение погоды: «Toshkent +3°». Коди: «а кто пишет погоду каждый день — программист вручную?».
  - Ученик жмёт «Yangilash» — число меняется. Над приложением сигнальная полоска «→ ?» уходит куда-то за край.
- **S2 · SHOW «Клиент и сервер».**
  - Схема как у Git (`Kompyuter / GitHub`): слева «Brauzer (mijoz)», справа «Server».
  - Запрос — конверт «menga ob-havo kerak» летит вправо, ответ — коробка с данными летит обратно.
  - Слова: so'rov, javob, server, mijoz. Ресторан: официант — API, кухня — сервер.
  - Помощь 1-2-3.
- **S3 · SHOW «Адрес API».**
  - В симуляторе Chrome курсор набирает `https://jsonplaceholder.typicode.com/users`. Открывается не страница с картинками, а текст: квадратные и фигурные скобки, кавычки.
  - Разгадка: «API ma'lumot beradi, sahifa emas; uni chiroyli qilish — bizning ishimiz».
  - JSONPlaceholder — учебный сервер с выдуманными пользователями, бесплатный, без регистрации.
- **S4 · SHOW «JSON — это объект».**
  - Рядом: JSON первого пользователя и тот же объект в «Памяти» JS: `id`, `name`, `email`, `address` (вложенный объект).
  - JSON: ключи в двойных кавычках, массив из 10 объектов (`length 10`).
  - Курсор выделяет `name` → «Leanne Graham».
- **S5 · PREDICT** (3 раунда) по показанному JSON:
  - сколько пользователей в `/users` → 10;
  - что в `users[0].name`;
  - где город → `address.city`.
- **S6 · PICK «Какой адрес?»** (4 раунда, проверка — курсор открывает выбранный, ответ видно):
  - нужен один пользователь номер 3 → `/users/3`;
  - все посты → `/posts`;
  - дела пользователя → `/todos`;
  - адрес с опечаткой `/user` → пустой `{}` / 404.

  Причины по каждому неверному варианту — что пришло.
- **S7 · SHOW «Network».**
  - DevTools → Network: строка запроса `users`, Status 200, Time 180 ms, Preview с тем же JSON.
  - Адрес `/userz` → Status 404, ответ `{}`.
  - Запрос идёт время — сайт должен показать «Yuklanmoqda…» (мост к Уроку 28).
- **S8 · FIND «Найди в ответе»** (3 раунда).
  - Ответ `/users/2` в окне; ученик нажимает в JSON на нужное: имя, город, сайт (`website`). Строка нажимается целиком (имя или значение). Неверное нажатие — какое поле это.
  - Затем строка-подсказка: «в React это будет `user.address.city`» — мост.
- **E1** — плашки: so'rov va javob · API manzili · JSON · 200 va 404. Мост к Axios.

## 2. Программист
- **Ответы JSONPlaceholder** — **копия в уроке** (00-obshchee): `users` (10), `posts` (100 — урезать до 10 для веса, `length` писать честно: в копии 10, в тексте не называть 100), `todos` (урезать). Данные — с настоящего сайта, сверить поля на живом.
- **Симулятор Chrome:** просмотр JSON как в Chrome (тот же «сырой» вид с переключателем «Pretty-print»).
- **Network** — таблица запросов с задержкой 150–300 мс, статусами 200 / 404.
- **Важно:** настоящие запросы урок не шлёт (iframe, платформа).
- **Факт:** у JSONPlaceholder на неизвестный `id` (`/users/99`) — 404 и `{}`. Сверить живьём.
- **Погода в S1** — выдуманное приложение, без настоящего API.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("26-dars. API nima?", 'Урок 26. Что такое API', 'Lesson 26. What is an API')
UI.next → L3("Axios", 'Axios', 'Axios')
UI.client → L3("Brauzer (mijoz)", 'Браузер (клиент)', 'Browser (client)')
UI.server → L3("Server", 'Сервер', 'Server')
```
**S1**
- s1.say[0] uz: "Ob-havo ilovasini ochdim: Toshkentda plyus uch. Har kuni ob-havoni kim yozadi? Dasturchi ertalab turib, kodga qo'lda yozadimi?"
- s1.ask uz: "«Yangilash» tugmasini bosing"
- s1.say[1] uz: "Son o'zgardi va qarang, ilovadan qandaydir chiziq qayergadir uchib ketdi. Ma'lumot kodda emas, uzoqda turibdi. Bugun u qayerdaligini bilamiz."

**S2**
- s2.say[0] uz: "Chapda brauzer, ya'ni mijoz degani. O'ngda server, ma'lumot saqlanadigan kompyuter. Mijoz so'rov yuboradi: menga ob-havo kerak."
- s2.say[1] uz: "Server javob qaytaradi: harorat va shahar. Restoran kabi: siz ofitsiantga aytasiz, oshxona tayyorlaydi, ofitsiant olib keladi. Bu yerda ofitsiant API."
- s2.help[0] uz: "Chapdan o'ngga ketgan so'rovga va qaytgan javobga qarang."
- s2.help[1] uz: "API bu server bilan gaplashish yo'li: qayerga va nima so'rash kerak."
- s2.help[2] uz: "Do'konda sotuvchidan so'raysiz, u ombordan olib beradi."

**S3**
- s3.say[0] uz: "API'ning o'z manzili bor, xuddi sayt kabi. JSONPlaceholder, ya'ni o'quvchilar uchun bepul server degani, foydalanuvchilarni users manzilida beradi."
- s3.say[1] uz: "Menimcha, hozir rasmli chiroyli sahifa ochiladi. Ochamiz."
- s3.say[2] uz: "Rasm ham, tugma ham yo'q, faqat qavslar va qo'shtirnoqlar! API ma'lumot beradi, sahifa emas. Uni chiroyli qilish bizning ishimiz."
- s3.askDone uz: "Topishmoq: API manzilida chiroyli sahifa ochiladimi?"
- s3.help[0] uz: "Manzil satriga va ochilgan matnga qarang."
- s3.help[1] uz: "API manzili ma'lumotni xom holda qaytaradi."
- s3.help[2] uz: "Do'konga mahsulot qutida keladi, javonga chiroyli qilib siz terasiz."

**S4**
- s4.say[0] uz: "Bu matn JSON deyiladi. Diqqat bilan qarang: bu JavaScript obyekti va massivi! Kvadrat qavs massiv, jingalak qavs obyekt."
- s4.say[1] uz: "JSON'da xususiyat nomlari ham qo'shtirnoqda yoziladi. Birinchi foydalanuvchida id, name, email va address bor. address ichida yana obyekt, unda shahar."
- s4.help[0] uz: "JSON'ni va yonidagi Xotira oynasini solishtiring."
- s4.help[1] uz: "JSON bu obyekt va massivlarni matn qilib yuborish usuli."
- s4.help[2] uz: "Qutiga yopishtirilgan ro'yxat kabi: nima bor, nechta bor."

**S5**
- s5.ask uz: "JSON'ga qarab javob bering"
- s5.right uz: "To'ppa-to'g'ri! JSON'ni o'qishni bilasiz."
- s5.r[2].why uz: "Qiziq-a? Shahar to'g'ridan-to'g'ri foydalanuvchida emas, address ichida turibdi. Oldin address, keyin city."
- s5.no uz: "Oz qoldi! Qavslarga qarang: qaysi biri massiv, qaysi biri obyekt?"

**S6**
- s6.ask uz: "Kerakli ma'lumot qaysi manzilda? Tanlang"
- s6.no.all uz: "Oz qoldi! Bu manzil hammasini beradi. Bittasi uchun oxiriga raqam qo'shiladi."
- s6.no.other uz: "Hechqisi yo'q! Bu manzil boshqa ma'lumotni beradi. Qarang, nima keldi."
- s6.no.typo uz: "Unday emas: bunday manzil yo'q, server bo'sh javob qaytardi."
- s6.ok uz: "Barakalla! Manzil aynan kerakli ma'lumotni berdi."

**S7**
- s7.say[0] uz: "So'rovni ko'z bilan ko'rsa bo'ladi. DevTools'da Network bo'limi: mana users so'rovi. Status ikki yuz, ya'ni hammasi yaxshi degani. Vaqti bir yuz sakson millisekund."
- s7.say[1] uz: "Manzilni adashib yozamiz: status to'rt yuz to'rt, ya'ni topilmadi degani. So'rov vaqt oladi va har doim ham muvaffaqiyatli bo'lmaydi. Buni keyinroq hisobga olamiz."
- s7.help[0] uz: "Network'dagi Status va Time ustunlariga qarang."
- s7.help[1] uz: "Ikki yuz bu muvaffaqiyat, to'rt yuz to'rt bu topilmadi."
- s7.help[2] uz: "Xat yuborasiz: ba'zan tez keladi, ba'zan esa «bunday manzil yo'q» deb qaytadi."

**S8**
- s8.ask uz: "Javobdan kerakli joyni bosing"
- s8.no.wrong uz: "Oz qoldi! Bu boshqa xususiyat. Nomiga qarang."
- s8.no.nested uz: "Hechqisi yo'q! Bu ichma-ich obyekt. Uning ichidan kerakli xususiyatni toping."
- s8.ok uz: "Barakalla! React'da buni user nuqta address nuqta city deb olamiz."

**E1**
- e1.say[0] uz: "Esingizdami, API manzilida chiroyli sahifa ochiladi degandim? Adashibman! API faqat ma'lumot beradi, JSON ko'rinishida. Uni chiroyli kartochkalarga aylantirish bizning ishimiz."
- e1.say[1] uz: "Mijoz so'raydi, server javob beradi. Har bir ma'lumotning o'z manzili bor. Network'da so'rov, uning statusi va vaqti ko'rinadi."
- e1.say[2] uz: "Bu ma'lumotni React ilovamizga qanday olib kelamiz? Keyingi darsda Axios kutubxonasi bilan!"

## 4. Общее решение
1. **9 экранов без кода** — урок про понятие. Поле ввода не нужно; «найди в ответе» нажатием.
2. **«Mijoz»** — термин один раз; дальше «brauzer».
3. **Цифры статусов в речи словами** («ikki yuz», «to'rt yuz to'rt») — правило озвучки.
4. **Мост:** Урок 27 — `npm install axios`, `axios.get(".../users")` в `useEffect`, список карточек.
5. **По итогам раунда (`urok-26/04-metodist-otvet.md`):** ключ JSON — «xususiyat» («kalit» — только словарь i18n); строка в S8 нажимается целиком.
