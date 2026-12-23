// ТЕКСТЫ УРОКА 27 «Axios». Узбекский — дословно из решения (docs/resheniya-react/urok-27.md, раздел 3; раунд — urok-27/),
// русский и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, ask показов, askDone, s4.ph /
// hints / no (empty, cyr, syntax, other), s6.q / o / askTwin / askDone, s7.askDone / goal / hints / no.place, s8.goal /
// askFix / askDone / hints / last / no.fix, s9.askDone / ph / hints / checks / ready / no (empty, cyr, syntax, loopDeps,
// many, few, other), e1.ask / roles, подписи сервера и ленты времени.
Object.assign(UI, {
  slot: L3("Bu yerga", 'Сюда', 'Here'),
  srv: L3("Server", 'Сервер', 'Server'),
  srvN: L3("mehmonlar: {n} ta", 'гостей: {n}', 'guests: {n}'),
  add: L3("Serverda yangi mehmon", 'Новый гость на сервере', 'New guest on the server'),
  cnt: L3("Serverda: {a} ta · Sahifada: {b} ta", 'На сервере: {a} · На странице: {b}', 'On the server: {a} · On the page: {b}'),
  reload: L3("Sahifa yangilandi", 'Страница обновлена', 'Page reloaded'),
  timeT: L3("Vaqt", 'Время', 'Time'),
  tGet: L3("axios.get: so'rov ketdi", 'axios.get: запрос ушёл', 'axios.get: request sent'),
  tNext: L3("keyingi qator: Promise", 'следующая строка: Promise', 'next line: Promise'),
  tWait: L3("180 ms kutish", 'ждём 180 мс', 'waiting 180 ms'),
  tAns: L3("javob keldi: then", 'ответ пришёл: then', 'response came: then'),
  runT: L3("Sinov", 'Проверка', 'Test'),
  ready: L3("Tayyor qism", 'Готовый кусок', 'Ready part'),
  done5: L3("Kod tayyor", 'Код готов', 'Code ready')
});
const NO_SYNTAX = L3("Hechqisi yo'q! Qizil oyna chiqdi: Vite faylni o'qiy olmadi. Qavslar juftini tekshiring.", 'Ничего страшного! Вышло красное окно: Vite не смог прочитать файл. Проверь пары скобок.', 'No problem! A red window appeared: Vite could not read the file. Check the pairs of brackets.');
const NO_EMPTY = L3("Oldin maydonga yozing.", 'Сначала напиши в поле.', 'First write in the field.');
const NO_CYR = L3("Hechqisi yo'q! Kodda faqat lotin harflari bo'ladi.", 'Ничего страшного! В коде только латинские буквы.', 'No problem! Code uses only Latin letters.');
const C = {
  s1: {
    eyebrow: L3("Mehmonlar sahifasi", 'Страница гостей', 'The guests page'),
    say: [
      L3("Salom! Mehmonlar sahifasini yasayapman. Brauzerdan JSON'ni nusxalab, kodga qo'ydim: o'nta mehmon. Qani, serverga yangi mehmon qo'shing-chi.", 'Привет! Делаю страницу гостей. Скопировал JSON из браузера и вставил в код: десять гостей. Ну-ка, добавь на сервер нового гостя.', 'Hi! I am making a guests page. I copied the JSON from the browser and pasted it into the code: ten guests. Come on, add a new guest on the server.'),
      L3("Serverda o'n bitta, bizda esa hali ham o'nta! Nusxa eskirib qoldi. Ma'lumotni nusxalamaymiz, har safar serverdan so'raymiz. Buni qanday qilamiz?", 'На сервере одиннадцать, а у нас всё ещё десять! Копия устарела. Данные не копируем, а каждый раз спрашиваем у сервера. Как это сделать?', 'Eleven on the server, and we still have ten! The copy is out of date. We do not copy data, we ask the server every time. How do we do that?')
    ],
    ask: L3("«Serverda yangi mehmon» tugmasini bosing", 'Нажми «Новый гость на сервере»', 'Press «New guest on the server»'),
    askDone: L3("Nusxa eskirdi: ma'lumotni serverdan so'raymiz", 'Копия устарела: данные спрашиваем у сервера', 'The copy is out of date: we ask the server for data')
  },
  s2: {
    eyebrow: L3("Birinchi so'rov", 'Первый запрос', 'The first request'),
    say: [
      L3("So'rov yuborish uchun axios kutubxonasini o'rnatamiz. npm install axios.", 'Чтобы отправлять запросы, ставим библиотеку axios. npm install axios.', 'To send requests, we install the axios library. npm install axios.'),
      L3("axios nuqta get, ya'ni olib kel degani. Qavs ichida API manzili. Keyin nuqta then va strelkali funksiya: javob kelganda nima qilish kerakligi.", 'axios точка get, то есть «принеси». В скобках адрес API. Потом точка then и стрелочная функция: что сделать, когда придёт ответ.', 'axios dot get, that is, bring it. The API address goes in the brackets. Then dot then and an arrow function: what to do when the response comes.'),
      L3("Hammasi bo'sh massivli useEffect ichida, ya'ni ochilganda bir marta degani. Network'da so'rov, konsolda o'nta mehmon. Ikki marta chiqqani StrictMode tekshiruvi.", 'Всё внутри useEffect с пустым массивом, то есть один раз при открытии. В Network запрос, в консоли десять гостей. Два раза — проверка StrictMode.', 'Everything is inside useEffect with an empty array, that is, once on opening. Network shows the request, the console ten guests. Twice is the StrictMode check.')
    ],
    ask: L3("Kodi so'rov yuboradi", 'Коди отправляет запрос', 'Kodi sends a request'),
    askDone: L3("axios.get so'raydi, then javobni oladi", 'axios.get спрашивает, then получает ответ', 'axios.get asks, then gets the response'),
    help: [
      L3("get qatoriga, then'ga va Network'dagi so'rovga qarang.", 'Посмотри на строку get, на then и на запрос в Network.', 'Look at the get line, at then and at the request in Network.'),
      L3("get so'rov yuboradi, then esa javob kelganda ishlaydi.", 'get отправляет запрос, а then срабатывает, когда пришёл ответ.', 'get sends the request, and then runs when the response comes.'),
      L3("Pitsa buyurtma qilgandek: qo'ng'iroq qilasiz, kelganda eshikni ochasiz.", 'Как заказ пиццы: звонишь, а когда привезут, открываешь дверь.', 'Like ordering pizza: you call, and when it arrives, you open the door.')
    ]
  },
  s3: {
    eyebrow: L3("Javob keyin keladi", 'Ответ приходит потом', 'The response comes later'),
    say: [
      L3("Ishonchim komil: then shart emas, javobni darrov qutiga solaman. Konsolga qaraymiz.", 'Я уверен: then не нужен, положу ответ в коробку сразу. Смотрим в консоль.', 'I am sure: then is not needed, I will put the response in a box right away. Let us look at the console.'),
      L3("Promise va pending, ya'ni va'da, hali kutilyapti degani! So'rov ketdi, kod esa kutmay davom etdi. Javob sal keyin keladi.", 'Promise и pending — то есть обещание, ещё ждём! Запрос ушёл, а код не стал ждать и пошёл дальше. Ответ придёт чуть позже.', 'Promise and pending, that is, a promise that is still waiting! The request went out, and the code went on without waiting. The response comes a bit later.'),
      L3("Topishmoq yechildi: axios ma'lumotni darrov bermaydi, keyin beraman deb va'da beradi. Javob kelganda then ishlaydi.", 'Загадка решена: axios не даёт данные сразу, он обещает дать их потом. Когда ответ придёт, сработает then.', 'Riddle solved: axios does not give the data right away, it promises to give it later. When the response comes, then runs.')
    ],
    ask: L3("Kodi then'siz yozadi", 'Коди пишет без then', 'Kodi writes it without then'),
    askDone: L3("Topishmoq: axios.get javobni darrov qutiga beradimi?", 'Загадка: axios.get сразу кладёт ответ в коробку?', 'Riddle: does axios.get put the response in the box right away?'),
    help: [
      L3("Vaqt lentasiga qarang: so'rov, keyingi qatorlar, keyin javob.", 'Посмотри на ленту времени: запрос, следующие строки, потом ответ.', 'Look at the time strip: the request, the next lines, then the response.'),
      L3("So'rov vaqt oladi, shuning uchun javob then ichida ishlatiladi.", 'Запрос занимает время, поэтому ответ используют внутри then.', 'A request takes time, so the response is used inside then.'),
      L3("Do'kondan narsa buyurtma qilsangiz, chek darrov, narsaning o'zi keyin keladi.", 'Если заказываешь вещь в магазине, чек дают сразу, а сама вещь приходит потом.', 'When you order something from a shop, you get the receipt right away, and the thing itself comes later.')
    ]
  },
  s4: {
    eyebrow: L3("Kerakli nom", 'Нужное имя', 'The right name'),
    ask: [
      L3("axios nuqtadan keyin kerakli nomni yozing: u serverdan ma'lumot olib kelsin", 'Напиши после axios с точкой нужное имя: пусть оно приносит данные с сервера', 'Write the right name after axios and the dot: it should bring data from the server'),
      L3("Konsolga faqat mehmonlar massivi chiqsin: javobdan nimani olamiz?", 'Пусть в консоль выйдет только массив гостей: что берём из ответа?', 'Only the guests array should go to the console: what do we take from the response?')
    ],
    askDone: L3("Konsolda mehmonlar massivi", 'В консоли массив гостей', 'The guests array is in the console'),
    ph: [L3("nom", 'имя', 'name'), L3("nima?", 'что?', 'what?')],
    hints: [
      [
        L3("axios nuqtadan keyin qaysi so'z olib kel degani?", 'Какое слово после axios с точкой значит «принеси»?', 'Which word after axios and the dot means bring it?'),
        L3("Olib kelish inglizcha get. post esa yuborish.", 'Принести по-английски get. А post — это отправить.', 'To bring is get in English. And post means to send.'),
        L3("Kichik harflar bilan get deb yozing.", 'Напиши get маленькими буквами.', 'Write get in small letters.')
      ],
      [
        L3("Javob res nomi bilan keladi. Uning qaysi qismida mehmonlar bor?", 'Ответ приходит под именем res. В какой его части гости?', 'The response comes with the name res. Which part of it has the guests?'),
        L3("Javobda status, headers va data bor. Mehmonlar data ichida.", 'В ответе есть status, headers и data. Гости внутри data.', 'The response has status, headers and data. The guests are inside data.'),
        L3("res nuqta data deb yozing.", 'Напиши res точка data.', 'Write res dot data.')
      ]
    ],
    no: {
      post: L3("post serverga yangi narsa yuboradi. Olib kelish uchun boshqa nom kerak.", 'post отправляет на сервер новое. Чтобы принести, нужно другое имя.', 'post sends something new to the server. To bring data you need a different name.'),
      case: L3("Hechqisi yo'q! get kichik harflar bilan yoziladi.", 'Ничего страшного! get пишется маленькими буквами.', 'No problem! get is written in small letters.'),
      fetch: L3("Unday emas: axios'da bunday nom yo'q. Biz axios bilan ishlayapmiz.", 'Не так: у axios нет такого имени. Мы работаем с axios.', 'Not quite: axios has no such name. We are working with axios.'),
      res: L3("Butun javob chiqdi: status, sarlavhalar va boshqalar. Mehmonlar uning data qismida.", 'Вышел весь ответ: status, заголовки и прочее. Гости в его части data.', 'The whole response came out: status, headers and more. The guests are in its data part.'),
      users: L3("Hechqisi yo'q! Bunday quti yo'q. Javob res nomi bilan keladi.", 'Ничего страшного! Такой коробки нет. Ответ приходит под именем res.', 'No problem! There is no such box. The response comes with the name res.'),
      json: L3("Unday emas: axios'da bunday qism yo'q. Ma'lumot data ichida.", 'Не так: у axios нет такой части. Данные внутри data.', 'Not quite: axios has no such part. The data is inside data.'),
      other: L3("Konsolga mehmonlar massivi chiqmadi. Javobning data qismini oling.", 'В консоль не вышел массив гостей. Возьми часть data из ответа.', 'The guests array did not go to the console. Take the data part of the response.'),
      empty: NO_EMPTY, cyr: NO_CYR, syntax: NO_SYNTAX
    },
    ok: L3("Barakalla! Konsolda mehmonlar massivi.", 'Молодец! В консоли массив гостей.', 'Well done! The guests array is in the console.')
  },
  s5: {
    eyebrow: L3("Sahifaga chiqaramiz", 'Выводим на страницу', 'Showing it on the page'),
    say: [
      L3("Endi sahifaga chiqaramiz. users holati bo'sh massivdan boshlanadi. then ichida setUsers'ga res nuqta data beramiz, keyin map bilan ro'yxat.", 'Теперь выводим на страницу. Состояние users начинается с пустого массива. Внутри then отдаём setUsers res точка data, потом список через map.', 'Now we show it on the page. The users state starts as an empty array. Inside then we give setUsers res dot data, then a list with map.'),
      L3("Ochilganda bir lahza bo'sh, keyin o'nta ism! Serverga yana mehmon qo'shamiz va sahifani yangilaymiz: o'n bitta. Endi nusxa eskirmaydi.", 'При открытии на миг пусто, потом десять имён! Добавим на сервер ещё гостя и обновим страницу: одиннадцать. Теперь копия не устаревает.', 'On opening it is empty for a moment, then ten names! Let us add another guest on the server and reload the page: eleven. Now the copy never goes out of date.')
    ],
    ask: L3("Javob holatga va sahifaga", 'Ответ в состояние и на страницу', 'The response goes to the state and the page'),
    askDone: L3("Sahifa serverdan oladi: o'n bitta mehmon", 'Страница берёт с сервера: одиннадцать гостей', 'The page takes from the server: eleven guests'),
    help: [
      L3("useState'dagi bo'sh massivga va setUsers chaqiruviga qarang.", 'Посмотри на пустой массив в useState и на вызов setUsers.', 'Look at the empty array in useState and at the setUsers call.'),
      L3("Javob holatga tushadi, holat o'zgarsa sahifa qayta chiziladi. Bu darsdagi o'quv server. Haqiqiy JSONPlaceholder yangi mehmonni saqlamaydi.", 'Ответ попадает в состояние, а когда состояние меняется, страница перерисовывается. Это учебный сервер урока. Настоящий JSONPlaceholder нового гостя не сохраняет.', 'The response goes into the state, and when the state changes the page is redrawn. This is the lesson training server. The real JSONPlaceholder does not save the new guest.'),
      L3("Pochta qutisi bo'sh turadi, xat kelsa, uni ko'rasiz.", 'Почтовый ящик стоит пустой, а когда приходит письмо, ты его видишь.', 'A mailbox stands empty, and when a letter comes, you see it.')
    ]
  },
  s6: {
    eyebrow: L3("Nima bo'ladi?", 'Что будет?', 'What happens?'),
    ask: L3("Nima bo'ladi? Variantni tanlang", 'Что будет? Выбери вариант', 'What happens? Choose an option'),
    askTwin: L3("Shunga o'xshash yana bittasi", 'Ещё один похожий', 'One more like it'),
    askDone: L3("So'rov va holat bog'landi", 'Запрос и состояние связаны', 'The request and the state are connected'),
    q: {
      page: L3("Sahifa ochilgach nima ko'rinadi?", 'Что видно после открытия страницы?', 'What do you see after the page opens?'),
      net: L3("npm run dev: Network'da nechta so'rov bo'ladi?", 'npm run dev: сколько запросов будет в Network?', 'npm run dev: how many requests will Network show?')
    },
    o: {
      list: L3("Darrov o'nta ism", 'Сразу десять имён', 'Ten names right away'),
      empty: L3("Bo'sh ro'yxat qoladi", 'Остаётся пустой список', 'The list stays empty'),
      emptyThen: L3("Oldin bo'sh, keyin o'nta ism", 'Сначала пусто, потом десять имён', 'Empty first, then ten names'),
      crashMap: L3("Oq sahifa: reading 'map'", "Белая страница: reading 'map'", "White page: reading 'map'"),
      crashNotFn: L3("Oldin bo'sh, keyin oq sahifa: map is not a function", 'Сначала пусто, потом белая страница: map is not a function', 'Empty first, then a white page: map is not a function'),
      promise: L3("Sahifada Promise {<pending>}", 'На странице Promise {<pending>}', 'Promise {<pending>} on the page'),
      nothing: L3("Hech narsa, sarlavha ham yo'q", 'Ничего, даже заголовка нет', 'Nothing, not even the heading'),
      none: L3("Birorta ham so'rov yo'q", 'Ни одного запроса', 'Not a single request'),
      once1: L3("Bitta so'rov", 'Один запрос', 'One request'),
      once2: L3("Ikkita so'rov", 'Два запроса', 'Two requests'),
      endless: L3("So'rovlar to'xtamaydi", 'Запросы не останавливаются', 'Requests never stop')
    },
    right: L3("To'ppa-to'g'ri! So'rov va holat qanday bog'lanishini tushundingiz.", 'В точку! Теперь ясно, как связаны запрос и состояние.', 'Spot on! You understand how the request and the state are connected.'),
    why: L3("Qiziq-a? So'rov komponent ichida bo'lsa, javob holatni o'zgartiradi, sahifa qayta chiziladi va yana so'rov ketadi. Shuning uchun so'rov useEffect ichida.", 'Интересно, да? Если запрос прямо в компоненте, ответ меняет состояние, страница перерисовывается — и снова уходит запрос. Поэтому запрос внутри useEffect.', 'Interesting, right? If the request is right in the component, the response changes the state, the page is redrawn and another request goes out. That is why the request goes inside useEffect.'),
    no: L3("Holat nimadan boshlanadi? So'rov qayerda yozilgan?", 'С чего начинается состояние? Где написан запрос?', 'What does the state start with? Where is the request written?')
  },
  s7: {
    eyebrow: L3("Bitta mehmon", 'Один гость', 'One guest'),
    ask: L3("Bitta mehmon sahifasini bo'laklardan yig'ing", 'Собери страницу одного гостя из кусочков', 'Build the page of one guest from pieces'),
    askDone: L3("Har bir mehmonning o'z sahifasi", 'У каждого гостя своя страница', 'Every guest has their own page'),
    goal: L3("Kerak: /user/3 ochilsa ism chiqsin, havola bosilsa /user/5 ismi", 'Нужно: на /user/3 видно имя, по ссылке — имя с /user/5', 'Needed: /user/3 shows the name, the link shows the name from /user/5'),
    hints: [
      L3("Kod tepadan pastga: oldin id, keyin holat, keyin useEffect.", 'Код сверху вниз: сначала id, потом состояние, потом useEffect.', 'Code goes top to bottom: first id, then the state, then useEffect.'),
      L3("Manzilga id qiymati kerak: teskari qo'shtirnoq va dollar belgisi bilan.", 'В адрес нужно значение id: с обратными кавычками и знаком доллара.', 'The address needs the value of id: with backticks and the dollar sign.'),
      L3("useEffect oxirida massivga id qo'ying. Sarlavhada oldin user bormi deb tekshiring.", 'В конце useEffect положи в массив id. В заголовке сначала проверь, есть ли user.', 'At the end of useEffect put id in the array. In the heading first check whether user exists.')
    ],
    no: {
      literal: L3("Manzil oxirida id so'zining o'zi turibdi. Qiymatni dollar va jingalak qavs bilan qo'ying.", 'В конце адреса стоит само слово id. Подставь значение через доллар и фигурные скобки.', 'The word id itself sits at the end of the address. Put in the value with the dollar sign and curly braces.'),
      emptyDeps: L3("Hechqisi yo'q! Boshqa mehmonga o'tganda sahifa yangilanmadi. Massivga id kerak.", 'Ничего страшного! При переходе к другому гостю страница не обновилась. В массив нужен id.', 'No problem! When we moved to another guest, the page did not update. The array needs id.'),
      noCheck: L3("Unday emas: javob kelguncha user bo'sh va qizil yozuv chiqdi. Oldin user bormi, tekshiring.", 'Не так: пока не пришёл ответ, user пустой, и вышла красная строка. Сначала проверь, есть ли user.', 'Not quite: until the response came, user was empty and a red line appeared. First check whether user exists.'),
      place: L3("Bu bo'lak keyinroq kerak. Hozir qaysi qator keladi?", 'Этот кусочек нужен позже. Какая строка идёт сейчас?', 'This piece is needed later. Which line comes now?')
    },
    ok: L3("Juda zo'r! Har bir mehmonning o'z sahifasi.", 'Очень круто! У каждого гостя своя страница.', 'Awesome! Every guest has their own page.')
  },
  s8: {
    eyebrow: L3("Toping va tuzating", 'Найди и почини', 'Find and fix'),
    ask: L3("Buzilgan qatorni bosing va tuzating", 'Нажми сломанную строку и почини её', 'Press the broken line and fix it'),
    askFix: L3("Endi tuzatishni tanlang", 'Теперь выбери исправление', 'Now choose the fix'),
    askDone: L3("Mehmonlar yana chiqyapti", 'Гости снова на странице', 'The guests are back on the page'),
    goal: [
      L3("Network'da so'rovlar to'xtamayapti", 'В Network запросы не останавливаются', 'Requests in Network never stop'),
      L3("Javob kelgach sahifa oqarib ketdi", 'Когда пришёл ответ, страница побелела', 'When the response came, the page went white'),
      L3("Sahifa darrov oqarib ketdi", 'Страница побелела сразу', 'The page went white right away')
    ],
    hints: [
      L3("Sahifaga, konsolga va Network'ga qarang: nima buzilgan?", 'Посмотри на страницу, консоль и Network: что сломано?', 'Look at the page, the console and Network: what is broken?'),
      L3("So'rov qayerda, holat nimadan boshlanadi, holatga nima tushadi?", 'Где запрос, с чего начинается состояние, что попадает в состояние?', 'Where is the request, what does the state start with, what goes into the state?')
    ],
    last: [
      L3("So'rov komponent ichida turibdi. U useEffect ichida, bo'sh massiv bilan bo'lsin.", 'Запрос стоит прямо в компоненте. Пусть он будет внутри useEffect с пустым массивом.', 'The request sits right in the component. Put it inside useEffect with an empty array.'),
      L3("Holatga butun javob tushyapti. Mehmonlar res nuqta data ichida.", 'В состояние попадает весь ответ. Гости внутри res точка data.', 'The whole response goes into the state. The guests are inside res dot data.'),
      L3("Holat hech narsadan boshlanyapti. Bo'sh massivdan boshlansin.", 'Состояние начинается с пустоты. Пусть начинается с пустого массива.', 'The state starts with nothing. Let it start with an empty array.')
    ],
    no: {
      below: L3("Bu qator yaxshi. Boshqasini qarang.", 'Эта строка в порядке. Посмотри другую.', 'This line is fine. Look at another one.'),
      fix: L3("Bu tuzatish yordam bermadi. Sahifaga qarang va boshqasini tanlang.", 'Это исправление не помогло. Посмотри на страницу и выбери другое.', 'This fix did not help. Look at the page and choose another one.')
    },
    ok: L3("Barakalla! Mehmonlar yana chiqyapti.", 'Молодец! Гости снова на странице.', 'Well done! The guests are back.')
  },
  s9: {
    eyebrow: L3("Yangiliklar", 'Новости', 'News'),
    say: [
      L3("Endi Yangiliklar sahifasi! posts manzilidan yangiliklarni oling va birinchi beshtasini kartochka qilib chiqaring.", 'Теперь страница «Новости»! Возьми новости с адреса posts и выведи первые пять карточками.', 'Now the News page! Take the news from the posts address and show the first five as cards.')
    ],
    ask: L3("Holatni, useEffect'ni va ro'yxatni yozing", 'Напиши состояние, useEffect и список', 'Write the state, useEffect and the list'),
    askDone: L3("Saytingizda serverdan kelgan yangiliklar", 'На твоём сайте новости с сервера', 'Your site shows news from the server'),
    ph: { a: L3("boshida", 'начало', 'start'), b: L3("ochilish", 'открытие', 'opening'), c: L3("javobdan", 'из ответа', 'from res'), d: L3("yopilish", 'закрытие', 'closing'), e: L3("key", 'key', 'key') },
    hints: [
      L3("Holat nimadan boshlanadi? So'rov qayerda turadi?", 'С чего начинается состояние? Где стоит запрос?', 'What does the state start with? Where does the request go?'),
      L3("So'rov useEffect ichida, oxirida bo'sh massiv. Holatga javobning data qismi tushadi, key esa id.", 'Запрос внутри useEffect, в конце пустой массив. В состояние идёт часть data из ответа, а key — это id.', 'The request goes inside useEffect, with an empty array at the end. The data part of the response goes into the state, and key is the id.'),
      L3("Pastdagi namunaga qarang va maydonlarni xuddi shunday to'ldiring.", 'Посмотри на образец внизу и заполни поля так же.', 'Look at the sample below and fill in the fields the same way.')
    ],
    checks: {
      fx: L3("So'rov useEffect ichida, []", 'Запрос в useEffect с []', 'The request is in useEffect with []'),
      data: L3("Holatga res.data", 'В состояние res.data', 'res.data goes to the state'),
      start: L3("Boshida []", 'Сначала []', 'Starts with []'),
      key: L3("key bor", 'Есть key', 'key is there'),
      net: L3("Network: 200", 'Network: 200', 'Network: 200')
    },
    no: {
      loop: L3("So'rovlar to'xtamay ketyapti. So'rov useEffect ichida bo'lsin.", 'Запросы идут без остановки. Пусть запрос будет внутри useEffect.', 'The requests keep going without stopping. Put the request inside useEffect.'),
      loopDeps: L3("So'rovlar to'xtamay ketyapti: har chizishda yana so'rov. Oxirida bo'sh massiv bo'lsin.", 'Запросы идут без остановки: при каждой отрисовке снова запрос. В конце нужен пустой массив.', 'The requests keep going: every render sends another one. Put an empty array at the end.'),
      noData: L3("Hechqisi yo'q! Holatga butun javob tushdi. data qismini oling.", 'Ничего страшного! В состояние попал весь ответ. Возьми часть data.', 'No problem! The whole response went into the state. Take the data part.'),
      startEmpty: L3("Unday emas: javob kelguncha qizil yozuv chiqdi. Holat bo'sh massivdan boshlansin.", 'Не так: пока не пришёл ответ, вышла красная строка. Пусть состояние начинается с пустого массива.', 'Not quite: before the response came, a red line appeared. Let the state start with an empty array.'),
      noKey: L3("Konsolda key haqida ogohlantirish chiqdi. Har bir kartochkaga o'z id'sini bering.", 'В консоли предупреждение о key. Дай каждой карточке её id.', 'The console shows a warning about key. Give each card its own id.'),
      other: L3("Hechqisi yo'q! Sahifaga va konsolga qarang: yangiliklar chiqmadi.", 'Ничего страшного! Посмотри на страницу и в консоль: новости не вышли.', 'No problem! Look at the page and the console: the news did not appear.'),
      empty: NO_EMPTY, cyr: NO_CYR, syntax: NO_SYNTAX
    },
    ok: L3("Ajoyib! Saytingizda serverdan kelgan yangiliklar.", 'Отлично! На твоём сайте новости с сервера.', 'Great! Your site shows news from the server.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, axios javobni darrov qutiga beradi degandim? Adashibman! U va'da beradi, javob esa keyin keladi. Uni then ichida olamiz.", 'Помнишь, я говорил, что axios сразу кладёт ответ в коробку? Я ошибся! Он даёт обещание, а ответ приходит потом. Мы берём его внутри then.', 'Remember I said axios puts the response in the box right away? I was wrong! It gives a promise, and the response comes later. We take it inside then.'),
      L3("So'rov useEffect ichida, bo'sh massiv bilan. Ma'lumot res nuqta data ichida, u holatga tushadi. Holat esa bo'sh massivdan boshlanadi.", 'Запрос внутри useEffect с пустым массивом. Данные внутри res точка data, они попадают в состояние. А состояние начинается с пустого массива.', 'The request goes inside useEffect with an empty array. The data is inside res dot data, and it goes into the state. And the state starts as an empty array.'),
      L3("Javob kelguncha sahifa bo'sh turdi. Internet sekin bo'lsa yoki server ishlamasa-chi? Keyingi darsda yuklanish va xatolar!", 'Пока не пришёл ответ, страница была пустой. А если интернет медленный или сервер не работает? На следующем уроке — загрузка и ошибки!', 'Until the response came, the page was empty. What if the internet is slow or the server is down? Next lesson: loading and errors!')
    ],
    ask: L3("axios bilan so'rov", 'Запрос через axios', 'A request with axios'),
    roles: {
      get: L3("axios.get", 'axios.get', 'axios.get'),
      then: L3(".then", '.then', '.then'),
      data: L3("res.data", 'res.data', 'res.data'),
      fx: L3("useEffect([])", 'useEffect([])', 'useEffect([])'),
      start: L3("boshida []", 'сначала []', 'starts with []')
    }
  }
};
