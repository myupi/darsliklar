Методист + редактор узбекского + программист · **Урок 28 «Загрузка и ошибки»** (`lessons/react/27-zagruzka-i-oshibki.jsx`, n: 27), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-28/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет.

## 1. Методист
- **Знает:**
  - `axios.get` с `.then`, `res.data`, state `[]` (Урок 27);
  - `useEffect` (Урок 25);
  - `? :`, `&&`, `if` + `return` (Урок 15);
  - Network, статусы 200 / 404 (Урок 26).
- **Новое:**
  - state `loading` (`true` → `false`) и `error` (`null` → текст);
  - `.catch((err) => …)`;
  - `.finally(() => setLoading(false))`;
  - три вида экрана: «Yuklanmoqda…», ошибка с кнопкой «Qayta urinish», данные.
- **Цели:**
  1. Пользователь всегда видит, что происходит. Пустой экран — плохо.
  2. `.then` — когда пришёл ответ, `.catch` — когда запрос не удался (нет сети, 404, сервер упал).
  3. `.finally` — в любом случае (загрузка закончилась).
  4. Порядок проверок в JSX: загрузка → ошибка → данные (`if` + `return`).
  5. Кнопка «Qayta urinish» повторяет запрос.
- **Загадка:** «если сервер не ответил — React сам напишет пользователю, что случилось». Разгадка — S3.
- **Дуга (10 экранов):** S1 крючок → S2 показ «загрузка» → S3 показ «ошибка и catch» → S4 поле → S5 показ `finally` → S6 предсказание → S7 сборка трёх видов → S8 найди и почини → S9 своя страница → E1.

### Карточки
- **S1 · HOOK** (переключатель симулятора «Internet: tez / sekin / yo'q»).
  - Страница «Mehmonlar» из Урока 27. Ученик ставит «sekin» и обновляет — 3 секунды белый экран.
  - Ставит «yo'q» — белый экран навсегда; в консоли красное `AxiosError: Network Error`.
  - Коди: «а пользователь думает, сайт сломался». Загадка: Коди надеется, что React сам скажет.
- **S2 · SHOW «Загрузка».**
  - `const [loading, setLoading] = useState(true);`, в `.then` — `setLoading(false)`, вверху JSX: `if (loading) { return <p>Yuklanmoqda…</p>; }`.
  - «sekin»: 3 секунды «Yuklanmoqda…» (спиннер — CSS из Урока 10), потом список.
  - В Components `loading` true → false.
  - Помощь 1-2-3.
- **S3 · SHOW «Ошибка и catch».**
  - «yo'q»: вечное «Yuklanmoqda…» — `.then` не вызывается, в консоли красное. React сам ничего не покажет — разгадка.
  - Добавляем `.catch((err) => { setError("Server javob bermadi"); setLoading(false); })` и `if (error) { return <p>{error}</p>; }`.
  - Теперь человек видит понятный текст. Красная строка в консоли — для программиста, текст — для пользователя.
- **S4 · GAP** (2 раунда, проверка — три режима интернета и адрес 404).
  - R1 — `.¤((err) => setError("…"))` → `catch`. Причины:
    - `then` — второй `then`: срабатывает при **успехе** — при быстром интернете на экране текст ошибки; при «yo'q» вечная загрузка;
    - `error` — `error`: ``TypeError: … .error is not a function`` в `useEffect`, белая страница;
    - `case` — `Catch`.
  - R2 — порядок: `if (¤) { return <p>Yuklanmoqda…</p>; }` → `loading`. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `not` | `!loading` | загрузка показывается после ответа |
    | `error` | `error` | пока грузится — пусто; при «yo'q» вместо ошибки «Yuklanmoqda…» |
    | `setter` | `setLoading` | функция всегда истинна — вечная загрузка |
    | `str` | `"loading"` | строка как true — вечная загрузка |
- **S5 · SHOW «finally».**
  - `setLoading(false)` написан дважды (в `then` и `catch`). `.finally(() => setLoading(false))` — один раз, в любом случае.
  - Кнопка «Qayta urinish» под ошибкой: функция `loadUsers()` (запрос вынесен в функцию), в начале `setLoading(true); setError(null);`.
  - Курсор: «yo'q» → ошибка → «tez» → «Qayta urinish» → список.
- **S6 · PREDICT** (3 раунда, близнецы):
  - нет `setLoading(false)` нигде → вечная загрузка;
  - адрес `/userz` (404) → `.catch` → текст ошибки;
  - `setLoading(false)` только в `.then`, интернет «yo'q» → вечная «Yuklanmoqda…» вместо текста ошибки.
- **S7 · BUILD «Три вида».**
  - Кусочки: `if (loading) {`, `return <p>Yuklanmoqda…</p>;`, `}`, `if (error) {`, `return <p>{error}</p>;`, `}`, `return <ul>…</ul>;`.
  - Лишние: `if (users) {` (пустой массив истинен), `if (!loading) {`.
  - Проверка тремя режимами.
- **S8 · FIX** (3 раунда):
  - R1 — нет `.catch` → вечная загрузка при «yo'q»;
  - R2 — `setLoading(true)` в `finally`;
  - R3 — «Qayta urinish» не сбрасывает `error` → после успеха всё ещё ошибка.
- **S9 · OWN «Yangiliklar».**
  - Страница из Урока 27 получает загрузку, ошибку и «Qayta urinish».
  - Проверка: «tez», «sekin», «yo'q», адрес с опечаткой.
  - Чек-лист: при загрузке текст · при ошибке понятный текст · кнопка повторяет · после успеха ошибки нет.
- **E1** — плашки: loading · .catch · .finally · uch holat · qayta urinish. Мост к публикации.

## 2. Программист
- **`rxengine` / axios:**
  - режимы сети симулятора: задержка 3000 мс; «yo'q» — отказ `AxiosError` с `message: "Network Error"`;
  - 404 — отказ `AxiosError: Request failed with status code 404`.

  Тексты — как в axios 1.x, сверить.
- **Promise:** `.catch`, `.finally` — в движке (добавить в Уроке 27 сразу).
- **StrictMode:** в dev запрос дважды — с `finally` это не ломает (оба ставят `loading` false). Без очистки две загрузки — нормально, не объясняем.
- **Пустой массив истинен** — честно в лишнем кусочке S7 (`if (users)`).

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("28-dars. Yuklanish va xatolar", 'Урок 28. Загрузка и ошибки', 'Lesson 28. Loading and errors')
UI.next → L3("Sayt internetda: GitHub va Vercel", 'Сайт в интернете: GitHub и Vercel', 'Your site online: GitHub and Vercel')
UI.net → L3("Internet", 'Интернет', 'Internet')
UI.netFast → L3("tez", 'быстрый', 'fast')
UI.netSlow → L3("sekin", 'медленный', 'slow')
UI.netOff → L3("yo'q", 'нет', 'off')
```
**S1**
- s1.say[0] uz: "Mehmonlar sahifasi ishlayapti, lekin bu tez internetda. Qani, internetni sekin qilib, sahifani yangilang."
- s1.ask uz: "Internetni «sekin» qiling va sahifani yangilang"
- s1.say[1] uz: "Uch sekund oppoq ekran. Endi internetni butunlay o'chiring va yana yangilang."
- s1.ask2 uz: "Internetni «yo'q» qiling va sahifani yangilang"
- s1.say[2] uz: "Oppoq ekran va hech narsa! Konsolda qizil yozuv, lekin foydalanuvchi konsolni ko'rmaydi. Men aniq bilaman: server javob bermasa, React o'zi nima bo'lganini yozadi. Shundaymi?"
- s1.askDone uz: "Topishmoq: server javob bermasa, React o'zi foydalanuvchiga aytadimi?"

**S2**
- s2.say[0] uz: "Oldin yuklanish. loading holati true'dan boshlanadi, ya'ni yuklanyapti degani. Javob kelganda then ichida false bo'ladi."
- s2.say[1] uz: "Sahifa boshida tekshiramiz: yuklanayotgan bo'lsa, faqat yuklanmoqda yozuvini qaytaramiz. Sekin internet: uch sekund yozuv, keyin ro'yxat."
- s2.help[0] uz: "Components'dagi loading holatiga va yozuvga qarang."
- s2.help[1] uz: "Javob kelguncha foydalanuvchi kutish kerakligini ko'radi."
- s2.help[2] uz: "Liftda qavat raqami yonib turadi, shuning uchun kutishni bilasiz."

**S3**
- s3.say[0] uz: "Endi internet yo'q. Yuklanmoqda yozuvi abadiy qoldi: javob kelmadi va then ishlamadi. React o'zi hech narsa demadi."
- s3.say[1] uz: "Topishmoq yechildi: xatoni biz o'zimiz ushlab, foydalanuvchiga aytamiz. then'dan keyin catch yoziladi, u so'rov muvaffaqiyatsiz bo'lganda ishlaydi."
- s3.say[2] uz: "catch ichida error holatiga tushunarli matn beramiz va yuklanishni tugatamiz. Endi ekranda: server javob bermadi. Qizil yozuv dasturchi uchun, bu matn esa foydalanuvchi uchun."
- s3.help[0] uz: "catch qatoriga va ekrandagi matnga qarang."
- s3.help[1] uz: "then muvaffaqiyatda, catch muvaffaqiyatsizlikda ishlaydi."
- s3.help[2] uz: "Do'konda narsa tugasa, sotuvchi jim turmaydi, «tugadi» deb aytadi."

**S4**
- s4.ask[0] uz: "So'rov muvaffaqiyatsiz bo'lganda nima ishlaydi? then'dan keyingi nomni yozing"
- s4.ask[1] uz: "Yuklanish paytida yozuv chiqsin: shartni yozing"
- s4.no.then uz: "Oz qoldi! Qarang: ro'yxat keldi, ekranda esa xato matni. then faqat javob kelganda ishlaydi. Muvaffaqiyatsizlik uchun boshqa nom kerak."
- s4.no.error uz: "Hechqisi yo'q! Bunday nom yo'q. «Ushlab olish» so'zini ingliz tilida yozing."
- s4.no.case uz: "Unday emas: catch kichik harflar bilan yoziladi."
- s4.no.not uz: "Oz qoldi! Teskari bo'lib qoldi: yozuv ro'yxat kelgandan keyin chiqyapti."
- s4.no.errorCond uz: "Hechqisi yo'q! Bu xato holati. Yuklanish uchun boshqa holat bor."
- s4.no.setter uz: "Unday emas: o'zgartiruvchi funksiya doim true kabi hisoblanadi va yozuv abadiy qoldi. Holatning o'zini yozing."
- s4.no.str uz: "Oz qoldi! Qo'shtirnoqdagi so'z doim true kabi hisoblanadi. Qutining o'zini yozing."
- s4.ok uz: "Barakalla! Tez, sekin va internetsiz, uchala holatda ham ekran tushunarli."

**S5**
- s5.say[0] uz: "setLoading false ikki joyda yozilgan: then'da ham, catch'da ham. finally bor, ya'ni har qanday holatda degani. Bir marta yozamiz."
- s5.say[1] uz: "Xato chiqqanda qayta urinish tugmasi ham kerak. So'rovni loadUsers funksiyasiga ko'chiramiz, u boshida yuklanishni yoqadi va eski xatoni o'chiradi."
- s5.say[2] uz: "Internet yo'q: xato. Internetni yoqamiz, qayta urinish: ro'yxat chiqdi!"
- s5.help[0] uz: "finally qatoriga va qayta urinish tugmasiga qarang."
- s5.help[1] uz: "finally javob kelsa ham, kelmasa ham ishlaydi."
- s5.help[2] uz: "Imtihondan o'tsangiz ham, o'tmasangiz ham, oxirida uyga qaytasiz."

**S6**
- s6.ask uz: "Ekranda nima ko'rinadi? Variantni tanlang"
- s6.right uz: "To'ppa-to'g'ri! Uch holatni yaxshi tushundingiz."
- s6.r[1].why uz: "Qiziq-a? Server to'rt yuz to'rt qaytarsa, axios buni muvaffaqiyatsiz deb hisoblaydi va catch ishlaydi."
- s6.no uz: "Oz qoldi! Yuklanish qayerda tugaydi? Bu holatda then ishlaydimi yoki catch?"

**S7**
- s7.ask uz: "Uch holatli sahifani bo'laklardan yig'ing: yuklanish, xato, ro'yxat"
- s7.no.usersCond uz: "Oz qoldi! Bo'sh massiv ham true kabi hisoblanadi. Shart yuklanishga qarab bo'lsin."
- s7.no.order uz: "Hechqisi yo'q! Ro'yxat qaytarilgandan keyingi qatorlar ishlamaydi. Tekshiruvlar tepada bo'lsin."
- s7.ok uz: "Juda zo'r! Har qanday internetda sahifa nima bo'layotganini aytyapti."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Sahifa yana uch holatni to'g'ri ko'rsatyapti."

**S9**
- s9.say[0] uz: "Endi Yangiliklar sahifangizga ham uch holat qo'shing: yuklanish, tushunarli xato matni va qayta urinish tugmasi."
- s9.ask uz: "loading, error, catch, finally va tugmani yozing"
- s9.no.blank uz: "Oz qoldi! Sekin internetda ekran oppoq turdi."
- s9.no.forever uz: "Hechqisi yo'q! Internet yo'q bo'lganda yuklanish abadiy qoldi."
- s9.no.retry uz: "Unday emas: qayta urinishdan keyin ham eski xato matni turibdi."
- s9.ok uz: "Ajoyib! Saytingiz har qanday internetda o'zini to'g'ri tutadi."

**E1**
- e1.say[0] uz: "Esingizdami, server javob bermasa, React o'zi aytadi degandim? Adashibman! React jim turadi. Xatoni catch bilan ushlab, foydalanuvchiga o'zimiz aytamiz."
- e1.say[1] uz: "Uch holat: yuklanmoqda, xato va ma'lumot. then muvaffaqiyatda, catch muvaffaqiyatsizlikda, finally esa har doim ishlaydi."
- e1.say[2] uz: "Saytimiz deyarli tayyor, lekin u faqat sizning kompyuteringizda. Do'stlaringiz uni qanday ochadi? Keyingi darsda saytni internetga chiqaramiz!"

## 4. Общее решение
1. **«xato»** здесь — про ошибку запроса, не про ответ ученика (правило «xato» о ответе соблюдено). Названия урока и плашек допустимы.
2. **Порядок в JSX** — проверки `loading` и `error` стоят выше основного `return`; всё ниже первого сработавшего `return` не выполняется.
3. **Мост:** Урок 29 — `npm run build`, папка `dist`, `.gitignore`, GitHub, Vercel.
4. **По итогам раунда (`urok-28/04-metodist-otvet.md`):** второй `then` — текст ошибки при успехе (видно сразу); исходы S4 R2 записаны; без «usul»; «true kabi», а не «rost».
