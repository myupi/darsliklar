// ТЕКСТЫ УРОКА 26 «Что такое API». Узбекский — дословно из решения (docs/resheniya-react/urok-26.md, раздел 3; раунд —
// urok-26/), русский и английский — тем же смыслом. Сверх решения (печатное и подсказки): eyebrow, ask показов, askDone,
// вопросы и варианты S5 (с близнецами), цели S6, s6.hints, s8.goal / hints / no.inner / ok1 / ok3, e1.ask / roles.
Object.assign(UI, {
  client: L3("Brauzer (mijoz)", 'Браузер (клиент)', 'Browser (client)'),
  server: L3("Server", 'Сервер', 'Server'),
  req: L3("so'rov", 'запрос', 'request'),
  res: L3("javob", 'ответ', 'response'),
  reqMsg: L3("menga ob-havo kerak", 'мне нужна погода', 'I need the weather'),
  mem: L3("Xotira", 'Память', 'Memory'),
  arr: L3("massiv", 'массив', 'array'),
  obj: L3("obyekt", 'объект', 'object'),
  brArr: L3("[ ] massiv", '[ ] массив', '[ ] array'),
  brObj: L3("{ } obyekt", '{ } объект', '{ } object'),
  newTab: L3("Yangi varaq", 'Новая вкладка', 'New tab'),
  free: L3("O'quvchilar uchun bepul server", 'Бесплатный сервер для учеников', 'A free server for learners'),
  opens: L3("Kursor ochadi: {q}", 'Курсор откроет: {q}', 'The cursor will open: {q}'),
  status: L3("Status", 'Статус', 'Status'),
  path: L3("React'da", 'В React', 'In React'),
  others: L3("yana 9 ta", 'ещё 9', '9 more')
});
const C = {
  s1: {
    eyebrow: L3("Ob-havo ilovasi", 'Приложение погоды', 'The weather app'),
    say: [
      L3("Ob-havo ilovasini ochdim: Toshkentda plyus uch. Har kuni ob-havoni kim yozadi? Dasturchi ertalab turib, kodga qo'lda yozadimi?", 'Я открыл приложение погоды: в Ташкенте плюс три. Кто пишет погоду каждый день? Программист встаёт утром и вписывает её в код вручную?', 'I opened the weather app: plus three in Tashkent. Who writes the weather every day? Does a programmer get up in the morning and type it into the code by hand?'),
      L3("Son o'zgardi va qarang, ilovadan qandaydir chiziq qayergadir uchib ketdi. Ma'lumot kodda emas, uzoqda turibdi. Bugun u qayerdaligini bilamiz.", 'Число поменялось, и смотри, из приложения куда-то улетела какая-то линия. Данные не в коде, они лежат далеко. Сегодня узнаем, где они.', 'The number changed, and look, a line flew off somewhere out of the app. The data is not in the code, it lives far away. Today we find out where.')
    ],
    ask: L3("«Yangilash» tugmasini bosing", 'Нажми «Обновить»', 'Press «Refresh»'),
    askDone: L3("Ma'lumot kodda emas, uzoqda", 'Данные не в коде, а далеко', 'The data is not in the code, it is far away')
  },
  s2: {
    eyebrow: L3("Mijoz va server", 'Клиент и сервер', 'Client and server'),
    say: [
      L3("Chapda brauzer, ya'ni mijoz degani. O'ngda server, ma'lumot saqlanadigan kompyuter. Mijoz so'rov yuboradi: menga ob-havo kerak.", 'Слева браузер, то есть клиент. Справа сервер — компьютер, где хранятся данные. Клиент отправляет запрос: мне нужна погода.', 'On the left is the browser, that is, the client. On the right is the server, the computer where data is kept. The client sends a request: I need the weather.'),
      L3("Server javob qaytaradi: harorat va shahar. Restoran kabi: siz ofitsiantga aytasiz, oshxona tayyorlaydi, ofitsiant olib keladi. Bu yerda ofitsiant API.", 'Сервер возвращает ответ: температуру и город. Как в ресторане: ты говоришь официанту, кухня готовит, официант приносит. Здесь официант — это API.', 'The server sends back a response: the temperature and the city. Like a restaurant: you tell the waiter, the kitchen cooks, the waiter brings it. Here the waiter is the API.')
    ],
    ask: L3("So'rov va javobni kuzating", 'Следи за запросом и ответом', 'Watch the request and the response'),
    askDone: L3("Mijoz so'raydi, server javob beradi", 'Клиент спрашивает, сервер отвечает', 'The client asks, the server answers'),
    help: [
      L3("Chapdan o'ngga ketgan so'rovga va qaytgan javobga qarang.", 'Смотри на запрос, который ушёл слева направо, и на ответ, который вернулся.', 'Look at the request going from left to right and the response coming back.'),
      L3("API bu server bilan gaplashish yo'li: qayerga va nima so'rash kerak.", 'API — это способ говорить с сервером: куда и что спросить.', 'An API is the way to talk to a server: where to ask and what to ask.'),
      L3("Do'konda sotuvchidan so'raysiz, u ombordan olib beradi.", 'В магазине просишь продавца, он приносит со склада.', 'In a shop you ask the seller, and they bring it from the storeroom.')
    ]
  },
  s3: {
    eyebrow: L3("API manzili", 'Адрес API', 'The API address'),
    say: [
      L3("API'ning o'z manzili bor, xuddi sayt kabi. JSONPlaceholder, ya'ni o'quvchilar uchun bepul server degani, foydalanuvchilarni users manzilida beradi.", 'У API есть свой адрес, как у сайта. JSONPlaceholder — это бесплатный сервер для учеников — отдаёт пользователей по адресу users.', 'An API has its own address, just like a website. JSONPlaceholder, that is, a free server for learners, gives users at the users address.'),
      L3("Menimcha, hozir rasmli chiroyli sahifa ochiladi. Ochamiz.", 'По-моему, сейчас откроется красивая страница с картинками. Открываем.', 'I think a pretty page with pictures will open now. Let us open it.'),
      L3("Rasm ham, tugma ham yo'q, faqat qavslar va qo'shtirnoqlar! API ma'lumot beradi, sahifa emas. Uni chiroyli qilish bizning ishimiz.", 'Ни картинок, ни кнопок, только скобки и кавычки! API отдаёт данные, а не страницу. Сделать их красивыми — наша работа.', 'No pictures, no buttons, only brackets and quotes! An API gives data, not a page. Making it pretty is our job.')
    ],
    ask: L3("Kodi API manzilini ochadi", 'Коди открывает адрес API', 'Kodi opens the API address'),
    askDone: L3("Topishmoq: API manzilida chiroyli sahifa ochiladimi?", 'Загадка: по адресу API откроется красивая страница?', 'Riddle: does a pretty page open at an API address?'),
    help: [
      L3("Manzil satriga va ochilgan matnga qarang.", 'Посмотри на адресную строку и на открывшийся текст.', 'Look at the address bar and the text that opened.'),
      L3("API manzili ma'lumotni xom holda qaytaradi.", 'Адрес API возвращает данные в сыром виде.', 'An API address returns data in raw form.'),
      L3("Do'konga mahsulot qutida keladi, javonga chiroyli qilib siz terasiz.", 'В магазин товар приходит в коробке, а красиво на полку раскладываешь ты.', 'Goods come to a shop in a box, and you arrange them nicely on the shelf.')
    ]
  },
  s4: {
    eyebrow: L3("JSON", 'JSON', 'JSON'),
    say: [
      L3("Bu matn JSON deyiladi. Diqqat bilan qarang: bu JavaScript obyekti va massivi! Kvadrat qavs massiv, jingalak qavs obyekt.", 'Этот текст называется JSON. Посмотри внимательно: это объект и массив JavaScript! Квадратная скобка — массив, фигурная — объект.', 'This text is called JSON. Look closely: it is a JavaScript object and array! A square bracket is an array, a curly brace is an object.'),
      L3("JSON'da xususiyat nomlari ham qo'shtirnoqda yoziladi. Birinchi foydalanuvchida id, name, email va address bor. address ichida yana obyekt, unda shahar.", 'В JSON имена свойств тоже пишутся в кавычках. У первого пользователя есть id, name, email и address. Внутри address ещё один объект, в нём город.', 'In JSON, property names are written in quotes too. The first user has id, name, email and address. Inside address there is another object, with the city in it.')
    ],
    ask: L3("JSON'ni Xotira bilan solishtiring", 'Сравни JSON с Памятью', 'Compare the JSON with the Memory'),
    askDone: L3("JSON bu matn ko'rinishidagi obyekt va massiv", 'JSON — это объект и массив в виде текста', 'JSON is objects and arrays written as text'),
    help: [
      L3("JSON'ni va yonidagi Xotira oynasini solishtiring.", 'Сравни JSON и окно Памяти рядом.', 'Compare the JSON with the Memory window next to it.'),
      L3("JSON yordamida obyekt va massivlar matn ko'rinishida yuboriladi.", 'JSON — способ отправить объекты и массивы текстом.', 'JSON is a way to send objects and arrays as text.'),
      L3("Qutiga yopishtirilgan ro'yxat kabi: nima bor, nechta bor.", 'Как список, приклеенный к коробке: что внутри и сколько.', 'Like a list stuck on a box: what is inside and how many.')
    ]
  },
  s5: {
    eyebrow: L3("JSON'ni o'qiymiz", 'Читаем JSON', 'Reading JSON'),
    ask: L3("JSON'ga qarab javob bering", 'Ответь, глядя на JSON', 'Answer by looking at the JSON'),
    askTwin: L3("Shunga o'xshash yana bittasi", 'Ещё один похожий', 'One more like it'),
    askDone: L3("JSON'ni o'qishni bilasiz", 'Ты умеешь читать JSON', 'You can read JSON'),
    right: L3("To'ppa-to'g'ri! JSON'ni o'qishni bilasiz.", 'В точку! Ты умеешь читать JSON.', 'Spot on! You can read JSON.'),
    why: L3("Qiziq-a? Shahar to'g'ridan-to'g'ri foydalanuvchida emas, address ichida turibdi. Oldin address, keyin city.", 'Интересно, да? Город не прямо у пользователя, а внутри address. Сначала address, потом city.', 'Interesting, right? The city is not directly in the user, it sits inside address. First address, then city.'),
    no: L3("Qavslarga qarang: qaysi biri massiv, qaysi biri obyekt?", 'Посмотри на скобки: где массив, а где объект?', 'Look at the brackets: which is an array and which is an object?'),
    q: {
      count: L3("users javobida nechta foydalanuvchi bor?", 'Сколько пользователей в ответе users?', 'How many users are in the users response?'),
      one: L3("users/1 javobida nechta foydalanuvchi bor?", 'Сколько пользователей в ответе users/1?', 'How many users are in the users/1 response?'),
      name0: L3("users[0].name nima?", 'Что такое users[0].name?', 'What is users[0].name?'),
      name1: L3("users[1].name nima?", 'Что такое users[1].name?', 'What is users[1].name?'),
      city: L3("Birinchi foydalanuvchining shahri qayerda?", 'Где город первого пользователя?', 'Where is the first user city?'),
      company: L3("Birinchi foydalanuvchi kompaniyasining nomi qayerda?", 'Где название компании первого пользователя?', 'Where is the first user company name?')
    }
  },
  s6: {
    eyebrow: L3("Qaysi manzil?", 'Какой адрес?', 'Which address?'),
    ask: L3("Kerakli ma'lumot qaysi manzilda? Tanlang", 'По какому адресу нужные данные? Выбери', 'Which address has the data you need? Choose'),
    askDone: L3("Har bir ma'lumotning o'z manzili bor", 'У каждых данных свой адрес', 'Every piece of data has its own address'),
    goal: [
      L3("Kerak: 3-foydalanuvchi", 'Нужно: пользователь номер 3', 'Needed: user number 3'),
      L3("Kerak: barcha postlar", 'Нужно: все посты', 'Needed: all the posts'),
      L3("Kerak: vazifalar ro'yxati", 'Нужно: список дел', 'Needed: the to-do list'),
      L3("Kerak: 1-foydalanuvchi", 'Нужно: пользователь номер 1', 'Needed: user number 1')
    ],
    hints: [
      L3("Maqsadga qarang: bitta narsa kerakmi yoki hammasi?", 'Посмотри на цель: нужен один или все?', 'Look at the goal: do you need one or all?'),
      L3("users, posts, todos: har biri o'z ma'lumotini beradi. Bittasi uchun oxiriga raqam qo'shiladi.", 'users, posts, todos — каждый отдаёт своё. Для одного в конце ставят номер.', 'users, posts, todos: each gives its own data. For one item, a number goes at the end.'),
      L3("Harflarni diqqat bilan tekshiring: users, posts, todos ko'plikda yoziladi.", 'Внимательно проверь буквы: users, posts, todos пишутся во множественном числе.', 'Check the letters carefully: users, posts, todos are written in the plural.')
    ],
    no: {
      all: L3("Bu manzil hammasini beradi. Bittasi uchun oxiriga raqam qo'shiladi.", 'Этот адрес отдаёт всех. Чтобы получить одного, в конце добавляют номер.', 'This address gives all of them. For just one, a number is added at the end.'),
      other: L3("Hechqisi yo'q! Bu manzil boshqa ma'lumotni beradi. Qarang, nima keldi.", 'Ничего страшного! Этот адрес отдаёт другие данные. Смотри, что пришло.', 'No problem! This address gives other data. Look at what came.'),
      typo: L3("Unday emas: bunday manzil yo'q, server bo'sh javob qaytardi.", 'Не так: такого адреса нет, сервер вернул пустой ответ.', 'Not quite: there is no such address, the server returned an empty response.')
    },
    ok: L3("Barakalla! Manzil aynan kerakli ma'lumotni berdi.", 'Молодец! Адрес отдал ровно те данные, что нужны.', 'Well done! The address gave exactly the data you need.')
  },
  s7: {
    eyebrow: L3("Network", 'Network', 'Network'),
    say: [
      L3("So'rovni ko'rsa bo'ladi. DevTools'dagi Network bo'limida users so'rovi. Status ikki yuz, ya'ni hammasi yaxshi degani. Vaqti bir yuz sakson millisekund.", 'Запрос можно увидеть. В разделе Network в DevTools — запрос users. Статус двести, то есть всё хорошо. Время — сто восемьдесят миллисекунд.', 'You can see the request. In the Network section of DevTools is the users request. Status two hundred, that is, all is well. The time is one hundred eighty milliseconds.'),
      L3("Manzilni adashib yozamiz: status to'rt yuz to'rt, ya'ni topilmadi degani. So'rov vaqt oladi va doim ham muvaffaqiyatli bo'lmaydi. Buni keyin hisobga olamiz.", 'Пишем адрес с ошибкой: статус четыреста четыре, то есть не найдено. Запрос занимает время и не всегда успешен. Это учтём позже.', "We mistype the address: status four hundred four, that is, not found. A request takes time and doesn't always succeed. We'll handle that later.")
    ],
    ask: L3("Network bo'limini kuzating", 'Следи за разделом Network', 'Watch the Network section'),
    askDone: L3("So'rovning statusi va vaqti bor", 'У запроса есть статус и время', 'A request has a status and a time'),
    help: [
      L3("Network'dagi Status va Time ustunlariga qarang.", 'Смотри на столбцы Status и Time в Network.', 'Look at the Status and Time columns in Network.'),
      L3("Ikki yuz bu muvaffaqiyat, to'rt yuz to'rt bu topilmadi.", 'Двести — успех, четыреста четыре — не найдено.', 'Two hundred is success, four hundred four is not found.'),
      L3("Xat yuborasiz: ba'zan tez keladi, ba'zan esa «bunday manzil yo'q» deb qaytadi.", 'Отправляешь письмо: иногда оно доходит быстро, а иногда возвращается с пометкой «такого адреса нет».', 'You send a letter: sometimes it arrives fast, and sometimes it comes back saying «no such address».')
    ]
  },
  s8: {
    eyebrow: L3("Javobdan toping", 'Найди в ответе', 'Find it in the response'),
    ask: L3("Javobdan kerakli joyni bosing", 'Нажми нужное место в ответе', 'Press the right place in the response'),
    askDone: L3("Kerakli ma'lumotni javobdan topdingiz", 'Нужные данные найдены в ответе', 'You found the data you needed in the response'),
    goal: [
      L3("Toping: foydalanuvchining ismi", 'Найди: имя пользователя', 'Find: the user name'),
      L3("Toping: foydalanuvchining shahri", 'Найди: город пользователя', 'Find: the user city'),
      L3("Toping: foydalanuvchining sayti", 'Найди: сайт пользователя', 'Find: the user website')
    ],
    hints: [
      L3("Xususiyat nomlarini o'qing: qaysi biri kerakli ma'noni beradi?", 'Прочитай имена свойств: какое из них подходит по смыслу?', 'Read the property names: which one has the meaning you need?'),
      L3("Ism name, shahar city, sayt website deb yozilgan.", 'Имя — name, город — city, сайт — website.', 'Name is name, city is city, website is website.'),
      L3("Kerakli nom yozilgan qatorni bosing.", 'Нажми строку, где написано нужное имя свойства.', 'Press the line with the property name you need.')
    ],
    no: {
      wrong: L3("Bu boshqa xususiyat. Nomiga qarang.", 'Это другое свойство. Посмотри на его имя.', 'This is a different property. Look at its name.'),
      nested: L3("Hechqisi yo'q! Bu ichma-ich obyekt. Uning ichidan kerakli xususiyatni toping.", 'Ничего страшного! Это вложенный объект. Найди нужное свойство внутри него.', 'No problem! This is a nested object. Find the property you need inside it.'),
      inner: L3("Bu company ichidagi name, ya'ni kompaniya nomi degani. Foydalanuvchi ismi tepada.", 'Это name внутри company, то есть название компании. Имя пользователя выше.', 'This is the name inside company, that is, the company name. The user name is higher up.')
    },
    ok1: L3("Barakalla! React'da buni user nuqta name deb olamiz.", 'Молодец! В React мы возьмём это как user точка name.', 'Well done! In React we will get this as user dot name.'),
    ok: L3("Barakalla! React'da buni user nuqta address nuqta city deb olamiz.", 'Молодец! В React мы возьмём это как user точка address точка city.', 'Well done! In React we will get this as user dot address dot city.'),
    ok3: L3("Barakalla! React'da buni user nuqta website deb olamiz.", 'Молодец! В React мы возьмём это как user точка website.', 'Well done! In React we will get this as user dot website.')
  },
  e1: {
    eyebrow: L3("Xulosa", 'Итог', 'Summary'),
    say: [
      L3("Esingizdami, API manzilida chiroyli sahifa ochiladi degandim? Adashibman! API faqat JSON ma'lumot beradi. Uni kartochkalarga aylantirish bizning ishimiz.", 'Помнишь, я говорил, что по адресу API откроется красивая страница? Я ошибся! API отдаёт только данные JSON. Превратить их в карточки — наша работа.', 'Remember I said a pretty page would open at the API address? I was wrong! An API gives only JSON data. Turning it into cards is our job.'),
      L3("Mijoz so'raydi, server javob beradi. Har bir ma'lumotning o'z manzili bor. Network'da so'rov, uning statusi va vaqti ko'rinadi.", 'Клиент спрашивает, сервер отвечает. У каждых данных свой адрес. В Network видно запрос, его статус и время.', 'The client asks, the server answers. Every piece of data has its own address. Network shows the request, its status and its time.'),
      L3("Bu ma'lumotni React ilovamizga qanday olib kelamiz? Keyingi darsda Axios kutubxonasi bilan!", 'Как привести эти данные в наше React-приложение? На следующем уроке — с библиотекой Axios!', 'How do we bring this data into our React app? Next lesson, with the Axios library!')
    ],
    ask: L3("API va JSON", 'API и JSON', 'API and JSON'),
    roles: {
      req: L3("so'rov va javob", 'запрос и ответ', 'request and response'),
      addr: L3("API manzili", 'адрес API', 'API address'),
      json: L3("JSON", 'JSON', 'JSON'),
      st: L3("200 va 404", '200 и 404', '200 and 404')
    }
  }
};
