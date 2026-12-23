Методист + редактор узбекского + программист · **Урок 27 «Axios»** (`lessons/react/26-axios.jsx`, n: 26), сценарий
14.12.2026 · по `00-obshchee.md` · обсуждение — `urok-27/` · **Итог:** решение после одного раунда трёх ролей; независимой оценки нет. `fetch` не проходим — только Axios (заказчик).

## 1. Методист
- **Знает:**
  - API, JSON, JSONPlaceholder (Урок 26);
  - `useEffect` с `[]` (Урок 25);
  - `useState` с массивом;
  - `map` с карточками и `key` (Уроки 16–17);
  - `npm install` (Урок 9).
- **Новое:**
  - `npm install axios`;
  - `axios.get(url)`;
  - `.then((res) => …)`;
  - `res.data`;
  - запрос в `useEffect(…, [])`;
  - ответ в state;
  - запрос одного по `id` из `useParams` (Урок 23).
- **Цели:**
  1. Запрос пишется в `useEffect` с `[]` — один раз при открытии, а не в теле (иначе запрос → set → перерисовка → запрос…).
  2. Ответ приходит позже: `.then` — «когда придёт ответ, сделай это».
  3. Нужные данные — в `res.data`, не в `res`.
  4. Пока ответа нет, state пустой (`[]`) — `map` пустого массива ничего не рисует, ошибки нет.
  5. В dev запрос в Network виден дважды — StrictMode (Урок 25).
- **Загадка:** «`const users = axios.get(url)` — и в `users` сразу пользователи». Разгадка — S3.
- **Дуга (10 экранов):** S1 крючок → S2 показ «установка и первый запрос» → S3 показ «ответ приходит потом» → S4 поле → S5 показ «в state и на страницу» → S6 предсказание → S7 сборка «один пользователь» → S8 найди и почини → S9 своя страница постов → E1.

### Карточки
- **S1 · HOOK.**
  - Коди хочет страницу «Mehmonlar» — список игроков с JSONPlaceholder. Копирует JSON из браузера и вставляет руками массив из 10 объектов в код.
  - Ученик жмёт «Serverda yangi mehmon» (на сервере добавился 11-й) — на странице всё ещё 10. Подводка: данные надо **просить у сервера**, а не копировать.
- **S2 · SHOW «Установка и первый запрос».**
  - Терминал: `npm install axios`.
  - `import axios from "axios";`. В `useEffect(() => { axios.get("https://jsonplaceholder.typicode.com/users").then((res) => { console.log(res.data); }); }, []);`.
  - Network: запрос `users` 200; консоль: массив из 10 (в dev — две строки, напомнить Урок 25 одной фразой).
  - Помощь 1-2-3.
- **S3 · SHOW «Ответ приходит потом».**
  - Коди пишет как в загадке: `const users = axios.get(url); console.log(users);` → в консоли `Promise {<pending>}`.
  - Лента времени: строка `axios.get` → отправлен → код идёт дальше → через 180 мс ответ → `.then`.
  - Разгадка: «axios darrov ma'lumot bermaydi, «keyin beraman» va'dasini beradi».
  - Термин Promise — одной фразой («va'da»), без теории.
- **S4 · GAP** (2 раунда, скрытый прогон с другим адресом).
  - R1 — `axios.¤(url)` → `get`. Причины:
    - `post` — `post`: другой запрос, ответ «201» и новый объект;
    - `case` — `Get`;
    - `fetch` — `fetch`: ``TypeError: axios.fetch is not a function``.
  - R2 — `.then((res) => console.log(¤))` → `res.data`. Причины:

    | Ключ | Что ввёл ученик | Что видно |
    |---|---|---|
    | `res` | `res` | весь ответ: `status`, `headers`, `data` — «данные внутри `data`» |
    | `users` | `users` | ``Uncaught (in promise) ReferenceError: users is not defined`` |
    | `json` | `res.json` | `undefined` |
- **S5 · SHOW «В state и на страницу».**
  - `const [users, setUsers] = useState([]);`, в `.then` — `setUsers(res.data)`, в JSX — `users.map((u) => <li key={u.id}>{u.name}</li>)`.
  - Сначала пусто (миг), потом 10 имён. Курсор жмёт «Serverda yangi mehmon» и обновляет страницу — 11. Карточки из Урока 17 — `UserCard`.
- **S6 · PREDICT** (3 раунда, близнецы):
  - `useState()` без `[]` и `users.map` до ответа → красная ``Cannot read properties of undefined (reading 'map')``;
  - `setUsers(res)` → ошибка `map is not a function`;
  - запрос в теле без `useEffect` → в Network запросы бегут без конца.
- **S7 · BUILD «Один пользователь».** Страница `/user/:id` (Урок 23):
  - кусочки: `const { id } = useParams();`, `const [user, setUser] = useState(null);`, `useEffect(() => {`, `` axios.get(`https://jsonplaceholder.typicode.com/users/${id}`) ``, `.then((res) => setUser(res.data));`, `}, [id]);`, `{user && <h1>{user.name}</h1>}`;
  - лишние: `"…/users/id"`, `}, []);`, `<h1>{user.name}</h1>` без проверки.

  Проверка: `/user/3` → «Clementine Bauch», переход на `/user/5` по ссылке → меняется (поэтому `[id]`).
- **S8 · FIX** (3 раунда):
  - R1 — запрос в теле компонента → в `useEffect`;
  - R2 — `setUsers(res)`;
  - R3 — `useState()` → `useState([])`.
- **S9 · OWN «Посты».**
  - Страница «Yangiliklar»: `GET /posts`, первые 5 (`res.data.slice(0, 5)` дать готовым), заголовок и текст карточкой.
  - Чек-лист: запрос в `useEffect` с `[]` · в state `res.data` · начальное `[]` · `key` · Network 200.
- **E1** — плашки: axios.get · .then · res.data · useEffect([]) · boshida []. Мост к загрузке и ошибкам.

## 2. Программист
- **`rxengine`:** честная маленькая копия `axios`:
  - `get` / `post` → Promise;
  - объект ответа `{ data, status, statusText, headers, config }`;
  - задержка 150–300 мс;
  - ответы — копия JSONPlaceholder из Урока 26;
  - `post` → 201 и `{ id: 11 }` (как на настоящем).
- **Promise и `.then`** — в `tools/jsengine` нет (проверено): добавить микрозадачи, `then`, для Урока 28 — `catch` и `finally`, вид `Promise {<pending>}`; с тестами.
- **Консоль `Promise {<pending>}`** — вид как в Chrome.
- **`Cannot read properties of undefined (reading 'map')`** — текст Chrome.
- **«Serverda yangi mehmon»** — меняет копию данных учебного сервера (не код урока). Настоящий JSONPlaceholder запись не сохраняет — это сказано в s5.help[1].
- **`slice(0, 5)`** — новый метод, даём готовым в строке, без разбора.

## 3. Тексты (узбекский дословно)
```
META.lessonTitle → L3("27-dars. Axios", 'Урок 27. Axios', 'Lesson 27. Axios')
UI.next → L3("Yuklanish va xatolar", 'Загрузка и ошибки', 'Loading and errors')
```
**S1**
- s1.say[0] uz: "Salom! Mehmonlar sahifasini yasayapman. Brauzerdan JSON'ni nusxalab, kodga qo'ydim: o'nta mehmon. Qani, serverga yangi mehmon qo'shing-chi."
- s1.ask uz: "«Serverda yangi mehmon» tugmasini bosing"
- s1.say[1] uz: "Serverda o'n bitta, bizda esa hali ham o'nta! Nusxa eskirib qoldi. Ma'lumotni nusxalamaymiz, har safar serverdan so'raymiz. Buni qanday qilamiz?"

**S2**
- s2.say[0] uz: "So'rov yuborish uchun axios kutubxonasini o'rnatamiz. npm install axios."
- s2.say[1] uz: "axios nuqta get, ya'ni olib kel degani. Qavs ichida API manzili. Keyin nuqta then va strelkali funksiya: javob kelganda nima qilish kerakligi."
- s2.say[2] uz: "Hammasi useEffect ichida, bo'sh massiv bilan, ya'ni sahifa ochilganda bir marta degani. Network'da so'rov, konsolda o'nta mehmon. Ikki marta chiqqani esa StrictMode tekshiruvi."
- s2.help[0] uz: "get qatoriga, then'ga va Network'dagi so'rovga qarang."
- s2.help[1] uz: "get so'rov yuboradi, then esa javob kelganda ishlaydi."
- s2.help[2] uz: "Pitsa buyurtma qilgandek: qo'ng'iroq qilasiz, kelganda eshikni ochasiz."

**S3**
- s3.say[0] uz: "Ishonchim komil: then shart emas, javobni darrov qutiga solaman. Konsolga qaraymiz."
- s3.say[1] uz: "Promise va pending, ya'ni va'da, hali kutilyapti degani! So'rov ketdi, kod esa kutmay davom etdi. Javob sal keyin keladi."
- s3.say[2] uz: "Topishmoq yechildi: axios ma'lumotni darrov bermaydi, keyin beraman deb va'da beradi. Javob kelganda then ishlaydi."
- s3.askDone uz: "Topishmoq: axios.get javobni darrov qutiga beradimi?"
- s3.help[0] uz: "Vaqt lentasiga qarang: so'rov, keyingi qatorlar, keyin javob."
- s3.help[1] uz: "So'rov vaqt oladi, shuning uchun javob then ichida ishlatiladi."
- s3.help[2] uz: "Do'kondan narsa buyurtma qilsangiz, chek darrov, narsaning o'zi keyin keladi."

**S4**
- s4.ask[0] uz: "axios nuqtadan keyin kerakli nomni yozing: u serverdan ma'lumot olib kelsin"
- s4.ask[1] uz: "Konsolga faqat mehmonlar massivi chiqsin: javobdan nimani olamiz?"
- s4.no.post uz: "Oz qoldi! post serverga yangi narsa yuboradi. Olib kelish uchun boshqa nom kerak."
- s4.no.case uz: "Hechqisi yo'q! get kichik harflar bilan yoziladi."
- s4.no.fetch uz: "Unday emas: axios'da bunday nom yo'q. Biz axios bilan ishlayapmiz."
- s4.no.res uz: "Oz qoldi! Butun javob chiqdi: status, sarlavhalar va boshqalar. Mehmonlar uning data qismida."
- s4.no.users uz: "Hechqisi yo'q! Bunday quti yo'q. Javob res nomi bilan keladi."
- s4.no.json uz: "Unday emas: axios'da bunday qism yo'q. Ma'lumot data ichida."
- s4.ok uz: "Barakalla! Konsolda mehmonlar massivi."

**S5**
- s5.say[0] uz: "Endi sahifaga chiqaramiz. users holati bo'sh massivdan boshlanadi. then ichida setUsers'ga res nuqta data beramiz, keyin map bilan ro'yxat."
- s5.say[1] uz: "Ochilganda bir lahza bo'sh, keyin o'nta ism! Serverga yana mehmon qo'shamiz va sahifani yangilaymiz: o'n bitta. Endi nusxa eskirmaydi."
- s5.help[0] uz: "useState'dagi bo'sh massivga va setUsers chaqiruviga qarang."
- s5.help[1] uz: "Javob holatga tushadi, holat o'zgarsa sahifa qayta chiziladi. Bu darsdagi o'quv server. Haqiqiy JSONPlaceholder yangi mehmonni saqlamaydi."
- s5.help[2] uz: "Pochta qutisi bo'sh turadi, xat kelsa, uni ko'rasiz."

**S6**
- s6.ask uz: "Nima bo'ladi? Variantni tanlang"
- s6.right uz: "To'ppa-to'g'ri! So'rov va holat qanday bog'lanishini tushundingiz."
- s6.r[2].why uz: "Qiziq-a? So'rov komponent ichida bo'lsa, javob holatni o'zgartiradi, sahifa qayta chiziladi va yana so'rov ketadi. Shuning uchun so'rov useEffect ichida."
- s6.no uz: "Oz qoldi! Holat nimadan boshlanadi? So'rov qayerda yozilgan?"

**S7**
- s7.ask uz: "Bitta mehmon sahifasini bo'laklardan yig'ing"
- s7.no.literal uz: "Oz qoldi! Manzil oxirida id so'zining o'zi turibdi. Qiymatni dollar va jingalak qavs bilan qo'ying."
- s7.no.emptyDeps uz: "Hechqisi yo'q! Boshqa mehmonga o'tganda sahifa yangilanmadi. Massivga id kerak."
- s7.no.noCheck uz: "Unday emas: javob kelguncha user bo'sh va qizil yozuv chiqdi. Oldin user bormi, tekshiring."
- s7.ok uz: "Juda zo'r! Har bir mehmonning o'z sahifasi."

**S8**
- s8.ask uz: "Buzilgan qatorni bosing va tuzating"
- s8.no.below uz: "Bu qator yaxshi. Boshqasini qarang."
- s8.ok uz: "Barakalla! Mehmonlar yana chiqyapti."

**S9**
- s9.say[0] uz: "Endi Yangiliklar sahifasi! posts manzilidan yangiliklarni oling va birinchi beshtasini kartochka qilib chiqaring."
- s9.ask uz: "Holatni, useEffect'ni va ro'yxatni yozing"
- s9.no.loop uz: "Oz qoldi! So'rovlar to'xtamay ketyapti. So'rov useEffect ichida bo'lsin."
- s9.no.noData uz: "Hechqisi yo'q! Holatga butun javob tushdi. data qismini oling."
- s9.no.startEmpty uz: "Unday emas: javob kelguncha qizil yozuv chiqdi. Holat bo'sh massivdan boshlansin."
- s9.ok uz: "Ajoyib! Saytingizda serverdan kelgan yangiliklar."

**E1**
- e1.say[0] uz: "Esingizdami, axios javobni darrov qutiga beradi degandim? Adashibman! U va'da beradi, javob esa keyin keladi. Uni then ichida olamiz."
- e1.say[1] uz: "So'rov useEffect ichida, bo'sh massiv bilan. Ma'lumot res nuqta data ichida, u holatga tushadi. Holat esa bo'sh massivdan boshlanadi."
- e1.say[2] uz: "Javob kelguncha sahifa bo'sh turdi. Internet sekin bo'lsa yoki server ishlamasa-chi? Keyingi darsda yuklanish va xatolar!"

## 4. Общее решение
1. **Promise — «va'da»** одной фразой; ни `async/await`, ни теории очереди.
2. **`res.data`** — главная ошибка новичков, отдельный раунд и раунд «найди и почини».
3. **`{user && …}`** — из Урока 15, применение на месте.
4. **Мост:** Урок 28 — медленный интернет (3 с) и выключенный сервер в симуляторе.
5. **По итогам раунда (`urok-27/04-metodist-otvet.md`):** без «usul»; исходы S4 записаны; Promise в движок добавить; «yangi mehmon» — учебный сервер, это сказано в лампочке.
